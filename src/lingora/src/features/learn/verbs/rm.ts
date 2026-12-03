import type { VerbBook, VerbTables, VerbTense } from './types';

// Romansh (Rumantsch Grischun): the 200 most used verbs with every tense.
// Each line: infinitive | meaning | options. Options: s:<stem> stressed stem
// (clamar → jau clom, nus clamain), p:<participle>, e (perfect with esser),
// x (-esch verbs: jau finesch), l (-iar verbs: jau mangel), r (reflexive).
// Irregular verbs are written out in IRREGULAR.

const DATA = `
esser|to be
avair|to have
vegnir|to come; (future) will
ir|to go
far|to do, to make
dir|to say
pudair|can
vulair|to want
stuair|must
savair|to know
dar|to give
star|to stay, to stand; to live
vesair|to see|p:vis
lavurar|to work
discurrer|to speak|p:discurrì
manar|to lead, to drive
clamar|to call|s:clom
dumandar|to ask|s:dumond
respunder|to answer|p:respundì
mangiar|to eat|l
baiver|to drink|s:baiv p:bavì
durmir|to sleep|s:dorm
abitar|to live (somewhere)
viver|to live|p:vivì
cumprar|to buy
vender|to sell|p:vendì
pajar|to pay|s:pai
custar|to cost|s:cost
viagiar|to travel|l
partir|to leave|e
arrivar|to arrive|e
turnar|to return|s:torn e
entrar|to enter|e
sortir|to go out|e
currer|to run|p:currì
nudar|to swim
spetgar|to wait
tschertgar|to look for
chattar|to find
perder|to lose|p:pers
emblidar|to forget
chapir|to understand|x
pensar|to think|s:pens
crair|to believe
sperar|to hope|s:sper
gidar|to help
duvrar|to use|s:dovr
empruvar|to try|s:emprov
cumenzar|to begin|s:cumenz
terminar|to finish
finir|to finish|x
avrir|to open|p:avert
serrar|to close
envidar|to invite
cuschinar|to cook
lavar|to wash
nettegiar|to clean|l
chantar|to sing
sautar|to dance
rir|to laugh
cridar|to cry, to shout
amar|to love
giavischar|to wish
engraziar|to thank|l
raquintar|to tell
declerar|to explain
decider|to decide|p:decis
tscherner|to choose|p:tschernì
midar|to change
purtar|to carry, to wear|s:port
trair|to pull
bittar|to throw
pigliar|to catch, to take|l
prender|to take|p:prendì
metter|to put|p:mess
scriver|to write|p:scrit
leger|to read|p:legì
emprender|to learn|p:emprendì
studegiar|to study|l
mussar|to show
udir|to hear|s:od
tadlar|to listen
guardar|to look|s:guard
contemplar|to observe
sentir|to feel
savurar|to taste
fimar|to smoke
murir|to die|s:mor p:mort e
naschair|to be born|p:naschì e
crescher|to grow|p:creschì e
crudar|to fall|e
plover|to rain|p:plovì
nevar|to snow
splendurar|to shine
batter|to hit|p:battì
siglir|to jump
restar|to stay|e
seser|to sit|p:sesì
giaschair|to lie|p:giaschì
pender|to hang|p:pendì
emplenir|to fill|x
parter|to share|p:partì
dumbrar|to count|s:dumbr
pitturar|to paint
dissegnar|to draw
construir|to build|x
reparar|to repair
engular|to steal
zuppar|to hide|s:zupp
salvar|to save, to rescue
ruassar|to rest
siemiar|to dream|l
vestgir|to dress
fanar|to bake
odurar|to smell
remartgar|to notice
scuvrir|to discover|p:scuvert
telefonar|to phone|x
trametter|to send|p:tramess
retschaiver|to receive|s:retschaiv p:retschavì
encuntrar|to meet
visitar|to visit
fidar|to trust
gudagnar|to earn, to win
spargnar|to save (money)
significar|to mean
capitar|to happen|e
tegnair|to hold, to keep|s:tegn p:tegnì
laschar|to let, to leave
suandar|to follow
planisar|to plan
discutar|to discuss
proponer|to suggest|p:proponì
offrir|to offer|p:offert
pretender|to demand|p:pretendì
permetter|to allow|p:permess
scumandar|to forbid|s:scumond
translatar|to translate
manar nà|to bring
dismetter|to stop, to give up|p:dismess
dasdar|to wake up
dar enavos|to give back
cumparair|to appear|p:cumparì e
dventar|to become|e
creder|to believe, to create|p:credì
servir|to serve
giugar|to play|s:giog
ballar|to dance
smanatschar|to threaten
cumbatter|to fight|p:cumbattì
tutgar|to touch|s:tutg
tagliar|to cut|l
posseder|to own|p:possedì
proteger|to protect|p:protegì
annotar|to note down
surdar|to hand over
deditgar|to dedicate
duvrar enavos|to reuse|s:dovr
organisar|to organise|x
reservar|to book, to reserve
preparar|to prepare
preferir|to prefer|x
recumandar|to recommend|s:recumond
controllar|to check
annunziar|to announce|l
promover|to promote|p:promovì
celebrar|to celebrate
urar|to pray
benedir|to bless|p:benedì
passentar|to spend (time)
dar or|to spend (money)
envidar|to invite
brischar|to burn
meglierar|to improve
sa lamentar|to complain|r
squitschar|to press, to print
suar|to sweat
lavurar ora|to work out
furmar|to form, to train
mancar|to miss, to lack
spetgar si|to wait up
rumpir|to break|p:rut
gustar|to like (it pleases)
plaschair|to please|p:plaschì
deplorar|to regret
basegnar|to need
fatschentar|to keep busy
guadagnar|to gain
cumpareglar|to compare
duvrar savens|to use often|s:dovr
communitgar|to communicate
explitgar|to explain
imaginar|to imagine
interessar|to interest
ristgar|to risk
sa lavar|to wash oneself|r
sa sentir|to feel (well, ill)|r
sa legrar|to be glad|r
sa dustar|to defend oneself|r
sa cufflar|to get excited|r
sa sezzar|to sit down|r s:sez
sa dar fadia|to make an effort|r
sa decider|to make up one's mind|r p:decis
sa fermar|to stop|r
sa muventar|to move|r
sa preparar|to get ready|r
sa vestgir|to get dressed|r
sa maridar|to get married|r
sa regurdar|to remember|r
sa cuntentar|to be content|r
sa star bain|to be well|r
sa perder|to get lost|r p:pers
sa smirvegliar|to be surprised|r l
sa dustar cunter|to resist|r
sa scusar|to apologise|r
`;

