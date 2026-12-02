import type { VerbBook, VerbTables, VerbTense } from './types';

// Dutch: the 200 most used verbs with every tense. Weak verbs follow the
// 't kofschip rule (werkte, woonde); the stem follows the spelling rules
// (maken → maak, zeggen → zeg, leven → leef). Strong verbs list their past and
// participle; separable verbs (opbellen → ik bel op) are split on top.

const PERSONS = ['ik', 'jij', 'hij / zij / het', 'wij', 'jullie', 'zij'];

/** [infinitive, meaning]. Most frequent first. */
const LIST: [string, string][] = [
  ['zijn', 'to be'], ['hebben', 'to have'], ['worden', 'to become'], ['kunnen', 'can'], ['moeten', 'must'],
  ['willen', 'to want'], ['mogen', 'may'], ['gaan', 'to go'], ['komen', 'to come'], ['doen', 'to do'],
  ['zien', 'to see'], ['zeggen', 'to say'], ['maken', 'to make'], ['geven', 'to give'], ['weten', 'to know (facts)'],
  ['staan', 'to stand'], ['liggen', 'to lie'], ['zitten', 'to sit'], ['krijgen', 'to get'], ['nemen', 'to take'],
  ['laten', 'to let'], ['vinden', 'to find, to think'], ['denken', 'to think'], ['houden', 'to hold, to love'], ['brengen', 'to bring'],
  ['kopen', 'to buy'], ['zoeken', 'to look for'], ['spreken', 'to speak'], ['praten', 'to talk'], ['lopen', 'to walk'],
  ['rijden', 'to drive, to ride'], ['vliegen', 'to fly'], ['zwemmen', 'to swim'], ['schrijven', 'to write'], ['lezen', 'to read'],
  ['eten', 'to eat'], ['drinken', 'to drink'], ['slapen', 'to sleep'], ['werken', 'to work'], ['wonen', 'to live'],
  ['leren', 'to learn, to teach'], ['studeren', 'to study'], ['spelen', 'to play'], ['kijken', 'to look, to watch'], ['luisteren', 'to listen'],
  ['horen', 'to hear'], ['vragen', 'to ask'], ['antwoorden', 'to answer'], ['beginnen', 'to begin'], ['blijven', 'to stay'],
  ['sterven', 'to die'], ['helpen', 'to help'], ['betalen', 'to pay'], ['verkopen', 'to sell'], ['vergeten', 'to forget'],
  ['verliezen', 'to lose'], ['winnen', 'to win'], ['begrijpen', 'to understand'], ['beloven', 'to promise'], ['bezoeken', 'to visit'],
  ['vertellen', 'to tell'], ['openen', 'to open'], ['sluiten', 'to close'], ['koken', 'to cook'], ['wassen', 'to wash'],
  ['schoonmaken', 'to clean'], ['dansen', 'to dance'], ['zingen', 'to sing'], ['reizen', 'to travel'], ['wandelen', 'to walk, to hike'],
  ['fietsen', 'to cycle'], ['bellen', 'to call (phone)'], ['opbellen', 'to ring up'], ['opstaan', 'to get up'], ['aankomen', 'to arrive'],
  ['meenemen', 'to take along'], ['uitgaan', 'to go out'], ['terugkomen', 'to come back'], ['afspreken', 'to arrange'], ['opruimen', 'to tidy up'],
  ['binnenkomen', 'to come in'], ['schijnen', 'to shine, to seem'], ['trekken', 'to pull'], ['dragen', 'to carry, to wear'], ['vallen', 'to fall'],
  ['roepen', 'to call'], ['lachen', 'to laugh'], ['huilen', 'to cry'], ['hopen', 'to hope'], ['wensen', 'to wish'],
  ['danken', 'to thank'], ['tellen', 'to count'], ['rekenen', 'to calculate'], ['tekenen', 'to draw'], ['schilderen', 'to paint'],
  ['bouwen', 'to build'], ['regenen', 'to rain'], ['sneeuwen', 'to snow'], ['kloppen', 'to knock, to be right'], ['passen', 'to fit'],
  ['smaken', 'to taste'], ['bieden', 'to offer'], ['verbieden', 'to forbid'], ['kiezen', 'to choose'], ['veranderen', 'to change'],
  ['wisselen', 'to exchange'], ['sturen', 'to send'], ['halen', 'to fetch'], ['duwen', 'to push'], ['springen', 'to jump'],
  ['rennen', 'to run'], ['stijgen', 'to rise'], ['vriezen', 'to freeze'], ['branden', 'to burn'], ['meten', 'to measure'],
  ['repareren', 'to repair'], ['telefoneren', 'to phone'], ['fotograferen', 'to take photos'], ['bespreken', 'to discuss'], ['gebeuren', 'to happen'],
  ['proberen', 'to try'], ['liegen', 'to lie (not tell the truth)'], ['lijden', 'to suffer'], ['snijden', 'to cut'], ['grijpen', 'to grab'],
  ['bijten', 'to bite'], ['ruiken', 'to smell'], ['genieten', 'to enjoy'], ['verlaten', 'to leave'], ['vertalen', 'to translate'],
  ['herhalen', 'to repeat'], ['rusten', 'to rest'], ['voelen', 'to feel'], ['gebruiken', 'to use'], ['tonen', 'to show'],
  ['wachten', 'to wait'], ['missen', 'to miss'], ['verdienen', 'to earn'], ['sparen', 'to save'], ['huren', 'to rent'],
  ['verhuizen', 'to move house'], ['trouwen', 'to marry'], ['kussen', 'to kiss'], ['groeien', 'to grow'], ['gooien', 'to throw'],
  ['vangen', 'to catch'], ['breken', 'to break'], ['leggen', 'to lay, to put'], ['zetten', 'to put, to set'], ['stellen', 'to put, to ask'],
  ['vullen', 'to fill'], ['delen', 'to share'], ['kennen', 'to know (people)'], ['noemen', 'to name'], ['heten', 'to be called'],
  ['lijken', 'to seem'], ['bestaan', 'to exist'], ['ontstaan', 'to arise'], ['ontmoeten', 'to meet'], ['onthouden', 'to remember'],
  ['ontvangen', 'to receive'], ['verwachten', 'to expect'], ['vergelijken', 'to compare'], ['bedoelen', 'to mean'], ['betekenen', 'to mean'],
  ['besluiten', 'to decide'], ['bereiken', 'to reach'], ['bewegen', 'to move'], ['blazen', 'to blow'], ['dromen', 'to dream'],
  ['drukken', 'to press'], ['geloven', 'to believe'], ['groeten', 'to greet'], ['haten', 'to hate'], ['hangen', 'to hang'],
  ['klimmen', 'to climb'], ['kosten', 'to cost'], ['landen', 'to land'], ['lenen', 'to borrow, to lend'], ['merken', 'to notice'],
  ['ontbijten', 'to have breakfast'], ['oefenen', 'to practise'], ['plannen', 'to plan'], ['pakken', 'to grab, to pack'], ['roken', 'to smoke'],
  ['schieten', 'to shoot'], ['schreeuwen', 'to shout'], ['schrikken', 'to be startled'], ['slaan', 'to hit'], ['stelen', 'to steal'],
  ['stoppen', 'to stop'], ['vechten', 'to fight'], ['verbergen', 'to hide'], ['verdwijnen', 'to disappear'], ['vertrekken', 'to leave, to depart'],
  ['verzamelen', 'to collect'], ['vieren', 'to celebrate'], ['volgen', 'to follow'], ['waaien', 'to blow (wind)'], ['zwijgen', 'to be silent'],
];

