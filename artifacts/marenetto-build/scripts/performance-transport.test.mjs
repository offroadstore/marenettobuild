import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer, request } from 'node:http';
import { once } from 'node:events';
import { brotliDecompressSync, gunzipSync, gzipSync } from 'node:zlib';
import compression from 'compression';
import { headCompression,compressibleMime } from '../../../lib/http-transport/index.mjs';
import { editorialTopology } from './test-support/editorial-topology.mjs';
import { publicIndex, publicPage } from '../../../lib/editorial-public/index.mjs';
import { publicRevision } from '../../../lib/editorial-public/revision.mjs';
import { withEditorialSnapshot } from './editorial-http.mjs';
import { verifyEmailSources, historicalEmailSource } from './email-source-authorization.mjs';
import { readFile } from 'node:fs/promises';

const body = 'à العربية — contenuto verificato '.repeat(1000);
test('already compressed images and fonts are excluded, while SVG remains compressible',()=>{
  for(const type of ['image/png','image/webp','image/x-icon','image/vnd.microsoft.icon','font/woff2','application/font-woff'])
    assert.equal(compressibleMime({}, {getHeader:()=>type}),false,type);
  for(const type of ['image/svg+xml','application/json','text/html; charset=utf-8'])
    assert.equal(compressibleMime({}, {getHeader:()=>type}),true,type);
});
const raw = (origin, pathname, encoding, method = 'GET') => new Promise((resolve, reject) => {
  const req = request(new URL(pathname, origin), { method, headers: { 'accept-encoding': encoding } }, res => {
    const chunks = [];
    res.on('data', chunk => chunks.push(chunk));
    res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
  });
  req.on('error', reject); req.end();
});
test('production transport negotiates all six MIME types without changing document bytes', async () => {
  const middleware = headCompression(compression({ threshold: 0,filter:(req,res)=>compressibleMime(req,res)&&compression.filter(req,res) }));
  const types = ['text/html', 'text/javascript', 'text/css', 'application/json', 'image/svg+xml', 'application/xml'];
  const server = createServer((req, res) => middleware(req, res, () => {
    if (req.url === '/already') {
      const encoded = gzipSync(body);
      res.writeHead(200, { 'Content-Type': 'text/html', 'Content-Encoding': 'gzip', 'Content-Length': encoded.length });
      return res.end(encoded);
    }
    if (['/404', '/503'].includes(req.url)) {
      res.writeHead(Number(req.url.slice(1)), { 'Content-Type': 'text/html', 'Cache-Control': 'no-store', 'Retry-After': '30' });
      return res.end(body);
    }
    if (req.url === '/font') {
      res.writeHead(200, { 'Content-Type': 'font/woff2', 'Content-Length': Buffer.byteLength(body) });
      return res.end(body);
    }
    res.writeHead(200, { 'Content-Type': types[Number(req.url.slice(1))] ?? 'image/webp', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', Vary: 'Origin', 'Content-Length': Buffer.byteLength(body) });
    res.end(req.method === 'HEAD' ? undefined : body);
  }));
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  try {
    for (let n = 0; n < types.length; n++) {
      for (const [accept, encoding] of [['br, gzip', 'br'], ['gzip, deflate, br, zstd', 'br'], ['br;q=0, gzip;q=1', 'gzip'], ['gzip;q=0.3, br;q=0.8', 'br'], ['br;q=0.2,gzip;q=0.9','gzip'], ['identity;q=1, br;q=0.2', undefined], ['identity', undefined], ['gzip;q=0, br;q=0', undefined]]) {
        const result = await raw(origin, '/' + n, accept);
        assert.equal(result.status, 200);
        assert.equal(result.headers['content-encoding'], encoding, types[n] + ' ' + accept);
        assert.match(result.headers.vary, /Origin/); assert.match(result.headers.vary, /Accept-Encoding/);
        assert.equal(result.headers['cache-control'], 'no-store');
        assert.equal(result.headers['x-content-type-options'], 'nosniff');
        const decoded = encoding === 'br' ? brotliDecompressSync(result.body) : encoding === 'gzip' ? gunzipSync(result.body) : result.body;
        assert.equal(decoded.toString(), body);
        if (result.headers['content-length']) assert.equal(Number(result.headers['content-length']), result.body.length);
      }
      const head = await raw(origin, '/' + n, 'br, gzip', 'HEAD');
      assert.equal(head.body.length, 0); assert.equal(head.headers['content-encoding'],'br');
      assert.equal(head.headers['content-length'],undefined);
    }
    const image = await raw(origin, '/99', 'br, gzip');
    assert.equal(image.headers['content-encoding'], undefined);
    const font = await raw(origin, '/font', 'br, gzip');
    assert.equal(font.headers['content-encoding'], undefined);
    const already = await raw(origin, '/already', 'br, gzip');
    assert.equal(already.headers['content-encoding'], 'gzip');
    assert.deepEqual(already.body, gzipSync(body));
    for (const path of ['/404', '/503']) {
      const error = await raw(origin, path, 'br');
      assert.equal(error.status, Number(path.slice(1))); assert.equal(error.headers['cache-control'], 'no-store');
      assert.equal(error.headers['retry-after'], '30'); assert.equal(brotliDecompressSync(error.body).toString(), body);
    }
  } finally { await new Promise(resolve => server.close(resolve)); }
});

const entry = (id, locale = 'it') => ({ identity: id, locale, path: `/${id}`, aliases: [`/${id}-alias`], revisionId: 'one',
  kind: 'article', content: { title: id, summary: 'Sintesi', body: `<p>${body}</p>`, sources: [{ title: 'Fonte', url: 'https://example.com' }], tags: [], category: '', image: '', imageAlt: '', seoTitle: id, seoDescription: '', contentLanguage: locale } });
test('public projection retains global identity and withdrawal signals, not other bodies', () => {
  const active = [entry('first'), entry('second'), { ...entry('third'), revisionId: 'withdrawn' }];
  const projected = publicPage(active, '/first-alias/');
  assert.equal(projected[0].content.body, active[0].content.body);
  assert.equal(projected[1].content.body, ''); assert.deepEqual(projected[1].content.sources, []);
  assert.equal(projected[2].revisionId, 'withdrawn');
  assert.equal(publicIndex(active)[0].content.body, '');
  assert.notEqual(publicRevision(active), publicRevision([{ ...active[0], revisionId: 'two' }, ...active.slice(1)]));
  assert.equal(publicRevision(active), publicRevision([...active].reverse()));
  const html = withEditorialSnapshot('<head><link rel="canonical" href="https://www.marenettobuild.com/first"></head>', active);
  const state = JSON.parse(html.match(/id="editorial-active">([\s\S]*?)<\/script>/)[1]);
  assert.equal(state.detail.length, 1); assert.equal(state.detail[0].identity, 'first');
  assert.equal(state.revision, publicRevision(active));
  assert.doesNotMatch(html, /second-alias/);
});
test('Portuguese redirect is permanent, query-preserving and never redirects to home', async () => {
  const topology = await editorialTopology();
  try {
    for (const path of ['/contatos', '/contatos/', '/contatos//']) for (const method of ['GET', 'HEAD']) {
      const response = await fetch(topology.origin + path + '?utm_source=controlled&x=1', { method, redirect: 'manual' });
      assert.equal(response.status, 301);
      assert.equal(response.headers.get('location'), '/pt/contatti/?utm_source=controlled&x=1');
    }
    const destination = await fetch(topology.origin + '/pt/contatti/', { redirect: 'manual' });
    assert.equal(destination.status, 200);
    assert.match(await destination.text(), /https:\/\/www.marenettobuild.com\/pt\/contatti\//);
  } finally { await topology.close(); }
});
test('email authorization binds exactly 27 whole files and rejects unrelated editorial changes', async () => {
  assert.deepEqual(await verifyEmailSources(), { files: 27, replacements: 119 });
  const file = 'src/content/historical-editorial/it.json';
  const source = await readFile(new URL('../' + file, import.meta.url), 'utf8');
  const historical = historicalEmailSource(file, source);
  assert.equal(historical.replaceAll('info@marenettobuild.com', 'info@marenetto.com'), source);
  assert.throws(() => historicalEmailSource(file, source + '\n'), /Unapproved source delta/);
  assert.throws(() => historicalEmailSource(file, source.replace('info@marenetto.com', 'other@example.com')), /Unapproved source delta/);
});
