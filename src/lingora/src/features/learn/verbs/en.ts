import type { VerbBook, VerbTables, VerbTense } from './types';

// English: the 200 most used verbs with every tense, simple and continuous.
// Regular verbs follow the spelling rules (stops, tries, stopping, making,
// stopped, tried); irregular verbs list their past and past participle.

const PERSONS = ['I', 'you', 'he / she / it', 'we', 'they'];
const SUBJECTS = ['I', 'you', 'he', 'we', 'they'];

/** [infinitive, meaning in German for the explanation]. Most frequent first. */
const LIST: [string, string][] = [
  ['be', 'sein'], ['have', 'haben'], ['do', 'tun, machen'], ['say', 'sagen'], ['go', 'gehen'],
  ['get', 'bekommen, werden'], ['make', 'machen'], ['know', 'wissen, kennen'], ['think', 'denken'], ['take', 'nehmen'],
  ['see', 'sehen'], ['come', 'kommen'], ['want', 'wollen'], ['look', 'schauen'], ['use', 'benutzen'],
  ['find', 'finden'], ['give', 'geben'], ['tell', 'erzählen, sagen'], ['work', 'arbeiten'], ['call', 'rufen, anrufen'],
  ['try', 'versuchen'], ['ask', 'fragen'], ['need', 'brauchen'], ['feel', 'fühlen'], ['become', 'werden'],
  ['leave', 'verlassen'], ['put', 'legen, stellen'], ['mean', 'bedeuten, meinen'], ['keep', 'behalten'], ['let', 'lassen'],
  ['begin', 'beginnen'], ['seem', 'scheinen'], ['help', 'helfen'], ['talk', 'reden'], ['turn', 'drehen, abbiegen'],
  ['start', 'anfangen'], ['show', 'zeigen'], ['hear', 'hören'], ['play', 'spielen'], ['run', 'rennen'],
  ['move', 'bewegen, umziehen'], ['like', 'mögen'], ['live', 'leben, wohnen'], ['believe', 'glauben'], ['hold', 'halten'],
  ['bring', 'bringen'], ['happen', 'passieren'], ['write', 'schreiben'], ['sit', 'sitzen'], ['stand', 'stehen'],
  ['lose', 'verlieren'], ['pay', 'bezahlen'], ['meet', 'treffen'], ['include', 'einschließen'], ['continue', 'weitermachen'],
  ['set', 'setzen, stellen'], ['learn', 'lernen'], ['change', 'ändern'], ['lead', 'führen'], ['understand', 'verstehen'],
  ['watch', 'anschauen'], ['follow', 'folgen'], ['stop', 'anhalten, aufhören'], ['create', 'erschaffen'], ['speak', 'sprechen'],
  ['read', 'lesen'], ['allow', 'erlauben'], ['add', 'hinzufügen'], ['spend', 'ausgeben, verbringen'], ['grow', 'wachsen'],
  ['open', 'öffnen'], ['walk', 'gehen, spazieren'], ['win', 'gewinnen'], ['offer', 'anbieten'], ['remember', 'sich erinnern'],
  ['love', 'lieben'], ['consider', 'erwägen'], ['appear', 'erscheinen'], ['buy', 'kaufen'], ['wait', 'warten'],
  ['serve', 'servieren, dienen'], ['die', 'sterben'], ['send', 'schicken'], ['expect', 'erwarten'], ['build', 'bauen'],
  ['stay', 'bleiben'], ['fall', 'fallen'], ['cut', 'schneiden'], ['reach', 'erreichen'], ['remain', 'bleiben'],
  ['suggest', 'vorschlagen'], ['raise', 'erheben'], ['pass', 'vorbeigehen, bestehen'], ['sell', 'verkaufen'], ['decide', 'entscheiden'],
  ['pull', 'ziehen'], ['break', 'brechen'], ['explain', 'erklären'], ['hope', 'hoffen'], ['carry', 'tragen'],
  ['drive', 'fahren'], ['eat', 'essen'], ['drink', 'trinken'], ['sleep', 'schlafen'], ['swim', 'schwimmen'],
  ['sing', 'singen'], ['dance', 'tanzen'], ['cook', 'kochen'], ['clean', 'putzen'], ['wash', 'waschen'],
  ['travel', 'reisen'], ['visit', 'besuchen'], ['fly', 'fliegen'], ['catch', 'fangen'], ['throw', 'werfen'],
  ['teach', 'unterrichten'], ['study', 'studieren, lernen'], ['forget', 'vergessen'], ['choose', 'wählen'], ['wear', 'tragen (Kleidung)'],
  ['steal', 'stehlen'], ['hide', 'verstecken'], ['ride', 'reiten, fahren'], ['wake', 'aufwachen'], ['draw', 'zeichnen'],
  ['fight', 'kämpfen'], ['feed', 'füttern'], ['hang', 'hängen'], ['hit', 'schlagen'], ['hurt', 'verletzen'],
  ['lend', 'leihen'], ['lie', 'liegen'], ['ring', 'klingeln'], ['shine', 'scheinen'], ['shut', 'schließen'],
  ['smell', 'riechen'], ['spread', 'verbreiten'], ['blow', 'blasen'], ['burn', 'brennen'], ['dig', 'graben'],
  ['dream', 'träumen'], ['forgive', 'vergeben'], ['freeze', 'frieren'], ['prove', 'beweisen'], ['beat', 'schlagen, besiegen'],
  ['cost', 'kosten'], ['deal', 'handeln'], ['close', 'schließen'], ['laugh', 'lachen'], ['cry', 'weinen'],
  ['smile', 'lächeln'], ['enjoy', 'genießen'], ['finish', 'beenden'], ['plan', 'planen'], ['prefer', 'bevorzugen'],
  ['agree', 'zustimmen'], ['arrive', 'ankommen'], ['answer', 'antworten'], ['borrow', 'ausleihen'], ['describe', 'beschreiben'],
  ['discuss', 'besprechen'], ['enter', 'betreten'], ['fill', 'füllen'], ['fix', 'reparieren'], ['hate', 'hassen'],
  ['hurry', 'sich beeilen'], ['introduce', 'vorstellen'], ['invite', 'einladen'], ['join', 'beitreten, mitmachen'], ['jump', 'springen'],
  ['kiss', 'küssen'], ['listen', 'zuhören'], ['miss', 'vermissen, verpassen'], ['order', 'bestellen'], ['paint', 'malen'],
  ['pick', 'pflücken, auswählen'], ['practise', 'üben'], ['promise', 'versprechen'], ['push', 'drücken'], ['rain', 'regnen'],
  ['repeat', 'wiederholen'], ['rest', 'sich ausruhen'], ['save', 'sparen, retten'], ['share', 'teilen'], ['shout', 'rufen, schreien'],
  ['snow', 'schneien'], ['thank', 'danken'], ['touch', 'berühren'], ['translate', 'übersetzen'], ['wish', 'wünschen'],
  ['worry', 'sich Sorgen machen'], ['belong', 'gehören'], ['check', 'prüfen'], ['collect', 'sammeln'], ['compare', 'vergleichen'],
  ['complain', 'sich beschweren'], ['copy', 'kopieren'], ['count', 'zählen'], ['cover', 'bedecken'], ['cross', 'überqueren'],
  ['earn', 'verdienen'], ['fail', 'scheitern'], ['guess', 'raten'], ['imagine', 'sich vorstellen'], ['improve', 'verbessern'],
  ['manage', 'schaffen, leiten'], ['marry', 'heiraten'], ['notice', 'bemerken'], ['prepare', 'vorbereiten'], ['return', 'zurückkehren'],
];

