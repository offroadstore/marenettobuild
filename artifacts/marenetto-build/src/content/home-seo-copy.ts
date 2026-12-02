// Roadbook SEO punto 6: testo aggiuntivo della home (italiano, inglese, tedesco).
// Solo fatti già presenti sul sito o confermati dal titolare: sede e telefono,
// orari, le 20 zone servite, i servizi già descritti nelle pagine del sito.
// Nessun prezzo, anno di attività, numero di clienti o lavoro inventato.
import type { AreaId } from '@/content/four-areas';

export type HomeServiceLink =
  | { kind: 'area'; area: AreaId }
  | { kind: 'edition'; id: string };

export type HomeSeoCopy = {
  introHeading: string;
  intro: string[];
  servicesHeading: string;
  services: { title: string; text: string; link: HomeServiceLink }[];
  zonesHeading: string;
  zonesText: string;
  zonesCta: string;
  methodHeading: string;
  method: [string, string][];
  methodCta: string;
  whyHeading: string;
  why: string[];
  contactLine: string;
  requestCta: string;
  readMore: string;
};

export const HOME_SEO_COPY: Partial<Record<string, HomeSeoCopy>> = {
  it: {
    introHeading: 'Impresa edile a Cefalù per ristrutturazioni, ville ed esterni',
    intro: [
      'Marenetto Build è un’impresa edile con sede a Cefalù, sulla SS 113 Settentrionale Sicula. Seguiamo ristrutturazioni complete, nuove costruzioni e manutenzione di case, ville e seconde abitazioni tra la costa tirrenica e le Madonie.',
      'Ci concentriamo sui lavori in cui la cura del dettaglio fa la differenza: il recupero di ville e casali, gli spazi esterni con terrazze e piscine, le superfici continue in microcemento e gli arredi su misura in cemento. Per ogni richiesta partiamo da un sopralluogo e da un preventivo scritto, con un solo referente dall’inizio alla fine del cantiere.',
    ],
    servicesHeading: 'Cosa facciamo',
    services: [
      { title: 'Ristrutturazioni chiavi in mano', text: 'Un solo referente per progetto, permessi, cantiere e finiture, anche quando la casa va rifatta da cima a fondo.', link: { kind: 'edition', id: 'historical:/ristrutturazioni-chiavi-in-mano-cefalu-e-palermo-marenetto' } },
      { title: 'Ville e casali', text: 'Recupero di casali e masserie, ville vista mare e case storiche nei centri di Cefalù e delle Madonie.', link: { kind: 'area', area: 'villas' } },
      { title: 'Esterni, terrazze e piscine', text: 'Terrazze, giardini, piscine e pool house, opere in pietra e cucine da esterno costruite sul posto.', link: { kind: 'area', area: 'outdoors' } },
      { title: 'Microcemento e superfici su misura', text: 'Pavimenti e rivestimenti continui senza demolire, resine e arredi in cemento e microcemento.', link: { kind: 'edition', id: 'service-microcement' } },
      { title: 'Tetti e coperture', text: 'Riparazione e rifacimento di tetti, isolamento e impermeabilizzazione, con i tecnici e le autorizzazioni necessarie.', link: { kind: 'edition', id: 'service-roofs' } },
      { title: 'Impermeabilizzazione di terrazzi e balconi', text: 'Cerchiamo da dove entra l’acqua, poi rifacciamo pendenze, guaine, soglie e pavimenti di terrazzi, balconi e tetti piani.', link: { kind: 'edition', id: 'service-waterproofing' } },
      { title: 'Piscine in muratura', text: 'Vasca, bordi, solarium e locale tecnico, dopo le verifiche su terreno, accessi, drenaggi e permessi.', link: { kind: 'edition', id: 'service-pools' } },
      { title: 'Coordinamento del cantiere', text: 'Come general contractor coordiniamo artigiani, tecnici e forniture, così hai un solo interlocutore.', link: { kind: 'edition', id: 'historical:/general-contractor' } },
      { title: 'Comprare, ristrutturare e affittare', text: 'Verifiche prima dell’acquisto, lavori seguiti a distanza e, con il partner Cefalù Apartments, la gestione degli affitti brevi.', link: { kind: 'area', area: 'investment' } },
    ],
    zonesHeading: 'Dove lavoriamo: Cefalù, la costa e le Madonie',
    zonesText: 'Lavoriamo in venti località intorno a Cefalù, dal mare ai borghi di montagna. Ogni zona ha le sue esigenze: salsedine e vento sulla costa, case in pietra e strade strette nei centri collinari, freddo e stagioni lunghe in quota. Scegli la tua zona per leggere cosa conviene chiarire prima di iniziare. Per progetti più lontani in Sicilia valutiamo la trasferta caso per caso.',
    zonesCta: 'Tutte le zone servite',
    methodHeading: 'Come lavoriamo',
    method: [
      ['Richiesta', 'Ci racconti la casa e il lavoro che hai in mente, anche con qualche foto, per telefono, email o WhatsApp.'],
      ['Sopralluogo', 'Vediamo l’immobile, gli accessi e lo stato di murature, coperture e impianti prima di proporre soluzioni.'],
      ['Preventivo scritto', 'Ricevi un preventivo con lavorazioni, materiali e tempi indicativi, da discutere insieme.'],
      ['Cantiere seguito', 'Un referente coordina il cantiere e ti tiene aggiornato, anche a distanza se vivi lontano da Cefalù.'],
      ['Consegna e manutenzione', 'A fine lavori verifichiamo insieme il risultato e, se serve, organizziamo la manutenzione nel tempo.'],
    ],
    methodCta: 'Leggi come lavoriamo',
    why: [
      'Sede a Cefalù: conosciamo il territorio, i materiali e le stagioni della costa e delle Madonie.',
      'Un solo referente per tutto il lavoro, dalla prima telefonata alla consegna.',
      'Lavori seguiti anche per proprietari che vivono all’estero, con aggiornamenti regolari.',
      'Attenzione ai lavori di valore: ville, esterni, microcemento e arredi su misura.',
    ],
    whyHeading: 'Perché scegliere Marenetto Build',
    contactLine: 'Chiamaci o scrivici su WhatsApp al +39 333 936 3007, dal lunedì al sabato dalle 8 alle 20.',
    requestCta: 'Richiedi un sopralluogo',
    readMore: 'Scopri di più',
  },
  en: {
    introHeading: 'Building company in Cefalù for renovations, villas and outdoor spaces',
    intro: [
      'Marenetto Build is a building company based in Cefalù, on the SS 113 coast road. We handle full renovations, new builds and upkeep of homes, villas and second homes between the Tyrrhenian coast and the Madonie mountains.',
      'We focus on work where detail matters: restoring villas and farmhouses, outdoor spaces with terraces and pools, seamless microcement surfaces and custom concrete furniture. Every enquiry starts with a site visit and a written quote, with one point of contact from start to finish.',
    ],
    servicesHeading: 'What we do',
    services: [
      { title: 'Turnkey renovation', text: 'One contact for design, permits, building work and finishes, even when the whole house needs redoing.', link: { kind: 'edition', id: 'historical:/ristrutturazioni-chiavi-in-mano-cefalu-e-palermo-marenetto' } },
      { title: 'Villas and farmhouses', text: 'Restoring farmhouses and masserie, sea-view villas and historic houses in Cefalù and the Madonie.', link: { kind: 'area', area: 'villas' } },
      { title: 'Terraces, gardens and pools', text: 'Terraces, gardens, pools and pool houses, stonework and outdoor kitchens built on site.', link: { kind: 'area', area: 'outdoors' } },
      { title: 'Microcement and custom surfaces', text: 'Seamless floors and wall finishes without demolition, resins and concrete or microcement furniture.', link: { kind: 'edition', id: 'service-microcement' } },
      { title: 'Roofs', text: 'Roof repair and replacement, insulation and waterproofing, coordinated with engineers and the permits required.', link: { kind: 'edition', id: 'service-roofs' } },
      { title: 'Terrace and balcony waterproofing', text: 'We find where the water gets in, then redo falls, membranes, thresholds and paving on terraces, balconies and flat roofs.', link: { kind: 'edition', id: 'service-waterproofing' } },
      { title: 'Concrete swimming pools', text: 'Pool shell, edges, sun deck and plant room, after checking ground, access, drainage and permits.', link: { kind: 'edition', id: 'service-pools' } },
      { title: 'Site coordination', text: 'As general contractor we coordinate trades, technicians and supplies, so you deal with one contact.', link: { kind: 'edition', id: 'historical:/general-contractor' } },
      { title: 'Buy, renovate and rent', text: 'Checks before you buy, work managed while you are abroad and, with partner Cefalù Apartments, short-let management.', link: { kind: 'area', area: 'investment' } },
    ],
    zonesHeading: 'Where we work: Cefalù, the coast and the Madonie',
    zonesText: 'We work in twenty places around Cefalù, from the sea to the mountain villages. Each area has its own needs: salt and wind on the coast, stone houses and narrow lanes in the hill towns, cold and long seasons at altitude. Choose your area to see what is worth clarifying before work starts. Projects further away in Sicily are assessed case by case.',
    zonesCta: 'All areas served',
    methodHeading: 'How we work',
    method: [
      ['Enquiry', 'Tell us about the house and the work you have in mind, with a few photos, by phone, email or WhatsApp.'],
      ['Site visit', 'We look at the property, access and the state of walls, roofs and systems before suggesting solutions.'],
      ['Written quote', 'You receive a quote with the work, materials and an indicative timeline, to discuss together.'],
      ['Managed site', 'One contact coordinates the work and keeps you updated, remotely too if you live far from Cefalù.'],
      ['Handover and upkeep', 'At the end we check the result together and, if needed, plan ongoing maintenance.'],
    ],
    methodCta: 'Read how we work',
    whyHeading: 'Why choose Marenetto Build',
    why: [
      'Based in Cefalù: we know the area, the materials and the seasons of the coast and the Madonie.',
      'One point of contact for the whole job, from the first call to handover.',
      'Work managed for owners who live abroad, with regular updates.',
      'A focus on high-value work: villas, outdoor spaces, microcement and custom furniture.',
    ],
    contactLine: 'Call or WhatsApp us on +39 333 936 3007, Monday to Saturday from 8 am to 8 pm.',
    requestCta: 'Request a site visit',
    readMore: 'Find out more',
  },
  de: {
    introHeading: 'Bauunternehmen in Cefalù für Renovierung, Villen und Außenbereiche',
    intro: [
      'Marenetto Build ist ein Bauunternehmen mit Sitz in Cefalù an der Küstenstraße SS 113. Wir übernehmen Komplettrenovierungen, Neubauten und die Instandhaltung von Häusern, Villen und Ferienhäusern zwischen der Tyrrhenischen Küste und den Madonie.',
      'Unser Schwerpunkt liegt auf Arbeiten, bei denen es auf Details ankommt: die Sanierung von Villen und Landhäusern, Außenbereiche mit Terrassen und Pools, fugenlose Mikrozement-Oberflächen und Möbel aus Beton nach Maß. Jede Anfrage beginnt mit einer Besichtigung und einem schriftlichen Angebot, mit einem Ansprechpartner vom Anfang bis zum Ende.',
    ],
    servicesHeading: 'Was wir machen',
    services: [
      { title: 'Schlüsselfertige Renovierung', text: 'Ein Ansprechpartner für Planung, Genehmigungen, Baustelle und Ausbau, auch wenn das ganze Haus erneuert wird.', link: { kind: 'edition', id: 'historical:/ristrutturazioni-chiavi-in-mano-cefalu-e-palermo-marenetto' } },
      { title: 'Villen und Landhäuser', text: 'Sanierung von Landhäusern und Masserien, Villen mit Meerblick und historischen Häusern in Cefalù und den Madonie.', link: { kind: 'area', area: 'villas' } },
      { title: 'Terrassen, Gärten und Pools', text: 'Terrassen, Gärten, Pools und Poolhäuser, Natursteinarbeiten und Außenküchen, vor Ort gebaut.', link: { kind: 'area', area: 'outdoors' } },
      { title: 'Mikrozement und Oberflächen nach Maß', text: 'Fugenlose Böden und Wandbeläge ohne Abriss, Harze sowie Möbel aus Beton und Mikrozement.', link: { kind: 'area', area: 'surfaces' } },
      { title: 'Baukoordination', text: 'Als Generalunternehmer koordinieren wir Handwerker, Techniker und Lieferungen, damit Sie nur einen Ansprechpartner haben.', link: { kind: 'edition', id: 'historical:/general-contractor' } },
      { title: 'Kaufen, renovieren, vermieten', text: 'Prüfung vor dem Kauf, Bauarbeiten aus der Ferne begleitet und mit dem Partner Cefalù Apartments die Ferienvermietung.', link: { kind: 'area', area: 'investment' } },
    ],
    zonesHeading: 'Wo wir arbeiten: Cefalù, die Küste und die Madonie',
    zonesText: 'Wir arbeiten an zwanzig Orten rund um Cefalù, vom Meer bis zu den Bergdörfern. Jede Gegend hat eigene Anforderungen: Salz und Wind an der Küste, Steinhäuser und enge Gassen im Hügelland, Kälte und lange Winter in der Höhe. Wählen Sie Ihren Ort, um zu sehen, was vor Baubeginn zu klären ist. Projekte weiter entfernt in Sizilien prüfen wir im Einzelfall.',
    zonesCta: 'Alle Einsatzgebiete',
    methodHeading: 'So arbeiten wir',
    method: [
      ['Anfrage', 'Sie beschreiben uns das Haus und Ihr Vorhaben, gern mit Fotos, per Telefon, E-Mail oder WhatsApp.'],
      ['Besichtigung', 'Wir prüfen das Objekt, die Zufahrt und den Zustand von Mauern, Dach und Leitungen, bevor wir Lösungen vorschlagen.'],
      ['Schriftliches Angebot', 'Sie erhalten ein Angebot mit Arbeiten, Materialien und einem ungefähren Zeitplan, das wir gemeinsam besprechen.'],
      ['Begleitete Baustelle', 'Ein Ansprechpartner koordiniert die Arbeiten und hält Sie auf dem Laufenden, auch aus der Ferne.'],
      ['Übergabe und Pflege', 'Am Ende prüfen wir gemeinsam das Ergebnis und planen bei Bedarf die laufende Instandhaltung.'],
    ],
    methodCta: 'So arbeiten wir im Detail',
    whyHeading: 'Warum Marenetto Build',
    why: [
      'Sitz in Cefalù: Wir kennen die Gegend, die Materialien und die Jahreszeiten an der Küste und in den Madonie.',
      'Ein Ansprechpartner für das ganze Projekt, vom ersten Anruf bis zur Übergabe.',
      'Begleitung auch für Eigentümer, die im Ausland leben, mit regelmäßigen Updates.',
      'Schwerpunkt auf hochwertigen Arbeiten: Villen, Außenbereiche, Mikrozement und Maßanfertigungen.',
    ],
    contactLine: 'Rufen Sie uns an oder schreiben Sie per WhatsApp: +39 333 936 3007, Montag bis Samstag von 8 bis 20 Uhr.',
    requestCta: 'Besichtigung anfragen',
    readMore: 'Mehr erfahren',
  },
};
