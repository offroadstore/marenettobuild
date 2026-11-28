// Reusable read-only regression: SPA entry into the Arabic network hub and same-network clicks.
// Usage (from artifacts/marenetto-build): node scripts/pillar-network-regression.mjs [--viewport=desktop|mobile]
// Steps: /ar/ -> anchor click /ar/professional-network (H1 vs saved initial H1 via DOMParser),
// SPA continuation to /ar/privacy and /ar/services, then same-network child click and history back.
// Local only: virtual https://www.marenettobuild.com fulfilled from the one-off topology; other origins aborted.
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { chromium } from '@playwright/test';
import { editorialTopology } from './test-support/editorial-topology.mjs';
import { PUBLIC_ORIGIN } from './public-release.mjs';

const args = Object.fromEntries(process.argv.slice(2).map(a => { const [k, v = 'true'] = a.replace(/^--/, '').split('='); return [k, v]; }));
const VIEWPORTS = { desktop: { width: 1365, height: 900 }, mobile: { width: 390, height: 844 } };
const viewport = VIEWPORTS[args.viewport ?? 'desktop'];
const repo = new URL('../../../', import.meta.url);
const globalDir = new URL('generated-artifacts/global-seo/after/', repo);
const sha = v => createHash('sha256').update(v).digest('hex');
const snapshot = JSON.parse(await readFile(new URL('generated-artifacts/pillar-seo/candidate.json', repo), 'utf8'));
const topology = await editorialTopology({ snapshot, publicIndexing: true });
const forwarded = { 'x-forwarded-host': 'www.marenettobuild.com', 'x-forwarded-proto': 'https' };
const norm = s => (s ?? '').replace(/\s+/g, ' ').trim();
const savedH1 = async path => {
  const html = await readFile(new URL(`html/${sha(path)}.html`, globalDir), 'utf8');
  return { path, h1: await Promise.resolve(html.match(/<main[\s\S]*?<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '') };
};
const browser = await chromium.launch({ ...(existsSync('/repl/tools/bin/chromium') ? { executablePath: '/repl/tools/bin/chromium' } : {}), args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const steps = [];
const errors = [];
try {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, timezoneId: 'UTC' });
  await context.route('**/*', async route => {
    const req = route.request(); const url = new URL(req.url());
    if (url.origin !== PUBLIC_ORIGIN) return route.abort();
    if (req.method() !== 'GET') return route.fulfill({ status: 405, body: 'read-only' });
    const response = await route.fetch({ url: topology.origin + url.pathname + url.search, headers: { ...req.headers(), ...forwarded }, maxRedirects: 0 });
    if (response.status() >= 400 && /^\/api\/(network|historical)-media\//.test(url.pathname)) {
      return route.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#e9e6df"/></svg>' });
    }
    await route.fulfill({ response });
  });
  const page = await context.newPage();
  page.on('pageerror', e => errors.push({ kind: 'pageerror', message: e.message.slice(0, 160) }));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push({ kind: 'console', message: m.text().slice(0, 160) }); });
  const state = () => page.evaluate(() => ({
    path: location.pathname, hydrated: document.documentElement.dataset.hydrated ?? null, lang: document.documentElement.lang, dir: document.documentElement.dir,
    h1: [...document.querySelectorAll('main h1')].map(h => h.textContent.replace(/\s+/g, ' ').trim()),
    companies: [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(s => { try { const j = JSON.parse(s.textContent); return j['@graph'] ?? [j]; } catch { return []; } }).filter(n => n['@type'] === 'GeneralContractor').length,
  }));
  // Compare against saved initial H1 for a path; returns pass/fail with actual and expected.
  async function check(step, path, expectedH1Path) {
    await page.waitForFunction(() => document.documentElement.dataset.hydrated === 'true', null, { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(400);
    const live = await state();
    const saved = await savedH1(expectedH1Path ?? path);
    const pass = live.hydrated === 'true' && live.h1.length === 1 && live.h1[0] === norm(saved.h1.replace(/<[^>]+>/g, '')) && live.lang === 'ar' && live.dir === 'rtl' && live.companies === 1;
    steps.push({ step, path, pass, actual: live, expectedH1: norm(saved.h1.replace(/<[^>]+>/g, '')), errorsSoFar: errors.length });
    return pass;
  }
  await page.goto(PUBLIC_ORIGIN + '/ar/', { waitUntil: 'domcontentloaded' });
  if (!await check('ar-home-direct', '/ar/')) throw new Error('ar home did not load');
  await page.locator('a[href="/ar/professional-network"]').first().click();
  await page.waitForURL(u => new URL(u).pathname === '/ar/professional-network', { timeout: 8000 }).catch(() => {});
  if (!await check('anchor-click-into-network', '/ar/professional-network')) { steps.at(-1).breakReason = 'first unexplained error'; }
  else {
    for (const next of ['/ar/privacy', '/ar/services']) {
      await page.evaluate(p => { history.pushState(null, '', p); window.dispatchEvent(new PopStateEvent('popstate', { state: null })); }, next);
      await page.waitForURL(u => new URL(u).pathname === next, { timeout: 8000 }).catch(() => {});
      await check('spa-continuation', next);
    }
    // Same-network click: from the hub to one child network page, then history back.
    await page.evaluate(p => { history.pushState(null, '', p); window.dispatchEvent(new PopStateEvent('popstate', { state: null })); }, '/ar/professional-network');
    await page.waitForURL(u => new URL(u).pathname === '/ar/professional-network', { timeout: 8000 }).catch(() => {});
    await check('spa-back-to-network-hub', '/ar/professional-network');
    const child = '/ar/professional-network/design-permits';
    const link = page.locator(`a[href="${child}"]`).first();
    const linkCount = await link.count();
    if (linkCount) { await link.click(); await page.waitForURL(u => new URL(u).pathname === child, { timeout: 8000 }).catch(() => {}); await check('same-network-click', child); }
    else steps.push({ step: 'same-network-click', path: child, pass: false, actual: 'no anchor in hub', errorsSoFar: errors.length });
    await page.goBack();
    await page.waitForURL(u => new URL(u).pathname === '/ar/professional-network', { timeout: 8000 }).catch(() => {});
    await check('same-network-back', '/ar/professional-network');
  }
  if (args.screenshot) await page.screenshot({ path: new URL(`generated-artifacts/pillar-seo/screenshots/network-regression-${args.viewport ?? 'desktop'}.png`, repo).pathname });
  await context.close();
} finally {
  await browser.close();
  await topology.close();
}
const result = { viewport: args.viewport ?? 'desktop', allPassed: steps.every(s => s.pass), steps, errors };
console.log(JSON.stringify(result, null, 1));
process.exitCode = result.allPassed ? 0 : 1;