const VERBS = LIST.slice(0, 200);

/** Irregular verbs: [past, past participle]. */
const IRREGULAR: Record<string, [string, string]> = {
  be: ['was / were', 'been'], have: ['had', 'had'], do: ['did', 'done'], say: ['said', 'said'], go: ['went', 'gone'],
  get: ['got', 'got'], make: ['made', 'made'], know: ['knew', 'known'], think: ['thought', 'thought'], take: ['took', 'taken'],
  see: ['saw', 'seen'], come: ['came', 'come'], find: ['found', 'found'], give: ['gave', 'given'], tell: ['told', 'told'],
  feel: ['felt', 'felt'], become: ['became', 'become'], leave: ['left', 'left'], put: ['put', 'put'], mean: ['meant', 'meant'],
  keep: ['kept', 'kept'], let: ['let', 'let'], begin: ['began', 'begun'], show: ['showed', 'shown'], hear: ['heard', 'heard'],
  run: ['ran', 'run'], hold: ['held', 'held'], bring: ['brought', 'brought'], write: ['wrote', 'written'], sit: ['sat', 'sat'],
  stand: ['stood', 'stood'], lose: ['lost', 'lost'], pay: ['paid', 'paid'], meet: ['met', 'met'], set: ['set', 'set'],
  learn: ['learnt / learned', 'learnt / learned'], lead: ['led', 'led'], understand: ['understood', 'understood'], speak: ['spoke', 'spoken'],
  read: ['read', 'read'], spend: ['spent', 'spent'], grow: ['grew', 'grown'], win: ['won', 'won'], buy: ['bought', 'bought'],
  send: ['sent', 'sent'], build: ['built', 'built'], fall: ['fell', 'fallen'], cut: ['cut', 'cut'], sell: ['sold', 'sold'],
  break: ['broke', 'broken'], drive: ['drove', 'driven'], eat: ['ate', 'eaten'], drink: ['drank', 'drunk'], sleep: ['slept', 'slept'],
  swim: ['swam', 'swum'], sing: ['sang', 'sung'], fly: ['flew', 'flown'], catch: ['caught', 'caught'], throw: ['threw', 'thrown'],
  teach: ['taught', 'taught'], forget: ['forgot', 'forgotten'], choose: ['chose', 'chosen'], wear: ['wore', 'worn'], steal: ['stole', 'stolen'],
  hide: ['hid', 'hidden'], ride: ['rode', 'ridden'], wake: ['woke', 'woken'], draw: ['drew', 'drawn'], fight: ['fought', 'fought'],
  feed: ['fed', 'fed'], hang: ['hung', 'hung'], hit: ['hit', 'hit'], hurt: ['hurt', 'hurt'], lend: ['lent', 'lent'],
  lie: ['lay', 'lain'], ring: ['rang', 'rung'], shine: ['shone', 'shone'], shut: ['shut', 'shut'], smell: ['smelt / smelled', 'smelt / smelled'],
  spread: ['spread', 'spread'], blow: ['blew', 'blown'], burn: ['burnt / burned', 'burnt / burned'], dig: ['dug', 'dug'],
  dream: ['dreamt / dreamed', 'dreamt / dreamed'], forgive: ['forgave', 'forgiven'], freeze: ['froze', 'frozen'], beat: ['beat', 'beaten'],
  cost: ['cost', 'cost'], deal: ['dealt', 'dealt'], prove: ['proved', 'proven'],
};

