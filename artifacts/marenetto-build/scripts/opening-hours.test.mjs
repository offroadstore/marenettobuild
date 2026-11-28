import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

const result = await build({
  stdin: {
    contents: `
      export { companyStructuredData } from './src/config/contact';
    `,
    resolveDir: new URL('../', import.meta.url).pathname,
  },
  bundle: true, write: false, platform: 'node', format: 'esm',
});
const { companyStructuredData } =
  await import('data:text/javascript;base64,' + Buffer.from(result.outputFiles[0].text).toString('base64'));

const origin = 'https://www.marenettobuild.com';
const expected = [{
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  opens: '08:00',
  closes: '20:00',
}];

test('shared GeneralContractor opens Monday–Saturday 08:00–20:00, with Sunday closed', () => {
  const company = JSON.parse(JSON.stringify(companyStructuredData(origin)));
  assert.equal(company['@type'], 'GeneralContractor');
  assert.deepEqual(company.openingHoursSpecification, expected);
  assert.ok(!company.openingHoursSpecification.some(spec => spec.dayOfWeek.includes('Sunday')));
});

test('company hours serialize as Schema.org JSON-LD with valid day and time values', () => {
  const document = JSON.parse(JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [companyStructuredData(origin)],
  }));
  const hours = document['@graph'][0].openingHoursSpecification;
  assert.deepEqual(hours, expected);
  for (const spec of hours) {
    assert.match(spec.opens, /^([01]\d|2[0-3]):[0-5]\d$/);
    assert.match(spec.closes, /^([01]\d|2[0-3]):[0-5]\d$/);
    assert.equal(new Set(spec.dayOfWeek).size, 6);
  }
});
