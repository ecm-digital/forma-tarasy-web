export const BRAND = {
  name: 'FORMA',
  tagline: 'Tarasy i ogrody',
  phrase: 'Ogródek na parterze i taras — od projektu po zieleń.',
  phone: '+48 517 303 400',
  phoneHref: 'tel:+48517303400',
  phoneDigits: '48517303400',
  email: 'kontakt@tomaszgnat.com',
  website: 'www.formatarasyogrody.pl',
  city: 'Warszawa i powiat wołomiński',
  hours: 'Pn–Pt 8:00–17:00 · sob. po umowie',
  response: 'Oddzwaniamy zwykle jeszcze tego samego dnia.',
};

export const WHATSAPP_DEFAULT = `https://wa.me/${BRAND.phoneDigits}?text=Dzie%C5%84%20dobry!%20Prosz%C4%99%20o%20bezp%C5%82atn%C4%85%20wizj%C4%99%20i%20wycen%C4%99%20tarasu%20lub%20ogr%C3%B3dka.%20Lokalizacja%3A%20`;

export function buildWhatsAppConfiguratorUrl(params: {
  areaLabel: string;
  propertyLabel: string;
  materialLabel: string;
  addons: string[];
  recommendedTier: string;
  priceRange: string;
}) {
  const lines = [
    'Dzień dobry! Skorzystałem/am z konfiguratora na formatarasyogrody.pl:',
    `• Zabudowa i metraż: ${params.propertyLabel}, ${params.areaLabel}`,
    `• Materiał tarasu: ${params.materialLabel}`,
    `• Dodatki: ${params.addons.length ? params.addons.join(', ') : 'bez dodatków'}`,
    `• Wstępny wynik: ${params.recommendedTier} (${params.priceRange})`,
    'Proszę o kontakt w sprawie bezpłatnej wizji lokalnej.',
  ].join('\n');
  return `https://wa.me/${BRAND.phoneDigits}?text=${encodeURIComponent(lines)}`;
}

export const NAV_LINKS = [
  { href: '/#cennik', label: 'Pakiety' },
  { href: '/#wycena', label: 'Konfigurator' },
  { href: '/#realizacje', label: 'Realizacje' },
  { href: '/baza-wiedzy', label: 'Baza wiedzy' },
  { href: '/blog', label: 'Blog' },
];

export const HERO_STATS = [
  { value: 'Od 6 900 zł', label: 'jawne pakiety brutto' },
  { value: '0 zł', label: 'bezpłatna wizja lokalna' },
  { value: '50 / 50', label: 'przejrzyste rozliczenie' },
  { value: '1 ekipa', label: 'od projektu po zieleń' },
];

