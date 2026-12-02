import type { VerbBook, VerbTables, VerbTense } from './types';

// French: the 200 most used verbs with every tense. -er and -ir (finir)
// verbs follow their pattern with the usual spelling changes (commençons,
// mangeons, appelle, achète, préfère, paie); the other verbs are described by
// their principal parts and the rest is derived from them.

const PERSONS = ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'];

/** [infinitive, meaning]. Most frequent first. */
const LIST: [string, string][] = [
  ['être', 'to be'], ['avoir', 'to have'], ['faire', 'to do, to make'], ['dire', 'to say, to tell'], ['pouvoir', 'can, to be able'],
  ['aller', 'to go'], ['voir', 'to see'], ['savoir', 'to know (facts)'], ['vouloir', 'to want'], ['venir', 'to come'],
  ['falloir', 'to be necessary (il faut)'], ['devoir', 'must, to owe'], ['croire', 'to believe'], ['trouver', 'to find'], ['donner', 'to give'],
  ['prendre', 'to take'], ['parler', 'to speak'], ['aimer', 'to love, to like'], ['passer', 'to pass, to spend'], ['mettre', 'to put'],
  ['demander', 'to ask'], ['tenir', 'to hold'], ['sembler', 'to seem'], ['laisser', 'to leave, to let'], ['rester', 'to stay'],
  ['penser', 'to think'], ['entendre', 'to hear'], ['regarder', 'to look at, to watch'], ['répondre', 'to answer'], ['rendre', 'to give back'],
  ['connaître', 'to know (people, places)'], ['paraître', 'to appear, to seem'], ['arriver', 'to arrive'], ['sentir', 'to feel, to smell'], ['attendre', 'to wait'],
  ['vivre', 'to live'], ['chercher', 'to look for'], ['sortir', 'to go out'], ['comprendre', 'to understand'], ['porter', 'to carry, to wear'],
  ['entrer', 'to enter'], ['devenir', 'to become'], ['revenir', 'to come back'], ['écrire', 'to write'], ['appeler', 'to call'],
  ['tomber', 'to fall'], ['reprendre', 'to take back, to resume'], ['commencer', 'to begin'], ['suivre', 'to follow'], ['montrer', 'to show'],
  ['partir', 'to leave'], ['mourir', 'to die'], ['ouvrir', 'to open'], ['lire', 'to read'], ['servir', 'to serve'],
  ['jouer', 'to play'], ['recevoir', 'to receive'], ['perdre', 'to lose'], ['sourire', 'to smile'], ['rentrer', 'to go home'],
  ['finir', 'to finish'], ['exister', 'to exist'], ['offrir', 'to offer'], ['garder', 'to keep'], ['retrouver', 'to find again, to meet'],
  ['apprendre', 'to learn'], ['travailler', 'to work'], ['poser', 'to put, to ask (a question)'], ['monter', 'to go up'], ['permettre', 'to allow'],
  ['continuer', 'to continue'], ['tourner', 'to turn'], ['lever', 'to raise'], ['payer', 'to pay'], ['quitter', 'to leave (a place)'],
  ['expliquer', 'to explain'], ['raconter', 'to tell (a story)'], ['changer', 'to change'], ['manger', 'to eat'], ['boire', 'to drink'],
  ['dormir', 'to sleep'], ['courir', 'to run'], ['essayer', 'to try'], ['envoyer', 'to send'], ['acheter', 'to buy'],
  ['vendre', 'to sell'], ['oublier', 'to forget'], ['préférer', 'to prefer'], ['espérer', 'to hope'], ['jeter', 'to throw'],
  ['rire', 'to laugh'], ['conduire', 'to drive'], ['construire', 'to build'], ['produire', 'to produce'], ['traduire', 'to translate'],
  ['détruire', 'to destroy'], ['plaire', 'to please'], ['craindre', 'to fear'], ['peindre', 'to paint'], ['éteindre', 'to switch off'],
  ['atteindre', 'to reach'], ['rejoindre', 'to join'], ['battre', 'to beat'], ['découvrir', 'to discover'], ['couvrir', 'to cover'],
  ['souffrir', 'to suffer'], ['naître', 'to be born'], ['apparaître', 'to appear'], ['reconnaître', 'to recognise'], ['valoir', 'to be worth'],
  ['pleuvoir', 'to rain'], ['asseoir', 'to sit (s’asseoir)'], ['descendre', 'to go down'], ['mener', 'to lead'], ['amener', 'to bring (someone)'],
  ['emmener', 'to take (someone)'], ['promener', 'to walk (s’promener)'], ['nettoyer', 'to clean'], ['employer', 'to use, to employ'], ['appuyer', 'to press'],
  ['ennuyer', 'to bore'], ['aider', 'to help'], ['ajouter', 'to add'], ['accepter', 'to accept'], ['arrêter', 'to stop'],
  ['apporter', 'to bring'], ['chanter', 'to sing'], ['danser', 'to dance'], ['nager', 'to swim'], ['marcher', 'to walk'],
  ['voyager', 'to travel'], ['habiter', 'to live (somewhere)'], ['visiter', 'to visit'], ['écouter', 'to listen'], ['étudier', 'to study'],
  ['cuisiner', 'to cook'], ['laver', 'to wash'], ['préparer', 'to prepare'], ['fermer', 'to close'], ['gagner', 'to win, to earn'],
  ['choisir', 'to choose'], ['réussir', 'to succeed'], ['grandir', 'to grow up'], ['remplir', 'to fill'], ['réfléchir', 'to think, to reflect'],
  ['obéir', 'to obey'], ['rougir', 'to blush'], ['vieillir', 'to grow old'], ['sauter', 'to jump'], ['tirer', 'to pull, to shoot'],
  ['pousser', 'to push'], ['crier', 'to shout'], ['pleurer', 'to cry'], ['rêver', 'to dream'], ['toucher', 'to touch'],
  ['compter', 'to count'], ['coûter', 'to cost'], ['décider', 'to decide'], ['inviter', 'to invite'], ['rencontrer', 'to meet'],
  ['remercier', 'to thank'], ['soutenir', 'to support'], ['obtenir', 'to obtain'], ['retenir', 'to hold back, to remember'], ['appartenir', 'to belong'],
  ['convenir', 'to suit'], ['prévenir', 'to warn'], ['promettre', 'to promise'], ['admettre', 'to admit'], ['surprendre', 'to surprise'],
  ['décrire', 'to describe'], ['dépendre', 'to depend'], ['défendre', 'to defend'], ['mordre', 'to bite'], ['tendre', 'to hold out'],
  ['apercevoir', 'to notice'], ['décevoir', 'to disappoint'], ['mentir', 'to lie'], ['cueillir', 'to pick'], ['fuir', 'to flee'],
  ['disparaître', 'to disappear'], ['agir', 'to act'], ['nourrir', 'to feed'], ['punir', 'to punish'], ['guérir', 'to heal'],
  ['saisir', 'to seize'], ['fournir', 'to supply'], ['établir', 'to establish'], ['rappeler', 'to call back, to remind'], ['répéter', 'to repeat'],
  ['considérer', 'to consider'], ['célébrer', 'to celebrate'], ['compléter', 'to complete'], ['geler', 'to freeze'], ['peser', 'to weigh'],
  ['créer', 'to create'], ['louer', 'to rent'], ['tuer', 'to kill'], ['saluer', 'to greet'], ['avancer', 'to move forward'],
  ['placer', 'to place'], ['lancer', 'to throw, to launch'], ['ranger', 'to tidy'], ['bouger', 'to move'], ['partager', 'to share'],
];

