import type { VerbBook, VerbTables, VerbTense } from './types';

// Norwegian (Bokmål): the 200 most used verbs with every tense. Verbs do not
// change by person. Weak verbs follow class 1 (kaste – kastet – kastet),
// 2 (lese – leste – lest), 3 (leve – levde – levd) or 4 (bo – bodde – bodd);
// strong and irregular verbs list their forms.

/** [infinitive, meaning, class (1–4) – strong verbs are listed below]. Most frequent first. */
const LIST: [string, string, (1 | 2 | 3 | 4)?][] = [
  ['være', 'to be'], ['ha', 'to have'], ['kunne', 'can'], ['bli', 'to become'], ['få', 'to get, may'],
  ['gjøre', 'to do, to make'], ['si', 'to say'], ['komme', 'to come'], ['skulle', 'shall, will'], ['ville', 'to want'],
  ['måtte', 'must'], ['gå', 'to go, to walk'], ['se', 'to see'], ['ta', 'to take'], ['gi', 'to give'],
  ['vite', 'to know (facts)'], ['finnes', 'to exist (there is)'], ['stå', 'to stand'], ['tenke', 'to think', 2], ['synes', 'to think, to find'],
  ['tro', 'to believe', 4], ['like', 'to like', 2], ['føle', 'to feel', 2], ['kjenne', 'to know (people)', 2], ['holde', 'to hold'],
  ['sette', 'to put, to set'], ['legge', 'to lay, to put'], ['ligge', 'to lie'], ['sitte', 'to sit'], ['leve', 'to live', 3],
  ['bo', 'to live (somewhere)', 4], ['snakke', 'to talk', 1], ['prate', 'to chat', 1], ['spørre', 'to ask'], ['svare', 'to answer', 1],
  ['begynne', 'to begin', 2], ['slutte', 'to stop, to quit', 1], ['jobbe', 'to work', 1], ['arbeide', 'to work', 1], ['spille', 'to play', 2],
  ['høre', 'to hear', 2], ['lytte', 'to listen', 1], ['lese', 'to read', 2], ['skrive', 'to write'], ['spise', 'to eat', 2],
  ['drikke', 'to drink'], ['sove', 'to sleep'], ['våkne', 'to wake up', 1], ['kjøpe', 'to buy', 2], ['selge', 'to sell'],
  ['betale', 'to pay', 2], ['koste', 'to cost', 1], ['reise', 'to travel', 2], ['kjøre', 'to drive', 2], ['fly', 'to fly'],
  ['sykle', 'to cycle', 1], ['svømme', 'to swim', 2], ['løpe', 'to run'], ['hjelpe', 'to help'], ['trenge', 'to need', 2],
  ['bruke', 'to use', 2], ['prøve', 'to try', 3], ['forstå', 'to understand'], ['glemme', 'to forget', 2], ['huske', 'to remember', 1],
  ['lære', 'to learn, to teach', 2], ['studere', 'to study', 2], ['treffe', 'to meet'], ['møte', 'to meet', 2], ['ringe', 'to call (phone)', 2],
  ['sende', 'to send', 2], ['åpne', 'to open', 1], ['lukke', 'to close', 1], ['lage', 'to make, to cook', 1], ['vaske', 'to wash', 1],
  ['rydde', 'to tidy up', 1], ['handle', 'to shop', 1], ['synge', 'to sing'], ['danse', 'to dance', 1], ['le', 'to laugh'],
  ['gråte', 'to cry'], ['smile', 'to smile', 2], ['elske', 'to love', 1], ['hate', 'to hate', 1], ['håpe', 'to hope', 1],
  ['ønske', 'to wish', 1], ['takke', 'to thank', 1], ['vente', 'to wait', 1], ['vise', 'to show', 2], ['fortelle', 'to tell'],
  ['forklare', 'to explain', 2], ['bestemme', 'to decide', 2], ['velge', 'to choose'], ['bytte', 'to swap, to change', 1], ['endre', 'to change', 1],
  ['flytte', 'to move', 1], ['leie', 'to rent', 3], ['låne', 'to borrow, to lend', 2], ['eie', 'to own', 3], ['bære', 'to carry'],
  ['dra', 'to leave, to pull'], ['trekke', 'to pull, to draw'], ['kaste', 'to throw', 1], ['finne', 'to find'], ['lete', 'to search', 1],
  ['søke', 'to search, to apply', 2], ['miste', 'to lose', 1], ['tape', 'to lose (a game)', 2], ['vinne', 'to win'], ['dø', 'to die'],
  ['vokse', 'to grow', 2], ['falle', 'to fall'], ['stige', 'to rise, to climb'], ['regne', 'to rain, to calculate', 1], ['snø', 'to snow', 4],
  ['blåse', 'to blow', 2], ['fryse', 'to freeze'], ['brenne', 'to burn', 2], ['skinne', 'to shine', 2], ['slå', 'to hit'],
  ['sparke', 'to kick', 1], ['hoppe', 'to jump', 1], ['stoppe', 'to stop', 1],
  ['fortsette', 'to continue'], ['stille', 'to put (upright)', 2], ['henge', 'to hang'], ['fylle', 'to fill', 2],
  ['dele', 'to share', 2], ['telle', 'to count'], ['tegne', 'to draw', 1],
  ['male', 'to paint', 2], ['bygge', 'to build', 1], ['reparere', 'to repair', 2], ['rope', 'to shout', 2],
  ['love', 'to promise', 1], ['lyve', 'to lie (not tell the truth)'], ['stjele', 'to steal'], ['gjemme', 'to hide', 2],
  ['beskytte', 'to protect', 1], ['redde', 'to save, to rescue', 1], ['hvile', 'to rest', 2], ['drømme', 'to dream', 2],
  ['dusje', 'to shower', 1], ['bake', 'to bake', 2], ['steke', 'to fry', 2], ['koke', 'to boil, to cook', 2],
  ['smake', 'to taste', 2], ['lukte', 'to smell', 1], ['merke', 'to notice', 1], ['oppdage', 'to discover', 1],
  ['lure', 'to wonder', 2], ['tørre', 'to dare'], ['orke', 'to have the energy', 1], ['rekke', 'to have time, to reach'], ['la', 'to let'],
  ['virke', 'to seem, to work', 1], ['hete', 'to be called'], ['kalle', 'to call', 2], ['nevne', 'to mention', 2], ['invitere', 'to invite', 2],
  ['feire', 'to celebrate', 1], ['kysse', 'to kiss', 1], ['klemme', 'to hug', 2], ['savne', 'to miss', 1], ['trene', 'to train', 2],
  ['lande', 'to land', 1], ['starte', 'to start', 1], ['parkere', 'to park', 2], ['spare', 'to save', 2], ['tjene', 'to earn', 2],
  ['mene', 'to mean, to think', 2], ['bety', 'to mean', 4], ['gjelde', 'to apply, to concern'], ['passe', 'to fit, to look after', 1], ['skje', 'to happen', 4],
  ['beholde', 'to keep'], ['forlate', 'to leave'], ['besøke', 'to visit', 2], ['følge', 'to follow'], ['styre', 'to steer, to govern', 2],
  ['ordne', 'to arrange', 1], ['planlegge', 'to plan'], ['diskutere', 'to discuss', 2], ['foreslå', 'to suggest'], ['tilby', 'to offer'],
  ['kreve', 'to demand', 3], ['tillate', 'to allow'], ['forby', 'to forbid'], ['lykkes', 'to succeed'], ['øve', 'to practise', 3],
  ['oversette', 'to translate'], ['hente', 'to fetch', 1], ['pakke', 'to pack', 1], ['bestille', 'to order, to book', 2], ['anbefale', 'to recommend', 2],
  ['gifte', 'to marry', 1], ['snu', 'to turn', 4], ['nå', 'to reach', 4], ['bite', 'to bite'], ['burde', 'ought to, should'],
];

