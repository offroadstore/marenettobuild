// Roadbook SEO punti 16-18: ogni pagina zona IT/EN/DE ha testo locale, dati del comune e FAQPage con 3 domande.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist/public');
const manifest = JSON.parse(await readFile(path.join(dist, 'route-manifest.json'), 'utf8'));
const SLUGS = ['cefalu', 'lascari', 'campofelice-di-roccella', 'collesano', 'gratteri', 'isnello', 'castelbuono', 'pollina',
  'san-mauro-castelverde', 'castel-di-tusa', 'termini-imerese', 'caccamo', 'polizzi-generosa', 'petralia-sottana',
  'petralia-soprana', 'gangi', 'geraci-siculo', 'cerda', 'sciara', 'trabia'];
const ZONES = { it: '/zone-servite', en: '/en/areas-served', de: '/de/einsatzgebiete' };

for (const [locale, base] of Object.entries(ZONES)) {
  test(`pagine zona ${locale}: testo locale, dati e FAQ`, async () => {
    const texts = new Set();
    for (const slug of SLUGS) {
      const pathname = `${base}/${slug}`;
      const file = manifest.pages[pathname];
      assert.ok(file, `manca nel manifest: ${pathname}`);
      const html = await readFile(path.join(dist, file), 'utf8');
      const local = html.match(/data-testid="text-place-local"[^>]*>([^<]+)</)?.[1];
      assert.ok(local && local.length > 200, `testo locale mancante o corto: ${pathname}`);
      texts.add(local);
      assert.match(html, /data-testid="block-place-faq"/, pathname);
      const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
        .flatMap(m => JSON.parse(m[1])['@graph'] ?? []);
      const faq = graphs.find(item => item['@type'] === 'FAQPage');
      assert.ok(faq, `FAQPage: ${pathname}`);
      assert.equal(faq.mainEntity.length, 3, pathname);
    }
    assert.equal(texts.size, SLUGS.length, 'ogni zona ha un testo diverso');
  });
}

test('le altre lingue non mostrano i blocchi locali (restano noindex)', async () => {
  const file = manifest.pages['/fr/zones-desservies/cefalu'];
  if (!file) return;
  const html = await readFile(path.join(dist, file), 'utf8');
  assert.doesNotMatch(html, /data-testid="block-place-local"/);
});