const VERBS = LIST.slice(0, 200);

/** Verbs that form compound tenses with être. */
const ETRE = new Set(['aller', 'venir', 'arriver', 'partir', 'entrer', 'sortir', 'monter', 'descendre', 'naître', 'mourir',
  'rester', 'tomber', 'retourner', 'devenir', 'revenir', 'rentrer', 'apparaître', 'disparaître']);

/** -ir verbs like finir (finissons). */
const FINIR = new Set(['finir', 'choisir', 'réussir', 'grandir', 'remplir', 'réfléchir', 'obéir', 'rougir', 'vieillir',
  'agir', 'nourrir', 'punir', 'guérir', 'saisir', 'fournir', 'établir']);

type Parts = { present: string[]; ps: [type: 'a' | 'i' | 'u' | 'in', stem: string]; future: string; participle: string };

/** Principal parts of the irregular verbs. */
const IRREGULAR: Record<string, Parts> = {
  être: { present: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], ps: ['u', 'f'], future: 'ser', participle: 'été' },
  avoir: { present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], ps: ['u', 'e'], future: 'aur', participle: 'eu' },
  aller: { present: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], ps: ['a', 'all'], future: 'ir', participle: 'allé' },
  faire: { present: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], ps: ['i', 'f'], future: 'fer', participle: 'fait' },
  dire: { present: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], ps: ['i', 'd'], future: 'dir', participle: 'dit' },
  pouvoir: { present: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], ps: ['u', 'p'], future: 'pourr', participle: 'pu' },
  vouloir: { present: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], ps: ['u', 'voul'], future: 'voudr', participle: 'voulu' },
  savoir: { present: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], ps: ['u', 's'], future: 'saur', participle: 'su' },
  voir: { present: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], ps: ['i', 'v'], future: 'verr', participle: 'vu' },
  venir: { present: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], ps: ['in', 'v'], future: 'viendr', participle: 'venu' },
  tenir: { present: ['tiens', 'tiens', 'tient', 'tenons', 'tenez', 'tiennent'], ps: ['in', 't'], future: 'tiendr', participle: 'tenu' },
  devoir: { present: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], ps: ['u', 'd'], future: 'devr', participle: 'dû' },
  croire: { present: ['crois', 'crois', 'croit', 'croyons', 'croyez', 'croient'], ps: ['u', 'cr'], future: 'croir', participle: 'cru' },
  prendre: { present: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], ps: ['i', 'pr'], future: 'prendr', participle: 'pris' },
  mettre: { present: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], ps: ['i', 'm'], future: 'mettr', participle: 'mis' },
  connaître: { present: ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'], ps: ['u', 'conn'], future: 'connaîtr', participle: 'connu' },
  paraître: { present: ['parais', 'parais', 'paraît', 'paraissons', 'paraissez', 'paraissent'], ps: ['u', 'par'], future: 'paraîtr', participle: 'paru' },
  naître: { present: ['nais', 'nais', 'naît', 'naissons', 'naissez', 'naissent'], ps: ['i', 'naqu'], future: 'naîtr', participle: 'né' },
  vivre: { present: ['vis', 'vis', 'vit', 'vivons', 'vivez', 'vivent'], ps: ['u', 'véc'], future: 'vivr', participle: 'vécu' },
  suivre: { present: ['suis', 'suis', 'suit', 'suivons', 'suivez', 'suivent'], ps: ['i', 'suiv'], future: 'suivr', participle: 'suivi' },
  écrire: { present: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], ps: ['i', 'écriv'], future: 'écrir', participle: 'écrit' },
  lire: { present: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'], ps: ['u', 'l'], future: 'lir', participle: 'lu' },
  boire: { present: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], ps: ['u', 'b'], future: 'boir', participle: 'bu' },
  courir: { present: ['cours', 'cours', 'court', 'courons', 'courez', 'courent'], ps: ['u', 'cour'], future: 'courr', participle: 'couru' },
  mourir: { present: ['meurs', 'meurs', 'meurt', 'mourons', 'mourez', 'meurent'], ps: ['u', 'mour'], future: 'mourr', participle: 'mort' },
  rire: { present: ['ris', 'ris', 'rit', 'rions', 'riez', 'rient'], ps: ['i', 'r'], future: 'rir', participle: 'ri' },
  plaire: { present: ['plais', 'plais', 'plaît', 'plaisons', 'plaisez', 'plaisent'], ps: ['u', 'pl'], future: 'plair', participle: 'plu' },
  battre: { present: ['bats', 'bats', 'bat', 'battons', 'battez', 'battent'], ps: ['i', 'batt'], future: 'battr', participle: 'battu' },
  recevoir: { present: ['reçois', 'reçois', 'reçoit', 'recevons', 'recevez', 'reçoivent'], ps: ['u', 'reç'], future: 'recevr', participle: 'reçu' },
  valoir: { present: ['vaux', 'vaux', 'vaut', 'valons', 'valez', 'valent'], ps: ['u', 'val'], future: 'vaudr', participle: 'valu' },
  asseoir: { present: ['assieds', 'assieds', 'assied', 'asseyons', 'asseyez', 'asseyent'], ps: ['i', 'ass'], future: 'assiér', participle: 'assis' },
  fuir: { present: ['fuis', 'fuis', 'fuit', 'fuyons', 'fuyez', 'fuient'], ps: ['i', 'fu'], future: 'fuir', participle: 'fui' },
  cueillir: { present: ['cueille', 'cueilles', 'cueille', 'cueillons', 'cueillez', 'cueillent'], ps: ['i', 'cueill'], future: 'cueiller', participle: 'cueilli' },
};

