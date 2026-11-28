import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
const result = await build({
  stdin: { contents: "export { bootstrapEditorial, verifiedSnapshot } from './src/lib/editorial-runtime.tsx';", resolveDir: new URL('../', import.meta.url).pathname },
  bundle: true, write: false, platform: 'node', format: 'esm',
});
const { bootstrapEditorial, verifiedSnapshot } = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);
const revision = 'a'.repeat(64);
const entry = { identity: 'test', locale: 'it', path: '/test', kind: 'article', revisionId: 'one', content: {
  title: 'Test', body: '<p>Vecchio corpo</p>', summary: '', contentLanguage: 'it', sources: [], tags: [], category: '', image: '', imageAlt: '', seoTitle: '', seoDescription: '',
} };
function environment(snapshot, handler) {
  globalThis.document = { getElementById: () => ({ textContent: JSON.stringify(snapshot) }) };
  globalThis.window = { location: { pathname: '/test' } };
  globalThis.fetch = handler;
}
test('bootstrap merges embedded detail only with the matching verified index', async () => {
  const oldFetch = globalThis.fetch;
  try {
    let requests = 0;
    environment({ revision, path: '/test', detail: [entry] }, async url => {
      requests++; assert.ok(String(url).includes('revision=' + revision));
      return Response.json({ revision, active: [{ ...entry, content: { ...entry.content, body: '' } }] });
    });
    const result = await bootstrapEditorial();
    assert.equal(result.hydrate, true); assert.equal(requests, 1);
    assert.equal(result.active[0].content.body, entry.content.body);
  } finally { globalThis.fetch = oldFetch; delete globalThis.document; delete globalThis.window; }
});
test('concurrent revision change discards embedded details even after an incorrect 200 response', async () => {
  const oldFetch = globalThis.fetch;
  try {
    const fresh = { ...entry, revisionId: 'two', content: { ...entry.content, body: '<p>Nuovo corpo</p>' } };
    let requests = 0;
    environment({ revision, path: '/test', detail: [entry] }, async () => {
      requests++;
      return Response.json({ revision: 'b'.repeat(64), active: [requests === 1 ? { ...fresh, content: { ...fresh.content, body: '' } } : fresh] });
    });
    const result = await bootstrapEditorial();
    assert.equal(result.hydrate, false); assert.equal(requests, 2);
    assert.equal(result.active[0].revisionId, 'two');
    assert.equal(result.active[0].content.body, fresh.content.body);
  } finally { globalThis.fetch = oldFetch; delete globalThis.document; delete globalThis.window; }
});
test('outage and malformed responses never retain a previously verified permission', async () => {
  const oldFetch = globalThis.fetch;
  try {
    environment({ revision, path: '/test', detail: [entry] }, async () => Response.json({ active: [entry] }));
    assert.deepEqual(await bootstrapEditorial(), { hydrate: false });
    assert.throws(() => verifiedSnapshot({ revision, active: [{ ...entry, content: null }] }), /non valida/);
    assert.throws(() => verifiedSnapshot({ revision: 'invalid', active: [] }), /non valida/);
    environment({ revision, path: '/test', detail: [entry] }, async () => Response.json({ error: 'unavailable' }, { status: 503 }));
    assert.deepEqual(await bootstrapEditorial(), { hydrate: false });
    assert.deepEqual(verifiedSnapshot({ revision, active: [] }), { revision, active: [] });
  } finally { globalThis.fetch = oldFetch; delete globalThis.document; delete globalThis.window; }
});
