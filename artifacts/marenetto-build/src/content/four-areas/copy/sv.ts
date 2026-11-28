import type { AreaLocaleCopy, AreaFaq } from '../types';

const permits: AreaFaq = ['Vilka italienska byggförfaranden behöver kontrolleras?', 'CILA (en av fackperson intygad byggstartsanmälan), SCIA (en certifierad anmälan om verksamhetsstart) och permesso di costruire (byggtillstånd) är italienska förfaranden. Vad som krävs beror på arbetet, fastigheten och eventuella restriktioner. Den utsedda behöriga fackpersonen kontrollerar det enskilda fallet och nödvändiga förfaranden före byggstart.', { guide: 'permits', label: 'Guide till italienska bygganmälningar och tillstånd', italianLabel: 'Guide till italienska bygganmälningar och tillstånd (på italienska)' }];

export const sv: AreaLocaleCopy = {
  ui: {
    areasLabel: 'Fyra områden', about: 'Om oss', request: 'Begär en bedömning', home: 'Hem', menu: 'Meny',
    offerHeading: 'Vad vi utför', processHeading: 'Så går det till', faqHeading: 'Vanliga frågor',
    priceHeading: 'Priser', priceText: 'Varje projekt får en egen offert, först efter bedömning av fastigheten och uppdraget. Vi publicerar inga prislistor eller riktpriser.',
    readMore: 'Läs mer', ctaHeading: 'Berätta om din fastighet', ctaText: 'Ange plats, nuvarande skick och mål: vi förklarar hur vi går vidare och vad som behöver bedömas.',
    breadcrumbLabel: 'Brödsmulor', articleArea: 'Område', pillarLink: 'Till området', articlesArchive: 'Artiklar',
    fourAreasHeading: 'Fyra sätt att arbeta med oss', fourAreasIntro: 'Välj det område som ligger närmast dina planer: varje sida förklarar vad vi gör, hur och med vem.',
    needsHeading: 'Var börjar du?',
    needs: [
      ['Jag bor utomlands och köper på Sicilien', 'Besiktning före köp, renovering som följs på distans etapp för etapp, en kontaktperson.'],
      ['Jag är arkitekt eller inredningsdesigner', 'Möbler i betong, lavasten och majolika efter dina ritningar, via Atelier Marenetto, villkor för studior på begäran.'],
      ['Jag har ett hus i Cefalù och vill få ut mer av det', 'Riktad renovering och, om du vill hyra ut, förvaltning med partnern Cefalù Apartments, utan utlovad avkastning.'],
    ],
    needsCta: ['Köpa och renovera', 'Atelier för yrkesfolk', 'Förvaltning av korttidsuthyrning'],
    projects: { title: 'Marenetto Build projekt – sidan förbereds', description: 'Sidan förbereds: vi publicerar bara projekt med äkta foton och kundernas tillstånd. Under tiden kan du berätta om din fastighet för oss.', h1: 'Projekt under förberedelse', text: 'Här samlas verkliga arbeten, dokumenterade med äkta fotografier och publicerade endast med kundens tillstånd. Tills dess är sidan medvetet tom.' },
  },
  areas: {
    villas: {
      slug: 'villor-och-gardar-sicilien', nav: 'Villor och gårdar', tagline: 'Gårdar, masserior, villor med havsutsikt och historiska hus',
      title: 'Villor och gårdar på Sicilien: renovering nyckelfärdigt',
      description: 'Renovering av lantgårdar och masserior, nyckelfärdiga villor med havsutsikt och historiska hus kring Cefalù och Madonie. Offert efter bedömning.',
      h1: 'Villor och gårdar', lede: 'Vi renoverar lantgårdar och masserior, bygger och förnyar villor vid havet och ger palats och hus i historiska stadskärnor nytt liv. Ett byggföretag samordnar hantverkare och utsedda fackmän. Vi hjälper ägare som vill bo eller renovera i Cefalù, längs kusten och i Madonie.',
      scope: 'Vi arbetar främst inom cirka 60 km från Cefalù, längs kusten och i Madonie; projekt längre bort bedöms på begäran. Projektering och byggledning ligger hos de utsedda behöriga fackmännen.',
      offer: [
        ['Nyckelfärdiga villor med havsutsikt', 'Nybyggnad eller totalrenovering, från stomme till ytskikt, med tydliga roller i varje fas.'],
        ['Palats och stadshus i gamla stan', 'Kalkputs, isolering som passar gammalt murverk och logistik för smala gränder.'],
        ['Renovering av gårdar och masserior', 'Förstärkning, tak, sten och ytskikt på lantliga byggnader efter nödvändiga tekniska kontroller.'],
      ],
      process: [
        ['Besök och samtal', 'Vi besöker fastigheten eller utgår från foton och handlingar.'],
        ['Projektering och mängdförteckning', 'Med utsedd projektör bestämmer vi arbeten, etapper och en egen offert.'],
        ['Bygge och överlämning', 'En kontaktperson, överenskomna uppdateringar och överlämning med valda ytskikt.'],
      ],
      faq: [
        permits,
        ['Arbetar ni utanför Cefalù?', 'Ja, projekt utanför vårt vanliga område på cirka 60 km bedöms från fall till fall, inklusive resor och logistik.'],
        ['Sköter ni även projekteringen?', 'Vi samordnar utsedda behöriga fackmän: arkitekt, ingenjör, lantmätare och vid behov geolog.'],
        ['Vad kostar det att renovera en villa?', 'Det beror på skick, yta och ytskikt: en egen offert lämnas först efter bedömning.'],
      ],
    },
    outdoors: {
      slug: 'exklusiva-utemiljoer', nav: 'Exklusiva utemiljöer', tagline: 'Pooler, utekök, trädgårdar, sten och terrasser',
      title: 'Exklusiva utemiljöer i Cefalù: pool, trädgård och sten',
      description: 'Pooler och poolhus, utekök från Atelier, trädgårdsdesign, stenarbeten, fasader och terrasser för villor i och kring Cefalù på Sicilien.',
      h1: 'Exklusiva utemiljöer', lede: 'På Sicilien lever man utomhus. Vi bygger pooler, trädgårdar, terrasser och stenarbeten med hänsyn till sol, vind och havsluft. Vi hjälper villaägare i och runt Cefalù att samordna utrymmen, material och tillträde.',
      scope: 'Byggarbeten utomhus utförs främst inom cirka 60 km från Cefalù. Utekök från Atelier Marenetto byggs även utomlands, med logistik och resor bestämda per projekt.',
      offer: [
        ['Pooler och poolhus', 'Bassänger, kanter, soldäck och teknikrum efter kontroll av mark, åtkomst och dränering.'],
        ['Utekök', 'Murade kök, vedugnar och bänkskivor i lavasten eller majolika, med Atelier Marenetto.'],
        ['Trädgårdsdesign', 'Medelhavsträdgårdar, gångar och belysning, med trädgårdsmästare från vårt nätverk.'],
        ['Sten och fasader', 'Kallmurar, beklädnad, fasader och restaurering av befintlig sten.'],
        ['Terrasser', 'Utomhusbeläggning, tätskikt, bioklimatiska pergolor och markiser.'],
      ],
      process: [
        ['Inmätning av ytan', 'Mått, väderstreck, lutningar och åtkomst för maskiner och material.'],
        ['Förslag och material', 'Sten och ytor anpassade till kustklimatet, med egen offert.'],
        ['Utförande', 'Utförande i etapper och råd om långsiktigt underhåll.'],
      ],
      faq: [
        ['Kräver en pool bygglov?', permits[1], permits[2]],
        ['Var utför ni byggarbeten utomhus?', 'Främst inom cirka 60 km från Cefalù, längs kusten och i Madonie. Längre bort bedömer vi projektet, resor och logistik innan vi lämnar offert.'],
        ['Bygger ni utekök utanför Italien?', 'Ja, via Atelier: material förbereds på Sicilien, skickas och monteras av vårt team efter bedömning av platsen.'],
        ['Har ni riktpriser?', 'Nej. Varje utemiljö får en egen offert efter bedömning.'],
      ],
    },
    surfaces: {
      slug: 'ytor-och-mobler-pa-matt', nav: 'Ytor och möbler', tagline: 'Mikrocement, betongmöbler, plastgolv och mönsterpräglad betong',
      title: 'Mikrocement, resin-golv och betongmöbler på mått',
      description: 'Mikrocement utan rivning, möbler i betong och mikrocement på mått, designgolv i resin och mönsterpräglad betong. Möbler skickas över hela världen.',
      h1: 'Ytor och möbler på mått', lede: 'Fogfria ytor och handgjorda föremål: mikrocement på golv och väggar, bord, bänkskivor och handfat i betong, resin och präglad betong inne och ute. För ägare och formgivare skiljer vi lokal läggning runt Cefalù från möbler tillverkade efter ritning på Sicilien.',
      scope: 'Ytskikt läggs främst inom cirka 60 km från Cefalù. Möbler i betong och mikrocement tillverkas på beställning och skickas eller monteras över hela världen, med överenskommen logistik.',
      offer: [
        ['Mikrocement', 'Fogfria beläggningar för golv, väggar och badrum, ofta utan rivning, efter kontroll av underlaget.'],
        ['Möbler i betong och mikrocement', 'Bord, bänkskivor, diskar och handfat efter ritning, tillverkade på Sicilien och skickade i lådor.'],
        ['Resin och präglad betong', 'Dekorativ resin inomhus och präglad betong utomhus, med skötselråd.'],
      ],
      process: [
        ['Prover och underlag', 'Vi bedömer befintligt underlag och tar på begäran fram färg- och ytprover.'],
        ['Ritning och offert', 'Mått, detaljer och skriftlig tidsplan för projektet, med egen offert.'],
        ['Läggning eller frakt', 'Läggning på plats, eller tillverkning, packning, frakt och valfri montering.'],
      ],
      faq: [
        ['Kan jag beställa färg- och ytprover?', 'Ja, vi tar fram prover på begäran efter bedömning av befintligt underlag och projektets behov.'],
        ['Kan mikrocement läggas på befintligt kakel?', 'Ofta ja, om underlaget är stabilt: vi kontrollerar innan vi bekräftar.'],
        ['Skickar ni möbler till Sverige?', 'Ja, i lådor med valfri montering; logistik och destination bedöms per projekt.'],
        ['Vad kostar det per kvadratmeter?', 'Vi publicerar inga kvadratmeterpriser: offerten beror på underlag, yta och finish.'],
      ],
    },
    investment: {
      slug: 'kopa-renovera-hyra-ut-cefalu', nav: 'Köpa och hyra ut', tagline: 'Besiktning före köp, bygge på distans, uthyrning',
      title: 'Köpa, renovera och hyra ut ett hus i Cefalù',
      description: 'Teknisk besiktning före köp, renovering på distans i etapper, nyckelfärdig totalentreprenad och förvaltning av semesterbostad med Cefalù Apartments.',
      h1: 'Köpa, renovera, hyra ut', lede: 'Från besöket före kontraktet till nycklarna till ditt fritidshus: ett byggföretag som leder bygget medan du bor utomlands och, efteråt, en separat partner för uthyrningen. Vi hjälper köpare och ägare runt Cefalù och håller byggarbeten, fackmässiga kontroller och förvaltning åtskilda.',
      scope: 'Bygget sker främst inom cirka 60 km från Cefalù. Vi är inte mäklare och lovar ingen avkastning: uthyrningen sköts av partnern Cefalù Apartments enligt separat avtal.',
      offer: [
        ['Teknisk besiktning före köp', 'Vi besöker fastigheten med dig eller åt dig och pekar på vad utsedda fackmän och notarie bör kontrollera.'],
        ['Bygge på distans i etapper (SAL)', 'Mängdförteckning i etapper; varje uppnådd etapp dokumenteras med foton och byggledarens rapport. Däremellan uppdateringar via WhatsApp; ändringar avtalas med dig och byggledaren.'],
        ['Förvaltning av semesterbostad', 'Med Cefalù Apartments, en partner skild från byggföretaget: CIN, bokningsplattformar, städning och incheckning enligt eget avtal.'],
        ['Nyckelfärdig totalentreprenad', 'En kontaktperson som samordnar företag, hantverkare och fackmän från vårt nätverk.'],
      ],
      process: [
        ['Före köpet', 'Besiktning och första råd om möjliga arbeten, utan att ersätta fackmännens kontroller.'],
        ['Bygge i etapper', 'Etapper enligt mängdförteckningen, foton och rapport vid varje etapp, en kontaktperson.'],
        ['Efter överlämningen', 'Om du vill, kontakt med partnern Cefalù Apartments för förvaltning.'],
      ],
      faq: [
        permits,
        ['Kan jag följa arbetet utan att resa till Sicilien?', 'Ja: varje etapp dokumenteras med foton och byggledarens rapport, med WhatsApp-uppdateringar däremellan.'],
        ['Garanterar ni hyresintäkter?', 'Nej. Cefalù Apartments förvaltar fastigheten enligt separat avtal, utan garanterad avkastning.'],
        ['Vilka språk kan jag använda?', 'Teamet och partnern talar italienska, engelska, franska, nederländska och spanska; svensktalande kontakt garanteras inte.'],
      ],
    },
  },
};
