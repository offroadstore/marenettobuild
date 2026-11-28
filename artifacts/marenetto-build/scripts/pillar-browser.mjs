// Read-only browser journey for pillar editions and permit guides.
// Usage (from artifacts/marenetto-build):
//   node scripts/pillar-browser.mjs --viewport=desktop|mobile [--locales=it,ar] [--no-clicks]
// Everything is local: a one-off production topology with the isolated candidate
// snapshot, virtual https://www.marenettobuild.com fulfilled from that topology,
// every other origin aborted. No login, no writes, no email, no paid calls.
import { existsSync } from 'node:fs';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { chromium } from '@playwright/test';
import { editorialTopology } from './test-support/editorial-topology.mjs';
import { PUBLIC_ORIGIN } from './public-release.mjs';
import { FOUR_AREA_PAGES, areaCopy } from '../dist/server/entry-server.mjs';

const args = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v = 'true'] = a.replace(/^--/, '').split('='); return [k, v]; }));
const VIEWPORTS = { desktop: { width: 1365, height: 900 }, mobile: { width: 390, height: 844 } };
const viewportName = args.viewport ?? 'desktop';
if (!VIEWPORTS[viewportName]) throw new Error('Use --viewport=desktop|mobile');
const onlyLocales = args.locales ? args.locales.split(',') : null;
const doClicks = args['no-clicks'] !== 'true';
const mode = args.mode ?? 'full';
const resetLocales = args['reset-locales'] ? args['reset-locales'].split(',') : [];

const repo = new URL('../../../', import.meta.url);
const outDir = new URL('generated-artifacts/pillar-seo/', repo);
const shotDir = new URL('screenshots/', outDir);
const globalDir = new URL('generated-artifacts/global-seo/after/', repo);
await mkdir(shotDir, { recursive: true });
const inventory = JSON.parse(await readFile(new URL('inventory.json', globalDir), 'utf8'));
const snapshot = JSON.parse(await readFile(new URL('candidate.json', outDir), 'utf8'));
const sha = value => createHash('sha256').update(value).digest('hex');
const savedHtml = path => readFile(new URL(`html/${sha(path)}.html`, globalDir), 'utf8');
const inventoryPaths = new Set(inventory.rows.map(r => r.path));
const pillarMap = new Map(FOUR_AREA_PAGES.map(p => [p.path, p]));
const activeGuides = snapshot.filter(e => e.identity === 'permessi-ristrutturare-sicilia');
const expectedCompany = {
  sameAs: ['https://maps.google.com/?cid=1030827322664352806', 'https://g.page/r/CSb8LAj9O04OEBM'],
  geo: { '@type': 'GeoCoordinates', latitude: 38.0305415, longitude: 13.9988257 },
};
// Neutral, labelled fixture: used ONLY for unrelated network/historical image endpoints.
const FIXTURE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#e9e6df"/><text x="400" y="290" text-anchor="middle" font-family="sans-serif" font-size="28" fill="#555">SYNTHETIC NEUTRAL FIXTURE</text><text x="400" y="330" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#777">Not a Marenetto image; remote public media unavailable in isolation</text></svg>';

const resume = args.resume === 'true';
const clicksOnly = args['clicks-only'] === 'true';
const mainFile = new URL(`browser-${viewportName}.json`, outDir);
const prior = resume && existsSync(mainFile.pathname) ? JSON.parse(await readFile(mainFile, 'utf8')) : null;
const report = {
  at: new Date().toISOString(), viewport: viewportName, mode, size: VIEWPORTS[viewportName],
  method: 'Production dist via one-off editorialTopology (publicIndexing, isolated candidate snapshot); virtual https://www.marenettobuild.com fulfilled from topology with x-forwarded-host/proto; all other origins aborted; client History/popstate navigation per locale; no mutations.',
  fixtureLimitations: [
    'Candidate snapshot is 290 catalog-based synthetic active editions, not a real DB snapshot.',
    'Remote network/historical public media endpoints are not available; those requests get a labelled neutral SVG fixture.',
    'Real API not started (maintenance); /api/editorial/* served by topology from the candidate snapshot.',
  ],
  routes: 0, pillars: [], guideReferences: [], guideClicks: [], issues: [], consoleErrors: [], pageErrors: [],
  cspViolations: [], blockedExternal: [], fixtureSubstitutions: [], httpErrors: [], mutationsBlocked: [], screenshots: [],
  localeCounts: {}, clicksDone: false,
};
if (prior) Object.assign(report, { ...prior, at: prior.at, resumedAt: new Date().toISOString() });
report.mode = mode;
delete report.haltedAt;
const pushIssue = (path, locale, kind, detail) => report.issues.push({ path, locale, kind, detail });
const dedupe = (list, key) => { if (!list.some(x => x.key === key)) list.push({ key }); };
const blockedKeys = new Set(), fixtureKeys = new Set(), httpKeys = new Set();