/** Verbs built on another verb: apprendre = ap + prendre. */
const PREFIXED: Record<string, [string, string]> = {
  apprendre: ['ap', 'prendre'], comprendre: ['com', 'prendre'], reprendre: ['re', 'prendre'], surprendre: ['sur', 'prendre'],
  permettre: ['per', 'mettre'], promettre: ['pro', 'mettre'], admettre: ['ad', 'mettre'],
  devenir: ['de', 'venir'], revenir: ['re', 'venir'], convenir: ['con', 'venir'], prévenir: ['pré', 'venir'],
  obtenir: ['ob', 'tenir'], retenir: ['re', 'tenir'], soutenir: ['sou', 'tenir'], appartenir: ['appar', 'tenir'],
  reconnaître: ['re', 'connaître'], apparaître: ['ap', 'paraître'], disparaître: ['dis', 'paraître'],
  sourire: ['sou', 'rire'], décrire: ['d', 'écrire'], apercevoir: ['aper', 'recevoir'], décevoir: ['dé', 'recevoir'],
};

const SUBJUNCTIVE: Record<string, string[]> = {
  être: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'],
  avoir: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'],
  aller: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'],
  faire: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'],
  pouvoir: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'],
  savoir: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'],
  vouloir: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'],
  valoir: ['vaille', 'vailles', 'vaille', 'valions', 'valiez', 'vaillent'],
};

