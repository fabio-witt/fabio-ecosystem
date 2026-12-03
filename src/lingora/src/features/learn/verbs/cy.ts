import type { VerbBook, VerbTables, VerbTense } from './types';

// Welsh (spoken standard, as in the course): the 200 most used verbs. Most
// tenses are built with bod + ’n + verbnoun (Dw i’n mynd); the short past and
// the imperative use the stem. Each line: verbnoun | meaning | options:
// s:<stem> (gweld → gwel-), i:<sg>,<pl> imperative, n (no short past),
// m (no imperative).

const DATA = `
bod|to be
mynd|to go
dod|to come
gwneud|to do, to make
cael|to have, to get, to be allowed
gallu|can, to be able|m
gwybod|to know (facts)|n m
nabod|to know (people)|n m
hoffi|to like
caru|to love
dweud|to say|s:dwed i:dwed,dwedwch
siarad|to speak
gweld|to see|s:gwel
edrych|to look|i:edrych,edrychwch
gwrando|to listen|s:gwrandaw i:gwrando,gwrandewch
clywed|to hear|s:clyw
bwyta|to eat|s:bwyt i:bwyta,bwytwch
yfed|to drink|s:yf
cysgu|to sleep
byw|to live|n m
gweithio|to work
dysgu|to learn, to teach
darllen|to read
ysgrifennu|to write|s:ysgrifenn
prynu|to buy
gwerthu|to sell
talu|to pay
costio|to cost|m
teithio|to travel
gyrru|to drive
hedfan|to fly
rhedeg|to run|s:rhed
nofio|to swim
cerdded|to walk|s:cerdd
aros|to wait, to stay|s:arhos i:aros,arhoswch
disgwyl|to expect, to wait|s:disgwyli i:disgwyl,disgwyliwch
chwilio|to search
ffeindio|to find
colli|to lose, to miss
anghofio|to forget
deall|to understand|i:deall,deallwch
meddwl|to think|s:meddyli
credu|to believe
gobeithio|to hope
helpu|to help
defnyddio|to use
trio|to try
dechrau|to begin|s:dechreu
gorffen|to finish|s:gorffenn i:gorffen,gorffennwch
stopio|to stop
codi|to get up, to lift
agor|to open
cau|to close|s:cae i:cau,caewch
gwahodd|to invite
coginio|to cook
golchi|to wash
glanhau|to clean|s:glanha i:glanha,glanhewch
canu|to sing
dawnsio|to dance
chwerthin|to laugh|s:chwardd m
crio|to cry
diolch|to thank|m
esbonio|to explain
penderfynu|to decide
dewis|to choose
newid|to change
llogi|to hire, to rent
benthyg|to borrow, to lend|s:benthyci m
cario|to carry
gwisgo|to wear, to dress
tynnu|to pull
taflu|to throw
dal|to catch, to hold|s:dali i:dal,daliwch
ennill|to win, to earn|s:enill i:ennill,enillwch
marw|to die|n m
tyfu|to grow
cwympo|to fall
bwrw|to hit; to rain (bwrw glaw)|m
neidio|to jump
eistedd|to sit|i:eistedd,eisteddwch
sefyll|to stand|s:saf i:saf,sefwch
gorwedd|to lie down
rhoi|to give, to put|s:rhodd i:rho,rhowch
llenwi|to fill|s:llenw
rhannu|to share
cyfri|to count|s:cyfr
peintio|to paint
adeiladu|to build
trwsio|to repair
cuddio|to hide
achub|to save, to rescue
gorffwys|to rest
breuddwydio|to dream
pobi|to bake
blasu|to taste
arogli|to smell
sylwi|to notice
darganfod|to discover|s:darganfydd m
gofyn|to ask|s:gofynn i:gofyn,gofynnwch
ateb|to answer
ffonio|to phone
anfon|to send
derbyn|to receive
cwrdd|to meet|m
ymweld|to visit|s:ymwel m
dychwelyd|to return|s:dychwel
teimlo|to feel
cynilo|to save (money)
golygu|to mean|m
digwydd|to happen|m
cadw|to keep|i:cadw,cadwch
gadael|to leave|s:gadaw i:gad,gadewch
dilyn|to follow
cynllunio|to plan
trafod|to discuss
awgrymu|to suggest
cynnig|to offer|s:cynigi m
mynnu|to insist
caniatáu|to allow|s:caniata m
gwahardd|to forbid
cyfieithu|to translate
cyrraedd|to arrive|s:cyrhaedd m
dihuno|to wake up
deffro|to wake up (North)
galw|to call
cofio|to remember
atgoffa|to remind|m
addo|to promise|s:addaw m
paratoi|to prepare|n i:paratoa,paratowch
chwarae|to play|i:chwarae,chwaraewch
sgwrsio|to chat
poeni|to worry
gofalu|to care
gweiddi|to shout|s:gwaedd m
cusanu|to kiss
cofleidio|to hug
dathlu|to celebrate
gweddïo|to pray|s:gweddi
llosgi|to burn
gwella|to improve, to get better
cwyno|to complain
llusgo|to drag
cnocio|to knock
argraffu|to print
chwysu|to sweat
ymladd|to fight|m
torri|to cut, to break
perthyn|to belong|m
gwarchod|to guard, to babysit
mwynhau|to enjoy|s:mwynha i:mwynha,mwynhewch
casáu|to hate|s:casa m
ymlacio|to relax
priodi|to marry
symud|to move
astudio|to study
gwylio|to watch
dangos|to show
gwthio|to push
arllwys|to pour
parcio|to park
croesi|to cross
dringo|to climb
gwrthod|to refuse
cytuno|to agree
dadlau|to argue|s:dadleu
trefnu|to organise
archebu|to book, to order
addysgu|to teach
profi|to test, to prove
mesur|to measure
pwyso|to weigh, to press
curo|to beat, to knock
cefnogi|to support
parchu|to respect
ymddiheuro|to apologise|s:ymddiheur m
croesawu|to welcome
cyflwyno|to introduce, to present
cyfarch|to greet
teipio|to type
lawrlwytho|to download
postio|to post
tecstio|to text
ofni|to fear
synnu|to surprise, to be surprised
hiraethu|to long for
anadlu|to breathe
ymarfer|to practise
blino|to get tired
brifo|to hurt
smwddio|to iron
cynnau|to light, to switch on|s:cynheu
diffodd|to switch off
cloi|to lock|s:clo m
gosod|to put, to set
plannu|to plant
casglu|to collect
gwario|to spend (money)
treulio|to spend (time)
cyflogi|to employ
rheoli|to control, to manage
arwain|to lead
datblygu|to develop
creu|to create|s:cre i:crea,crewch
cynhyrchu|to produce
gwisgo|to get dressed
siopa|to shop
golchi llestri|to wash up
cyrraedd adref|to get home
`;

