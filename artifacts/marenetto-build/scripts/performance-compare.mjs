import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { editorialTopology } from './test-support/editorial-topology.mjs';
import { decode } from './global-seo-audit.mjs';
import { compareSchemas,normalizeGeneratedIds } from './performance-comparison.mjs';

const root = new URL('../../../generated-artifacts/performance/', import.meta.url);
const json = async file => JSON.parse(await readFile(new URL(file, root), 'utf8'));
const before = await json('candidate-before/http.json');
const after = await json('candidate-after/http.json');
const live = await json('live-before/http.json');
const publicRoot=new URL('../dist/public/',import.meta.url);
const manifest=JSON.parse(await readFile(new URL('route-manifest.json',publicRoot),'utf8'));
const digest = value => createHash('sha256').update(value).digest('hex');
const raw = async (label, path) => JSON.parse(gunzipSync(await readFile(new URL(`${label}/raw/${digest(path)}.json.gz`, root))).toString());
function comparable(html) {
  // No text, dates, links, images or legal copy are discarded. JSON-LD is
  // separately compared in full, including strictly validated static restores.
  const source = normalizeGeneratedIds(html).replace(/<script type="application\/json" id="editorial-active">[\s\S]*?<\/script>/g, '')
    .replaceAll('info@marenettobuild.com', 'info@marenetto.com')
    .replaceAll('<ol tabindex="-1" class="fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]"></ol>','')
    .replaceAll('<div role="region" aria-label="Notifications (F8)" tabindex="-1" style="pointer-events:none"></div>','')
    .replace(/<template data-page-module="(?:library|network|atelier|professionals|property|legal|notices|arabicLibrary|arabicEditorial|arabicArchive|areas|series|historical|notFound)"><\/template>/g,'')
    .replaceAll('<!--$-->', '').replaceAll('<!--/$-->', '');
  const [head, ...rest] = source.split('</head>');
  return head
    .replace(/<script\b(?=[^>]*\bsrc="\/assets\/)[^>]*>[\s\S]*?<\/script>/g, '')
    .replace(/<link\b(?=[^>]*\brel="(?:modulepreload|stylesheet)")(?=[^>]*\bhref="\/assets\/)[^>]*>/g, '')
    .replace(/>\s+</g, '><') + '</head>' + rest.join('</head>');
}
const rows = [], regressions = [], documents = new Map();
for (const row of after.rows) {
  const previous = before.rows.find(item => item.path === row.path);
  if (!previous) { regressions.push({ path: row.path, reason: 'URL aggiunta' }); continue; }
  const oldDocument = await raw('candidate-before', row.path), newDocument = await raw('candidate-after', row.path);
  documents.set(row.path, newDocument.body);
  const staticFile=manifest.pages[row.path];
  const staticHTML=staticFile?await readFile(new URL(staticFile,publicRoot),'utf8'):'';
  const schemaComparison=compareSchemas(oldDocument.body.replaceAll('info@marenettobuild.com','info@marenetto.com'),newDocument.body,staticHTML);
  const oldComparable = comparable(schemaComparison.before), newComparable = comparable(schemaComparison.after);
  const same = oldComparable === newComparable;
  if (!same) {
    let offset = 0; while (oldComparable[offset] === newComparable[offset] && offset < oldComparable.length) offset++;
    regressions.push({ path: row.path, reason: 'Differenza non esclusa', offset, before: oldComparable.slice(Math.max(0, offset - 100), offset + 300), after: newComparable.slice(Math.max(0, offset - 100), offset + 300) });
  }
  rows.push({ path: row.path, statusBefore: previous.status, statusAfter: row.status, htmlBefore: previous.htmlBytes, htmlAfter: row.htmlBytes,
    snapshotBefore: previous.snapshotBytes, snapshotAfter: row.snapshotBytes, encodingBefore: previous.encoding ?? 'identity', encodingAfter: row.encoding ?? 'identity',
    varyAfter: row.vary ?? '', canonical: row.canonical, h1: row.h1,
    title: row.title, description: row.description, locale: row.locale,
    lang: newDocument.body.match(/<html\b[^>]*\blang="([^"]+)"/)?.[1],
    dir: newDocument.body.match(/<html\b[^>]*\bdir="([^"]+)"/)?.[1],
    missingAlt: row.inadequateAlt.length, headingGaps: row.hierarchy.length, schemaIssues: row.jsonldIssues.length, schemasRestoredToSSR:schemaComparison.promoted, equivalentArticleURLReferences:schemaComparison.equivalentArticleURLReferences??[], equalExceptAuthorizedChanges: same,
    oldComparableSHA256: digest(oldComparable), newComparableSHA256: digest(newComparable) });
}
const paths = new Set(after.rows.map(row => row.path));
const removed = before.rows.filter(row => !paths.has(row.path)).map(row => row.path);
const reciprocalErrors = [];
for (const row of after.rows) {
  for (const alternate of row.alternates) {
    const peer = after.rows.find(item => new URL(alternate.href).pathname === item.path);
    if (!peer || !peer.alternates.some(link => new URL(link.href).pathname === row.path)) reciprocalErrors.push({ path: row.path, target: alternate.href });
  }
}
const duplicates = key => Object.values(Object.groupBy(after.rows, row => row[key])).filter(group => group.length > 1).map(group => ({ value: group[0][key], paths: group.map(row => row.path) }));
const linkChecks = [], linkFailures = [];
if (process.argv.includes('--links')) {
  const targets = new Map();
  for (const row of after.rows) for (const link of row.links) {
    try {
      const url = new URL(link, 'https://www.marenettobuild.com' + row.path);
      if (url.origin === 'https://www.marenettobuild.com') targets.set(url.pathname + url.search + url.hash, url);
    } catch { linkFailures.push({ source: row.path, link, reason: 'URL non valida' }); }
  }
  const snapshot = await json('candidate-after/active.json');
  const topology = await editorialTopology({ snapshot, publicIndexing: true, publicMediaOrigin: 'http://localhost:80' });
  const queue = [...targets];
  const headers = { 'x-forwarded-host': 'www.marenettobuild.com', 'x-forwarded-proto': 'https' };
  try {
    await Promise.all(Array.from({ length: 2 }, async () => {
      while (queue.length) {
        const [link, url] = queue.shift();
        if (/^\/(?:api|internal|sign-in|sign-up|owner-demo)(?:\/|$)/.test(url.pathname)) {
          linkChecks.push({ link, excluded: 'Superficie non SEO; nessuna richiesta privata' }); continue;
        }
        try {
          let pathname = url.pathname, status, body, hops = 0;
          const visited = new Set();
          while (hops++ < 6) {
            if (visited.has(pathname)) throw Error('Redirect loop');
            visited.add(pathname);
            if (documents.has(pathname)) { body = documents.get(pathname); status = after.rows.find(r => r.path === pathname).status; break; }
            const response = await fetch(topology.origin + pathname + url.search, { headers, redirect: 'manual', signal: AbortSignal.timeout(15000) });
            status = response.status;
            if ([301, 302, 307, 308].includes(status)) {
              const target = new URL(response.headers.get('location'), 'https://www.marenettobuild.com');
              if (target.origin !== 'https://www.marenettobuild.com') throw Error('Redirect esterno non seguito');
              pathname = target.pathname; continue;
            }
            body = await response.text(); break;
          }
          if (body === undefined) throw Error('Troppi redirect');
          const fragment = !url.hash || [...body.matchAll(/\b(?:id|name)="([^"]*)"/g)].some(m => decode(m[1]) === decodeURIComponent(url.hash.slice(1)));
          const check = { link, target: pathname, status, fragment, hops };
          linkChecks.push(check);
          if (status >= 400 || !fragment) linkFailures.push(check);
        } catch (error) { linkFailures.push({ link, error: error.message, unverified: true }); }
      }
    }));
  } finally { await topology.close(); }
}
const result = {
  at: new Date().toISOString(), state: 'NON PRONTO PER REPUBLISH',
  counts: { liveBefore: live.rows.length, candidateBefore: before.rows.length, candidateAfter: after.rows.length, liveHttpErrors: live.errors.length, beforeHttpErrors: before.errors.length, afterHttpErrors: after.errors.length, retries: 0 },
  added: after.rows.filter(row => !before.rows.some(old => old.path === row.path)).map(row => row.path), removed,
  regressions, reciprocalErrors, duplicateTitles: duplicates('title'), duplicateDescriptions: duplicates('description'),
  linkChecks, linkFailures, linkChecksRequested: process.argv.includes('--links'),
  htmlExceptions: rows.filter(row => row.htmlAfter >= 150000),
  seoFindings: after.rows.filter(row => row.status !== 200 || row.h1 !== 1 || row.inadequateAlt.length || row.hierarchy.length || row.jsonldIssues.length)
    .map(row => ({ path: row.path, status: row.status, h1: row.h1, alt: row.inadequateAlt.length, hierarchy: row.hierarchy.length, jsonld: row.jsonldIssues })),
  normalization: ['Solo stato editorial-active', 'Script, modulepreload e stylesheet generati /assets nel solo head', 'Commenti React Suspense', 'Sostituzione email esatta autorizzata', 'Solo spazi fra tag nel head dopo rimozione delle risorse generate', 'Solo template vuoti data-page-module delle 14 famiglie elencate nel confronto', 'Solo i precedenti contenitori ol e region vuoti delle notifiche, con tutti gli attributi esatti verificati nel confronto', 'Rinumerazione biunivoca dei soli ID React generati e relativi riferimenti negli attributi; non nel testo', 'Posizione dei blocchi JSON-LD e ordine delle chiavi JSON, senza scartarne i valori', 'Ripristino nel primo HTML del grafo già prodotto dal generatore statico invariato: accettato solo se identico al relativo file statico e se conserva esattamente l’organizzazione precedente; tipi ripristinati elencati per URL'],
  articleURLReferenceNormalization:'Solo url duplicato omesso dal grafo statico arabo: accettato se identico al mainEntityOfPage e al prefisso dello stesso @id #article; riferimenti elencati per URL, nessun diverso URL o altro campo ignorato.',
  rows,
};
await mkdir(new URL('delivery/', root), { recursive: true });
await writeFile(new URL('delivery/audit-per-url.json', root), JSON.stringify(result, null, 2));
const columns = ['path','locale','statusBefore','statusAfter','htmlBefore','htmlAfter','snapshotBefore','snapshotAfter','encodingBefore','encodingAfter','varyAfter','canonical','h1','lang','dir','missingAlt','headingGaps','schemaIssues','schemasRestoredToSSR','equivalentArticleURLReferences','equalExceptAuthorizedChanges','title','description'];
const cell = value => `"${String(value ?? '').replaceAll('"', '""')}"`;
await writeFile(new URL('delivery/audit-per-url.csv', root), '\ufeff' + [columns, ...rows.map(row => columns.map(key => row[key]))].map(row => row.map(cell).join(',')).join('\r\n'));
console.log(JSON.stringify({ counts: result.counts, regressions: regressions.length, removed: removed.length, reciprocalErrors: reciprocalErrors.length, htmlExceptions: result.htmlExceptions.length, seoFindings: result.seoFindings.length, duplicateTitles: result.duplicateTitles.length, duplicateDescriptions: result.duplicateDescriptions.length }));
