// Roadbook SEO punto 13: guida "Quanto costa ristrutturare casa a Cefalù" (IT, con versione EN).
// Le cifre vengono SOLO da fonti pubbliche citate nella pagina (verificate il 2/12/2026):
// - Agenzia delle Entrate, "La misura della detrazione e i limiti di detraibilità" e "In cosa consiste";
// - Money.it, "Quanto costa ristrutturare casa? Tempi, bonus e spese al mq" (26/05/2025);
// - Cose di Casa, "Quanto costa ristrutturare casa" (23/05/2025);
// - Regione Siciliana, proroga del Prezzario unico regionale per il 2026 (D.A. n. 3/Gab del 06/03/2026).
// Nessuna cifra di Marenetto Build: i prezzi dell'impresa si danno solo con preventivo dopo sopralluogo.
import type { ServiceLandingCopy, ServiceLandingLocale } from './index';

const PHONE = '+39 333 936 3007';
const UPDATED = '2026-12-02';

const SOURCES_IT = [
  { label: 'Agenzia delle Entrate – La misura della detrazione e i limiti di detraibilità', url: 'https://www.agenziaentrate.gov.it/portale/la-misura-della-detrazione-limiti-detraibilita', note: 'Percentuali e limiti di spesa del bonus ristrutturazioni dal 2025 al 2034.' },
  { label: 'Agenzia delle Entrate – Ristrutturazioni edilizie: in cosa consiste', url: 'https://www.agenziaentrate.gov.it/portale/in-cosa-consiste-ristrutturazioni-edilizie-2025', note: 'Ripartizione della detrazione in 10 rate annuali.' },
  { label: 'Money.it – Quanto costa ristrutturare casa? Tempi, bonus e spese al mq (26 maggio 2025)', url: 'https://www.money.it/quanto-costa-ristrutturare-casa-bonus-tempi', note: 'Media nazionale di 400-850 euro al metro quadro, circa 1.000 euro per il lusso.' },
  { label: 'Cose di Casa – Quanto costa ristrutturare casa (23 maggio 2025)', url: 'https://www.cosedicasa.com/ristrutturare/progetti-ristrutturazione/quanto-costa-ristrutturare-69615', note: 'Ristrutturazione completa tra 500 e 1.200 euro al metro quadro, oltre 1.500-2.000 con finiture di pregio.' },
  { label: 'Regione Siciliana – Proroga del Prezzario unico regionale per i lavori pubblici 2026', url: 'https://regione.sicilia.it/la-regione-informa/proroga-prezzario-unico-regionale-lavori-pubblici-l-anno-2026-0', note: 'Prezzario ufficiale per le opere pubbliche, valido fino al 31 dicembre 2026 (D.A. n. 3/Gab del 06/03/2026).' },
];

const SOURCES_EN = [
  { label: 'Italian Revenue Agency – Deduction rates and spending limits (in Italian)', url: SOURCES_IT[0].url, note: 'Renovation tax deduction rates and caps from 2025 to 2034.' },
  { label: 'Italian Revenue Agency – How the renovation deduction works (in Italian)', url: SOURCES_IT[1].url, note: 'The deduction is spread over 10 equal yearly instalments.' },
  { label: 'Money.it – How much does it cost to renovate a house? (in Italian, 26 May 2025)', url: SOURCES_IT[2].url, note: 'Italian average of 400-850 euros per square metre, about 1,000 for luxury finishes.' },
  { label: 'Cose di Casa – How much does it cost to renovate a house (in Italian, 23 May 2025)', url: SOURCES_IT[3].url, note: 'Full renovation between 500 and 1,200 euros per square metre, over 1,500-2,000 with high-end finishes.' },
  { label: 'Sicilian Region – 2026 extension of the regional public works price list (in Italian)', url: SOURCES_IT[4].url, note: 'Official price list for public works, valid until 31 December 2026 (decree 3/Gab of 6 March 2026).' },
];

