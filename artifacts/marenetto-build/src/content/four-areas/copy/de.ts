import type { AreaLocaleCopy, AreaFaq } from '../types';

const permits: AreaFaq = ['Welche italienischen Bauverfahren müssen geprüft werden?', 'CILA (fachlich bestätigte Baubeginnmitteilung), SCIA (bestätigte Anzeige des Tätigkeitsbeginns) und permesso di costruire (Baugenehmigung) sind italienische Verfahren. Welche erforderlich sind, hängt von Arbeiten, Immobilie und möglichen Auflagen ab. Die beauftragte befugte Fachperson prüft den konkreten Fall und die nötigen Verfahren vor Baubeginn.', { guide: 'permits', label: 'Leitfaden zu italienischen Bauanzeigen und Genehmigungen', italianLabel: 'Leitfaden zu italienischen Bauanzeigen und Genehmigungen (auf Italienisch)' }];

export const de: AreaLocaleCopy = {
  ui: {
    areasLabel: 'Vier Bereiche', about: 'Über uns', request: 'Einschätzung anfragen', home: 'Startseite', menu: 'Menü',
    offerHeading: 'Was wir umsetzen', processHeading: 'So gehen wir vor', faqHeading: 'Häufige Fragen',
    priceHeading: 'Preise', priceText: 'Jedes Vorhaben erhält ein eigenes Angebot, erst nach Prüfung von Immobilie und Projekt. Preislisten oder Richtwerte veröffentlichen wir nicht.',
    readMore: 'Mehr erfahren', ctaHeading: 'Erzählen Sie uns von Ihrer Immobilie', ctaText: 'Nennen Sie Ort, Zustand und Ziel: Wir erklären Ihnen das weitere Vorgehen und was geprüft werden muss.',
    breadcrumbLabel: 'Brotkrumen', articleArea: 'Bereich', pillarLink: 'Zum Bereich', articlesArchive: 'Artikel',
    fourAreasHeading: 'Vier Wege der Zusammenarbeit', fourAreasIntro: 'Wählen Sie den Bereich, der Ihrem Vorhaben am nächsten ist: Jede Seite erklärt, was wir tun, wie und mit wem.',
    needsHeading: 'Wo stehen Sie?',
    needs: [
      ['Ich lebe im Ausland und kaufe auf Sizilien', 'Besichtigung vor dem Kauf, Baustelle aus der Ferne nach Bauabschnitten begleitet, ein fester Ansprechpartner.'],
      ['Ich bin Architekt oder Interior Designer', 'Möbel aus Beton, Lavastein und Majolika nach Ihren Plänen, über das Atelier Marenetto, Konditionen für Büros auf Anfrage.'],
      ['Ich habe ein Haus in Cefalù und möchte es aufwerten', 'Gezielte Sanierung und auf Wunsch Vermietung mit dem Partner Cefalù Apartments, ohne zugesagte Renditen.'],
    ],
    needsCta: ['Kaufen und sanieren', 'Atelier für Planer', 'Verwaltung Ferienvermietung'],
    projects: { title: 'Projekte von Marenetto Build – Seite in Vorbereitung', description: 'Seite in Vorbereitung: Projekte zeigen wir nur mit echten Fotos und Zustimmung der Auftraggeber. Beschreiben Sie uns bis dahin Ihre Immobilie.', h1: 'Projekte in Vorbereitung', text: 'Hier werden reale Arbeiten gezeigt, mit echten Fotos dokumentiert und nur mit Zustimmung der Auftraggeber veröffentlicht. Bis dahin bleibt die Seite bewusst leer.' },
  },
  areas: {
    villas: {
      slug: 'villen-und-landhaeuser-sizilien', nav: 'Villen & Landhäuser', tagline: 'Landhäuser, Masserie, Villen mit Meerblick, Altstadthäuser',
      title: 'Villen und Landhäuser auf Sizilien: Sanierung schlüsselfertig',
      description: 'Sanierung von Landhäusern und Masserie, schlüsselfertige Villen mit Meerblick und Altstadthäuser rund um Cefalù und die Madonie. Angebot nach Prüfung.',
      h1: 'Villen und Landhäuser', lede: 'Wir sanieren Landhäuser und Masserie, bauen und erneuern Villen mit Blick aufs Meer und geben Palazzi und Häusern in historischen Ortskernen neues Leben. Ein Bauunternehmen koordiniert Gewerke und beauftragte Fachleute. Wir begleiten Eigentümer, die in Cefalù, an der Küste oder in den Madonie wohnen oder sanieren möchten.',
      scope: 'Wir arbeiten überwiegend im Umkreis von etwa 60 km um Cefalù, an der Küste und in den Madonie; weiter entfernte Projekte prüfen wir auf Anfrage. Planung und Bauleitung liegen bei den beauftragten zugelassenen Fachleuten.',
      offer: [
        ['Schlüsselfertige Villen mit Meerblick', 'Neubau oder Komplettsanierung, vom Rohbau bis zum Ausbau, mit klaren Rollen in jeder Phase.'],
        ['Palazzi und Altstadthäuser', 'Kalkputze, mit altem Mauerwerk verträgliche Dämmung und Logistik für enge Gassen.'],
        ['Sanierung von Landhäusern und Masserie', 'Sicherung, Dächer, Naturstein und Ausbau ländlicher Gebäude nach den nötigen technischen Prüfungen.'],
      ],
      process: [
        ['Besichtigung und Gespräch', 'Wir sehen uns die Immobilie an oder starten mit Fotos und Unterlagen.'],
        ['Planung und Leistungsverzeichnis', 'Mit dem beauftragten Planer legen wir Arbeiten, Phasen und ein eigenes Angebot fest.'],
        ['Bau und Übergabe', 'Ein Ansprechpartner, vereinbarte Updates und Übergabe mit den gewählten Oberflächen.'],
      ],
      faq: [
        permits,
        ['Arbeiten Sie auch außerhalb von Cefalù?', 'Ja, Projekte jenseits unseres üblichen Gebiets von etwa 60 km prüfen wir im Einzelfall, inklusive Anreise und Logistik.'],
        ['Übernehmen Sie auch die Planung?', 'Wir koordinieren die beauftragten Fachleute: Architekt, Ingenieur, Geometer und bei Bedarf Geologe.'],
        ['Was kostet die Sanierung einer Villa?', 'Das hängt von Zustand, Fläche und Ausstattung ab: Ein Angebot gibt es erst nach Prüfung.'],
      ],
    },
    outdoors: {
      slug: 'exklusive-aussenbereiche', nav: 'Außenbereiche', tagline: 'Pools, Außenküchen, Gärten, Naturstein und Terrassen',
      title: 'Exklusive Außenbereiche in Cefalù: Pool, Garten, Stein',
      description: 'Pools und Poolhäuser, Außenküchen des Ateliers, Gartengestaltung, Natursteinarbeiten, Fassaden und Terrassen für Villen in und um Cefalù.',
      h1: 'Exklusive Außenbereiche', lede: 'Draußen spielt sich in einem sizilianischen Haus das Leben ab. Wir bauen Pools, Gärten, Terrassen und Natursteinarbeiten für Sonne, Wind und salzige Luft. Für Villeneigentümer in und um Cefalù stimmen wir Außenräume, Materialien und Zugänge aufeinander ab.',
      scope: 'Bauarbeiten im Außenbereich führen wir überwiegend im Umkreis von etwa 60 km um Cefalù aus. Außenküchen des Atelier Marenetto entstehen auch im Ausland, mit projektbezogener Logistik und Anreise.',
      offer: [
        ['Pools und Poolhäuser', 'Becken, Randsteine, Sonnendecks und Technikräume nach Prüfung von Boden, Zufahrt und Entwässerung.'],
        ['Außenküchen', 'Gemauerte Küchen, Holzöfen und Platten aus Lavastein oder Majolika mit dem Atelier Marenetto.'],
        ['Gartengestaltung', 'Mediterrane Gärten, Wege und Beleuchtung mit Gärtnern aus unserem Netzwerk.'],
        ['Natursteinarbeiten und Fassaden', 'Trockenmauern, Verkleidungen, Fassaden und Restaurierung vorhandener Steine.'],
        ['Terrassen', 'Außenbeläge, Abdichtungen, bioklimatische Pergolen und Markisen.'],
      ],
      process: [
        ['Aufmaß des Raums', 'Maße, Ausrichtung, Gefälle und Zufahrten für Maschinen und Material.'],
        ['Konzept und Materialien', 'Steine und Oberflächen für das Küstenklima, mit eigenem Angebot.'],
        ['Ausführung', 'Umsetzung in Phasen und Hinweise zur langfristigen Pflege.'],
      ],
      faq: [
        ['Braucht ein Pool eine Genehmigung?', permits[1], permits[2]],
        ['Wo führen Sie Bauarbeiten im Außenbereich aus?', 'Überwiegend im Umkreis von etwa 60 km um Cefalù, an der Küste und in den Madonie. Weiter entfernte Projekte prüfen wir einschließlich Anreise und Logistik vor dem Angebot.'],
        ['Bauen Sie Außenküchen auch außerhalb Italiens?', 'Ja, über das Atelier: in Sizilien vorbereitet, versendet und von unserem Team montiert, nach Prüfung des Standorts.'],
        ['Gibt es Richtpreise?', 'Nein. Jedes Projekt erhält nach Prüfung ein eigenes Angebot.'],
      ],
    },
    surfaces: {
      slug: 'oberflaechen-und-moebel-nach-mass', nav: 'Oberflächen & Möbel', tagline: 'Mikrozement, Betonmöbel, Harz- und Prägeböden',
      title: 'Mikrozement, Harzböden und Betonmöbel nach Maß',
      description: 'Mikrozement ohne Abriss, Möbel aus Beton und Mikrozement nach Maß, Designböden aus Harz und Prägebeton. Möbelversand weltweit auf Anfrage.',
      h1: 'Oberflächen und Möbel nach Maß', lede: 'Fugenlose Oberflächen und handgefertigte Stücke: Mikrozement für Böden und Wände, Tische, Platten und Waschbecken aus Beton, Harz und Prägebeton für innen und außen. Für Eigentümer und Planer unterscheiden wir die Verlegung rund um Cefalù von Möbeln, die in Sizilien nach Zeichnung gefertigt werden.',
      scope: 'Oberflächen verlegen wir überwiegend im Umkreis von etwa 60 km um Cefalù. Möbel aus Beton und Mikrozement fertigen wir auf Bestellung und versenden oder montieren sie weltweit, mit vereinbarter Logistik.',
      offer: [
        ['Mikrozement', 'Fugenlose Beschichtungen für Böden, Wände und Bäder, oft ohne Abriss, nach Prüfung des Untergrunds.'],
        ['Möbel aus Beton und Mikrozement', 'Tische, Arbeitsplatten, Tresen und Waschbecken nach Ihren Plänen, in Sizilien gefertigt und in Kisten versandt.'],
        ['Harz- und Prägeböden', 'Dekoratives Harz innen und Prägebeton außen, mit Pflegehinweisen.'],
      ],
      process: [
        ['Muster und Untergrund', 'Wir prüfen den Bestand und fertigen auf Wunsch Farb- und Oberflächenmuster.'],
        ['Zeichnung und Angebot', 'Maße, Details und schriftliche Zeitplanung je Projekt, mit eigenem Angebot.'],
        ['Verlegung oder Versand', 'Verlegung vor Ort oder Fertigung, Verpackung, Versand und optionale Montage.'],
      ],
      faq: [
        ['Kann ich Farb- und Oberflächenmuster anfragen?', 'Ja, nach Prüfung des vorhandenen Untergrunds und der Projektanforderungen fertigen wir Muster auf Anfrage.'],
        ['Kann Mikrozement auf vorhandene Fliesen?', 'Oft ja, wenn der Untergrund tragfähig ist: Das prüfen wir vorher.'],
        ['Versenden Sie Möbel ins Ausland, etwa nach Österreich oder in die Schweiz?', 'Ja, in Kisten mit optionaler Montage; Logistik und Zielort werden je Projekt geprüft.'],
        ['Was kostet der Quadratmeter?', 'Quadratmeterpreise veröffentlichen wir nicht: Das Angebot hängt von Untergrund, Fläche und Oberfläche ab.'],
      ],
    },
    investment: {
      slug: 'kaufen-sanieren-vermieten-cefalu', nav: 'Kaufen & vermieten', tagline: 'Besichtigung vor Kauf, Fernbaustelle, Vermietung',
      title: 'Haus in Cefalù kaufen, sanieren und vermieten',
      description: 'Technische Besichtigung vor dem Kauf, Sanierung aus der Ferne nach Bauabschnitten, Generalunternehmer und Ferienvermietung mit Cefalù Apartments.',
      h1: 'Kaufen, sanieren, vermieten', lede: 'Von der Besichtigung vor dem Notartermin bis zum Schlüssel Ihres Ferienhauses: ein Bauunternehmen, das die Baustelle führt, während Sie in Deutschland, Österreich oder der Schweiz sind, und danach ein eigenständiger Partner für die Vermietung. Wir begleiten Käufer und Eigentümer rund um Cefalù und trennen Bauarbeiten, fachliche Prüfungen und Verwaltung.',
      scope: 'Gebaut wird überwiegend im Umkreis von etwa 60 km um Cefalù. Wir sind keine Makler und versprechen keine Renditen: Die Vermietung übernimmt der Partner Cefalù Apartments mit separatem Vertrag.',
      offer: [
        ['Technische Besichtigung vor dem Kauf', 'Wir besichtigen die Immobilie mit Ihnen oder für Sie und nennen, was Fachleute und Notar prüfen sollten.'],
        ['Fernbaustelle nach Bauabschnitten (SAL)', 'Leistungsverzeichnis in Phasen; jeder erreichte Abschnitt wird mit Fotos und Bericht des Bauleiters dokumentiert. Dazwischen Updates per WhatsApp; Änderungen mit Ihnen und dem Bauleiter abgestimmt.'],
        ['Verwaltung der Ferienvermietung', 'Mit Cefalù Apartments, einem vom Bauunternehmen getrennten Partner: CIN, Buchungsportale, Reinigung und Check-in nach eigener Vereinbarung.'],
        ['Generalunternehmer schlüsselfertig', 'Ein Ansprechpartner, der Firmen, Handwerker und Fachleute aus unserem Netzwerk koordiniert.'],
      ],
      process: [
        ['Vor dem Kauf', 'Besichtigung und erste Hinweise zu möglichen Arbeiten, ohne fachliche Prüfungen zu ersetzen.'],
        ['Bau nach Abschnitten', 'Phasen laut Leistungsverzeichnis, Fotos und Bericht je Abschnitt, ein Ansprechpartner.'],
        ['Nach der Übergabe', 'Auf Wunsch Kontakt zum Partner Cefalù Apartments für die Verwaltung.'],
      ],
      faq: [
        permits,
        ['Kann ich die Arbeiten verfolgen, ohne nach Sizilien zu reisen?', 'Ja: Jeder Abschnitt wird mit Fotos und Bericht des Bauleiters dokumentiert, dazwischen Updates per WhatsApp.'],
        ['Garantieren Sie Mieteinnahmen?', 'Nein. Cefalù Apartments verwaltet die Immobilie mit separatem Vertrag, ohne garantierte Rendite.'],
        ['In welchen Sprachen kann ich kommunizieren?', 'Team und Partner sprechen Italienisch, Englisch, Französisch, Niederländisch und Spanisch; nicht jede Person alle Sprachen.'],
      ],
    },
  },
};
