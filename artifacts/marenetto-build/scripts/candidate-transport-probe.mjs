import { request } from 'node:http';
import { brotliDecompressSync, gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import { editorialTopology } from './test-support/editorial-topology.mjs';
const snapshot = await (await fetch('http://localhost:80/api/editorial/active')).json();
const topology = await editorialTopology({ snapshot, publicIndexing: true });
const sha = buffer => createHash('sha256').update(buffer).digest('hex');
async function probe(origin, path, accept, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = request(new URL(path, origin), { method, headers: { 'accept-encoding': accept, 'x-forwarded-host': 'www.marenettobuild.com', 'x-forwarded-proto': 'https' } }, res => {
      const chunks = []; res.on('data', bytes => chunks.push(bytes));
      res.on('end', () => {
        const bytes = Buffer.concat(chunks), encoding = res.headers['content-encoding'];
        const decoded = method === 'HEAD' ? bytes : encoding === 'br' ? brotliDecompressSync(bytes) : encoding === 'gzip' ? gunzipSync(bytes) : bytes;
        resolve({ path, method, accept, status: res.statusCode, headers: res.headers, transferredBodyBytes: bytes.length, rawBodyBytes: decoded.length, rawBodySHA256: sha(decoded), text: decoded.toString() });
      });
    });
    req.on('error', reject); req.end();
  });
}
const rows = [], failures = [];
try {
  const home = await probe(topology.origin, '/', 'identity');
  const js = home.text.match(/<script\b[^>]*src="([^"]+\.js)"/)?.[1];
  const css = home.text.match(/<link\b[^>]*href="([^"]+\.css)"/)?.[1];
  if (!js || !css) throw Error('Missing production entry resources');
  const resources = [
    ['HTML', '/', topology.origin], ['JS', js, topology.origin], ['CSS', css, topology.origin],
    ['JSON-web', '/__release-readiness', topology.origin], ['JSON-API', '/api/editorial/public', 'http://localhost:80'],
    ['SVG', '/favicon.svg', topology.origin], ['XML', '/sitemap.xml', topology.origin],
  ];
  for (const [type, path, origin] of resources) {
    const variants = [];
    for (const [accept, encoding] of [['br, gzip', 'br'], ['br;q=0, gzip', 'gzip'], ['identity', undefined]]) {
      const { text, ...row } = await probe(origin, path, accept);
      variants.push(row); rows.push({ type, environment: origin === topology.origin ? 'Production web process; verified snapshot fixture' : 'Built API process behind development gateway', ...row });
      if (row.status !== 200 || row.headers['content-encoding'] !== encoding || !/Accept-Encoding/i.test(row.headers.vary ?? '')) failures.push({ type, accept, status: row.status, headers: row.headers });
      if (row.headers['content-length'] && Number(row.headers['content-length']) !== row.transferredBodyBytes) failures.push({ type, reason: 'Incorrect Content-Length' });
    }
    if (new Set(variants.map(row => row.rawBodySHA256)).size !== 1) failures.push({ type, reason: 'Body changed between encodings' });
    const { text, ...head } = await probe(origin, path, 'br, gzip', 'HEAD');
    rows.push({ type, ...head });
    if (head.status !== 200 || head.transferredBodyBytes !== 0) failures.push({ type, reason: 'Invalid HEAD' });
  }
} finally { await topology.close(); }
await writeFile(new URL('../../../generated-artifacts/performance/transport-evidence.json', import.meta.url), JSON.stringify({ at: new Date().toISOString(), rows, failures }, null, 2));
console.log(JSON.stringify({ requests: rows.length, failures }, null, 2));
if (failures.length) process.exitCode = 1;
