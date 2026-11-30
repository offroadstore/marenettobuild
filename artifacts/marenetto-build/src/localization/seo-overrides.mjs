// Roadbook SEO 2026-11 (punti 1, 2 e 4): titoli e descrizioni scritti a mano
// per le pagine principali e per le pagine zona in italiano, inglese e tedesco.
// Solo dati aziendali confermati (sede, telefono, orari) e dati delle zone già
// autorizzati in src/content/phase3/places.ts. Nessun prezzo, anno o lavoro inventato.

import { homeMetadata } from './home-seo.mjs';

const BRAND = ' | Marenetto Build';
const PHONE = '+39 333 936 3007';

/** Pagine principali, chiave `${locale}:${id}`. */
const pages = {
  'it:home': {
    title: 'Impresa edile e ristrutturazioni a Cefalù' + BRAND,
    description: `Impresa edile a Cefalù: ristrutturazioni chiavi in mano, ville, esterni e microcemento tra costa e Madonie. Sopralluogo e preventivo: ${PHONE}.`,
  },
  'it:services': {
    title: 'Servizi di ristrutturazione a Cefalù' + BRAND,
    description: 'Ristrutturazioni complete, esterni, tetti e terrazzi, microcemento e manutenzione a Cefalù e nelle Madonie. Scopri cosa facciamo e chiedi un sopralluogo.',
  },
  'it:process': {
    title: 'Chi siamo: impresa edile a Cefalù' + BRAND,
    description: 'Marenetto Build è un’impresa edile con sede a Cefalù, sulla SS 113. Come lavoriamo dalla prima richiesta al cantiere, tra costa tirrenica e Madonie.',
  },
  'it:abroad': {
    title: 'Ristrutturare casa a Cefalù da lontano' + BRAND,
    description: 'Vivi all’estero e hai casa a Cefalù o nelle Madonie? Un’impresa edile sul posto segue ristrutturazione e manutenzione e ti aggiorna a distanza.',
  },
  'it:request': {
    title: 'Richiedi un preventivo per lavori a Cefalù' + BRAND,
    description: 'Descrivi la casa e il lavoro che hai in mente: ti ricontattiamo per capire l’intervento e fissare un sopralluogo a Cefalù, sulla costa o nelle Madonie.',
  },
  'it:contact': {
    title: 'Contatti impresa edile a Cefalù' + BRAND,
    description: `Marenetto Build, SS 113 Settentrionale Sicula 73b, 90015 Cefalù (PA). Telefono e WhatsApp ${PHONE}, dal lunedì al sabato dalle 8 alle 20.`,
  },
  'it:articles': {
    title: 'Articoli su edilizia e ristrutturazioni' + BRAND,
    description: 'Articoli dell’impresa edile Marenetto Build di Cefalù: ristrutturazioni, microcemento, pavimenti esterni, umidità, coperture e cura della casa in Sicilia.',
  },
  'it:guides': {
    title: 'Guide alla ristrutturazione in Sicilia' + BRAND,
    description: 'Guide pratiche per chi ristruttura casa a Cefalù e in Sicilia: permessi, tempi, lavori a distanza, acquisto e recupero di case storiche e casali.',
  },
  'it:zones': {
    title: 'Zone servite: Cefalù, costa e Madonie' + BRAND,
    description: 'Ristrutturazioni e lavori edili in 20 località tra Cefalù, la costa da Trabia a Castel di Tusa e le Madonie fino a Gangi. Trova la tua zona e contattaci.',
  },
  'it:service-local': {
    title: 'Impresa edile per Cefalù e dintorni' + BRAND,
    description: 'Dove lavora Marenetto Build: Cefalù, i comuni della costa e i borghi delle Madonie. Per progetti più lontani valutiamo la trasferta con un preventivo a parte.',
  },
  'it:service-premium': {
    title: 'Arredi su misura in cemento e microcemento' + BRAND,
    description: 'Tavoli, piani e arredi su misura in cemento e microcemento, realizzati in Sicilia da Marenetto Build e spediti anche all’estero dopo una valutazione del progetto.',
  },
  'it:sicily-travel': {
    title: 'Lavori edili in tutta la Sicilia su richiesta' + BRAND,
    description: 'Cefalù è la nostra base. Per ville, esterni e ristrutturazioni di valore la squadra si sposta in Sicilia: valutiamo progetto, logistica e trasferta insieme.',
  },
  'it:historical:/ristrutturazioni-chiavi-in-mano-cefalu-e-palermo-marenetto': {
    title: 'Ristrutturazioni chiavi in mano a Cefalù' + BRAND,
    description: 'Ristrutturazione chiavi in mano a Cefalù e in Sicilia: un solo referente per progetto, permessi, cantiere e finiture. Chiedi un sopralluogo a Marenetto Build.',
  },
  'it:historical:/general-contractor': {
    title: 'General contractor a Cefalù e in Sicilia' + BRAND,
    description: 'Marenetto Build coordina imprese, artigiani e tecnici del cantiere con un solo referente: ristrutturazioni e costruzioni a Cefalù, sulla costa e nelle Madonie.',
  },
  'it:impresa-edile-a-cefalu': {
    title: 'Impresa edile a Cefalù: come sceglierla' + BRAND,
    description: 'Cosa chiedere a un’impresa edile a Cefalù prima di affidarle una ristrutturazione: sopralluogo, preventivo chiaro, permessi e gestione del cantiere.',
  },
};

