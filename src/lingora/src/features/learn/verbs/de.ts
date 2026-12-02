import type { VerbBook, VerbTables, VerbTense } from './types';

// German: the 200 most used verbs with every tense. Weak verbs follow the
// pattern (machen – machte – gemacht); strong and mixed verbs list their
// principal parts. Separable verbs (anfangen → ich fange an) and reflexive
// verbs (sich freuen → ich freue mich) are handled on top.

const PERSONS = ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'];
const PRONOUNS = ['ich', 'du', 'er', 'wir', 'ihr', 'sie'];
const REFLEXIVE = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];

/** [infinitive, meaning]. Most frequent first. Reflexive verbs start with “sich”. */
const LIST: [string, string][] = [
  ['sein', 'to be'], ['haben', 'to have'], ['werden', 'to become, will'], ['können', 'can'], ['müssen', 'must'],
  ['sagen', 'to say'], ['machen', 'to do, to make'], ['geben', 'to give'], ['kommen', 'to come'], ['sollen', 'should'],
  ['wollen', 'to want'], ['gehen', 'to go'], ['wissen', 'to know (facts)'], ['sehen', 'to see'], ['lassen', 'to let, to leave'],
  ['stehen', 'to stand'], ['finden', 'to find'], ['bleiben', 'to stay'], ['liegen', 'to lie (be lying)'], ['heißen', 'to be called'],
  ['denken', 'to think'], ['nehmen', 'to take'], ['tun', 'to do'], ['dürfen', 'may, to be allowed'], ['glauben', 'to believe'],
  ['halten', 'to hold, to stop'], ['nennen', 'to name'], ['mögen', 'to like'], ['zeigen', 'to show'], ['führen', 'to lead'],
  ['sprechen', 'to speak'], ['bringen', 'to bring'], ['leben', 'to live'], ['fahren', 'to drive, to go'], ['meinen', 'to mean, to think'],
  ['fragen', 'to ask'], ['kennen', 'to know (people, places)'], ['gelten', 'to be valid'], ['stellen', 'to put (upright)'], ['spielen', 'to play'],
  ['arbeiten', 'to work'], ['brauchen', 'to need'], ['folgen', 'to follow'], ['lernen', 'to learn'], ['bestehen', 'to pass, to consist'],
  ['verstehen', 'to understand'], ['setzen', 'to put, to set'], ['bekommen', 'to get, to receive'], ['beginnen', 'to begin'], ['erzählen', 'to tell'],
  ['versuchen', 'to try'], ['schreiben', 'to write'], ['laufen', 'to run, to walk'], ['erklären', 'to explain'], ['sitzen', 'to sit'],
  ['ziehen', 'to pull, to move'], ['scheinen', 'to shine, to seem'], ['fallen', 'to fall'], ['gehören', 'to belong'], ['entstehen', 'to arise'],
  ['erhalten', 'to receive'], ['treffen', 'to meet'], ['suchen', 'to look for'], ['legen', 'to lay, to put'], ['vorstellen', 'to introduce'],
  ['erreichen', 'to reach'], ['tragen', 'to carry, to wear'], ['schaffen', 'to manage'], ['lesen', 'to read'], ['verlieren', 'to lose'],
  ['erkennen', 'to recognise'], ['entwickeln', 'to develop'], ['reden', 'to talk'], ['aussehen', 'to look (appear)'], ['erscheinen', 'to appear'],
  ['bilden', 'to form'], ['anfangen', 'to begin'], ['erwarten', 'to expect'], ['wohnen', 'to live (somewhere)'], ['warten', 'to wait'],
  ['helfen', 'to help'], ['gewinnen', 'to win'], ['schließen', 'to close'], ['fühlen', 'to feel'], ['bieten', 'to offer'],
  ['interessieren', 'to interest'], ['sich erinnern', 'to remember'], ['anbieten', 'to offer'], ['studieren', 'to study'], ['verbinden', 'to connect'],
  ['ansehen', 'to look at'], ['fehlen', 'to be missing'], ['bedeuten', 'to mean'], ['vergleichen', 'to compare'], ['essen', 'to eat'],
  ['trinken', 'to drink'], ['schlafen', 'to sleep'], ['kaufen', 'to buy'], ['verkaufen', 'to sell'], ['bezahlen', 'to pay'],
  ['kosten', 'to cost'], ['öffnen', 'to open'], ['waschen', 'to wash'], ['kochen', 'to cook'], ['putzen', 'to clean'],
  ['tanzen', 'to dance'], ['singen', 'to sing'], ['schwimmen', 'to swim'], ['reisen', 'to travel'], ['fliegen', 'to fly'],
  ['wandern', 'to hike'], ['besuchen', 'to visit'], ['einladen', 'to invite'], ['anrufen', 'to call (phone)'], ['aufstehen', 'to get up'],
  ['einkaufen', 'to go shopping'], ['ankommen', 'to arrive'], ['mitkommen', 'to come along'], ['zurückkommen', 'to come back'], ['fernsehen', 'to watch TV'],
  ['aufmachen', 'to open'], ['zumachen', 'to close'], ['ausgehen', 'to go out'], ['abfahren', 'to depart'], ['umziehen', 'to move (house)'],
  ['vergessen', 'to forget'], ['sterben', 'to die'], ['wachsen', 'to grow'], ['werfen', 'to throw'], ['fangen', 'to catch'],
  ['rufen', 'to call'], ['schreien', 'to scream'], ['lachen', 'to laugh'], ['weinen', 'to cry'], ['lieben', 'to love'],
  ['hoffen', 'to hope'], ['wünschen', 'to wish'], ['danken', 'to thank'], ['antworten', 'to answer'], ['hören', 'to hear, to listen'],
  ['schauen', 'to look'], ['zählen', 'to count'], ['rechnen', 'to calculate'], ['malen', 'to paint'], ['zeichnen', 'to draw'],
  ['bauen', 'to build'], ['regnen', 'to rain'], ['schneien', 'to snow'], ['stimmen', 'to be right'], ['passen', 'to fit'],
  ['gefallen', 'to please (to like)'], ['schmecken', 'to taste'], ['bitten', 'to ask (for)'], ['empfehlen', 'to recommend'], ['beschreiben', 'to describe'],
  ['benutzen', 'to use'], ['verbieten', 'to forbid'], ['erlauben', 'to allow'], ['entscheiden', 'to decide'], ['wählen', 'to choose, to vote'],
  ['ändern', 'to change'], ['wechseln', 'to change, to exchange'], ['schicken', 'to send'], ['holen', 'to fetch'], ['drücken', 'to press'],
  ['springen', 'to jump'], ['rennen', 'to run'], ['steigen', 'to climb'], ['frieren', 'to freeze'], ['brennen', 'to burn'],
  ['messen', 'to measure'], ['reparieren', 'to repair'], ['telefonieren', 'to phone'], ['fotografieren', 'to take photos'], ['diskutieren', 'to discuss'],
  ['passieren', 'to happen'], ['probieren', 'to try'], ['lügen', 'to lie (not tell the truth)'], ['streiten', 'to argue'], ['leiden', 'to suffer'],
  ['schneiden', 'to cut'], ['greifen', 'to grab'], ['beißen', 'to bite'], ['riechen', 'to smell'], ['genießen', 'to enjoy'],
  ['verlassen', 'to leave'], ['übersetzen', 'to translate'], ['wiederholen', 'to repeat'], ['sich erholen', 'to recover, to relax'], ['sich freuen', 'to be happy, to look forward'],
  ['sich ärgern', 'to be annoyed'], ['sich beeilen', 'to hurry'], ['sich kümmern', 'to take care'], ['sich setzen', 'to sit down'], ['sich waschen', 'to wash (oneself)'],
  ['sich fühlen', 'to feel'], ['sich treffen', 'to meet (each other)'], ['sich vorstellen', 'to imagine, to introduce oneself'], ['sich interessieren', 'to be interested'], ['sich entschuldigen', 'to apologise'],
];

