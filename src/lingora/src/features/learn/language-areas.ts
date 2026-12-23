/**
 * Where each course language is spoken, for the map at the start of lessons.
 * Countries use ISO 3166 numeric codes (as in the Natural Earth map data):
 * `main` = spoken by most people or official, `partial` = spoken in a region or
 * by a large minority. Where a partial country has `regions` (or admin-1 areas
 * in scripts/maps/build-language-maps.cjs), only those regions are coloured;
 * other partial countries are coloured whole (a common second language).
 * Markers show regions and cities. `view` is the map
 * frame [west, south, east, north] in degrees.
 */
export type Marker = { label: string; lon: number; lat: number };
/** A rough language region: a circle around a point, radius in degrees of latitude. */
export type Region = { lon: number; lat: number; r: number };
export type LanguageArea = {
  view: [number, number, number, number];
  main?: string[];
  partial?: string[];
  markers?: Marker[];
  /** Simplified areas where a regional language is spoken (drawn over the country). */
  regions?: Region[];
  /** One sentence about who speaks it, shown under the map. */
  note: string;
};

const world: LanguageArea['view'] = [-170, -50, 180, 75];

export const languageAreas: Record<string, LanguageArea> = {
  de: {
    view: [2, 44.5, 19, 56], main: ['276', '040', '756', '442', '438'], partial: ['056', '380'],
    // South Tyrol; East Belgium (Eupen and St. Vith).
    regions: [{ lon: 11.35, lat: 46.65, r: 0.5 }, { lon: 6.07, lat: 50.6, r: 0.1 }, { lon: 6.12, lat: 50.3, r: 0.13 }],
    markers: [{ label: 'Südtirol', lon: 11.35, lat: 46.5 }, { label: 'Liechtenstein', lon: 9.55, lat: 47.15 }],
    note: 'About 95 million native speakers in Germany, Austria, Switzerland, Liechtenstein, Luxembourg, South Tyrol and East Belgium.',
  },
  en: {
    view: world, main: ['826', '840', '124', '036', '554', '372'], partial: ['356', '566', '710'],
    note: 'Around 380 million native speakers and more than a billion who use it as a second language.',
  },
  es: {
    view: [-120, -56, 10, 45],
    main: ['724', '484', '032', '170', '604', '862', '152', '068', '218', '600', '858', '192', '214', '320', '340', '222', '558', '188', '591', '226', '630'],
    partial: ['840'],
    note: 'About 485 million native speakers in Spain and 19 countries of Latin America, plus over 40 million in the USA.',
  },
  fr: {
    view: [-80, -25, 50, 60], main: ['250'],
    partial: ['056', '756', '124', '180', '384', '686', '120', '450', '466', '562', '854', '012', '504', '788'],
    markers: [{ label: 'Québec', lon: -71.2, lat: 46.8 }, { label: 'Romandie', lon: 6.6, lat: 46.5 }],
    note: 'About 80 million native speakers in France, Belgium, Switzerland and Québec, and many more in West and Central Africa.',
  },
  ru: {
    view: [20, 38, 180, 78], main: ['643', '112'], partial: ['398', '417', '804', '428', '233', '498'],
    note: 'About 150 million native speakers, and widely used across the former Soviet Union.',
  },
  pl: { view: [8, 46, 30, 57], main: ['616'], note: 'About 40 million native speakers, almost all in Poland.' },
  gsw: {
    regions: [{ lon: 8.6, lat: 47.35, r: 0.55 }, { lon: 7.6, lat: 47.2, r: 0.5 }, { lon: 9.3, lat: 47.25, r: 0.45 }, { lon: 8.3, lat: 46.85, r: 0.45 }, { lon: 7.6, lat: 46.6, r: 0.3 }, { lon: 9.5, lat: 46.85, r: 0.3 }],
    view: [5.8, 45.7, 10.6, 47.9], partial: ['756'],
    markers: [{ label: 'Zürich', lon: 8.54, lat: 47.37 }, { label: 'Bern', lon: 7.45, lat: 46.95 }, { label: 'Basel', lon: 7.59, lat: 47.56 }, { label: 'St. Gallen', lon: 9.37, lat: 47.42 }, { label: 'Brig', lon: 7.99, lat: 46.32 }, { label: 'Chur', lon: 9.53, lat: 46.85 }],
    note: 'Swiss German is spoken every day by about 5 million people in German-speaking Switzerland, from Basel to the Upper Valais and Graubünden. This course teaches Zurich German, the most widely understood variety; Bern, Valais and Grisons German are sub-courses.',
  },
  it: {
    view: [5, 36, 20, 47.5], main: ['380', '674', '336'], partial: ['756'],
    // Southern Graubünden: Misox, Bergell, Puschlav (Ticino comes from the map builder).
    regions: [{ lon: 9.2, lat: 46.35, r: 0.12 }, { lon: 9.55, lat: 46.34, r: 0.06 }, { lon: 10.08, lat: 46.3, r: 0.08 }],
    markers: [{ label: 'Ticino', lon: 8.95, lat: 46.2 }, { label: 'San Marino', lon: 12.45, lat: 43.94 }],
    note: 'About 65 million native speakers in Italy, Ticino and southern Graubünden, San Marino and Vatican City.',
  },
  ga: {
    regions: [{ lon: -9.6, lat: 53.35, r: 0.3 }, { lon: -8.2, lat: 55.0, r: 0.3 }, { lon: -10.1, lat: 52.1, r: 0.25 }],
    view: [-11, 51, -5, 55.6], partial: ['372'],
    markers: [{ label: 'Conamara', lon: -9.6, lat: 53.4 }, { label: 'Dún na nGall', lon: -8.2, lat: 55.0 }, { label: 'Ciarraí', lon: -10.2, lat: 52.1 }],
    note: 'Official language of Ireland; spoken daily by about 70,000 people, mostly in the Gaeltacht regions on the west coast.',
  },
  pt: {
    view: [-75, -35, 60, 42], main: ['620', '076', '024', '508', '132', '624', '678', '626'],
    note: 'About 250 million native speakers in Portugal, Brazil and Portuguese-speaking Africa and Asia.',
  },
  sh: {
    view: [12, 41.5, 24, 47], main: ['191'], partial: ['070'],
    note: 'About 5 million native speakers in Croatia and parts of Bosnia and Herzegovina.',
  },
  id: { view: [94, -12, 142, 7], main: ['360'], note: 'Over 200 million people speak Indonesian, most of them alongside a local language such as Javanese or Balinese.' },
  nl: {
    view: [1, 49.3, 8, 54], main: ['528'], partial: ['056'],
    markers: [{ label: 'Vlaanderen', lon: 4.4, lat: 51.0 }],
    note: 'About 25 million native speakers in the Netherlands and Flanders (Belgium), and the official language of Suriname.',
  },
  ar: {
    view: [-18, 10, 62, 39],
    main: ['682', '818', '504', '012', '788', '434', '368', '760', '400', '422', '887', '512', '784', '414', '634', '729', '048', '478', '275'],
    partial: ['706', '148'],
    note: 'About 370 million native speakers in 22 countries. Everyone writes Modern Standard Arabic; everyday speech differs by region.',
  },
  zh: {
    view: [72, 15, 136, 54], main: ['156', '158'], partial: ['702', '458'],
    markers: [{ label: 'Hong Kong (Cantonese)', lon: 114.17, lat: 22.3 }],
    note: 'Mandarin has about 940 million native speakers – more than any other language.',
  },
  ca: {
    regions: [{ lon: 1.6, lat: 41.75, r: 0.9 }, { lon: -0.4, lat: 39.4, r: 0.85 }, { lon: 2.9, lat: 39.6, r: 0.6 }, { lon: 1.52, lat: 42.5, r: 0.15 }, { lon: 2.6, lat: 42.6, r: 0.3 }, { lon: 8.32, lat: 40.56, r: 0.12 }],
    view: [-2.5, 37.8, 9.5, 43.3], main: ['020'], partial: ['724', '250', '380'],
    markers: [
      { label: 'Catalunya', lon: 2.17, lat: 41.39 }, { label: 'València', lon: -0.38, lat: 39.47 },
      { label: 'Mallorca', lon: 2.65, lat: 39.57 }, { label: 'Andorra', lon: 1.52, lat: 42.5 },
      { label: "L'Alguer", lon: 8.32, lat: 40.56 }, { label: 'Perpinyà', lon: 2.9, lat: 42.7 },
    ],
    note: 'About 10 million speakers in Catalonia, the Valencian Community, the Balearic Islands, Andorra, southern France and Alghero in Sardinia.',
  },
  eu: {
    regions: [{ lon: -2.4, lat: 43.1, r: 0.45 }, { lon: -1.6, lat: 42.9, r: 0.3 }, { lon: -1.1, lat: 43.25, r: 0.3 }],
    view: [-4.5, 42.2, 0.5, 44], partial: ['724', '250'],
    markers: [{ label: 'Donostia', lon: -1.98, lat: 43.32 }, { label: 'Bilbo', lon: -2.93, lat: 43.26 }, { label: 'Iruñea', lon: -1.64, lat: 42.81 }, { label: 'Baiona', lon: -1.47, lat: 43.49 }],
    note: 'About 900,000 speakers in the Basque Country on both sides of the Pyrenees. Basque is related to no other known language.',
  },
  nap: {
    regions: [{ lon: 14.6, lat: 40.95, r: 0.6 }, { lon: 15.9, lat: 40.5, r: 0.55 }, { lon: 16.5, lat: 41.1, r: 0.6 }, { lon: 14.2, lat: 42.1, r: 0.5 }, { lon: 16.3, lat: 39.6, r: 0.4 }],
    view: [12, 38.5, 19, 43], partial: ['380'],
    markers: [{ label: 'Napoli', lon: 14.25, lat: 40.85 }, { label: 'Bari', lon: 16.87, lat: 41.12 }, { label: 'Potenza', lon: 15.8, lat: 40.64 }, { label: 'Pescara', lon: 14.2, lat: 42.46 }],
    note: 'Several million speakers across southern Italy, with Naples as its cultural centre (songs, theatre, literature).',
  },
  sc: {
    regions: [{ lon: 9.0, lat: 40.0, r: 0.9 }],
    view: [7.5, 38.7, 10.2, 41.4], partial: ['380'],
    markers: [{ label: 'Tàtari (Logudorese)', lon: 8.56, lat: 40.73 }, { label: 'Nùgoro', lon: 9.33, lat: 40.32 }, { label: 'Casteddu (Campidanese)', lon: 9.11, lat: 39.22 }],
    note: 'About 1 million speakers on Sardinia. The two big varieties are Logudorese (north) and Campidanese (south).',
  },
  co: {
    regions: [{ lon: 9.05, lat: 42.15, r: 0.55 }],
    view: [7.8, 41.2, 10.2, 43.2], partial: ['250'],
    markers: [{ label: 'Aiacciu', lon: 8.74, lat: 41.92 }, { label: 'Bastia', lon: 9.45, lat: 42.7 }, { label: 'Corti', lon: 9.15, lat: 42.31 }],
    note: 'About 100,000 to 150,000 speakers on Corsica. It is closely related to Tuscan Italian.',
  },
  nds: {
    regions: [{ lon: 9.5, lat: 53.4, r: 1.0 }, { lon: 7.8, lat: 53.0, r: 0.9 }, { lon: 11.8, lat: 53.7, r: 0.9 }, { lon: 13.6, lat: 53.6, r: 0.6 }, { lon: 10.0, lat: 54.3, r: 0.6 }, { lon: 6.6, lat: 53.0, r: 0.5 }, { lon: 8.5, lat: 52.3, r: 0.6 }],
    view: [3, 50.8, 15, 55.5], partial: ['276', '528'],
    markers: [{ label: 'Hamborg', lon: 9.99, lat: 53.55 }, { label: 'Bremen', lon: 8.8, lat: 53.08 }, { label: 'Kiel', lon: 10.13, lat: 54.32 }, { label: 'Rostock', lon: 12.1, lat: 54.09 }, { label: 'Grunnen', lon: 6.57, lat: 53.22 }],
    note: 'A few million people in northern Germany and the north-east of the Netherlands speak Low German (Platt).',
  },
  kw: {
    regions: [{ lon: -4.95, lat: 50.4, r: 0.35 }],
    view: [-6.5, 49.6, -2.5, 51.6], partial: ['826'],
    markers: [{ label: 'Truru', lon: -5.05, lat: 50.26 }, { label: 'Pennsans', lon: -5.54, lat: 50.12 }],
    note: 'Cornish died out as an everyday language around 1800 and has been revived; a few thousand people speak it today.',
  },
  gv: {
    view: [-6.5, 53.6, -2.5, 55.2], main: ['833'],
    markers: [{ label: 'Doolish', lon: -4.48, lat: 54.15 }],
    note: 'The last native speaker of Manx died in 1974. Thanks to a revival, children learn it again in a Manx-medium school.',
  },
  cy: {
    regions: [{ lon: -3.9, lat: 52.8, r: 0.65 }, { lon: -3.5, lat: 51.8, r: 0.5 }],
    view: [-5.6, 51.2, -2.5, 53.5], partial: ['826'],
    markers: [{ label: 'Caernarfon', lon: -4.27, lat: 53.14 }, { label: 'Aberystwyth', lon: -4.08, lat: 52.41 }, { label: 'Caerdydd', lon: -3.18, lat: 51.48 }],
    note: 'About 850,000 speakers in Wales – a living language with its own TV channel; a small community also speaks it in Patagonia.',
  },
  'de-dia': {
    regions: [{ lon: 11.8, lat: 48.3, r: 0.9 }, { lon: 15.5, lat: 47.6, r: 0.9 }, { lon: 9.3, lat: 48.5, r: 0.6 }, { lon: 13.3, lat: 51.0, r: 0.6 }, { lon: 6.96, lat: 50.94, r: 0.25 }, { lon: 13.4, lat: 52.52, r: 0.25 }],
    view: [5, 46, 17.5, 55], partial: ['276', '040'],
    markers: [
      { label: 'Bairisch', lon: 11.58, lat: 48.14 }, { label: 'Wienerisch', lon: 16.37, lat: 48.21 },
      { label: 'Schwäbisch', lon: 9.18, lat: 48.78 }, { label: 'Sächsisch', lon: 13.74, lat: 51.05 },
      { label: 'Kölsch', lon: 6.96, lat: 50.94 }, { label: 'Berlinerisch', lon: 13.4, lat: 52.52 },
    ],
    note: 'Each region of the German-speaking world has its own dialect – some are hard to understand even for Germans.',
  },
  'gsw-be': {
    regions: [{ lon: 7.5, lat: 46.85, r: 0.45 }],
    view: [5.8, 45.7, 10.6, 47.9], partial: ['756'],
    markers: [{ label: 'Bärn', lon: 7.45, lat: 46.95 }, { label: 'Thun', lon: 7.63, lat: 46.75 }],
    note: 'Bernese German is spoken in the canton of Bern – from the city to the Emmental and the Bernese Oberland.',
  },
  'gsw-vs': {
    regions: [{ lon: 7.95, lat: 46.3, r: 0.3 }],
    view: [5.8, 45.7, 10.6, 47.9], partial: ['756'],
    markers: [{ label: 'Brig', lon: 7.99, lat: 46.32 }, { label: 'Visp', lon: 7.88, lat: 46.29 }, { label: 'Zermatt', lon: 7.75, lat: 46.02 }],
    note: 'Valais German is spoken in the Upper Valais, around Brig, Visp and Zermatt – the French-speaking Lower Valais lies to the west.',
  },
  'gsw-gr': {
    regions: [{ lon: 9.55, lat: 46.85, r: 0.35 }],
    view: [5.8, 45.7, 10.6, 47.9], partial: ['756'],
    markers: [{ label: 'Chur', lon: 9.53, lat: 46.85 }, { label: 'Davos', lon: 9.84, lat: 46.8 }],
    note: 'Grisons German is spoken around Chur and in the German-speaking valleys of Graubünden, next to Romansh and Italian.',
  },
  'gsw-dia': {
    regions: [{ lon: 8.6, lat: 47.35, r: 0.5 }, { lon: 7.5, lat: 46.95, r: 0.4 }, { lon: 7.6, lat: 47.5, r: 0.2 }, { lon: 7.9, lat: 46.3, r: 0.3 }, { lon: 9.5, lat: 46.85, r: 0.3 }],
    view: [5.8, 45.7, 10.6, 47.9], partial: ['756'],
    markers: [
      { label: 'Züritüütsch', lon: 8.54, lat: 47.37 }, { label: 'Bärndütsch', lon: 7.45, lat: 46.95 },
      { label: 'Baseldytsch', lon: 7.59, lat: 47.56 }, { label: 'Walliser Titsch', lon: 7.99, lat: 46.32 },
      { label: 'Bündnerdütsch', lon: 9.53, lat: 46.85 },
    ],
    note: 'Swiss German is not one dialect: Bern, Basel, Valais and Graubünden sound clearly different from Zurich.',
  },
  la: {
    view: [-10, 28, 40, 56],
    markers: [{ label: 'Roma', lon: 12.5, lat: 41.9 }, { label: 'Civitas Vaticana', lon: 12.45, lat: 41.6 }],
    note: 'Latin was the language of the Roman Empire. Nobody speaks it natively today, but it is the official language of Vatican City and lives on in Italian, Spanish, French, Portuguese and Romanian.',
  },
  rm: {
    view: [8.6, 46.15, 10.6, 47.1], partial: ['756'],
    regions: [{ lon: 9.1, lat: 46.75, r: 0.18 }, { lon: 9.95, lat: 46.6, r: 0.22 }, { lon: 10.3, lat: 46.78, r: 0.15 }, { lon: 9.55, lat: 46.6, r: 0.12 }],
    markers: [{ label: 'Cuira', lon: 9.53, lat: 46.85 }, { label: 'Glion', lon: 9.2, lat: 46.77 }, { label: 'San Murezzan', lon: 9.84, lat: 46.5 }, { label: 'Scuol', lon: 10.3, lat: 46.8 }],
    note: 'About 60,000 people speak Romansh, mostly in Graubünden – in the Surselva, the Engadine and the valleys around Savognin.',
  },
  ja: {
    view: [128, 30, 146, 46], main: ['392'],
    markers: [{ label: 'Tōkyō', lon: 139.69, lat: 35.69 }, { label: 'Ōsaka (Kansai)', lon: 135.5, lat: 34.69 }],
    note: 'About 125 million native speakers, almost all in Japan.',
  },
  tr: {
    view: [25, 34.5, 45.5, 43], main: ['792'],
    markers: [{ label: 'İstanbul', lon: 28.98, lat: 41.01 }, { label: 'Ankara', lon: 32.85, lat: 39.93 }],
    note: 'About 80 million native speakers in Türkiye and Northern Cyprus, plus large communities in Germany and Austria.',
  },
  el: {
    view: [19, 34, 35, 42], main: ['300', '196'],
    markers: [{ label: 'Αθήνα', lon: 23.73, lat: 37.98 }, { label: 'Θεσσαλονίκη', lon: 22.94, lat: 40.64 }],
    note: 'About 13 million native speakers in Greece and Cyprus. Greek has been written for more than 3,000 years.',
  },
  sv: {
    view: [4, 54.5, 32, 70], main: ['752', '248'], partial: ['246'],
    // Finland's south coast and the Turku archipelago (Ostrobothnia comes from the map builder).
    regions: [{ lon: 25.6, lat: 60.35, r: 0.25 }, { lon: 23.5, lat: 60.0, r: 0.22 }, { lon: 21.9, lat: 60.2, r: 0.25 }],
    markers: [{ label: 'Stockholm', lon: 18.07, lat: 59.33 }, { label: 'Göteborg', lon: 11.97, lat: 57.71 }, { label: 'Helsingfors', lon: 24.94, lat: 60.17 }],
    note: 'About 10 million native speakers in Sweden and Finland, where Swedish is the second official language.',
  },
  vi: {
    view: [102, 8.4, 110, 23.5], main: ['704'],
    markers: [{ label: 'Hà Nội', lon: 105.85, lat: 21.03 }, { label: 'Huế', lon: 107.59, lat: 16.46 }, { label: 'TP. Hồ Chí Minh', lon: 106.7, lat: 10.78 }],
    note: 'About 85 million native speakers in Vietnam, plus large communities in the USA, France, Australia and Germany.',
  },
  bg: {
    view: [22.2, 41.1, 28.8, 44.4], main: ['100'],
    markers: [{ label: 'София', lon: 23.32, lat: 42.7 }, { label: 'Пловдив', lon: 24.75, lat: 42.14 }, { label: 'Варна', lon: 27.91, lat: 43.21 }],
    note: 'About 8 million speakers in Bulgaria, plus communities in Moldova, Ukraine, Spain and Germany. Bulgarian is closely related to Macedonian.',
  },
  sw: {
    view: [28.5, -12, 42.5, 5.5], main: ['834', '404'], partial: ['800', '180', '646', '108'],
    markers: [{ label: 'Dar es Salaam', lon: 39.28, lat: -6.79 }, { label: 'Nairobi', lon: 36.82, lat: -1.29 }, { label: 'Zanzibar', lon: 39.2, lat: -6.16 }, { label: 'Mombasa', lon: 39.67, lat: -4.04 }],
    note: 'Spoken by over 100 million people in East Africa, most as a second language: official in Tanzania, Kenya and Uganda, and widely used in Rwanda, Burundi and eastern DR Congo.',
  },
  he: {
    view: [33.8, 29.3, 36.2, 33.5], main: ['376'],
    markers: [{ label: 'ירושלים Jerusalem', lon: 35.21, lat: 31.77 }, { label: 'תל אביב Tel Aviv', lon: 34.78, lat: 32.08 }, { label: 'חיפה Haifa', lon: 34.99, lat: 32.79 }],
    note: 'About 9 million speakers, mostly in Israel. Modern Hebrew was revived as an everyday language in the 19th and 20th centuries.',
  },
  hi: {
    view: [67, 7, 92, 35.5], main: ['356'],
    markers: [{ label: 'नई दिल्ली New Delhi', lon: 77.21, lat: 28.61 }, { label: 'लखनऊ Lucknow', lon: 80.95, lat: 26.85 }, { label: 'मुंबई Mumbai', lon: 72.88, lat: 19.08 }],
    note: 'Over 600 million speakers including second-language speakers, mainly in northern and central India. Spoken Hindi is very close to Urdu.',
  },
  et: {
    view: [21.6, 57.4, 28.4, 59.8], main: ['233'],
    markers: [{ label: 'Tallinn', lon: 24.75, lat: 59.44 }, { label: 'Tartu', lon: 26.72, lat: 58.38 }, { label: 'Pärnu', lon: 24.5, lat: 58.39 }],
    note: 'About 1.1 million speakers, mostly in Estonia. Estonian is closely related to Finnish.',
  },
  th: {
    view: [97.3, 5.6, 105.7, 20.5], main: ['764'],
    markers: [{ label: 'กรุงเทพ Bangkok', lon: 100.5, lat: 13.76 }, { label: 'เชียงใหม่ Chiang Mai', lon: 98.98, lat: 18.79 }, { label: 'ภูเก็ต Phuket', lon: 98.39, lat: 7.88 }],
    note: 'About 60 million speakers including second-language speakers, mainly in Thailand. Thai is closely related to Lao.',
  },
  tl: {
    view: [116.5, 4.5, 127, 21.2], main: ['608'],
    markers: [{ label: 'Maynila', lon: 120.98, lat: 14.6 }, { label: 'Cebu', lon: 123.89, lat: 10.32 }, { label: 'Davao', lon: 125.61, lat: 7.07 }],
    note: 'About 30 million native speakers and over 50 million second-language speakers in the Philippines, where its standard form Filipino is an official language.',
  },
  is: {
    view: [-24.6, 63.2, -13.4, 66.6], main: ['352'],
    markers: [{ label: 'Reykjavík', lon: -21.94, lat: 64.15 }, { label: 'Akureyri', lon: -18.09, lat: 65.68 }, { label: 'Egilsstaðir', lon: -14.4, lat: 65.27 }],
    note: 'About 350,000 speakers, almost all in Iceland. Icelandic has changed so little that modern speakers can read medieval sagas.',
  },
  fa: {
    view: [44, 25, 75, 40], main: ['364'], partial: ['004', '762'],
    markers: [{ label: 'تهران Tehran', lon: 51.39, lat: 35.69 }, { label: 'اصفهان Isfahan', lon: 51.67, lat: 32.65 }, { label: 'کابل Kabul', lon: 69.17, lat: 34.53 }, { label: 'دوشنبه Dushanbe', lon: 68.78, lat: 38.56 }],
    note: 'About 80 million native speakers: Farsi in Iran, Dari in Afghanistan and Tajik in Tajikistan are forms of the same language.',
  },
  lt: {
    view: [20.8, 53.8, 26.9, 56.5], main: ['440'],
    markers: [{ label: 'Vilnius', lon: 25.28, lat: 54.69 }, { label: 'Kaunas', lon: 23.9, lat: 54.9 }, { label: 'Klaipėda', lon: 21.14, lat: 55.71 }],
    note: 'About 3 million speakers, mostly in Lithuania. Together with Latvian it is one of the two living Baltic languages.',
  },
  sl: {
    view: [13.3, 45.4, 16.7, 46.9], main: ['705'],
    markers: [{ label: 'Ljubljana', lon: 14.51, lat: 46.06 }, { label: 'Maribor', lon: 15.65, lat: 46.56 }, { label: 'Koper', lon: 13.73, lat: 45.55 }],
    note: 'About 2.5 million speakers in Slovenia and neighbouring regions of Italy, Austria and Hungary. Slovenian has around 50 dialects for its size.',
  },
  lv: {
    view: [20.8, 55.6, 28.3, 58.1], main: ['428'],
    markers: [{ label: 'Rīga', lon: 24.11, lat: 56.95 }, { label: 'Daugavpils', lon: 26.53, lat: 55.87 }, { label: 'Liepāja', lon: 21.01, lat: 56.51 }],
    note: 'About 1.5 million native speakers, mostly in Latvia. Latvian and Lithuanian are the two living Baltic languages.',
  },
  sq: {
    view: [18.5, 39.5, 22.5, 43.4], main: ['008', '-99'], partial: ['807'],
    markers: [{ label: 'Tiranë', lon: 19.82, lat: 41.33 }, { label: 'Prishtinë', lon: 21.17, lat: 42.66 }, { label: 'Durrës', lon: 19.44, lat: 41.32 }],
    note: 'About 7 million speakers in Albania, Kosovo and North Macedonia, plus large communities in Italy, Greece, Germany and Switzerland.',
  },
  ur: {
    view: [60.5, 23.5, 78, 37.2], main: ['586'], partial: ['356'],
    markers: [{ label: 'اسلام آباد Islamabad', lon: 73.05, lat: 33.68 }, { label: 'لاہور Lahore', lon: 74.35, lat: 31.55 }, { label: 'کراچی Karachi', lon: 67.01, lat: 24.86 }],
    note: 'National language of Pakistan, with over 230 million speakers including second-language speakers, and a major language in India.',
  },
  mk: {
    view: [20.4, 40.8, 23.1, 42.4], main: ['807'],
    markers: [{ label: 'Скопје', lon: 21.43, lat: 41.99 }, { label: 'Охрид', lon: 20.8, lat: 41.12 }, { label: 'Битола', lon: 21.33, lat: 41.03 }],
    note: 'About 1.6 million speakers in North Macedonia, plus communities in Australia, Germany and Switzerland. Close to Bulgarian.',
  },
  ms: {
    view: [99.5, 0.8, 119.5, 7.5], main: ['458', '096'], partial: ['702'],
    markers: [{ label: 'Kuala Lumpur', lon: 101.69, lat: 3.14 }, { label: 'Pulau Pinang', lon: 100.33, lat: 5.41 }, { label: 'Kota Kinabalu', lon: 116.07, lat: 5.98 }],
    note: 'Spoken by about 30 million people in Malaysia, Brunei and Singapore. Indonesian is a standardised form of the same language.',
  },
  bn: {
    view: [85.8, 20.5, 92.8, 27.3], main: ['050'], partial: ['356'],
    markers: [{ label: 'ঢাকা Dhaka', lon: 90.41, lat: 23.81 }, { label: 'কলকাতা Kolkata', lon: 88.36, lat: 22.57 }, { label: 'চট্টগ্রাম Chittagong', lon: 91.78, lat: 22.36 }],
    note: 'Over 270 million speakers in Bangladesh and the Indian state of West Bengal, one of the most spoken languages in the world.',
  },
  ka: {
    view: [39.8, 41, 46.8, 43.7], main: ['268'],
    markers: [{ label: 'თბილისი Tbilisi', lon: 44.79, lat: 41.72 }, { label: 'ბათუმი Batumi', lon: 41.64, lat: 41.65 }, { label: 'ქუთაისი Kutaisi', lon: 42.7, lat: 42.27 }],
    note: 'About 4 million speakers, mostly in Georgia. Georgian belongs to the Kartvelian family and is related to no other major language.',
  },
  hy: {
    view: [43.3, 38.7, 46.8, 41.4], main: ['051'],
    markers: [{ label: 'Երևան Yerevan', lon: 44.51, lat: 40.18 }, { label: 'Գյումրի Gyumri', lon: 43.85, lat: 40.79 }, { label: 'Սևան Sevan', lon: 45.0, lat: 40.55 }],
    note: 'About 7 million speakers: in Armenia and a large diaspora in Russia, the USA, France and Lebanon. Armenian forms its own branch of the Indo-European family.',
  },
  az: {
    view: [44.6, 38.3, 50.6, 41.95], main: ['031'],
    markers: [{ label: 'Bakı', lon: 49.87, lat: 40.41 }, { label: 'Gəncə', lon: 46.36, lat: 40.68 }, { label: 'Şəki', lon: 47.17, lat: 41.19 }],
    note: 'About 30 million speakers in Azerbaijan and northwestern Iran, where even more Azerbaijanis live than in Azerbaijan itself.',
  },
  kk: {
    view: [46, 40.5, 87.5, 55.5], main: ['398'],
    markers: [{ label: 'Астана', lon: 71.43, lat: 51.13 }, { label: 'Алматы', lon: 76.95, lat: 43.24 }, { label: 'Шымкент', lon: 69.6, lat: 42.32 }],
    note: 'About 13 million speakers in Kazakhstan, plus communities in China, Uzbekistan, Russia and Mongolia.',
  },
  uz: {
    view: [55.5, 37, 73.5, 45.8], main: ['860'],
    markers: [{ label: 'Toshkent', lon: 69.28, lat: 41.31 }, { label: 'Samarqand', lon: 66.96, lat: 39.65 }, { label: 'Buxoro', lon: 64.42, lat: 39.77 }],
    note: 'About 35 million speakers, mostly in Uzbekistan and neighbouring Afghanistan, Tajikistan and Kyrgyzstan: the most spoken Turkic language after Turkish.',
  },
  eo: {
    view: [-10, 35, 40, 60],
    markers: [{ label: 'Białystok (Zamenhof)', lon: 23.16, lat: 53.13 }, { label: 'Boulogne-sur-Mer (1905)', lon: 1.61, lat: 50.73 }],
    note: 'Created in 1887 by L. L. Zamenhof in Białystok. Spoken by an estimated 100,000 to 2 million people worldwide, including a few hundred native speakers.',
  },
  mn: {
    view: [86, 41, 121, 52.5], main: ['496'],
    markers: [{ label: 'Улаанбаатар', lon: 106.92, lat: 47.92 }, { label: 'Эрдэнэт', lon: 104.06, lat: 49.03 }, { label: 'Дархан', lon: 105.95, lat: 49.49 }],
    note: 'About 6 million speakers in Mongolia and in Inner Mongolia (China), where the traditional vertical script is used.',
  },
  am: {
    view: [32, 3, 48.5, 15.5], main: ['231'],
    markers: [{ label: 'አዲስ አበባ', lon: 38.75, lat: 9.03 }, { label: 'ጎንደር', lon: 37.47, lat: 12.6 }, { label: 'ባሕር ዳር', lon: 37.39, lat: 11.59 }],
    note: 'About 57 million speakers, the working language of Ethiopia and the second most spoken Semitic language after Arabic.',
  },
  ky: {
    view: [69, 39, 81, 43.8], main: ['417'],
    markers: [{ label: 'Бишкек', lon: 74.59, lat: 42.87 }, { label: 'Ош', lon: 72.8, lat: 40.53 }, { label: 'Каракол', lon: 78.39, lat: 42.49 }],
    note: 'About 5 million speakers in Kyrgyzstan, plus communities in China, Tajikistan and Uzbekistan.',
  },
  tg: {
    view: [66.5, 36.5, 75.5, 41.2], main: ['762'],
    markers: [{ label: 'Душанбе', lon: 68.79, lat: 38.56 }, { label: 'Хуҷанд', lon: 69.62, lat: 40.28 }, { label: 'Хоруғ', lon: 71.55, lat: 37.49 }],
    note: 'About 9 million speakers in Tajikistan and Uzbekistan (Samarkand, Bukhara). Tajik is a form of Persian written in Cyrillic.',
  },
  ne: {
    view: [79.5, 26, 88.5, 30.8], main: ['524'],
    markers: [{ label: 'काठमाडौं', lon: 85.32, lat: 27.72 }, { label: 'पोखरा', lon: 83.99, lat: 28.21 }, { label: 'विराटनगर', lon: 87.27, lat: 26.45 }],
    note: 'About 32 million speakers in Nepal and in Indian states such as Sikkim, Darjeeling and Assam, plus Bhutan.',
  },
  yo: {
    view: [-1, 4, 15.5, 14.5], main: ['566'],
    markers: [{ label: 'Èkó (Lagos)', lon: 3.38, lat: 6.52 }, { label: 'Ìbàdàn', lon: 3.9, lat: 7.38 }, { label: 'Ilé-Ifẹ̀', lon: 4.56, lat: 7.48 }],
    note: 'About 45 million speakers, mainly in south-western Nigeria and in Benin and Togo; Yoruba culture also lives on in Brazil and Cuba.',
  },
  gl: {
    view: [-10, 41.5, -6.5, 44],
    markers: [{ label: 'Santiago de Compostela', lon: -8.54, lat: 42.88 }, { label: 'A Coruña', lon: -8.41, lat: 43.36 }, { label: 'Vigo', lon: -8.72, lat: 42.24 }],
    note: 'About 2.4 million speakers in Galicia, north-west Spain. Galician and Portuguese grew from the same medieval language.',
  },
  mt: {
    view: [13.9, 35.75, 14.65, 36.12], main: ['470'],
    markers: [{ label: 'Il-Belt Valletta', lon: 14.51, lat: 35.9 }, { label: 'Għawdex', lon: 14.25, lat: 36.04 }, { label: 'L-Imdina', lon: 14.4, lat: 35.89 }],
    note: 'About 520,000 speakers in Malta and in Maltese communities in Australia, Canada and the UK.',
  },
  af: {
    view: [15.5, -35, 33.5, -22], main: ['710', '516'],
    markers: [{ label: 'Kaapstad', lon: 18.42, lat: -33.92 }, { label: 'Pretoria', lon: 28.19, lat: -25.75 }, { label: 'Bloemfontein', lon: 26.21, lat: -29.12 }],
    note: 'About 7 million first-language speakers in South Africa and Namibia, and many more who use it as a second language.',
  },
  lb: {
    view: [5.6, 49.4, 6.6, 50.2], main: ['442'],
    markers: [{ label: 'Lëtzebuerg', lon: 6.13, lat: 49.61 }, { label: 'Esch-Uelzecht', lon: 5.98, lat: 49.5 }, { label: 'Ettelbréck', lon: 6.1, lat: 49.85 }],
    note: 'About 400,000 speakers in Luxembourg and neighbouring parts of Belgium, France and Germany. It became a national language in 1984.',
  },
  zu: {
    view: [26, -31.5, 33.2, -26.5], main: ['710'],
    markers: [{ label: 'eThekwini (Durban)', lon: 31.02, lat: -29.86 }, { label: 'uMgungundlovu', lon: 30.38, lat: -29.6 }, { label: 'eGoli (Johannesburg)', lon: 28.05, lat: -26.2 }],
    note: 'About 14 million first-language speakers, mostly in KwaZulu-Natal, and many more second-language speakers across South Africa.',
  },
  be: {
    view: [23, 51, 33, 56.3], main: ['112'],
    markers: [{ label: 'Мінск', lon: 27.56, lat: 53.9 }, { label: 'Гродна', lon: 23.83, lat: 53.68 }, { label: 'Брэст', lon: 23.69, lat: 52.1 }],
    note: 'About 5 million speakers in Belarus, where it is an official language alongside Russian.',
  },
  fy: {
    view: [4.8, 52.7, 6.5, 53.5],
    markers: [{ label: 'Ljouwert', lon: 5.8, lat: 53.2 }, { label: 'Snits', lon: 5.66, lat: 53.03 }, { label: 'Dokkum', lon: 6.0, lat: 53.33 }],
    note: 'About 450,000 speakers in the province of Fryslân in the Netherlands, where Frisian is an official language next to Dutch.',
  },
  fo: {
    view: [-7.8, 61.3, -6.2, 62.45], main: ['234'],
    markers: [{ label: 'Tórshavn', lon: -6.77, lat: 62.01 }, { label: 'Klaksvík', lon: -6.59, lat: 62.23 }, { label: 'Tvøroyri', lon: -6.81, lat: 61.56 }],
    note: 'About 70,000 speakers on the Faroe Islands and in Denmark.',
  },
  ha: {
    view: [1, 9, 15, 16.5], main: ['566', '562'],
    markers: [{ label: 'Kano', lon: 8.52, lat: 12.0 }, { label: 'Kaduna', lon: 7.44, lat: 10.52 }, { label: 'Niamey', lon: 2.11, lat: 13.51 }],
    note: 'About 50 million first-language speakers in northern Nigeria and Niger, and around 30 million more who use it as a common language across West Africa.',
  },
  so: {
    view: [40.5, -2, 51.5, 12.2], main: ['706'],
    markers: [{ label: 'Muqdisho', lon: 45.34, lat: 2.04 }, { label: 'Hargeysa', lon: 44.06, lat: 9.56 }, { label: 'Kismaayo', lon: 42.54, lat: -0.36 }],
    note: 'About 22 million speakers in Somalia, Djibouti, eastern Ethiopia and north-eastern Kenya, plus a large diaspora.',
  },
  xh: {
    view: [18, -34.8, 30.5, -30], main: ['710'],
    markers: [{ label: 'eKapa (Cape Town)', lon: 18.42, lat: -33.92 }, { label: 'eMonti (East London)', lon: 27.91, lat: -33.02 }, { label: 'eRhini (Makhanda)', lon: 26.53, lat: -33.31 }],
    note: 'About 8 million first-language speakers, mostly in the Eastern Cape and Western Cape of South Africa.',
  },
  mg: {
    view: [42.5, -26, 51, -11.5], main: ['450'],
    markers: [{ label: 'Antananarivo', lon: 47.52, lat: -18.88 }, { label: 'Toamasina', lon: 49.4, lat: -18.15 }, { label: 'Mahajanga', lon: 46.32, lat: -15.72 }],
    note: 'About 25 million speakers in Madagascar. Its closest relatives are spoken in southern Borneo, thousands of kilometres away.',
  },
  jv: {
    view: [105, -9, 115, -5.5], main: ['360'],
    markers: [{ label: 'Yogyakarta', lon: 110.37, lat: -7.8 }, { label: 'Surakarta (Solo)', lon: 110.82, lat: -7.57 }, { label: 'Surabaya', lon: 112.75, lat: -7.25 }],
    note: 'About 80 million speakers, mostly in Central and East Java, Indonesia: the largest language without official national status.',
  },
  ceb: {
    view: [121, 5.5, 127, 12.5], main: ['608'],
    markers: [{ label: 'Sugbo (Cebu)', lon: 123.89, lat: 10.32 }, { label: 'Davao', lon: 125.61, lat: 7.07 }, { label: 'Tagbilaran (Bohol)', lon: 123.85, lat: 9.65 }],
    note: 'About 20 million speakers in the Visayas and Mindanao, Philippines; often called Bisaya.',
  },
  rw: {
    view: [28.7, -2.9, 31, -1], main: ['646'],
    markers: [{ label: 'Kigali', lon: 30.06, lat: -1.95 }, { label: 'Huye', lon: 29.74, lat: -2.6 }, { label: 'Musanze', lon: 29.63, lat: -1.5 }],
    note: 'About 12 million speakers in Rwanda, plus communities in Uganda and the DR Congo; close to Kirundi.',
  },
  ig: {
    view: [5.5, 4.3, 8.8, 7.2], main: ['566'],
    markers: [{ label: 'Enugu', lon: 7.5, lat: 6.45 }, { label: 'Onitsha', lon: 6.79, lat: 6.15 }, { label: 'Owerri', lon: 7.03, lat: 5.48 }],
    note: 'About 30 million speakers, mainly in south-eastern Nigeria.',
  },
  st: {
    view: [26.5, -30.8, 29.6, -28.5], main: ['426'],
    markers: [{ label: 'Maseru', lon: 27.48, lat: -29.31 }, { label: 'Leribe', lon: 28.05, lat: -28.87 }, { label: 'Mafeteng', lon: 27.24, lat: -29.82 }],
    note: 'About 6 million speakers in Lesotho and South Africa (Free State and Gauteng).',
  },
  sn: {
    view: [25, -22.5, 33.2, -15.5], main: ['716'],
    markers: [{ label: 'Harare', lon: 31.05, lat: -17.83 }, { label: 'Mutare', lon: 32.67, lat: -18.97 }, { label: 'Masvingo', lon: 30.83, lat: -20.07 }],
    note: 'About 15 million speakers, mostly in Zimbabwe and parts of Mozambique.',
  },
  om: {
    view: [34, 3.5, 43.5, 10.5], main: ['231'],
    markers: [{ label: 'Finfinnee (Addis Ababa)', lon: 38.75, lat: 9.03 }, { label: 'Adaamaa', lon: 39.27, lat: 8.54 }, { label: 'Jimmaa', lon: 36.83, lat: 7.67 }],
    note: 'About 40 million speakers, mostly in the Oromia region of Ethiopia and in northern Kenya.',
  },
  tn: {
    view: [19.5, -27, 29.5, -17.5], main: ['072'],
    markers: [{ label: 'Gaborone', lon: 25.91, lat: -24.65 }, { label: 'Francistown', lon: 27.51, lat: -21.17 }, { label: 'Maun', lon: 23.42, lat: -19.98 }],
    note: 'About 8 million speakers in Botswana and South Africa (North West province).',
  },
  wo: {
    view: [-17.7, 12.2, -11.3, 16.8], main: ['686'],
    markers: [{ label: 'Ndakaaru (Dakar)', lon: -17.45, lat: 14.69 }, { label: 'Tuubaa (Touba)', lon: -15.88, lat: 14.86 }, { label: 'Saint-Louis', lon: -16.49, lat: 16.03 }],
    note: 'About 12 million first-language speakers in Senegal, The Gambia and Mauritania, and many more who use it as a common language.',
  },
  ht: {
    view: [-74.6, 17.9, -71.5, 20.2], main: ['332'],
    markers: [{ label: 'Pòtoprens', lon: -72.34, lat: 18.54 }, { label: 'Okap', lon: -72.2, lat: 19.76 }, { label: 'Jakmèl', lon: -72.53, lat: 18.23 }],
    note: 'About 12 million speakers in Haiti and large communities in the USA, Canada and the Dominican Republic.',
  },
  sm: {
    view: [-172.9, -14.2, -171.3, -13.3], main: ['882'],
    markers: [{ label: 'Apia', lon: -171.77, lat: -13.83 }, { label: 'Salelologa (Savai’i)', lon: -172.33, lat: -13.73 }],
    note: 'About 500,000 speakers in Samoa, American Samoa, New Zealand and Australia.',
  },
  ln: {
    view: [12, -7, 26, 4.5], main: ['180', '178'],
    markers: [{ label: 'Kinshasa', lon: 15.31, lat: -4.33 }, { label: 'Brazzaville', lon: 15.28, lat: -4.27 }, { label: 'Mbandaka', lon: 18.26, lat: 0.05 }],
    note: 'About 40 million speakers, as a first or common language, in the DR Congo and the Republic of the Congo.',
  },
  tw: {
    view: [-3.4, 4.6, 1.3, 9.2], main: ['288'],
    markers: [{ label: 'Kumase', lon: -1.62, lat: 6.69 }, { label: 'Accra', lon: -0.19, lat: 5.6 }, { label: 'Koforidua', lon: -0.26, lat: 6.09 }],
    note: 'About 18 million speakers of Twi, the most widely spoken form of Akan, in southern and central Ghana.',
  },
  tpi: {
    view: [140.5, -11.8, 156.5, -1], main: ['598'],
    markers: [{ label: 'Pot Mosbi', lon: 147.18, lat: -9.44 }, { label: 'Lae', lon: 147.0, lat: -6.72 }, { label: 'Madang', lon: 145.79, lat: -5.22 }],
    note: 'Used by about 4 million people across Papua New Guinea as a common language, and the first language of a growing number of them.',
  },
  fj: {
    view: [176.8, -19.3, 180.2, -16], main: ['242'],
    markers: [{ label: 'Suva', lon: 178.44, lat: -18.14 }, { label: 'Nadi', lon: 177.44, lat: -17.8 }, { label: 'Lautoka', lon: 177.45, lat: -17.61 }],
    note: 'About 450,000 first-language speakers in Fiji and around 200,000 more who speak it as a second language.',
  },
  ilo: {
    view: [119.5, 15.5, 122.5, 19], main: ['608'],
    markers: [{ label: 'Laoag', lon: 120.59, lat: 18.2 }, { label: 'Vigan', lon: 120.39, lat: 17.57 }, { label: 'San Fernando (La Union)', lon: 120.32, lat: 16.62 }],
    note: 'About 8 million first-language speakers in northern Luzon, Philippines, and a common language for many more there.',
  },
  bm: {
    view: [-12.5, 10, -2.5, 16.5], main: ['466'],
    markers: [{ label: 'Bamako', lon: -8.0, lat: 12.64 }, { label: 'Segu (Ségou)', lon: -6.26, lat: 13.43 }, { label: 'Sikasso', lon: -5.67, lat: 11.32 }],
    note: 'About 4 million first-language speakers and some 10 million more who use it as a common language in Mali.',
  },
  to: {
    view: [-176, -22, -173.5, -18.4], main: ['776'],
    markers: [{ label: 'Nuku’alofa', lon: -175.2, lat: -21.14 }, { label: 'Neiafu (Vava’u)', lon: -173.98, lat: -18.65 }],
    note: 'About 200,000 speakers in Tonga and in communities in New Zealand, Australia and the USA.',
  },
  ny: {
    view: [30, -17.3, 36.2, -9.3], main: ['454'],
    markers: [{ label: 'Lilongwe', lon: 33.79, lat: -13.97 }, { label: 'Blantyre', lon: 35.01, lat: -15.79 }, { label: 'Mzuzu', lon: 34.02, lat: -11.46 }],
    note: 'About 12 million first-language speakers in Malawi, Zambia and Mozambique, and many more who use it as a common language.',
  },
  lg: {
    view: [29.5, -1.5, 34, 2], main: ['800'],
    markers: [{ label: 'Kampala', lon: 32.58, lat: 0.35 }, { label: 'Jinja', lon: 33.2, lat: 0.44 }, { label: 'Masaka', lon: 31.73, lat: -0.33 }],
    note: 'About 6 million first-language speakers in central Uganda and some 10 million more who speak it as a second language.',
  },
  tet: {
    view: [124, -9.6, 127.4, -8.1], main: ['626'],
    markers: [{ label: 'Dili', lon: 125.57, lat: -8.56 }, { label: 'Baucau', lon: 126.45, lat: -8.47 }, { label: 'Ermera', lon: 125.4, lat: -8.75 }],
    note: 'About 1 million speakers in Timor-Leste, where it is an official language alongside Portuguese.',
  },
  su: {
    view: [105, -8, 109, -5.8], main: ['360'],
    markers: [{ label: 'Bandung', lon: 107.61, lat: -6.91 }, { label: 'Bogor', lon: 106.8, lat: -6.6 }, { label: 'Tasikmalaya', lon: 108.22, lat: -7.33 }],
    note: 'About 40 million speakers, mostly in West Java and Banten, Indonesia.',
  },
  rn: {
    view: [28.9, -4.5, 30.9, -2.3], main: ['108'],
    markers: [{ label: 'Gitega', lon: 29.92, lat: -3.43 }, { label: 'Bujumbura', lon: 29.36, lat: -3.38 }, { label: 'Ngozi', lon: 29.83, lat: -2.91 }],
    note: 'About 12 million speakers in Burundi and neighbouring Tanzania and the DR Congo.',
  },
  ee: {
    view: [-0.5, 5.6, 2, 8.5], main: ['768', '288'],
    markers: [{ label: 'Lomé', lon: 1.22, lat: 6.13 }, { label: 'Ho', lon: 0.47, lat: 6.6 }, { label: 'Kpalimé', lon: 0.63, lat: 6.9 }],
    note: 'About 7 million speakers in southern Togo and the Volta region of Ghana.',
  },
  tt: {
    view: [44, 52.5, 56, 57.5],
    markers: [{ label: 'Казан', lon: 49.12, lat: 55.79 }, { label: 'Чаллы', lon: 52.4, lat: 55.74 }, { label: 'Түбән Кама', lon: 51.82, lat: 55.64 }],
    note: 'About 5 million speakers, mainly in Tatarstan and neighbouring regions of Russia.',
  },
  ts: {
    view: [29, -27, 35.5, -22], main: ['710', '508'],
    markers: [{ label: 'Giyani', lon: 30.72, lat: -23.31 }, { label: 'Tzaneen', lon: 30.16, lat: -23.83 }, { label: 'Maputo', lon: 32.57, lat: -25.97 }],
    note: 'About 4 million speakers in South Africa (Limpopo, Mpumalanga) and southern Mozambique.',
  },
  lad: {
    view: [-10, 30, 36, 45],
    markers: [{ label: 'Istanbul', lon: 28.98, lat: 41.01 }, { label: 'Thessaloniki', lon: 22.94, lat: 40.64 }, { label: 'Toledo (1492)', lon: -4.03, lat: 39.86 }],
    note: 'Spoken by Sephardic Jewish communities around the Mediterranean since 1492; today perhaps 100,000 speakers, many in Israel and Turkey. Listed by UNESCO as endangered.',
  },
  tk: {
    view: [52, 35, 67, 43], main: ['795'],
    markers: [{ label: 'Aşgabat', lon: 58.38, lat: 37.95 }, { label: 'Türkmenabat', lon: 63.58, lat: 39.07 }, { label: 'Mary', lon: 61.83, lat: 37.6 }],
    note: 'About 7 million speakers in Turkmenistan and neighbouring Iran and Afghanistan.',
  },
  ba: {
    view: [52, 51, 60.5, 56.6],
    markers: [{ label: 'Өфө', lon: 55.97, lat: 54.73 }, { label: 'Стәрлетамаҡ', lon: 55.94, lat: 53.63 }, { label: 'Салауат', lon: 55.92, lat: 53.36 }],
    note: 'About 1.2 million speakers, mainly in Bashkortostan, Russia.',
  },
  nso: {
    view: [27, -26.5, 32, -22.3], main: ['710'],
    markers: [{ label: 'Polokwane', lon: 29.45, lat: -23.9 }, { label: 'Tzaneen', lon: 30.16, lat: -23.83 }, { label: 'Lebowakgomo', lon: 29.5, lat: -24.2 }],
    note: 'About 5 million first-language speakers, mainly in Limpopo, South Africa.',
  },
  ku: {
    view: [36, 34, 46.5, 40.5],
    markers: [{ label: 'Amed (Diyarbakır)', lon: 40.22, lat: 37.91 }, { label: 'Duhok', lon: 42.99, lat: 36.87 }, { label: 'Qamişlo', lon: 41.23, lat: 37.05 }],
    note: 'About 15 million speakers of Kurmanji, the most widely spoken form of Kurdish, in south-eastern Turkey, northern Syria, northern Iraq and north-western Iran, plus a large diaspora in Germany.',
  },
  scn: {
    view: [12, 36.5, 15.8, 38.4],
    markers: [{ label: 'Palermu', lon: 13.36, lat: 38.12 }, { label: 'Catania', lon: 15.09, lat: 37.5 }, { label: 'Missina', lon: 15.55, lat: 38.19 }],
    note: 'About 4 to 5 million speakers in Sicily and southern Calabria, plus emigrant communities in the Americas and Australia.',
  },
  vec: {
    view: [10.5, 44.8, 13.5, 46.6],
    markers: [{ label: 'Venessia', lon: 12.33, lat: 45.44 }, { label: 'Padova', lon: 11.88, lat: 45.41 }, { label: 'Verona', lon: 10.99, lat: 45.44 }],
    note: 'About 4 million speakers in the Veneto region of Italy and nearby areas, and in Venetian communities in Brazil (Talian).',
  },
  mr: {
    view: [72, 15.5, 81, 22.2], main: ['356'],
    markers: [{ label: 'मुंबई', lon: 72.88, lat: 19.08 }, { label: 'पुणे', lon: 73.86, lat: 18.52 }, { label: 'नागपूर', lon: 79.09, lat: 21.15 }],
    note: 'About 83 million first-language speakers, mainly in Maharashtra, India.',
  },
  pa: {
    view: [70, 28.5, 77.5, 33], main: ['356', '586'],
    markers: [{ label: 'ਅੰਮ੍ਰਿਤਸਰ', lon: 74.87, lat: 31.63 }, { label: 'ਲੁਧਿਆਣਾ', lon: 75.86, lat: 30.9 }, { label: 'Lahore', lon: 74.35, lat: 31.55 }],
    note: 'About 120 million speakers in Indian and Pakistani Punjab, plus large communities in the UK and Canada.',
  },
  ta: {
    view: [76, 6, 82, 13.6], main: ['356', '144'],
    markers: [{ label: 'சென்னை', lon: 80.27, lat: 13.08 }, { label: 'மதுரை', lon: 78.12, lat: 9.93 }, { label: 'யாழ்ப்பாணம்', lon: 80.01, lat: 9.66 }],
    note: 'About 80 million speakers in Tamil Nadu (India), northern and eastern Sri Lanka, Singapore and Malaysia.',
  },
  gu: {
    view: [68, 20, 74.6, 24.8], main: ['356'],
    markers: [{ label: 'અમદાવાદ', lon: 72.57, lat: 23.02 }, { label: 'સુરત', lon: 72.83, lat: 21.17 }, { label: 'વડોદરા', lon: 73.18, lat: 22.31 }],
    note: 'About 57 million speakers in Gujarat, India, and large communities in East Africa, the UK and North America.',
  },
  te: {
    view: [76.5, 12.5, 85, 19.9], main: ['356'],
    markers: [{ label: 'హైదరాబాద్', lon: 78.47, lat: 17.39 }, { label: 'విశాఖపట్నం', lon: 83.22, lat: 17.69 }, { label: 'విజయవాడ', lon: 80.65, lat: 16.51 }],
    note: 'About 83 million first-language speakers in Andhra Pradesh and Telangana, India.',
  },
  kn: {
    view: [74, 11.5, 78.6, 18.5], main: ['356'],
    markers: [{ label: 'ಬೆಂಗಳೂರು', lon: 77.59, lat: 12.97 }, { label: 'ಮೈಸೂರು', lon: 76.64, lat: 12.3 }, { label: 'ಹುಬ್ಬಳ್ಳಿ', lon: 75.12, lat: 15.36 }],
    note: 'About 44 million first-language speakers, mainly in Karnataka, India.',
  },
  ml: {
    view: [74.5, 8, 77.6, 12.9], main: ['356'],
    markers: [{ label: 'തിരുവനന്തപുരം', lon: 76.94, lat: 8.52 }, { label: 'കൊച്ചി', lon: 76.27, lat: 9.93 }, { label: 'കോഴിക്കോട്', lon: 75.78, lat: 11.26 }],
    note: 'About 37 million speakers in Kerala and Lakshadweep, India, and large communities in the Gulf states.',
  },
  hil: {
    view: [121.5, 9, 124, 11.9], main: ['608'],
    markers: [{ label: 'Iloilo', lon: 122.56, lat: 10.72 }, { label: 'Bacolod', lon: 122.95, lat: 10.68 }, { label: 'Roxas', lon: 122.75, lat: 11.59 }],
    note: 'About 9 million speakers in Western Visayas (Panay and Negros) and parts of Mindanao, Philippines.',
  },
  ss: {
    view: [30.7, -27.4, 32.2, -25.7], main: ['748'],
    markers: [{ label: 'Mbabane', lon: 31.14, lat: -26.31 }, { label: 'Manzini', lon: 31.38, lat: -26.49 }, { label: 'Lobamba', lon: 31.2, lat: -26.45 }],
    note: 'About 2.5 million speakers in Eswatini and the neighbouring Mpumalanga province of South Africa.',
  },
  lo: {
    view: [100, 13.8, 107.8, 22.6], main: ['418'],
    markers: [{ label: 'ວຽງຈັນ', lon: 102.63, lat: 17.97 }, { label: 'ຫຼວງພະບາງ', lon: 102.13, lat: 19.89 }, { label: 'ປາກເຊ', lon: 105.78, lat: 15.12 }],
    note: 'About 7 million speakers in Laos and more than 20 million speakers of closely related Isan in north-eastern Thailand.',
  },
  km: {
    view: [102.2, 10.3, 107.7, 14.7], main: ['116'],
    markers: [{ label: 'ភ្នំពេញ', lon: 104.92, lat: 11.56 }, { label: 'សៀមរាប', lon: 103.86, lat: 13.36 }, { label: 'បាត់ដំបង', lon: 103.2, lat: 13.1 }],
    note: 'About 17 million speakers in Cambodia and communities in Thailand and Vietnam.',
  },
  my: {
    view: [92, 9.5, 101.5, 28.6], main: ['104'],
    markers: [{ label: 'ရန်ကုန်', lon: 96.16, lat: 16.87 }, { label: 'မန္တလေး', lon: 96.08, lat: 21.98 }, { label: 'နေပြည်တော်', lon: 96.13, lat: 19.75 }],
    note: 'About 33 million first-language speakers and 10 million more second-language speakers in Myanmar.',
  },
  si: {
    view: [79.5, 5.8, 82, 9.9], main: ['144'],
    markers: [{ label: 'කොළඹ', lon: 79.86, lat: 6.93 }, { label: 'මහනුවර', lon: 80.64, lat: 7.29 }, { label: 'ගාල්ල', lon: 80.22, lat: 6.05 }],
    note: 'About 17 million first-language speakers in Sri Lanka.',
  },
  or: {
    view: [81.3, 17.7, 87.6, 22.6], main: ['356'],
    markers: [{ label: 'ଭୁବନେଶ୍ୱର', lon: 85.82, lat: 20.3 }, { label: 'କଟକ', lon: 85.88, lat: 20.46 }, { label: 'ପୁରୀ', lon: 85.83, lat: 19.81 }],
    note: 'About 38 million speakers, mainly in Odisha on India’s east coast.',
  },
  as: {
    view: [89.5, 24, 96.2, 28], main: ['356'],
    markers: [{ label: 'গুৱাহাটী', lon: 91.74, lat: 26.14 }, { label: 'ডিব্ৰুগড়', lon: 94.91, lat: 27.47 }, { label: 'শিৱসাগৰ', lon: 94.64, lat: 26.98 }],
    note: 'About 15 million first-language speakers in Assam, north-east India, and a common language for many more there.',
  },
  pap: {
    view: [-70.2, 11.9, -68, 12.7],
    markers: [{ label: 'Willemstad', lon: -68.93, lat: 12.11 }, { label: 'Oranjestad', lon: -70.03, lat: 12.52 }, { label: 'Kralendijk', lon: -68.27, lat: 12.15 }],
    note: 'About 330,000 speakers on Curaçao, Aruba and Bonaire, and in the Netherlands.',
  },
  bi: {
    view: [166, -20.5, 170.5, -13],
    markers: [{ label: 'Port Vila', lon: 168.32, lat: -17.73 }, { label: 'Luganville', lon: 167.17, lat: -15.51 }, { label: 'Tanna', lon: 169.3, lat: -19.5 }],
    note: 'The national language of Vanuatu, a shared language for about 300,000 people.',
  },
  sco: {
    view: [-6.5, 54.6, -1.5, 58],
    markers: [{ label: 'Glesga', lon: -4.25, lat: 55.86 }, { label: 'Embra', lon: -3.19, lat: 55.95 }, { label: 'Aiberdeen', lon: -2.1, lat: 57.15 }],
    note: 'About 1.5 million people said they speak Scots in the 2011 census, mainly in Lowland Scotland and Ulster.',
  },
  tok: {
    view: [-90, 35, -65, 52],
    markers: [{ label: 'Toronto (Sonja Lang)', lon: -79.38, lat: 43.65 }],
    note: 'Created by the Canadian linguist Sonja Lang and first published online in 2001. Learned by a worldwide online community of thousands of speakers.',
  },
  ty: {
    view: [-152.5, -18.2, -148.5, -16],
    markers: [{ label: 'Pape’ete', lon: -149.57, lat: -17.54 }, { label: 'Mo’orea', lon: -149.83, lat: -17.53 }, { label: 'Ra’iātea', lon: -151.44, lat: -16.83 }],
    note: 'About 70,000 speakers in French Polynesia, most on Tahiti and the Society Islands.',
  },
  ay: {
    view: [-71.5, -20, -66, -14],
    markers: [{ label: 'La Paz', lon: -68.15, lat: -16.5 }, { label: 'El Alto', lon: -68.19, lat: -16.51 }, { label: 'Oruro', lon: -67.11, lat: -17.97 }],
    note: 'About 2 million speakers around Lake Titicaca in Bolivia, Peru and Chile.',
  },
  ia: {
    view: [-80, 30, 20, 60],
    markers: [{ label: 'New York (IALA, 1951)', lon: -74.0, lat: 40.71 }],
    note: 'Published in 1951 by the International Auxiliary Language Association. Built from words shared by English, French, Italian, Spanish and Portuguese; used by a small international community.',
  },
  cha: {
    view: [144, 13, 146.5, 15.5],
    markers: [{ label: 'Hagåtña', lon: 144.75, lat: 13.47 }, { label: 'Saipan', lon: 145.75, lat: 15.18 }, { label: 'Luta (Rota)', lon: 145.2, lat: 14.15 }],
    note: 'About 50,000 speakers on Guam and the Northern Mariana Islands, and in the United States.',
  },
  pdt: {
    view: [-115, -30, -50, 55],
    markers: [{ label: 'Winnipeg', lon: -97.14, lat: 49.9 }, { label: 'Cuauhtémoc', lon: -106.86, lat: 28.41 }, { label: 'Filadelfia (Paraguay)', lon: -60.03, lat: -22.35 }],
    note: 'About 400,000 speakers in Mennonite communities in the Americas, plus many in Germany.',
  },
  ckb: {
    view: [42, 33.5, 48, 37.5],
    markers: [{ label: 'هەولێر', lon: 44.01, lat: 36.19 }, { label: 'سلێمانی', lon: 45.43, lat: 35.56 }, { label: 'سنە', lon: 47, lat: 35.31 }],
    note: 'About 6 million speakers in Iraqi Kurdistan and western Iran.',
  },
  ps: {
    view: [60, 29, 74, 37],
    markers: [{ label: 'کابل', lon: 69.17, lat: 34.53 }, { label: 'کندهار', lon: 65.71, lat: 31.61 }, { label: 'پېښور', lon: 71.58, lat: 34.01 }],
    note: 'About 50 million speakers in Afghanistan and Pakistan.',
  },
  ug: {
    view: [73, 35, 96, 49],
    markers: [{ label: 'ئۈرۈمچى', lon: 87.62, lat: 43.83 }, { label: 'قەشقەر', lon: 75.99, lat: 39.47 }, { label: 'غۇلجا', lon: 81.32, lat: 43.92 }],
    note: 'About 10 million speakers, mainly in Xinjiang in north-west China, and in Kazakhstan and Kyrgyzstan.',
  },
  hmn: {
    view: [98, 17, 108, 25],
    markers: [{ label: 'Luang Prabang', lon: 102.13, lat: 19.89 }, { label: 'Sa Pa', lon: 103.84, lat: 22.34 }, { label: 'Chiang Mai', lon: 98.99, lat: 18.79 }],
    note: 'About 4 million speakers in China, Vietnam, Laos and Thailand, and large communities in the United States, France and Australia.',
  },
  srn: {
    view: [-58.2, 1.8, -53.8, 6.2],
    markers: [{ label: 'Paramaribo', lon: -55.2, lat: 5.85 }, { label: 'Nieuw Nickerie', lon: -56.98, lat: 5.95 }, { label: 'Albina', lon: -54.05, lat: 5.5 }],
    note: 'The shared language of Suriname, spoken by most of its 600,000 people and in the Netherlands.',
  },
  mfe: {
    view: [57.2, -20.6, 57.9, -19.9],
    markers: [{ label: 'Port-Louis', lon: 57.5, lat: -20.16 }, { label: 'Curepipe', lon: 57.52, lat: -20.32 }, { label: 'Grand-Baie', lon: 57.58, lat: -20.01 }],
    note: 'The first language of most of the 1.3 million people of Mauritius.',
  },
  pcm: {
    view: [2.5, 4, 14.8, 14],
    markers: [{ label: 'Lagos', lon: 3.38, lat: 6.52 }, { label: 'Port Harcourt', lon: 7.01, lat: 4.82 }, { label: 'Abuja', lon: 7.49, lat: 9.06 }],
    note: 'Used by more than 100 million people across Nigeria, many of them as a second language.',
  },
  kri: {
    view: [-13.4, 6.9, -10.2, 10],
    markers: [{ label: 'Fritɔŋ', lon: -13.23, lat: 8.48 }, { label: 'Bo', lon: -11.74, lat: 7.96 }, { label: 'Makeni', lon: -12.04, lat: 8.88 }],
    note: 'The shared language of Sierra Leone, spoken by about 90 percent of its people.',
  },
  kea: {
    view: [-25.5, 14.7, -22.5, 17.3],
    markers: [{ label: 'Praia', lon: -23.51, lat: 14.93 }, { label: 'Mindelo', lon: -24.99, lat: 16.88 }, { label: 'Santa Maria', lon: -22.9, lat: 16.6 }],
    note: 'The first language of almost all of Cape Verde’s half a million people and of the large diaspora in Portugal and the United States.',
  },
  yue: {
    view: [109, 21, 117, 25.5],
    markers: [{ label: '廣州', lon: 113.26, lat: 23.13 }, { label: '香港', lon: 114.17, lat: 22.32 }, { label: '澳門', lon: 113.54, lat: 22.2 }],
    note: 'About 85 million speakers in Guangdong, Guangxi, Hong Kong and Macau, and in Chinese communities worldwide.',
  },
  rom: {
    view: [12, 40, 30, 50],
    markers: [{ label: 'Beograd', lon: 20.46, lat: 44.79 }, { label: 'Budapešta', lon: 19.04, lat: 47.5 }, { label: 'Skopje', lon: 21.43, lat: 42.0 }],
    note: 'Spoken by several million Roma across Europe, with the largest communities in the Balkans, Romania, Hungary and Slovakia.',
  },
  crs: {
    view: [55, -5, 56.2, -4],
    markers: [{ label: 'Victoria', lon: 55.45, lat: -4.62 }, { label: 'Praslin', lon: 55.73, lat: -4.33 }, { label: 'La Digue', lon: 55.84, lat: -4.36 }],
    note: 'The national language of the Seychelles, spoken by almost all of its 100,000 people.',
  },
  jam: {
    view: [-78.5, 17.6, -76, 18.6],
    markers: [{ label: 'Kingston', lon: -76.79, lat: 18.0 }, { label: 'Montego Bay', lon: -77.92, lat: 18.47 }, { label: 'Ocho Rios', lon: -77.1, lat: 18.41 }],
    note: 'The everyday language of most of Jamaica’s 2.8 million people and of the large diaspora in the UK, the US and Canada.',
  },
  hwc: {
    view: [-160.5, 18.8, -154.6, 22.4],
    markers: [{ label: 'Honolulu', lon: -157.86, lat: 21.31 }, { label: 'Hilo', lon: -155.09, lat: 19.72 }, { label: 'Kahului', lon: -156.47, lat: 20.89 }],
    note: 'Spoken by about 600,000 people in Hawai‘i, many of whom also speak standard English.',
  },
  nan: {
    view: [119.8, 21.8, 122.2, 25.4],
    markers: [{ label: 'Tâi-pak', lon: 121.56, lat: 25.04 }, { label: 'Tâi-lâm', lon: 120.21, lat: 22.99 }, { label: 'Ko-hiông', lon: 120.31, lat: 22.63 }],
    note: 'Spoken by about 15 million people in Taiwan; closely related Hokkien is spoken in Fujian and across Southeast Asia.',
  },
  io: {
    view: [-5, 40, 20, 55],
    markers: [{ label: 'Paris (Délégation, 1907)', lon: 2.35, lat: 48.86 }],
    note: 'Created in 1907 by a committee in Paris as a reformed Esperanto; today used by a small international community.',
  },
  isv: {
    view: [12, 40, 40, 58],
    markers: [{ label: 'Praha', lon: 14.42, lat: 50.08 }, { label: 'Warszawa', lon: 21.01, lat: 52.23 }, { label: 'Beograd', lon: 20.46, lat: 44.79 }],
    note: 'A modern zonal language for the roughly 300 million speakers of Slavic languages, used by an online community.',
  },
  crh: {
    view: [32.4, 44.3, 36.7, 46.2],
    markers: [{ label: 'Aqmescit', lon: 34.1, lat: 44.95 }, { label: 'Bağçasaray', lon: 33.86, lat: 44.75 }, { label: 'Kezlev', lon: 33.37, lat: 45.2 }],
    note: 'Spoken by about 300,000 people in Crimea and by communities in Turkey, Uzbekistan and Romania; listed as endangered.',
  },
  ko: {
    view: [124.5, 33, 131, 38.8], main: ['410'], partial: ['408'],
    markers: [{ label: '서울 Seoul', lon: 126.98, lat: 37.57 }, { label: '부산 Busan', lon: 129.08, lat: 35.18 }, { label: '평양 Pyongyang', lon: 125.75, lat: 39.02 }],
    note: 'About 80 million speakers in South and North Korea, plus large communities in China, the USA and Japan.',
  },
  fi: {
    view: [19.5, 59.6, 31.6, 70.1], main: ['246'],
    markers: [{ label: 'Helsinki', lon: 24.94, lat: 60.17 }, { label: 'Tampere', lon: 23.76, lat: 61.5 }, { label: 'Oulu', lon: 25.47, lat: 65.01 }],
    note: 'About 5 million speakers in Finland, plus communities in Sweden. Finnish is related to Estonian, and distantly to Hungarian.',
  },
  hu: {
    view: [16, 45.6, 23, 48.7], main: ['348'],
    markers: [{ label: 'Budapest', lon: 19.04, lat: 47.5 }, { label: 'Debrecen', lon: 21.63, lat: 47.53 }, { label: 'Szeged', lon: 20.15, lat: 46.25 }],
    note: 'About 13 million speakers in Hungary and in Hungarian communities of Romania, Slovakia, Serbia and Ukraine.',
  },
  da: {
    view: [7.8, 54.4, 13.2, 57.9], main: ['208'],
    markers: [{ label: 'København', lon: 12.57, lat: 55.68 }, { label: 'Aarhus', lon: 10.2, lat: 56.16 }, { label: 'Odense', lon: 10.39, lat: 55.4 }],
    note: 'About 6 million speakers in Denmark, plus communities in Greenland, the Faroe Islands and Southern Schleswig in Germany. Danes, Swedes and Norwegians understand each other in writing.',
  },
  ro: {
    view: [20, 43.4, 30.5, 48.5], main: ['642', '498'],
    markers: [{ label: 'București', lon: 26.1, lat: 44.43 }, { label: 'Cluj-Napoca', lon: 23.6, lat: 46.77 }, { label: 'Iași', lon: 27.6, lat: 47.16 }, { label: 'Chișinău', lon: 28.86, lat: 47.01 }],
    note: 'About 24 million native speakers in Romania and Moldova, plus large communities in Italy, Spain and Germany.',
  },
  cs: {
    view: [11.9, 48.4, 19.1, 51.2], main: ['203'],
    markers: [{ label: 'Praha', lon: 14.42, lat: 50.08 }, { label: 'Brno', lon: 16.61, lat: 49.2 }, { label: 'Ostrava', lon: 18.29, lat: 49.83 }],
    note: 'About 10 million native speakers in Czechia, plus communities in Slovakia, Austria and North America. Czechs and Slovaks understand each other easily.',
  },
  uk: {
    view: [21.9, 44.2, 40.4, 52.5], main: ['804'],
    markers: [{ label: 'Kyiv', lon: 30.52, lat: 50.45 }, { label: 'Lviv', lon: 24.03, lat: 49.84 }, { label: 'Odesa', lon: 30.72, lat: 46.48 }, { label: 'Kharkiv', lon: 36.23, lat: 49.99 }],
    note: 'Over 30 million speakers, mostly in Ukraine, with large communities in Poland, Germany, Canada and the USA.',
  },
  sk: {
    view: [16.2, 47.3, 23.2, 50], main: ['703'],
    markers: [{ label: 'Bratislava', lon: 17.11, lat: 48.15 }, { label: 'Košice', lon: 21.26, lat: 48.72 }, { label: 'Žilina', lon: 18.74, lat: 49.22 }],
    note: 'About 5 million native speakers in Slovakia, plus communities in Czechia, Hungary, Serbia and North America. Slovaks and Czechs understand each other easily.',
  },
  no: {
    view: [3, 57.5, 32, 71.5], main: ['578'],
    markers: [{ label: 'Oslo', lon: 10.75, lat: 59.91 }, { label: 'Bergen', lon: 5.32, lat: 60.39 }, { label: 'Trondheim', lon: 10.4, lat: 63.43 }],
    note: 'About 5 million people speak Norwegian in Norway, written as Bokmål or Nynorsk.',
  },
  // Endangered and small languages (added 2026-12).
  lld: {
    regions: [{ lon: 11.8, lat: 46.55, r: 0.22 }],
    view: [10.6, 45.9, 13, 47.1], partial: ['380'],
    markers: [{ label: 'Urtijëi', lon: 11.67, lat: 46.58 }, { label: 'Anpezo', lon: 12.14, lat: 46.54 }],
    note: 'About 30,000 people speak Ladin in five valleys of the Dolomites.',
  },
  fur: {
    regions: [{ lon: 13.1, lat: 46.1, r: 0.45 }],
    view: [11.8, 45.4, 14.2, 46.8], partial: ['380'],
    markers: [{ label: 'Udin', lon: 13.24, lat: 46.06 }],
    note: 'Around 400,000–600,000 people speak Friulian in Friuli, north-eastern Italy.',
  },
  wae: {
    regions: [{ lon: 9.84, lat: 46.8, r: 0.12 }, { lon: 8.49, lat: 46.32, r: 0.06 }, { lon: 7.83, lat: 45.8, r: 0.08 }, { lon: 7.97, lat: 45.97, r: 0.06 }, { lon: 10.17, lat: 47.33, r: 0.08 }, { lon: 9.17, lat: 46.62, r: 0.06 }],
    view: [6.8, 45.5, 10.8, 47.6], partial: ['756', '380', '040'],
    markers: [{ label: 'Davos', lon: 9.84, lat: 46.8 }, { label: 'Bosco Gurin', lon: 8.49, lat: 46.32 }, { label: 'Gressoney', lon: 7.83, lat: 45.8 }],
    note: 'Walser German lives on in scattered mountain villages of Switzerland, Italy, Austria and Liechtenstein.',
  },
  frp: {
    regions: [{ lon: 7.35, lat: 45.73, r: 0.3 }, { lon: 7.5, lat: 46.15, r: 0.2 }, { lon: 6.4, lat: 45.6, r: 0.5 }, { lon: 7.1, lat: 46.65, r: 0.18 }],
    view: [4.5, 44.8, 8.2, 47.2], partial: ['250', '756', '380'],
    markers: [{ label: 'Aoste', lon: 7.32, lat: 45.74 }, { label: 'Evolène', lon: 7.49, lat: 46.11 }],
    note: 'Franco-Provençal (patois) survives mainly in the Aosta Valley and in a few villages of Savoy and the Swiss Romandy.',
  },
  als: {
    regions: [{ lon: 7.5, lat: 48.3, r: 0.6 }],
    view: [5.5, 47.2, 9, 49.3], partial: ['250'],
    markers: [{ label: 'Strossburi', lon: 7.75, lat: 48.58 }, { label: 'Milhüse', lon: 7.34, lat: 47.75 }],
    note: 'Alsatian is spoken in Alsace in north-eastern France, mostly by older people.',
  },
  frr: {
    regions: [{ lon: 8.75, lat: 54.6, r: 0.3 }, { lon: 8.3, lat: 54.9, r: 0.12 }, { lon: 7.73, lat: 53.07, r: 0.08 }],
    view: [5.5, 52.5, 10, 55.3], partial: ['276'],
    markers: [{ label: 'Sylt', lon: 8.32, lat: 54.9 }, { label: 'Saterland', lon: 7.73, lat: 53.07 }],
    note: 'North Frisian (about 8,000 speakers) and Saterland Frisian (about 2,000) are spoken on Germany’s North Sea coast.',
  },
  hsb: {
    regions: [{ lon: 14.42, lat: 51.2, r: 0.25 }, { lon: 14.33, lat: 51.76, r: 0.28 }],
    view: [12.5, 50.6, 15.5, 52.3], partial: ['276'],
    markers: [{ label: 'Budyšin', lon: 14.42, lat: 51.18 }, { label: 'Chóśebuz', lon: 14.33, lat: 51.76 }],
    note: 'About 20,000–30,000 Sorbs in Lusatia, eastern Germany, speak Upper or Lower Sorbian.',
  },
  yi: {
    view: world, partial: ['840', '376', '056'],
    // New York, Jerusalem and Bnei Brak, Antwerp.
    regions: [{ lon: -73.95, lat: 40.68, r: 1.2 }, { lon: 35, lat: 31.9, r: 0.5 }, { lon: 4.4, lat: 51.2, r: 0.4 }],
    markers: [{ label: 'New York', lon: -74, lat: 40.7 }, { label: 'Antwerp', lon: 4.4, lat: 51.2 }, { label: 'Jerusalem', lon: 35.2, lat: 31.8 }],
    note: 'Yiddish is spoken in Hasidic communities around the world and studied by many more.',
  },
  csb: {
    regions: [{ lon: 18.1, lat: 54.3, r: 0.4 }],
    view: [16, 53.5, 19.5, 55], partial: ['616'],
    markers: [{ label: 'Kartuzy', lon: 18.2, lat: 54.33 }, { label: 'Gdańsk', lon: 18.65, lat: 54.35 }],
    note: 'About 100,000 people in Kashubia, west of Gdańsk, use Kashubian.',
  },
  szl: {
    regions: [{ lon: 18.9, lat: 50.3, r: 0.45 }],
    view: [16.5, 49.3, 20.5, 51.3], partial: ['616', '203'],
    markers: [{ label: 'Katowice', lon: 19.02, lat: 50.26 }],
    note: 'Silesian is spoken in Upper Silesia in southern Poland and the Czech Republic.',
  },
  br: {
    regions: [{ lon: -3.6, lat: 48.2, r: 0.6 }],
    view: [-5.5, 46.8, -1, 49.2], partial: ['250'],
    markers: [{ label: 'Kemper', lon: -4.1, lat: 48.0 }, { label: 'Brest', lon: -4.49, lat: 48.39 }],
    note: 'About 200,000 people in Brittany speak Breton, most of them older.',
  },
  gd: {
    regions: [{ lon: -7.0, lat: 57.8, r: 0.5 }, { lon: -6.2, lat: 57.3, r: 0.25 }],
    view: [-8.5, 55.5, -2, 59], partial: ['826'],
    markers: [{ label: 'Steòrnabhagh', lon: -6.39, lat: 58.21 }, { label: 'Inbhir Nis', lon: -4.22, lat: 57.48 }],
    note: 'About 57,000 people speak Gaelic, most in the Outer Hebrides and the Highlands of Scotland.',
  },
  oc: {
    // Southern France; the Val d'Aran (Spain); the Occitan valleys of Piedmont (Italy).
    regions: [{ lon: 2.5, lat: 44, r: 1.6 }, { lon: 0.8, lat: 42.72, r: 0.12 }, { lon: 7.2, lat: 44.45, r: 0.3 }],
    view: [-2, 41.5, 8, 47], partial: ['250', '724', '380'],
    markers: [{ label: 'Tolosa', lon: 1.44, lat: 43.6 }, { label: 'Marselha', lon: 5.37, lat: 43.3 }],
    note: 'Occitan is spoken across southern France, in the Val d’Aran in Spain and in Alpine valleys of Italy.',
  },
  ast: {
    regions: [{ lon: -6, lat: 43.3, r: 0.45 }],
    view: [-8, 42.3, -3.5, 44], partial: ['724'],
    markers: [{ label: 'Uviéu', lon: -5.84, lat: 43.36 }, { label: 'Xixón', lon: -5.66, lat: 43.54 }],
    note: 'Asturian is spoken in Asturias in northern Spain.',
  },
  an: {
    regions: [{ lon: -0.3, lat: 42.6, r: 0.35 }],
    view: [-2, 41.5, 1.5, 43.2], partial: ['724'],
    markers: [{ label: 'Uesca', lon: -0.41, lat: 42.14 }],
    note: 'Aragonese survives in the Pyrenean valleys of northern Aragon, Spain.',
  },
  se: {
    regions: [{ lon: 23.5, lat: 69.3, r: 1.5 }],
    view: [10, 62, 32, 71.5], partial: ['578', '752', '246'],
    markers: [{ label: 'Guovdageaidnu', lon: 23.04, lat: 69.0 }],
    note: 'About 25,000 people speak Northern Sami in the north of Norway, Sweden and Finland.',
  },
  liv: {
    regions: [{ lon: 22.3, lat: 57.6, r: 0.2 }],
    view: [20, 56, 25, 58.5], partial: ['428'],
    markers: [{ label: 'Kūolka', lon: 22.59, lat: 57.75 }],
    note: 'Livonian comes from the Livonian Coast of Latvia; a few dozen people speak it today.',
  },
  mi: {
    view: [165, -48, 180, -33], main: ['554'],
    markers: [{ label: 'Tāmaki Makaurau', lon: 174.76, lat: -36.85 }, { label: 'Te Whanganui-a-Tara', lon: 174.78, lat: -41.29 }],
    note: 'Te reo Māori is an official language of New Zealand, with about 185,000 speakers.',
  },
  haw: {
    view: [-161, 18.5, -154.5, 22.5], partial: ['840'],
    markers: [{ label: 'Honolulu', lon: -157.86, lat: 21.31 }, { label: 'Niʻihau', lon: -160.15, lat: 21.9 }],
    note: 'Hawaiian is spoken on the Hawaiian Islands; its revival has created thousands of new young speakers.',
  },
  qu: {
    regions: [{ lon: -72, lat: -13.5, r: 3 }, { lon: -66, lat: -18, r: 2 }, { lon: -78.5, lat: -1.5, r: 1.5 }],
    view: [-82, -25, -60, 2], partial: ['604', '068', '218'],
    markers: [{ label: 'Qusqu', lon: -71.97, lat: -13.53 }],
    note: 'About 8 million people in the Andes – mainly Peru, Bolivia and Ecuador – speak Quechua.',
  },
  gn: {
    view: [-65, -30, -50, -17], main: ['600'], partial: ['032', '068'],
    // Bolivian Chaco (Corrientes and Misiones come from the map builder).
    regions: [{ lon: -63.3, lat: -20.3, r: 0.8 }],
    markers: [{ label: 'Asunción', lon: -57.6, lat: -25.3 }],
    note: 'About 6 million people speak Guarani, most of them in Paraguay.',
  },
  nah: {
    regions: [{ lon: -98.5, lat: 19.5, r: 2 }],
    view: [-106, 14, -86, 25], partial: ['484'],
    markers: [{ label: 'Mexihco', lon: -99.13, lat: 19.43 }],
    note: 'About 1.7 million people in central Mexico speak Nahuatl.',
  },
  ain: {
    regions: [{ lon: 142.8, lat: 43.3, r: 1.6 }],
    view: [138, 41, 147, 46], partial: ['392'],
    markers: [{ label: 'Sapporo', lon: 141.35, lat: 43.06 }, { label: 'Shiraoi', lon: 141.29, lat: 42.55 }],
    note: 'Ainu is the indigenous language of Hokkaido; only a handful of native speakers remain.',
  },
  chr: {
    view: [-100, 33, -80, 37.5], partial: ['840'],
    // Cherokee Nation in Oklahoma; Eastern Band in North Carolina.
    regions: [{ lon: -94.9, lat: 36.0, r: 0.6 }, { lon: -83.3, lat: 35.48, r: 0.22 }],
    markers: [{ label: 'Tahlequah', lon: -94.97, lat: 35.92 }, { label: 'Cherokee, NC', lon: -83.31, lat: 35.47 }],
    note: 'About 2,000 first-language speakers in Oklahoma and North Carolina speak Cherokee.',
  },
};
