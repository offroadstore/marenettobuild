// Roadbook SEO punti 16-18: testo locale vero e domande frequenti per le 20 zone (IT, EN, DE).
// Fonti verificate il 2/12/2026: voci di Wikipedia dei comuni e del Parco delle Madonie
// (altitudine, gradi giorno, zona sismica, comuni del parco, notizie storiche e geografiche).
// Zona climatica ricavata dai gradi giorno secondo il DPR 412/1993 (B fino a 900, C fino a 1.400,
// D fino a 2.100, E fino a 3.000); periodi di accensione del riscaldamento dal DPR 74/2013.
// Nessun lavoro, prezzo, distanza o regola comunale specifica inventati.
import type { ServedPlace } from './places';

type Lang = 'it' | 'en' | 'de';
export const LOCAL_FACT_LOCALES: readonly Lang[] = ['it', 'en', 'de'];
export const isLocalFactLocale = (locale: string): locale is Lang => (LOCAL_FACT_LOCALES as readonly string[]).includes(locale);

export type ClimateZone = 'B' | 'C' | 'D' | 'E';
export type LocalFacts = {
  /** Altitudine del capoluogo comunale in metri (circa); assente per la frazione costiera Castel di Tusa. */
  altitude?: string;
  /** Gradi giorno del comune (per Castel di Tusa: comune di Tusa). */
  degreeDays: number;
  /** Il comune è tra i quindici del Parco delle Madonie. */
  madoniePark: boolean;
  /** Comune di appartenenza, se diverso dal nome della zona. */
  municipality?: string;
  /** Città metropolitana. */
  metro: 'Palermo' | 'Messina';
  text: Record<Lang, string>;
};

export const climateZone = (degreeDays: number): ClimateZone =>
  degreeDays <= 900 ? 'B' : degreeDays <= 1400 ? 'C' : degreeDays <= 2100 ? 'D' : 'E';