const VERBS = LIST.slice(0, 200);

type Strong = { past: [singular: string, plural: string]; participle: string; zijn?: boolean };

const STRONG: Record<string, Strong> = {
  zijn: { past: ['was', 'waren'], participle: 'geweest', zijn: true }, hebben: { past: ['had', 'hadden'], participle: 'gehad' },
  worden: { past: ['werd', 'werden'], participle: 'geworden', zijn: true }, kunnen: { past: ['kon', 'konden'], participle: 'gekund' },
  moeten: { past: ['moest', 'moesten'], participle: 'gemoeten' }, willen: { past: ['wilde', 'wilden'], participle: 'gewild' },
  mogen: { past: ['mocht', 'mochten'], participle: 'gemogen' }, gaan: { past: ['ging', 'gingen'], participle: 'gegaan', zijn: true },
  komen: { past: ['kwam', 'kwamen'], participle: 'gekomen', zijn: true }, doen: { past: ['deed', 'deden'], participle: 'gedaan' },
  zien: { past: ['zag', 'zagen'], participle: 'gezien' }, zeggen: { past: ['zei', 'zeiden'], participle: 'gezegd' },
  geven: { past: ['gaf', 'gaven'], participle: 'gegeven' }, weten: { past: ['wist', 'wisten'], participle: 'geweten' },
  staan: { past: ['stond', 'stonden'], participle: 'gestaan' }, liggen: { past: ['lag', 'lagen'], participle: 'gelegen' },
  zitten: { past: ['zat', 'zaten'], participle: 'gezeten' }, krijgen: { past: ['kreeg', 'kregen'], participle: 'gekregen' },
  nemen: { past: ['nam', 'namen'], participle: 'genomen' }, laten: { past: ['liet', 'lieten'], participle: 'gelaten' },
  vinden: { past: ['vond', 'vonden'], participle: 'gevonden' }, denken: { past: ['dacht', 'dachten'], participle: 'gedacht' },
  houden: { past: ['hield', 'hielden'], participle: 'gehouden' }, brengen: { past: ['bracht', 'brachten'], participle: 'gebracht' },
  kopen: { past: ['kocht', 'kochten'], participle: 'gekocht' }, zoeken: { past: ['zocht', 'zochten'], participle: 'gezocht' },
  spreken: { past: ['sprak', 'spraken'], participle: 'gesproken' }, lopen: { past: ['liep', 'liepen'], participle: 'gelopen' },
  rijden: { past: ['reed', 'reden'], participle: 'gereden' }, vliegen: { past: ['vloog', 'vlogen'], participle: 'gevlogen' },
  zwemmen: { past: ['zwom', 'zwommen'], participle: 'gezwommen' }, schrijven: { past: ['schreef', 'schreven'], participle: 'geschreven' },
  lezen: { past: ['las', 'lazen'], participle: 'gelezen' }, eten: { past: ['at', 'aten'], participle: 'gegeten' },
  drinken: { past: ['dronk', 'dronken'], participle: 'gedronken' }, slapen: { past: ['sliep', 'sliepen'], participle: 'geslapen' },
  kijken: { past: ['keek', 'keken'], participle: 'gekeken' }, vragen: { past: ['vroeg', 'vroegen'], participle: 'gevraagd' },
  beginnen: { past: ['begon', 'begonnen'], participle: 'begonnen', zijn: true }, blijven: { past: ['bleef', 'bleven'], participle: 'gebleven', zijn: true },
  sterven: { past: ['stierf', 'stierven'], participle: 'gestorven', zijn: true }, helpen: { past: ['hielp', 'hielpen'], participle: 'geholpen' },
  vergeten: { past: ['vergat', 'vergaten'], participle: 'vergeten', zijn: true }, verliezen: { past: ['verloor', 'verloren'], participle: 'verloren' },
  winnen: { past: ['won', 'wonnen'], participle: 'gewonnen' }, begrijpen: { past: ['begreep', 'begrepen'], participle: 'begrepen' },
  bezoeken: { past: ['bezocht', 'bezochten'], participle: 'bezocht' }, sluiten: { past: ['sloot', 'sloten'], participle: 'gesloten' },
  wassen: { past: ['waste', 'wasten'], participle: 'gewassen' }, zingen: { past: ['zong', 'zongen'], participle: 'gezongen' },
  schijnen: { past: ['scheen', 'schenen'], participle: 'geschenen' }, trekken: { past: ['trok', 'trokken'], participle: 'getrokken' },
  dragen: { past: ['droeg', 'droegen'], participle: 'gedragen' }, vallen: { past: ['viel', 'vielen'], participle: 'gevallen', zijn: true },
  roepen: { past: ['riep', 'riepen'], participle: 'geroepen' }, lachen: { past: ['lachte', 'lachten'], participle: 'gelachen' },
  bieden: { past: ['bood', 'boden'], participle: 'geboden' }, verbieden: { past: ['verbood', 'verboden'], participle: 'verboden' },
  kiezen: { past: ['koos', 'kozen'], participle: 'gekozen' }, springen: { past: ['sprong', 'sprongen'], participle: 'gesprongen' },
  stijgen: { past: ['steeg', 'stegen'], participle: 'gestegen', zijn: true }, vriezen: { past: ['vroor', 'vroren'], participle: 'gevroren' },
  meten: { past: ['mat', 'maten'], participle: 'gemeten' }, liegen: { past: ['loog', 'logen'], participle: 'gelogen' },
  lijden: { past: ['leed', 'leden'], participle: 'geleden' }, snijden: { past: ['sneed', 'sneden'], participle: 'gesneden' },
  grijpen: { past: ['greep', 'grepen'], participle: 'gegrepen' }, bijten: { past: ['beet', 'beten'], participle: 'gebeten' },
  ruiken: { past: ['rook', 'roken'], participle: 'geroken' }, genieten: { past: ['genoot', 'genoten'], participle: 'genoten' },
  verlaten: { past: ['verliet', 'verlieten'], participle: 'verlaten' }, vangen: { past: ['ving', 'vingen'], participle: 'gevangen' },
  breken: { past: ['brak', 'braken'], participle: 'gebroken' }, heten: { past: ['heette', 'heetten'], participle: 'geheten' },
  lijken: { past: ['leek', 'leken'], participle: 'geleken' }, bestaan: { past: ['bestond', 'bestonden'], participle: 'bestaan' },
  ontstaan: { past: ['ontstond', 'ontstonden'], participle: 'ontstaan', zijn: true }, onthouden: { past: ['onthield', 'onthielden'], participle: 'onthouden' },
  ontvangen: { past: ['ontving', 'ontvingen'], participle: 'ontvangen' }, vergelijken: { past: ['vergeleek', 'vergeleken'], participle: 'vergeleken' },
  besluiten: { past: ['besloot', 'besloten'], participle: 'besloten' }, bewegen: { past: ['bewoog', 'bewogen'], participle: 'bewogen' },
  blazen: { past: ['blies', 'bliezen'], participle: 'geblazen' }, hangen: { past: ['hing', 'hingen'], participle: 'gehangen' },
  klimmen: { past: ['klom', 'klommen'], participle: 'geklommen' }, ontbijten: { past: ['ontbeet', 'ontbeten'], participle: 'ontbeten' },
  schieten: { past: ['schoot', 'schoten'], participle: 'geschoten' }, schrikken: { past: ['schrok', 'schrokken'], participle: 'geschrokken', zijn: true },
  slaan: { past: ['sloeg', 'sloegen'], participle: 'geslagen' }, stelen: { past: ['stal', 'stalen'], participle: 'gestolen' },
  vechten: { past: ['vocht', 'vochten'], participle: 'gevochten' }, verbergen: { past: ['verborg', 'verborgen'], participle: 'verborgen' },
  verdwijnen: { past: ['verdween', 'verdwenen'], participle: 'verdwenen', zijn: true }, vertrekken: { past: ['vertrok', 'vertrokken'], participle: 'vertrokken', zijn: true },
  zwijgen: { past: ['zweeg', 'zwegen'], participle: 'gezwegen' }, bespreken: { past: ['besprak', 'bespraken'], participle: 'besproken' },
};