export interface PricingTier {
  id: string;
  scopeValue: string;
  name: string;
  priceMain: string;
  priceSub: string;
  meta: string;
  blurb: string;
  includes: string[];
  hot: boolean;
  badge?: string;
  cta: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'start',
    scopeValue: 'pakiet-start',
    name: 'Start',
    priceMain: '6 900–7 500 zł',
    priceSub: 'brutto · rozliczenie 50/50',
    meta: 'Ogródek 20–35 m² · 2–4 dni prac',
    blurb:
      'Dla mieszkań na parterze i małych ogródków — szybkie, kompletne uporządkowanie przestrzeni z tarasem i zielenią.',
    includes: [
      'Koncepcja układu i dobór roślin pod nasłonecznienie',
      'Strefa wypoczynkowa (mały podest / taras lub płyty)',
      'Rabaty, trawnik i czyste wykończenie obrzeży',
    ],
    hot: false,
    cta: 'Wybierz pakiet Start',
  },
  {
    id: 'komfort',
    scopeValue: 'pakiet-komfort',
    name: 'Komfort',
    priceMain: 'ok. 10 000 zł',
    priceSub: 'brutto · rozliczenie 50/50',
    meta: 'Ogródek 25–45 m² · 4–6 dni prac',
    blurb:
      'Główny pakiet Formy dla ogródków parterowych i szeregowców — wygodny taras, prywatność zielenią i światło na wieczór.',
    includes: [
      'Wszystko z pakietu Start w pełniejszym zakresie',
      'Większa strefa tarasowa (kompozyt WPC, drewno lub płyty)',
      'Prywatność zielenią, oświetlenie i nawodnienie rabat',
    ],
    hot: true,
    badge: 'Najczęstszy wybór dla parteru',
    cta: 'Wybierz pakiet Komfort',
  },
  {
    id: 'premium',
    scopeValue: 'pakiet-premium',
    name: 'Premium',
    priceMain: 'ok. 15 000 zł',
    priceSub: 'brutto · rozliczenie 50/50',
    meta: 'Ogródek 35–70 m² · 6–10 dni prac',
    blurb:
      'Kompleksowa realizacja pod klucz z rozbudowanym tarasem, zabudową, automatycznym nawodnieniem i oświetleniem LED.',
    includes: [
      'Wszystko z pakietu Komfort + rozbudowany taras lub zadaszenie',
      'Automatyczne nawodnienie i oświetlenie strefowe LED',
      'Kompletne nasadzenia, donice i przygotowanie do sezonu',
    ],
    hot: false,
    cta: 'Wybierz pakiet Premium',
  },
];

export const WHY_FORMA_ROWS = [
  {
    topic: 'Zakres prac',
    forma: 'Projekt, podbudowa, taras, zieleń i światło w jednej ekipie',
    others: 'Osobno stolarz od tarasu, osobno ogrodnik, brak spójnego układu',
  },
  {
    topic: 'Ceny i budżet',
    forma: 'Jawne pakiety od 6 900 zł brutto i kosztorys w 48 h po wizji',
    others: 'Brak cen na stronie — wycena dopiero po tygodniach rozmów',
  },
  {
    topic: 'Płatność i ryzyko',
    forma: 'Bezpłatna wizja lokalna i uczciwe rozliczenie 50/50',
    others: 'Płatna konsultacja lub wysokie zaliczki bez jasnego harmonogramu',
  },
  {
    topic: 'Skala projektów',
    forma: 'Specjalizacja w ogródkach parterowych 20–45 m² i domach pod Warszawą',
    others: 'Duże firmy często odrzucają małe ogródki przy mieszkaniach',
  },
];

export interface ConfigAreaOption {
  id: string;
  label: string;
  hint: string;
  baseMin: number;
  baseMax: number;
  daysMin: number;
  daysMax: number;
}

export const CONFIG_AREAS: ConfigAreaOption[] = [
  { id: 'do-25', label: 'do 25 m²', hint: 'Mały ogródek na parterze', baseMin: 6900, baseMax: 7900, daysMin: 2, daysMax: 4 },
  { id: '25-45', label: '25–45 m²', hint: 'Typowy parter lub szeregowiec', baseMin: 9200, baseMax: 11200, daysMin: 4, daysMax: 6 },
  { id: '45-80', label: '45–80 m²', hint: 'Większy narożny ogródek / dom', baseMin: 13500, baseMax: 16800, daysMin: 6, daysMax: 9 },
  { id: '80-plus', label: 'powyżej 80 m²', hint: 'Dom jednorodzinny / duży taras', baseMin: 18500, baseMax: 28000, daysMin: 8, daysMax: 14 },
];

export const CONFIG_PROPERTIES = [
  { id: 'parter', label: 'Mieszkanie na parterze' },
  { id: 'szeregowiec', label: 'Szeregowiec / bliźniak' },
  { id: 'dom', label: 'Dom wolnostojący' },
];

export interface ConfigMaterialOption {
  id: string;
  label: string;
  subtitle: string;
  swatch: string;
  deltaMin: number;
  deltaMax: number;
}

