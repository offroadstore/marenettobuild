import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { readHistoricalEmailSource } from './email-source-authorization.mjs';
test('normal build exports historical originals with their exact pre-substitution bodies', async () => {
  const catalog = JSON.parse(await readFile(new URL('../../../generated-artifacts/editorial/catalog.json', import.meta.url), 'utf8'));
  const inventory = JSON.parse(await readHistoricalEmailSource('src/content/historical/index.json'));
  let checked = 0;
  for (const locale of catalog.locales) {
    let originals;
    try { originals = JSON.parse(await readHistoricalEmailSource(`src/content/historical/${locale}.json`)); }
    catch (error) { if (error.code === 'ENOENT') continue; throw error; }
    for (const record of catalog.records.filter(record => record.locale === locale && record.originalKey)) {
      assert.equal(record.originalBody, originals[record.originalKey]?.html ?? '', `${record.identity}:${locale}: immutable body`);
      assert.deepEqual(record.originalMetadata.immutableSnapshot, inventory.find(page => page.key === record.originalKey), `${record.identity}:${locale}: source metadata`);
      checked++;
    }
  }
  assert.ok(checked > 100);
});
