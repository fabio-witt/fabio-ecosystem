/**
 * Article and plural for the German nouns in the vocabulary themes.
 * "m Mütter" = masculine, plural "Mütter"; "-" = no plural in everyday use;
 * "pl" = plural-only word (die Eltern). The vocabulary data itself keeps the
 * bare noun, so review schedules stored under the bare word keep working.
 */
export type Gender = 'm' | 'f' | 'n' | 'pl';
export type NounInfo = { gender: Gender; article: 'der' | 'die' | 'das'; plural?: string };

const raw: Record<string, string> = {
  Entschuldigung: 'f Entschuldigungen', Hilfe: 'f -', Mutter: 'f Mütter', Bruder: 'm Brüder', Freund: 'm Freunde',
  Vater: 'm Väter', Eltern: 'pl', Schwester: 'f Schwestern', Geschwister: 'pl', Sohn: 'm Söhne', Tochter: 'f Töchter',
  Kind: 'n Kinder', Kinder: 'pl', Ehemann: 'm Ehemänner', Ehefrau: 'f Ehefrauen', Partner: 'm Partner',
  Großmutter: 'f Großmütter', Großvater: 'm Großväter', Großeltern: 'pl', Onkel: 'm Onkel', Tante: 'f Tanten',
  Haus: 'n Häuser', Wohnung: 'f Wohnungen', Tisch: 'm Tische', Wasser: 'n -', Zimmer: 'n Zimmer', Küche: 'f Küchen',
  Badezimmer: 'n Badezimmer', Schlafzimmer: 'n Schlafzimmer', Wohnzimmer: 'n Wohnzimmer', Balkon: 'm Balkone',
  Garten: 'm Gärten', Tür: 'f Türen', Fenster: 'n Fenster', Wand: 'f Wände', Boden: 'm Böden', Decke: 'f Decken',
  Treppe: 'f Treppen', Aufzug: 'm Aufzüge', Stuhl: 'm Stühle', Bett: 'n Betten', Milch: 'f -', Apfel: 'm Äpfel',
  Kuchen: 'm Kuchen', Brot: 'n Brote', Reis: 'm -', Nudeln: 'pl', Kartoffel: 'f Kartoffeln', Tomate: 'f Tomaten',
  Gurke: 'f Gurken', Karotte: 'f Karotten', Zwiebel: 'f Zwiebeln', Knoblauch: 'm -', Pfeffer: 'm -', Salz: 'n -',
  Zucker: 'm -', Mehl: 'n -', Käse: 'm -', Butter: 'f -', Ei: 'n Eier', Fleisch: 'n -', Kaffee: 'm -',
  Kellner: 'm Kellner', Karte: 'f Karten', Mineralwasser: 'n -', Tee: 'm Tees', Saft: 'm Säfte', Bier: 'n Biere',
  Wein: 'm Weine', Limonade: 'f Limonaden', Sprudel: 'm -', Tasse: 'f Tassen', Flasche: 'f Flaschen',
  Speisekarte: 'f Speisekarten', Rechnung: 'f Rechnungen', Kellnerin: 'f Kellnerinnen', Restaurant: 'n Restaurants',
  Café: 'n Cafés', Zug: 'm Züge', Flughafen: 'm Flughäfen', Bahnhof: 'm Bahnhöfe', Haltestelle: 'f Haltestellen',
  Bus: 'm Busse', Straßenbahn: 'f Straßenbahnen', 'U-Bahn': 'f U-Bahnen', Taxi: 'n Taxis', Auto: 'n Autos',
  Fahrrad: 'n Fahrräder', Motorrad: 'n Motorräder', Flugzeug: 'n Flugzeuge', Flug: 'm Flüge', Ticket: 'n Tickets',
  Reisepass: 'm Reisepässe', Gepäck: 'n -', Koffer: 'm Koffer', Tasche: 'f Taschen', Hotel: 'n Hotels',
  Bank: 'f Banken', Stadtzentrum: 'n Stadtzentren', Straße: 'f Straßen', Platz: 'm Plätze', Park: 'm Parks',
  Supermarkt: 'm Supermärkte', Apotheke: 'f Apotheken', Krankenhaus: 'n Krankenhäuser', Arztpraxis: 'f Arztpraxen',
  Polizei: 'f -', Post: 'f -', Schule: 'f Schulen', Universität: 'f Universitäten', Bibliothek: 'f Bibliotheken',
  Museum: 'n Museen', Theater: 'n Theater', Kino: 'n Kinos', Firma: 'f Firmen', Termin: 'm Termine', Team: 'n Teams',
  Chef: 'm Chefs', Arbeit: 'f Arbeiten', Job: 'm Jobs', Beruf: 'm Berufe', Büro: 'n Büros',
  Besprechung: 'f Besprechungen', Projekt: 'n Projekte', Aufgabe: 'f Aufgaben', Kollege: 'm Kollegen',
  Mitarbeiter: 'm Mitarbeiter', Kunde: 'm Kunden', Lieferant: 'm Lieferanten', 'E-Mail': 'f E-Mails',
  Telefon: 'n Telefone', Computer: 'm Computer', Laptop: 'm Laptops', Tastatur: 'f Tastaturen', Klasse: 'f Klassen',
  Lehrer: 'm Lehrer', Schüler: 'm Schüler', Lektion: 'f Lektionen', Kurs: 'm Kurse', Buch: 'n Bücher', Heft: 'n Hefte',
  Kugelschreiber: 'm Kugelschreiber', Bleistift: 'm Bleistifte', Radiergummi: 'm Radiergummis', Papier: 'n -',
  Tafel: 'f Tafeln', Hausaufgabe: 'f Hausaufgaben', Übung: 'f Übungen', Prüfung: 'f Prüfungen', Test: 'm Tests',
  Frage: 'f Fragen', Suche: 'f -', Smartphone: 'n Smartphones', Tablet: 'n Tablets', Maus: 'f Mäuse',
  Bildschirm: 'm Bildschirme', Monitor: 'm Monitore', Drucker: 'm Drucker', Kamera: 'f Kameras',
  Kopfhörer: 'm Kopfhörer', Mikrofon: 'n Mikrofone', Lautsprecher: 'm Lautsprecher', Ladegerät: 'n Ladegeräte',
  Batterie: 'f Batterien', Kabel: 'n Kabel', Internet: 'n -', WLAN: 'n -', Arzt: 'm Ärzte', Ruhe: 'f -',
  Kopf: 'm Köpfe', Gesicht: 'n Gesichter', Auge: 'n Augen', Ohr: 'n Ohren', Nase: 'f Nasen', Mund: 'm Münder',
  Zahn: 'm Zähne', Hals: 'm Hälse', Schulter: 'f Schultern', Arm: 'm Arme', Hand: 'f Hände', Finger: 'm Finger',
  Brust: 'f Brüste', Rücken: 'm Rücken', Bauch: 'm Bäuche', Bein: 'n Beine', Knie: 'n Knie', Fuß: 'm Füße',
  Hemd: 'n Hemden', 'T-Shirt': 'n T-Shirts', Bluse: 'f Blusen', Pullover: 'm Pullover', Jacke: 'f Jacken',
  Mantel: 'm Mäntel', Hose: 'f Hosen', Jeans: 'f Jeans', Shorts: 'pl', Rock: 'm Röcke', Kleid: 'n Kleider',
  Anzug: 'm Anzüge', Schuh: 'm Schuhe', Turnschuh: 'm Turnschuhe', Stiefel: 'm Stiefel', Socke: 'f Socken',
  Hut: 'm Hüte', Mütze: 'f Mützen', Sonne: 'f -', Mond: 'm Monde', Stern: 'm Sterne', Himmel: 'm -',
  Wolke: 'f Wolken', Regen: 'm -', Schnee: 'm -', Wind: 'm Winde', Sturm: 'm Stürme', Nebel: 'm -', Eis: 'n -',
  Temperatur: 'f Temperaturen', Wetter: 'n -', Hund: 'm Hunde', Katze: 'f Katzen', Vogel: 'm Vögel',
  Fisch: 'm Fische', Pferd: 'n Pferde', Kuh: 'f Kühe', Schwein: 'n Schweine', Schaf: 'n Schafe', Ziege: 'f Ziegen',
  Huhn: 'n Hühner', Ente: 'f Enten', Kaninchen: 'n Kaninchen', Ratte: 'f Ratten', Löwe: 'm Löwen', Tiger: 'm Tiger',
  Bär: 'm Bären', Wolf: 'm Wölfe', Fuchs: 'm Füchse', Hirsch: 'm Hirsche', Sport: 'm -', Fußball: 'm -',
  Basketball: 'm -', Tennis: 'n -', Volleyball: 'm -', Schwimmen: 'n -', Laufen: 'n -', Radfahren: 'n -',
  Wandern: 'n -', Skifahren: 'n -', Snowboarden: 'n -', Klettern: 'n -', Fitness: 'f -', Yoga: 'n -', Tanzen: 'n -',
  Spiel: 'n Spiele', Spieler: 'm Spieler', Trainer: 'm Trainer', Zeit: 'f Zeiten', Nachmittag: 'm Nachmittage',
  Samstag: 'm Samstage', Sekunde: 'f Sekunden', Minute: 'f Minuten', Stunde: 'f Stunden', Tag: 'm Tage',
  Woche: 'f Wochen', Monat: 'm Monate', Jahr: 'n Jahre', Morgen: 'm Morgen', Mittag: 'm Mittage', Abend: 'm Abende',
  Nacht: 'f Nächte', Mitternacht: 'f -', Montag: 'm Montage', Dienstag: 'm Dienstage', Mittwoch: 'm Mittwoche',
  Donnerstag: 'm Donnerstage', Freitag: 'm Freitage', Sonntag: 'm Sonntage', Weihnachten: 'n -', Ostern: 'n -',
  Neujahr: 'n -',
};

const articles = { m: 'der', f: 'die', n: 'das', pl: 'die' } as const;

const lexicon = new Map<string, NounInfo>(Object.entries(raw).map(([word, value]) => {
  const [gender, plural] = value.split(' ') as [Gender, string | undefined];
  return [word, { gender, article: articles[gender], plural: plural && plural !== '-' ? plural : undefined }];
}));

/** Article and plural of a German noun from the vocabulary, if known. */
export function germanNoun(courseId: string, word: string): NounInfo | undefined {
  return courseId === 'de' ? lexicon.get(word.trim()) : undefined;
}

/** "die Mutter" for nouns, the word itself for everything else. */
export function withArticle(courseId: string, word: string) {
  const noun = germanNoun(courseId, word);
  return noun ? `${noun.article} ${word}` : word;
}

/** Colours that make der/die/das easy to remember (and readable in both themes). */
export const genderColors: Record<Gender, string> = { m: '#2F6FD8', f: '#D23F57', n: '#1F9D63', pl: '#8A5CD1' };

export function allGermanNouns() {
  return [...lexicon.entries()].filter(([, info]) => info.gender !== 'pl');
}
