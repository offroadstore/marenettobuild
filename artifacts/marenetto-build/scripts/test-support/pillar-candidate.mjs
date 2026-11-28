import { readFile } from 'node:fs/promises';

// Isolated rendering fixture, never an activation request or a database write.
// Keep both audits on the same immutable catalog/index; do not recompute approval hashes.
export async function pillarCandidate() {
  const catalog = JSON.parse(await readFile(new URL('../../../../generated-artifacts/editorial/catalog.json', import.meta.url)));
  const index = JSON.parse(await readFile(new URL('../../src/content/commercial-release-index.json', import.meta.url)));
  const records = new Map([...catalog.deploymentSeries, ...catalog.commercialRelease.records].map(r => [`${r.identity}:${r.locale}`, r]));
  return [...records.values()].map(record => {
    const release = index.records.find(r => r.identity === record.identity && r.locale === record.locale);
    return {
      identity: record.identity, locale: record.locale, path: release?.path ?? record.path, kind: 'article',
      revisionId: 'isolated-pillar-candidate', aliases: [],
      content: record.content,
      ...(release ? { revisionHash: release.hash, sourceHash: release.sourceHash, indexingAuthorized: true } : {}),
    };
  });
}