export const CONFIG_MATERIALS: ConfigMaterialOption[] = [
  {
    id: 'kompozyt',
    label: 'Kompozyt WPC',
    subtitle: 'Bez olejowania, równy kolor, ukryte klipsy',
    swatch: 'linear-gradient(135deg, #4b4742 0%, #2f2d2a 100%)',
    deltaMin: 0,
    deltaMax: 500,
  },
  {
    id: 'drewno',
    label: 'Drewno / thermo',
    subtitle: 'Naturalne usłojenie i ciepły dotyk pod stopą',
    swatch: 'linear-gradient(135deg, #9a6b42 0%, #6f4828 100%)',
    deltaMin: 700,
    deltaMax: 1600,
  },
  {
    id: 'gres',
    label: 'Płyty gresowe 2 cm',
    subtitle: 'Maksymalna trwałość i łatwe mycie (jak w Łomiankach)',
    swatch: 'linear-gradient(135deg, #9a9b98 0%, #6d6f6c 100%)',
    deltaMin: 1100,
    deltaMax: 2200,
  },
];

export interface ConfigAddonOption {
  id: string;
  label: string;
  hint: string;
  deltaMin: number;
  deltaMax: number;
}

export const CONFIG_ADDONS: ConfigAddonOption[] = [
  { id: 'prywatnosc', label: 'Prywatność zielenią / osłona', hint: 'Żywopłot, trawy lub lamele', deltaMin: 900, deltaMax: 1800 },
  { id: 'led', label: 'Oświetlenie strefowe LED', hint: 'Ciepłe światło przy tarasie i rabatach', deltaMin: 800, deltaMax: 1500 },
  { id: 'nawodnienie', label: 'Nawodnienie kropelkowe', hint: 'Linia w rabatach + sterownik', deltaMin: 1100, deltaMax: 2100 },
  { id: 'zadaszenie', label: 'Zadaszenie / pergola', hint: 'Wyceniane indywidualnie pod wymiar', deltaMin: 3500, deltaMax: 7500 },
];

