# Schema aziendale e FAQ dei quattro servizi

Rapporto del candidato, 28 novembre 2026. Nessuna pubblicazione eseguita.

## Perimetro e baseline

La revisione di partenza è `bd1d729`, successiva all'integrazione delle ottimizzazioni
SSR, dei cataloghi e del caricamento selettivo. Prima di modificare i contenuti è
stata eseguita una build produttiva e acquisita una baseline HTTP di 991 URL
della sitemap del candidato, con HTML grezzo, metadati, schema e collegamenti.
Il server usato è quello produttivo dell'applicazione, con host WWW e HTTPS
simulati e indicizzazione produttiva esplicitamente abilitata solo nel test.

Lo stato editoriale del confronto è una fixture isolata di 290 edizioni, composta
dal catalogo verificato e dal pacchetto già autorizzato: 120 puntate e 170 altre
edizioni commerciali. NON è una lettura del registro attivo di produzione, né
un'attivazione. La stessa fixture è stata usata prima e dopo. I digest esistenti
sono letti, mai ricalcolati come nuove approvazioni. La normale build ha verificato
i pacchetti, senza usare comandi di autorizzazione.

Prove grezze: `generated-artifacts/global-seo/{before,after}/`.
Confronto e matrice: `generated-artifacts/pillar-seo/invariants.json`.
Manifest originale: `generated-artifacts/pillar-seo/baseline-manifest.json`.
Impronte protette: `generated-artifacts/pillar-seo/protected.json`.
Questi output voluminosi sono esclusi da Git; gli script e questo rapporto restano
nel repository. Il rapporto HTML consegnato include la matrice completa.

## Modifiche

- Il produttore aziendale condiviso conserva identità, `@id`, recapiti, area
  servita e gli altri dati preesistenti. Aggiunge esclusivamente:
  `sameAs = ["https://maps.google.com/?cid=1030827322664352806",
  "https://g.page/r/CSb8LAj9O04OEBM"]`;
  `hasMap = "https://maps.google.com/?cid=1030827322664352806"`;
  `geo = {"@type":"GeoCoordinates","latitude":38.0305415,"longitude":13.9988257}`.
  Le coordinate sono numeri, non stringhe. Nessun orario introdotto.
- Le quattro aree hanno quattro FAQ ciascuna nelle dodici lingue richieste:
  it, en, de, fr, nl, es, pt, ru, pl, sv, no, da. Totale: 48 edizioni e 192
  domande/risposte. Rimane una sola sezione visibile e un solo FAQPage per pagina,
  entrambi alimentati dallo stesso catalogo.
- Ville e investimento aggiungono la verifica delle pratiche; esterni sostituisce
  l'indicazione generica «di solito sì» con una risposta condizionata alle verifiche
  del tecnico e aggiunge la zona di lavoro; superfici aggiunge i campioni su richiesta.
- Le introduzioni chiariscono destinatari e luogo con una frase pertinente.
  Nessun prezzo, tempo, garanzia, caso reale, cliente o rendimento è inventato.
  Le traduzioni spiegano CILA, SCIA e permesso di costruire come procedure
  italiane: non sono equivalenze con i titoli del paese del lettore.
- I link di approfondimento sono riferimenti separati dalla risposta testuale,
  non HTML inserito nei cataloghi. Le risposte nel FAQPage coincidono esattamente
  con i paragrafi visibili. Il link è scelto dal registro delle edizioni commerciali
  attive ed idonee, non dai vecchi originali o da un URL fornito nel testo.
  Una revisione attiva del pillar non eredita FAQ della composizione statica.
- L'arabo mantiene le quattro URL, le tre FAQ originarie per pagina, i testi,
  l'idoneità e il comportamento RTL. Riceve soltanto i nuovi dati aziendali
  condivisi; non viene cambiata la matrice linguistica.
- Il controllo browser ha individuato una corsa nella generazione dei metadati
  entrando nella rete professionale da una pagina non appartenente alla rete:
  l'indice di navigazione non contiene le FAQ complete. Il controller ora attende
  il caricatore locale già esistente prima di generare lo schema, annullando
  l'aggiornamento se cambiano route o verifica editoriale. Il gestore locale della
  rete usa il grafo pubblico condiviso invece di rimuovere i dati aziendali.
  Sono correzioni limitate a `src/App.tsx` e `src/lib/network-meta.ts`, necessarie
  a verificare il grafo aziendale dopo navigazione client; nessuna riscrittura
  del caricamento, dell'API o dei contenuti della rete.

## Riscontro dei fatti nelle fonti interne già presenti

Questa è una verifica di coerenza documentale interna, non un sopralluogo,
una verifica catastale, un parere professionale o una certificazione delle lingue.