export const LOCAL_FACTS: Record<string, LocalFacts> = {
  'cefalu': { altitude: '16', degreeDays: 702, madoniePark: true, metro: 'Palermo', text: {
    it: 'Cefalù sorge sulla costa ai piedi di un promontorio roccioso ed è una delle località balneari più note della Sicilia. Il duomo fa parte del sito UNESCO "Palermo arabo-normanna e le cattedrali di Cefalù e Monreale" (2015). Nel centro storico le strade strette e la vicinanza al mare rendono importanti l’organizzazione degli accessi e la scelta di materiali che resistano alla salsedine.',
    en: 'Cefalù lies on the coast at the foot of a rocky headland and is one of the best-known seaside towns in Sicily. Its cathedral is part of the UNESCO site "Arab-Norman Palermo and the Cathedral Churches of Cefalù and Monreale" (2015). In the historic centre, narrow streets and the nearby sea make access planning and salt-resistant materials important.',
    de: 'Cefalù liegt an der Küste am Fuß eines Felsvorsprungs und ist einer der bekanntesten Badeorte Siziliens. Der Dom gehört zur UNESCO-Welterbestätte „Arabisch-normannisches Palermo und die Kathedralen von Cefalù und Monreale“ (2015). In der Altstadt machen enge Gassen und die Nähe zum Meer die Planung der Zufahrt und salzbeständige Materialien besonders wichtig.' } },
  'lascari': { altitude: '76', degreeDays: 796, madoniePark: false, metro: 'Palermo', text: {
    it: 'Lascari è un piccolo centro su un colle a circa 70 metri sul mare, con un litorale di ampie spiagge come Salinelle, Gorgo Lungo e Piletto. Nelle case con giardino e spazi esterni, tra il paese e la costa, contano lo scolo dell’acqua piovana, la protezione dal sole e la manutenzione delle superfici esposte.',
    en: 'Lascari is a small town on a hill about 70 metres above the sea, with a coastline of wide beaches such as Salinelle, Gorgo Lungo and Piletto. For houses with gardens and outdoor spaces between the town and the coast, rainwater drainage, sun protection and the upkeep of exposed surfaces matter.',
    de: 'Lascari ist ein kleiner Ort auf einem Hügel etwa 70 Meter über dem Meer, mit einer Küste aus breiten Stränden wie Salinelle, Gorgo Lungo und Piletto. Bei Häusern mit Garten und Außenbereichen zwischen Ort und Küste sind Regenwasserableitung, Sonnenschutz und die Pflege der Außenflächen wichtig.' } },
  'campofelice-di-roccella': { altitude: '54', degreeDays: 759, madoniePark: false, metro: 'Palermo', text: {
    it: 'Campofelice di Roccella nacque nel 1699 come casale su una collina vicino all’antico castello della Roccella, di cui restano i ruderi sulla costa. Negli ultimi decenni sono cresciute le case destinate al turismo stagionale: per queste abitazioni conviene programmare i lavori fuori stagione e verificare umidità e impianti dopo i mesi di chiusura.',
    en: 'Campofelice di Roccella was founded in 1699 as a hamlet on a hill near the old Roccella castle, whose ruins stand on the coast. In recent decades the number of holiday homes has grown: for these houses it is worth planning works out of season and checking damp and systems after months of closure.',
    de: 'Campofelice di Roccella entstand 1699 als Weiler auf einem Hügel nahe der alten Burg Roccella, deren Ruinen an der Küste stehen. In den letzten Jahrzehnten sind viele Ferienhäuser hinzugekommen: Bei diesen Häusern lohnt es sich, die Arbeiten außerhalb der Saison zu planen und nach Monaten des Leerstands Feuchtigkeit und Anlagen zu prüfen.' } },
  'collesano': { altitude: '468', degreeDays: 1379, madoniePark: true, metro: 'Palermo', text: {
    it: 'Collesano è un centro collinare del Parco delle Madonie, noto per la tradizione delle ceramiche artistiche e per il museo dedicato alla Targa Florio. Le case del centro storico sono spesso addossate le une alle altre: prima dei lavori è utile chiarire muri in comune, scarichi condivisi e accessi per i materiali.',
    en: 'Collesano is a hill town in the Madonie Park, known for its tradition of artistic ceramics and for its museum dedicated to the Targa Florio race. Houses in the historic centre often lean against each other: before works it helps to clarify shared walls, shared drains and access for materials.',
    de: 'Collesano ist ein Hügelort im Naturpark Madonie, bekannt für seine Tradition der Kunstkeramik und das Museum zum Autorennen Targa Florio. Die Häuser der Altstadt stehen oft dicht aneinander: Vor den Arbeiten sollten gemeinsame Wände, gemeinsame Abflüsse und die Materialzufahrt geklärt werden.' } },
  'gratteri': { altitude: '670', degreeDays: 1704, madoniePark: true, metro: 'Palermo', text: {
    it: 'Gratteri è un piccolo centro delle Madonie che domina la costa tirrenica a sud-ovest di Cefalù; il torrente Crati attraversa l’abitato. Le strade in pendenza e gli spazi ridotti rendono decisivo capire fin dove arrivano i mezzi e quanta parte dei materiali va portata a mano.',
    en: 'Gratteri is a small Madonie village overlooking the Tyrrhenian coast south-west of Cefalù; the Crati stream runs through the town. Steep streets and tight spaces make it essential to know how far vehicles can go and how much material must be carried by hand.',
    de: 'Gratteri ist ein kleines Dorf in den Madonie, das südwestlich von Cefalù über der tyrrhenischen Küste liegt; der Bach Crati fließt durch den Ort. Steile Gassen und wenig Platz machen es entscheidend zu wissen, wie weit Fahrzeuge kommen und wie viel Material von Hand getragen werden muss.' } },
  'isnello': { altitude: '583', degreeDays: 1504, madoniePark: true, metro: 'Palermo', text: {
    it: 'Isnello si trova nel Parco delle Madonie, lungo il corso d’acqua che gli dà il nome e che scorre in una stretta gola tra l’altura del castello e la Montagna Grotta Grande. Il territorio sale da circa 420 a 1.600 metri ed è in buona parte carsico. Se la casa è rimasta chiusa per mesi, umidità, ventilazione e stato degli impianti vanno verificati prima di decidere i lavori.',
    en: 'Isnello lies in the Madonie Park, along the stream it is named after, which runs through a narrow gorge between the castle hill and the Montagna Grotta Grande. Its territory rises from about 420 to 1,600 metres and is largely karstic. If the house has been closed for months, damp, ventilation and the condition of systems should be checked before deciding on works.',
    de: 'Isnello liegt im Naturpark Madonie am gleichnamigen Bach, der durch eine enge Schlucht zwischen Burghügel und dem Berg Grotta Grande fließt. Das Gemeindegebiet steigt von etwa 420 auf 1.600 Meter an und ist größtenteils verkarstet. Stand das Haus monatelang leer, sollten Feuchtigkeit, Lüftung und Zustand der Anlagen vor der Planung geprüft werden.' } },
  'castelbuono': { altitude: '423', degreeDays: 1321, madoniePark: true, metro: 'Palermo', text: {
    it: 'Castelbuono sorge sulle pendici del colle Milocca, nel Parco delle Madonie, e deve le sue origini al castello costruito dai Ventimiglia all’inizio del Trecento. Se la casa conserva pavimenti, porte o soffitti d’epoca, conviene decidere prima dei lavori cosa recuperare e cosa sostituire.',
    en: 'Castelbuono stands on the slopes of Colle Milocca in the Madonie Park and grew around the castle built by the Ventimiglia family in the early 14th century. If the house still has period floors, doors or ceilings, it is worth deciding before works what to restore and what to replace.',
    de: 'Castelbuono liegt an den Hängen des Colle Milocca im Naturpark Madonie und entstand um die Burg, die die Familie Ventimiglia Anfang des 14. Jahrhunderts errichtete. Hat das Haus noch historische Böden, Türen oder Decken, sollte man vor den Arbeiten entscheiden, was erhalten und was ersetzt wird.' } },
  'pollina': { altitude: '730', degreeDays: 1800, madoniePark: true, metro: 'Palermo', text: {
    it: 'Il comune di Pollina, nel Parco delle Madonie, comprende il paese alto di Pollina e il centro costiero di Finale, dove vive oltre due terzi della popolazione, oltre a località come Costa Turchina, Nastasi e Rais Gerbi. Accessi, esposizione e tipo di lavori cambiano molto tra il borgo in quota e la fascia sul mare.',
    en: 'The municipality of Pollina, in the Madonie Park, includes the hilltop village of Pollina and the coastal centre of Finale, where more than two thirds of residents live, plus localities such as Costa Turchina, Nastasi and Rais Gerbi. Access, exposure and the type of work vary greatly between the hilltop village and the seafront.',
    de: 'Die Gemeinde Pollina im Naturpark Madonie umfasst das hoch gelegene Dorf Pollina und den Küstenort Finale, in dem mehr als zwei Drittel der Einwohner leben, sowie Orte wie Costa Turchina, Nastasi und Rais Gerbi. Zufahrt, Ausrichtung und Art der Arbeiten unterscheiden sich stark zwischen dem Bergdorf und dem Küstenstreifen.' } },
  'san-mauro-castelverde': { altitude: '1050', degreeDays: 2240, madoniePark: true, metro: 'Palermo', text: {
    it: 'San Mauro Castelverde sorge a circa 1.050 metri tra le Madonie e i Nebrodi, con vista sul Tirreno; il suo territorio, di oltre 11.000 ettari, arriva fino al mare. A questa quota contano isolamento, tenuta del tetto e riscaldamento, e i lavori vanno programmati tenendo conto dell’inverno in montagna.',
    en: 'San Mauro Castelverde stands at about 1,050 metres between the Madonie and Nebrodi mountains, overlooking the Tyrrhenian Sea; its territory of over 11,000 hectares reaches down to the coast. At this altitude insulation, a watertight roof and heating matter, and works should be planned around the mountain winter.',
    de: 'San Mauro Castelverde liegt auf etwa 1.050 Metern zwischen Madonie und Nebrodi mit Blick auf das Tyrrhenische Meer; das über 11.000 Hektar große Gemeindegebiet reicht bis an die Küste. In dieser Höhe zählen Dämmung, ein dichtes Dach und die Heizung, und die Arbeiten sollten den Bergwinter berücksichtigen.' } },
  'castel-di-tusa': { degreeDays: 1676, madoniePark: false, municipality: 'Tusa', metro: 'Messina', text: {
    it: 'Castel di Tusa è la frazione costiera del comune di Tusa, il più occidentale della città metropolitana di Messina, alla foce del torrente Tusa. Per pratiche e permessi gli uffici di riferimento sono quelli del comune di Tusa. Vicino al mare contano salsedine, umidità e protezione di infissi e parti metalliche.',
    en: 'Castel di Tusa is the coastal hamlet of the municipality of Tusa, the westernmost in the metropolitan city of Messina, at the mouth of the Tusa stream. Permits are handled by the Tusa town offices. Near the sea, salt air, damp and protection of windows and metalwork matter.',
    de: 'Castel di Tusa ist der Küstenortsteil der Gemeinde Tusa, der westlichsten der Metropolitanstadt Messina, an der Mündung des Baches Tusa. Für Genehmigungen ist die Gemeinde Tusa zuständig. In Meeresnähe zählen Salzluft, Feuchtigkeit und der Schutz von Fenstern und Metallteilen.' } },
  'termini-imerese': { altitude: '77', degreeDays: 864, madoniePark: false, metro: 'Palermo', text: {
    it: 'Termini Imerese si affaccia sull’omonimo golfo ai piedi del monte San Calogero e si sviluppa su due livelli: Termini Alta, il nucleo più antico sul colle, e Termini Bassa verso la costa, con il porto e l’antico complesso termale. Accessi, parcheggi e trasporto dei materiali cambiano molto tra la parte alta e quella bassa.',
    en: 'Termini Imerese overlooks the gulf of the same name at the foot of Monte San Calogero and is built on two levels: Termini Alta, the older hilltop core, and Termini Bassa towards the coast, with the port and the ancient spa complex. Access, parking and moving materials differ greatly between the upper and lower town.',
    de: 'Termini Imerese liegt am gleichnamigen Golf am Fuß des Monte San Calogero und erstreckt sich über zwei Ebenen: Termini Alta, der ältere Kern auf dem Hügel, und Termini Bassa zur Küste hin mit Hafen und antiker Thermenanlage. Zufahrt, Parken und Materialtransport unterscheiden sich stark zwischen Ober- und Unterstadt.' } },
  'caccamo': { altitude: '521', degreeDays: 1531, madoniePark: false, metro: 'Palermo', text: {
    it: 'Caccamo sorge a circa 520 metri ai piedi del monte San Calogero, sopra il lago Rosamarina, ed è nota per il suo castello medievale. Il territorio comunale è molto esteso, circa 19.000 ettari: tra il centro storico in pendenza e le case di campagna cambiano accessi, distanze e tipo di intervento.',
    en: 'Caccamo stands at about 520 metres at the foot of Monte San Calogero, above Lake Rosamarina, and is known for its medieval castle. The municipality is very large, about 19,000 hectares: access, distances and the type of work vary between the steep historic centre and country houses.',
    de: 'Caccamo liegt auf etwa 520 Metern am Fuß des Monte San Calogero oberhalb des Rosamarina-Stausees und ist für seine mittelalterliche Burg bekannt. Das Gemeindegebiet ist sehr groß, etwa 19.000 Hektar: Zwischen der steilen Altstadt und den Landhäusern unterscheiden sich Zufahrt, Entfernungen und Art der Arbeiten.' } },
  'polizzi-generosa': { altitude: '920', degreeDays: 2037, madoniePark: true, metro: 'Palermo', text: {
    it: 'Polizzi Generosa, nel Parco delle Madonie, sorge a circa 900 metri su un sito frequentato fin dal VI secolo a.C. In quota isolamento, tetti e infissi pesano molto sul comfort, e nelle case antiche conviene verificare muri e solai prima di scegliere finiture e impianti.',
    en: 'Polizzi Generosa, in the Madonie Park, stands at about 900 metres on a site frequented since the 6th century BC. At this altitude insulation, roofs and windows weigh heavily on comfort, and in old houses walls and floors should be checked before choosing finishes and systems.',
    de: 'Polizzi Generosa im Naturpark Madonie liegt auf etwa 900 Metern an einem Ort, der seit dem 6. Jahrhundert v. Chr. genutzt wurde. In dieser Höhe prägen Dämmung, Dächer und Fenster den Wohnkomfort, und in alten Häusern sollten Wände und Decken vor der Wahl von Oberflächen und Anlagen geprüft werden.' } },
  'petralia-sottana': { altitude: '972', degreeDays: 2162, madoniePark: true, metro: 'Palermo', text: {
    it: 'Petralia Sottana si trova sul versante meridionale delle Madonie, nel parco, e si sviluppa su un pendio tra 900 e 1.100 metri sull’alta valle dell’Imera meridionale. Il territorio comunale è vasto, circa 178 km², con boschi di faggi, querce e castagni. In montagna conviene programmare i lavori esterni nella stagione buona.',
    en: 'Petralia Sottana lies on the southern side of the Madonie, inside the park, on a slope between 900 and 1,100 metres above the upper valley of the southern Imera river. The municipality is large, about 178 km², with beech, oak and chestnut woods. In the mountains, outdoor works are best planned for the good season.',
    de: 'Petralia Sottana liegt an der Südseite der Madonie im Naturpark, an einem Hang zwischen 900 und 1.100 Metern über dem oberen Tal des südlichen Imera. Das Gemeindegebiet ist groß, etwa 178 km², mit Buchen-, Eichen- und Kastanienwäldern. In den Bergen plant man Außenarbeiten am besten für die gute Jahreszeit.' } },
  'petralia-soprana': { altitude: '1147', degreeDays: 2382, madoniePark: true, metro: 'Palermo', text: {
    it: 'Petralia Soprana, a circa 1.150 metri, è il comune più alto delle Madonie e tra i più alti della Sicilia. Fa parte dei Borghi più belli d’Italia ed è stata proclamata "Borgo dei borghi 2018". Nel centro storico in pietra contano il rispetto dell’aspetto originario, l’isolamento e la tenuta all’acqua.',
    en: 'Petralia Soprana, at about 1,150 metres, is the highest town in the Madonie and among the highest in Sicily. It belongs to the "Most Beautiful Villages of Italy" and was named "Borgo dei borghi" in 2018. In its stone-built historic centre, respecting the original look, insulation and watertightness all matter.',
    de: 'Petralia Soprana liegt auf etwa 1.150 Metern und ist der höchste Ort der Madonie und einer der höchsten Siziliens. Es gehört zu den „schönsten Dörfern Italiens“ und wurde 2018 zum „Borgo dei borghi“ gewählt. In der steinernen Altstadt zählen der Erhalt des ursprünglichen Bildes, Dämmung und Wasserdichtigkeit.' } },
  'gangi': { altitude: '1011', degreeDays: 2179, madoniePark: false, metro: 'Palermo', text: {
    it: 'Gangi sorge a circa 1.000 metri sul monte Marone, dove fu ricostruita dopo la distruzione del 1299. Fa parte dei Borghi più belli d’Italia ed è stata proclamata "Borgo dei borghi 2014". Nel centro storico conviene fare attenzione agli accessi, ai muri in comune e alle facciate.',
    en: 'Gangi stands at about 1,000 metres on Monte Marone, where it was rebuilt after being destroyed in 1299. It belongs to the "Most Beautiful Villages of Italy" and was named "Borgo dei borghi" in 2014. In the historic centre, care is needed with access, shared walls and facades.',
    de: 'Gangi liegt auf etwa 1.000 Metern auf dem Monte Marone, wo es nach der Zerstörung von 1299 wieder aufgebaut wurde. Es gehört zu den „schönsten Dörfern Italiens“ und wurde 2014 zum „Borgo dei borghi“ gewählt. In der Altstadt ist Sorgfalt bei Zufahrt, gemeinsamen Wänden und Fassaden geboten.' } },
  'geraci-siculo': { altitude: '1077', degreeDays: 2282, madoniePark: true, metro: 'Palermo', text: {
    it: 'Geraci Siculo, a oltre 1.000 metri nel Parco delle Madonie, ha un impianto urbanistico antico ed è nel club dei Borghi più belli d’Italia, con il marchio "Comune fiorito". Qui il freddo invernale rende prioritari tetto, isolamento e infissi, da scegliere in armonia con l’aspetto del centro storico.',
    en: 'Geraci Siculo, at over 1,000 metres in the Madonie Park, has an ancient town plan and belongs to the "Most Beautiful Villages of Italy" club, with the "Comune fiorito" (flowering town) label. Here the winter cold makes the roof, insulation and windows a priority, chosen to suit the look of the historic centre.',
    de: 'Geraci Siculo liegt auf über 1.000 Metern im Naturpark Madonie, hat einen alten Ortsgrundriss und gehört zu den „schönsten Dörfern Italiens“, mit dem Siegel „Comune fiorito“ (Blumengemeinde). Die Winterkälte macht Dach, Dämmung und Fenster vorrangig, passend zum Bild der Altstadt gewählt.' } },
  'cerda': { altitude: '272', degreeDays: 1050, madoniePark: false, metro: 'Palermo', text: {
    it: 'Cerda sorge in una zona collinare tra i fiumi Imera settentrionale e Torto, nel territorio dell’antico feudo di Calcusa. Tra il paese e la campagna si trovano case con terreno e spazi esterni: oltre agli interni contano il drenaggio intorno all’edificio, i muri esterni e gli accessi dalle strade rurali.',
    en: 'Cerda lies in hilly country between the northern Imera and Torto rivers, on the former Calcusa estate. Between the town and the countryside there are houses with land and outdoor spaces: besides the interiors, drainage around the building, external walls and access from rural roads matter.',
    de: 'Cerda liegt im Hügelland zwischen den Flüssen Imera settentrionale und Torto auf dem Gebiet des früheren Lehens Calcusa. Zwischen Ort und Land gibt es Häuser mit Grundstück und Außenbereichen: Neben dem Inneren zählen die Entwässerung rund um das Gebäude, die Außenmauern und die Zufahrt über Landstraßen.' } },
  'sciara': { altitude: '210', degreeDays: 1047, madoniePark: false, metro: 'Palermo', text: {
    it: 'Sciara è un piccolo comune collinare fondato da Filippo Notarbartolo Cipolla sul feudo omonimo. Se la casa è a schiera, con muri in comune, prima di rifare tetto o facciate è utile capire come scolano le acque e quali parti sono condivise con i vicini.',
    en: 'Sciara is a small hill town founded by Filippo Notarbartolo Cipolla on the estate of the same name. If the house is terraced, with shared walls, before redoing a roof or facade it helps to understand how rainwater drains and which parts are shared with neighbours.',
    de: 'Sciara ist ein kleiner Hügelort, gegründet von Filippo Notarbartolo Cipolla auf dem gleichnamigen Landgut. Steht das Haus in einer Reihe mit gemeinsamen Wänden, sollte man vor der Erneuerung von Dach oder Fassade klären, wie das Regenwasser abläuft und welche Teile mit den Nachbarn geteilt sind.' } },
  'trabia': { altitude: '50', degreeDays: 735, madoniePark: false, metro: 'Palermo', text: {
    it: 'Trabia sorge su una collina a circa 50 metri sul litorale tirrenico; il nome deriva dall’arabo Al Tarbiah, "la quadrata", per la forma dell’abitato. Il paese ha molte strutture ricettive e case vicine al mare, dove salsedine, umidità e protezione degli esterni sono i temi da curare.',
    en: 'Trabia stands on a hill about 50 metres above the Tyrrhenian coast; its name comes from the Arabic Al Tarbiah, "the square one", after the shape of the town. The town has many holiday accommodations and houses near the sea, where salt air, damp and protecting outdoor areas need attention.',
    de: 'Trabia liegt auf einem Hügel etwa 50 Meter über der tyrrhenischen Küste; der Name stammt vom arabischen Al Tarbiah, „die Quadratische“, nach der Form des Ortes. Der Ort hat viele Ferienunterkünfte und Häuser in Meeresnähe, bei denen Salzluft, Feuchtigkeit und der Schutz der Außenbereiche Aufmerksamkeit brauchen.' } },
};