/** H1 delle home straniere (punto 2). L’italiano e l’arabo restano invariati. */
export const homeHeadings = {
  en: 'Building and renovation company in Cefalù, Sicily',
  de: 'Bauunternehmen für Renovierung und Neubau in Cefalù, Sizilien',
  fr: 'Entreprise de bâtiment et de rénovation à Cefalù, en Sicile',
  es: 'Empresa de construcción y reformas en Cefalù, Sicilia',
  nl: 'Bouwbedrijf voor renovatie en nieuwbouw in Cefalù, Sicilië',
  pt: 'Empresa de construção e remodelação em Cefalù, Sicília',
  ru: 'Строительная компания в Чефалу, Сицилия: ремонт и строительство',
  pl: 'Firma budowlana i remonty domów w Cefalù na Sycylii',
  sv: 'Byggföretag för renovering och nybygge i Cefalù, Sicilien',
  no: 'Byggefirma for renovering og nybygg i Cefalù på Sicilia',
  da: 'Byggefirma til renovering og nybyggeri i Cefalù på Sicilien',
};

/** Titoli delle home straniere (punto 2); le descrizioni restano quelle di home-seo.mjs. */
const homeTitles = {
  en: 'Builder & renovation company in Cefalù, Sicily',
  de: 'Bauunternehmen & Renovierung in Cefalù, Sizilien',
  fr: 'Entreprise de bâtiment et rénovation à Cefalù',
  es: 'Empresa de construcción y reformas en Cefalù',
  nl: 'Aannemer voor renovatie en nieuwbouw in Cefalù',
  pt: 'Empresa de construção e remodelação em Cefalù',
  ru: 'Строительная компания и ремонт в Чефалу',
  pl: 'Firma budowlana i remonty domów w Cefalù',
  sv: 'Byggföretag och husrenovering i Cefalù',
  no: 'Byggefirma og boligrenovering i Cefalù',
  da: 'Byggefirma og husrenovering i Cefalù',
};

// Copia compatta di SERVED_PLACES (src/content/phase3/places.ts): ambiente e
// primi due temi. Un test verifica che resti allineata.
export const placeFacts = {
  cefalu: ['Cefalù', 'coast', 'remote', 'surfaces'],
  lascari: ['Lascari', 'coast', 'outdoor', 'damp'],
  'campofelice-di-roccella': ['Campofelice di Roccella', 'coast', 'rental', 'outdoor'],
  collesano: ['Collesano', 'hill', 'stone', 'roof'],
  gratteri: ['Gratteri', 'hill', 'access', 'stone'],
  isnello: ['Isnello', 'hill', 'winter', 'stone'],
  castelbuono: ['Castelbuono', 'hill', 'stone', 'rental'],
  pollina: ['Pollina', 'hill', 'outdoor', 'access'],
  'san-mauro-castelverde': ['San Mauro Castelverde', 'hill', 'roof', 'access'],
  'castel-di-tusa': ['Castel di Tusa', 'coast', 'surfaces', 'remote'],
  'termini-imerese': ['Termini Imerese', 'coast', 'purchase', 'roof'],
  caccamo: ['Caccamo', 'hill', 'access', 'purchase'],
  'polizzi-generosa': ['Polizzi Generosa', 'mountain', 'winter', 'roof'],
  'petralia-sottana': ['Petralia Sottana', 'mountain', 'remote', 'winter'],
  'petralia-soprana': ['Petralia Soprana', 'mountain', 'access', 'roof'],
  gangi: ['Gangi', 'mountain', 'stone', 'purchase'],
  'geraci-siculo': ['Geraci Siculo', 'mountain', 'winter', 'remote'],
  cerda: ['Cerda', 'hill', 'purchase', 'outdoor'],
  sciara: ['Sciara', 'hill', 'roof', 'damp'],
  trabia: ['Trabia', 'coast', 'damp', 'outdoor'],
};