const VERBS = LIST.slice(0, 200);

/** Strong and irregular verbs: [present, past, participle, imperative]. */
const STRONG: Record<string, [string, string, string, string?]> = {
  være: ['er', 'var', 'vært', 'vær'], ha: ['har', 'hadde', 'hatt', 'ha'], kunne: ['kan', 'kunne', 'kunnet'], bli: ['blir', 'ble', 'blitt', 'bli'],
  få: ['får', 'fikk', 'fått', 'få'], gjøre: ['gjør', 'gjorde', 'gjort', 'gjør'], si: ['sier', 'sa', 'sagt', 'si'], komme: ['kommer', 'kom', 'kommet', 'kom'],
  skulle: ['skal', 'skulle', 'skullet'], ville: ['vil', 'ville', 'villet'], måtte: ['må', 'måtte', 'måttet'], burde: ['bør', 'burde', 'burdet'],
  gå: ['går', 'gikk', 'gått', 'gå'], se: ['ser', 'så', 'sett', 'se'], ta: ['tar', 'tok', 'tatt', 'ta'], gi: ['gir', 'ga', 'gitt', 'gi'],
  vite: ['vet', 'visste', 'visst', 'vit'], finnes: ['finnes', 'fantes', 'funnes'], stå: ['står', 'sto', 'stått', 'stå'], synes: ['synes', 'syntes', 'synes'],
  holde: ['holder', 'holdt', 'holdt', 'hold'], sette: ['setter', 'satte', 'satt', 'sett'], legge: ['legger', 'la', 'lagt', 'legg'],
  ligge: ['ligger', 'lå', 'ligget', 'ligg'], sitte: ['sitter', 'satt', 'sittet', 'sitt'], spørre: ['spør', 'spurte', 'spurt', 'spør'],
  skrive: ['skriver', 'skrev', 'skrevet', 'skriv'], drikke: ['drikker', 'drakk', 'drukket', 'drikk'], sove: ['sover', 'sov', 'sovet', 'sov'],
  selge: ['selger', 'solgte', 'solgt', 'selg'], fly: ['flyr', 'fløy', 'fløyet', 'fly'], løpe: ['løper', 'løp', 'løpt', 'løp'],
  hjelpe: ['hjelper', 'hjalp', 'hjulpet', 'hjelp'], forstå: ['forstår', 'forsto', 'forstått', 'forstå'], treffe: ['treffer', 'traff', 'truffet', 'treff'],
  synge: ['synger', 'sang', 'sunget', 'syng'], le: ['ler', 'lo', 'ledd', 'le'], gråte: ['gråter', 'gråt', 'grått', 'gråt'],
  fortelle: ['forteller', 'fortalte', 'fortalt', 'fortell'], velge: ['velger', 'valgte', 'valgt', 'velg'], bære: ['bærer', 'bar', 'båret', 'bær'],
  dra: ['drar', 'dro', 'dratt', 'dra'], trekke: ['trekker', 'trakk', 'trukket', 'trekk'], finne: ['finner', 'fant', 'funnet', 'finn'],
  vinne: ['vinner', 'vant', 'vunnet', 'vinn'], dø: ['dør', 'døde', 'dødd', 'dø'], falle: ['faller', 'falt', 'falt', 'fall'],
  stige: ['stiger', 'steg', 'steget', 'stig'], fryse: ['fryser', 'frøs', 'frosset', 'frys'], slå: ['slår', 'slo', 'slått', 'slå'],
  fortsette: ['fortsetter', 'fortsatte', 'fortsatt', 'fortsett'], henge: ['henger', 'hang', 'hengt', 'heng'], telle: ['teller', 'talte', 'talt', 'tell'],
  lyve: ['lyver', 'løy', 'løyet', 'lyv'], stjele: ['stjeler', 'stjal', 'stjålet', 'stjel'], tørre: ['tør', 'turte', 'turt'],
  rekke: ['rekker', 'rakk', 'rukket', 'rekk'], la: ['lar', 'lot', 'latt', 'la'], hete: ['heter', 'het', 'hett'],
  gjelde: ['gjelder', 'gjaldt', 'gjeldt'], beholde: ['beholder', 'beholdt', 'beholdt', 'behold'], forlate: ['forlater', 'forlot', 'forlatt', 'forlat'],
  følge: ['følger', 'fulgte', 'fulgt', 'følg'], planlegge: ['planlegger', 'planla', 'planlagt', 'planlegg'], foreslå: ['foreslår', 'foreslo', 'foreslått', 'foreslå'],
  tilby: ['tilbyr', 'tilbød', 'tilbudt', 'tilby'], tillate: ['tillater', 'tillot', 'tillatt', 'tillat'], forby: ['forbyr', 'forbød', 'forbudt', 'forby'],
  lykkes: ['lykkes', 'lyktes', 'lyktes'], oversette: ['oversetter', 'oversatte', 'oversatt', 'oversett'], bite: ['biter', 'bet', 'bitt', 'bit'],
};