const IMPERATIVE: Record<string, string[]> = {
  être: ['sois', 'soyons', 'soyez'], avoir: ['aie', 'ayons', 'ayez'], savoir: ['sache', 'sachons', 'sachez'],
  vouloir: ['veuille', 'veuillons', 'veuillez'], aller: ['va', 'allons', 'allez'],
};

/** Impersonal verbs: only “il”. */
const IMPERSONAL: Record<string, Record<string, string>> = {
  falloir: { present: 'faut', imperfect: 'fallait', ps: 'fallut', future: 'faudra', conditional: 'faudrait', subjunctive: 'faille', participle: 'fallu' },
  pleuvoir: { present: 'pleut', imperfect: 'pleuvait', ps: 'plut', future: 'pleuvra', conditional: 'pleuvrait', subjunctive: 'pleuve', participle: 'plu' },
};

const CIRCUMFLEX: Record<string, string> = { a: 'â', i: 'î', u: 'û' };
function circumflexLast(stem: string) {
  for (let index = stem.length - 1; index >= 0; index--) {
    const mark = CIRCUMFLEX[stem[index]];
    if (mark) return stem.slice(0, index) + mark + stem.slice(index + 1);
  }
  return stem;
}

// ---- -er verbs ---------------------------------------------------------------

/** -e-er verbs that take è before a silent ending (lève, achète). */
const GRAVE = new Set(['lever', 'mener', 'amener', 'emmener', 'promener', 'acheter', 'geler', 'peser', 'enlever', 'élever']);