const placeCopy = {
  it: {
    setting: { coast: 'sulla costa tirrenica', hill: 'nell’entroterra collinare', mountain: 'nelle Madonie' },
    topic: { access: 'accessi difficili', stone: 'case in muratura e pietra', damp: 'umidità e infiltrazioni', roof: 'tetti, coperture e terrazzi',
      remote: 'lavori seguiti a distanza', outdoor: 'esterni e giardini', rental: 'case vacanza e manutenzione', purchase: 'verifiche prima dell’acquisto',
      surfaces: 'microcemento e finiture su misura', winter: 'case in quota e inverni freddi' },
    title: name => [`Ristrutturazioni a ${name} – Impresa edile`, `Ristrutturazioni a ${name}`],
    description: (name, setting, a, b) => [
      `Ristrutturazioni a ${name}, ${setting}: ${a}, ${b}. Impresa edile Marenetto Build da Cefalù, tel. ${PHONE}.`,
      `Ristrutturazioni a ${name}, ${setting}: ${a}, ${b}. Impresa edile Marenetto Build, tel. ${PHONE}.`,
      `Ristrutturazioni a ${name}, ${setting}: ${a}, ${b}. Chiama Marenetto Build: ${PHONE}.`],
  },
  en: {
    setting: { coast: 'on the Tyrrhenian coast', hill: 'in the hills inland', mountain: 'in the Madonie mountains' },
    topic: { access: 'tricky access', stone: 'masonry and stone houses', damp: 'damp and leaks', roof: 'roofs and terraces',
      remote: 'work managed from abroad', outdoor: 'outdoor areas and gardens', rental: 'holiday homes and upkeep', purchase: 'checks before you buy',
      surfaces: 'microcement and custom finishes', winter: 'homes at altitude' },
    title: name => [`Renovation in ${name}, Sicily – Builder`, `Renovation in ${name}, Sicily`, `Renovation in ${name}`],
    description: (name, setting, a, b) => [
      `Renovation in ${name}, ${setting}: ${a}, ${b}. Marenetto Build, builder based in Cefalù. Call ${PHONE}.`,
      `Renovation in ${name}, ${setting}: ${a}, ${b}. Builder Marenetto Build, call ${PHONE}.`,
      `Renovation in ${name}, ${setting}: ${a}, ${b}. Call Marenetto Build: ${PHONE}.`],
  },
  de: {
    setting: { coast: 'an der Tyrrhenischen Küste', hill: 'im Hügelland', mountain: 'in den Madonie' },
    topic: { access: 'schwierige Zufahrt', stone: 'Häuser aus Mauerwerk und Stein', damp: 'Feuchtigkeit und Lecks', roof: 'Dächer und Terrassen',
      remote: 'Baubegleitung aus der Ferne', outdoor: 'Außenbereiche und Gärten', rental: 'Ferienhäuser und Pflege', purchase: 'Prüfung vor dem Kauf',
      surfaces: 'Mikrozement und Maßanfertigung', winter: 'Häuser in der Höhe' },
    title: name => [`Renovierung in ${name} – Bauunternehmen`, `Renovierung in ${name}, Sizilien`, `Renovierung in ${name}`],
    description: (name, setting, a, b) => [
      `Renovierung in ${name}, ${setting}: ${a}, ${b}. Bauunternehmen Marenetto Build aus Cefalù, Tel. ${PHONE}.`,
      `Renovierung in ${name}, ${setting}: ${a}, ${b}. Marenetto Build, Tel. ${PHONE}.`,
      `Renovierung in ${name}, ${setting}: ${a}, ${b}. Tel. ${PHONE}.`],
  },
};

const length = value => [...String(value).normalize('NFC')].length;

/** Titolo e descrizione scritti a mano, oppure undefined per lasciare la formula esistente. */
export function seoOverride(edition) {
  if (!edition?.id || !edition.locale) return undefined;
  const page = pages[`${edition.locale}:${edition.id}`];
  if (page) return page;
  if (edition.id === 'home' && homeTitles[edition.locale]) {
    return { title: homeTitles[edition.locale] + BRAND, description: homeMetadata[edition.locale]?.description };
  }
  const copy = placeCopy[edition.locale];
  const facts = edition.id.startsWith('place-') && placeFacts[edition.id.slice(6)];
  if (copy && facts) {
    const [name, setting, a, b] = facts;
    const titles = copy.title(name).map(t => t + BRAND);
    return {
      title: titles.find(t => length(t) <= 62) ?? titles[titles.length - 1],
      description: (descriptions => descriptions.find(d => length(d) <= 160) ?? descriptions[descriptions.length - 1])(
        copy.description(name, copy.setting[setting], copy.topic[a], copy.topic[b])),
    };
  }
  return undefined;
}