const PRESENT: Record<string, string[]> = {
  zijn: ['ben', 'bent', 'is', 'zijn', 'zijn', 'zijn'], hebben: ['heb', 'hebt', 'heeft', 'hebben', 'hebben', 'hebben'],
  kunnen: ['kan', 'kunt', 'kan', 'kunnen', 'kunnen', 'kunnen'], willen: ['wil', 'wilt', 'wil', 'willen', 'willen', 'willen'],
  mogen: ['mag', 'mag', 'mag', 'mogen', 'mogen', 'mogen'], komen: ['kom', 'komt', 'komt', 'komen', 'komen', 'komen'],
};

/** Weak verbs that take zijn in the perfect. */
const WEAK_ZIJN = new Set(['gebeuren', 'verhuizen', 'groeien', 'landen', 'stoppen', 'veranderen', 'trouwen']);
const SEPARABLE = ['terug', 'binnen', 'schoon', 'mee', 'op', 'aan', 'af', 'uit', 'in', 'weg', 'toe', 'voor', 'na'];
const NO_GE = /^(be|ge|her|ver|ont|er)/;
const MODALS = new Set(['kunnen', 'moeten', 'willen', 'mogen']);

function split(verb: string): [string, string] {
  for (const prefix of SEPARABLE) {
    if (verb.startsWith(prefix) && (STRONG[verb.slice(prefix.length)] || verb.length - prefix.length > 4)) {
      const rest = verb.slice(prefix.length);
      if (['opstaan', 'aankomen', 'meenemen', 'uitgaan', 'terugkomen', 'afspreken', 'opruimen', 'binnenkomen', 'schoonmaken', 'opbellen'].includes(verb)) return [prefix, rest];
    }
  }
  return ['', verb];
}