/** The stem before a silent ending (e, es, ent, and the future): achète, appelle, paie, préfère. */
function heavyStem(stem: string, verb: string, future: boolean) {
  if (verb === 'envoyer' && future) return 'enverr';
  if (/(appel|rappel|jet)$/.test(stem)) return stem + stem.slice(-1);
  if (/[oua]y$/.test(stem)) return stem.slice(0, -1) + 'i';
  if (!future && /é[^aeiouéè]+$/.test(stem)) return stem.replace(/é([^aeiouéè]+)$/, 'è$1');
  if (GRAVE.has(verb)) return stem.replace(/e([^aeiouéè]+)$/, 'è$1');
  return stem;
}

/** ç / ge before a and o: commençons, mangeons. */
function softStem(stem: string) {
  if (stem.endsWith('c')) return stem.slice(0, -1) + 'ç';
  if (stem.endsWith('g')) return stem + 'e';
  return stem;
}

type Forms = {
  present: string[]; imperfect: string[]; ps: string[]; future: string[]; conditional: string[];
  subjunctive: string[]; subjImperfect: string[]; imperative: string[]; participle: string; presentParticiple: string;
};

function erForms(verb: string): Forms {
  const stem = verb.slice(0, -2);
  const silent = [true, true, true, false, false, true];
  const present = ['e', 'es', 'e', 'ons', 'ez', 'ent'].map((ending, index) =>
    (silent[index] ? heavyStem(stem, verb, false) : index === 3 ? softStem(stem) : stem) + ending);
  const imperfect = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'].map((ending) => (ending.startsWith('a') ? softStem(stem) : stem) + ending);
  const ps = ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'].map((ending) => (ending.startsWith('è') ? stem : softStem(stem)) + ending);
  const futureStem = (verb === 'envoyer' ? 'enverr' : heavyStem(stem, verb, true) + 'er').replace(/eer$/, 'eer');
  const future = ['ai', 'as', 'a', 'ons', 'ez', 'ont'].map((ending) => futureStem + ending);
  const conditional = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'].map((ending) => futureStem + ending);
  const subjunctive = ['e', 'es', 'e', 'ions', 'iez', 'ent'].map((ending, index) => (silent[index] ? heavyStem(stem, verb, false) : stem) + ending);
  return {
    present, imperfect, ps, future, conditional, subjunctive,
    subjImperfect: subjImperfectFrom(softStem(stem) + 'a'),
    imperative: [present[0], present[3], present[4]],
    participle: stem + 'é', presentParticiple: softStem(stem) + 'ant',
  };
}

function subjImperfectFrom(base: string) {
  return ['sse', 'sses', 't', 'ssions', 'ssiez', 'ssent'].map((ending) => (ending === 't' ? circumflexLast(base) : base) + ending);
}

const PS_ENDINGS = {
  a: ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'],
  i: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'],
  u: ['us', 'us', 'ut', 'ûmes', 'ûtes', 'urent'],
  in: ['ins', 'ins', 'int', 'înmes', 'întes', 'inrent'],
} as const;

/** Everything from the principal parts (irregular and the regular -ir / -re patterns). */
function fromParts(verb: string, parts: Parts): Forms {
  const { present } = parts;
  const nous = verb === 'être' ? 'ét' : present[3].replace(/ons$/, '');
  const ils = present[5].replace(/ent$/, '').replace(/ont$/, '');
  const imperfect = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'].map((ending) => nous + ending);
  const [type, psStem] = parts.ps;
  const ps = PS_ENDINGS[type].map((ending) => psStem + ending);
  const future = ['ai', 'as', 'a', 'ons', 'ez', 'ont'].map((ending) => parts.future + ending);
  const conditional = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'].map((ending) => parts.future + ending);
  const subjunctive = SUBJUNCTIVE[verb] ?? ['e', 'es', 'e', 'ions', 'iez', 'ent'].map((ending, index) =>
    (index === 3 || index === 4 ? nous : ils) + ending);
  const tu = present[1].endsWith('es') ? present[1].slice(0, -1) : present[1];
  const special: Record<string, string> = { être: 'étant', avoir: 'ayant', savoir: 'sachant' };
  return {
    present, imperfect, ps, future, conditional, subjunctive,
    subjImperfect: subjImperfectFrom(ps[1].replace(/s$/, '')),
    imperative: IMPERATIVE[verb] ?? [tu, present[3], present[4]],
    participle: parts.participle, presentParticiple: special[verb] ?? nous + 'ant',
  };
}

