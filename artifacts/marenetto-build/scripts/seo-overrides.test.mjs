import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { placeFacts, seoOverride, homeHeadings } from '../src/localization/seo-overrides.mjs';
import { searchCopy } from '../src/localization/search-copy.mjs';
import { indexExclusion } from '../src/localization/index-exclusions.mjs';

const length = value => [...value.normalize('NFC')].length;

test('place facts stay aligned with the owner-authorised SERVED_PLACES list', async () => {
  const source = await readFile(new URL('../src/content/phase3/places.ts', import.meta.url), 'utf8');
  const rows = [...source.matchAll(/slug: '([^']+)', name: '([^']+)', setting: '(\w+)', topics: \['(\w+)', '(\w+)'/g)];
  assert.equal(rows.length, 20);
  for (const [, slug, name, setting, a, b] of rows) assert.deepEqual(placeFacts[slug], [name, setting, a, b], slug);
  assert.equal(Object.keys(placeFacts).length, 20);
});

test('zone pages in IT/EN/DE have specific, unique search copy within display limits', () => {
  const descriptions = new Set();
  for (const locale of ['it', 'en', 'de']) for (const slug of Object.keys(placeFacts)) {
    const copy = searchCopy({ id: `place-${slug}`, locale, title: `${placeFacts[slug][0]}: x` });
    assert.match(copy.title, new RegExp(placeFacts[slug][0]));
    assert.match(copy.title, / \| Marenetto Build$/);
    assert.ok(length(copy.title) <= 62, copy.title);
    assert.ok(length(copy.description) <= 165, copy.description);
    assert.doesNotMatch(copy.description, /Venti zone ordinarie/);
    descriptions.add(copy.description);
  }
  assert.equal(descriptions.size, 60);
});

test('zone pages outside IT/EN/DE are excluded from the index and sitemap', () => {
  assert.equal(indexExclusion({ id: 'place-gangi', locale: 'it', path: '/zone-servite/gangi' }), undefined);
  assert.equal(indexExclusion({ id: 'place-gangi', locale: 'en', path: '/en/x' }), undefined);
  assert.equal(indexExclusion({ id: 'place-gangi', locale: 'de', path: '/de/x' }), undefined);
  for (const locale of ['fr', 'es', 'nl', 'pt', 'ru', 'pl', 'sv', 'no', 'da', 'ar'])
    assert.ok(indexExclusion({ id: 'place-gangi', locale, path: `/${locale}/x` }), locale);
  assert.equal(indexExclusion({ id: 'zones', locale: 'fr', path: '/fr/zones' }), undefined);
});

test('main Italian pages and foreign homes no longer use template descriptions', () => {
  for (const id of ['home', 'services', 'process', 'abroad', 'request', 'contact', 'zones', 'service-local']) {
    const copy = searchCopy({ id, locale: 'it', title: 'x', description: '' });
    assert.equal(copy, seoOverride({ id, locale: 'it' }) && copy);
    assert.doesNotMatch(copy.description, /Scopri il tema e i collegamenti utili/);
  }
  for (const locale of Object.keys(homeHeadings)) {
    assert.match(homeHeadings[locale], /Cefal|Чефалу/);
    assert.doesNotMatch(searchCopy({ id: 'home', locale }).description, /Explore this subject|Lesen Sie mehr zum Thema/);
  }
});