const HEATING: Record<ClimateZone, Record<Lang, string>> = {
  B: { it: 'dal 1° dicembre al 31 marzo', en: '1 December to 31 March', de: '1. Dezember bis 31. März' },
  C: { it: 'dal 15 novembre al 31 marzo', en: '15 November to 31 March', de: '15. November bis 31. März' },
  D: { it: 'dal 1° novembre al 15 aprile', en: '1 November to 15 April', de: '1. November bis 15. April' },
  E: { it: 'dal 15 ottobre al 15 aprile', en: '15 October to 15 April', de: '15. Oktober bis 15. April' },
};

// Formattazione fissa (non dipende dalla lingua del server o del browser): 1.676 / 1,676.
const n = (value: number, lang: Lang) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : '.');

export const LOCAL_UI: Record<Lang, {
  heading: (name: string) => string; dataHeading: string; altitude: string; climate: string; seismic: string; park: string;
  metro: string; yes: string; no: string; sourceNote: string; faqHeading: (name: string) => string;
}> = {
  it: { heading: name => `Ristrutturare a ${name}: cosa sapere del luogo`, dataHeading: 'Dati utili per i lavori', altitude: 'Altitudine del centro', climate: 'Zona climatica', seismic: 'Zona sismica', park: 'Comune del Parco delle Madonie', metro: 'Città metropolitana', yes: 'sì', no: 'no', sourceNote: 'Fonti: voci di Wikipedia del comune e del Parco delle Madonie; zona climatica secondo il DPR 412/1993. Dati verificati a dicembre 2026: il tecnico incaricato conferma sempre i vincoli del singolo immobile.', faqHeading: name => `Domande frequenti su ${name}` },
  en: { heading: name => `Renovating in ${name}: what to know about the place`, dataHeading: 'Useful facts for building work', altitude: 'Altitude of the town', climate: 'Climate zone', seismic: 'Seismic zone', park: 'Municipality of the Madonie Park', metro: 'Metropolitan city', yes: 'yes', no: 'no', sourceNote: 'Sources: Wikipedia entries for the municipality and the Madonie Park; climate zone under Italian Presidential Decree 412/1993. Checked in December 2026: the appointed engineer always confirms the restrictions on the individual property.', faqHeading: name => `Frequently asked questions about ${name}` },
  de: { heading: name => `Renovieren in ${name}: was man über den Ort wissen sollte`, dataHeading: 'Nützliche Angaben für Bauarbeiten', altitude: 'Höhe des Ortes', climate: 'Klimazone', seismic: 'Erdbebenzone', park: 'Gemeinde im Naturpark Madonie', metro: 'Metropolitanstadt', yes: 'ja', no: 'nein', sourceNote: 'Quellen: Wikipedia-Artikel der Gemeinde und des Naturparks Madonie; Klimazone nach italienischem Präsidialdekret 412/1993. Stand Dezember 2026: Der beauftragte Techniker bestätigt immer die Auflagen für das einzelne Gebäude.', faqHeading: name => `Häufige Fragen zu ${name}` },
};

