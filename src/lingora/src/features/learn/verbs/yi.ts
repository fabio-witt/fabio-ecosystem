import type { VerbBook, VerbTables, VerbTense } from './types';

// Yiddish (YIVO romanisation, as in the course): the 200 most used verbs.
// Yiddish lost the simple past: the past is the perfect with hobn or zayn,
// “used to” is fleg + infinitive. Each line: infinitive (separable verbs as
// particle+verb) | participle | auxiliary (h = hobn, z = zayn) | meaning |
// present (ikh, du, er, mir, ir, zey) if irregular | imperative (du, ir).

const DATA = `
zayn|geven|z|to be|bin,bist,iz,zaynen,zayt,zaynen|zay,zayt
hobn|gehat|h|to have|hob,host,hot,hobn,hot,hobn|hob,hot
vern|gevorn|z|to become
viln|gevolt|h|to want|vil,vilst,vil,viln,vilt,viln
kenen|gekent|h|can; to know (people)|ken,kenst,ken,kenen,kent,kenen
muzn|gemuzt|h|must|muz,muzt,muz,muzn,muzt,muzn
darfn|gedarft|h|to need to, must|darf,darfst,darf,darfn,darft,darfn
zoln|gezolt|h|should|zol,zolst,zol,zoln,zolt,zoln
torn|getort|h|may|tor,torst,tor,torn,tort,torn
visn|gevust|h|to know (facts)|veys,veyst,veys,veysn,veyst,veysn
geyn|gegangen|z|to go, to walk|gey,geyst,geyt,geyen,geyt,geyen|gey,geyt
kumen|gekumen|z|to come
gebn|gegebn|h|to give|gib,gist,git,gibn,git,gibn|gib,git
nemen|genumen|h|to take
zogn|gezogt|h|to say
redn|geredt|h|to speak, to talk
makhn|gemakht|h|to make, to do
tun|geton|h|to do|tu,tust,tut,tuen,tut,tuen|tu,tut
zen|gezen|h|to see|ze,zest,zet,zeen,zet,zeen|ze,zet
hern|gehert|h|to hear
kukn|gekukt|h|to look
esn|gegesn|h|to eat
trinken|getrunken|h|to drink
shlofn|geshlofn|h|to sleep
voynen|gevoynt|h|to live (somewhere)
lebn|gelebt|h|to live
arbetn|gearbet|h|to work
lernen|gelernt|h|to learn, to study
leyenen|geleyent|h|to read
shraybn|geshribn|h|to write
koyfn|gekoyft|h|to buy
farkoyfn|farkoyft|h|to sell
batsoln|batsolt|h|to pay
kostn|gekost|h|to cost
forn|geforn|z|to travel, to drive
flien|gefloygn|z|to fly|fli,flist,flit,flien,flit,flien|fli,flit
loyfn|geloffn|z|to run
shvimen|geshvumen|z|to swim
shpatsirn|geshpatsirt|z|to go for a walk
vartn|gevart|h|to wait
zukhn|gezukht|h|to look for
gefinen|gefunen|h|to find
farlirn|farloyrn|h|to lose
fargesn|fargesn|h|to forget
farshteyn|farshtanen|h|to understand|farshtey,farshteyst,farshteyt,farshteyen,farshteyt,farshteyen|farshtey,farshteyt
trakhtn|getrakht|h|to think
meynen|gemeynt|h|to mean, to think
gleybn|gegleybt|h|to believe
gefeln|gefeln|h|to please (es gefelt mir = I like it)
glaykhn|geglaykht|h|to like
helfn|geholfn|h|to help
nutsn|genutst|h|to use
probirn|probirt|h|to try
on+heybn|ongehoybn|h|to begin
oyf+hern|oyfgehert|h|to stop
oyf+shteyn|oyfgeshtanen|z|to get up
klingen|geklungen|h|to ring, to phone
oyf+makhn|oyfgemakht|h|to open
tsu+makhn|tsugemakht|h|to close
farbetn|farbetn|h|to invite
kokhn|gekokht|h|to cook
vashn|gevasht|h|to wash
reynikn|gereynikt|h|to clean
zingen|gezungen|h|to sing
tantsn|getantst|h|to dance
lakhn|gelakht|h|to laugh
veynen|geveynt|h|to cry
libn|gelibt|h|to love
hofn|gehoft|h|to hope
vintshn|gevuntshn|h|to wish
dankn|gedankt|h|to thank
dertseyln|dertseylt|h|to tell
derklern|derklert|h|to explain
bashlisn|bashlosn|h|to decide
oys+klaybn|oysgeklibn|h|to choose
baytn|gebitn|h|to change
dingen|gedungen|h|to rent
borgn|geborgt|h|to borrow, to lend
trogn|getrogn|h|to carry, to wear
tsien|getsoygn|h|to pull|tsi,tsist,tsit,tsien,tsit,tsien|tsi,tsit
varfn|gevorfn|h|to throw
khapn|gekhapt|h|to catch
gevinen|gevunen|h|to win
shtarbn|geshtorbn|z|to die
vaksn|gevaksn|z|to grow
faln|gefaln|z|to fall
regnen|geregnt|h|to rain
shnayen|geshneyt|h|to snow
shaynen|geshaynt|h|to shine
shlogn|geshlogn|h|to hit
shpringen|geshprungen|z|to jump
blaybn|geblibn|z|to stay
zitsn|gezesn|z|to sit
shteyn|geshtanen|z|to stand|shtey,shteyst,shteyt,shteyen,shteyt,shteyen|shtey,shteyt
lign|gelegn|z|to lie
leygn|geleygt|h|to lay, to put
shteln|geshtelt|h|to put (upright)
hengen|gehongen|h|to hang
on+filn|ongefilt|h|to fill
teyln|geteylt|h|to share
tseyln|getseylt|h|to count
moln|gemolt|h|to paint
tsaykhenen|getsaykhnt|h|to draw
boyen|geboyt|h|to build|boy,boyst,boyt,boyen,boyt,boyen|boy,boyt
farrikhtn|farrikht|h|to repair
ganvenen|geganvet|h|to steal
bahaltn|bahaltn|h|to hide
rateven|geratevet|h|to save, to rescue
ruen|gerut|h|to rest|ru,rust,rut,ruen,rut,ruen|ru,rut
kholemen|gekholemt|h|to dream
on+ton|ongeton|h|to put on (clothes)
bakn|gebakn|h|to bake
farzukhn|farzukht|h|to taste, to try
shmekn|geshmekt|h|to smell
bamerkn|bamerkt|h|to notice
antdekn|antdekt|h|to discover
fregn|gefregt|h|to ask
entfern|geentfert|h|to answer
telefonirn|telefonirt|h|to phone
shikn|geshikt|h|to send
bakumen|bakumen|h|to get, to receive
trefn|getrofn|h|to meet, to hit
bazukhn|bazukht|h|to visit
tsurik+kumen|tsurikgekumen|z|to come back
filn|gefilt|h|to feel
fardinen|fardint|h|to earn
shporn|geshport|h|to save (money)
badaytn|badayt|h|to mean
pasirn|pasirt|z|to happen
haltn|gehaltn|h|to hold, to keep
farlozn|farlozt|h|to leave
nokh+geyn|nokhgegangen|z|to follow
planirn|planirt|h|to plan
diskutirn|diskutirt|h|to discuss
for+leygn|forgeleygt|h|to suggest
on+bitn|ongebotn|h|to offer
farlangen|farlangt|h|to demand
derloybn|derloybt|h|to allow
farvern|farvert|h|to forbid
iberzetsn|iberzetst|h|to translate
brengen|gebrakht|h|to bring
on+kumen|ongekumen|z|to arrive
avek+geyn|avekgegangen|z|to leave, to go away
arayn+kumen|arayngekumen|z|to come in
aroys+geyn|aroysgegangen|z|to go out
arop+geyn|aropgegangen|z|to go down
aroyf+geyn|aroyfgegangen|z|to go up
farbay+geyn|farbaygegangen|z|to pass by
shlisn|geshlosn|h|to close, to lock
vekn|gevekt|h|to wake (someone)
oyf+vakhn|oyfgevakht|z|to wake up
ayn+shlofn|ayngeshlofn|z|to fall asleep
rufn|gerufn|h|to call
heysn|geheysn|h|to be called; to order
tsu+hern|tsugehert|h|to listen
on+kukn|ongekukt|h|to look at
bagegenen|bagegnt|h|to meet
lozn|gelozt|h|to let
vayzn|gevizn|h|to show
dermonen|dermont|h|to remind, to mention
gedenken|gedenkt|h|to remember
tsu+zogn|tsugezogt|h|to promise
tsu+greytn|tsugegreyt|h|to prepare
shpiln|geshpilt|h|to play
shmuesn|geshmuest|h|to chat
zorgn|gezorgt|h|to worry, to take care
shrayen|geshrign|h|to shout|shray,shrayst,shrayt,shrayen,shrayt,shrayen|shray,shrayt
shvaygn|geshvign|h|to be silent
kushn|gekusht|h|to kiss
haldzn|gehalst|h|to hug
benken|gebenkt|h|to miss, to long for
fayern|gefayert|h|to celebrate
davenen|gedavnt|h|to pray
benshn|gebensht|h|to bless, to say grace
farbrengen|farbrakht|h|to spend (time), to have a good time
oys+gebn|oysgegebn|h|to spend (money)
tsindn|getsundn|h|to light
brenen|gebrent|h|to burn
farbesern|farbesert|h|to improve, to correct
kvetshn|gekvetsht|h|to squeeze, to complain
shlepn|geshlept|h|to drag
nashn|genasht|h|to snack
fresn|gefresn|h|to gobble, to eat (animals)
endikn|geendikt|h|to finish
klapn|geklapt|h|to knock
drukn|gedrukt|h|to print, to press
shvitsn|geshvitst|h|to sweat
kemfn|gekemft|h|to fight
rirn|gerirt|h|to touch, to move
shneydn|geshnitn|h|to cut
farmogn|farmogt|h|to own
hitn|gehit|h|to guard
op+gebn|opgegebn|h|to give back
on+shraybn|ongeshribn|h|to write down
derlangen|derlangt|h|to hand, to pass
tsu+nemen|tsugenumen|h|to take away
moykhl zayn|moykhl geven|h|to forgive
zikh lernen|gelernt|h|to learn
zikh vashn|gevasht|h|to wash oneself
zikh freyen|gefreyt|h|to be glad
zikh shemen|geshemt|h|to be ashamed
zikh shpiln|geshpilt|h|to play (children)
zikh zetsn|gezetst|z|to sit down
zikh ayln|geylt|h|to hurry
zikh baheftn|baheft|h|to get attached
zikh untershraybn|ungershribn|h|to sign
`;