type Entry = { verb: string; meaning: string; stem: string; imperative?: [string, string]; short: boolean; commands: boolean };

const parse = (line: string): Entry => {
  const [verb, meaning, flags = ''] = line.split('|');
  const options = flags.split(' ').filter(Boolean);
  const value = (key: string) => options.find((item) => item.startsWith(`${key}:`))?.slice(key.length + 1);
  const stem = value('s') ?? (/[aiou]$/.test(verb) ? verb.slice(0, -1) : verb);
  const imperative = value('i')?.split(',') as [string, string] | undefined;
  return { verb, meaning, stem, imperative, short: !options.includes('n'), commands: !options.includes('m') };
};

const seen = new Set<string>();
const VERBS = DATA.trim().split('\n').map(parse).filter((entry) => {
  if (entry.verb.includes(' ') || seen.has(entry.verb)) return false;
  seen.add(entry.verb);
  return true;
}).slice(0, 200);

const PERSONS = ['i', 'ti', 'e / hi', 'ni', 'chi', 'nhw'];
const PRESENT = ['dw i', 'rwyt ti', 'mae e / hi', 'dyn ni', 'dych chi', 'maen nhw'];
const NEGATIVE = ['dw i ddim', 'dwyt ti ddim', 'dyw e / hi ddim', 'dyn ni ddim', 'dych chi ddim', 'dyn nhw ddim'];
const IMPERFECT = ['ro’n i', 'ro’t ti', 'roedd e / hi', 'roedden ni', 'roeddech chi', 'roedden nhw'];
const FUTURE = ['bydda i', 'byddi di', 'bydd e / hi', 'byddwn ni', 'byddwch chi', 'byddan nhw'];
const CONDITIONAL = ['baswn i', 'baset ti', 'basai e / hi', 'basen ni', 'basech chi', 'basen nhw'];
const DID = ['wnes i', 'wnest ti', 'wnaeth e / hi', 'wnaethon ni', 'wnaethoch chi', 'wnaethon nhw'];
const PRONOUNS = ['i', 'ti', 'e / hi', 'ni', 'chi', 'nhw'];
const SHORT_ENDINGS = ['es', 'est', 'odd', 'on', 'och', 'on'];