function partsFor(verb: string): Parts {
  if (IRREGULAR[verb]) return IRREGULAR[verb];
  if (FINIR.has(verb)) {
    const stem = verb.slice(0, -2);
    return { present: ['is', 'is', 'it', 'issons', 'issez', 'issent'].map((ending) => stem + ending), ps: ['i', stem], future: verb, participle: stem + 'i' };
  }
  if (verb.endsWith('uire')) {
    const stem = verb.slice(0, -2);
    return { present: ['s', 's', 't', 'sons', 'sez', 'sent'].map((ending) => stem + ending), ps: ['i', stem + 's'], future: stem + 'r', participle: stem + 't' };
  }
  if (verb.endsWith('indre')) {
    const stem = verb.slice(0, -4);
    return { present: ['ns', 'ns', 'nt', 'gnons', 'gnez', 'gnent'].map((ending) => stem + ending), ps: ['i', stem + 'gn'], future: verb.slice(0, -1), participle: stem + 'nt' };
  }
  if (/(vrir|frir)$/.test(verb)) {
    const stem = verb.slice(0, -2);
    return { present: ['e', 'es', 'e', 'ons', 'ez', 'ent'].map((ending) => stem + ending), ps: ['i', stem], future: verb, participle: verb.slice(0, -3) + 'ert' };
  }
  if (/(tir|mir|vir)$/.test(verb)) {
    const short = verb.slice(0, -3);
    const long = verb.slice(0, -2);
    return { present: [short + 's', short + 's', short + 't', long + 'ons', long + 'ez', long + 'ent'], ps: ['i', long], future: verb, participle: long + 'i' };
  }
  // Regular -re: vendre, attendre, perdre …
  const stem = verb.slice(0, -2);
  return { present: ['s', 's', '', 'ons', 'ez', 'ent'].map((ending) => stem + ending), ps: ['i', stem], future: stem + 'r', participle: stem + 'u' };
}

function formsFor(verb: string): Forms {
  const prefixed = PREFIXED[verb];
  if (prefixed) {
    const [prefix, base] = prefixed;
    const forms = formsFor(base);
    const add = (list: string[]) => list.map((form) => prefix + form);
    return {
      present: add(forms.present), imperfect: add(forms.imperfect), ps: add(forms.ps), future: add(forms.future),
      conditional: add(forms.conditional), subjunctive: add(forms.subjunctive), subjImperfect: add(forms.subjImperfect),
      imperative: add(forms.imperative), participle: prefix + forms.participle, presentParticiple: prefix + forms.presentParticiple,
    };
  }
  if (verb.endsWith('er') && verb !== 'aller') return erForms(verb);
  return fromParts(verb, partsFor(verb));
}

// ---- Tables ------------------------------------------------------------------

const elide = (pronoun: string, form: string) => (pronoun === 'je' && /^[aeiouéèêâîôûh]/i.test(form) ? `j’${form}` : `${pronoun} ${form}`);

const AVOIR = {
  present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], imperfect: ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'],
  future: ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'], conditional: ['aurais', 'aurais', 'aurait', 'aurions', 'auriez', 'auraient'],
  subjunctive: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'],
};
const ETRE_AUX = {
  present: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], imperfect: ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'],
  future: ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'], conditional: ['serais', 'serais', 'serait', 'serions', 'seriez', 'seraient'],
  subjunctive: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'],
};

