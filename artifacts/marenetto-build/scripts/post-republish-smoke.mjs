// Read-only smoke test. Does not publish, authenticate, send forms or analytics.
import { request } from 'node:https';
import { brotliDecompressSync, gunzipSync } from 'node:zlib';
import { mkdir, writeFile } from 'node:fs/promises';
const origin = new URL(process.argv[2] ?? '');
const cspMode = process.argv[3] ?? 'enforce';
if (origin.origin !== 'https://www.marenettobuild.com' || origin.pathname !== '/' || !['enforce', 'report-only'].includes(cspMode)) {
  throw Error('Use https://www.marenettobuild.com enforce|report-only, only after the owner republishes.');
}
const article = '/comprare-e-ristrutturare-casa-a-cefalu-guida-tecnica-ai-5-controlli-essenziali/';
const pages = ['/', '/esterni-di-lusso', article, '/ar/'];
const rows = [], failures = [];
async function get(path, accept = 'br, gzip', method = 'GET') {
  const row = await new Promise((resolve, reject) => {
    const req = request(new URL(path, origin), { method, headers: { 'accept-encoding': accept } }, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('end', () => {
        const bytes = Buffer.concat(chunks), encoding = response.headers['content-encoding'];
        const body = method === 'HEAD' ? '' : (encoding === 'br' ? brotliDecompressSync(bytes) : encoding === 'gzip' ? gunzipSync(bytes) : bytes).toString();
        resolve({ path, method, accept, status: response.statusCode, headers: response.headers, transferredBodyBytes: bytes.length, decodedBytes: Buffer.byteLength(body), body });
      });
    });
    req.setTimeout(30000, () => req.destroy(Error('HTTP timeout')));
    req.on('error', reject); req.end();
  });
  const { body, ...evidence } = row;
  rows.push(evidence); return row;
}
for (const path of pages) {
  for (const [accept, encoding] of [['br, gzip', 'br'], ['br;q=0, gzip;q=1', 'gzip'], ['identity', undefined]]) {
    const row = await get(path, accept);
    if (row.status !== 200) failures.push(`${path}: HTTP ${row.status}`);
    if (row.headers['content-encoding'] !== encoding) failures.push(`${path}: encoding ${accept} -> ${row.headers['content-encoding']}`);
    if (!/Accept-Encoding/i.test(row.headers.vary ?? '')) failures.push(`${path}: Vary assente`);
    if (row.decodedBytes >= 150000) failures.push(`${path}: HTML ${row.decodedBytes} byte`);
    if (!/<h1(?:\s|>)/.test(row.body)) failures.push(`${path}: H1 assente`);
    if (!row.body.includes(`rel="canonical" href="${new URL(path, origin).href}"`)) failures.push(`${path}: canonical non atteso`);
    const header = cspMode === 'enforce' ? 'content-security-policy' : 'content-security-policy-report-only';
    if (!row.headers[header]) failures.push(`${path}: CSP ${cspMode} assente`);
  }
  const head = await get(path, 'br, gzip', 'HEAD');
  if (head.status !== 200 || head.transferredBodyBytes !== 0) failures.push(`${path}: HEAD non valido`);
}
for (const path of ['/contatos', '/contatos/', '/contatos//']) {
  const row = await get(path + '?utm_source=smoke&x=1');
  if (row.status !== 301 || row.headers.location !== '/pt/contatti/?utm_source=smoke&x=1') failures.push(`${path}: redirect non conforme`);
}
const home = await get('/');
const script = home.body.match(/<script\b[^>]*src="([^"]+\.js)"/)?.[1];
const css = home.body.match(/<link\b[^>]*href="([^"]+\.css)"/)?.[1];
for (const path of [script, css, '/api/editorial/public', '/favicon.svg', '/sitemap.xml'].filter(Boolean)) {
  const row = await get(path);
  if (row.status !== 200 || row.headers['content-encoding'] !== 'br') failures.push(`${path}: risorsa non compressa o non disponibile`);
}
const output = new URL('../../../generated-artifacts/performance/post-republish/', import.meta.url);
await mkdir(output, { recursive: true });
await writeFile(new URL('smoke.json', output), JSON.stringify({ at: new Date().toISOString(), origin: origin.origin, cspMode, rows, failures }, null, 2));
console.log(JSON.stringify({ requests: rows.length, failures }, null, 2));
if (failures.length) process.exitCode = 1;