/** Righe della scheda "Dati utili per i lavori". */
export function localFactRows(lang: Lang, place: ServedPlace, facts: LocalFacts): [string, string][] {
  const ui = LOCAL_UI[lang];
  const zone = climateZone(facts.degreeDays);
  const gg = lang === 'it' ? 'gradi giorno' : lang === 'en' ? 'degree days' : 'Gradtage';
  const of = facts.municipality ? (lang === 'it' ? `, comune di ${facts.municipality}` : lang === 'en' ? `, municipality of ${facts.municipality}` : `, Gemeinde ${facts.municipality}`) : '';
  const rows: [string, string][] = [];
  const alt = facts.altitude ? n(Number(facts.altitude), lang) : '';
  if (facts.altitude) rows.push([ui.altitude, lang === 'it' ? `circa ${alt} m` : lang === 'en' ? `about ${alt} m` : `etwa ${alt} m`]);
  rows.push([ui.climate, `${zone} (${n(facts.degreeDays, lang)} ${gg}${of})`]);
  rows.push([ui.seismic, lang === 'it' ? '2 (su una scala da 1, la più alta, a 4)' : lang === 'en' ? '2 (on a scale from 1, the highest, to 4)' : '2 (auf einer Skala von 1, der höchsten, bis 4)']);
  rows.push([ui.park, facts.madoniePark ? ui.yes : ui.no]);
  rows.push([ui.metro, facts.metro]);
  return rows;
}