/** One-syllable verbs and stressed endings that double the last consonant (stop → stopped). */
const DOUBLE = new Set(['stop', 'plan', 'prefer', 'drop', 'shop', 'admit', 'regret', 'travel', 'control', 'begin', 'run', 'swim',
  'sit', 'get', 'put', 'cut', 'set', 'let', 'win', 'hit', 'shut', 'dig', 'forget', 'occur', 'refer', 'chat', 'jog', 'rob', 'hug']);

function thirdPerson(verb: string) {
  if (verb === 'have') return 'has';
  if (verb === 'be') return 'is';
  if (verb === 'do' || verb === 'go') return verb + 'es';
  if (/[^aeiou]y$/.test(verb)) return verb.slice(0, -1) + 'ies';
  if (/(s|sh|ch|x|z|o)$/.test(verb)) return verb + 'es';
  return verb + 's';
}

function ingForm(verb: string) {
  if (verb === 'be') return 'being';
  if (verb.endsWith('ie')) return verb.slice(0, -2) + 'ying';
  if (/[^aeiou]e$/.test(verb) && verb !== 'be' && !verb.endsWith('ee')) return verb.slice(0, -1) + 'ing';
  if (DOUBLE.has(verb)) return verb + verb.slice(-1) + 'ing';
  return verb + 'ing';
}

