// Roadbook SEO punti 8-9: le pagine servizio Microcemento e Tetti esistono in IT/EN,
// con titolo, descrizione, un solo H1, canonical, hreflang e dati strutturati Service + FAQPage.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist/public');
const manifest = JSON.parse(await readFile(path.join(dist, 'route-manifest.json'), 'utf8'));
const ORIGIN = 'https://www.marenettobuild.com';
const pages = {
  '/microcemento-cefalu': { pair: '/en/microcement-cefalu', h1: /Microcemento a Cefalù/ },
  '/en/microcement-cefalu': { pair: '/microcemento-cefalu', h1: /Microcement in Cefalù/ },
  '/rifacimento-tetti-cefalu-madonie': { pair: '/en/roof-repair-cefalu-madonie', h1: /Rifacimento tetti/ },
  '/en/roof-repair-cefalu-madonie': { pair: '/rifacimento-tetti-cefalu-madonie', h1: /Roof repair/ },
};
const len = value => [...value].length;
const decode = value => value.replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&#39;', "'").replaceAll('&quot;', '"');

for (const [pathname, expected] of Object.entries(pages)) {
  test(`pagina servizio ${pathname}`, async () => {
    const file = manifest.pages[pathname];
    assert.ok(file, `manca nel manifest: ${pathname}`);
    const html = await readFile(path.join(dist, file), 'utf8');
    const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] ?? '');
    const description = decode(html.match(/name="description" content="([^"]+)"/)?.[1] ?? '');
    assert.match(title, /\| Marenetto Build$/);
    assert.ok(len(title) >= 45 && len(title) <= 62, `titolo ${len(title)}: ${title}`);
    assert.ok(len(description) >= 135 && len(description) <= 160, `descrizione ${len(description)}: ${description}`);
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
    assert.match(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1], expected.h1);
    assert.match(html, new RegExp(`rel="canonical" href="${ORIGIN}${pathname}"`));
    assert.match(html, new RegExp(`hreflang="[^"]+" href="${ORIGIN}${expected.pair}"`));
    const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(m => JSON.parse(m[1])['@graph'] ?? []);
    const types = graphs.map(item => item['@type']);
    assert.ok(types.includes('Service'), 'Service');
    assert.ok(types.includes('FAQPage'), 'FAQPage');
    const crumbs = graphs.find(item => item['@type'] === 'BreadcrumbList');
    assert.equal(crumbs.itemListElement.at(-1).item, `${ORIGIN}${pathname}`);
    assert.doesNotMatch(html, /€|\beuro\b/i, 'nessun prezzo');
  });
}

test('le pagine servizio sono nella sitemap', async () => {
  const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
  for (const pathname of Object.keys(pages)) assert.ok(sitemap.includes(`<loc>${ORIGIN}${pathname}</loc>`), pathname);
});