/** -eren verbs with the stress on -eren (studeren → studeer). */
const STRESSED = new Set(['studeren', 'repareren', 'telefoneren', 'fotograferen', 'proberen']);

/** The stem: maken → maak, zeggen → zeg, leven → leef, reizen → reis, gaan → ga. */
function stemOf(verb: string): [stem: string, original: string] {
  if (verb.endsWith('aan')) return [verb.slice(0, -2), verb.slice(0, -2)]; // gaan → ga, bestaan → besta
  if (/(oen|ien)$/.test(verb) && verb.length <= 5) return [verb.slice(0, -1), verb.slice(0, -1)]; // doen, zien
  let stem = verb.replace(/en$/, '');
  if (/(eren|elen|enen)$/.test(verb) && !STRESSED.has(verb) && !/[aeiou]{2}[^aeiou]en$/.test(verb) && (verb.length > 6 || verb === 'openen') && !/^(leren|delen|spelen|stelen|tellen|betalen|herhalen|vertalen|halen|wonen|lenen|tonen|horen|sturen|huren|vieren|dromen|noemen)$/.test(verb)) {
    // luisteren → luister, wandelen → wandel, tekenen → teken: the last syllable stays.
    return [stem, stem];
  }
  const original = stem.slice(-1);
  if (/([^aeiou])\1$/.test(stem)) stem = stem.slice(0, -1); // zegg → zeg
  else if (/[^aeiou][aeou][^aeiouwj]$/.test(stem) || /^[aeou][^aeiouwj]$/.test(stem)) {
    // Open syllable: the vowel doubles (mak → maak, lop → loop, et → eet).
    stem = stem.slice(0, -1) + stem.slice(-2, -1) + stem.slice(-1);
  }
  if (stem.endsWith('v')) stem = stem.slice(0, -1) + 'f';
  if (stem.endsWith('z')) stem = stem.slice(0, -1) + 's';
  return [stem, original];
}

