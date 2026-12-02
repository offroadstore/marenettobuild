// Roadbook SEO punti 8-11: le pagine servizio Microcemento, Tetti, Impermeabilizzazioni e Piscine esistono in IT/EN,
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
  '/impermeabilizzazione-terrazzi-cefalu': { pair: '/en/terrace-waterproofing-cefalu', h1: /Impermeabilizzazione di terrazzi/ },
  '/en/terrace-waterproofing-cefalu': { pair: '/impermeabilizzazione-terrazzi-cefalu', h1: /Terrace and balcony waterproofing/ },
  '/piscine-in-muratura-cefalu': { pair: '/en/concrete-swimming-pools-cefalu', h1: /Piscine in muratura/ },
  '/en/concrete-swimming-pools-cefalu': { pair: '/piscine-in-muratura-cefalu', h1: /Concrete swimming pools/ },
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

// Roadbook SEO punto 12: le versioni WebP ridotte delle foto delle quattro aree sono pubblicate e piccole.
test('immagini WebP ottimizzate delle quattro aree', async () => {
  const { stat } = await import('node:fs/promises');
  for (const name of ['impresa-edile-a-cefalu', 'piscine-e-laghetti-zen', 'pavimenti-stampati-in-resina', 'comprare-e-ristrutturare-casa-a-cefalu-guida-tecnica-ai-5-controlli-essenziali']) {
    const small = await stat(path.join(dist, `media/articles/optimized/${name}-480.webp`));
    const large = await stat(path.join(dist, `media/articles/optimized/${name}-960.webp`));
    assert.ok(small.size < 80 * 1024, `${name}-480 ${small.size}`);
    assert.ok(large.size < 200 * 1024, `${name}-960 ${large.size}`);
  }
});

// Roadbook SEO punto 13: guida ai costi (IT/EN) con Article, FAQPage, fonti citate e data di aggiornamento.
const guides = {
  '/quanto-costa-ristrutturare-casa-cefalu': { pair: '/en/renovation-costs-cefalu-sicily', h1: /Quanto costa ristrutturare casa a Cefalù/ },
  '/en/renovation-costs-cefalu-sicily': { pair: '/quanto-costa-ristrutturare-casa-cefalu', h1: /House renovation costs in Cefalù/ },
};
for (const [pathname, expected] of Object.entries(guides)) {
  test(`guida costi ${pathname}`, async () => {
    const file = manifest.pages[pathname];
    assert.ok(file, `manca nel manifest: ${pathname}`);
    const html = await readFile(path.join(dist, file), 'utf8');
    const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] ?? '');
    const description = decode(html.match(/name="description" content="([^"]+)"/)?.[1] ?? '');
    assert.ok(len(title) >= 45 && len(title) <= 62, `titolo ${len(title)}: ${title}`);
    assert.ok(len(description) >= 135 && len(description) <= 160, `descrizione ${len(description)}: ${description}`);
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
    assert.match(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1], expected.h1);
    assert.match(html, new RegExp(`rel="canonical" href="${ORIGIN}${pathname}"`));
    assert.match(html, new RegExp(`hreflang="[^"]+" href="${ORIGIN}${expected.pair}"`));
    const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(m => JSON.parse(m[1])['@graph'] ?? []);
    const article = graphs.find(item => item['@type'] === 'Article');
    assert.ok(article, 'Article');
    assert.ok(article.citation.some(url => url.includes('agenziaentrate.gov.it')), 'fonte Agenzia delle Entrate');
    assert.ok(graphs.some(item => item['@type'] === 'FAQPage'), 'FAQPage');
    assert.ok(!graphs.some(item => item['@type'] === 'Service'), 'una guida non è un Service');
    assert.match(html, /agenziaentrate\.gov\.it/);
  });
}
test('la guida costi è nella sitemap', async () => {
  const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
  for (const pathname of Object.keys(guides)) assert.ok(sitemap.includes(`<loc>${ORIGIN}${pathname}</loc>`), pathname);
});

// Roadbook SEO punti 14-15: guida per chi ristruttura dall'estero, in inglese e tedesco (nessuna versione italiana).
const abroad = {
  '/en/renovating-house-sicily-from-abroad': { pair: '/de/haus-sizilien-renovieren-aus-dem-ausland', h1: /Renovating a house in Sicily from abroad/ },
  '/de/haus-sizilien-renovieren-aus-dem-ausland': { pair: '/en/renovating-house-sicily-from-abroad', h1: /Ein Haus in Sizilien aus dem Ausland renovieren/ },
};
for (const [pathname, expected] of Object.entries(abroad)) {
  test(`guida estero ${pathname}`, async () => {
    const file = manifest.pages[pathname];
    assert.ok(file, `manca nel manifest: ${pathname}`);
    const html = await readFile(path.join(dist, file), 'utf8');
    const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] ?? '');
    const description = decode(html.match(/name="description" content="([^"]+)"/)?.[1] ?? '');
    assert.ok(len(title) >= 45 && len(title) <= 62, `titolo ${len(title)}: ${title}`);
    assert.ok(len(description) >= 135 && len(description) <= 160, `descrizione ${len(description)}: ${description}`);
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
    assert.match(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1], expected.h1);
    assert.match(html, new RegExp(`rel="canonical" href="${ORIGIN}${pathname}"`));
    assert.match(html, new RegExp(`hreflang="[^"]+" href="${ORIGIN}${expected.pair}"`));
    assert.doesNotMatch(html, /name="robots" content="noindex/);
    const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(m => JSON.parse(m[1])['@graph'] ?? []);
    assert.ok(graphs.some(item => item['@type'] === 'Article'), 'Article');
    assert.ok(graphs.some(item => item['@type'] === 'FAQPage'), 'FAQPage');
    assert.doesNotMatch(html, /€|\beuro\b/i, 'nessun prezzo');
  });
}
test('la guida estero è nella sitemap e non esiste in italiano', async () => {
  const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8');
  for (const pathname of Object.keys(abroad)) assert.ok(sitemap.includes(`<loc>${ORIGIN}${pathname}</loc>`), pathname);
  assert.ok(!manifest.pages['/renovating-house-sicily-from-abroad']);
});
