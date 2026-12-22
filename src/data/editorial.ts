export type BlogCategory = 'Trendy 2027' | 'Materiały' | 'Ogródek na parterze';

export interface BlogSection {
  id: string;
  number?: string;
  heading: string;
  lead?: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: {
    label: string;
    text: string;
  };
}

export interface BlogSource {
  label: string;
  url: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  shortTitle: string;
  category: BlogCategory;
  publishedLabel: string;
  readTime: string;
  excerpt: string;
  metaDescription: string;
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  intro: string[];
  sections: BlogSection[];
  warsawBlueprint: {
    heading: string;
    intro: string;
    items: {
      zone: string;
      solution: string;
      why: string;
    }[];
    caseStudyNote: string;
  };
  sources: BlogSource[];
  relatedGuideSlugs: string[];
}

export const BLOG_CATEGORIES: ('Wszystkie' | BlogCategory)[] = [
  'Wszystkie',
  'Trendy 2027',
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'trendy-ogrody-tarasy-2027',
    title:
      'Trendy w ogrodach i na tarasach 2027 — co naprawdę sprawdzi się w małym ogródku i przy domu?',
    shortTitle: 'Trendy w ogrodach i na tarasach 2027',
    category: 'Trendy 2027',
    publishedLabel: 'Grudzień 2026 · Sezon 2027',
    readTime: '7 min czytania',
    excerpt:
      'Sezon 2027 odchodzi od katalogowych trawników „pod linijkę” na rzecz odpornych nasadzeń, naturalnego cienia, retencji deszczówki, nastrojowego oświetlenia po zmroku i materiałów tarasowych bez corocznego olejowania.',
    metaDescription:
      'Najważniejsze trendy w ogrodach i na tarasach na 2027 rok: rośliny odporne na suszę, cień i pergole, gres 2 cm, retencja wody, dusk gardening i plan dla ogródka 20–50 m² w Warszawie.',
    heroImage: '/images/hero-v30.webp',
    heroAlt: 'Nowoczesny taras z nawierzchnią kamienną, ciepłym oświetleniem i bujną zielenią',
    heroCaption: 'Inspiracja i styl Formy (wizualizacja poglądowa)',
    intro: [
      'Coraz gorętsze lata, gwałtowne ulewy i mniej wolnego czasu w tygodniu zmieniają sposób, w jaki projektujemy tarasy i małe ogrody. Prognozy na 2027 rok — od brytyjskiego Royal Horticultural Society (RHS) po polskie pracownie architektury krajobrazu — są zaskakująco spójne: piękny ogród ma działać jak komfortowy pokój na świeżym powietrzu, a nie jak drugi etat z konewką i szlifierką.',
      'Zebraliśmy 8 kierunków na 2027 rok, które nie są chwilową modą z katalogu, tylko realnie poprawiają wygodę użytkowania — szczególnie w ogródkach przy mieszkaniach na parterze i na działkach wokół Warszawy.',
    ],
    sections: [
      {
        id: 'odpornosc-na-susze',
        number: '01',
        heading: 'Ogród odporny na suszę i upały staje się standardem',
        lead: 'Zamiast walczyć z pogodą, dobiera się rośliny i podłoża, które znoszą fale upałów i rzadsze podlewanie.',
        paragraphs: [
          'W prognozach RHS na 2027 rok jednym z głównych motywów są adaptacyjne nasadzenia oraz podejście „wait and watch” — zamiast pochopnego usuwania czy intensywnego nawożenia roślin po letnim stresie, stawia się na gatunki naturalnie odporne na okresowy niedobór wody oraz dobrze zdrenowane podłoża (w tym żwirowe i mineralne rabaty inspirowane tzw. rubble planting).',
          'W polskich warunkach świetnie wpisują się w to szałwie omszone, lawenda, rozchodniki okazałe, kostrzewy, rozplenice, miskanty oraz krzewy o dobrej odporności na słońce i mróz. Co ważne: ogród odporny na suszę wcale nie musi wyglądać jak kamienna pustynia — właściwa warstwa ściółki z kory lub grysu zatrzymuje wilgoć w strefie korzeni i ogranicza chwasty.',
        ],
        bullets: [
          'Łącz byliny odporne na suszę z trawami ozdobnymi, które trzymają formę aż do zimy.',
          'Zamiast gołej ziemi stosuj 5–7 cm warstwę ściółki mineralnej lub korowej.',
          'Dobieraj gatunki pod realne nasłonecznienie (południowa patelnia vs cień od sąsiedniego bloku).',
        ],
      },
      {
        id: 'cien-i-pergole',
        number: '02',
        heading: 'Cień jako nowy luksus: pergole, pnącza i ochrona klimatyczna tarasu',
        lead: 'Taras wystawiony na pełne południowe słońce bywa bezużyteczny od czerwca do sierpnia — w 2027 projektowanie zaczyna się od cienia.',
        paragraphs: [
          'Zarówno RHS, jak i prognozy Country Living na 2027 rok podkreślają rolę pnączy i lekkich konstrukcji cieniujących. Tam, gdzie na duże drzewo brakuje miejsca (albo nie pozwala na nie płyta garażowa pod ogródkiem), najszybszy efekt dają lekkie pergole, trejaże i żagle przeciwsłoneczne obsadzone pnączami — np. wiciokrzewem, powojnikiem, akebią czy glicynią.',
          'Pergola przestaje być tylko ozdobą: wyraźnie wyznacza strefę wypoczynkową, obniża odczuwalną temperaturę na tarasie i daje poczucie kameralności wobec sąsiednich okien.',
        ],
        tip: {
          label: 'Wskazówka dla parteru',
          text: 'W ogródku przy mieszkaniu w bloku przed zamówieniem pergoli sprawdź regulamin wspólnoty — konstrukcje wolnostojące na stopach często wymagają mniej formalności niż kotwienie w ocieploną elewację.',
        },
      },
      {
        id: 'retencja-i-nawierzchnie',
        number: '03',
        heading: 'Retencja deszczówki i nawierzchnie przepuszczalne zamiast „betonowej wanny”',
        lead: 'Woda po ulewie ma spokojnie wsiąkać w grunt, a nie stać pod drzwiami tarasowymi.',
        paragraphs: [
          'Jednym z najmocniejszych kierunków na 2027 rok w Polsce jest włączanie gospodarki wodnej bezpośrednio w układ ogrodu. Zamiast szczelnej wylewki betonowej coraz częściej wybiera się płyty gresowe 2 cm układane na podbudowie z kruszywa lub na wspornikach regulowanych z otwartą fugą.',
          'Taka nawierzchnia pozwala wodzie odpływać w dół lub kontrolowanym spadkiem 1,5–2% od elewacji w stronę rabat chłonnych i opasek żwirowych. Przy domach jednorodzinnych dochodzą estetyczne zbiorniki na deszczówkę wkomponowane w zabudowę przy rynnie.',
        ],
      },
      {
        id: 'dusk-gardening-led',
        number: '04',
        heading: '„Dusk gardening” — ogród zaprojektowany do życia po zmroku',
        lead: 'Wiele osób wraca z pracy po 18:00, więc taras i zieleń muszą wyglądać dobrze właśnie wieczorem.',
        paragraphs: [
          'Trend określany w zagranicznych raportach na 2027 rok jako „dusk gardening” łączy delikatne, ciepłe oświetlenie z roślinami o jasnych kwiatach i przyjemnym zapachu wieczornym. Zamiast jednego mocnego halogenu na elewacji stosuje się światło warstwowe: niskie oprawy ścieżkowe 2700–3000K, dyskretne podświetlenie krawędzi tarasu oraz punktowe reflektorki skierowane w korony krzewów i traw.',
          'Dodatkowa korzyść w małym ogródku to wrażenie większej głębi — delikatnie podświetlona tylna rabata optycznie odsuwa ogrodzenie i sprawia, że ogród nie „znika” za czarną szybą po zachodzie słońca.',
        ],
      },
      {
        id: 'materialy-bez-olejowania',
        number: '05',
        heading: 'Naturalne faktury, ziemiste barwy i materiały niskiej konserwacji',
        lead: 'Ciepłe beże, kamień, piaskowiec i matowe struktury wypierają chłodny antracyt i śliskie płytki.',
        paragraphs: [
          'Na polskich tarasach na przełomie 2026 i 2027 roku wyraźnie dominują trzy rozwiązania: płyty gresowe 2 cm (klasa antypoślizgowości R10/R11, mrozoodporne, bez impregnacji), kompozyt WPC nowej generacji (koekstrudowany, z powłoką odporną na plamy i blaknięcie) oraz drewno modyfikowane termicznie (thermodrewno), które daje naturalny dotyk pod bosą stopą i jest znacznie stabilniejsze niż zwykła sosna.',
          'W kolorystyce wygrywają spokojne, ciepłe odcienie kamienia, lnu, piaskowca i naturalnego drewna — lepiej znoszą kurz miejski i nie nagrzewają się tak mocno jak ciemny grafit.',
        ],
      },
      {
        id: 'prywatnosc-i-pion',
        number: '06',
        heading: '„Immersive garden” i sprytna prywatność na małym metrażu',
        lead: 'Małe ogrody wykorzystują pion: wielowarstwowe nasadzenia i lekkie osłony dają efekt prywatnej enklawy.',
        paragraphs: [
          'Na osiedlach wielorodzinnych największym wyzwaniem nie jest brak metrów, lecz brak prywatności. Trend „immersive garden” polega na otoczeniu strefy wypoczynkowej zielenią na kilku wysokościach: niskie byliny przy krawędzi tarasu, średnie krzewy i trawy za oparciem sofy oraz wyższe elementy pionowe — trejaże, lekkie przęsła żaluzjowe lub smukłe zimozielone krzewy w donicach.',
          'Dzięki temu nawet 25–35 m² ogródka nie przypomina już „wybiegu przy siatce”, tylko spokojny, osłonięty pokój ogrodowy.',
        ],
      },
      {
        id: 'mniej-trawnika-struktura',
        number: '07',
        heading: 'Selektywny trawnik i całoroczna struktura ogrodu',
        lead: 'Trawnik zostaje tam, gdzie naprawdę służy (np. dla dziecka lub psa), a resztę przejmują rabaty o mocnej formie.',
        paragraphs: [
          'W 2027 roku odchodzi się od traktowania trawnika jako jedynego „wypełniacza” działki. Mały pasek trawy w cieniu bloku często zamienia się w mech i wymaga cotygodniowego koszenia, podczas gdy przemyślana rabata z zimozielonych krzewów (np. cis, laurowiśnia w osłoniętych miejscach, trzmielina), traw ozdobnych i obrzeży z kostki lub stali wygląda porządnie przez 12 miesięcy w roku.',
          'Zimowa struktura ogrodu — z widocznymi liniami tarasu, obrzeży, donic i zaschniętych kwiatostanów traw — staje się tak samo ważna jak letnie kwitnienie.',
        ],
      },
      {
        id: 'precyzyjne-podlewanie',
        number: '08',
        heading: 'Inteligentne, oszczędne podlewanie zamiast lania „z kalendarza”',
        lead: 'Prosta linia kroplująca z programatorem potrafi zaoszczędzić kilkadziesiąt minut tygodniowo i utrzymać rośliny w świetnej formie podczas urlopu.',
        paragraphs: [
          'RHS wskazuje gwałtowny wzrost zainteresowania rozwiązaniami ograniczającymi zużycie wody — od podlewania kropelkowego donic po węże pocące i sterowniki reagujące na wilgotność. W małym ogródku nie potrzeba skomplikowanej automatyki za kilkanaście tysięcy złotych: często wystarcza prosty układ z linią kroplującą na rabatach, podpięty do kranu ogrodowego z prostym sterownikiem bateryjnym i czujnikiem deszczu.',
        ],
      },
    ],
    warsawBlueprint: {
      heading: 'Jak przenieść trendy 2027 do ogródka 20–50 m² w Warszawie?',
      intro:
        'Nie musisz wdrażać wszystkiego naraz. W typowym ogródku przy mieszkaniu na parterze (Bemowo, Ursus, Białołęka, Marki, Ząbki czy Wołomin) największą różnicę dają cztery konkretne decyzje:',
      items: [
        {
          zone: 'Nawierzchnia (12–20 m²)',
          solution: 'Płyty gresowe 2 cm w ciepłym odcieniu kamienia na kruszywie lub wspornikach regulowanych, albo deska WPC 2. generacji.',
          why: 'Zero corocznego olejowania, otwarta fuga przepuszczająca wodę i czyste wyjście prosto z salonu.',
        },
        {
          zone: 'Prywatność i cień',
          solution: 'Pas nasadzeń mieszanych przy ogrodzeniu (trawy + krzewy zimozielone) oraz lekka osłona pionowa lub żagiel/pergola dopasowana do zasad wspólnoty.',
          why: 'Osłona od wzroku sąsiadów i komfort w słoneczne popołudnia bez przytłaczania małego metrażu.',
        },
        {
          zone: 'Zieleń niskiej pielęgnacji',
          solution: 'Ograniczony trawnik (lub zastąpienie go rabatami z ściółką mineralną/korową) + prosta linia kroplująca.',
          why: 'Ogród wygląda schludnie również jesienią i zimą, a w tygodniu nie wymaga ciągłego koszenia i stania z wężem.',
        },
        {
          zone: 'Klimat wieczorny',
          solution: '2–3 punkty ciepłego oświetlenia LED (2700–3000K) przy krawędzi tarasu i w zieleni.',
          why: 'Wydłuża sezon korzystania z ogródka od kwietnia do późnej jesieni i optycznie powiększa przestrzeń.',
        },
      ],
      caseStudyNote:
        'Chcesz zobaczyć, jak płyty gresowe 2 cm, precyzyjna podbudowa i nowoczesna zieleń pracują razem w realnym projekcie? Zobacz realizację partnera wykonawczego Formy w Łomiankach (ok. 140 m² ogrodu, 90 m² tarasu z gresu, budżet ok. 40 tys. zł).',
    },
    sources: [
      {
        label: 'RHS — Gardening predictions for 2027 (Royal Horticultural Society, grudzień 2026)',
        url: 'https://www.rhs.org.uk/garden-inspiration/seasonal/2027-gardening-predictions',
      },
      {
        label: 'Country Living UK — 5 garden trends set to be huge in 2027 (grudzień 2026)',
        url: 'https://www.countryliving.com/uk/homes-interiors/gardens/a74693917/garden-trends-2027-shady-spaces-dusk-gardening/',
      },
      {
        label: 'Bloomcabin — Trendy ogrodnicze 2027: 12 kierunków dla polskich ogrodów',
        url: 'https://www.bloomcabin.com/pl/blog/trendy-ogrodnicze-2027-12-kierunkow-dla-polskich-ogrodow.html',
      },
      {
        label: 'Homes & Gardens — The Small Garden Design Trend (Immersive Garden)',
        url: 'https://www.homesandgardens.com/gardens/immersive-garden-trend',
      },
      {
        label: 'GresyXXL & Decodomi — Przegląd nawierzchni tarasowych 2026/2027 (gres 2 cm, WPC, drewno)',
        url: 'https://decodomi.pl/wybor-materialow-do-budowy-tarasu-drewno-kompozyt-czy-plytki',
      },
    ],
    relatedGuideSlugs: [
      'deska-kompozytowa-wpc-czy-gres-2-cm-czy-drewno-thermo',
      'ogrodek-20-40-m2-w-bloku-jak-zaplanowac',
      'ile-kosztuje-taras-i-ogrodek-2027-budzet-i-rozliczenie',
    ],
  },
];