const VERBS = LIST.slice(0, 200);

type Strong = {
  /** 3rd person singular present when the vowel changes (gibt, fährt). */
  third?: string; past: string; participle: string; sein?: boolean;
  /** Konjunktiv II stem when it is not the past with umlaut. */
  subjunctive?: string;
};

/** Strong, mixed and other irregular verbs (base verbs only). */
const STRONG: Record<string, Strong> = {
  sein: { past: 'war', participle: 'gewesen', sein: true, subjunctive: 'wär' },
  haben: { past: 'hatte', participle: 'gehabt', subjunctive: 'hätt' },
  werden: { third: 'wird', past: 'wurde', participle: 'geworden', sein: true, subjunctive: 'würd' },
  geben: { third: 'gibt', past: 'gab', participle: 'gegeben' }, kommen: { past: 'kam', participle: 'gekommen', sein: true },
  gehen: { past: 'ging', participle: 'gegangen', sein: true }, wissen: { third: 'weiß', past: 'wusste', participle: 'gewusst', subjunctive: 'wüsst' },
  sehen: { third: 'sieht', past: 'sah', participle: 'gesehen' }, lassen: { third: 'lässt', past: 'ließ', participle: 'gelassen' },
  stehen: { past: 'stand', participle: 'gestanden' }, finden: { past: 'fand', participle: 'gefunden' },
  bleiben: { past: 'blieb', participle: 'geblieben', sein: true }, liegen: { past: 'lag', participle: 'gelegen' },
  heißen: { past: 'hieß', participle: 'geheißen' }, denken: { past: 'dachte', participle: 'gedacht', subjunctive: 'dächt' },
  nehmen: { third: 'nimmt', past: 'nahm', participle: 'genommen' }, tun: { past: 'tat', participle: 'getan' },
  halten: { third: 'hält', past: 'hielt', participle: 'gehalten' }, nennen: { past: 'nannte', participle: 'genannt', subjunctive: 'nennt' },
  sprechen: { third: 'spricht', past: 'sprach', participle: 'gesprochen' }, bringen: { past: 'brachte', participle: 'gebracht', subjunctive: 'brächt' },
  fahren: { third: 'fährt', past: 'fuhr', participle: 'gefahren', sein: true }, kennen: { past: 'kannte', participle: 'gekannt', subjunctive: 'kennt' },
  gelten: { third: 'gilt', past: 'galt', participle: 'gegolten' }, beginnen: { past: 'begann', participle: 'begonnen' },
  schreiben: { past: 'schrieb', participle: 'geschrieben' }, laufen: { third: 'läuft', past: 'lief', participle: 'gelaufen', sein: true },
  sitzen: { past: 'saß', participle: 'gesessen' }, ziehen: { past: 'zog', participle: 'gezogen' }, scheinen: { past: 'schien', participle: 'geschienen' },
  fallen: { third: 'fällt', past: 'fiel', participle: 'gefallen', sein: true }, treffen: { third: 'trifft', past: 'traf', participle: 'getroffen' },
  tragen: { third: 'trägt', past: 'trug', participle: 'getragen' }, lesen: { third: 'liest', past: 'las', participle: 'gelesen' },
  verlieren: { past: 'verlor', participle: 'verloren' }, helfen: { third: 'hilft', past: 'half', participle: 'geholfen' },
  gewinnen: { past: 'gewann', participle: 'gewonnen' }, schließen: { past: 'schloss', participle: 'geschlossen' },
  bieten: { past: 'bot', participle: 'geboten' }, binden: { past: 'band', participle: 'gebunden' },
  gleichen: { past: 'glich', participle: 'geglichen' }, essen: { third: 'isst', past: 'aß', participle: 'gegessen' },
  trinken: { past: 'trank', participle: 'getrunken' }, schlafen: { third: 'schläft', past: 'schlief', participle: 'geschlafen' },
  waschen: { third: 'wäscht', past: 'wusch', participle: 'gewaschen' }, singen: { past: 'sang', participle: 'gesungen' },
  schwimmen: { past: 'schwamm', participle: 'geschwommen', sein: true }, fliegen: { past: 'flog', participle: 'geflogen', sein: true },
  laden: { third: 'lädt', past: 'lud', participle: 'geladen' }, rufen: { past: 'rief', participle: 'gerufen' },
  vergessen: { third: 'vergisst', past: 'vergaß', participle: 'vergessen' }, sterben: { third: 'stirbt', past: 'starb', participle: 'gestorben', sein: true },
  wachsen: { third: 'wächst', past: 'wuchs', participle: 'gewachsen', sein: true }, werfen: { third: 'wirft', past: 'warf', participle: 'geworfen' },
  fangen: { third: 'fängt', past: 'fing', participle: 'gefangen' }, schreien: { past: 'schrie', participle: 'geschrien' },
  bitten: { past: 'bat', participle: 'gebeten' }, empfehlen: { third: 'empfiehlt', past: 'empfahl', participle: 'empfohlen' },
  verbieten: { past: 'verbot', participle: 'verboten' }, scheiden: { past: 'schied', participle: 'geschieden' },
  springen: { past: 'sprang', participle: 'gesprungen', sein: true }, rennen: { past: 'rannte', participle: 'gerannt', sein: true, subjunctive: 'rennt' },
  steigen: { past: 'stieg', participle: 'gestiegen', sein: true }, frieren: { past: 'fror', participle: 'gefroren' },
  brennen: { past: 'brannte', participle: 'gebrannt', subjunctive: 'brennt' }, messen: { third: 'misst', past: 'maß', participle: 'gemessen' },
  lügen: { past: 'log', participle: 'gelogen' }, streiten: { past: 'stritt', participle: 'gestritten' }, leiden: { past: 'litt', participle: 'gelitten' },
  schneiden: { past: 'schnitt', participle: 'geschnitten' }, greifen: { past: 'griff', participle: 'gegriffen' }, beißen: { past: 'biss', participle: 'gebissen' },
  riechen: { past: 'roch', participle: 'gerochen' }, genießen: { past: 'genoss', participle: 'genossen' },
  können: { third: 'kann', past: 'konnte', participle: 'gekonnt', subjunctive: 'könnt' },
  müssen: { third: 'muss', past: 'musste', participle: 'gemusst', subjunctive: 'müsst' },
  dürfen: { third: 'darf', past: 'durfte', participle: 'gedurft', subjunctive: 'dürft' },
  sollen: { third: 'soll', past: 'sollte', participle: 'gesollt', subjunctive: 'sollt' },
  wollen: { third: 'will', past: 'wollte', participle: 'gewollt', subjunctive: 'wollt' },
  mögen: { third: 'mag', past: 'mochte', participle: 'gemocht', subjunctive: 'möcht' },
};