| Fatto riutilizzato | Riscontro interno preesistente |
| --- | --- |
| Area ordinaria di circa 60 km da Cefalù, costa e Madonie; oltre su valutazione | `src/content/four-areas/copy/it.ts`, scope ville; `src/config/service-area.ts`; copie servizi locali |
| Progettazione e direzione lavori ai professionisti incaricati, coordinamento aziendale | catalogo italiano, ville, scope e processo; `src/content/network/` |
| Preventivi dedicati dopo valutazione, senza listini o cifre indicative | catalogo italiano, `ui.priceText`, FAQ ville ed esterni |
| Recupero rurale, ville e case storiche | catalogo italiano, offerta ville |
| Piscine, pietra, terrazze e accessi da valutare | catalogo italiano, offerta e processo esterni |
| Cucine Atelier anche fuori Italia, con verifica e logistica concordata | catalogo italiano, scope/FAQ esterni; `src/content/atelier/` |
| Posa superfici locale distinta da arredi prodotti in Sicilia e spediti/installati con logistica concordata | catalogo italiano, scope/offerta/processo superfici; copie Atelier e professionisti |
| Campioni di colore e finitura su richiesta e valutazione del supporto | catalogo italiano, processo superfici, primo passaggio |
| Sopralluogo prima dell'acquisto, SAL documentati con foto e relazione, aggiornamenti WhatsApp, un referente | catalogo italiano, offerta/processo investimento; copie del servizio per proprietari all'estero |
| Affitti affidati a Cefalù Apartments con accordo separato, nessuna rendita garantita | catalogo italiano, scope/FAQ investimento; `src/content/property-management/` |
| Assistenza IT, EN, FR, NL, ES senza attribuirla ad ogni persona o a tutte le lingue del sito | catalogo italiano, FAQ investimento |
| Titolo edilizio da determinare sul caso concreto con il tecnico, possibili vincoli | guida `permessi-ristrutturare-sicilia`, pacchetto in `docs/editorial/release-2026-11/` e relativo indice commerciale |
| URL Google e coordinate esatte | specifica del titolare per questo intervento; non verificati tramite account Google né assunti come attestazione catastale |

I percorsi `src/` sono relativi a `artifacts/marenetto-build/`.
La revisione linguistica è assistita da IA e coerente con i fatti italiani:
non viene presentata come revisione madrelingua indipendente.

## Differenza dell'URL guida

`/cila-scia-permesso-costruire` risponde 404 nel candidato: non è stato creato,
né è stato aggiunto un alias o redirect. La guida esistente è
`/permessi-ristrutturare-sicilia`, identità `permessi-ristrutturare-sicilia`.
Tutte le tredici edizioni effettive rispondono 200 e sono idonee nel candidato.

| Lingua | Percorso effettivo |
| --- | --- |
| it | `/permessi-ristrutturare-sicilia` |
| en | `/en/renovation-permits-sicily-guide` |
| de | `/de/baugenehmigungen-sizilien-leitfaden` |
| fr | `/fr/permis-renovation-sicile-guide` |
| nl | `/nl/bouwvergunningen-sicilie` |
| es | `/es/permisos-para-remodelar-en-sicilia-explicados` |
| pt | `/pt/permissoes-remodelacao-sicilia` |
| ru | `/ru/razresheniya-na-remont-v-sicily` |
| pl | `/pl/pozwolenia-na-remont-na-sycylii` |
| sv | `/sv/bygglov-renovering-sicilien-guide` |
| no | `/no/byggetillatelser-renovering-sicilia` |
| da | `/da/byggetilladelser-paa-sicilien-guide` |
| ar | `/ar/renovation-permits-sicily` (regressione, non nuovo link aggiunto) |

Nel candidato completo i 36 riferimenti FAQ usano sempre la rispettiva lingua:
nessun ripiego italiano necessario. Se l'edizione locale è ritirata, non idonea
o non allineata alla fonte italiana, viene preferita la guida italiana ancora
idonea con etichetta «in italiano» tradotta nella lingua del pillar. Se non
esiste nemmeno quella, il link non viene mostrato; la risposta resta leggibile.
Sono provati sia il ripiego dichiarato, sia l'assenza sicura del collegamento.

## Esiti automatici sul candidato

- Typecheck dell'intero workspace: superato.
- Build produttiva completa: superata. Nessuna modifica a digest/approvazioni.
- 52 test pertinenti superati: dati aziendali, 48 FAQ/schema, fallback guida,
  URL effettivi, revisioni attive, quattro aree, metadati globali, arabo, pubblicazione,
  continuità di indicizzazione e indisponibilità editoriale.
- Audit HTTP della sitemap effettiva: 991 URL (605 core, 34 archivi, 351 articoli,
  una pagina legale). Nessun errore di schema, titolo, description, H1,
  gerarchia, alt, duplicati dei metadati, link interni o reciprocità hreflang.
- Un GeneralContractor coerente su tutti i 991 documenti, compresi articoli e serie.
  Il produttore e il generatore client sono provati anche su tutte le edizioni
  statiche, non solo sui pillar.
- Nei 48 pillar richiesti i title sono 40–61 caratteri Unicode e le description
  131–156; ogni pagina ha un H1. L'arabo mantiene i limiti precedenti.