type Entry = { verb: string; meaning: string; strong?: string; participle?: string; esser: boolean; esch: boolean; iar: boolean; self: boolean };

const parse = (line: string): Entry => {
  const [verb, meaning, flags = ''] = line.split('|');
  const options = flags.split(' ').filter(Boolean);
  const value = (key: string) => options.find((item) => item.startsWith(`${key}:`))?.slice(key.length + 1);
  const self = verb.startsWith('sa ');
  return {
    verb, meaning, strong: value('s'), participle: value('p'), self,
    esser: options.includes('e') || self, esch: options.includes('x'), iar: options.includes('l'),
  };
};

const seen = new Set<string>();
const VERBS = DATA.trim().split('\n').map(parse).filter((entry) => {
  // Drop multi-word combinations that are not verbs of their own, and duplicates.
  if (/ (enavos|ora|si|savens|cunter|nà|or)$/.test(entry.verb) || seen.has(entry.verb)) return false;
  seen.add(entry.verb);
  return true;
}).slice(0, 200);

const PERSONS = ['jau', 'ti', 'el / ella', 'nus', 'vus', 'els / ellas'];
const SELF = ['ma', 'ta', 'sa', 'ans', 'as', 'sa'];
const HAI = ['hai', 'has', 'ha', 'avain', 'avais', 'han'];
const SUN = ['sun', 'es', 'è', 'essan', 'essas', 'èn'];
const AVEVA = ['aveva', 'avevas', 'aveva', 'avevan', 'avevas', 'avevan'];
const ERA = ['era', 'eras', 'era', 'eran', 'eras', 'eran'];
const AVESS = ['avess', 'avessas', 'avess', 'avessan', 'avessas', 'avessan'];
const FISS = ['fiss', 'fissas', 'fiss', 'fissan', 'fissas', 'fissan'];
const VEGN = ['vegn', 'vegns', 'vegn', 'vegnin', 'vegnis', 'vegnan'];

type Irregular = { present: string[]; imperfect: string; conditional: string; subjunctive: string; participle: string; esser?: boolean; imperative?: [string, string] };