export function calculateConfiguratorEstimate(params: {
  areaId: string;
  materialId: string;
  addonIds: string[];
}) {
  const area = CONFIG_AREAS.find((a) => a.id === params.areaId) ?? CONFIG_AREAS[1];
  const material = CONFIG_MATERIALS.find((m) => m.id === params.materialId) ?? CONFIG_MATERIALS[0];
  const addons = CONFIG_ADDONS.filter((a) => params.addonIds.includes(a.id));

  const minRaw = area.baseMin + material.deltaMin + addons.reduce((acc, a) => acc + a.deltaMin, 0);
  const maxRaw = area.baseMax + material.deltaMax + addons.reduce((acc, a) => acc + a.deltaMax, 0);

  // Round to nearest 100 zł
  const minPrice = Math.round(minRaw / 100) * 100;
  const maxPrice = Math.round(maxRaw / 100) * 100;
  const mid = (minPrice + maxPrice) / 2;

  let recommendedTier = 'Pakiet Komfort';
  let scopeValue = 'pakiet-komfort';
  if (mid <= 8200 && area.id === 'do-25') {
    recommendedTier = 'Pakiet Start';
    scopeValue = 'pakiet-start';
  } else if (mid >= 13200 && mid <= 21000) {
    recommendedTier = 'Pakiet Premium';
    scopeValue = 'pakiet-premium';
  } else if (mid > 21000 || area.id === '80-plus') {
    recommendedTier = 'Realizacja indywidualna';
    scopeValue = 'taras-i-ogrod';
  }

  const fmt = (n: number) => n.toLocaleString('pl-PL');
  const priceRange = `${fmt(minPrice)} – ${fmt(maxPrice)} zł brutto`;
  const daysLabel = `${area.daysMin}–${area.daysMax} dni roboczych`;

  return {
    area,
    material,
    addons,
    minPrice,
    maxPrice,
    priceRange,
    recommendedTier,
    scopeValue,
    daysLabel,
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  packageBadge: string;
  place: string;
  year: string;
  type: string;
  area: string;
  budgetShort: string;
  image: string;
  gallery: string[];
  externalHref?: string;
  externalCta?: string;
  timeline: string;
  budgetNote: string;
  challenge: string;
  solution: string;
  description: string;
  results: string[];
  materials: string[];
}

export const LOMIANKI_PROJECT: ProjectItem = {
  id: 'lomianki-taras-gres',
  title: 'Taras 90 m² z płyt gresowych · Łomianki',
  packageBadge: 'Realizacja partnera wykonawczego Formy',
  place: 'Łomianki',
  year: '2026',
  type: 'Taras z gresu 2 cm, alejki, stopnie i donice',
  area: '90 m² tarasu · ~140 m² ogrodu',
  budgetShort: 'ok. 40 tys. zł brutto',
  image: '/realizacja/img/09-gotowy-calosc.webp',
  gallery: [
    '/realizacja/img/09-gotowy-calosc.webp',
    '/realizacja/img/07-gotowy-dlugi.webp',
    '/realizacja/img/08-gotowy-donica.webp',
    '/realizacja/img/01-budowa-podsypka.webp',
  ],
  externalHref: '/realizacja/',
  externalCta: 'Zobacz pełne case study →',
  timeline: 'Kompleksowa realizacja pod klucz',
  budgetNote: 'Realizacja partnera wykonawczego Formy — ok. 40 tys. zł brutto (taras 90 m², alejki, stopnie, donice).',
  challenge:
    'Duży teren ok. 140 m² wokół domu jednorodzinnego wymagał trwałego tarasu 90 m² z wielkoformatowego gresu 2 cm, prawidłowych spadków i spójnych donic.',
  solution:
    'Pełna podbudowa z kruszywa i niwelacja, ułożenie płyt gresowych, wykonanie stopni, alejek komunikacyjnych oraz murowanych donic gotowych pod nasadzenia.',
  description:
    'Realizacja partnera wykonawczego Formy w Łomiankach. Pokazuje pełen proces — od przygotowania podbudowy i spadków po gotowy, równy taras 90 m² z płyt gresowych.',
  results: [
    '90 m² tarasu z wielkoformatowego gresu 2 cm',
    'Pełna podbudowa, spadki i odwodnienie terenu',
    'Alejki komunikacyjne, stopnie i donice w jednej linii',
  ],
  materials: ['Płyty gresowe 2 cm', 'Podbudowa z kruszywa', 'Obrzeża i donice betonowe'],
};

export const SEROCK_PROJECT: ProjectItem = {
  id: 'serock-rewitalizacja',
  title: 'Rewitalizacja ogrodu 300 m² · Serock',
  packageBadge: 'Realizacja własna · 2026',
  place: 'Serock',
  year: '2026',
  type: 'Rewitalizacja rabat, cięcia i naprawa nawodnienia',
  area: '300 m² ogrodu',
  budgetShort: '2 700 zł robocizna + materiały',
  image: '/images/serock-overview.webp',
  gallery: [
    '/images/serock-overview.webp',
    '/images/serock-pine.webp',
    '/images/serock-edges.webp',
    '/images/serock-terrace.webp',
    '/images/serock-sprinkler.webp',
  ],
  timeline: '3 dni robocze · 2 osoby',
  budgetNote: 'Robocizna 2 700 zł plus materiały w cenach zakupu (włóknina, ekobordy, kora).',
  challenge:
    'Zarosłe kamienne obrzeża, zaniedbana rabata wokół sosny, chwasty na tarasie i dwa niesprawne zraszacze — potrzeba szybkiego odświeżenia bez przebudowy całego ogrodu.',
  solution:
    'W trzy dni przywróciliśmy czyste linie rabat, odbudowaliśmy rabatę przy sośnie (ekobord, włóknina, świeża kora), wykonaliśmy cięcia, oprysk oraz naprawę dwóch zraszaczy.',
  description:
    'Przykład uczciwie rozliczonej rewitalizacji większego ogrodu pod Warszawą: konkretny harmonogram 3 dni, jasna stawka robocizny i materiały w cenach zakupu.',
  results: [
    'Odbudowa rabaty wokół sosny (ekobord, włóknina, kora)',
    'Wyczyszczenie kamiennych obrzeży i odchwaszczenie tarasu',
    'Cięcia formujące, oprysk i naprawa dwóch zraszaczy',
  ],
  materials: ['Agrowłóknina', 'Ekobordy (4 szt.)', 'Kora ogrodowa (5 worków)', 'Środek ochrony roślin'],
};

export const BEFORE_AFTER_LOMIANKI = {
  beforeSrc: '/realizacja/img/01-budowa-podsypka.webp',
  beforeLabel: 'W trakcie prac · podbudowa i spadki',
  afterSrc: '/realizacja/img/09-gotowy-calosc.webp',
  afterLabel: 'Gotowy taras · 90 m² gresu 2 cm',
  caption: 'Realizacja partnera wykonawczego Formy · Łomianki',
  metrics: [
    { label: 'Powierzchnia tarasu', value: '90 m²' },
    { label: 'Cały teren ogrodu', value: '~140 m²' },
    { label: 'Budżet realizacji', value: 'ok. 40 tys. zł' },
    { label: 'Lokalizacja', value: 'Łomianki' },
  ],
};

export const INSPIRATION_CARDS = [
  {
    id: 'insp-start',
    title: 'Kompaktowy podest i zieleń',
    tierMatch: 'Styl pakietu Start · 6 900–7 500 zł',
    image: '/images/tarasy.webp',
    note: 'Prosta strefa kawowa z czystymi obrzeżami i rabatą wzdłuż ogrodzenia.',
  },
  {
    id: 'insp-komfort',
    title: 'Ogródek parterowy z prywatnością',
    tierMatch: 'Styl pakietu Komfort · ok. 10 000 zł',
    image: '/images/nordic-bemowo-lounge.webp',
    note: 'Większy taras, trawy i krzewy osłaniające od sąsiadów oraz ciepłe światło wieczorem.',
  },
  {
    id: 'insp-premium',
    title: 'Pełny ogród pod klucz',
    tierMatch: 'Styl pakietu Premium · ok. 15 000 zł',
    image: '/images/ogrody.webp',
    note: 'Rozbudowana nawierzchnia, wielopiętrowe nasadzenia, donice i automatyczne podlewanie.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Bezpłatna wizja lokalna',
    text: 'Przyjeżdżamy na miejsce (Warszawa i powiat wołomiński), mierzymy teren, sprawdzamy światło, spadki i wyjście z salonu.',
  },
  {
    number: '02',
    title: 'Układ i wycena w 48 h',
    text: 'Dostajecie konkretną propozycję pakietu (Start / Komfort / Premium) lub kosztorys indywidualny — bez ukrytych pozycji.',
  },
  {
    number: '03',
    title: 'Umowa i rozliczenie 50/50',
    text: 'Ustalamy termin wejścia na wiosnę 2027 i harmonogram. Pierwsza połowa na start prac, druga dopiero po odbiorze.',
  },
  {
    number: '04',
    title: 'Realizacja 1 ekipą',
    text: 'Podbudowa, taras, ziemia, nawodnienie i nasadzenia w sensownej kolejności. Odbieracie gotową przestrzeń do życia.',
  },
];

export const LOCAL_AREAS = [
  {
    id: 'warszawa',
    region: 'Warszawa',
    cities: 'Białołęka · Bemowo · Ursus · Wola · Wawer · Wilanów',
    lead: 'Specjalizujemy się w ogródkach przy mieszkaniach na parterze i szeregowcach na nowych osiedlach — również z wąskim dostępem przez lokal lub furtkę.',
    prefillLocation: 'Warszawa',
  },
  {
    id: 'wolomin',
    region: 'Powiat wołomiński',
    cities: 'Wołomin · Marki · Ząbki · Kobyłka · Zielonka · Radzymin',
    lead: 'Nasz najbliższy obszar działania — szybki dojazd na bezpłatną wizję lokalną i sprawna logistyka materiałów przy domach i szeregowcach.',
    prefillLocation: 'Powiat wołomiński (Marki / Ząbki / Wołomin)',
  },
  {
    id: 'polnoc',
    region: 'Łomianki i okolice północne',
    cities: 'Łomianki · Serock · Legionowo · Jabłonna · Nieporęt',
    lead: 'Realizujemy tu zarówno pełne tarasy z gresu i kompozytu (zobacz case study Łomianki), jak i 3-dniowe rewitalizacje większych ogrodów (Serock).',
    prefillLocation: 'Łomianki / Serock / okolice',
  },
];

export const FAQS = [
  {
    q: 'Ile kosztuje mały ogródek 20–40 m² przy mieszkaniu na parterze?',
    a: 'Pakiet Start kosztuje 6 900–7 500 zł brutto, najpopularniejszy pakiet Komfort ok. 10 000 zł brutto, a rozbudowany pakiet Premium ok. 15 000 zł brutto. Po bezpłatnej wizji lokalnej dostajecie w 48 godzin dokładną kwotę bez niespodzianek.',
  },
  {
    q: 'Jak wygląda rozliczenie i czy wizja lokalna naprawdę jest bezpłatna?',
    a: 'Tak — wizja lokalna w Warszawie i powiecie wołomińskim jest w 100% bezpłatna i niezobowiązująca. Jeśli zdecydujecie się na współpracę, rozliczamy się przejrzyście 50/50: połowa przy starcie prac, druga połowa dopiero przy odbiorze gotowego tarasu i ogrodu.',
  },
  {
    q: 'Czy mogę zaplanować ogródek zimą, a realizację zrobić wiosną 2027?',
    a: 'Zdecydowanie — to najlepszy moment. Zimą na spokojnie robimy wizję, dobieramy materiały (kompozyt, drewno lub gres) i rezerwujemy termin w kalendarzu wiosennym, dzięki czemu wchodzimy na działkę jako jedni z pierwszych.',
  },
  {
    q: 'Co wyróżnia Formę na tle firm robiących same tarasy?',
    a: 'Nie musicie szukać osobno stolarza, brukarza i ogrodnika. Projektujemy i wykonujemy całość razem — podbudowę, taras, prywatność zielenią, oświetlenie i nawodnienie — więc wszystko do siebie pasuje i macie jedną odpowiedzialną ekipę.',
  },
  {
    q: 'Ile kosztuje rewitalizacja istniejącego, większego ogrodu?',
    a: 'Na przykładzie naszej realizacji w Serocku (300 m²): trzy dni prac w dwie osoby kosztowały 2 700 zł robocizny plus materiały w cenach zakupu (włóknina, ekobordy, kora). Zakres obejmował rabaty, cięcia, oprysk i naprawę dwóch zraszaczy.',
  },
  {
    q: 'Czy mogę wysłać zdjęcia działki na WhatsApp zamiast wypełniać formularz?',
    a: 'Tak — WhatsApp pod numerem +48 517 303 400 to najszybsza droga. Wystarczą 2–3 zdjęcia działki, dzielnica lub miejscowość i orientacyjny metraż. Oddzwonimy lub odpiszemy zwykle tego samego dnia.',
  },
];

// Gotowy komponent pod prawdziwe, zweryfikowane opinie Google (wyłączony do czasu zebrania pierwszych opinii)
export const GOOGLE_REVIEWS_CONFIG: {
  enabled: boolean;
  rating: string | null;
  count: number;
  profileUrl: string | null;
  reviews: { author: string; place: string; text: string; date: string }[];
} = {
  enabled: false,
  rating: null,
  count: 0,
  profileUrl: null,
  reviews: [],
};