- Sitemap completa, incluse associazioni hreflang, identica byte per byte.
  Canonical, reciprocità, x-default, stato HTTP, robots, elenco route e redirect
  identici alla baseline. Identità e dati aziendali precedenti identici.
- Testi visibili e grafi strutturati estranei ai 48 pillar identici, eccetto le
  tre aggiunte aziendali autorizzate. File arabo, indice commerciale, classificazione
  articoli, inventario lingue e politiche di esclusione con impronte invariate.
- Le pagine pubbliche idonee sono index/follow solo con configurazione produttiva.
  Anteprime e pagine escluse restano noindex; un ritiro o un errore di lettura non
  ripubblica la vecchia copia. Nessuna rimozione generalizzata di noindex.

La prima esecuzione della suite finale configurata `test:routes` ha superato
276 test ma ha fallito il controllo generale della console: il gateway di prova
inoltrava le immagini network/historical al backend del workspace non avviato,
ottenendo 502. Il gateway, esclusivamente di test, ora serve fixture SVG
esplicite e riconoscibili soltanto per quei due gruppi di URL immutabili.
Non vengono filtrati messaggi di errore né modificati server o risorse
dell'applicazione; la disponibilità remota dei media resta fuori da questa
prova di idratazione. L'esito della successiva validazione è registrato separatamente.

## Browser e limiti operativi

L'esito dettagliato della sessione browser e la relativa matrice sono allegati
al rapporto HTML prodotto dallo script `scripts/pillar-report.mjs`.
La sessione usa risorse produttive locali e la stessa fixture isolata, senza
accesso ad account o servizi esterni. Risultati finali:

- Desktop 1365×900: 991/991 percorsi e 52/52 pillar, zero anomalie.
- Mobile 390×844: 52/52 pillar e 13 ingressi dalla home (65 percorsi), zero
  anomalie; non ripetuta la sitemap intera su mobile.
- Parità delle FAQ visibili con il primo HTML e con FAQPage verificata su tutti
  i pillar; 36/36 riferimenti locali corretti per ciascuna dimensione.
- Zero errori JavaScript/console, violazioni CSP, richieste esterne, errori HTTP
  non simulati o mutazioni. Nessuna fuoriuscita orizzontale rilevata.
- Il percorso arabo home → rete → privacy/servizi e hub → articolo → indietro
  è superato su entrambe le dimensioni dopo la correzione; root ar/rtl preservata.
- Click reali ai link delle guide IT, EN e DE: risposta 200, titolo visibile
  corretto, ritorno al pillar e nessun ricaricamento completo.

Le 78 route italiane desktop e i tre click alle guide erano già passati prima
della correzione della rete: questi esiti non sono stati rieseguiti. I risultati
arabi contaminati dall'errore sono stati scartati e acquisiti nuovamente.
Gli altri 823 percorsi desktop e l'intera matrice mobile sono stati eseguiti
sulla build corretta. Il test mirato alla rete documenta la correzione.

Per 103 richieste desktop a immagini remote network/historical è stata usata
una fixture SVG neutra esplicitamente etichettata: la disponibilità delle immagini
remote non viene certificata. Nessuna immagine locale dei pillar è stata
sostituita; su mobile non sono state necessarie sostituzioni. Le schermate
sono in `generated-artifacts/pillar-seo/screenshots/`.

L'anteprima ordinaria del workspace è stata avviata correttamente, ma il servizio
API non è avviato: mostra il 503 di sicurezza perché non può verificare il registro
editoriale (upstream 502). Non è stata sostituita tale verifica con una copia statica,
né avviato il backend reale, che eseguirebbe manutenzioni estranee al compito.
Questa limitazione dell'anteprima è distinta dal candidato locale collaudato.

Non è stato controllato il dominio pubblico dopo un nuovo rilascio. Lì rimangono
da confermare lo stato editoriale effettivamente attivo, i dati Google, le FAQ,
gli header e la navigazione. Nessun account Google, recensione, rating, tracker,
servizio collegato o configurazione produttiva è stato modificato.

Il lavoro migliora chiarezza e coerenza, non garantisce posizionamento, citazioni
nelle risposte IA, scansione o risultati avanzati Google.

## Riproduzione

1. `PORT=4188 BASE_PATH=/ pnpm --filter @workspace/marenetto-build build`
2. Acquisire fixture con `pillarCandidate()` da `scripts/test-support/pillar-candidate.mjs`.
3. Prima delle modifiche: conservare il manifest, eseguire
   `scripts/global-seo-audit.mjs before --snapshot <fixture>` e
   `scripts/pillar-invariants.mjs baseline`.
4. Dopo le modifiche: eseguire il medesimo audit con `after`, poi
   `scripts/pillar-invariants.mjs`.
5. `pnpm --filter @workspace/marenetto-build test:pillar-schema`, suite pertinenti
   e typecheck; eseguire una sessione `scripts/pillar-browser.mjs`.
6. `node artifacts/marenetto-build/scripts/pillar-report.mjs` produce il rapporto
   HTML autonomo e la matrice CSV, senza aggiornare contenuti o approvazioni.