const MODALS = new Set(['können', 'müssen', 'dürfen', 'sollen', 'wollen', 'mögen', 'wissen']);

/** Present tense of the most irregular verbs. */
const PRESENT: Record<string, string[]> = {
  sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'],
  haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
  werden: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'],
  wissen: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'],
  tun: ['tue', 'tust', 'tut', 'tun', 'tut', 'tun'],
  können: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'],
  müssen: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'],
  dürfen: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'],
  sollen: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'],
  wollen: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'],
  mögen: ['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'],
};

/** Verbs that take sein in the perfect besides those marked above. */
const WITH_SEIN = new Set(['reisen', 'wandern', 'folgen', 'passieren', 'entstehen', 'erscheinen', 'umziehen', 'ausgehen', 'abfahren', 'aufstehen', 'ankommen', 'mitkommen', 'zurückkommen']);

const SEPARABLE = ['zurück', 'fern', 'auf', 'aus', 'ein', 'mit', 'an', 'zu', 'ab', 'vor', 'um', 'los'];
const INSEPARABLE = /^(be|ver|er|ent|emp|ge|zer|miss|über|wieder)/;

// ---- Building blocks -----------------------------------------------------------

/** Splits a separable verb: anfangen → ['an', 'fangen']. */
function split(verb: string): [string, string] {
  for (const prefix of SEPARABLE) {
    if (verb.startsWith(prefix) && verb.length > prefix.length + 3 && verb !== 'antworten') return [prefix, verb.slice(prefix.length)];
  }
  return ['', verb];
}