const NO_IMPERATIVE = new Set(['kunne', 'skulle', 'ville', 'måtte', 'burde', 'finnes', 'synes', 'lykkes', 'tørre', 'hete', 'gjelde', 'skje', 'snø', 'regne']);

/** The command form: the stem, but keep -e after a consonant + l/r and after pn/kn (sykle!, åpne!) and write one m (glem!). */
function imperativeOf(verb: string) {
  if (!verb.endsWith('e')) return verb;
  const stem = verb.slice(0, -1);
  if ((/[^aeiouyæøå][lr]$/.test(stem) && stem.at(-1) !== stem.at(-2)) || /[pk]n$/.test(stem)) return verb;
  return stem.replace(/mm$/, 'm');
}

/** Present, past, participle and imperative of a weak verb. */
function weak(verb: string, cls: 1 | 2 | 3 | 4): [string, string, string, string] {
  const imperative = imperativeOf(verb);
  if (cls === 4) return [verb + 'r', verb + 'dde', verb + 'dd', imperative];
  const stem = verb.slice(0, -1);
  if (cls === 1) return [verb + 'r', stem + 'et', stem + 'et', imperative];
  if (cls === 3) return [verb + 'r', stem + 'de', stem + 'd', imperative];
  const short = /(ll|mm|nn|ss)$/.test(stem) ? stem.slice(0, -1) : stem; // kjenne → kjente, spille → spilte
  if (/t$/.test(short)) return [verb + 'r', short + 'te', short + 't', imperative]; // møte → møtte, møtt
  return [verb + 'r', short + 'te', short + 't', imperative];
}