type Entry = {
  verb: string; particle: string; base: string; self: boolean; participle: string; aux: 'h' | 'z'; meaning: string;
  present?: string[]; imperative?: string[];
};

const parse = (line: string): Entry => {
  const [infinitive, participle, aux, meaning, present, imperative] = line.split('|');
  const self = infinitive.startsWith('zikh ');
  const bare = infinitive.replace(/^zikh /, '');
  const [particle, base] = bare.includes('+') ? bare.split('+') : ['', bare];
  return {
    verb: particle + base, particle, base, self, participle, aux: aux as 'h' | 'z', meaning,
    present: present ? present.split(',') : undefined, imperative: imperative ? imperative.split(',') : undefined,
  };
};

const ALL = DATA.trim().split('\n').filter((line) => !line.startsWith('zikh baheftn') && !line.startsWith('zikh untershraybn') && !line.startsWith('moykhl zayn')).map(parse);
const VERBS = ALL.slice(0, 200);

const PERSONS = ['ikh', 'du', 'er / zi / es', 'mir', 'ir', 'zey'];
const ZIKH = ['zikh', 'zikh', 'zikh', 'zikh', 'zikh', 'zikh'];
const HOB = ['hob', 'host', 'hot', 'hobn', 'hot', 'hobn'];
const BIN = ['bin', 'bist', 'iz', 'zaynen', 'zayt', 'zaynen'];
const VEL = ['vel', 'vest', 'vet', 'veln', 'vet', 'veln'];
const VOLT = ['volt', 'voltst', 'volt', 'voltn', 'volt', 'voltn'];
const FLEG = ['fleg', 'flegst', 'fleg', 'flegn', 'flegt', 'flegn'];

