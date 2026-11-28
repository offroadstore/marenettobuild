import type { AreaLocaleCopy, AreaFaq } from '../types';

const permits: AreaFaq = ['Jakie włoskie procedury budowlane należy sprawdzić?', 'CILA (zgłoszenie rozpoczęcia robót poświadczone przez specjalistę), SCIA (certyfikowane zgłoszenie rozpoczęcia działalności) i permesso di costruire (pozwolenie na budowę) to włoskie procedury. Ich zastosowanie zależy od robót, nieruchomości i ewentualnych ograniczeń. Wyznaczony uprawniony specjalista sprawdza konkretny przypadek i niezbędne procedury przed rozpoczęciem prac.', { guide: 'permits', label: 'Przewodnik po włoskich zgłoszeniach i pozwoleniach budowlanych', italianLabel: 'Przewodnik po włoskich zgłoszeniach i pozwoleniach budowlanych (po włosku)' }];

export const pl: AreaLocaleCopy = {
  ui: {
    areasLabel: 'Cztery obszary', about: 'O nas', request: 'Poproś o wycenę', home: 'Strona główna', menu: 'Menu',
    offerHeading: 'Co realizujemy', processHeading: 'Jak działamy', faqHeading: 'Najczęstsze pytania',
    priceHeading: 'Ceny', priceText: 'Każdy projekt otrzymuje indywidualny kosztorys, dopiero po ocenie nieruchomości i zlecenia. Nie publikujemy cenników ani cen orientacyjnych.',
    readMore: 'Więcej', ctaHeading: 'Opowiedz nam o swojej nieruchomości', ctaText: 'Podaj lokalizację, obecny stan i cel: wyjaśnimy, jak postępować i co trzeba ocenić.',
    breadcrumbLabel: 'Ścieżka nawigacji', articleArea: 'Obszar', pillarLink: 'Przejdź do obszaru', articlesArchive: 'Artykuły',
    fourAreasHeading: 'Cztery sposoby współpracy', fourAreasIntro: 'Wybierz obszar najbliższy Twoim planom: każda strona wyjaśnia, co robimy, jak i z kim.',
    needsHeading: 'Od czego zaczynasz?',
    needs: [
      ['Mieszkam za granicą i kupuję na Sycylii', 'Oględziny przed zakupem, budowa prowadzona zdalnie etapami, jedna osoba kontaktowa.'],
      ['Jestem architektem lub projektantem wnętrz', 'Elementy z betonu, kamienia lawowego i majoliki według projektu, przez Atelier Marenetto, warunki dla pracowni na zapytanie.'],
      ['Mam dom w Cefalù i chcę zwiększyć jego wartość', 'Celowany remont i, jeśli chcesz wynajmować, zarządzanie z partnerem Cefalù Apartments, bez obiecanych dochodów.'],
    ],
    needsCta: ['Kupić i wyremontować', 'Atelier dla profesjonalistów', 'Zarządzanie najmem krótkoterminowym'],
    projects: { title: 'Projekty Marenetto Build – strona w przygotowaniu', description: 'Strona w przygotowaniu: projekty opublikujemy tylko z autentycznymi zdjęciami i zgodą klientów. Tymczasem opisz nam swoją nieruchomość.', h1: 'Projekty w przygotowaniu', text: 'Tu znajdą się prawdziwe realizacje, udokumentowane autentycznymi zdjęciami i publikowane wyłącznie za zgodą klientów. Do tego czasu strona celowo pozostaje pusta.' },
  },
  areas: {
    villas: {
      slug: 'wille-i-domy-wiejskie-sycylia', nav: 'Wille i domy wiejskie', tagline: 'Domy wiejskie, masserie, wille z widokiem na morze, kamienice',
      title: 'Wille i domy wiejskie na Sycylii: renowacja pod klucz',
      description: 'Renowacja domów wiejskich i masserii, wille z widokiem na morze pod klucz i zabytkowe domy w Cefalù i górach Madonie. Kosztorys po ocenie.',
      h1: 'Wille i domy wiejskie', lede: 'Odnawiamy domy wiejskie i masserie, budujemy i modernizujemy wille nad morzem, przywracamy życie pałacom i domom w historycznych centrach. Jedna firma budowlana koordynuje wykonawców i powołanych specjalistów. Wspieramy właścicieli planujących zamieszkanie lub remont w Cefalù, na wybrzeżu i w Madonie.',
      scope: 'Pracujemy głównie w promieniu około 60 km od Cefalù, na wybrzeżu i w Madonie; dalsze projekty rozważamy na zapytanie. Projekt i kierownictwo budowy należą do powołanych uprawnionych specjalistów.',
      offer: [
        ['Wille z widokiem na morze pod klucz', 'Budowa lub pełna modernizacja, od konstrukcji po wykończenie, z jasnym podziałem ról na każdym etapie.'],
        ['Pałace i domy w starych miastach', 'Tynki wapienne, izolacja zgodna ze starym murem i logistyka w wąskich uliczkach.'],
        ['Renowacja domów wiejskich i masserii', 'Wzmocnienia, dachy, kamień i wykończenia budynków wiejskich po niezbędnych kontrolach technicznych.'],
      ],
      process: [
        ['Wizja lokalna i rozmowa', 'Oglądamy nieruchomość lub zaczynamy od zdjęć i dokumentów.'],
        ['Projekt i przedmiar', 'Z powołanym projektantem ustalamy prace, etapy i indywidualny kosztorys.'],
        ['Budowa i odbiór', 'Jedna osoba kontaktowa, uzgodnione raporty i odbiór z wybranym wykończeniem.'],
      ],
      faq: [
        permits,
        ['Czy pracujecie poza Cefalù?', 'Tak, projekty poza zwykłym obszarem około 60 km oceniamy indywidualnie, wraz z dojazdem i logistyką.'],
        ['Czy zajmujecie się też projektem?', 'Koordynujemy powołanych specjalistów: architekta, inżyniera, geodetę i w razie potrzeby geologa.'],
        ['Ile kosztuje remont willi?', 'Zależy od stanu, powierzchni i wykończenia: kosztorys przygotowujemy dopiero po ocenie.'],
      ],
    },
    outdoors: {
      slug: 'luksusowe-przestrzenie-zewnetrzne', nav: 'Przestrzenie zewnętrzne', tagline: 'Baseny, kuchnie zewnętrzne, ogrody, kamień i tarasy',
      title: 'Luksusowe przestrzenie zewnętrzne w Cefalù: basen, ogród',
      description: 'Baseny i pawilony, kuchnie zewnętrzne Atelier, projektowanie ogrodów, prace kamieniarskie, elewacje i tarasy dla willi w Cefalù i okolicy.',
      h1: 'Luksusowe przestrzenie zewnętrzne', lede: 'Na Sycylii życie toczy się na zewnątrz. Tworzymy baseny, ogrody i tarasy oraz wykonujemy prace kamieniarskie z uwzględnieniem słońca, wiatru i morskiego powietrza. Pomagamy właścicielom willi w Cefalù i okolicy skoordynować przestrzeń, materiały i dostęp do posesji.',
      scope: 'Prace budowlane na zewnątrz wykonujemy głównie w promieniu około 60 km od Cefalù. Kuchnie zewnętrzne Atelier Marenetto realizujemy także za granicą, z logistyką i wyjazdem ustalanymi dla projektu.',
      offer: [
        ['Baseny i pawilony', 'Niecki, obrzeża, tarasy słoneczne i pomieszczenia techniczne po sprawdzeniu gruntu, dojazdu i odwodnienia.'],
        ['Kuchnie zewnętrzne', 'Murowane kuchnie, piece opalane drewnem i blaty z kamienia lawowego lub majoliki z Atelier Marenetto.'],
        ['Projektowanie ogrodów', 'Ogrody śródziemnomorskie, ścieżki i oświetlenie z ogrodnikami z naszej sieci.'],
        ['Kamień i elewacje', 'Murki z suchego kamienia, okładziny, elewacje i odnowa istniejącego kamienia.'],
        ['Tarasy', 'Nawierzchnie zewnętrzne, hydroizolacja, pergole bioklimatyczne i markizy.'],
      ],
      process: [
        ['Pomiar przestrzeni', 'Wymiary, ekspozycja, spadki i dojazd dla maszyn i materiałów.'],
        ['Propozycja i materiały', 'Kamień i nawierzchnie dobrane do klimatu nadmorskiego, z kosztorysem.'],
        ['Realizacja', 'Wykonanie etapami i wskazówki dotyczące pielęgnacji.'],
      ],
      faq: [
        ['Czy basen wymaga pozwolenia?', permits[1], permits[2]],
        ['Gdzie wykonujecie zewnętrzne prace budowlane?', 'Głównie w promieniu około 60 km od Cefalù, na wybrzeżu i w Madonie. Dalsze projekty, dojazd i logistykę oceniamy przed przygotowaniem kosztorysu.'],
        ['Czy budujecie kuchnie zewnętrzne poza Włochami?', 'Tak, przez Atelier: materiały przygotowane na Sycylii, wysłane i zmontowane przez nasz zespół po ocenie miejsca.'],
        ['Czy macie ceny orientacyjne?', 'Nie. Każdy projekt otrzymuje kosztorys po ocenie.'],
      ],
    },
    surfaces: {
      slug: 'powierzchnie-i-meble-na-wymiar', nav: 'Powierzchnie i meble', tagline: 'Mikrocement, meble z betonu, żywice i beton stemplowany',
      title: 'Mikrocement, posadzki żywiczne i meble z betonu na wymiar',
      description: 'Mikrocement bez skuwania, meble z betonu i mikrocementu na wymiar, posadzki z żywicy i betonu stemplowanego. Wysyłka mebli na cały świat.',
      h1: 'Powierzchnie i meble na wymiar', lede: 'Bezspoinowe powierzchnie i ręcznie wykonane elementy: mikrocement na podłogach i ścianach, stoły, blaty i umywalki z betonu, żywice i beton stemplowany do wnętrz i na zewnątrz. Dla właścicieli i projektantów odróżniamy lokalne wykonanie powierzchni w rejonie Cefalù od mebli produkowanych według rysunków na Sycylii.',
      scope: 'Powierzchnie wykonujemy głównie w promieniu około 60 km od Cefalù. Meble z betonu i mikrocementu powstają na zamówienie i są wysyłane lub montowane na całym świecie, z uzgodnioną logistyką.',
      offer: [
        ['Mikrocement', 'Bezspoinowe powłoki na podłogi, ściany i łazienki, często bez skuwania, po sprawdzeniu podłoża.'],
        ['Meble z betonu i mikrocementu', 'Stoły, blaty, lady i umywalki według rysunków, wykonane na Sycylii i wysyłane w skrzyniach.'],
        ['Posadzki żywiczne i stemplowane', 'Dekoracyjna żywica we wnętrzach i beton stemplowany na zewnątrz, z zaleceniami pielęgnacji.'],
      ],
      process: [
        ['Próbki i podłoże', 'Oceniamy istniejące podłoże i na życzenie przygotowujemy próbki koloru i faktury.'],
        ['Rysunek i kosztorys', 'Wymiary, detale i pisemny harmonogram dla projektu, z kosztorysem.'],
        ['Montaż lub wysyłka', 'Wykonanie na miejscu lub produkcja, pakowanie, wysyłka i opcjonalny montaż.'],
      ],
      faq: [
        ['Czy mogę zamówić próbki kolorów i wykończenia?', 'Tak, przygotowujemy próbki na życzenie po ocenie istniejącego podłoża i wymagań projektu.'],
        ['Czy mikrocement można położyć na istniejące płytki?', 'Często tak, jeśli podłoże jest stabilne: sprawdzamy to przed potwierdzeniem.'],
        ['Czy wysyłacie meble za granicę?', 'Tak, w skrzyniach z opcjonalnym montażem; logistykę i miejsce docelowe oceniamy dla projektu.'],
        ['Ile kosztuje metr kwadratowy?', 'Nie publikujemy cen za m²: kosztorys zależy od podłoża, powierzchni i wykończenia.'],
      ],
    },
    investment: {
      slug: 'kupic-wyremontowac-wynajac-cefalu', nav: 'Kupić i wynająć', tagline: 'Oględziny przed zakupem, budowa zdalna, zarządzanie najmem',
      title: 'Kupić, wyremontować i wynająć dom w Cefalù',
      description: 'Oględziny techniczne przed zakupem, remont prowadzony zdalnie etapami, generalny wykonawca pod klucz i zarządzanie najmem z Cefalù Apartments.',
      h1: 'Kupić, wyremontować, wynająć', lede: 'Od oględzin przed aktem notarialnym po klucze do domu wakacyjnego: firma budowlana prowadzi budowę, gdy mieszkasz za granicą, a po zakończeniu osobny partner zajmuje się najmem. Wspieramy kupujących i właścicieli w rejonie Cefalù, rozdzielając roboty, weryfikacje specjalistyczne i zarządzanie.',
      scope: 'Budowa odbywa się głównie w promieniu około 60 km od Cefalù. Nie jesteśmy pośrednikiem nieruchomości i nie obiecujemy dochodów: najmem zajmuje się partner Cefalù Apartments na podstawie odrębnej umowy.',
      offer: [
        ['Oględziny techniczne przed zakupem', 'Oglądamy nieruchomość z Tobą lub w Twoim imieniu i wskazujemy, co powinni sprawdzić powołani specjaliści i notariusz.'],
        ['Budowa zdalna etapami (SAL)', 'Przedmiar w etapach; każdy osiągnięty etap dokumentujemy zdjęciami i raportem kierownika robót. Między etapami informacje przez WhatsApp; zmiany uzgadniane z Tobą i kierownikiem robót.'],
        ['Zarządzanie domem wakacyjnym', 'Z Cefalù Apartments, partnerem odrębnym od firmy budowlanej: CIN, portale rezerwacyjne, sprzątanie i zameldowania według osobnej umowy.'],
        ['Generalny wykonawca pod klucz', 'Jedna osoba kontaktowa koordynuje firmy, rzemieślników i specjalistów z sieci.'],
      ],
      process: [
        ['Przed zakupem', 'Oględziny i pierwsze wskazówki o możliwych pracach, bez zastępowania kontroli specjalistów.'],
        ['Budowa etapami', 'Etapy przedmiaru, zdjęcia i raport na każdym etapie, jedna osoba kontaktowa.'],
        ['Po odbiorze', 'Na życzenie kontakt z partnerem Cefalù Apartments w sprawie zarządzania.'],
      ],
      faq: [
        permits,
        ['Czy mogę śledzić prace bez przyjazdu na Sycylię?', 'Tak: każdy etap dokumentujemy zdjęciami i raportem kierownika robót, a pomiędzy wysyłamy informacje przez WhatsApp.'],
        ['Czy gwarantujecie dochód z najmu?', 'Nie. Cefalù Apartments zarządza nieruchomością na podstawie odrębnej umowy, bez gwarantowanego zysku.'],
        ['W jakich językach mogę się porozumieć?', 'Zespół i partner mówią po włosku, angielsku, francusku, niderlandzku i hiszpańsku; kontakt po polsku nie jest gwarantowany.'],
      ],
    },
  },
};
