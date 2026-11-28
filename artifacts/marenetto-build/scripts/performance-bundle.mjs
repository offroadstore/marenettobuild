// Lossless evidence packaging. Deduplicate only identical serialized state
// fragments; reconstructing prefix + blob + suffix must reproduce every byte.
import { readFile, writeFile, mkdir, readdir, copyFile,rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
const root = new URL('../../../generated-artifacts/performance/', import.meta.url);
const out = new URL('delivery/evidence/', root);
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const blobs = new Set(), records = [];
// Rebuild only generated staging, never the retained raw acquisitions.
await rm(out,{recursive:true,force:true});
await mkdir(new URL('blobs/', out), { recursive: true });
for (const label of ['live-before', 'candidate-before', 'candidate-pre-schema', 'candidate-after']) {
  await mkdir(new URL(`records/${label}/`, out), { recursive: true });
  const rawDir = new URL(`${label}/raw/`, root);
  for (const file of await readdir(rawDir)) {
    if (!file.endsWith('.json.gz')) continue;
    const compressed = await readFile(new URL(file, rawDir));
    const original = gunzipSync(compressed), text = original.toString('utf8');
    const body = JSON.parse(text).body;
    const state = body.match(/<script type="application\/json" id="editorial-active">([\s\S]*?)<\/script>/)?.[1];
    let prefix = text, suffix = '', blob = null;
    if (state) {
      const encoded = JSON.stringify(state).slice(1, -1);
      const offset = text.indexOf(encoded);
      if (offset < 0) throw Error('Cannot locate exact serialized state: ' + file);
      prefix = text.slice(0, offset); suffix = text.slice(offset + encoded.length);
      blob = sha(encoded);
      if (!blobs.has(blob)) {
        await writeFile(new URL(`blobs/${blob}.txt`, out), encoded);
        blobs.add(blob);
      }
      if (sha(prefix + encoded + suffix) !== sha(original)) throw Error('Non-lossless evidence transformation');
    }
    const name = `records/${label}/${file.replace(/\.gz$/, '')}`;
    const record = { prefix, blob, suffix, originalBytes: original.length, originalSHA256: sha(original), wrapperGzipSHA256: sha(compressed) };
    await writeFile(new URL(name, out), JSON.stringify(record));
    records.push({ file: name, originalBytes: original.length, originalSHA256: record.originalSHA256 });
  }
  for (const file of ['http.json', 'browser.json', 'sitemap.xml']) {
    try { await copyFile(new URL(`${label}/${file}`, root), new URL(`${label}-${file}`, out)); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
}
for (const file of ['build-fingerprint.json','transport-evidence.json','email-inventory.json','validation-plan.json']) {
  await copyFile(new URL(file, root), new URL(file, out));
}
for (const file of await readdir(new URL('delivery/',root))) {
  if(/\.(?:json|csv|html|jpg|png|md)$/.test(file))
    await copyFile(new URL(`delivery/${file}`, root), new URL(file, out));
}
await mkdir(new URL('continuation/',out),{recursive:true});
for(const file of await readdir(new URL('continuation/',root)))if(/\.(?:json|log|md|sha256)$/.test(file))
  await copyFile(new URL(`continuation/${file}`,root),new URL(`continuation/${file}`,out));
await mkdir(new URL('scripts/',out),{recursive:true});
await copyFile(new URL('./performance-evidence-restore.mjs',import.meta.url),new URL('scripts/performance-evidence-restore.mjs',out));
const outcome=JSON.parse(await readFile(new URL('delivery/misure-prima-dopo.json',root),'utf8')).status;
await writeFile(new URL('manifest.json', out), JSON.stringify({ at: new Date().toISOString(), format: 'lossless-serialized-state-deduplication-v1', records, blobs: blobs.size }, null, 2));
await writeFile(new URL('README.txt', out), `Marenetto Build — evidenze tecniche, ${outcome}.

Sono incluse ${records.length} risposte HTTP: tre acquisizioni delle 1099
pagine della sitemap più i tre XML, con header e documenti integrali,
oltre a rete browser, misure e verifiche.
Il baseline browser del vecchio candidato locale non è disponibile:
questa mancanza è dichiarata nel rapporto, non ricostruita.

Per evitare migliaia di copie identiche del vecchio JSON editoriale,
la rappresentazione originale di ogni risposta è archiviata senza perdita
come prefix + blobs/<blob>.txt + suffix. Se blob è null: soltanto prefix.
Le proprietà prefix/suffix sono stringhe JSON e vanno decodificate
prima della concatenazione. Il blob contiene i byte UTF-8 letterali,
non un oggetto da riserializzare. SHA-256 e lunghezza del risultato
devono coincidere con originalSHA256 e originalBytes.
Il risultato è esattamente il JSON di evidenza iniziale decompresso,
non una versione normalizzata dell'HTML. wrapperGzipSHA256 documenta
anche l'involucro gzip originale generato dalla cattura, non il trasporto HTTP.
Il programma di verifica/reidratazione è in scripts/performance-evidence-restore.mjs.
Da una cartella contenente evidence/: node evidence/scripts/performance-evidence-restore.mjs evidence
L'argomento facoltativo successivo indica una cartella in cui ricostruire i file.
candidate-pre-schema conserva anche la cattura intermedia precedente al ripristino
dei grafi strutturati completi nelle risposte dinamiche.

Le misure candidate usano un processo web produttivo e uno snapshot
pubblico verificato congelato; non sono misure di una nuova pubblicazione.
L'API pubblica del banco di prova proietta quello snapshot verificato;
le scritture ai moduli e ai raccoglitori analitici sono simulate.
Gli SDK GA4 e Clerk provati sono quelli reali. Integrazioni inattive,
accessi reali con account e console private non sono dichiarati provati.
I log continuation conservano anche i tentativi falliti: i riepiloghi
node/browser-regression-coverage.json riconciliano gli esiti risolti,
senza sommare successi ripetuti o nascondere esclusioni.
Il rapporto distingue le prove del candidato dai controlli pubblici
ancora necessari. Nessuna pubblicazione o mutazione della produzione.
`);
execFileSync('python3', ['-m', 'zipfile', '-c', new URL('delivery/evidenze-tecniche.zip', root).pathname, out.pathname], { stdio: 'inherit' });
console.log(JSON.stringify({ records: records.length, blobs: blobs.size, archive: 'delivery/evidenze-tecniche.zip' }));