/** The strong data of a verb or of the verb it is built on (verstehen → stehen). */
function strongFor(base: string): [prefix: string, data: Strong] | undefined {
  if (STRONG[base]) return ['', STRONG[base]];
  for (const prefix of ['be', 'ver', 'er', 'ent', 'emp', 'ge', 'zer', 'über', 'wieder']) {
    const rest = base.slice(prefix.length);
    if (base.startsWith(prefix) && STRONG[rest] && rest.length > 2) return [prefix, STRONG[rest]];
  }
  return undefined;
}

const stemOf = (infinitive: string) => infinitive.replace(/(e?n)$/, '');
/** Stems that need an extra e before -st / -t (arbeitest, öffnet, regnet). */
const needsE = (stem: string) => /([td]|(?:ch|[^aeioulrhmnäöü])[mn])$/.test(stem);
const sibilant = (stem: string) => /(s|ß|z|x)$/.test(stem);

function presentRegular(infinitive: string): string[] {
  if (/[^aeiou](el|er)n$/.test(infinitive)) {
    const stem = infinitive.slice(0, -1); // wander, ärger
    const first = infinitive.endsWith('eln') ? stem.slice(0, -2) + 'le' : stem + 'e';
    return [first, stem + 'st', stem + 't', infinitive, stem + 't', infinitive];
  }
  const stem = stemOf(infinitive);
  const e = needsE(stem) ? 'e' : '';
  return [stem + 'e', stem + e + (sibilant(stem) ? 't' : 'st'), stem + e + 't', infinitive, stem + e + 't', infinitive];
}