const IRREGULAR: Record<string, Irregular> = {
  esser: { present: SUN, imperfect: 'er', conditional: 'fiss', subjunctive: 'saj', participle: 'stà', esser: true, imperative: ['sajas', 'sajas'] },
  avair: { present: HAI, imperfect: 'avev', conditional: 'avess', subjunctive: 'haj', participle: 'gì', imperative: ['hajas', 'hajas'] },
  ir: { present: ['vom', 'vas', 'va', 'giain', 'giais', 'van'], imperfect: 'giv', conditional: 'giess', subjunctive: 'giaj', participle: 'ì', esser: true, imperative: ['va', 'giai'] },
  vegnir: { present: VEGN, imperfect: 'vegniv', conditional: 'vegniss', subjunctive: 'vegni', participle: 'vegnì', esser: true, imperative: ['ve', 'vegni'] },
  far: { present: ['fatsch', 'fas', 'fa', 'faschain', 'faschais', 'fan'], imperfect: 'faschev', conditional: 'faschess', subjunctive: 'fetschi', participle: 'fatg', imperative: ['fa', 'faschai'] },
  dir: { present: ['di', 'dis', 'di', 'schain', 'schais', 'din'], imperfect: 'schev', conditional: 'schess', subjunctive: 'di', participle: 'ditg', imperative: ['di', 'schai'] },
  pudair: { present: ['poss', 'pos', 'po', 'pudain', 'pudais', 'pon'], imperfect: 'pudev', conditional: 'pudess', subjunctive: 'possi', participle: 'pudì' },
  vulair: { present: ['vi', 'vuls', 'vul', 'vulain', 'vulais', 'vulan'], imperfect: 'vulev', conditional: 'vuless', subjunctive: 'vegli', participle: 'vulì' },
  stuair: { present: ['stoss', 'stos', 'sto', 'stuain', 'stuais', 'ston'], imperfect: 'stuev', conditional: 'stuess', subjunctive: 'stoppi', participle: 'stuì' },
  savair: { present: ['sai', 'sas', 'sa', 'savain', 'savais', 'san'], imperfect: 'savev', conditional: 'savess', subjunctive: 'sappi', participle: 'savì', imperative: ['sappias', 'sappias'] },
  dar: { present: ['dun', 'das', 'dat', 'dain', 'dais', 'dattan'], imperfect: 'dav', conditional: 'dess', subjunctive: 'detti', participle: 'dà', imperative: ['dà', 'dai'] },
  star: { present: ['stun', 'stas', 'stat', 'stain', 'stais', 'stattan'], imperfect: 'stav', conditional: 'stess', subjunctive: 'stetti', participle: 'stà', esser: true, imperative: ['sta', 'stai'] },
  crair: { present: ['crai', 'crais', 'crai', 'cartain', 'cartais', 'crain'], imperfect: 'cartev', conditional: 'cartess', subjunctive: 'crai', participle: 'cartì', imperative: ['crai', 'cartai'] },
  rir: { present: ['ri', 'ris', 'ri', 'rin', 'ris', 'rin'], imperfect: 'riv', conditional: 'riss', subjunctive: 'ri', participle: 'ris', imperative: ['ri', 'ri'] },
  trair: { present: ['trai', 'trais', 'trai', 'tragin', 'tragis', 'train'], imperfect: 'tragiv', conditional: 'tragiss', subjunctive: 'trai', participle: 'tratg', imperative: ['trai', 'tragi'] },
};

const ENDINGS = {
  ar: { present: ['', 'as', 'a', 'ain', 'ais', 'an'], imperfect: 'av', conditional: 'ass', participle: 'à', plural: 'ai' },
  er: { present: ['', 'as', 'a', 'ain', 'ais', 'an'], imperfect: 'ev', conditional: 'ess', participle: 'ì', plural: 'ai' },
  ir: { present: ['', 'as', 'a', 'in', 'is', 'an'], imperfect: 'iv', conditional: 'iss', participle: 'ì', plural: 'i' },
};

const IMPERFECT = ['a', 'as', 'a', 'an', 'as', 'an'];
const CONDITIONAL = ['', 'as', '', 'an', 'as', 'an'];
const SUBJUNCTIVE = ['a', 'as', 'a', 'an', 'as', 'an'];

/** Feminine and plural of a participle for perfects with esser: vegnì → vegnida, vegnids. */
function agree(participle: string, index: number): string {
  const female = participle.endsWith('à') ? participle.slice(0, -1) + 'ada' : participle.endsWith('ì') ? participle.slice(0, -1) + 'ida' : participle + 'a';
  const male = participle.endsWith('à') ? participle.slice(0, -1) + 'ads' : participle.endsWith('ì') ? participle.slice(0, -1) + 'ids' : participle + 's';
  return index < 3 ? `${participle} / ${female}` : `${male} / ${female}s`;
}