export const GUIDE_LANDING_COPY: Record<ServiceLandingLocale, ServiceLandingCopy> = {
  it: {
    slug: 'quanto-costa-ristrutturare-casa-cefalu',
    title: 'Quanto costa ristrutturare casa a Cefalù | Marenetto Build',
    description: 'Quanto costa ristrutturare casa a Cefalù e nelle Madonie: medie al metro quadro da fonti citate, cosa fa variare il prezzo e bonus 2026. Guida aggiornata.',
    nav: 'Quanto costa ristrutturare',
    kicker: 'Marenetto Build · Guida ai costi',
    h1: 'Quanto costa ristrutturare casa a Cefalù: guida ai costi e ai bonus',
    lead: 'Prima di chiedere un preventivo è utile sapere quali cifre circolano, da dove vengono e perché la tua casa può costare di più o di meno. In questa guida trovi le medie pubblicate da fonti nazionali, i fattori che a Cefalù e nelle Madonie pesano di più e le regole del bonus ristrutturazioni per il 2026.',
    scope: 'Le cifre di questa pagina sono medie pubbliche citate in fondo, non prezzi di Marenetto Build. Il costo della tua ristrutturazione lo conosci solo con un preventivo scritto, dopo il sopralluogo.',
    serviceType: ['Ristrutturazione casa', 'Ristrutturazione appartamento', 'Ristrutturazione chiavi in mano'],
    schema: 'Article',
    updated: UPDATED,
    sections: [
      { heading: 'Le cifre di riferimento', paragraphs: [
        'Due guide nazionali pubblicate a maggio 2025 danno queste medie per una ristrutturazione completa di un appartamento:',
      ], bullets: [
        'Money.it: tra 400 e 850 euro al metro quadro, intorno ai 1.000 euro al metro quadro per finiture di lusso;',
        'Cose di Casa: tra 500 e 1.200 euro al metro quadro, oltre 1.500-2.000 euro con finiture di pregio.',
      ] },
      { heading: 'Un esempio di calcolo', paragraphs: [
        'Per una casa di 80 metri quadri, applicando le medie citate (da 400 a 1.200 euro al metro quadro) si ottiene una forbice molto larga: da circa 32.000 a circa 96.000 euro. È solo un calcolo sulle medie nazionali, utile per capire l’ordine di grandezza, non un preventivo.',
        'La forbice è ampia perché “ristrutturare” può voler dire rinfrescare pareti e pavimenti oppure rifare impianti, bagni, infissi e distribuzione degli spazi. Per questo conviene ragionare per voci, non solo al metro quadro.',
      ] },
      { heading: 'Cosa fa salire o scendere il prezzo', paragraphs: [
        'Le voci che spostano di più il conto sono quasi sempre le stesse:',
      ], bullets: [
        'impianti elettrico, idraulico e di riscaldamento da rifare o solo da adeguare;',
        'demolizioni, smaltimento delle macerie e nuove pareti;',
        'numero di bagni e cucina, con i loro impianti;',
        'infissi e porte, e il loro livello di isolamento;',
        'livello delle finiture: pavimenti, rivestimenti, sanitari;',
        'umidità, crepe o problemi strutturali scoperti durante i lavori.',
      ] },
      { heading: 'Cefalù e le Madonie: cosa cambia', paragraphs: [
        'Nel centro storico di Cefalù le strade strette e le zone a traffico limitato rendono più complessi trasporto dei materiali e smaltimento: a volte servono mezzi piccoli, più viaggi o l’occupazione temporanea del suolo pubblico. Anche nei paesi delle Madonie accessi e distanze incidono sui tempi.',
        'Molte case dei centri storici sono in pietra, con muri spessi e umidità da trattare. Nelle zone vincolate materiali e colori di facciate, infissi e tetti possono avere regole precise, da verificare con il tecnico prima di scegliere.',
      ] },
      { heading: 'Bonus ristrutturazioni 2026', paragraphs: [
        'Secondo l’Agenzia delle Entrate, per le spese sostenute nel 2025 e nel 2026 la detrazione è del 50% (limite di spesa 96.000 euro per unità immobiliare) per l’abitazione principale, se paga il proprietario o il titolare di un diritto reale di godimento; negli altri casi, per esempio una seconda casa, è del 36% con lo stesso limite.',
        'Per le spese del 2027 le percentuali scendono al 36% per l’abitazione principale e al 30% negli altri casi; dal 2028 al 2033 la detrazione sarà del 30% con limite di 48.000 euro. La detrazione si divide sempre in 10 rate annuali e si scala dall’IRPEF: serve quindi avere un’imposta italiana da cui detrarla. Prima di iniziare verifica il tuo caso con il commercialista.',
      ] },
      { heading: 'Tecnici, pratiche e IVA', paragraphs: [
        'Oltre ai lavori vanno messi in conto il tecnico abilitato (progetto, pratiche come CILA o SCIA, direzione lavori quando serve) e l’eventuale aggiornamento catastale a fine lavori. Sono costi che dipendono dall’intervento e dal professionista scelto.',
        'Sui lavori di recupero delle abitazioni spesso si applica l’IVA agevolata, con regole precise per alcuni beni come infissi e caldaie: chiedi al commercialista come si applica al tuo preventivo.',
      ] },
      { heading: 'Come leggere un preventivo', paragraphs: [
        'Per confrontare offerte diverse conviene che ogni preventivo abbia le stesse voci separate. Controlla in particolare:',
      ], bullets: [
        'se i materiali sono inclusi o esclusi, e di che livello;',
        'se demolizioni, smaltimento e trasporti sono compresi;',
        'quali lavorazioni esegue l’impresa e quali altri artigiani;',
        'tempi indicativi, modalità di pagamento e cosa succede in caso di imprevisti.',
      ] },
    ],
    processHeading: 'Come arrivi a un prezzo vero',
    process: [
      ['Racconto e foto', 'Ci descrivi la casa e cosa vuoi cambiare, con foto e, se le hai, piantine.'],
      ['Sopralluogo', 'Vediamo impianti, umidità, accessi e stato delle strutture: è da qui che dipendono molte voci.'],
      ['Preventivo scritto', 'Ricevi un preventivo per voci separate, con materiali, chi esegue ogni parte e tempi indicativi.'],
      ['Scelte e avvio', 'Con il tecnico si definiscono pratiche e dettagli; poi si fissa l’inizio dei lavori.'],
    ],
    priceHeading: 'E il prezzo di Marenetto Build?',
    price: 'Non pubblichiamo un listino al metro quadro: due case della stessa superficie possono avere costi molto diversi. Dopo il sopralluogo ricevi un preventivo scritto e dettagliato, per voci separate.',
    faqHeading: 'Domande frequenti sui costi',
    faq: [
      ['Quanto costa ristrutturare un appartamento di 80 metri quadri?', 'Con le medie nazionali citate (400-1.200 euro al metro quadro) si va da circa 32.000 a circa 96.000 euro. Il costo reale dipende da impianti, bagni, infissi e finiture: lo conosci solo con un preventivo.'],
      ['Il bonus ristrutturazioni vale anche per la seconda casa?', 'Sì, ma con una percentuale più bassa: per le spese del 2025 e 2026 è del 36%, contro il 50% dell’abitazione principale, con limite di 96.000 euro.'],
      ['Ristrutturare nel centro storico costa di più?', 'Spesso sì, per accessi difficili, trasporto dei materiali, occupazione del suolo e possibili vincoli. Lo valutiamo al sopralluogo.'],
      ['Le medie al metro quadro comprendono tecnico e pratiche?', 'Le fonti non lo indicano sempre in modo chiaro. Tecnico, pratiche e catasto conviene considerarli voci a parte e chiedere che il preventivo li indichi separatamente.'],
      ['Posso detrarre le spese se vivo all’estero?', 'La detrazione si scala dall’IRPEF: serve avere redditi tassati in Italia su cui applicarla. Verifica il tuo caso con un commercialista.'],
    ],
    relatedHeading: 'Approfondisci',
    zonesHeading: 'Dove ristrutturiamo',
    zonesText: 'Lavoriamo a Cefalù e nei comuni vicini, dal mare alle Madonie. Scegli la tua zona per leggere cosa conviene sapere prima dei lavori.',
    ctaHeading: 'Vuoi sapere quanto costa la tua casa?',
    ctaText: `Mandaci qualche foto e i metri quadri indicativi, oppure chiamaci al ${PHONE} (lunedì-sabato, 8-20). Fissiamo un sopralluogo.`,
    cta: 'Chiedi un preventivo',
    sourcesHeading: 'Fonti',
    sources: SOURCES_IT,
    updatedLabel: 'Aggiornato il 2 dicembre 2026',
  },
  en: {
    slug: 'renovation-costs-cefalu-sicily',
    title: 'House renovation costs in Cefalù, Sicily | Marenetto Build',
    description: 'How much does it cost to renovate a house in Cefalù, Sicily? Per square metre averages from cited sources, what drives the price and 2026 Italian tax rules.',
    nav: 'Renovation costs',
    kicker: 'Marenetto Build · Cost guide',
    h1: 'House renovation costs in Cefalù, Sicily: a guide to prices and tax rules',
    lead: 'Before asking for a quotation, it helps to know which figures are around, where they come from and why your house may cost more or less. This guide gives the averages published by Italian sources, the factors that matter most in Cefalù and the Madonie, and the 2026 renovation tax deduction rules.',
    scope: 'The figures on this page are published averages cited at the bottom, not Marenetto Build prices. You only know the cost of your renovation from a written quotation after a site visit.',
    serviceType: ['House renovation', 'Apartment renovation', 'Turnkey renovation'],
    schema: 'Article',
    updated: UPDATED,
    sections: [
      { heading: 'Reference figures', paragraphs: [
        'Two Italian guides published in May 2025 give these averages for a full apartment renovation:',
      ], bullets: [
        'Money.it: between 400 and 850 euros per square metre, around 1,000 euros per square metre for luxury finishes;',
        'Cose di Casa: between 500 and 1,200 euros per square metre, over 1,500-2,000 euros with high-end finishes.',
      ] },
      { heading: 'A worked example', paragraphs: [
        'For an 80 square metre house, applying the cited averages (400 to 1,200 euros per square metre) gives a very wide range: from about 32,000 to about 96,000 euros. It is only a calculation on Italian averages, useful to understand the order of magnitude, not a quotation.',
        'The range is wide because “renovating” can mean refreshing walls and floors or redoing systems, bathrooms, windows and layout. That is why it is better to think item by item, not only per square metre.',
      ] },
      { heading: 'What pushes the price up or down', paragraphs: [
        'The items that move the total most are almost always the same:',
      ], bullets: [
        'electrical, plumbing and heating systems to replace or just upgrade;',
        'demolition, rubble disposal and new partition walls;',
        'number of bathrooms and the kitchen, with their systems;',
        'windows and doors, and their insulation level;',
        'level of finishes: floors, tiles, sanitary ware;',
        'damp, cracks or structural problems found during the works.',
      ] },
      { heading: 'Cefalù and the Madonie: what is different', paragraphs: [
        'In Cefalù’s historic centre, narrow streets and limited traffic zones make moving materials and disposing of rubble harder: sometimes smaller vehicles, more trips or temporary use of public land are needed. In the Madonie villages, access and distances also affect timing.',
        'Many houses in the historic centres are stone-built, with thick walls and damp to treat. In protected areas, materials and colours of facades, windows and roofs may be restricted, and must be checked with the engineer before choosing.',
      ] },
      { heading: 'Italian renovation tax deduction in 2026', paragraphs: [
        'According to the Italian Revenue Agency, for expenses incurred in 2025 and 2026 the deduction is 50% (spending cap 96,000 euros per property) for the main home, if paid by the owner or holder of a real right; in other cases, such as a second home, it is 36% with the same cap.',
        'For 2027 expenses the rates fall to 36% for the main home and 30% in other cases; from 2028 to 2033 it will be 30% with a 48,000 euro cap. The deduction is always spread over 10 yearly instalments and is taken off Italian income tax (IRPEF), so you need Italian taxable income to benefit. Check your case with an accountant before starting.',
      ] },
      { heading: 'Engineers, permits and VAT', paragraphs: [
        'On top of the works, budget for the qualified professional (design, building notifications such as CILA or SCIA, site supervision where needed) and any land registry update at the end. These costs depend on the work and the professional chosen.',
        'Renovation work on homes often benefits from reduced VAT, with specific rules for some items such as windows and boilers: ask your accountant how it applies to your quotation.',
      ] },
      { heading: 'How to read a quotation', paragraphs: [
        'To compare offers, each quotation should list the same items separately. Check in particular:',
      ], bullets: [
        'whether materials are included or excluded, and their level;',
        'whether demolition, disposal and transport are included;',
        'which work the contractor does and which other trades do;',
        'indicative timing, payment terms and what happens if surprises come up.',
      ] },
    ],
    processHeading: 'How you get a real price',
    process: [
      ['Description and photos', 'You tell us about the house and what you want to change, with photos and floor plans if you have them.'],
      ['Site visit', 'We check systems, damp, access and the condition of the structure: many items depend on these.'],
      ['Written quotation', 'You receive an itemised quotation with materials, who does each part and indicative timing.'],
      ['Choices and start', 'With the engineer we define permits and details; then we set the start date, even if you live abroad.'],
    ],
    priceHeading: 'What about Marenetto Build prices?',
    price: 'We do not publish a price list per square metre: two houses of the same size can cost very different amounts. After the site visit you receive a detailed, itemised written quotation.',
    faqHeading: 'Renovation costs: frequently asked questions',
    faq: [
      ['How much does it cost to renovate an 80 square metre apartment?', 'With the cited Italian averages (400-1,200 euros per square metre) it ranges from about 32,000 to about 96,000 euros. The real cost depends on systems, bathrooms, windows and finishes: you only know it from a quotation.'],
      ['Does the tax deduction apply to a second home?', 'Yes, but at a lower rate: 36% for 2025 and 2026 expenses, compared with 50% for the main home, with a 96,000 euro cap.'],
      ['Is renovating in the historic centre more expensive?', 'Often yes, because of difficult access, moving materials, use of public land and possible restrictions. We assess this during the site visit.'],
      ['Can I benefit from the deduction if I live abroad?', 'The deduction is taken off Italian income tax (IRPEF), so you need income taxed in Italy. Check your case with an accountant.'],
      ['Can you manage the work while I live abroad?', 'Yes. We send updates during the works and agree in advance how and when to keep you informed.'],
    ],
    relatedHeading: 'Read more',
    zonesHeading: 'Where we renovate',
    zonesText: 'We work in Cefalù and the nearby towns, from the coast to the Madonie mountains. Choose your area to read what is worth knowing before work starts.',
    ctaHeading: 'Want to know what your house will cost?',
    ctaText: `Send us a few photos and the approximate size, or call ${PHONE} (Monday to Saturday, 8am to 8pm). We will arrange a site visit.`,
    cta: 'Request a quotation',
    sourcesHeading: 'Sources',
    sources: SOURCES_EN,
    updatedLabel: 'Updated 2 December 2026',
  },
};
