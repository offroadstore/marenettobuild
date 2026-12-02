// Roadbook SEO punti 14 e 15: guida per chi ristruttura in Sicilia vivendo all'estero (EN e DE).
// Solo servizi già dichiarati sul sito (sopralluogo prima dell'acquisto, cantiere seguito a distanza
// per stati di avanzamento, un solo referente, partner Cefalù Apartments per gli affitti brevi)
// e regole generali note (codice fiscale, notaio, verifiche di conformità, pratiche edilizie, IRPEF, IMU).
// Nessun prezzo, tempo garantito, lavoro o recensione inventati.
import type { ServiceLandingCopy } from './index';

const PHONE = '+39 333 936 3007';
const UPDATED = '2026-12-02';

export const ABROAD_GUIDE_COPY: { en: ServiceLandingCopy; de: ServiceLandingCopy } = {
  en: {
    slug: 'renovating-house-sicily-from-abroad',
    title: 'Renovating a house in Sicily from abroad | Marenetto Build',
    description: 'Buying and renovating a house in Cefalù or the Madonie while living abroad: checks before you buy, permits, managing the works remotely and taxes.',
    nav: 'Renovating from abroad',
    kicker: 'Marenetto Build · Guide for international owners',
    h1: 'Renovating a house in Sicily from abroad: a practical guide',
    lead: 'Many people who buy in Cefalù and the Madonie live in another country. Renovating from a distance is possible, but it works only if the right checks happen before you buy and if the works are organised so that you can follow them without being on site.',
    scope: 'We work mainly within about 60 km of Cefalù. This guide is general information, not legal or tax advice: for your case, ask a notary, an engineer or surveyor and an accountant.',
    serviceType: ['Renovation for international owners', 'Pre-purchase building checks', 'Remote project management'],
    schema: 'Article',
    updated: UPDATED,
    sections: [
      { heading: 'Before you buy: what to check', paragraphs: [
        'The cheapest moment to discover a problem is before signing. A visit with a builder and a qualified engineer or surveyor (geometra) helps you understand what the renovation will really involve. Typical checks include:',
      ], bullets: [
        'whether the house matches the plans filed with the town hall and the land registry (conformità urbanistica e catastale);',
        'the condition of roof, structure, damp and existing systems;',
        'access for vehicles and materials, especially in historic centres and mountain villages;',
        'landscape or heritage restrictions that limit materials, windows or extensions.',
      ] },
      { heading: 'The buying steps in Italy', paragraphs: [
        'To buy property in Italy you need an Italian tax code (codice fiscale), which you can request from an Italian consulate abroad or from the Revenue Agency. The purchase usually goes through a preliminary contract and then a deed signed before a notary.',
        'If you cannot travel for the signing, a notarised power of attorney lets someone sign on your behalf. Ask the notary early which documents they need from you.',
      ] },
      { heading: 'Permits and professionals', paragraphs: [
        'Most renovations need a building notification or permit (such as CILA, SCIA or a permesso di costruire), depending on the work. A qualified professional prepares and signs the paperwork and, where required, supervises the works; we coordinate the building site with them.',
        'In protected areas, which are common on the coast and in the Madonie, a landscape approval may also be needed. It is worth knowing this before you plan new windows, terraces or a pool.',
      ] },
      { heading: 'Managing the works while you are abroad', paragraphs: [
        'With a single point of contact you do not have to coordinate each trade yourself. What makes remote work run smoothly:',
      ], bullets: [
        'a written, itemised quotation that says what is included and who does each part;',
        'payments tied to stages of progress, not to dates;',
        'regular updates with photos and short videos, agreed in advance;',
        'decisions on finishes made with samples and photos before the related stage starts;',
        'one person on site who can receive deliveries and give access when needed.',
      ] },
      { heading: 'Timing, seasons and access', paragraphs: [
        'The timing depends on permits, the size of the work and the availability of materials. In summer, historic centres and coastal towns can have rules that limit building noise or vehicle access, so plan heavy works with this in mind.',
        'If you want the house ready for a specific season, tell us at the start: we will say honestly whether it is realistic once permits and the scope of work are clear.',
      ] },
      { heading: 'Taxes and costs to keep in mind', paragraphs: [
        'The Italian renovation tax deduction is taken off Italian income tax (IRPEF): it helps only if you have income taxed in Italy. Homes that are not your main residence are normally subject to the local property tax (IMU). Ask an accountant how these rules apply to you.',
        'For price ranges and the 2026 deduction rates, read our guide to renovation costs in Cefalù, which cites its public sources.',
      ] },
      { heading: 'After the renovation', paragraphs: [
        'If you plan to let the house when you are not there, our partner Cefalù Apartments can manage short lets. We do not promise rental returns: what a house earns depends on the market and on how it is managed.',
      ] },
    ],
    processHeading: 'How we work with international owners',
    process: [
      ['Video call or message', 'You tell us about the house or the one you are considering buying, with photos and the listing if you have it.'],
      ['Site visit', 'Before you buy, if possible: we check condition, access and what the renovation is likely to involve.'],
      ['Written quotation', 'An itemised quotation with materials, who does each part and indicative timing; permits are defined with the engineer.'],
      ['Works and updates', 'One contact, stage-based payments and regular updates until handover.'],
    ],
    priceHeading: 'How much will it cost?',
    price: 'We do not publish prices: two houses of the same size can need very different work. After the site visit you receive a detailed written quotation. Our cost guide gives cited averages to help you plan.',
    faqHeading: 'Renovating from abroad: frequently asked questions',
    faq: [
      ['Do I need to be in Italy during the renovation?', 'No. Many decisions can be made remotely with samples, photos and video calls. It helps to visit for the key choices and at handover.'],
      ['What do I need to buy a house in Italy?', 'An Italian tax code (codice fiscale) and a notary for the deed. If you cannot attend, a notarised power of attorney lets someone sign for you.'],
      ['Can you check a house before I buy it?', 'Yes. A visit before the purchase helps you understand condition, access and the likely scope of the renovation.'],
      ['How will I know how the works are going?', 'We agree in advance how often you receive updates with photos and videos, and payments follow the stages of progress.'],
      ['Can you also manage the house after the works?', 'For short lets, our partner Cefalù Apartments can manage the property. We do not promise rental returns.'],
    ],
    relatedHeading: 'Read more',
    zonesHeading: 'Where we work',
    zonesText: 'Cefalù and the nearby towns, from the coast to the Madonie mountains. Choose an area to read what is worth knowing before buying or renovating there.',
    ctaHeading: 'Buying or renovating in Sicily from abroad?',
    ctaText: `Send us the address or the listing and a few photos, or call ${PHONE} (Monday to Saturday, 8am to 8pm, Italian time). We will tell you how to proceed.`,
    cta: 'Tell us about your project',
    updatedLabel: 'Updated 2 December 2026',
  },
  de: {
    slug: 'haus-sizilien-renovieren-aus-dem-ausland',
    title: 'Haus in Sizilien aus dem Ausland renovieren | Marenetto Build',
    description: 'Ein Haus in Cefalù oder den Madonie kaufen und renovieren, während Sie im Ausland leben: Prüfungen vor dem Kauf, Genehmigungen, Bauleitung aus der Ferne.',
    nav: 'Renovieren aus dem Ausland',
    kicker: 'Marenetto Build · Ratgeber für Eigentümer aus dem Ausland',
    h1: 'Ein Haus in Sizilien aus dem Ausland renovieren: ein praktischer Ratgeber',
    lead: 'Viele, die in Cefalù und den Madonie kaufen, leben in einem anderen Land. Eine Renovierung aus der Ferne ist möglich, aber sie gelingt nur, wenn vor dem Kauf richtig geprüft wird und die Arbeiten so organisiert sind, dass Sie sie verfolgen können, ohne vor Ort zu sein.',
    scope: 'Wir arbeiten vor allem im Umkreis von etwa 60 km um Cefalù. Dieser Ratgeber ist eine allgemeine Information und keine Rechts- oder Steuerberatung: Fragen Sie für Ihren Fall einen Notar, einen Techniker und einen Steuerberater.',
    serviceType: ['Renovierung für Eigentümer aus dem Ausland', 'Bautechnische Prüfung vor dem Kauf', 'Bauleitung aus der Ferne'],
    schema: 'Article',
    updated: UPDATED,
    sections: [
      { heading: 'Vor dem Kauf: was zu prüfen ist', paragraphs: [
        'Der günstigste Moment, ein Problem zu entdecken, ist vor der Unterschrift. Ein Besichtigungstermin mit einem Bauunternehmen und einem zugelassenen Techniker (Ingenieur oder Geometra) zeigt, was die Renovierung wirklich bedeutet. Typische Prüfungen:',
      ], bullets: [
        'ob das Haus mit den bei Gemeinde und Kataster hinterlegten Plänen übereinstimmt (conformità urbanistica e catastale);',
        'Zustand von Dach, Tragwerk, Feuchtigkeit und bestehenden Anlagen;',
        'Zufahrt für Fahrzeuge und Material, besonders in Altstädten und Bergdörfern;',
        'Landschafts- oder Denkmalschutzauflagen für Materialien, Fenster oder Erweiterungen.',
      ] },
      { heading: 'Die Schritte beim Kauf in Italien', paragraphs: [
        'Für den Immobilienkauf in Italien brauchen Sie eine italienische Steuernummer (codice fiscale), die Sie beim italienischen Konsulat im Ausland oder bei der Agenzia delle Entrate beantragen können. Der Kauf läuft in der Regel über einen Vorvertrag und anschließend über die notarielle Urkunde.',
        'Wenn Sie zur Unterzeichnung nicht anreisen können, kann eine notarielle Vollmacht eine andere Person zur Unterschrift berechtigen. Fragen Sie den Notar frühzeitig, welche Unterlagen er von Ihnen braucht.',
      ] },
      { heading: 'Genehmigungen und Fachleute', paragraphs: [
        'Die meisten Renovierungen brauchen je nach Arbeiten eine Bauanzeige oder Genehmigung (zum Beispiel CILA, SCIA oder permesso di costruire). Ein zugelassener Techniker erstellt und unterschreibt die Unterlagen und übernimmt bei Bedarf die Bauleitung; wir koordinieren die Baustelle mit ihm.',
        'In Schutzgebieten, die an der Küste und in den Madonie häufig sind, kann zusätzlich eine landschaftsrechtliche Genehmigung nötig sein. Das sollten Sie wissen, bevor Sie neue Fenster, Terrassen oder einen Pool planen.',
      ] },
      { heading: 'Die Arbeiten aus dem Ausland verfolgen', paragraphs: [
        'Mit einem einzigen Ansprechpartner müssen Sie nicht jedes Gewerk selbst koordinieren. Was die Arbeit aus der Ferne erleichtert:',
      ], bullets: [
        'ein schriftliches, nach Positionen gegliedertes Angebot, das sagt, was enthalten ist und wer welchen Teil ausführt;',
        'Zahlungen nach Baufortschritt, nicht nach Kalenderdaten;',
        'regelmäßige Berichte mit Fotos und kurzen Videos, im Voraus vereinbart;',
        'Entscheidungen über Oberflächen anhand von Mustern und Fotos, bevor der jeweilige Bauabschnitt beginnt;',
        'eine Person vor Ort, die Lieferungen annimmt und bei Bedarf Zugang gewährt.',
      ] },
      { heading: 'Zeitplan, Jahreszeiten und Zufahrt', paragraphs: [
        'Die Dauer hängt von den Genehmigungen, vom Umfang der Arbeiten und von der Verfügbarkeit der Materialien ab. Im Sommer können Altstädte und Küstenorte Regeln haben, die Baulärm oder Zufahrten einschränken; laute Arbeiten sollten entsprechend geplant werden.',
        'Wenn das Haus zu einer bestimmten Saison fertig sein soll, sagen Sie es uns am Anfang: Sobald Genehmigungen und Umfang klar sind, sagen wir ehrlich, ob das realistisch ist.',
      ] },
      { heading: 'Steuern und Kosten, die Sie beachten sollten', paragraphs: [
        'Der italienische Steuerabzug für Renovierungen wird von der italienischen Einkommensteuer (IRPEF) abgezogen: Er hilft nur, wenn Sie in Italien steuerpflichtiges Einkommen haben. Für Häuser, die nicht Ihr Hauptwohnsitz sind, fällt in der Regel die Gemeindesteuer IMU an. Fragen Sie einen Steuerberater, wie diese Regeln für Sie gelten.',
        'Preisspannen und die Abzugssätze für 2026 finden Sie in unserem Kostenratgeber für Cefalù (auf Englisch und Italienisch), der seine öffentlichen Quellen nennt.',
      ] },
      { heading: 'Nach der Renovierung', paragraphs: [
        'Wenn Sie das Haus vermieten möchten, während Sie nicht da sind, kann unser Partner Cefalù Apartments die Ferienvermietung übernehmen. Wir versprechen keine Mieteinnahmen: Was ein Haus einbringt, hängt vom Markt und von der Verwaltung ab.',
      ] },
    ],
    processHeading: 'So arbeiten wir mit Eigentümern aus dem Ausland',
    process: [
      ['Videoanruf oder Nachricht', 'Sie erzählen uns von dem Haus oder dem Objekt, das Sie kaufen möchten, mit Fotos und, falls vorhanden, der Anzeige.'],
      ['Besichtigung', 'Möglichst vor dem Kauf: Wir prüfen Zustand, Zufahrt und den voraussichtlichen Umfang der Renovierung.'],
      ['Schriftliches Angebot', 'Ein Angebot nach Positionen, mit Materialien, Zuständigkeiten und ungefährem Zeitrahmen; die Genehmigungen klären wir mit dem Techniker.'],
      ['Arbeiten und Berichte', 'Ein Ansprechpartner, Zahlungen nach Baufortschritt und regelmäßige Berichte bis zur Übergabe.'],
    ],
    priceHeading: 'Was wird es kosten?',
    price: 'Wir veröffentlichen keine Preise: Zwei gleich große Häuser können sehr unterschiedliche Arbeiten erfordern. Nach der Besichtigung erhalten Sie ein ausführliches schriftliches Angebot.',
    faqHeading: 'Renovieren aus dem Ausland: häufige Fragen',
    faq: [
      ['Muss ich während der Renovierung in Italien sein?', 'Nein. Viele Entscheidungen lassen sich mit Mustern, Fotos und Videoanrufen aus der Ferne treffen. Für wichtige Entscheidungen und die Übergabe lohnt sich ein Besuch.'],
      ['Was brauche ich, um in Italien ein Haus zu kaufen?', 'Eine italienische Steuernummer (codice fiscale) und einen Notar für die Urkunde. Wenn Sie nicht anreisen können, kann eine notarielle Vollmacht eine andere Person zur Unterschrift berechtigen.'],
      ['Können Sie ein Haus vor dem Kauf prüfen?', 'Ja. Eine Besichtigung vor dem Kauf hilft, Zustand, Zufahrt und den voraussichtlichen Umfang der Renovierung zu verstehen.'],
      ['Wie erfahre ich, wie die Arbeiten vorangehen?', 'Wir vereinbaren im Voraus, wie oft Sie Berichte mit Fotos und Videos erhalten; die Zahlungen folgen dem Baufortschritt.'],
      ['Können Sie das Haus nach den Arbeiten betreuen?', 'Für die Ferienvermietung kann unser Partner Cefalù Apartments das Haus verwalten. Wir versprechen keine Mieteinnahmen.'],
    ],
    relatedHeading: 'Mehr lesen',
    zonesHeading: 'Wo wir arbeiten',
    zonesText: 'Cefalù und die Nachbarorte, von der Küste bis in die Madonie. Wählen Sie einen Ort, um zu lesen, was vor dem Kauf oder der Renovierung wichtig ist.',
    ctaHeading: 'Sie kaufen oder renovieren in Sizilien aus dem Ausland?',
    ctaText: `Schicken Sie uns die Adresse oder die Anzeige und einige Fotos, oder rufen Sie uns an: ${PHONE} (Montag bis Samstag, 8 bis 20 Uhr italienischer Zeit). Wir sagen Ihnen, wie es weitergeht.`,
    cta: 'Projekt beschreiben',
    updatedLabel: 'Aktualisiert am 2. Dezember 2026',
  },
};