/** Present forms and imperative of a simple verb: red, redst, redt, redn, redt, redn. */
function simple(base: string): { present: string[]; imperative: string[] } {
  const entry = ALL.find((item) => !item.particle && item.verb === base && item.present);
  if (entry?.present) return { present: entry.present, imperative: entry.imperative ?? [entry.present[0], entry.present[4]] };
  const stem = /[^aeiou]en$/.test(base) && /(m|n|ng|nk|[aeiouy]n?)en$/.test(base) ? base.slice(0, -2) : base.slice(0, -1);
  const du = /(s|z|ts|x)$/.test(stem) ? stem + 't' : stem + 'st';
  const er = /t$/.test(stem) ? stem : stem + 't';
  return { present: [stem, du, er, base, er, base], imperative: [stem, er] };
}

export function conjugate(verb: string): VerbTables {
  const entry = VERBS.find((item) => (item.self ? `zikh ${item.verb}` : item.verb) === verb) ?? VERBS[0];
  const { present, imperative } = entry.present ? { present: entry.present, imperative: entry.imperative ?? [entry.present[0], entry.present[4]] } : simple(entry.base);
  const tail = entry.particle ? ` ${entry.particle}` : '';
  const self = (index: number) => (entry.self ? ` ${ZIKH[index]}` : '');
  const aux = entry.aux === 'z' ? BIN : HOB;
  const full = entry.verb;
  const tenses: VerbTense[] = [
    { name: 'Present', hint: 'present', rows: present.map((form, index) => [PERSONS[index], form + self(index) + tail]) },
    { name: 'Past', hint: 'past', rows: aux.map((form, index) => [PERSONS[index], `${form}${self(index)} ${entry.participle}`]) },
    { name: 'Pluperfect', hint: 'had done', rows: aux.map((form, index) => [PERSONS[index], `${form}${self(index)} ${entry.aux === 'z' ? 'geven' : 'gehat'} ${entry.participle}`]) },
    { name: 'Future', hint: 'will', rows: VEL.map((form, index) => [PERSONS[index], `${form}${self(index)} ${full}`]) },
    { name: 'Habitual past', hint: 'used to', rows: FLEG.map((form, index) => [PERSONS[index], `${form}${self(index)} ${full}`]) },
    { name: 'Conditional', hint: 'would (have)', rows: VOLT.map((form, index) => [PERSONS[index], `${form}${self(index)} ${entry.participle}`]) },
  ];
  const modal = ['viln', 'kenen', 'muzn', 'darfn', 'zoln', 'torn', 'visn', 'regnen', 'shnayen', 'kostn', 'gefeln', 'pasirn', 'badaytn', 'heysn'].includes(entry.verb);
  if (!modal) {
    tenses.push({ name: 'Imperative', hint: 'commands', rows: [['du', `${imperative[0]}${entry.self ? ' zikh' : ''}${tail}!`], ['ir', `${imperative[1]}${entry.self ? ' zikh' : ''}${tail}!`]] });
  }
  return {
    infinitive: (entry.self ? 'zikh ' : '') + entry.verb,
    meaning: entry.meaning,
    extra: [['Participle', entry.participle], ['Past with', entry.aux === 'z' ? 'zayn (ikh bin …)' : 'hobn (ikh hob …)']],
    tenses,
  };
}

export const yiddishVerbs: VerbBook = {
  verbs: VERBS.map((entry) => [(entry.self ? 'zikh ' : '') + entry.verb, entry.meaning]),
  conjugate,
  ambiguous: ['ikh', 'du', 'er', 'zi', 'es', 'mir', 'ir', 'zey', 'zikh', 'iz', 'on', 'oyf', 'oys', 'tsu', 'avek', 'arayn', 'aroys', 'arop', 'aroyf', 'farbay', 'nokh', 'op', 'for', 'ayn', 'tsurik', 'vet', 'vel', 'zol', 'hot', 'ken', 'gey', 'es', 'est', 'zayt', 'zay', 'tu', 'fal', 'lig'],
};