function present(base: string): string[] {
  if (PRESENT[base]) return PRESENT[base];
  const regular = presentRegular(base);
  const found = strongFor(base);
  const third = found?.[1].third ? found[0] + found[1].third : undefined;
  if (!third) return regular;
  // du from er: gibt → gibst, hält → hältst, liest → liest, isst → isst.
  const du = third.endsWith('dt') ? third.slice(0, -1) + 'st'
    : /(s|ß|z|x)t$/.test(third) ? third
      : stemOf(base).endsWith('t') ? third + 'st'
        : /t$/.test(third) ? third.slice(0, -1) + 'st' : third + 'st';
  return [regular[0], du, third, regular[3], regular[4], regular[5]];
}

function pastForms(base: string): string[] {
  const found = strongFor(base);
  if (found) {
    const stem = found[0] + found[1].past;
    if (stem.endsWith('te')) return [stem, stem + 'st', stem, stem + 'n', stem + 't', stem + 'n'];
    const e = /[dt]$/.test(stem) ? 'e' : '';
    return [stem, stem + (/(s|ß|z)$/.test(stem) ? 'est' : e + 'st'), stem, stem + 'en', stem + e + 't', stem + 'en'];
  }
  const stem = /[^aeiou](el|er)n$/.test(base) ? base.slice(0, -1) : stemOf(base);
  const te = (needsE(stem) ? 'e' : '') + 'te';
  return [stem + te, stem + te + 'st', stem + te, stem + te + 'n', stem + te + 't', stem + te + 'n'];
}

function participleOf(base: string): string {
  const found = strongFor(base);
  if (found) {
    const [prefix, data] = found;
    return prefix ? prefix + data.participle.replace(/^ge/, '') : data.participle;
  }
  const stem = /[^aeiou](el|er)n$/.test(base) ? base.slice(0, -1) : stemOf(base);
  const ending = (needsE(stem) ? 'e' : '') + 't';
  if (base.endsWith('ieren') || INSEPARABLE.test(base)) return stem + ending;
  return 'ge' + stem + ending;
}

const UMLAUT: Record<string, string> = { a: 'ä', o: 'ö', u: 'ü' };

/** Konjunktiv II stem: kam → käm, ging → ging; weak verbs: machte. */
function subjunctiveStem(base: string): string | undefined {
  const found = strongFor(base);
  if (!found) return undefined;
  const [prefix, data] = found;
  if (data.subjunctive) return prefix + data.subjunctive;
  if (data.past.endsWith('te')) return undefined;
  const umlauted = data.past.replace(/(au|[aou])(?=[^aeiouäöü]*$)/, (vowel) => (vowel === 'au' ? 'äu' : UMLAUT[vowel]));
  return prefix + umlauted;
}

// ---- Conjugation --------------------------------------------------------------