export type KnowledgeCategory =
  | 'Materiały i nawierzchnie'
  | 'Ogródek na parterze'
  | 'Koszty i proces'
  | 'Prawo i wspólnota';

export const KNOWLEDGE_CATEGORIES: ('Wszystkie' | KnowledgeCategory)[] = [
  'Wszystkie',
  'Materiały i nawierzchnie',
  'Ogródek na parterze',
  'Koszty i proces',
  'Prawo i wspólnota',
];

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    tone: 'tip' | 'warning' | 'info';
    title: string;
    text: string;
  };
}

export interface KnowledgeGuide {
  slug: string;
  title: string;
  shortTitle: string;
  category: KnowledgeCategory;
  readTime: string;
  summary: string;
  metaDescription: string;
  keyTakeaways: string[];
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  disclaimer?: string;
  comparisonTable?: ComparisonTable;
  sections: GuideSection[];
  checklist?: {
    title: string;
    items: string[];
  };
  relatedSlugs: string[];
}

export const KNOWLEDGE_GUIDES: KnowledgeGuide[] = [
  {
    slug: 'deska-kompozytowa-wpc-czy-gres-2-cm-czy-drewno-thermo',
    title: 'Deska kompozytowa WPC, gres 2 cm czy drewno thermo — uczciwe porównanie na taras',
    shortTitle: 'WPC, gres 2 cm czy drewno thermo?',
    category: 'Materiały i nawierzchnie',
    readTime: '6 min czytania',
    summary:
      'Konkretne zestawienie trzech najpopularniejszych materiałów tarasowych: trwałość, konserwacja, nagrzewanie, antypoślizgowość, półka cenowa i dopasowanie do mieszkania na parterze oraz domu.',
    metaDescription:
      'Porównanie materiałów na taras: deska kompozytowa WPC, płyty gresowe 2 cm i drewno thermo. Trwałość, pielęgnacja, nagrzewanie, koszty i wskazówki dla parteru i domu.',
    keyTakeaways: [
      'Gres 2 cm (R10/R11) wygrywa bezobsługowością i odpornością na plamy z grilla oraz mróz.',
      'Kompozyt WPC 2. generacji (koekstrudowany) daje ciepły wygląd deski bez corocznego olejowania.',
      'Drewno thermo jest najbardziej naturalne pod bosą stopą, ale wymaga akceptacji patyny lub regularnej pielęgnacji.',
    ],
    image: {
      src: '/images/nawierzchnie.webp',
      alt: 'Zestawienie nowoczesnej nawierzchni tarasowej z płyt i zieleni',
      caption: 'Inspiracja i styl Formy (poglądowe)',
    },
    comparisonTable: {
      caption: 'Porównanie materiałów tarasowych w praktyce',
      headers: ['Kryterium', 'Gres tarasowy 2 cm', 'Kompozyt WPC (2. gen.)', 'Drewno thermo (np. jesion / sosna)'],
      rows: [
        [
          'Trwałość',
          'Bardzo wysoka (20–30+ lat), pełna mrozoodporność',
          'Wysoka (15–25 lat) przy dobrej podkonstrukcji i wentylacji',
          'Dobra (15–25 lat), stabilniejsze wymiarowo niż zwykłe drewno',
        ],
        [
          'Konserwacja',
          'Minimalna — mycie wodą lub myjką, zero olejowania',
          'Niska — mycie wodą z delikatnym środkiem, bez olejowania',
          'Średnia — bez oleju naturalnie szarzeje (patyna); do zachowania koloru olej 1–2× w roku',
        ],
        [
          'Nagrzewanie i poślizg',
          'Jasne płyty umiarkowanie ciepłe; wybieraj klasę antypoślizgowości R10 lub R11',
          'Ciemne deski mocno się nagrzewają w pełnym słońcu; ryflowanie lub szczotkowanie poprawia przyczepność',
          'Najprzyjemniejsze pod bosą stopą, wolniej się nagrzewa; mokre wymaga czyszczenia z nalotu',
        ],
        [
          'Odporność na plamy (grill, wino)',
          'Bardzo wysoka — nie chłonie tłuszczu ani barwników',
          'Wysoka w deskach koekstrudowanych (z osłoną polimerową), niższa w tanim WPC 1. gen.',
          'Niższa — tłuszcz i liście potrafią zostawiać ślady bez impregnacji',
        ],
        [
          'Półka cenowa (materiał + montaż)',
          'Średnia do wyższej (zależna od formatu i podbudowy)',
          'Średnia do wyższej (tańsze deski 1. gen. bywają pozorne oszczędnością)',
          'Wyższa (szczególnie termojesion na solidnych legarach)',
        ],
        [
          'Gdzie sprawdza się najlepiej?',
          'Ogródki na parterze i duże tarasy przy domach — maksymalny spokój w utrzymaniu',
          'Ogródki w bloku i tarasy rodzinne, gdzie zależy na efekcie deski bez olejowania',
          'Tarasy zadaszone i ogrody w stylu naturalnym dla osób ceniących prawdziwe drewno',
        ],
      ],
    },
    sections: [
      {
        heading: 'Kiedy wybrać płyty gresowe 2 cm?',
        paragraphs: [
          'Gres porcelanowy o grubości 2 cm to obecnie najczęstszy wybór w nowych ogródkach na parterze i przy domach jednorodzinnych. Można go układać zarówno na podbudowie z zagęszczonego kruszywa (bez kleju i bez pękających fug), jak i na wspornikach regulowanych, co świetnie sprawdza się nad istniejącą płytą betonową lub przy wysokim progu okiennym.',
          'Kluczowe parametry przy zakupie to klasa antypoślizgowości R10 lub R11, rektyfikowane krawędzie oraz jasny, naturalny odcień kamienia lub ciepłego beżu — na takim tarasie mniej widać kurz, pyłki i wyschnięte krople deszczu.',
        ],
        callout: {
          tone: 'tip',
          title: 'Zobacz w praktyce',
          text: 'W realizacji partnera wykonawczego Formy w Łomiankach (90 m² tarasu w ogrodzie ok. 140 m²) właśnie płyty gresowe 2 cm na stabilnej podbudowie pozwoliły połączyć nowoczesny wygląd z bezobsługowym użytkowaniem.',
        },
      },
      {
        heading: 'Kompozyt WPC — na co uważać, żeby nie przepłacić ani nie żałować?',
        paragraphs: [
          'Różnica między najtańszą deską kompozytową 1. generacji a deską koekstrudowaną 2. generacji jest ogromna. Starsze, nisko budżetowe kompozyty potrafią wyraźnie jaśnieć w pierwszym sezonie, łapać trudne do usunięcia plamy po tłuszczu i wyginać się przy złym rozstawie legarów.',
          'Jeśli zależy Ci na ciepłym rysunku deski i braku olejowania, wybieraj kompozyt 2. generacji z polimerową powłoką ochronną w jaśniejszym, naturalnym odcieniu (np. dąb, jasny orzech, piaskowy) i pilnuj prawidłowej wentylacji pod tarasem.',
        ],
      },
      {
        heading: 'Drewno thermo — dla kogo jest najlepszym wyborem?',
        paragraphs: [
          'Termiczna modyfikacja (wygrzewanie drewna w wysokiej temperaturze bez chemii) zmniejsza chłonność wody i poprawia odporność biologiczną sosny czy jesionu. Pod bosą stopą nic nie dorównuje prawdziwemu drewnu — w upalny dzień nie parzy tak jak ciemny kompozyt, a z czasem pięknie wtapia się w zieleń.',
          'Warto jednak podjąć świadomą decyzję: albo raz w sezonie poświęcasz weekend na umycie i olejowanie tarasu, albo akceptujesz jego naturalne, równomierne szarzenie.',
        ],
      },
      {
        heading: 'Mieszkanie na parterze vs dom jednorodzinny — krótka rekomendacja',
        paragraphs: [
          'W ogródku na parterze (20–40 m²), gdzie często jest wyższa wilgotność, cień od budynku i ograniczony dostęp do sprzętu, najbezpieczniej sprawdza się gres 2 cm na kruszywie lub wspornikach albo dobry kompozyt 2. generacji.',
          'Przy domu z dużym ogrodem i częściowym zadaszeniem (pergola, podcień) wszystkie trzy materiały działają świetnie — wybór sprowadza się wtedy do estetyki elewacji, budżetu i tego, ile czasu chcesz poświęcać na pielęgnację.',
        ],
      },
    ],
    relatedSlugs: [
      'podbudowa-pod-taras-w-ogrodku-na-parterze',
      'ile-kosztuje-taras-i-ogrodek-2027-budzet-i-rozliczenie',
    ],
  },
  {
    slug: 'podbudowa-pod-taras-w-ogrodku-na-parterze',
    title: 'Podbudowa pod taras w ogródku na parterze — jak uniknąć kosztownych błędów',
    shortTitle: 'Podbudowa pod taras na parterze',
    category: 'Materiały i nawierzchnie',
    readTime: '6 min czytania',
    summary:
      'Wsporniki regulowane czy podbudowa z kruszywa? Spadek wody od elewacji, wysokość progu balkonowego, drenaż i błędy, które najczęściej kończą się poprawkami po pierwszej zimie.',
    metaDescription:
      'Jak zrobić poprawną podbudowę pod taras w ogródku na parterze: wsporniki regulowane vs kruszywo, spadek 1,5–2%, wysokość progu i drenaż bez błędów.',
    keyTakeaways: [
      'To, czego nie widać pod płytą lub deską, decyduje o trwałości tarasu na lata.',
      'Spadek 1,5–2% zawsze prowadzimy od elewacji budynku w stronę ogrodu lub drenażu.',
      'Nad garażem podziemnym lub istniejącą płytą betonową wygrywają wsporniki regulowane.',
    ],
    image: {
      src: '/realizacja/img/01-budowa-podsypka.webp',
      alt: 'Etap przygotowania podbudowy i podsypki pod taras z płyt gresowych',
      caption: 'Realizacja partnera wykonawczego Formy — Łomianki (etap podbudowy)',
    },
    sections: [
      {
        heading: 'Dwie sprawdzone metody: podbudowa z kruszywa vs wsporniki regulowane',
        paragraphs: [
          'W ogródkach na parterze niemal zawsze odchodzi się od tradycyjnego wylewania betonu i klejenia płytek — w polskim klimacie woda zamarzająca pod klejem szybko powoduje odspajanie fug i pękanie okładziny. Zamiast tego stosuje się dwa bezklejowe, mrozoodporne systemy:',
        ],
        bullets: [
          'Podbudowa z zagęszczonego kruszywa + podsypka (dla gruntu rodzimego): korytowanie, geowłóknina separacyjna, warstwa nośna z kruszywa łamanego zagęszczona mechanicznie, obrzeża trzymające krawędź oraz warstwa wyrównująca pod płyty gresowe 2 cm lub bloczki pod legary.',
          'Taras wentylowany na wspornikach regulowanych (na gotowej płycie betonowej / hydroizolacji): płyty 2 cm lub legary opierają się na regulowanych podstawkach z dystansami fugowymi. Woda swobodnie spływa pod spodem po istniejącej hydroizolacji.',
        ],
      },
      {
        heading: 'Spadek wody i wysokość progu — dwa krytyczne wymiary',
        paragraphs: [
          'Przed pierwszą łopatą mierzymy poziom progu drzwi tarasowych i sprawdzamy izolację cokołu budynku. Nawierzchnia tarasu nie powinna zasłaniać wywiniętej izolacji przeciwwilgociowej elewacji ani tworzyć „niecki” kierującej deszczówkę w stronę okien.',
          'Prawidłowy spadek powierzchni (lub podłoża pod wspornikami) to 1,5–2% (czyli ok. 1,5–2 cm na każdy metr długości tarasu) w kierunku od budynku do części zielonej. Pozwala to wodzie szybko odpływać, a jednocześnie jest praktycznie niewyczuwalne pod stolikiem i krzesłami.',
        ],
        callout: {
          tone: 'warning',
          title: 'Uwaga na płytę garażową pod ogródkiem',
          text: 'W wielu nowych warszawskich blokach pod warstwą 30–60 cm ziemi w ogródku znajduje się strop garażu podziemnego z membraną hydroizolacyjną. Zbyt głębokie korytowanie lub wbijanie ostrych kotew może ją uszkodzić — dlatego zawsze weryfikujemy głębokość podłoża przed pracami.',
        },
      },
      {
        heading: '5 najczęstszych błędów, które generują drogie poprawki',
        paragraphs: [
          'Większość reklamacji po pierwszej zimie nie wynika z wady samej płyty czy deski, lecz z oszczędności na warstwach ukrytych:',
        ],
        bullets: [
          'Układanie płyt bezpośrednio na niewyrównanym piasku bez warstwy nośnej i geowłókniny — płyty zapadają się i klawiszują po jednym sezonie.',
          'Brak obrzeży oporowych na krawędzi tarasu na kruszywie — skrajne płyty rozjeżdżają się na boki.',
          'Brak spadku lub spadek skierowany do ściany budynku — kałuże, zacieki na tynku i zamarzanie wody przy progu.',
          'Zbyt rzadki rozstaw legarów pod deską WPC lub brak swobodnego odpływu i wentylacji pod spodem.',
          'Zasypywanie kratki wentylacyjnej lub cokołu elewacji ziemią i korą podczas zakładania rabat.',
        ],
      },
    ],
    checklist: {
      title: 'Szybka checklista przed startem budowy tarasu',
      items: [
        'Zmierz prześwit pod otwieranym skrzydłem drzwi tarasowych (pamiętaj o rolecie zewnętrznej, jeśli jest).',
        'Sprawdź w dokumentacji lokalu, czy pod ogródkiem jest grunt rodzimy czy strop garażu.',
        'Ustal kierunek odpływu wody deszczowej tak, aby nie zalewać sąsiedniego ogródka.',
        'Zaplanuj peszle pod oświetlenie LED i ewentualny przewód do nawadniania zanim zamkniesz podbudowę.',
      ],
    },
    relatedSlugs: [
      'deska-kompozytowa-wpc-czy-gres-2-cm-czy-drewno-thermo',
      'wspolnota-mieszkaniowa-a-taras-i-pergola-na-parterze',
    ],
  },
  {
    slug: 'ogrodek-20-40-m2-w-bloku-jak-zaplanowac',
    title: 'Ogródek 20–40 m² w bloku — jak zaplanować funkcjonalną i prywatną przestrzeń',
    shortTitle: 'Jak zaplanować ogródek 20–40 m² w bloku',
    category: 'Ogródek na parterze',
    readTime: '6 min czytania',
    summary:
      'Jak podzielić mały ogródek na strefy, uzyskać prywatność bez ciężkich murów, dobrać rośliny do cienia i półcienia oraz zmieścić miejsce na grilla i przechowywanie.',
    metaDescription:
      'Praktyczny poradnik planowania ogródka 20–40 m² na parterze: proporcje tarasu i zieleni, prywatność, rośliny do cienia, miejsce na grilla i schowek.',
    keyTakeaways: [
      'W ogródku 20–40 m² taras powinien zajmować zwykle 35–50% powierzchni — za mały będzie ciasny przy stole.',
      'Prywatność buduje się warstwowo (donice, trawy, krzewy, lekkie przęsła), a nie jedną ścianą z tui.',
      'W cieniu od budynku lepiej sprawdzają się rabaty bylinowo-krzewiaste niż trawnik, który szybko zarasta mchem.',
    ],
    image: {
      src: '/images/nordic-bemowo-day.webp',
      alt: 'Koncepcja małego ogródka na parterze ze strefą tarasu, zielenią i osłoną prywatności',
      caption: 'Inspiracja i styl Formy (wizualizacja poglądowa)',
    },
    sections: [
      {
        heading: 'Zasada proporcji: najpierw funkcjonalny taras, potem zieleń',
        paragraphs: [
          'Najczęstszy błąd w ogródkach 20–40 m² to zostawienie symbolicznego tarasu 2 × 2 m, na którym nie mieszczą się nawet dwa fotele i stolik kawowy, oraz przeznaczenie reszty na pasek trawy. Tymczasem komfortowy stół dla 4 osób lub niewielka sofa narożna potrzebują minimum 10–14 m² równej nawierzchni (ok. 3 × 3,5–4 m).',
          'Dobrze zbalansowany mały ogródek ma czytelny podział: utwardzona strefa wypoczynku przy wyjściu z salonu, pas zieleni okalający ogródek w kształcie litery L lub U oraz — jeśli zostaje miejsce i jest słońce — niewielki, równy fragment trawnika lub żwirowy zakątek.',
        ],
      },
      {
        heading: 'Prywatność bez efektu „pudełka”',
        paragraphs: [
          'Wysokie, ciemne maty na całym ogrodzeniu potrafią przytłoczyć 25-metrowy ogródek i zabrać cenne światło w salonie. Lepszy efekt daje połączenie lekkiej osłony na kluczowym odcinku (np. tam, gdzie przechodzi chodnik osiedlowy) z nasadzeniami o zróżnicowanej wysokości.',
        ],
        bullets: [
          'Lekkie panele żaluzjowe lub ażurowe trejaże z pnączami (np. powojnik, wiciokrzew, bluszcz w cieniu) przepuszczają powietrze i dają lekkość.',
          'Trawy ozdobne (miskanty, trzcinnik Karl Foerster) w połączeniu z zimozielonymi krzewami (cis, ostrokrzew, laurowiśnia w osłoniętych stanowiskach) miękko rozmywają granicę ogrodzenia.',
          'Wyższe donice przy narożniku tarasu tworzą przytulną „kieszeń” na sofę i odgradzają strefę kawową bez stałej zabudowy.',
        ],
      },
      {
        heading: 'Rośliny do cienia i półcienia (częsty scenariusz na parterze)',
        paragraphs: [
          'Wiele ogródków w blokach ma słońce tylko przez 2–4 godziny dziennie. Zamiast sadzić lawendę czy róże, które w cieniu będą chorować i słabo kwitnąć, postaw na gatunki naturalnie lubiące półcień — wyglądają świeżo, bujnie i są łatwe w utrzymaniu:',
        ],
        bullets: [
          'Struktura całoroczna: cisy (np. odmiany kolumnowe i kuliste), runianka japońska, barwinek, paprocie zimozielone, trzmielina Fortune’a.',
          'Sezonowe akcenty: hortensje bukietowe i ogrodowe, funkie (hosty), żurawki, brunnery, parzydło leśne oraz delikatna trawa hakonechloa.',
        ],
      },
      {
        heading: 'Grill, przechowywanie i codzienna wygoda',
        paragraphs: [
          'W małym ogródku każdy mebel powinien pełnić więcej niż jedną funkcję. Skrzynia tarasowa z siedziskiem schowa poduchy, konewkę i drobne narzędzia bez zajmowania osobnej ściany. Na grilla (w blokach zwykle elektrycznego lub małego gazowego — zgodnie z regulaminem wspólnoty) wydziel stabilny narożnik tarasu z dala od niskich gałęzi i tkanin.',
        ],
        callout: {
          tone: 'tip',
          title: 'Mały detal, wielka różnica',
          text: 'Wyraźne obrzeże między tarasem, rabatą a ewentualnym trawnikiem sprawia, że kora nie wysypuje się na płyty, a ogródek przez cały sezon wygląda jak z projektu architekta.',
        },
      },
    ],
    relatedSlugs: [
      'wspolnota-mieszkaniowa-a-taras-i-pergola-na-parterze',
      'ile-kosztuje-taras-i-ogrodek-2027-budzet-i-rozliczenie',
    ],
  },
  {
    slug: 'wspolnota-mieszkaniowa-a-taras-i-pergola-na-parterze',
    title: 'Wspólnota mieszkaniowa a taras i pergola na parterze — praktyczna checklista',
    shortTitle: 'Wspólnota mieszkaniowa a taras i pergola',
    category: 'Prawo i wspólnota',
    readTime: '5 min czytania',
    summary:
      'Co zazwyczaj wymaga zgody wspólnoty, spółdzielni lub dewelopera przy urządzaniu ogródka na parterze: elewacja, kotwienie pergoli, odprowadzenie wody i części wspólne.',
    metaDescription:
      'Praktyczna checklista przed budową tarasu i pergoli w ogródku na parterze: zgoda wspólnoty mieszkaniowej, elewacja, części wspólne, rękojmia dewelopera.',
    keyTakeaways: [
      'Ogródek przy mieszkaniu jest najczęściej częścią wspólną przekazaną do wyłącznego korzystania (quoad usum).',
      'Każda ingerencja w elewację (wiercenie pod pergolę, markizę, lampy) zwykle wymaga pisemnej zgody wspólnoty.',
      'Taras na kruszywie lub wspornikach bez trwałego związania z gruntem i bez ingerencji w izolację najłatwiej uzgodnić.',
    ],
    image: {
      src: '/images/nordic-bemowo-lounge.webp',
      alt: 'Kameralna strefa wypoczynkowa w ogródku na parterze z lekką osłoną',
      caption: 'Inspiracja i styl Formy (wizualizacja poglądowa)',
    },
    disclaimer:
      'Ważna informacja: poniższy materiał ma charakter wyłącznie poglądowy i praktyczny — nie stanowi porady prawnej. Zasady na poszczególnych osiedlach potrafią się istotnie różnić. Przed rozpoczęciem prac zawsze sprawdź swój akt notarialny, regulamin wspólnoty lub spółdzielni oraz warunki gwarancji/rękojmi dewelopera.',
    sections: [
      {
        heading: 'Dlaczego status prawny ogródka ma znaczenie?',
        paragraphs: [
          'W większości nowych inwestycji wielorodzinnych ogródek przydomowy formalnie pozostaje nieruchomością wspólną, a właściciel mieszkania ma prawo do wyłącznego korzystania z niego (tzw. podział quoad usum). Oznacza to pełną swobodę w ustawianiu mebli ogrodowych czy sadzeniu typowych roślin ozdobnych, ale już elementy wpływające na wygląd budynku, izolację lub konstrukcję podlegają regulaminowi wspólnoty.',
        ],
      },
      {
        heading: 'Co najczęściej wymaga zgłoszenia lub zgody zarządu / zarządcy?',
        paragraphs: [
          'Z naszego doświadczenia przy ogródkach w Warszawie i okolicach najwięcej nieporozumień dotyczy pięciu obszarów:',
        ],
        bullets: [
          'Elewacja i ocieplenie: kotwienie pergoli, markizy, zadaszenia lub dodatkowych kinkietów w ścianę zewnętrzną budynku — to niemal zawsze część wspólna i ingerencja może wpływać na gwarancję deweloperską na ocieplenie.',
          'Zmiana nawierzchni i poziomu gruntu przy cokole: zasypanie obróbki blacharskiej, zmiana spadku wody lub naruszenie hydroizolacji stropu garażu podziemnego.',
          'Wysokie zadaszenia i zabudowy: pergole stałe, domki narzędziowe powyżej wysokości ogrodzenia czy szklarnie bywają ograniczane zapisami o spójnej estetyce elewacji.',
          'Ogrodzenie i osłony: wspólnoty często określają dopuszczalny kolor i rodzaj osłon na płocie panelowym (np. spójny kolor siatki lub zakaz pełnych blach/banerów).',
          'Drzewa o silnym systemie korzeniowym: szczególnie tam, gdzie pod ogródkiem biegną instalacje lub znajduje się strop garażu.',
        ],
      },
      {
        heading: 'Rozwiązania „bezpieczne” na osiedlach z restrykcyjnym regulaminem',
        paragraphs: [
          'Jeśli wspólnota nie zgadza się na wiercenie w elewacji lub wylewki betonowe, wciąż możesz mieć bardzo komfortowy taras i cień:',
        ],
        bullets: [
          'Płyty gresowe 2 cm na wspornikach regulowanych lub zagęszczonym kruszywie — bez betonu i z możliwością demontażu.',
          'Lekka pergola wolnostojąca na własnych stopach lub duży parasol na stabilnej podstawie zamiast markizy mocowanej do ściany.',
          'Prywatność zbudowana z zieleni i wyższych donic ustawionych wewnątrz ogródka, bez obciążania ogrodzenia panelowego.',
          'Niskonapięciowe oświetlenie ogrodowe 12V/24V wpięte w istniejące gniazdko tarasowe zamiast kucia elewacji.',
        ],
      },
    ],
    checklist: {
      title: 'Checklista przed zamówieniem prac w ogródku w bloku',
      items: [
        'Przeczytaj zapisy o ogródku w akcie notarialnym i regulaminie porządku domowego wspólnoty.',
        'Zapytaj administrację, czy pod ogródkiem znajduje się strop garażu i jaka jest grubość warstwy ziemi.',
        'Jeśli planujesz pergolę lub zadaszenie — wyślij do zarządcy krótki szkic z wymiarami i kolorystyką i uzyskaj potwierdzenie mailowe.',
        'Sprawdź godziny prac głośnych na osiedlu oraz zasady wnoszenia materiałów (winda, klatka, furtka zewnętrzna).',
      ],
    },
    relatedSlugs: [
      'podbudowa-pod-taras-w-ogrodku-na-parterze',
      'ogrodek-20-40-m2-w-bloku-jak-zaplanowac',
    ],
  },
  {
    slug: 'ile-kosztuje-taras-i-ogrodek-2027-budzet-i-rozliczenie',
    title: 'Ile kosztuje taras i ogródek w 2027 roku — co wpływa na budżet i jak wygląda rozliczenie',
    shortTitle: 'Ile kosztuje taras i ogródek w 2027?',
    category: 'Koszty i proces',
    readTime: '6 min czytania',
    summary:
      'Przejrzyste omówienie czynników cenotwórczych (metraż, przygotowanie terenu, materiał, zieleń, dodatki) oraz jak działają jawne pakiety Formy i rozliczenie 50/50.',
    metaDescription:
      'Ile kosztuje budowa tarasu i urządzenie ogródka w 2027 roku? Czynniki wpływające na cenę, pakiety Start (6 900–7 500 zł), Komfort (~10 tys. zł) i Premium (~15 tys. zł) oraz rozliczenie 50/50.',
    keyTakeaways: [
      'Na cenę najbardziej wpływają: metraż tarasu, rodzaj podbudowy, wybrany materiał, zakres zieleni oraz dostęp na ogródek.',
      'W Formie pracujemy na jasnych pakietach (Start 6 900–7 500 zł, Komfort ok. 10 000 zł, Premium ok. 15 000 zł brutto) i wycenie w 48 h po bezpłatnej wizji.',
      'Rozliczenie 50/50 chroni obie strony: połowa przed startem prac, druga połowa dopiero po wspólnym odbiorze.',
    ],
    image: {
      src: '/images/serock-terrace.webp',
      alt: 'Zrealizowany taras z nawierzchnią i wykończonym ogrodem w Serocku',
      caption: 'Realizacja partnera wykonawczego Formy — Serock (300 m²)',
    },
    sections: [
      {
        heading: '5 głównych rzeczy, które kształtują koszt realizacji',
        paragraphs: [
          'Dwa ogródki o tym samym metrażu 30 m² potrafią różnić się budżetem nawet o kilkadziesiąt procent. Zamiast zgadywać „cenę za metr z internetu”, warto spojrzeć na pięć konkretnych składników wyceny:',
        ],
        bullets: [
          'Metraż i kształt tarasu: większa liczba docinek (skosy, wykusze, schodki) wydłuża czas montażu i zwiększa zużycie materiału.',
          'Przygotowanie terenu i podbudowa: czy zastajemy równą płytę pod wsporniki, czy trzeba wykorytować glinę, wywieźć urobek i przywieźć kilka ton kruszywa.',
          'Logistyka i dostęp: bezpośredni wjazd od ulicy vs ręczne wnoszenie materiałów przez mieszkanie lub wąską furtkę osiedlową.',
          'Materiał nawierzchni: płyty betonowe, gres 2 cm, kompozyt WPC 2. generacji lub drewno thermo różnią się kosztem samego materiału i podkonstrukcji.',
          'Zieleń i dodatki: wymiana ziemi na urodzajną, liczba i wielkość nasadzeń (większe okazy dają szybszy efekt prywatności), obrzeża, oświetlenie LED, linia kroplująca czy osłony.',
        ],
      },
      {
        heading: 'Jak działają jawne pakiety Formy na sezon 2027?',
        paragraphs: [
          'Żebyś jeszcze przed telefonem wiedział/a, w jakich widełkach się poruszamy w Warszawie i powiecie wołomińskim, podzieliliśmy typowe realizacje na trzy przejrzyste pakiety brutto:',
        ],
        bullets: [
          'Pakiet Start (6 900–7 500 zł brutto) — dla ogródków ok. 20–35 m² (zwykle 2–4 dni prac): uporządkowanie terenu, funkcjonalny taras, podstawowe obrzeża i przemyślana zieleń na start.',
          'Pakiet Komfort (ok. 10 000 zł brutto) — dla ogródków ok. 30–50 m²: szerszy zakres nawierzchni (np. gres 2 cm lub kompozyt), bardziej rozbudowane rabaty dające prywatność, wykończenie obrzeży i strefy wypoczynku.',
          'Pakiet Premium (ok. 15 000 zł brutto) — kompleksowa metamorfoza „pod klucz” z rozbudowaną zielenią, elementami osłon/prywatności, oświetleniem lub prostym nawadnianiem.',
        ],
        callout: {
          tone: 'info',
          title: 'A większe ogrody przy domach?',
          text: 'Większe działki wyceniamy indywidualnie po bezpłatnej wizji lokalnej. Dla punktu odniesienia: pełna realizacja partnera wykonawczego Formy w Łomiankach (ok. 140 m² ogrodu z 90 m² tarasu z gresu 2 cm) zamknęła się w budżecie ok. 40 tys. zł.',
        },
      },
      {
        heading: 'Przejrzyste rozliczenie 50/50 i bezpłatna wizja lokalna',
        paragraphs: [
          'Nie prosimy o zaliczkę w ciemno ani nie zostawiamy „otwartego kosztorysu”, który rośnie w trakcie budowy. Nasz proces jest prosty:',
        ],
        bullets: [
          '1. Bezpłatna wizja lokalna na miejscu (Warszawa i powiat wołomiński) — mierzymy teren, oceniamy grunt i rozmawiamy o materiałach.',
          '2. Konkretna wycena w ciągu 48 godzin z jasnym zakresem prac i harmonogramem.',
          '3. Rozliczenie 50/50 — 50% przed startem prac (materiały i rezerwacja terminu), pozostałe 50% dopiero po zakończeniu i wspólnym odbiorze gotowego ogródka.',
        ],
      },
    ],
    checklist: {
      title: 'Jak przygotować się do wstępnej wyceny (zajmie 3 minuty)',
      items: [
        'Sprawdź orientacyjny metraż ogródka oraz docelową wielkość samego tarasu.',
        'Zrób 2–3 zdjęcia ogródka w świetle dziennym (widok z salonu i widok w stronę elewacji).',
        'Przeklikaj nasz konfigurator na stronie głównej — dostaniesz orientacyjny pakiet i możesz od razu wysłać podsumowanie do wyceny.',
      ],
    },
    relatedSlugs: [
      'deska-kompozytowa-wpc-czy-gres-2-cm-czy-drewno-thermo',
      'podbudowa-pod-taras-w-ogrodku-na-parterze',
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}

export function getKnowledgeGuideBySlug(slug: string): KnowledgeGuide | undefined {
  return KNOWLEDGE_GUIDES.find((g) => g.slug === slug);
}