export function conjugate(verb: string): VerbTables {
  const entry = VERBS.find(([item]) => item === verb);
  const meaning = entry?.[1] ?? '';
  const [present, past, participle, imperative] = STRONG[verb] ?? weak(verb, entry?.[2] ?? 1);
  const everyone = 'jeg / du / han / hun / vi / dere / de';
  const one = (form: string): [string, string][] => [[everyone, form]];
  const tenses: VerbTense[] = [
    { name: 'Presens', hint: 'present', rows: one(present) },
    { name: 'Preteritum', hint: 'simple past', rows: one(past) },
    { name: 'Perfektum', hint: 'has done', rows: one(`har ${participle}`) },
    { name: 'Pluskvamperfektum', hint: 'had done', rows: one(`hadde ${participle}`) },
    { name: 'Futurum', hint: 'will', rows: [[everyone, `skal ${verb}`], [everyone + ' (forecast)', `kommer til å ${verb}`]] },
    { name: 'Futurum perfektum', hint: 'will have done', rows: one(`skal ha ${participle}`) },
    { name: 'Kondisjonalis', hint: 'would', rows: one(`ville ${verb}`) },
    { name: 'Kondisjonalis perfektum', hint: 'would have done', rows: one(`ville ha ${participle}`) },
  ];
  if (!NO_IMPERATIVE.has(verb) && imperative) tenses.push({ name: 'Imperativ', hint: 'commands', rows: [['du / dere', `${imperative[0].toUpperCase()}${imperative.slice(1)}!`]] });
  return {
    infinitive: `å ${verb}`,
    meaning,
    extra: [['Perfektum partisipp', participle], ['Presens partisipp', verb.endsWith('e') ? verb + 'nde' : verb + 'ende']],
    tenses,
  };
}

export const norwegianVerbs: VerbBook = {
  verbs: VERBS.map(([verb, meaning]) => [verb, meaning]),
  conjugate,
  ambiguous: ['like', 'var', 'så', 'sett', 'fly', 'bar', 'fall', 'vant', 'hold', 'sitt', 'tro', 'sang', 'løp', 'reise', 'la', 'le', 'se', 'nå', 'bet', 'kom', 'satt', 'hopp', 'stopp', 'lag', 'kast', 'spill', 'dans', 'håp', 'lov', 'mål', 'del', 'pass', 'snø', 'regn', 'start'],
};
