import type { AreaLocaleCopy, AreaFaq } from '../types';

const permits: AreaFaq = ['Hvilke italienske byggeprocedurer skal kontrolleres?', 'CILA (en fagligt attesteret anmeldelse af byggestart), SCIA (en certificeret anmeldelse af aktivitetsstart) og permesso di costruire (byggetilladelse) er italienske procedurer. Hvad der kræves, afhænger af arbejdet, ejendommen og eventuelle restriktioner. Den udpegede kvalificerede fagperson kontrollerer det konkrete tilfælde og de nødvendige procedurer før arbejdet.', { guide: 'permits', label: 'Vejledning om italienske byggeanmeldelser og tilladelser', italianLabel: 'Vejledning om italienske byggeanmeldelser og tilladelser (på italiensk)' }];

export const da: AreaLocaleCopy = {
  ui: {
    areasLabel: 'Fire områder', about: 'Om os', request: 'Bed om en vurdering', home: 'Forside', menu: 'Menu',
    offerHeading: 'Hvad vi udfører', processHeading: 'Sådan foregår det', faqHeading: 'Ofte stillede spørgsmål',
    priceHeading: 'Priser', priceText: 'Hvert projekt får sit eget tilbud, først efter vurdering af ejendommen og opgaven. Vi offentliggør ingen prislister eller vejledende priser.',
    readMore: 'Læs mere', ctaHeading: 'Fortæl os om din ejendom', ctaText: 'Oplys sted, nuværende stand og mål: vi forklarer, hvordan vi går videre, og hvad der skal vurderes.',
    breadcrumbLabel: 'Brødkrummer', articleArea: 'Område', pillarLink: 'Til området', articlesArchive: 'Artikler',
    fourAreasHeading: 'Fire måder at arbejde med os på', fourAreasIntro: 'Vælg det område, der ligger tættest på dine planer: hver side forklarer, hvad vi gør, hvordan og med hvem.',
    needsHeading: 'Hvor starter du?',
    needs: [
      ['Jeg bor i udlandet og køber på Sicilien', 'Besigtigelse før køb, renovering fulgt på afstand etape for etape, én kontaktperson.'],
      ['Jeg er arkitekt eller indretningsarkitekt', 'Møbler i beton, lavasten og majolika efter dine tegninger, via Atelier Marenetto, vilkår for tegnestuer på forespørgsel.'],
      ['Jeg har et hus i Cefalù og vil have mere ud af det', 'Målrettet renovering og, hvis du vil udleje, administration med partneren Cefalù Apartments, uden lovet afkast.'],
    ],
    needsCta: ['Købe og renovere', 'Atelier for fagfolk', 'Administration af korttidsudlejning'],
    projects: { title: 'Marenetto Build projekter – siden er under forberedelse', description: 'Siden forberedes: vi offentliggør kun projekter med ægte fotos og kundernes tilladelse. Indtil da kan du fortælle os om din ejendom.', h1: 'Projekter under forberedelse', text: 'Her samles virkelige arbejder, dokumenteret med ægte fotografier og offentliggjort kun med kundens tilladelse. Indtil da er siden bevidst tom.' },
  },
  areas: {
    villas: {
      slug: 'villaer-og-landhuse-sicilien', nav: 'Villaer og landhuse', tagline: 'Landhuse, masserier, villaer med havudsigt og historiske huse',
      title: 'Villaer og landhuse på Sicilien: renovering nøglefærdig',
      description: 'Restaurering af landhuse og masserier, nøglefærdige villaer med havudsigt og historiske huse omkring Cefalù og Madonie. Tilbud efter vurdering.',
      h1: 'Villaer og landhuse', lede: 'Vi restaurerer landhuse og masserier, bygger og fornyer villaer ved havet og giver palæer og huse i historiske bykerner nyt liv. Ét byggefirma koordinerer håndværkere og udpegede fagfolk. Vi hjælper ejere, der vil bo eller renovere i Cefalù, langs kysten og i Madonie.',
      scope: 'Vi arbejder primært inden for cirka 60 km fra Cefalù, langs kysten og i Madonie; projekter længere væk vurderes på forespørgsel. Projektering og byggeledelse ligger hos de udpegede autoriserede fagfolk.',
      offer: [
        ['Nøglefærdige villaer med havudsigt', 'Nybyggeri eller totalrenovering, fra konstruktion til overflader, med klare roller i hver fase.'],
        ['Palæer og byhuse i gamle bykerner', 'Kalkpuds, isolering tilpasset gammelt murværk og logistik til smalle gyder.'],
        ['Restaurering af landhuse og masserier', 'Forstærkning, tage, sten og overflader på landbygninger efter de nødvendige tekniske kontroller.'],
      ],
      process: [
        ['Besøg og samtale', 'Vi besøger ejendommen eller tager udgangspunkt i fotos og dokumenter.'],
        ['Projektering og mængdeopgørelse', 'Med den udpegede projekterende fastlægger vi arbejder, faser og et eget tilbud.'],
        ['Byggeri og aflevering', 'Én kontaktperson, aftalte opdateringer og aflevering med de valgte overflader.'],
      ],
      faq: [
        permits,
        ['Arbejder I uden for Cefalù?', 'Ja, projekter uden for vores sædvanlige område på cirka 60 km vurderes i hvert enkelt tilfælde, inklusive rejse og logistik.'],
        ['Står I også for projekteringen?', 'Vi koordinerer udpegede autoriserede fagfolk: arkitekt, ingeniør, landinspektør og om nødvendigt geolog.'],
        ['Hvad koster det at renovere en villa?', 'Det afhænger af stand, areal og overflader: eget tilbud gives først efter vurdering.'],
      ],
    },
    outdoors: {
      slug: 'eksklusive-udearealer', nav: 'Eksklusive udearealer', tagline: 'Pools, udekøkkener, haver, sten og terrasser',
      title: 'Eksklusive udearealer i Cefalù: pool, have og sten',
      description: 'Pools og poolhuse, udekøkkener fra Atelier, havedesign, stenarbejde, facader og terrasser til villaer i og omkring Cefalù på Sicilien.',
      h1: 'Eksklusive udearealer', lede: 'På Sicilien leves livet udendørs. Vi bygger pools, haver, terrasser og udfører stenarbejde med hensyn til sol, vind og havluft. Vi hjælper villaejere i og omkring Cefalù med at samordne uderum, materialer og adgang.',
      scope: 'Byggearbejde udendørs udføres primært inden for cirka 60 km fra Cefalù. Udekøkkener fra Atelier Marenetto bygges også i udlandet, med logistik og rejse fastlagt pr. projekt.',
      offer: [
        ['Pools og poolhuse', 'Bassiner, kanter, soldæk og teknikrum efter kontrol af jord, adgang og afvanding.'],
        ['Udekøkkener', 'Murede køkkener, brændeovne og bordplader i lavasten eller majolika, med Atelier Marenetto.'],
        ['Havedesign', 'Middelhavshaver, stier og belysning, med gartnere fra vores netværk.'],
        ['Sten og facader', 'Tørmure, beklædning, facader og restaurering af eksisterende sten.'],
        ['Terrasser', 'Udendørs belægning, membraner, bioklimatiske pergolaer og markiser.'],
      ],
      process: [
        ['Opmåling af arealet', 'Mål, verdenshjørner, fald og adgang for maskiner og materialer.'],
        ['Forslag og materialer', 'Sten og overflader tilpasset kystklimaet, med eget tilbud.'],
        ['Udførelse', 'Udførelse i etaper og råd om langsigtet vedligehold.'],
      ],
      faq: [
        ['Kræver en pool tilladelse?', permits[1], permits[2]],
        ['Hvor udfører I byggearbejde udendørs?', 'Primært inden for cirka 60 km fra Cefalù, langs kysten og i Madonie. Længere væk vurderer vi projekt, rejse og logistik før tilbuddet.'],
        ['Bygger I udekøkkener uden for Italien?', 'Ja, via Atelier: materialer forberedes på Sicilien, sendes og monteres af vores team efter vurdering af stedet.'],
        ['Har I vejledende priser?', 'Nej. Hvert udeprojekt får eget tilbud efter vurdering.'],
      ],
    },
    surfaces: {
      slug: 'overflader-og-mobler-efter-mal', nav: 'Overflader og møbler', tagline: 'Mikrocement, betonmøbler, epoxygulve og præget beton',
      title: 'Mikrocement, epoxygulve og betonmøbler efter mål',
      description: 'Mikrocement uden nedrivning, møbler i beton og mikrocement efter mål, designgulve i epoxy og præget beton. Møbler sendes til hele verden på forespørgsel.',
      h1: 'Overflader og møbler efter mål', lede: 'Fugefrie overflader og håndlavede emner: mikrocement på gulve og vægge, borde, bordplader og håndvaske i beton, epoxy og præget beton inde og ude. For ejere og projekterende skelner vi mellem lokal udførelse omkring Cefalù og møbler fremstillet efter tegning på Sicilien.',
      scope: 'Overflader lægges primært inden for cirka 60 km fra Cefalù. Møbler i beton og mikrocement laves på bestilling og sendes eller monteres i hele verden, med aftalt logistik.',
      offer: [
        ['Mikrocement', 'Fugefrie belægninger på gulve, vægge og badeværelser, ofte uden nedrivning, efter kontrol af underlaget.'],
        ['Møbler i beton og mikrocement', 'Borde, bordplader, diske og håndvaske efter tegning, lavet på Sicilien og sendt i kasser.'],
        ['Epoxygulve og præget beton', 'Dekorativ epoxy indendørs og præget beton udendørs, med råd om vedligehold.'],
      ],
      process: [
        ['Prøver og underlag', 'Vi vurderer det eksisterende underlag og laver på forespørgsel farve- og overfladeprøver.'],
        ['Tegning og tilbud', 'Mål, detaljer og skriftlig tidsplan for projektet, med eget tilbud.'],
        ['Udlægning eller fragt', 'Udlægning på stedet, eller produktion, pakning, fragt og valgfri montering.'],
      ],
      faq: [
        ['Kan jeg bestille farve- og overfladeprøver?', 'Ja, vi laver prøver på forespørgsel efter vurdering af det eksisterende underlag og projektets behov.'],
        ['Kan mikrocement lægges oven på eksisterende fliser?', 'Ofte ja, hvis underlaget er stabilt: vi kontrollerer, før vi bekræfter.'],
        ['Sender I møbler til Danmark?', 'Ja, i kasser med valgfri montering; logistik og destination vurderes pr. projekt.'],
        ['Hvad koster det pr. kvadratmeter?', 'Vi offentliggør ikke kvadratmeterpriser: tilbuddet afhænger af underlag, areal og finish.'],
      ],
    },
    investment: {
      slug: 'koebe-renovere-udleje-cefalu', nav: 'Købe og udleje', tagline: 'Besigtigelse før køb, byggeri på afstand, udlejning',
      title: 'Købe, renovere og udleje et hus i Cefalù',
      description: 'Teknisk besigtigelse før køb, renovering fulgt på afstand i etaper, nøglefærdig totalentreprise og administration af feriebolig med Cefalù Apartments.',
      h1: 'Købe, renovere, udleje', lede: 'Fra besigtigelsen før skødet til nøglerne til feriehuset: et byggefirma, der leder byggeriet, mens du bor i udlandet, og bagefter en særskilt partner til udlejningen. Vi hjælper købere og ejere omkring Cefalù og adskiller byggearbejde, faglige kontroller og forvaltning.',
      scope: 'Byggeriet foregår primært inden for cirka 60 km fra Cefalù. Vi er ikke ejendomsmæglere og lover intet afkast: udlejningen varetages af partneren Cefalù Apartments efter særskilt aftale.',
      offer: [
        ['Teknisk besigtigelse før køb', 'Vi besøger ejendommen med dig eller for dig og peger på, hvad udpegede fagfolk og notar bør kontrollere.'],
        ['Byggeri på afstand i etaper (SAL)', 'Mængdeopgørelse i etaper; hver nået etape dokumenteres med fotos og byggelederens rapport. Mellem etaperne opdateringer på WhatsApp; ændringer aftales med dig og byggelederen.'],
        ['Administration af feriebolig', 'Med Cefalù Apartments, en partner adskilt fra byggefirmaet: CIN, bookingplatforme, rengøring og check-in efter egen aftale.'],
        ['Nøglefærdig totalentreprenør', 'Én kontaktperson, der koordinerer firmaer, håndværkere og fagfolk fra netværket.'],
      ],
      process: [
        ['Før købet', 'Besigtigelse og første råd om mulige arbejder, uden at erstatte fagfolkenes kontroller.'],
        ['Byggeri i etaper', 'Etaper fra mængdeopgørelsen, fotos og rapport ved hver etape, én kontaktperson.'],
        ['Efter aflevering', 'Hvis du ønsker det, kontakt til partneren Cefalù Apartments for administration.'],
      ],
      faq: [
        permits,
        ['Kan jeg følge arbejdet uden at rejse til Sicilien?', 'Ja: hver etape dokumenteres med fotos og byggelederens rapport, med WhatsApp-opdateringer ind imellem.'],
        ['Garanterer I lejeindtægter?', 'Nej. Cefalù Apartments administrerer ejendommen efter særskilt aftale, uden garanteret afkast.'],
        ['Hvilke sprog kan jeg bruge?', 'Teamet og partneren taler italiensk, engelsk, fransk, nederlandsk og spansk; dansktalende kontakt garanteres ikke.'],
      ],
    },
  },
};
