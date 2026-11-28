import { readFile, writeFile, mkdir } from 'node:fs/promises';
const directory = new URL('../../../generated-artifacts/performance/', import.meta.url);
const json = async file => JSON.parse(await readFile(new URL(file, directory), 'utf8'));
const audit = await json('delivery/audit-per-url.json');
const before = await json('live-before/browser.json');
const after = await json('candidate-after/browser.json');
const transport = await json('transport-evidence.json');
const email = await json('email-inventory.json');
const csp = await json('delivery/csp-candidate.json');
const providers = await json('delivery/integration-inventory.json');
const budget = await json('continuation/final-budget.log');
const nodeCoverage=await json('delivery/node-regression-coverage.json');
const browserCoverage=await json('delivery/browser-regression-coverage.json');
const completionValidation=await json('delivery/completion-validation.json').catch(error=>{if(error.code==='ENOENT')return null;throw error;});
const routeChecks = (await readFile(new URL('continuation/final-routes.log', directory), 'utf8')).replace(/\u001b\[[\d;]*[A-Za-z]/g,'');
const routeCount = routeChecks.match(/^\s+(\d+) passed\b/m)?.[1];
const testCount=nodeCoverage.total;
const failedCount=nodeCoverage.unresolvedFailures.length;
const html = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const bytes = value => new Intl.NumberFormat('it-IT').format(value ?? 0);
const sum = (rows, key) => rows.reduce((n, row) => n + (row[key] ?? 0), 0);
const isScript=row=>row.type==='Script'||/javascript|ecmascript/.test(row.mime??'')||/\.m?js$/.test(new URL(row.url).pathname);
const types = measurement => Object.entries(Object.groupBy(measurement.network, row => row.type)).map(([type, resources]) => ({
  type, requests: resources.length, transferredBytes: sum(resources, 'transferredBytes'),
}));
const metrics = after.map(page => {
  const old = before.find(item => item.path === page.path);
  const http = audit.rows.find(row => row.path === page.path);
  const scripts = new Set(page.network.filter(isScript).map(row => row.url));
  const css = new Set(page.network.filter(row => row.type === 'Stylesheet').map(row => row.url));
  const oldScripts = new Set(old?.network.filter(isScript).map(row => row.url) ?? []);
  const oldCss = new Set(old?.network.filter(row => row.type === 'Stylesheet').map(row => row.url) ?? []);
  return {
    path: page.path, htmlBefore: http?.htmlBefore, htmlAfter: http?.htmlAfter, snapshotBefore: http?.snapshotBefore, snapshotAfter: http?.snapshotAfter,
    htmlTransferredBefore: old?.network.find(row => row.type === 'Document')?.transferredBytes,
    htmlTransferredAfter: page.network.find(row => row.type === 'Document')?.transferredBytes,
    jsTransferredBefore: old ? sum(old.network.filter(isScript), 'transferredBytes') : null,
    jsTransferredAfter: sum(page.network.filter(isScript), 'transferredBytes'),
    jsRawBefore: old ? sum(old.state.resources.filter(row => oldScripts.has(row.url)), 'decodedBytes') : null,
    jsRawAfter: sum(page.state.resources.filter(row => scripts.has(row.url)), 'decodedBytes'),
    cssRawBefore: old ? sum(old.state.resources.filter(row => oldCss.has(row.url)), 'decodedBytes') : null,
    cssTransferredBefore: old ? sum(old.network.filter(row => row.type === 'Stylesheet'), 'transferredBytes') : null,
    cssRawAfter: sum(page.state.resources.filter(row => css.has(row.url)), 'decodedBytes'),
    cssTransferredAfter: sum(page.network.filter(row => row.type === 'Stylesheet'), 'transferredBytes'),
    totalTransferredBefore: old ? sum(old.network, 'transferredBytes') : null, totalTransferredAfter: sum(page.network, 'transferredBytes'),
    lcpBeforeMs: old?.state.lcp, lcpAfterMs: page.state.lcp, clsBefore: old?.state.cls, clsAfter: page.state.cls,
    browserErrors: page.pageErrors, httpErrors: page.network.filter(row => row.status >= 400).map(row => ({ url: row.url, status: row.status })),
    cspViolations: page.state.violations, typesBefore: old ? types(old) : [], typesAfter: types(page),
  };
});
const problems = [];
if(budget.failures.length)problems.push(`Budget o coerenza SSR/idratata: ${budget.failures.length} rilievi; vedere final-budget.log.`);
if(audit.regressions.length||audit.added.length||audit.removed.length||audit.htmlExceptions.length||audit.reciprocalErrors.length||audit.duplicateTitles.length||audit.duplicateDescriptions.length||audit.seoFindings.length||audit.linkFailures.length)problems.push('Audit documentale/SEO non completamente superato: vedere audit-per-url.json.');
if(audit.counts.liveHttpErrors||audit.counts.beforeHttpErrors||audit.counts.afterHttpErrors)problems.push('Acquisizione HTTP incompleta.');
if(transport.failures.length)problems.push('Prove di trasporto non completamente superate.');
if(csp.result!=='passed'||csp.violations.length||csp.pageErrors.length)problems.push('Matrice CSP non superata.');
if(failedCount!==0||!testCount||browserCoverage.unresolvedFailures.length||!routeCount||/^\s+\d+ failed\b/m.test(routeChecks))problems.push('Suite finali non completamente superate.');
const limitations = [
  'Il baseline HTTP del vecchio candidato è conservato; il suo baseline browser non è disponibile. Il primo tentativo non ha trovato Chromium e non è stato sostituito con una ricostruzione dichiarata autentica. Le misure browser prima sono del sito pubblico precedente.',
  'Verifica degli header della nuova versione sul dominio pubblico ancora da eseguire dal titolare dopo il proprio republish. Nessuna pubblicazione è stata eseguita.',
  ...csp.unverified,
  'Search Console e Bing: nessun accesso ai rapporti privati o modifica delle proprietà; non si dichiara risolto un avviso non consultato. La CSP del browser non governa le richieste server-server.',
  'Nei log API di sviluppo sono comparsi MaxListenersExceededWarning per stream PassThrough durante alcune letture storage. Le risposte media osservate sono riuscite e la rete delle quattro visite finali non contiene errori HTTP; non è dimostrata una perdita di memoria. Nessun limite dei listener è stato alzato e nessun warning è stato silenziato; non è stato eseguito un collaudo di carico prolungato.',
];
if(completionValidation&&completionValidation.status!=='passed')problems.push('Validazione conclusiva configurata non ancora interamente superata.');
const status=problems.length?'NON PRONTO PER REPUBLISH':'PRONTO PER REPUBLISH';
const table = (headers, rows) => `<table><thead><tr>${headers.map(h => `<th>${html(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${html(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const content = `<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Marenetto Build — verifica tecnica prima del republish</title>
<style>body{font:16px/1.55 system-ui,sans-serif;color:#1f2d35;max-width:1160px;margin:auto;padding:36px 24px;background:#faf9f5}h1,h2{line-height:1.2}h2{margin-top:40px}table{border-collapse:collapse;width:100%;font-size:14px;display:block;overflow-x:auto}td,th{padding:9px 12px;text-align:left;border:1px solid #d2d6d5;vertical-align:top}th{background:#e9edeb}.status{padding:16px;background:#fee4de;border-left:5px solid #a43526;font-weight:700}.note{background:#eef2f0;padding:18px}code,pre{font:14px/1.5 ui-monospace,monospace}pre{padding:16px;background:#e9edeb;overflow:auto}small{color:#52616a}</style>
<h1>Marenetto Build<br>Verifica tecnica prima del republish</h1>
<p>${html(new Date().toISOString())} — rapporto sul candidato locale. Produzione consultata soltanto in lettura.</p>
<p class="status" style="background:${problems.length?'#ffebe9':'#e5f4eb'};border-color:${problems.length?'#d1242f':'#247a45'}">${status} — candidato verificato, non pubblicato. Il republish resta al titolare.</p>
<h2>Risultati confermati</h2>
<ul><li>1.099 URL iniziali sul sito vivo, 1.099 sul candidato precedente, ${audit.counts.candidateAfter} sul candidato attuale. Errori HTTP di acquisizione: ${audit.counts.liveHttpErrors}/${audit.counts.beforeHttpErrors}/${audit.counts.afterHttpErrors}; ritentativi: 0.</li>
<li>${audit.regressions.length} differenze documentali fuori dalla lista di trasformazioni autorizzate; ${audit.added.length} URL aggiunte e ${audit.removed.length} rimosse. Nessun testo spostato esclusivamente nel browser.</li>
<li>${audit.htmlExceptions.length} pagine oltre 150.000 byte HTML non compressi. Stato serializzato ridotto ai dettagli della pagina e a una revisione del trasporto distinta dai digest editoriali.</li>
<li>${audit.reciprocalErrors.length} errori di reciprocità hreflang; ${audit.duplicateTitles.length} gruppi di title duplicati; ${audit.duplicateDescriptions.length} gruppi di description duplicate; ${audit.seoFindings.length} rilievi di status, H1, gerarchia, alt nel contenuto principale e JSON-LD/FAQ visibili nella verifica iniziale.</li>
<li>${audit.linkChecks.length} destinazioni interne controllate o esplicitamente escluse perché private; ${audit.linkFailures.length} rilievi link/ancore, elencati nel JSON allegato.</li>
<li>${audit.rows.filter(row=>row.schemasRestoredToSSR?.length).length} risposte dinamiche ora conservano nel primo HTML il grafo strutturato completo già prodotto dal generatore statico invariato e dal client. Il confronto ammette questo ripristino solo quando coincide esattamente con il relativo file statico e conserva i dati aziendali precedenti; i tipi ripristinati sono elencati per URL anche nel CSV. Nessuna nuova affermazione editoriale è stata introdotta.</li>
<li>Su ${audit.rows.filter(row=>row.equivalentArticleURLReferences?.length).length} edizioni arabe il grafo statico non ripete la proprietà Article.url: lo stesso identico URL rimane in mainEntityOfPage e nello stesso identificatore #article. Questa sola equivalenza di riferimento è verificata ed elencata nel CSV; URL diversi, titoli, lingue, date, immagini e altri valori non sono normalizzati via.</li>
<li>Compressione verificata su HTML, JavaScript, CSS, JSON web/API, SVG e XML: ${transport.rows.length} richieste di controllo; ${transport.failures.length} errori. Brotli, gzip, identity, qualità, Vary, HEAD, byte, errori, immagini/font e assenza di doppia compressione coperti anche dai test automatici.</li>
<li>Redirect 301 /contatos → /pt/contatti/ con slash ripetuti, query conservata e frammento gestito nativamente dal browser.</li>
<li>${email.files} file sorgente, ${email.replacements} sostituzioni esatte di email. SHA-256 integrali prima/dopo e posizioni vincolate: nessuna riscrittura libera, nessun aggiornamento degli indici di approvazione. Le prove archivistiche esterne sono rimaste intatte.</li>
<li>Clerk, CMS e dipendenze riservate caricati solo quando richiesti. Il test browser ha confermato assenza iniziale di Clerk e chunk privati, navigazione IT↔AR, back/forward, refresh, indisponibilità, ritiro e recupero. Il report dettagliato è separato.</li></ul>
<h2>Quattro prime visite: byte effettivamente osservati</h2>
<p>Unità: byte, non KB. Prima = sito pubblico precedente; dopo = build web produttiva locale, snapshot editoriale verificato congelato e API isolata compressa equivalente per il contratto pubblico. Origine HTTPS WWW virtualizzata e HTTP/2 nel solo laboratorio, senza modificare DNS o produzione; negoziazione Content-Encoding reale del browser. Media pubblici richiesti all’API di sviluppo; dati recensioni non attivati. Configurazione pubblica GA4 reale in modalità diretta, senza consenso nel nuovo contesto: nessun tracker iniziale. Queste differenze di ambiente limitano il confronto totale.</p>
<p>I byte trasferiti sono quelli segnalati da Chrome tramite encodedDataLength e includono l’overhead osservato: non vengono equiparati al solo Content-Length. I byte raw degli asset provengono da decodedBodySize.</p>
${table(['Pagina','HTML raw prima / dopo','HTML trasferito prima / dopo','JSON incorporato prima / dopo','JS trasferiti prima / dopo','JS raw prima / dopo','CSS raw prima / dopo','CSS trasferiti prima / dopo','Totale prima / dopo'], metrics.map(m => [
  m.path, `${bytes(m.htmlBefore)} / ${bytes(m.htmlAfter)}`, `${bytes(m.htmlTransferredBefore)} / ${bytes(m.htmlTransferredAfter)}`, `${bytes(m.snapshotBefore)} / ${bytes(m.snapshotAfter)}`,
  `${bytes(m.jsTransferredBefore)} / ${bytes(m.jsTransferredAfter)}`, `${bytes(m.jsRawBefore)} / ${bytes(m.jsRawAfter)}`, `${bytes(m.cssRawBefore)} / ${bytes(m.cssRawAfter)}`, `${bytes(m.cssTransferredBefore)} / ${bytes(m.cssTransferredAfter)}`, `${bytes(m.totalTransferredBefore)} / ${bytes(m.totalTransferredAfter)}`,
]))}
<p class="note">Il budget JS richiesto è meno di 400.000 byte compressi complessivi. Sono inclusi tutti gli script scaricati fino a networkidle + 35 secondi, idratazione e primo polling compresi: tipo Script, MIME JavaScript e URL .js/.mjs, inclusi precaricamenti e import automatici. Il controllo non sottrae dipendenze condivise o richieste tardive. Dopo consenso si aggiungono l’SDK GA4 e le raccolte simulate; accedendo all’area privata si caricano i chunk riservati e Clerk. Queste richieste sono inventariate separatamente nella matrice CSP, non sommate alla prima visita senza consenso e non presentate come una seconda misura mobile con account autenticato.</p>
<h3>Risorse per tipo nel candidato</h3>
${metrics.map(m => `<h4>${html(m.path)}</h4>${table(['Tipo','Richieste','Byte trasferiti'],m.typesAfter.map(t => [t.type,t.requests,bytes(t.transferredBytes)]))}`).join('')}
<h2>Prestazioni mobili di laboratorio</h2>
<p>Chromium, viewport 390×844, scala 1, CPU rallentata 4×, latenza 150 ms, download ${bytes(1.6 * 1024 * 1024)} bit/s, upload ${bytes(750 * 1024)} bit/s; nuovo contesto senza consenso e cache disattivata. Un campione per pagina, non un percentile. Protocollo e risorse per tipo sono registrati nelle evidenze di rete. Il server locale non ha la latenza server del sito pubblico.</p>
${table(['Pagina','LCP prima / dopo (ms)','CLS prima / dopo','Errori browser / HTTP dopo'], metrics.map(m => [m.path, `${m.lcpBeforeMs ?? 'n.d.'} / ${m.lcpAfterMs ?? 'n.d.'}`, `${m.clsBefore ?? 'n.d.'} / ${m.clsAfter ?? 'n.d.'}`, `${m.browserErrors.length} / ${m.httpErrors.length}`]))}
<p>Non sono nuovi Core Web Vitals sul campo, non sono dati CrUX e non dimostrano un miglioramento del ranking. I dati del titolare (HTML 2.168 KB, index.js 3.316 KB, vendor.js 748 KB, CSS 305 KB, circa 6,3 MB trasferiti) sono conservati come dichiarazione separata, senza equipararli alle presenti misure.</p>
<h2>CSP e integrazioni: stato reale</h2>
<p>Content-Security-Policy bloccante è l’impostazione predefinita del server produttivo e delle risposte API pertinenti; Report-Only resta soltanto una modalità diagnostica esplicita. La preview Vite non viene usata come prova degli header produttivi. Non sono disponibili rapporti storici persistenti: zero segnalazioni archiviate non viene interpretato come zero violazioni.</p>
<p>Matrice controllata: ${html(csp.result)}, ${csp.violations.length} violazioni, ${csp.pageErrors.length} errori browser. Gli SDK GA4 e Clerk sono stati realmente scaricati. Le raccolte Google/Meta e le consegne dei moduli sono state intercettate prima di raggiungere i servizi, non eseguite realmente.</p>
<ul>${csp.steps.map(step=>`<li>${html(step)}</li>`).join('')}</ul>
${table(['Integrazione','Evidenza e limiti'],providers.rows.map(row=>[row.integration,row.evidence]))}
<p>Eccezioni circoscritte conservate: sorgenti già approvate di GA4/Tag Manager e protezione Clerk; origine esatta del tenant Clerk configurato e challenges.cloudflare.com per le verifiche legittime. Il percorso opaco /api/__clerk/ conserva gli header del fornitore senza sovrapporre la CSP generica delle risposte JSON: evita di rompere worker e documenti del proxy non assimilabili all’API applicativa. style-src conserva unsafe-inline per gli stili React esistenti; script-src non aggiunge unsafe-inline, unsafe-eval o wildcard generiche. JSON-LD e stato JSON restano non eseguibili. Nessun nuovo tracker, nessuna modifica di account, Secrets o fornitori.</p>
<h2>Controlli di compilazione e regressione</h2>
${completionValidation?`<p>Validazione conclusiva configurata: ${html(completionValidation.status)}. ${html(completionValidation.summary)} I log integrali e il controllo mirato della simulazione di rete sono conservati nell’archivio.</p>`:''}
<ul><li>Typecheck completo del workspace: superato. Build produttiva web e build produttiva API: superate; log conservati.</li>
<li>Regressioni Node: ${testCount} controlli coperti, ${failedCount} errori irrisolti. Primo passaggio completo: ${nodeCoverage.runs[0].pass} superati e un’asserzione sul precedente nome della variabile da aggiornare; rietestata soltanto l’asserzione interessata. Aggiunti controlli sulle alternative testuali necessarie alle immagini Atelier e sull’applicazione unica degli aggiornamenti del titolare ai dati già finalizzati. Route/browser: primo passaggio ${browserCoverage.initial.passed} superati, ${browserCoverage.initial.failed} falliti, ${browserCoverage.initial.skipped} esclusi; rieseguiti tutti i casi dei sei file interessati nei due ambienti: ${browserCoverage.corrected.passed} superati, un errore e ${browserCoverage.corrected.skipped} esclusi. Il successivo controllo completo ha mantenuto tutti i 1.347 titoli, ma ha rilevato 24 duplicazioni dei testi client: i dati già aggiornati subivano nuovamente le modifiche di inizializzazione. Eliminata la doppia applicazione nella trasformazione tecnica, senza riscrivere i testi sorgente, e rietestato il percorso di tutte le edizioni. Riconciliazione per progetto, file e titolo: ${browserCoverage.passed} casi distinti superati e nessun errore irrisolto; i successi ripetuti non sono sommati. Restano le ${browserCoverage.initial.skipped} esclusioni intenzionali originarie. Log integrali e riconciliazione conservati. Copertura: SEO HTTP/globale, metadati, font, editoria, indisponibilità, i18n/arabo, legalità, privacy/consenso, serie, trasporto, bootstrap concorrente e import degli originali immutabili.</li>
<li>Controllo del budget sulle quattro misure JavaScript e su tutto l’HTML: ${budget.failures.length} rilievi. Non è stato disabilitato o convertito in avviso. La coerenza prima/dopo idratazione verifica testo principale, footer, title/description, canonical, robots, hreflang, lingua/direzione e JSON-LD.</li>
<li>Le prove degli originali verificano che una normale esportazione non importi una nuova copia sotto il vecchio hash solo per il cambio di email. Nessuna revisione privata esistente è stata riscritta.</li></ul>
<h2>Esito dei controlli interni</h2>${problems.length?`<ol>${problems.map(problem => `<li>${html(problem)}</li>`).join('')}</ol>`:'<p>Nessun blocco interno rilevato dai controlli finali.</p>'}
<p>Route pubbliche divise per famiglia; codice CMS/Clerk isolato; cataloghi storici e localizzazione caricati per la lingua corrente. Dati di presentazione completi solo per la pagina verificata e corpi della rete professionale per la lingua richiesta; indice globale e metadati restano leggeri. Formatter locali conservati come funzioni statiche, senza eval. Il grafo degli import produttivi e tutte le richieste iniziali sono allegati in client-chunks.json. SSR resta completo: i moduli marcati dalla pagina vengono attesi prima dell’idratazione, non sostituiti con testo client-only.</p>
<h2>Evidenze conservate e limiti</h2>
<p>Risposte HTTP complete, compresse come archivi di evidenza, in generated-artifacts/performance/live-before/raw, candidate-before/raw e candidate-after/raw. Tabelle e inventari JSON riportano date, revisione base, conteggi e header. I log delle build conservano i nomi dei chunk con hash; la misura finale del candidato si riferisce ai file compilati presenti, non alla preview Vite.</p>
<p>L’archivio evidenze-tecniche.zip contiene anche le risposte integrali con deduplicazione senza perdita del solo stato serializzato identico. Prefix, blob e suffix ricostruiscono esattamente i byte UTF-8 di ciascun JSON di cattura; SHA-256 e lunghezze sono stati verificati per tutti i record. Non si tratta delle normalizzazioni usate nel confronto SEO: nell’archivio non viene eliminata alcuna differenza documentale.</p>
<p>La revisione Git riportata è la base del ramo, non un commit già pubblicato: le modifiche del candidato sono nel worktree. Un’impronta separata della build viene inclusa nelle evidenze di consegna. I tentativi di cattura browser falliti restano nei log; nessuna URL HTTP è stata eliminata per migliorare i conteggi.</p>
<p>I nomi con hash degli asset del sito vivo differiscono da quelli del vecchio build locale: non vengono dichiarati byte-identici. Le prove prima/dopo di conservazione documentale usano le due build locali, mentre la tabella delle misure browser distingue il sito vivo dal candidato. Search Console non è stata consultata: non si dichiara risolto alcun avviso non accessibile.</p>
<ul>${limitations.map(value=>`<li>${html(value)}</li>`).join('')}</ul>
<p>Il confronto esclude soltanto: ${audit.normalization.map(html).join('; ')}. Immagini, fonti, avvisi IA, date, testo legale, link e JSON-LD non sono esclusi. Eventuali rilievi dei link sono nel JSON per URL; non vengono nascosti come errori editoriali.</p>
<h2>Smoke test dopo il republish del titolare</h2>
<p>Non eseguire come attestazione della nuova versione finché il titolare non ha applicato e pubblicato questo candidato:</p>
<pre>node artifacts/marenetto-build/scripts/post-republish-smoke.mjs \\
  https://www.marenettobuild.com enforce</pre>
<p>Il comando esegue soltanto GET/HEAD: quattro pagine, compressione, MIME, CSP e redirect portoghese. Produce smoke.json ed esce con errore sui controlli non superati. Se la CSP è ancora Report-Only, l’attività resta incompleta: il parametro report-only permette un rilievo diagnostico, non approva il rilascio. Ripetere anche i viaggi browser e il controllo delle risorse delle quattro pagine, senza inviare eventi reali.</p>
</html>`;
await mkdir(new URL('delivery/', directory), { recursive: true });
await writeFile(new URL('delivery/rapporto-tecnico.html', directory), content);
await writeFile(new URL('delivery/misure-prima-dopo.json', directory), JSON.stringify({ at: new Date().toISOString(), status, metrics, problems,limitations }, null, 2));
await writeFile(new URL('delivery/bundle-iniziale.json',directory),JSON.stringify({at:new Date().toISOString(),environment:'production Node candidate; fresh mobile contexts without consent; complete automatic 35-second observation',published:false,pages:after.map(page=>({path:page.path,requests:page.network.filter(isScript),rawBytes:metrics.find(row=>row.path===page.path).jsRawAfter,transferredBytes:metrics.find(row=>row.path===page.path).jsTransferredAfter}))},null,2));
const columns = ['path','htmlBefore','htmlAfter','htmlTransferredBefore','htmlTransferredAfter','snapshotBefore','snapshotAfter','jsTransferredBefore','jsTransferredAfter','jsRawBefore','jsRawAfter','cssRawBefore','cssRawAfter','cssTransferredBefore','cssTransferredAfter','totalTransferredBefore','totalTransferredAfter','lcpBeforeMs','lcpAfterMs','clsBefore','clsAfter'];
const cell = value => `"${String(value ?? '').replaceAll('"', '""')}"`;
await writeFile(new URL('delivery/misure-prima-dopo.csv', directory), '\ufeff' + [columns, ...metrics.map(row => columns.map(column => row[column]))].map(row => row.map(cell).join(',')).join('\r\n'));
console.log('Rapporto italiano, CSV per URL e misure comparative preparati. Stato: '+status+'.');