const topology = await editorialTopology({ snapshot, publicIndexing: true });
const browser = await chromium.launch({
  ...(existsSync('/repl/tools/bin/chromium') ? { executablePath: '/repl/tools/bin/chromium' } : {}),
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
});
const forwarded = { 'x-forwarded-host': 'www.marenettobuild.com', 'x-forwarded-proto': 'https' };
let currentPath = '/';

// Browser-side inspection. Run identically on the live document and on the saved initial HTML.
function inspectPage(savedHtml) {
  const norm = s => (s ?? '').replace(/\s+/g, ' ').trim();
  const shown = el => { if (!el) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; };
  const inspectDoc = (doc, live) => {
    const section = doc.querySelector('#fa-faq')?.closest('section') ?? null;
    const dl = section?.querySelector('dl') ?? null;
    const items = dl ? [...dl.querySelectorAll('dt')].map(dt => {
      const dd = dt.nextElementSibling;
      const answers = dd ? [...dd.querySelectorAll('p[data-faq-answer]')] : [];
      const guides = dd ? [...dd.querySelectorAll('a[data-faq-guide]')] : [];
      return {
        q: norm(dt.textContent), a: norm(answers[0]?.textContent), answers: answers.length, ddTag: dd?.tagName ?? null,
        guides: guides.map(a => ({ href: a.getAttribute('href'), hreflang: a.getAttribute('hreflang'), text: norm(a.textContent) })),
        dtVisible: live ? shown(dt) : null, ddVisible: live ? shown(dd) : null,
        dtFont: live ? parseFloat(getComputedStyle(dt).fontSize) : null,
        answerFont: live && answers[0] ? parseFloat(getComputedStyle(answers[0]).fontSize) : null,
      };
    }) : [];
    const nodes = [...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(s => {
      try { const j = JSON.parse(s.textContent); return j['@graph'] ?? [j]; } catch { return [{ '@type': 'INVALID_JSON_LD' }]; }
    });
    return {
      faqSections: doc.querySelectorAll('#fa-faq').length, faqDl: section ? section.querySelectorAll('dl').length : 0,
      dataAnswers: doc.querySelectorAll('[data-faq-answer]').length, items,
      faqPageNodes: nodes.filter(n => n['@type'] === 'FAQPage').map(n => ({ count: n.mainEntity?.length ?? 0, pairs: (n.mainEntity ?? []).map(q => [norm(q.name), norm(q.acceptedAnswer?.text)]) })),
      nodes: live ? nodes : undefined,
      overflowingFaq: live && section ? [...section.querySelectorAll('dt,dd,p,a')].filter(el => { const r = el.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1; }).length : null,
    };
  };
  const live = inspectDoc(document, true);
  return {
    live: {
      ...live,
      lang: document.documentElement.lang, dir: document.documentElement.dir, hydrated: document.documentElement.dataset.hydrated ?? null,
      title: document.title, description: document.querySelector('meta[name="description"]')?.getAttribute('content') ?? null,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
      robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') ?? null,
      alternates: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map(l => ({ hreflang: l.getAttribute('hreflang'), href: l.getAttribute('href') })),
      h1: [...document.querySelectorAll('main h1')].map(h => norm(h.textContent)), h1Total: document.querySelectorAll('h1').length,
      busy: !!document.querySelector('main [aria-busy="true"]'),
      overflowPx: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      pathname: location.pathname, notFound: /not found|404/i.test(document.querySelector('main h1')?.textContent ?? ''),
    },
    saved: savedHtml ? inspectDoc(new DOMParser().parseFromString(savedHtml, 'text/html'), false) : null,
  };
}

try {
  const context = await browser.newContext({ viewport: VIEWPORTS[viewportName], deviceScaleFactor: 1, timezoneId: 'UTC' });
  await context.exposeFunction('auditCsp', v => report.cspViolations.push({ ...v, path: currentPath }));
  await context.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', e => window.auditCsp({ directive: e.effectiveDirective, blocked: e.blockedURI }));
  });
  await context.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== PUBLIC_ORIGIN) {
      const key = url.origin + url.pathname;
      if (!blockedKeys.has(key)) { blockedKeys.add(key); report.blockedExternal.push({ key, type: request.resourceType(), frame: currentPath }); }
      return route.abort();
    }
    if (!['GET', 'HEAD'].includes(request.method())) {
      report.mutationsBlocked.push({ method: request.method(), path: url.pathname });
      return route.fulfill({ status: 405, body: 'read-only verification' });
    }
    try {
      const response = await route.fetch({
        url: topology.origin + url.pathname + url.search,
        headers: { ...request.headers(), ...forwarded },
        maxRedirects: 0,
      });
      if (response.status() >= 400) {
        const key = `${response.status()} ${url.pathname}`;
        if (/^\/api\/(?:network-media|historical-media)\//.test(url.pathname)) {
          if (!fixtureKeys.has(url.pathname)) { fixtureKeys.add(url.pathname); report.fixtureSubstitutions.push({ path: url.pathname, upstream: response.status(), frame: currentPath }); }
          return route.fulfill({ status: 200, contentType: 'image/svg+xml', body: FIXTURE_SVG });
        }
        if (!httpKeys.has(key)) { httpKeys.add(key); report.httpErrors.push({ key, frame: currentPath, resourceType: request.resourceType() }); }
      }
      await route.fulfill({ response });
    } catch (error) {
      if (!/closed|disposed/i.test(error.message)) report.httpErrors.push({ key: 'transport ' + url.pathname, message: error.message });
      await route.abort().catch(() => {});
    }
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  page.on('pageerror', e => report.pageErrors.push({ path: currentPath, message: e.message }));
  page.on('console', m => { if (m.type() === 'error') report.consoleErrors.push({ path: currentPath, text: m.text() }); });

  async function settle(entry) {
    const heading = entry.headings.find(h => h.level === 1)?.text;
    try {
      await page.waitForFunction(({ heading, lang }) => {
        const main = document.querySelector('main');
        const text = [...(main?.querySelectorAll('h1') ?? [])].map(h => h.textContent.replace(/\s+/g, ' ').trim()).join('|');
        return document.documentElement.dataset.hydrated === 'true' && !main?.querySelector('[aria-busy="true"]') &&
          text === heading && document.documentElement.lang.split('-')[0] === lang;
      }, { heading, lang: entry.locale }, { timeout: 5000 });
      return true;
    } catch { return false; }
  }
  async function spaGo(path) {
    await page.evaluate(p => { history.pushState(null, '', p); window.dispatchEvent(new PopStateEvent('popstate', { state: null })); }, path);
  }
  function checkRoute(entry, live, saved, pillar) {
    const issues = [];
    if (live.hydrated !== 'true') issues.push(['not-hydrated', live.hydrated]);
    if (live.busy) issues.push(['busy']);
    if (live.notFound) issues.push(['not-found-heading']);
    if (live.title !== entry.title) issues.push(['title', { live: live.title, inv: entry.title }]);
    if (live.description !== entry.description) issues.push(['description']);
    if (live.canonical !== entry.canonical) issues.push(['canonical', { live: live.canonical, inv: entry.canonical }]);
    if (live.robots !== entry.metaRobots) issues.push(['robots', live.robots]);
    const alt = list => JSON.stringify(list.map(a => `${a.hreflang} ${a.href}`).sort());
    if (alt(live.alternates) !== alt(entry.alternates)) issues.push(['hreflang']);
    const h1 = entry.headings.find(h => h.level === 1)?.text;
    if (live.h1.length !== 1 || live.h1[0] !== h1 || live.h1Total !== 1) issues.push(['h1', live.h1]);
    if (entry.locale === 'ar') { if (live.lang !== 'ar' || live.dir !== 'rtl') issues.push(['arabic-root', { lang: live.lang, dir: live.dir }]); }
    else if (live.lang.split('-')[0] !== entry.locale || live.dir !== 'ltr') issues.push(['root-lang', { lang: live.lang, dir: live.dir }]);
    if (live.overflowPx > 0) issues.push(['horizontal-overflow', live.overflowPx]);
    // Company JSON-LD on every route.
    const companies = live.nodes.filter(n => n['@type'] === 'GeneralContractor');
    if (companies.length !== 1) issues.push(['company-count', companies.length]);
    else {
      const c = companies[0];
      if (c['@id'] !== PUBLIC_ORIGIN + '/#organization') issues.push(['company-id', c['@id']]);
      if (JSON.stringify(c.sameAs) !== JSON.stringify(expectedCompany.sameAs)) issues.push(['company-sameAs', c.sameAs]);
      if (c.hasMap !== expectedCompany.sameAs[0]) issues.push(['company-hasMap', c.hasMap]);
      if (JSON.stringify(c.geo) !== JSON.stringify(expectedCompany.geo)) issues.push(['company-geo', c.geo]);
      if ('openingHours' in c || 'openingHoursSpecification' in c) issues.push(['company-hours']);
    }
    if (live.nodes.some(n => n['@type'] === 'INVALID_JSON_LD')) issues.push(['invalid-jsonld']);
    if (!pillar) return issues;
    // Pillar editions: 4 visible questions (Arabic: 3), exact parity with saved initial HTML.
    const expectedCount = entry.locale === 'ar' ? 3 : 4;
    const f = live.items ?? live.faq ?? {};
    const items = live.items, sItems = saved.items;
    if (items.length !== expectedCount) issues.push(['faq-count', items.length]);
    if (live.faqSections !== 1) issues.push(['faq-section-count', live.faqSections]);
    if (live.faqDl !== 1) issues.push(['faq-dl-count', live.faqDl]);
    if (live.dataAnswers !== expectedCount) issues.push(['faq-answer-count', live.dataAnswers]);
    items.forEach((it, i) => {
      if (!it.dtVisible || !it.ddVisible) issues.push(['faq-hidden', i]);
      if (it.answers !== 1 || it.ddTag !== 'DD') issues.push(['faq-answer-shape', i]);
      if (!(it.dtFont >= 14) || !(it.answerFont >= 14)) issues.push(['faq-font-small', { i, dt: it.dtFont, dd: it.answerFont }]);
    });
    if (JSON.stringify(items.map(i => [i.q, i.a])) !== JSON.stringify(sItems.map(i => [i.q, i.a]))) issues.push(['faq-parity-vs-saved', items.map(i => i.q)]);
    if (live.faqPageNodes.length !== 1) issues.push(['faqpage-count', live.faqPageNodes.length]);
    else {
      const node = live.faqPageNodes[0];
      if (node.count !== expectedCount) issues.push(['faqpage-size', node.count]);
      if (JSON.stringify(node.pairs) !== JSON.stringify(items.map(i => [i.q, i.a]))) issues.push(['faqpage-parity']);
    }
    if (live.overflowingFaq > 0) issues.push(['faq-overflow', live.overflowingFaq]);
    // Permit guide references: real localized href, exact label, same count as saved HTML.
    const copy = areaCopy(entry.locale).areas[pillar.area];
    const ref = copy.faq.find(q => q[2])?.[2];
    const guides = items.flatMap((it, i) => it.guides.map(g => ({ ...g, item: i })));
    const sGuides = sItems.flatMap((it, i) => it.guides.map(g => ({ ...g, item: i })));
    if (JSON.stringify(guides.map(g => [g.href, g.hreflang, g.text])) !== JSON.stringify(sGuides.map(g => [g.href, g.hreflang, g.text]))) issues.push(['guide-parity-vs-saved']);
    if (pillar.area === 'surfaces' && guides.length) issues.push(['unexpected-guide']);
    for (const g of guides) {
      const pathname = new URL(g.href, PUBLIC_ORIGIN).pathname;
      const candidate = activeGuides.find(e => e.path === pathname);
      const hasLocal = activeGuides.some(e => e.locale === entry.locale);
      const expectedLang = hasLocal ? entry.locale : 'it';
      const expectedLabel = g.hreflang === entry.locale ? ref.label : ref.italianLabel;
      const result = { page: entry.path, href: g.href, hreflang: g.hreflang, text: g.text, expectedLabel, expectedLang, candidate: candidate?.locale ?? null };
      const ok = inventoryPaths.has(pathname) && !!candidate && candidate.locale === g.hreflang && g.hreflang === expectedLang && g.text === expectedLabel && g.href.startsWith('/') && !g.href.startsWith('//');
      report.guideReferences.push({ ...result, ok });
      if (!ok) issues.push(['guide-reference', result]);
    }
    return issues;
  }

  const screenPaths = new Set(['/', '/en/villas-and-farmhouses-sicily', '/ar/buy-renovate-rent-cefalu', '/ville-e-casali-sicilia']);
  const localeOf = new Map(inventory.rows.map(r => [r.path, r.locale]));
  const localeOfPath = p => localeOf.get(p) ?? (p?.match(/^\/([a-z]{2})(?:\/|$)/)?.[1] ?? "it");
  function dropLocales(locs) {
    const drop = p => locs.includes(localeOfPath(p));
    report.issues = report.issues.filter(i => !locs.includes(i.locale));
    report.pillars = report.pillars.filter(p => !locs.includes(p.locale));
    report.guideReferences = report.guideReferences.filter(g => !drop(g.page));
    report.consoleErrors = report.consoleErrors.filter(e => !drop(e.path));
    report.pageErrors = report.pageErrors.filter(e => !drop(e.path));
    report.cspViolations = report.cspViolations.filter(e => !drop(e.path));
    report.screenshots = report.screenshots.filter(x => !drop(x.path));
    for (const l of locs) delete report.localeCounts[l];
    report.routes = Object.values(report.localeCounts).reduce((a, b) => a + b, 0);
  }
  if (prior && resetLocales.length) {
    const before = report.routes;
    dropLocales(resetLocales);
    report.resetNote = { locales: resetLocales, routesRemoved: before - report.routes, at: new Date().toISOString() };
    await persist(false);
    console.log(`Reset ${resetLocales.join(",")}: removed ${before - report.routes} routes and their issues`);
  }
  const locales = clicksOnly ? [] : (onlyLocales ?? inventory.locales).filter(l => !(l in report.localeCounts));
  locales.splice(Number(args['max-locales'] ?? 99));
  if (prior) console.log('Resuming with locales left:', locales.join(',') || '(none)');
  halt: for (const locale of locales) {
    const allRows = inventory.rows.filter(r => r.locale === locale);
    const home = allRows.find(r => r.id === 'home');
    const rows = mode === 'pillars' ? [home, ...allRows.filter(r => pillarMap.has(r.path))] : allRows;
    currentPath = home.path;
    await page.goto(PUBLIC_ORIGIN + home.path, { waitUntil: 'domcontentloaded' });
    try { await page.waitForFunction(() => document.documentElement.dataset.hydrated === 'true', null, { timeout: 15000 }); }
    catch { pushIssue(home.path, locale, 'not-hydrated-initial', 'hydrated attribute never became true'); }
    let counted = 0;
    for (const entry of rows) {
      currentPath = entry.path;
      const errBefore = report.pageErrors.length + report.consoleErrors.length;
      const here = new URL(page.url()).pathname;
      if (here !== entry.path) await spaGo(entry.path);
      const settled = await settle(entry);
      if (!settled) pushIssue(entry.path, locale, 'not-settled', 'H1/hydration/lang did not settle');
      await page.waitForTimeout(30);
      const pillar = pillarMap.get(entry.path);
      const savedText = pillar ? await savedHtml(entry.path) : null;
      const { live, saved } = await page.evaluate(inspectPage, savedText);
      const issues = checkRoute(entry, live, saved, pillar);
      if (pillar) {
        report.pillars.push({ path: entry.path, locale, area: pillar.area, questions: live.items.length, guides: live.items.flatMap(i => i.guides).length, ok: issues.length === 0 });
      }
      for (const [kind, detail] of issues) pushIssue(entry.path, locale, kind, detail);
      if (pathCheck(live.pathname, entry.path)) pushIssue(entry.path, locale, 'pathname', live.pathname);
      if (screenPaths.has(entry.path)) {
        if (pillar) await page.locator('#fa-faq').scrollIntoViewIfNeeded();
        const file = `${viewportName}-${locale}-${entry.path.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') || 'home'}.png`;
        await page.screenshot({ path: new URL(file, shotDir).pathname });
        report.screenshots.push({ file: 'screenshots/' + file, path: entry.path, viewport: viewportName });
      }
      const newAppErrors = report.pageErrors.length + report.consoleErrors.length - errBefore;
      if (issues.length || newAppErrors) {
        report.haltedAt = { path: entry.path, locale, mode, issues: issues.map(([k, d]) => ({ kind: k, detail: d })), newAppErrors,
          errorTexts: [...report.pageErrors.slice(-2), ...report.consoleErrors.slice(-2)].map(e => (e.message ?? e.text ?? "").slice(0, 300)),
          live: { h1: live.h1, lang: live.lang, dir: live.dir, hydrated: live.hydrated }, at: new Date().toISOString() };
        dropLocales([locale]);
        await persist(false);
        console.log("HALT first unexplained route:", JSON.stringify(report.haltedAt).slice(0, 900));
        break halt;
      }
      report.routes++; counted++;
      await persist(false);
    }
    report.localeCounts[locale] = counted;
    await persist(false);
    console.log(`Journey ${viewportName} ${locale}: ${counted} routes, issues so far ${report.issues.length}`);
  }
  // Guide clicks: genuine SPA click on the FAQ link, then history back. No full reload.
  if (doClicks && !report.clicksDone && !report.haltedAt) {
    // Italian guide from an Italian pillar; foreign guides that exist as their own published editions.
    const clickTargets = [['it', '/ville-e-casali-sicilia'], ['en', '/en/villas-and-farmhouses-sicily'], ['de', '/de/villen-und-landhaeuser-sizilien']];
    for (const [locale, from] of clickTargets) {
      if (onlyLocales && !onlyLocales.includes(locale)) continue;
      const entry = inventory.rows.find(r => r.path === from);
      currentPath = from;
      await page.goto(PUBLIC_ORIGIN + from, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.documentElement.dataset.hydrated === 'true', null, { timeout: 15000 }).catch(() => {});
      await settle(entry);
      const link = page.locator('section:has(#fa-faq) a[data-faq-guide]').first();
      const href = await link.getAttribute('href');
      const label = (await link.textContent())?.trim();
      const target = new URL(href, PUBLIC_ORIGIN).pathname;
      const row = { from, locale, href, label, target, navigatedWithoutReload: false };
      const marker = await page.evaluate(() => { window.__noReloadMarker = 'alive'; return window.__noReloadMarker; });
      await link.click();
      await page.waitForURL(url => new URL(url).pathname === target, { timeout: 10000 }).catch(() => {});
      currentPath = target;
      const guideEntry = inventory.rows.find(r => r.path === target);
      row.settledOnGuide = guideEntry ? await settle(guideEntry) : false;
      row.guideH1 = await page.locator('main h1').first().textContent().catch(() => null);
      row.inventoryH1 = guideEntry?.headings.find(h => h.level === 1)?.text ?? null;
      row.h1Match = row.guideH1?.replace(/\s+/g, ' ').trim() === row.inventoryH1;
      row.status = await fetch(topology.origin + target, { headers: forwarded, redirect: 'manual' }).then(r => r.status);
      row.noReload = await page.evaluate(() => window.__noReloadMarker === 'alive').catch(() => false);
      await page.goBack();
      await page.waitForURL(url => new URL(url).pathname === from, { timeout: 10000 }).catch(() => {});
      currentPath = from;
      row.backSettled = await settle(entry);
      row.backUrl = new URL(page.url()).pathname;
      row.ok = row.settledOnGuide && row.h1Match && row.status === 200 && row.backUrl === from && row.backSettled && row.noReload && !!row.label && marker === 'alive';
      report.guideClicks.push(row);
      if (!row.ok) pushIssue(from, locale, 'guide-click', row);
    }
    report.clicksDone = true;
  }
  await context.close();
  const allLocales = Object.keys(report.localeCounts).length === inventory.locales.length;
  report.complete = !onlyLocales && !report.haltedAt && allLocales && (mode === 'pillars' ? report.pillars.length === 52 : report.clicksDone);
} finally {
  await browser.close();
  await topology.close();
  await persist(true);
  if (report.haltedAt || report.issues.length || report.pageErrors.length ||
    report.consoleErrors.length || report.cspViolations.length || report.httpErrors.length ||
    report.blockedExternal.length || report.guideClicks.some(row => !row.ok)) process.exitCode = 1;
}
async function persist(complete) {
  const summary = {
    viewport: viewportName, routes: report.routes, pillars: report.pillars.length, pillarsOk: report.pillars.filter(p => p.ok).length,
    guideReferences: report.guideReferences.length, guideReferencesOk: report.guideReferences.filter(g => g.ok).length,
    guideClicks: report.guideClicks.map(g => ({ from: g.from, href: g.href, ok: g.ok })),
    issues: report.issues.length, pageErrors: report.pageErrors.length, consoleErrors: report.consoleErrors.length,
    cspViolations: report.cspViolations.length, blockedExternal: report.blockedExternal.length,
    fixtureSubstitutions: report.fixtureSubstitutions.length, httpErrors: report.httpErrors.length, mutationsBlocked: report.mutationsBlocked.length,
  };
  report.summary = summary;
  await writeFile(onlyLocales ? new URL(`browser-${viewportName}-subset.json`, outDir) : mainFile, JSON.stringify(report, null, 2));
  if (complete) console.log(JSON.stringify(summary, null, 2));
}

function pathCheck(live, expected) { return live !== expected; }
