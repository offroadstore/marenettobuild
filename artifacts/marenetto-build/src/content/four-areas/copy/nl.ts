import type { AreaLocaleCopy, AreaFaq } from '../types';

const permits: AreaFaq = ['Welke Italiaanse bouwprocedures moeten worden gecontroleerd?', 'CILA (een door een deskundige bevestigde startmelding), SCIA (een gecertificeerde melding van de start van activiteiten) en permesso di costruire (bouwvergunning) zijn Italiaanse procedures. Wat nodig is, hangt af van de werkzaamheden, het pand en eventuele beperkingen. De aangestelde bevoegde deskundige controleert het concrete geval en de nodige procedures vóór de werkzaamheden.', { guide: 'permits', label: 'Gids over Italiaanse bouwmeldingen en vergunningen', italianLabel: 'Gids over Italiaanse bouwmeldingen en vergunningen (in het Italiaans)' }];

export const nl: AreaLocaleCopy = {
  ui: {
    areasLabel: 'Vier gebieden', about: 'Over ons', request: 'Vraag een beoordeling aan', home: 'Home', menu: 'Menu',
    offerHeading: 'Wat we realiseren', processHeading: 'Zo werken we', faqHeading: 'Veelgestelde vragen',
    priceHeading: 'Prijzen', priceText: 'Elk project krijgt een eigen offerte, pas na beoordeling van de woning en de opdracht. We publiceren geen prijslijsten of richtprijzen.',
    readMore: 'Lees meer', ctaHeading: 'Vertel ons over uw woning', ctaText: 'Deel locatie, huidige staat en doel: wij leggen uit hoe we verder gaan en wat beoordeeld moet worden.',
    breadcrumbLabel: 'Kruimelpad', articleArea: 'Gebied', pillarLink: 'Naar het gebied', articlesArchive: 'Artikelen',
    fourAreasHeading: 'Vier manieren om met ons te werken', fourAreasIntro: 'Kies het gebied dat het best bij uw plannen past: elke pagina legt uit wat we doen, hoe en met wie.',
    needsHeading: 'Waar begint u?',
    needs: [
      ['Ik woon in het buitenland en koop op Sicilië', 'Bezichtiging vóór aankoop, verbouwing op afstand gevolgd per fase, één aanspreekpunt.'],
      ['Ik ben architect of interieurontwerper', 'Meubels van beton, lavasteen en majolica naar uw tekening, via Atelier Marenetto, met voorwaarden voor studio’s op aanvraag.'],
      ['Ik heb een huis in Cefalù en wil het meer laten opleveren', 'Gerichte renovatie en, als u wilt verhuren, beheer met partner Cefalù Apartments, zonder beloofd rendement.'],
    ],
    needsCta: ['Kopen en verbouwen', 'Atelier voor professionals', 'Beheer vakantieverhuur'],
    projects: { title: 'Projecten Marenetto Build – pagina in voorbereiding', description: 'Pagina in voorbereiding: we tonen projecten alleen met echte foto’s en toestemming van opdrachtgevers. Beschrijf intussen uw woning.', h1: 'Projecten in voorbereiding', text: 'Hier verschijnen echte werken, gedocumenteerd met authentieke foto’s en alleen gepubliceerd met toestemming van de opdrachtgever. Tot die tijd blijft deze pagina bewust leeg.' },
  },
  areas: {
    villas: {
      slug: 'villas-en-boerderijen-sicilie', nav: 'Villa’s en boerderijen', tagline: 'Boerderijen, masserie, villa’s met zeezicht en historische panden',
      title: 'Villa’s en boerderijen op Sicilië: renovatie sleutelklaar',
      description: 'Restauratie van boerderijen en masserie, sleutelklare villa’s met zeezicht en historische panden rond Cefalù en de Madonie. Offerte na beoordeling.',
      h1: 'Villa’s en boerderijen', lede: 'We restaureren boerderijen en masserie, bouwen en renoveren villa’s aan zee en geven palazzi en huizen in historische centra nieuw leven. Eén bouwbedrijf coördineert vakmensen en aangestelde professionals. We begeleiden eigenaren die willen wonen of renoveren in Cefalù, langs de kust en in de Madonie.',
      scope: 'We werken vooral binnen ongeveer 60 km van Cefalù, langs de kust en in de Madonie; projecten verder weg bekijken we op aanvraag. Ontwerp en bouwtoezicht blijven bij de aangestelde bevoegde professionals.',
      offer: [
        ['Sleutelklare villa’s met zeezicht', 'Nieuwbouw of volledige renovatie, van ruwbouw tot afwerking, met duidelijke rollen per fase.'],
        ['Palazzi en historische stadswoningen', 'Kalkpleister, isolatie die past bij oud metselwerk en logistiek voor smalle steegjes.'],
        ['Restauratie van boerderijen en masserie', 'Versteviging, daken, natuursteen en afwerking van landelijke gebouwen, na de nodige technische controles.'],
      ],
      process: [
        ['Bezoek en gesprek', 'We bezoeken de woning of starten met foto’s en documenten.'],
        ['Ontwerp en bestek', 'Met de aangestelde ontwerper bepalen we werkzaamheden, fasen en een eigen offerte.'],
        ['Bouw en oplevering', 'Eén aanspreekpunt, afgesproken updates en oplevering met de gekozen afwerking.'],
      ],
      faq: [
        permits,
        ['Werkt u ook buiten Cefalù?', 'Ja, projecten buiten ons gebruikelijke gebied van ongeveer 60 km beoordelen we per geval, inclusief reis en logistiek.'],
        ['Verzorgt u ook het ontwerp?', 'We coördineren de aangestelde professionals: architect, ingenieur, landmeter en waar nodig geoloog.'],
        ['Wat kost het renoveren van een villa?', 'Dat hangt af van staat, oppervlak en afwerking: een eigen offerte volgt pas na beoordeling.'],
      ],
    },
    outdoors: {
      slug: 'luxe-buitenruimtes', nav: 'Luxe buitenruimtes', tagline: 'Zwembaden, buitenkeukens, tuinen, natuursteen en terrassen',
      title: 'Luxe buitenruimtes in Cefalù: zwembad, tuin en steen',
      description: 'Zwembaden en poolhouses, buitenkeukens van het Atelier, tuinontwerp, natuursteenwerk, gevels en terrassen voor villa’s in en rond Cefalù.',
      h1: 'Luxe buitenruimtes', lede: 'Op Sicilië speelt het leven zich buiten af. We bouwen zwembaden, tuinen, terrassen en natuursteenwerk met aandacht voor zon, wind en zeelucht. We helpen villa-eigenaren in en rond Cefalù buitenruimtes, materialen en toegang op elkaar af te stemmen.',
      scope: 'Bouwwerk buiten voeren we vooral uit binnen ongeveer 60 km van Cefalù. Buitenkeukens van Atelier Marenetto worden ook in het buitenland gebouwd, met logistiek en reis per project bepaald.',
      offer: [
        ['Zwembaden en poolhouses', 'Bassins, randen, ligterrassen en technische ruimtes, na controle van grond, toegang en afwatering.'],
        ['Buitenkeukens', 'Gemetselde keukens, houtovens en bladen van lavasteen of majolica, met Atelier Marenetto.'],
        ['Tuinontwerp', 'Mediterrane tuinen, paden en verlichting, met hoveniers uit ons netwerk.'],
        ['Natuursteen en gevels', 'Droge stapelmuren, bekleding, gevels en herstel van bestaande steen.'],
        ['Terrassen', 'Buitenvloeren, waterdichting, bioklimatische pergola’s en zonwering.'],
      ],
      process: [
        ['Opmeting van de ruimte', 'Maten, oriëntatie, hellingen en toegang voor machines en materiaal.'],
        ['Voorstel en materialen', 'Steen en oppervlakken die passen bij het kustklimaat, met eigen offerte.'],
        ['Uitvoering', 'Uitvoering in fasen en advies over onderhoud op lange termijn.'],
      ],
      faq: [
        ['Heeft een zwembad een vergunning nodig?', permits[1], permits[2]],
        ['Waar voert u bouwwerk buiten uit?', 'Vooral binnen ongeveer 60 km van Cefalù, langs de kust en in de Madonie. Verder weg beoordelen we het project, de reis en de logistiek vóór de offerte.'],
        ['Bouwt u buitenkeukens in Nederland of België?', 'Ja, via het Atelier: materialen voorbereid op Sicilië, verzonden en gemonteerd door ons team, na beoordeling van de locatie.'],
        ['Heeft u richtprijzen?', 'Nee. Elk buitenproject krijgt na beoordeling een eigen offerte.'],
      ],
    },
    surfaces: {
      slug: 'oppervlakken-en-meubels-op-maat', nav: 'Oppervlakken & meubels', tagline: 'Microcement, betonmeubels, gietvloeren en drukbeton',
      title: 'Microcement, gietvloeren en betonmeubels op maat',
      description: 'Microcement zonder sloop, meubels van beton en microcement op maat, designvloeren van hars en drukbeton. Meubels wereldwijd verzonden op aanvraag.',
      h1: 'Oppervlakken en meubels op maat', lede: 'Naadloze oppervlakken en handgemaakte stukken: microcement op vloeren en wanden, tafels, bladen en wastafels van beton, hars en drukbeton voor binnen en buiten. Voor eigenaren en ontwerpers onderscheiden we plaatsing rond Cefalù van meubels die op Sicilië volgens tekening worden gemaakt.',
      scope: 'Oppervlakken brengen we vooral aan binnen ongeveer 60 km van Cefalù. Meubels van beton en microcement worden op bestelling gemaakt en wereldwijd verzonden of geplaatst, met afgesproken logistiek.',
      offer: [
        ['Microcement', 'Naadloze afwerking voor vloeren, wanden en badkamers, vaak zonder sloop, na controle van de ondergrond.'],
        ['Meubels van beton en microcement', 'Tafels, werkbladen, toonbanken en wastafels naar uw tekening, op Sicilië gemaakt en in kisten verzonden.'],
        ['Gietvloeren en drukbeton', 'Decoratieve hars binnen en drukbeton buiten, met onderhoudsadvies.'],
      ],
      process: [
        ['Stalen en ondergrond', 'We beoordelen de bestaande ondergrond en maken op verzoek kleur- en afwerkingsstalen.'],
        ['Tekening en offerte', 'Maten, details en schriftelijke planning per project, met eigen offerte.'],
        ['Plaatsing of verzending', 'Plaatsing ter plaatse, of productie, verpakking, verzending en optionele montage.'],
      ],
      faq: [
        ['Kan ik kleur- en afwerkingsstalen aanvragen?', 'Ja, we maken stalen op aanvraag na beoordeling van de bestaande ondergrond en de projecteisen.'],
        ['Kan microcement over bestaande tegels?', 'Vaak wel, als de ondergrond stabiel is: dat controleren we eerst.'],
        ['Verzendt u meubels naar het buitenland?', 'Ja, in kisten met optionele montage; logistiek en bestemming worden per project beoordeeld.'],
        ['Wat kost het per vierkante meter?', 'We publiceren geen m²-prijzen: de offerte hangt af van ondergrond, oppervlak en afwerking.'],
      ],
    },
    investment: {
      slug: 'kopen-verbouwen-verhuren-cefalu', nav: 'Kopen & verhuren', tagline: 'Bezichtiging vóór aankoop, bouw op afstand, verhuurbeheer',
      title: 'Huis kopen, verbouwen en verhuren in Cefalù',
      description: 'Technische bezichtiging vóór aankoop, verbouwing op afstand per fase, sleutelklare hoofdaannemer en beheer van vakantieverhuur met Cefalù Apartments.',
      h1: 'Kopen, verbouwen, verhuren', lede: 'Van de bezichtiging vóór de notaris tot de sleutels van uw vakantiehuis: een bouwbedrijf dat de bouw leidt terwijl u in Nederland of België bent, en daarna een aparte partner voor verhuurbeheer. We begeleiden kopers en eigenaren rond Cefalù, met een duidelijk onderscheid tussen bouwwerk, professionele controles en beheer.',
      scope: 'De bouw vindt vooral plaats binnen ongeveer 60 km van Cefalù. We zijn geen makelaar en beloven geen rendement: verhuurbeheer gebeurt door partner Cefalù Apartments met een aparte overeenkomst.',
      offer: [
        ['Technische bezichtiging vóór aankoop', 'We bezoeken de woning met u of voor u en geven aan wat de aangestelde deskundigen en notaris moeten controleren.'],
        ['Verbouwing op afstand per fase (SAL)', 'Bestek in fasen; elke bereikte fase wordt vastgelegd met foto’s en een rapport van de bouwleider. Tussendoor updates via WhatsApp; wijzigingen afgestemd met u en de bouwleider.'],
        ['Beheer vakantiewoning', 'Met Cefalù Apartments, een partner los van het bouwbedrijf: CIN, boekingsplatforms, schoonmaak en check-in volgens aparte afspraak.'],
        ['Sleutelklare hoofdaannemer', 'Eén aanspreekpunt dat bedrijven, vakmensen en professionals uit ons netwerk coördineert.'],
      ],
      process: [
        ['Vóór de aankoop', 'Bezichtiging en eerste indicaties over mogelijke werken, zonder professionele controles te vervangen.'],
        ['Bouw per fase', 'Fasen uit het bestek, foto’s en rapport per fase, één aanspreekpunt.'],
        ['Na de oplevering', 'Desgewenst kennismaking met partner Cefalù Apartments voor het beheer.'],
      ],
      faq: [
        permits,
        ['Kan ik de werken volgen zonder naar Sicilië te reizen?', 'Ja: elke fase wordt vastgelegd met foto’s en het rapport van de bouwleider, met tussentijdse WhatsApp-updates.'],
        ['Garandeert u huurinkomsten?', 'Nee. Cefalù Apartments beheert de woning met een aparte overeenkomst, zonder gegarandeerd rendement.'],
        ['In welke talen kan ik communiceren?', 'Team en partner spreken Italiaans, Engels, Frans, Nederlands en Spaans; niet iedereen spreekt alle talen.'],
      ],
    },
  },
};