const SHORT_PAST: Record<string, string[]> = {
  bod: ['bues', 'buest', 'buodd', 'buon', 'buoch', 'buon'],
  mynd: ['es', 'est', 'aeth', 'aethon', 'aethoch', 'aethon'],
  dod: ['des', 'dest', 'daeth', 'daethon', 'daethoch', 'daethon'],
  gwneud: ['gwnes', 'gwnest', 'gwnaeth', 'gwnaethon', 'gwnaethoch', 'gwnaethon'],
  cael: ['ces', 'cest', 'cafodd', 'cawson', 'cawsoch', 'cawson'],
};

const IMPERATIVE: Record<string, [string, string]> = {
  bod: ['bydd', 'byddwch'], mynd: ['cer', 'ewch'], dod: ['dere', 'dewch'], gwneud: ['gwna', 'gwnewch'],
};

/** Soft mutation after wnes i, hoffwn i …: gweld → weld, prynu → brynu, mynd → fynd. */
export function soft(word: string): string {
  if (/^(ll|rh)/.test(word)) return word[0] + word.slice(2);
  if (/^ch/.test(word)) return word;
  const first = word[0];
  const map: Record<string, string> = { p: 'b', t: 'd', c: 'g', b: 'f', d: 'dd', g: '', m: 'f' };
  return first in map ? map[first] + word.slice(1) : word;
}

const yn = (phrase: string, verb: string) => `${phrase}’n ${verb}`;

export function conjugate(verb: string): VerbTables {
  const entry = VERBS.find((item) => item.verb === verb) ?? VERBS[0];
  const be = entry.verb === 'bod';
  const tenses: VerbTense[] = be
    ? [
        { name: 'Presennol', hint: 'present', rows: PRESENT.map((form, index) => [PERSONS[index], form]) },
        { name: 'Negyddol', hint: 'present negative', rows: NEGATIVE.map((form, index) => [PERSONS[index], form]) },
      ]
    : [
        { name: 'Presennol', hint: 'present', rows: PRESENT.map((form, index) => [PERSONS[index], yn(form, entry.verb)]) },
        { name: 'Negyddol', hint: 'present negative', rows: NEGATIVE.map((form, index) => [PERSONS[index], `${form} yn ${entry.verb}`]) },
      ];
  const short = SHORT_PAST[entry.verb] ?? (entry.short ? SHORT_ENDINGS.map((end) => entry.stem + end) : undefined);
  if (short) tenses.push({ name: 'Gorffennol cryno', hint: 'past (short form)', rows: short.map((form, index) => [PERSONS[index], `${form} ${PRONOUNS[index]}`]) });
  if (!be) tenses.push({ name: 'Gorffennol gyda gwneud', hint: 'past with “did”', rows: DID.map((form, index) => [PERSONS[index], `${form} ${soft(entry.verb)}`]) });
  tenses.push(
    { name: 'Amherffaith', hint: 'was doing, used to', rows: IMPERFECT.map((form, index) => [PERSONS[index], be ? form : yn(form, entry.verb)]) },
    { name: 'Perffaith', hint: 'have done', rows: PRESENT.map((form, index) => [PERSONS[index], `${form} wedi ${entry.verb}`]) },
    { name: 'Gorberffaith', hint: 'had done', rows: IMPERFECT.map((form, index) => [PERSONS[index], `${form} wedi ${entry.verb}`]) },
    { name: 'Dyfodol', hint: 'will', rows: FUTURE.map((form, index) => [PERSONS[index], be ? form : yn(form, entry.verb)]) },
    { name: 'Amodol', hint: 'would', rows: CONDITIONAL.map((form, index) => [PERSONS[index], be ? form : yn(form, entry.verb)]) },
  );
  const commands = IMPERATIVE[entry.verb] ?? (entry.commands ? entry.imperative ?? [`${entry.stem}a`, `${entry.stem}wch`] : undefined);
  if (commands && entry.verb !== 'cael') tenses.push({ name: 'Gorchmynnol', hint: 'commands', rows: [['ti', `${commands[0]}!`], ['chi', `${commands[1]}!`]] });
  return {
    infinitive: entry.verb,
    meaning: entry.meaning,
    extra: [['Stem', be ? 'bu-' : `${entry.stem}-`], ['After wnes i, hoffwn i', soft(entry.verb)]],
    tenses,
  };
}

export const welshVerbs: VerbBook = {
  verbs: VERBS.map((entry) => [entry.verb, entry.meaning]),
  conjugate,
  ambiguous: ['dw', 'mae', 'maen', 'dyn', 'dych', 'yn', 'wedi', 'ddim', 'ro', 'roedd', 'bydd', 'hi', 'ti', 'ni', 'chi', 'nhw', 'di', 'es', 'est', 'on', 'och', 'des', 'ces', 'dal', 'cau', 'ateb', 'byw', 'dewis', 'diolch', 'croeso', 'mesur', 'newid', 'arwain', 'gwella', 'ymarfer'],
};
