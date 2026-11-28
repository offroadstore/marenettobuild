import type { AreaLocaleCopy, AreaFaq } from '../types';

const permits: AreaFaq = ['Quali pratiche edilizie vanno verificate?', 'CILA, SCIA e permesso di costruire dipendono dall’intervento, dall’immobile e dagli eventuali vincoli. Il tecnico abilitato incaricato verifica il caso concreto e le pratiche necessarie prima dei lavori.', { guide: 'permits', label: 'Guida a CILA, SCIA e permesso di costruire', italianLabel: 'Guida a CILA, SCIA e permesso di costruire (in italiano)' }];

export const it: AreaLocaleCopy = {
  ui: {
    areasLabel: 'Le quattro aree', about: 'Chi siamo', request: 'Richiedi una valutazione', home: 'Home', menu: 'Menu',
    offerHeading: 'Cosa realizziamo', processHeading: 'Come si procede', faqHeading: 'Domande frequenti',
    priceHeading: 'Prezzi', priceText: 'Ogni intervento ha un preventivo dedicato, solo dopo valutazione dell’immobile e del progetto. Non pubblichiamo listini né tariffe indicative.',
    readMore: 'Approfondisci', ctaHeading: 'Parliamo del tuo immobile', ctaText: 'Raccontaci luogo, stato attuale e obiettivo: ti diciamo come procedere e cosa serve valutare.',
    breadcrumbLabel: 'Percorso', articleArea: 'Area', pillarLink: 'Vai all’area', articlesArchive: 'Articoli',
    fourAreasHeading: 'Quattro modi di lavorare con noi', fourAreasIntro: 'Scegli l’area più vicina al tuo progetto: ogni pagina spiega cosa facciamo, come e con chi.',
    needsHeading: 'Da dove parti?',
    needs: [
      ['Vivo all’estero e compro in Sicilia', 'Sopralluogo prima dell’acquisto, cantiere seguito a distanza per stati di avanzamento, un solo referente.'],
      ['Sono architetto o interior designer', 'Arredi in cemento, pietra lavica e maiolica su disegno, con l’Atelier Marenetto e condizioni dedicate agli studi su richiesta.'],
      ['Ho una casa a Cefalù e voglio valorizzarla', 'Rinnovo mirato e, se vuoi affittarla, gestione con il partner Cefalù Apartments, senza rendite promesse.'],
    ],
    needsCta: ['Comprare e ristrutturare', 'Atelier per professionisti', 'Gestione affitti brevi'],
    projects: { title: 'Progetti Marenetto Build – pagina in preparazione', description: 'Pagina in preparazione: pubblicheremo progetti solo con foto autentiche e autorizzazione dei committenti. Nel frattempo descrivi il tuo immobile.', h1: 'Progetti in preparazione', text: 'Qui raccoglieremo lavori reali, documentati con fotografie autentiche e pubblicati solo con l’autorizzazione dei committenti. Finché questi materiali non sono pronti la pagina resta vuota di proposito.' },
  },
  areas: {
    villas: {
      slug: 'ville-e-casali-sicilia', nav: 'Ville e casali', tagline: 'Casali, masserie, ville vista mare e case storiche',
      title: 'Ville e casali in Sicilia: recupero e chiavi in mano',
      description: 'Recupero di casali e masserie, ville vista mare chiavi in mano e case storiche nei centri di Cefalù e Madonie. Preventivo su valutazione.',
      h1: 'Ville e casali', lede: 'Recuperiamo casali e masserie, costruiamo e rinnoviamo ville affacciate sul mare, riportiamo in vita palazzi e case nei centri storici. Un’unica impresa coordina lavorazioni e tecnici incaricati. Affianchiamo i proprietari che vogliono abitare o rinnovare un immobile a Cefalù, sulla costa e nelle Madonie.',
      scope: 'Lavoriamo soprattutto entro circa 60 km da Cefalù, tra costa e Madonie; progetti oltre questa zona si valutano su richiesta. Progettazione e direzione lavori restano ai professionisti abilitati incaricati.',
      offer: [
        ['Ville vista mare chiavi in mano', 'Costruzione e ristrutturazione completa, dalle strutture alle finiture, con ruoli e responsabilità definiti per ogni fase.'],
        ['Palazzi e case nei centri storici', 'Intonaci a calce, isolamento compatibile con murature antiche e logistica studiata per vicoli e accessi stretti.'],
        ['Recupero di casali e masserie', 'Consolidamenti, coperture, pietra e rifiniture su edifici rurali, dopo le verifiche tecniche del caso.'],
      ],
      process: [
        ['Sopralluogo e ascolto', 'Visitiamo l’immobile o partiamo da foto e documenti, raccogliamo obiettivi e vincoli.'],
        ['Progetto e computo', 'Con il progettista incaricato definiamo lavorazioni, fasi e preventivo dedicato.'],
        ['Cantiere e consegna', 'Un referente unico, aggiornamenti concordati e consegna con le finiture scelte.'],
      ],
      faq: [
        permits,
        ['Lavorate anche fuori da Cefalù?', 'Sì, valutiamo progetti oltre l’area abituale di circa 60 km caso per caso, considerando trasferte e logistica.'],
        ['Vi occupate anche della progettazione?', 'Coordiniamo i professionisti abilitati incaricati: architetto, ingegnere, geometra, geologo quando serve.'],
        ['Quanto costa ristrutturare una villa?', 'Dipende da stato, superfici e finiture: forniamo un preventivo dedicato solo dopo valutazione.'],
      ],
    },
    outdoors: {
      slug: 'esterni-di-lusso', nav: 'Esterni di lusso', tagline: 'Piscine, cucine da esterno, giardini, pietra e terrazze',
      title: 'Esterni di lusso a Cefalù: piscine, giardini e pietra',
      description: 'Piscine e pool house, cucine da esterno dell’Atelier, garden design, opere in pietra, prospetti e terrazze per ville a Cefalù e dintorni.',
      h1: 'Esterni di lusso', lede: 'Lo spazio all’aperto è la parte più vissuta di una casa in Sicilia. Realizziamo piscine, giardini, terrazze e opere in pietra pensati per sole, vento e salsedine. Aiutiamo i proprietari di ville a Cefalù e dintorni a coordinare spazi esterni, materiali e accessi.',
      scope: 'Le opere edili esterne si eseguono soprattutto entro circa 60 km da Cefalù. Le cucine da esterno dell’Atelier Marenetto si realizzano anche all’estero, con logistica e trasferta definite per progetto.',
      offer: [
        ['Piscine e pool house', 'Vasche, bordi, solarium e locali tecnici, dopo verifica di terreno, accessi e drenaggi.'],
        ['Cucine da esterno', 'Cucine in muratura, forni a legna e piani in pietra lavica o maiolica, con l’Atelier Marenetto.'],
        ['Garden design', 'Giardini mediterranei, percorsi e illuminazione, con giardinieri della nostra rete.'],
        ['Opere in pietra e prospetti', 'Muri a secco, rivestimenti, facciate e recupero di pietra esistente.'],
        ['Terrazze', 'Pavimentazioni esterne, impermeabilizzazioni, pergole bioclimatiche e tende.'],
      ],
      process: [
        ['Rilievo dello spazio', 'Misure, esposizione, pendenze e accessi per mezzi e materiali.'],
        ['Proposta e materiali', 'Scelta di pietre, superfici e finiture adatte al clima di costa, con preventivo dedicato.'],
        ['Realizzazione', 'Esecuzione per fasi e indicazioni per la manutenzione nel tempo.'],
      ],
      faq: [
        ['Servono permessi per una piscina?', permits[1], permits[2]],
        ['Dove realizzate le opere edili esterne?', 'Soprattutto entro circa 60 km da Cefalù, tra costa e Madonie. Oltre questa zona valutiamo il progetto, le trasferte e la logistica prima del preventivo.'],
        ['Fate cucine da esterno fuori dall’Italia?', 'Sì, tramite l’Atelier: materiali preparati in Sicilia, spediti e montati dal nostro team, previa verifica del luogo.'],
        ['Avete prezzi indicativi?', 'No. Ogni esterno ha un preventivo dedicato dopo valutazione.'],
      ],
    },
    surfaces: {
      slug: 'superfici-e-arredi-su-misura', nav: 'Superfici e arredi', tagline: 'Microcemento, arredi in cemento, resine e stampati',
      title: 'Microcemento, resine e arredi su misura in cemento',
      description: 'Microcemento senza demolire, arredi in cemento e microcemento su misura, pavimenti di design in resina e stampati. Arredi spediti nel mondo.',
      h1: 'Superfici e arredi su misura', lede: 'Superfici continue e arredi realizzati a mano: microcemento su pavimenti e pareti, tavoli, piani e lavabi in cemento, resine e stampati per interni ed esterni. Per proprietari e progettisti distinguiamo la posa locale nell’area di Cefalù dagli arredi su disegno prodotti in Sicilia.',
      scope: 'La posa delle superfici avviene soprattutto entro circa 60 km da Cefalù. Gli arredi in cemento e microcemento su misura si realizzano e spediscono o installano in tutto il mondo, con logistica concordata.',
      offer: [
        ['Microcemento', 'Rivestimenti continui su pavimenti, pareti e bagni, spesso senza demolire, dopo verifica del supporto.'],
        ['Arredi in cemento e microcemento', 'Tavoli, piani, banconi e lavabi su disegno, prodotti in Sicilia e spediti con imballo in cassa.'],
        ['Pavimenti in resina e stampati', 'Resine decorative per interni e calcestruzzo stampato per esterni, con manutenzione indicata.'],
      ],
      process: [
        ['Campioni e supporto', 'Valutiamo il fondo esistente e, su richiesta, prepariamo campioni di colore e finitura.'],
        ['Disegno e preventivo', 'Misure, dettagli e tempi scritti per il singolo progetto, con preventivo dedicato.'],
        ['Posa o spedizione', 'Posa sul posto oppure produzione, imballo, spedizione e montaggio opzionale.'],
      ],
      faq: [
        ['Posso richiedere campioni di colore e finitura?', 'Sì, prepariamo campioni su richiesta dopo aver valutato il supporto esistente e le esigenze del progetto.'],
        ['Il microcemento si posa sulle piastrelle esistenti?', 'Spesso sì, se il supporto è stabile: lo verifichiamo prima di confermarlo.'],
        ['Spedite gli arredi all’estero?', 'Sì, con imballo in cassa e montaggio opzionale; logistica e destinazione si valutano per progetto.'],
        ['Quanto costa al metro quadro?', 'Non pubblichiamo prezzi al metro: il preventivo dipende da supporto, superficie e finitura.'],
      ],
    },
    investment: {
      slug: 'comprare-ristrutturare-mettere-a-reddito', nav: 'Comprare e mettere a reddito', tagline: 'Sopralluogo, cantiere a distanza, gestione affitti',
      title: 'Comprare, ristrutturare e affittare casa a Cefalù',
      description: 'Sopralluogo tecnico prima dell’acquisto, cantiere seguito a distanza per SAL, general contractor e gestione casa vacanza con Cefalù Apartments.',
      h1: 'Comprare, ristrutturare, mettere a reddito', lede: 'Dalla visita prima del rogito alle chiavi della casa vacanza: un’impresa edile che segue il cantiere anche se vivi all’estero e, a lavori finiti, un partner distinto per la gestione degli affitti. Affianchiamo chi acquista o possiede casa nell’area di Cefalù, separando lavori, verifiche professionali e gestione.',
      scope: 'Il cantiere si svolge soprattutto entro circa 60 km da Cefalù. Non facciamo mediazione immobiliare e non promettiamo rendite: la gestione affitti è affidata al partner Cefalù Apartments con accordo separato.',
      offer: [
        ['Sopralluogo tecnico prima dell’acquisto', 'Visitiamo l’immobile con te o per te, segnaliamo cosa far verificare ai tecnici e al notaio incaricati.'],
        ['Cantiere a distanza per SAL', 'Computo metrico per fasi; ogni stato di avanzamento è documentato con foto e relazione del direttore lavori. Tra un SAL e l’altro aggiornamenti via WhatsApp; varianti concordate con te e il direttore lavori.'],
        ['Gestione casa vacanza', 'Con Cefalù Apartments, partner distinto dall’impresa: CIN, portali, pulizie e check-in con accordo dedicato.'],
        ['General contractor chiavi in mano', 'Un solo interlocutore che coordina imprese, artigiani e professionisti della rete.'],
      ],
      process: [
        ['Prima dell’acquisto', 'Sopralluogo e prime indicazioni sui lavori possibili, senza sostituire le verifiche professionali.'],
        ['Cantiere per stati di avanzamento', 'Fasi del computo, foto e relazione a ogni SAL, un solo referente aziendale.'],
        ['Dopo la consegna', 'Se lo desideri, presentazione al partner Cefalù Apartments per la gestione.'],
      ],
      faq: [
        permits,
        ['Posso seguire i lavori senza venire in Sicilia?', 'Sì: ogni SAL è documentato con foto e relazione del direttore lavori, con aggiornamenti intermedi via WhatsApp.'],
        ['Garantite un rendimento dall’affitto?', 'No. Il partner Cefalù Apartments gestisce l’immobile con un accordo separato, senza rendite garantite.'],
        ['In che lingue posso comunicare?', 'Il team e il partner parlano italiano, inglese, francese, olandese e spagnolo; non necessariamente ogni persona tutte le lingue.'],
      ],
    },
  },
};