export function conjugate(verb: string): VerbTables {
  const meaning = VERBS.find(([item]) => item === verb)?.[1] ?? '';
  const impersonal = IMPERSONAL[verb];
  if (impersonal) {
    const one = (name: string, hint: string, form: string): VerbTense => ({ name, hint, rows: [['il', form]] });
    return {
      infinitive: verb, meaning,
      extra: [['Participe passé', impersonal.participle]],
      tenses: [
        one('Présent', 'present', `il ${impersonal.present}`), one('Passé composé', 'past (has done)', `il a ${impersonal.participle}`),
        one('Imparfait', 'used to / was doing', `il ${impersonal.imperfect}`), one('Plus-que-parfait', 'had done', `il avait ${impersonal.participle}`),
        one('Passé simple', 'literary past', `il ${impersonal.ps}`), one('Futur simple', 'will', `il ${impersonal.future}`),
        one('Futur antérieur', 'will have done', `il aura ${impersonal.participle}`), one('Conditionnel présent', 'would', `il ${impersonal.conditional}`),
        one('Conditionnel passé', 'would have done', `il aurait ${impersonal.participle}`), one('Subjonctif présent', 'that … (wishes, doubts)', `qu’il ${impersonal.subjunctive}`),
      ],
    };
  }
  const forms = formsFor(verb);
  const etre = ETRE.has(verb);
  const aux = etre ? ETRE_AUX : AVOIR;
  const pp = (index: number) => (etre ? forms.participle + (index < 3 ? '(e)' : '(e)s') : forms.participle);
  const simple = (list: string[]) => list.map((form, index): [string, string] => [PERSONS[index], elide(PERSONS[index].split(' ')[0], form)]);
  const compound = (auxForms: string[]) => auxForms.map((form, index): [string, string] =>
    [PERSONS[index], `${elide(PERSONS[index].split(' ')[0], form)} ${pp(index)}`]);
  const que = (list: string[]) => list.map((form, index): [string, string] => {
    const pronoun = PERSONS[index].split(' ')[0];
    return [PERSONS[index], pronoun === 'je' && /^[aeiouéèêh]/.test(form) ? `que j’${form}` : pronoun.startsWith('il') ? `qu’${pronoun} ${form}` : `que ${pronoun} ${form}`];
  });
  const queCompound = (auxForms: string[]) => que(auxForms.map((form, index) => `${form} ${pp(index)}`));
  const tenses: VerbTense[] = [
    { name: 'Présent', hint: 'present', rows: simple(forms.present) },
    { name: 'Passé composé', hint: 'past (has done)', rows: compound(aux.present) },
    { name: 'Imparfait', hint: 'used to / was doing', rows: simple(forms.imperfect) },
    { name: 'Plus-que-parfait', hint: 'had done', rows: compound(aux.imperfect) },
    { name: 'Passé simple', hint: 'literary past', rows: simple(forms.ps) },
    { name: 'Futur simple', hint: 'will', rows: simple(forms.future) },
    { name: 'Futur antérieur', hint: 'will have done', rows: compound(aux.future) },
    { name: 'Conditionnel présent', hint: 'would', rows: simple(forms.conditional) },
    { name: 'Conditionnel passé', hint: 'would have done', rows: compound(aux.conditional) },
    { name: 'Subjonctif présent', hint: 'that … (wishes, doubts)', rows: que(forms.subjunctive) },
    { name: 'Subjonctif passé', hint: 'that … has done', rows: queCompound(aux.subjunctive) },
    { name: 'Subjonctif imparfait', hint: 'literary', rows: que(forms.subjImperfect) },
    { name: 'Impératif', hint: 'commands', rows: forms.imperative.map((form, index): [string, string] => [['tu', 'nous', 'vous'][index], `${form} !`]) },
  ];
  return {
    infinitive: verb,
    meaning,
    extra: [['Participe présent', forms.presentParticiple], ['Participe passé', forms.participle], ['Auxiliaire', etre ? 'être' : 'avoir']],
    tenses,
  };
}

export const frenchVerbs: VerbBook = {
  verbs: VERBS,
  conjugate,
  ambiguous: ['plus', 'lit', 'place', 'voyage', 'danse', 'change', 'garde', 'compte', 'rêve', 'porte', 'passe', 'marche', 'nage', 'tour', 'mais', 'pas'],
};