/** Tre domande vere per zona, costruite sui dati verificati del comune. */
export function localFaq(lang: Lang, place: ServedPlace, facts: LocalFacts): [string, string][] {
  const name = place.name;
  const zone = climateZone(facts.degreeDays);
  const gg = n(facts.degreeDays, lang);
  const heat = HEATING[zone][lang];
  const muni = facts.municipality ?? name;
  if (lang === 'it') return [
    [`In che zona climatica si trova ${name} e cosa cambia per i lavori?`,
      `Il comune di ${muni} è in zona climatica ${zone} (${gg} gradi giorno). In questa zona il riscaldamento si può accendere ${heat}. Quando si rifanno muri esterni, tetto o infissi, i limiti di isolamento da rispettare dipendono dalla zona climatica: più è fredda, più contano isolamento e serramenti.`],
    [`Servono verifiche antisismiche per ristrutturare a ${name}?`,
      `${muni} è in zona sismica 2. Per finiture, impianti e lavori interni che non toccano la struttura di solito non servono calcoli; se si interviene su muri portanti, solai, tetto o aperture, serve il progetto di un tecnico abilitato secondo le norme antisismiche e la relativa pratica presso il Genio Civile.`],
    facts.madoniePark
      ? [`${name} è nel Parco delle Madonie: ci sono vincoli in più?`, `Il comune di ${muni} fa parte del Parco delle Madonie, ma non tutto il territorio ricade nelle zone del parco. Il tecnico verifica se la casa è dentro il perimetro e se servono pareri del parco o autorizzazioni paesaggistiche, soprattutto per facciate, coperture, infissi e opere esterne.`]
      : [`Ci sono vincoli particolari per i lavori a ${name}?`, `Il comune di ${muni} non fa parte del Parco delle Madonie. Restano da verificare, caso per caso, eventuali vincoli paesaggistici, del centro storico o di zone costiere: lo fa il tecnico incaricato prima di definire materiali e progetto.`],
  ];
  if (lang === 'en') return [
    [`Which climate zone is ${name} in, and what does it mean for building work?`,
      `The municipality of ${muni} is in climate zone ${zone} (${gg} degree days). In this zone heating may be switched on from ${heat}. When external walls, the roof or windows are redone, the insulation limits to meet depend on the climate zone: the colder it is, the more insulation and windows matter.`],
    [`Are seismic checks needed to renovate in ${name}?`,
      `${muni} is in seismic zone 2. Finishes, systems and interior works that do not touch the structure usually need no structural calculations; work on load-bearing walls, floors, the roof or new openings requires a design by a qualified engineer under the seismic rules and a filing with the regional civil engineering office (Genio Civile).`],
    facts.madoniePark
      ? [`${name} is in the Madonie Park: are there extra restrictions?`, `The municipality of ${muni} belongs to the Madonie Park, but not all of its territory lies within the park zones. The engineer checks whether the house is inside the boundary and whether park opinions or landscape approvals are needed, especially for facades, roofs, windows and outdoor works.`]
      : [`Are there specific restrictions on building work in ${name}?`, `The municipality of ${muni} is not part of the Madonie Park. Any landscape, historic-centre or coastal restrictions still need checking case by case: the appointed engineer does this before materials and design are defined.`],
  ];
  return [
    [`In welcher Klimazone liegt ${name} und was bedeutet das für Bauarbeiten?`,
      `Die Gemeinde ${muni} liegt in Klimazone ${zone} (${gg} Gradtage). In dieser Zone darf vom ${heat} geheizt werden. Werden Außenwände, Dach oder Fenster erneuert, hängen die einzuhaltenden Dämmwerte von der Klimazone ab: Je kälter, desto wichtiger sind Dämmung und Fenster.`],
    [`Sind für eine Renovierung in ${name} Erdbebennachweise nötig?`,
      `${muni} liegt in Erdbebenzone 2. Oberflächen, Anlagen und Innenarbeiten ohne Eingriff in das Tragwerk brauchen meist keine statischen Berechnungen; Arbeiten an tragenden Wänden, Decken, Dach oder neuen Öffnungen erfordern die Planung durch einen zugelassenen Techniker nach den Erdbebenvorschriften und eine Einreichung beim regionalen Bauamt (Genio Civile).`],
    facts.madoniePark
      ? [`${name} liegt im Naturpark Madonie: Gibt es zusätzliche Auflagen?`, `Die Gemeinde ${muni} gehört zum Naturpark Madonie, aber nicht ihr ganzes Gebiet liegt in den Parkzonen. Der Techniker prüft, ob das Haus innerhalb der Grenzen liegt und ob Stellungnahmen des Parks oder landschaftsrechtliche Genehmigungen nötig sind, besonders für Fassaden, Dächer, Fenster und Außenarbeiten.`]
      : [`Gibt es besondere Auflagen für Bauarbeiten in ${name}?`, `Die Gemeinde ${muni} gehört nicht zum Naturpark Madonie. Mögliche landschafts-, altstadt- oder küstenbezogene Auflagen müssen trotzdem im Einzelfall geprüft werden: Das übernimmt der beauftragte Techniker, bevor Materialien und Planung festgelegt werden.`],
  ];
}