export function conjugate(verb: string): VerbTables {
  const entry = VERBS.find((item) => item.verb === verb) ?? VERBS[0];
  const bare = entry.verb.replace(/^sa /, '');
  const self = (index: number) => (entry.self ? `${SELF[index]} ` : '');
  const irregular = IRREGULAR[bare];
  const type: keyof typeof ENDINGS = /ar$/.test(bare) ? 'ar' : /ir$/.test(bare) && !/air$/.test(bare) ? 'ir' : 'er';
  const ending = ENDINGS[type];
  const weak = bare.replace(/(air|ar|er|ir)$/, '');
  const strong = entry.strong ?? weak;
  const sg = (index: number) => index < 3 || index === 5;

  let present: string[];
  let imperfectStem: string;
  let conditionalStem: string;
  let subjunctive: string[];
  let participle: string;
  let imperative: [string, string] | undefined;
  if (irregular) {
    present = irregular.present;
    imperfectStem = irregular.imperfect;
    conditionalStem = irregular.conditional;
    subjunctive = SUBJUNCTIVE.map((end) => irregular.subjunctive + end);
    participle = irregular.participle;
    imperative = irregular.imperative;
  } else {
    const stressed = (index: number) => {
      if (!entry.esch) return strong + ending.present[index];
      return weak + ['esch', 'eschas', 'escha', '', '', 'eschan'][index];
    };
    present = ending.present.map((end, index) => {
      if (entry.esch) return sg(index) ? stressed(index) : weak + end;
      if (index === 0 && entry.iar) return weak.replace(/i$/, '') + 'el';
      return (sg(index) ? strong : weak) + end;
    });
    imperfectStem = weak + ending.imperfect;
    conditionalStem = weak + ending.conditional;
    const subjunctiveStem = entry.esch ? `${weak}eschi` : `${strong}i`;
    subjunctive = SUBJUNCTIVE.map((end, index) => (sg(index) ? subjunctiveStem : `${weak}i`).replace(/ii$/, 'i') + end);
    participle = entry.participle ?? weak + ending.participle;
    imperative = [entry.esch ? `${weak}escha` : `${strong}a`, weak + ending.plural];
  }
  const esser = irregular?.esser ?? entry.esser;
  const aux = esser ? SUN : HAI;
  const past = esser ? ERA : AVEVA;
  const would = esser ? FISS : AVESS;
  const done = (index: number) => (esser ? agree(participle, index) : participle);
  const tenses: VerbTense[] = [
    { name: 'Preschent', hint: 'present', rows: present.map((form, index) => [PERSONS[index], self(index) + form]) },
    { name: 'Perfect', hint: 'past', rows: aux.map((form, index) => [PERSONS[index], `${self(index)}${form} ${done(index)}`]) },
    { name: 'Imperfect', hint: 'was doing, used to', rows: IMPERFECT.map((end, index) => [PERSONS[index], self(index) + (irregular && bare === 'esser' ? ERA[index] : imperfectStem + end)]) },
    { name: 'Plusquamperfect', hint: 'had done', rows: past.map((form, index) => [PERSONS[index], `${self(index)}${form} ${done(index)}`]) },
    { name: 'Futur', hint: 'will', rows: VEGN.map((form, index) => [PERSONS[index], `${self(index)}${form} a ${bare}`]) },
    { name: 'Cundiziunal', hint: 'would', rows: CONDITIONAL.map((end, index) => [PERSONS[index], self(index) + conditionalStem + end]) },
    { name: 'Cundiziunal passà', hint: 'would have', rows: would.map((form, index) => [PERSONS[index], `${self(index)}${form} ${done(index)}`]) },
    { name: 'Conjunctiv', hint: 'subjunctive present', rows: subjunctive.map((form, index) => [`che ${PERSONS[index]}`, self(index) + form]) },
  ];
  const impersonal = ['plover', 'nevar', 'capitar', 'custar', 'gustar', 'plaschair', 'naschair', 'basegnar'].includes(bare);
  if (imperative && !impersonal && !entry.self) {
    const [one, many] = imperative;
    tenses.push({ name: 'Imperativ', hint: 'commands', rows: [['ti', `${one}!`], ['vus', `${many}!`]] });
  }
  // ma, ta, sa lose their vowel before a vowel: el s’è lavà.
  if (entry.self) for (const tense of tenses) for (const row of tense.rows) row[1] = row[1].replace(/\b([mts])a ([aeiouàèé])/, '$1’$2');
  return {
    infinitive: entry.verb,
    meaning: entry.meaning,
    extra: [['Participle', participle], ['Past with', esser ? 'esser (jau sun …)' : 'avair (jau hai …)']],
    tenses,
  };
}

export const romanshVerbs: VerbBook = {
  verbs: VERBS.map((entry) => [entry.verb, entry.meaning]),
  conjugate,
  ambiguous: ['jau', 'ti', 'el', 'ella', 'nus', 'vus', 'els', 'ellas', 'sa', 'ma', 'ta', 'ans', 'as', 'a', 'è', 'es', 'ha', 'va', 'fa', 'di', 'sto', 'po', 'vegn', 'stat', 'dat', 'ri', 've', 'che', 'sche', 'era', 'eras', 'trais', 'train', 'ses', 'ura', 'meglier'],
};