const KOFSCHIP = /[tkfsxp]$|ch$/;

function weakEnding(stem: string, original: string) {
  // The original consonant counts: leven → leefde (v), reizen → reisde (z).
  const sound = original === 'v' || original === 'z' ? original : stem;
  return KOFSCHIP.test(sound) ? 't' : 'd';
}

export function conjugate(verb: string): VerbTables {
  const meaning = VERBS.find(([item]) => item === verb)?.[1] ?? '';
  const [particle, base] = split(verb);
  const strong = STRONG[base];
  const [stem, original] = stemOf(base);
  const t = stem.endsWith('t') ? '' : stem.endsWith('a') ? 'at' : 't';
  const present = PRESENT[base] ?? [stem, stem + t, stem + t, base, base, base];
  const d = weakEnding(stem, original);
  const past = strong
    ? [strong.past[0], strong.past[0], strong.past[0], strong.past[1], strong.past[1], strong.past[1]]
    : [stem + d + 'e', stem + d + 'e', stem + d + 'e', stem + d + 'en', stem + d + 'en', stem + d + 'en'];
  const weakParticiple = (NO_GE.test(base) && base !== 'bellen' ? '' : 'ge') + stem + (stem.endsWith(d) ? '' : d);
  const participle = particle + (strong ? strong.participle : weakParticiple);
  const zijn = strong?.zijn || WEAK_ZIJN.has(base) || ['opstaan', 'aankomen', 'uitgaan', 'terugkomen', 'binnenkomen'].includes(verb);
  const tail = particle ? ` ${particle}` : '';
  const finite = (forms: string[]) => forms.map((form, index): [string, string] => [PERSONS[index], `${PERSONS[index].split(' ')[0]} ${form}${tail}`]);
  const compound = (aux: string[], end: string) => aux.map((form, index): [string, string] => [PERSONS[index], `${PERSONS[index].split(' ')[0]} ${form} ${end}`]);
  const aux = zijn ? PRESENT.zijn : PRESENT.hebben;
  const auxPast = zijn ? ['was', 'was', 'was', 'waren', 'waren', 'waren'] : ['had', 'had', 'had', 'hadden', 'hadden', 'hadden'];
  const zal = ['zal', 'zult', 'zal', 'zullen', 'zullen', 'zullen'];
  const zou = ['zou', 'zou', 'zou', 'zouden', 'zouden', 'zouden'];
  const helper = zijn ? 'zijn' : 'hebben';
  const tenses: VerbTense[] = [
    { name: 'Tegenwoordige tijd', hint: 'present', rows: finite(present) },
    { name: 'Verleden tijd', hint: 'simple past', rows: finite(past) },
    { name: 'Voltooid tegenwoordige tijd', hint: 'past (has done)', rows: compound(aux, participle) },
    { name: 'Voltooid verleden tijd', hint: 'had done', rows: compound(auxPast, participle) },
    { name: 'Toekomende tijd', hint: 'will', rows: compound(zal, verb) },
    { name: 'Voltooid toekomende tijd', hint: 'will have done', rows: compound(zal, `${participle} ${helper}`) },
    { name: 'Voorwaardelijke wijs', hint: 'would', rows: compound(zou, verb) },
    { name: 'Voltooid voorwaardelijke wijs', hint: 'would have done', rows: compound(zou, `${participle} ${helper}`) },
  ];
  if (!MODALS.has(base)) {
    const imperative = base === 'zijn' ? 'wees' : base === 'hebben' ? 'heb' : stem;
    tenses.push({ name: 'Gebiedende wijs', hint: 'commands', rows: [['jij / jullie', `${imperative[0].toUpperCase()}${imperative.slice(1)}${tail}!`], ['u', `${imperative[0].toUpperCase()}${imperative.slice(1)} u${tail}!`]] });
  }
  return {
    infinitive: verb,
    meaning,
    extra: [['Voltooid deelwoord', participle], ['Hulpwerkwoord', helper], ['Onvoltooid deelwoord', `${verb}d`]],
    tenses,
  };
}

export const dutchVerbs: VerbBook = {
  verbs: VERBS,
  conjugate,
  ambiguous: ['jullie', 'zij', 'zijn', 'eten', 'leven', 'les', 'werk', 'reis', 'vraag', 'antwoord', 'kosten', 'les', 'dank'],
};
