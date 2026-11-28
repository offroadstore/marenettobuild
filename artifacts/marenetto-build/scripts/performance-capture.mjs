import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { inspect } from './global-seo-audit.mjs';
import { editorialTopology } from './test-support/editorial-topology.mjs';
import { httpsLab } from './test-support/https-lab.mjs';

const [mode, label] = process.argv.slice(2);
const browserOnly = process.argv.includes('--browser-only');
const httpOnly = process.argv.includes('--http-only');
const startedAt = new Date().toISOString();
if (!['live', 'candidate'].includes(mode) || !/^[a-z-]+$/.test(label ?? '')) throw Error('Use live|candidate label');
const dir = new URL(`../../../generated-artifacts/performance/${label}/`, import.meta.url);
await mkdir(new URL('raw/', dir), { recursive: true });
const snapshot = mode === 'candidate' ? await (await fetch('http://localhost:80/api/editorial/active')).json() : undefined;
const monitoringConfig=mode==='candidate'?await(await fetch('https://www.marenettobuild.com/api/monitoring/public')).json():undefined;
if (snapshot) await writeFile(new URL('active.json', dir), JSON.stringify(snapshot));
const topology = mode === 'candidate' ? await editorialTopology({ snapshot, publicIndexing: true, publicMediaOrigin: 'http://localhost:80', cspMode:'enforce',monitoringConfig }) : undefined;
const origin = topology?.origin ?? 'https://www.marenettobuild.com';
const lab=mode==='candidate'&&!httpOnly?await httpsLab(origin):undefined;
const headers = mode === 'candidate' ? { 'x-forwarded-host': 'www.marenettobuild.com', 'x-forwarded-proto': 'https' } : {};
const manifest = JSON.parse(await readFile(new URL('../dist/public/route-manifest.json', import.meta.url)));
const rows = [], errors = [];
const hash = value => createHash('sha256').update(value).digest('hex');
async function capture(path) {
  const response = await fetch(origin + path, { headers: { ...headers, 'accept-encoding': 'br, gzip' }, redirect: 'manual', signal: AbortSignal.timeout(60000) });
  const body = await response.text();
  await writeFile(new URL(`raw/${hash(path)}.json.gz`, dir), gzipSync(JSON.stringify({ path, status: response.status, headers: Object.fromEntries(response.headers), body })));
  return { response, body };
}
let browser;
try {
  const sitemap = browserOnly ? await readFile(new URL('sitemap.xml', dir), 'utf8') : (await capture('/sitemap.xml')).body;
  await writeFile(new URL('sitemap.xml', dir), sitemap);
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
  const queue = browserOnly ? [] : [...paths];
  await Promise.all(Array.from({ length: 2 }, async () => {
    while (queue.length) {
      const path = queue.shift();
      try {
        const { response, body } = await capture(path);
        const edition = Object.values(manifest.editions).find(e => e.path === path) ?? { path, locale: path.split('/')[1]?.length === 2 ? path.split('/')[1] : 'it' };
        const row = inspect(body, edition);
        delete row.countedText; delete row.textBlocks;
        rows.push({ ...row, status: response.status, htmlBytes: Buffer.byteLength(body),
          snapshotBytes: Buffer.byteLength(body.match(/id="editorial-active">([\s\S]*?)<\/script>/)?.[1] ?? ''),
          encoding: response.headers.get('content-encoding'), vary: response.headers.get('vary'), robots: response.headers.get('x-robots-tag') });
      } catch (error) { errors.push({ path, error: error.message }); }
    }
  }));
  const article = paths.find(p => Object.values(manifest.editions).some(e => e.path === p && e.kind === 'article' && e.locale === 'it'));
  const arabic = paths.find(p => p === '/ar/') ?? paths.find(p => p.startsWith('/ar/'));
  if (httpOnly) process.exitCode = errors.length ? 1 : 0;
  else {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/repl/tools/bin/chromium', headless: true, args: ['--no-sandbox'],...(lab?{proxy:lab.proxy}:{}) });
  const measurements = [];
  for (const path of [...new Set(['/', '/esterni-di-lusso', article, arabic])].filter(Boolean)) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 1, locale: 'it-IT', extraHTTPHeaders: headers,ignoreHTTPSErrors:Boolean(lab) });
    // Do not send measurements or conversions to external analytics services.
    await context.route(/google-analytics\.com|facebook\.com\/tr|\/g\/collect/, route => route.abort());
    await context.addInitScript(() => {
      window.__lab = { lcp: null, cls: 0, violations: [] };
      window.__semanticSnapshot=()=>{
        const stable=value=>Array.isArray(value)?value.map(stable):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,stable(value[key])])):value;
        return{
          title:document.title,description:document.querySelector('meta[name=description]')?.content,
          canonical:document.querySelector('link[rel=canonical]')?.href,
          robots:document.querySelector('meta[name=robots]')?.content,
          alternates:[...document.querySelectorAll('link[hreflang]')].map(node=>[node.hreflang,node.href]).sort(),
          lang:document.documentElement.lang,dir:document.documentElement.dir,
          main:document.querySelector('main')?.textContent,footer:document.querySelector('footer')?.textContent,
          schema:[...document.querySelectorAll('script[type="application/ld+json"]')].map(node=>stable(JSON.parse(node.textContent))),
        };
      };
      document.addEventListener('DOMContentLoaded',()=>{window.__lab.beforeHydration=window.__semanticSnapshot();},{once:true});
      new PerformanceObserver(list => { for (const e of list.getEntries()) window.__lab.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver(list => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.__lab.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
      document.addEventListener('securitypolicyviolation', e => window.__lab.violations.push({ directive: e.effectiveDirective, blocked: e.blockedURI, disposition: e.disposition }));
    });
    const page = await context.newPage(), network = [], pageErrors = [];
    const session = await context.newCDPSession(page);
    await session.send('Network.enable');
    await session.send('Network.setCacheDisabled', { cacheDisabled: true });
    await session.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 });
    await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const pending = new Map();
    session.on('Network.responseReceived', e => pending.set(e.requestId, { url: e.response.url, type: e.type, status: e.response.status, protocol: e.response.protocol, mime: e.response.mimeType, headers: e.response.headers }));
    session.on('Network.loadingFinished', e => { const row = pending.get(e.requestId); if (row) network.push({ ...row, transferredBytes: e.encodedDataLength }); });
    page.on('pageerror', e => pageErrors.push(e.message));
    await page.goto((lab?.origin??origin) + path, { waitUntil: 'networkidle', timeout: 180000 });
    // Includes delayed imports, hydration and the first automatic poll.
    await page.waitForTimeout(35000);
    const state = await page.evaluate(() => ({ ...window.__lab, hydrated: document.documentElement.dataset.hydrated==='true',canonical:document.querySelector('link[rel=canonical]')?.href,alternates:document.querySelectorAll('link[hreflang]').length, resources: performance.getEntriesByType('resource').map(r => ({ url: r.name, decodedBytes: r.decodedBodySize, encodedBytes: r.encodedBodySize, transferBytes: r.transferSize, initiator: r.initiatorType })), htmlLang: document.documentElement.lang, htmlDir: document.documentElement.dir }));
    state.afterHydration=await page.evaluate(()=>window.__semanticSnapshot());
    state.hydrationDifferences=Object.keys(state.beforeHydration??{}).filter(key=>JSON.stringify(state.beforeHydration[key])!==JSON.stringify(state.afterHydration[key]));
    measurements.push({ path, at: new Date().toISOString(), environment: mode === 'live' ? 'Existing public deployment; read only' : 'Production web build, frozen verified editorial snapshot, production-equivalent compressed API fixture; public media read from development API',
      conditions: { viewport: '390x844', deviceScaleFactor: 1, locale: 'it-IT', cache: 'new context, disabled', cpuSlowdown: 4, latencyMs: 150, downstreamBitsPerSecond: 1.6 * 1024 * 1024, upstreamBitsPerSecond: 750 * 1024, browser: browser.version() },
      consent: 'fresh context; no consent', window: 'networkidle + 35s; first poll included', state, network, pageErrors });
    await context.close();
    await writeFile(new URL('browser.json', dir), JSON.stringify(measurements, null, 2));
  }
  await writeFile(new URL('browser.json', dir), JSON.stringify(measurements, null, 2));
  console.log(JSON.stringify({ label, pages: rows.length, errors: errors.length, browser: measurements.map(m => ({ path: m.path, lcp: m.state.lcp, cls: m.state.cls, transferred: m.network.reduce((s, r) => s + r.transferredBytes, 0), js: m.network.filter(r => r.type === 'Script').reduce((s, r) => s + r.transferredBytes, 0) })) }));
  }
} finally {
  if (!browserOnly)
  await writeFile(new URL('http.json', dir), JSON.stringify({ startedAt, at: new Date().toISOString(), revision: execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
    buildFingerprint: mode === 'candidate' ? hash(await readFile(new URL('../dist/public/route-manifest.json', import.meta.url))) + ':' + hash(await readFile(new URL('../dist/server/entry-server.mjs', import.meta.url))) : null,
    mode, origin, concurrency: 2, retries: 0, rows, errors }, null, 2));
  await browser?.close();
  await lab?.close();
  await topology?.close();
}