function edForm(verb: string) {
  if (verb.endsWith('e')) return verb + 'd';
  if (/[^aeiou]y$/.test(verb)) return verb.slice(0, -1) + 'ied';
  if (DOUBLE.has(verb)) return verb + verb.slice(-1) + 'ed';
  return verb + 'ed';
}

export function conjugate(verb: string): VerbTables {
  const meaning = VERBS.find(([item]) => item === verb)?.[1] ?? '';
  const [past, participle] = IRREGULAR[verb] ?? [edForm(verb), edForm(verb)];
  const ing = ingForm(verb);
  const rows = (forms: string[]) => forms.map((form, index): [string, string] => [PERSONS[index], `${SUBJECTS[index]} ${form}`]);
  const same = (form: string) => rows(SUBJECTS.map(() => form));
  const present = verb === 'be' ? ['am', 'are', 'is', 'are', 'are'] : [verb, verb, thirdPerson(verb), verb, verb];
  const pastForms = verb === 'be' ? ['was', 'were', 'was', 'were', 'were'] : SUBJECTS.map(() => past);
  const beNow = ['am', 'are', 'is', 'are', 'are'];
  const bePast = ['was', 'were', 'was', 'were', 'were'];
  const haveNow = ['have', 'have', 'has', 'have', 'have'];
  const tenses: VerbTense[] = [
    { name: 'Present simple', hint: 'habits, facts', rows: rows(present) },
    { name: 'Present continuous', hint: 'happening now', rows: rows(beNow.map((be) => `${be} ${ing}`)) },
    { name: 'Past simple', hint: 'finished past', rows: rows(pastForms) },
    { name: 'Past continuous', hint: 'was doing', rows: rows(bePast.map((be) => `${be} ${ing}`)) },
    { name: 'Present perfect', hint: 'has done (up to now)', rows: rows(haveNow.map((have) => `${have} ${participle}`)) },
    { name: 'Present perfect continuous', hint: 'has been doing', rows: rows(haveNow.map((have) => `${have} been ${ing}`)) },
    { name: 'Past perfect', hint: 'had done', rows: same(`had ${participle}`) },
    { name: 'Past perfect continuous', hint: 'had been doing', rows: same(`had been ${ing}`) },
    { name: 'Future (will)', hint: 'will', rows: same(`will ${verb}`) },
    { name: 'Future (going to)', hint: 'plans', rows: rows(beNow.map((be) => `${be} going to ${verb}`)) },
    { name: 'Future continuous', hint: 'will be doing', rows: same(`will be ${ing}`) },
    { name: 'Future perfect', hint: 'will have done', rows: same(`will have ${participle}`) },
    { name: 'Conditional', hint: 'would', rows: same(`would ${verb}`) },
    { name: 'Conditional perfect', hint: 'would have done', rows: same(`would have ${participle}`) },
    { name: 'Imperative', hint: 'commands', rows: [['you', `${verb[0].toUpperCase()}${verb.slice(1)}!`], ['you (negative)', `Don’t ${verb}!`], ['we', `Let’s ${verb}!`]] },
  ];
  return {
    infinitive: `to ${verb}`,
    meaning,
    extra: [['Past', past], ['Past participle', participle], ['-ing form', ing]],
    tenses,
  };
}

export const englishVerbs: VerbBook = {
  verbs: VERBS.map(([verb, meaning]) => [verb, meaning]),
  conjugate,
  ambiguous: ['kind', 'last', 'well', 'still', 'back', 'right', 'free', 'light', 'set', 'like', 'will', 'can'],
};