export function conjugate(entry: string): VerbTables {
  const meaning = VERBS.find(([item]) => item === entry)?.[1] ?? '';
  const reflexive = entry.startsWith('sich ');
  const verb = reflexive ? entry.slice(5) : entry;
  const [particle, base] = split(verb);
  const sein = !reflexive && (strongFor(base)?.[1].sein === true || WITH_SEIN.has(verb) || WITH_SEIN.has(base)) && verb !== 'verlassen' && verb !== 'bekommen';
  const auxPerfect = sein ? PRESENT.sein : PRESENT.haben;
  const auxPast = sein ? ['war', 'warst', 'war', 'waren', 'wart', 'waren'] : ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'];
  const participle = particle ? particle + participleOf(base) : participleOf(base);
  const self = (index: number) => (reflexive ? ` ${REFLEXIVE[index]}` : '');
  const tail = particle ? ` ${particle}` : '';

  const finite = (forms: string[]) => forms.map((form, index): [string, string] => [PERSONS[index], `${PRONOUNS[index]} ${form}${self(index)}${tail}`]);
  const compound = (aux: string[], end: string) => aux.map((form, index): [string, string] => [PERSONS[index], `${PRONOUNS[index]} ${form}${self(index)} ${end}`]);

  const presentForms = present(base);
  const past = pastForms(base);
  const subjStem = subjunctiveStem(base);
  const subjunctive2 = subjStem
    ? [subjStem + 'e', subjStem + 'est', subjStem + 'e', subjStem + 'en', subjStem + 'et', subjStem + 'en'].map((form) => form.replace(/ee/, 'e'))
    : past;
  const stem = /[^aeiou](el|er)n$/.test(base) ? base.slice(0, -1) : stemOf(base);
  const subjunctive1 = base === 'sein' ? ['sei', 'seist', 'sei', 'seien', 'seiet', 'seien']
    : [stem + 'e', stem + 'est', stem + 'e', base, stem + 'et', base].map((form) => form.replace(/ee/, 'e'));
  const werden = PRESENT.werden;
  const würde = ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'];
  const perfectAux = sein ? 'sein' : 'haben';

  const tenses: VerbTense[] = [
    { name: 'Präsens', hint: 'present', rows: finite(presentForms) },
    { name: 'Perfekt', hint: 'past (spoken)', rows: compound(auxPerfect, participle) },
    { name: 'Präteritum', hint: 'simple past (written)', rows: finite(past) },
    { name: 'Plusquamperfekt', hint: 'had done', rows: compound(auxPast, participle) },
    { name: 'Futur I', hint: 'will', rows: compound(werden, verb) },
    { name: 'Futur II', hint: 'will have done', rows: compound(werden, `${participle} ${perfectAux}`) },
    { name: 'Konjunktiv II', hint: 'would (wishes, polite requests)', rows: finite(subjunctive2) },
    { name: 'Konjunktiv II mit würde', hint: 'would', rows: compound(würde, verb) },
    { name: 'Konjunktiv II Vergangenheit', hint: 'would have done', rows: compound(sein ? ['wäre', 'wärst', 'wäre', 'wären', 'wärt', 'wären'] : ['hätte', 'hättest', 'hätte', 'hätten', 'hättet', 'hätten'], participle) },
    { name: 'Konjunktiv I', hint: 'reported speech', rows: finite(subjunctive1) },
  ];

  if (!MODALS.has(base)) {
    const third = strongFor(base)?.[1].third;
    const eToI = !!third && third.includes('i') && !stem.includes('i');
    const du = base === 'sein' ? 'sei' : base === 'haben' ? 'hab' : base === 'werden' ? 'werde'
      : eToI ? (stem.endsWith('t') ? presentForms[2] : presentForms[2].replace(/t$/, '')) : /(el|er)n$/.test(base) && /[^aeiou](el|er)n$/.test(base) ? (base.endsWith('eln') ? stem.slice(0, -2) + 'le' : stem + 'e') : stem + (needsE(stem) ? 'e' : '');
    const ihr = base === 'sein' ? 'seid' : presentForms[4];
    const sie = base === 'sein' ? 'seien' : base;
    const reflexiveImperative = (pronoun: string) => (reflexive ? ` ${pronoun}` : '');
    tenses.push({
      name: 'Imperativ', hint: 'commands',
      rows: [
        ['du', `${du}${reflexiveImperative('dich')}${tail}!`],
        ['ihr', `${ihr}${reflexiveImperative('euch')}${tail}!`],
        ['Sie', `${sie} Sie${reflexiveImperative('sich')}${tail}!`],
        ['wir', `${sie === 'seien' ? 'seien' : base} wir${reflexiveImperative('uns')}${tail}!`],
      ],
    });
  }

  return {
    infinitive: entry,
    meaning,
    extra: [['Partizip I', verb === 'sein' ? 'seiend' : verb === 'tun' ? 'tuend' : `${verb}d`], ['Partizip II', participle], ['Hilfsverb', perfectAux]],
    tenses,
  };
}

export const germanVerbs: VerbBook = {
  verbs: VERBS,
  conjugate,
  ambiguous: ['mich', 'dich', 'sich', 'uns', 'euch', 'meine', 'meinen', 'liebe', 'lieber', 'sein', 'wir', 'ihr', 'sie', 'essen', 'leben', 'band', 'bitte', 'arbeit', 'reise', 'frage', 'stimme', 'regen', 'lage', 'kosten', 'wechsel'],
};
