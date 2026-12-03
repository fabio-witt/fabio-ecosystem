import type { VerbBook, VerbTables, VerbTense } from './types';

// Croatian: the 200 most used verbs with every tense in use. Each line gives
// the infinitive, the 2nd person singular and 3rd person plural present (they
// show the present type: -aš/-aju, -iš/-e, -eš/-u), the meaning and, for
// irregular verbs, the masculine and feminine l-participle after a “|”.
// (pf) marks perfective verbs: their present is used for the future or after “da”.

const DATA = `
biti|si|su|to be|bio bila
imati|imaš|imaju|to have
htjeti|hoćeš|hoće|to want|htio htjela
moći|možeš|mogu|can, to be able to|mogao mogla
morati|moraš|moraju|must, to have to
znati|znaš|znaju|to know
reći|kažeš|kažu|to say (pf)|rekao rekla
govoriti|govoriš|govore|to speak, to say
raditi|radiš|rade|to work, to do
ići|ideš|idu|to go|išao išla
doći|dođeš|dođu|to come (pf)|došao došla
dolaziti|dolaziš|dolaze|to come
vidjeti|vidiš|vide|to see
gledati|gledaš|gledaju|to watch, to look
dati|daš|daju|to give (pf)
davati|daješ|daju|to give
uzeti|uzmeš|uzmu|to take (pf)
uzimati|uzimaš|uzimaju|to take
staviti|staviš|stave|to put (pf)
željeti|želiš|žele|to wish, to want
voljeti|voliš|vole|to love, to like
misliti|misliš|misle|to think
vjerovati|vjeruješ|vjeruju|to believe
živjeti|živiš|žive|to live
stanovati|stanuješ|stanuju|to live (somewhere)
razumjeti|razumiješ|razumiju|to understand
učiti|učiš|uče|to learn, to study
naučiti|naučiš|nauče|to learn (pf)
studirati|studiraš|studiraju|to study (at university)
čitati|čitaš|čitaju|to read
pročitati|pročitaš|pročitaju|to read (pf)
pisati|pišeš|pišu|to write
napisati|napišeš|napišu|to write (pf)
slušati|slušaš|slušaju|to listen
čuti|čuješ|čuju|to hear
jesti|jedeš|jedu|to eat|jeo jela
pojesti|pojedeš|pojedu|to eat up (pf)|pojeo pojela
piti|piješ|piju|to drink
popiti|popiješ|popiju|to drink up (pf)
spavati|spavaš|spavaju|to sleep
kupiti|kupiš|kupe|to buy (pf)
kupovati|kupuješ|kupuju|to buy
prodati|prodaš|prodaju|to sell (pf)
prodavati|prodaješ|prodaju|to sell
platiti|platiš|plate|to pay (pf)
koštati|koštaš|koštaju|to cost
putovati|putuješ|putuju|to travel
voziti|voziš|voze|to drive
letjeti|letiš|lete|to fly
plivati|plivaš|plivaju|to swim
trčati|trčiš|trče|to run
hodati|hodaš|hodaju|to walk
šetati|šetaš|šetaju|to go for a walk
pomoći|pomogneš|pomognu|to help (pf)|pomogao pomogla
pomagati|pomažeš|pomažu|to help
trebati|trebaš|trebaju|to need
koristiti|koristiš|koriste|to use
pokušati|pokušaš|pokušaju|to try (pf)
probati|probaš|probaju|to try, to taste
zaboraviti|zaboraviš|zaborave|to forget (pf)
sjećati se|sjećaš|sjećaju|to remember
sjetiti se|sjetiš|sjete|to remember (pf)
zapamtiti|zapamtiš|zapamte|to memorise (pf)
početi|počneš|počnu|to begin (pf)
završiti|završiš|završe|to finish (pf)
otvoriti|otvoriš|otvore|to open (pf)
zatvoriti|zatvoriš|zatvore|to close (pf)
čekati|čekaš|čekaju|to wait
tražiti|tražiš|traže|to look for, to ask for
naći|nađeš|nađu|to find (pf)|našao našla
izgubiti|izgubiš|izgube|to lose (pf)
pitati|pitaš|pitaju|to ask
odgovoriti|odgovoriš|odgovore|to answer (pf)
zvati|zoveš|zovu|to call
zvati se|zoveš|zovu|to be called
nazvati|nazoveš|nazovu|to call (phone, pf)
poslati|pošalješ|pošalju|to send (pf)
dobiti|dobiješ|dobiju|to get (pf)
primiti|primiš|prime|to receive (pf)
sresti|sretneš|sretnu|to meet (pf)|sreo srela
upoznati|upoznaš|upoznaju|to get to know (pf)
posjetiti|posjetiš|posjete|to visit (pf)
vratiti se|vratiš|vrate|to return (pf)
ostati|ostaneš|ostanu|to stay (pf)
otići|odeš|odu|to leave, to go away (pf)|otišao otišla
ući|uđeš|uđu|to enter (pf)|ušao ušla
izaći|izađeš|izađu|to go out (pf)|izašao izašla
proći|prođeš|prođu|to pass (pf)|prošao prošla
nastaviti|nastaviš|nastave|to continue (pf)
prestati|prestaneš|prestanu|to stop (pf)
stati|staneš|stanu|to stop, to fit (pf)
krenuti|kreneš|krenu|to set off (pf)
postati|postaneš|postanu|to become (pf)
postojati|postojiš|postoje|to exist
trajati|traješ|traju|to last
igrati|igraš|igraju|to play
pjevati|pjevaš|pjevaju|to sing
plesati|plešeš|plešu|to dance
smijati se|smiješ|smiju|to laugh
plakati|plačeš|plaču|to cry
mrziti|mrziš|mrze|to hate
nadati se|nadaš|nadaju|to hope
zahvaliti|zahvališ|zahvale|to thank (pf)
pokazati|pokažeš|pokažu|to show (pf)
objasniti|objasniš|objasne|to explain (pf)
odlučiti|odlučiš|odluče|to decide (pf)
izabrati|izabereš|izaberu|to choose (pf)
promijeniti|promijeniš|promijene|to change (pf)
preseliti se|preseliš|presele|to move house (pf)
unajmiti|unajmiš|unajme|to rent (pf)
posuditi|posudiš|posude|to borrow, to lend (pf)
nositi|nosiš|nose|to carry, to wear
donijeti|doneseš|donesu|to bring (pf)
vući|vučeš|vuku|to pull|vukao vukla
baciti|baciš|bace|to throw (pf)
uhvatiti|uhvatiš|uhvate|to catch (pf)
pobijediti|pobijediš|pobijede|to win (pf)
umrijeti|umreš|umru|to die (pf)|umro umrla
rasti|rasteš|rastu|to grow|rastao rasla
pasti|padneš|padnu|to fall (pf)|pao pala
padati|padaš|padaju|to fall, to rain
sjesti|sjedneš|sjednu|to sit down (pf)|sjeo sjela
sjediti|sjediš|sjede|to sit
stajati|stojiš|stoje|to stand
ležati|ležiš|leže|to lie
leći|legneš|legnu|to lie down (pf)|legao legla
ustati|ustaneš|ustanu|to get up (pf)
probuditi se|probudiš|probude|to wake up (pf)
pripremiti|pripremiš|pripreme|to prepare (pf)
kuhati|kuhaš|kuhaju|to cook
prati|pereš|peru|to wash
oprati|opereš|operu|to wash (pf)
čistiti|čistiš|čiste|to clean
osjećati|osjećaš|osjećaju|to feel
osjetiti|osjetiš|osjete|to feel (pf)
smatrati|smatraš|smatraju|to consider
činiti|činiš|čine|to do, to make
napraviti|napraviš|naprave|to make, to do (pf)
graditi|gradiš|grade|to build
popraviti|popraviš|poprave|to repair (pf)
crtati|crtaš|crtaju|to draw
slikati|slikaš|slikaju|to paint, to take photos
brojati|brojiš|broje|to count
dijeliti|dijeliš|dijele|to share, to divide
vikati|vičeš|viču|to shout
obećati|obećaš|obećaju|to promise (pf)
lagati|lažeš|lažu|to lie (not tell the truth)
ukrasti|ukradeš|ukradu|to steal (pf)|ukrao ukrala
sakriti|sakriješ|sakriju|to hide (pf)
spasiti|spasiš|spase|to save, to rescue (pf)
odmarati se|odmaraš|odmaraju|to rest
sanjati|sanjaš|sanjaju|to dream
obući|obučeš|obuku|to put on (pf)|obukao obukla
skinuti|skineš|skinu|to take off, to download (pf)
tuširati se|tuširaš|tuširaju|to shower
peći|pečeš|peku|to bake|pekao pekla
primijetiti|primijetiš|primijete|to notice (pf)
otkriti|otkriješ|otkriju|to discover (pf)
usuditi se|usudiš|usude|to dare (pf)
stići|stigneš|stignu|to arrive, to make it (pf)|stigao stigla
pustiti|pustiš|puste|to let, to release (pf)
izgledati|izgledaš|izgledaju|to look, to seem
spomenuti|spomeneš|spomenu|to mention (pf)
pozvati|pozoveš|pozovu|to invite (pf)
slaviti|slaviš|slave|to celebrate
poljubiti|poljubiš|poljube|to kiss (pf)
zagrliti|zagrliš|zagrle|to hug (pf)
nedostajati|nedostaješ|nedostaju|to be missing, to miss
trenirati|treniraš|treniraju|to train
sletjeti|sletiš|slete|to land (pf)
parkirati|parkiraš|parkiraju|to park
štedjeti|štediš|štede|to save (money)
zaraditi|zaradiš|zarade|to earn (pf)
značiti|značiš|znače|to mean
vrijediti|vrijediš|vrijede|to be worth, to apply
dogoditi se|dogodiš|dogode|to happen (pf)
zadržati|zadržiš|zadrže|to keep (pf)
napustiti|napustiš|napuste|to leave, to abandon (pf)
slijediti|slijediš|slijede|to follow
voditi|vodiš|vode|to lead
organizirati|organiziraš|organiziraju|to organise
planirati|planiraš|planiraju|to plan
predložiti|predložiš|predlože|to suggest (pf)
ponuditi|ponudiš|ponude|to offer (pf)
zahtijevati|zahtijevaš|zahtijevaju|to demand
dopustiti|dopustiš|dopuste|to allow (pf)
zabraniti|zabraniš|zabrane|to forbid (pf)
uspjeti|uspiješ|uspiju|to succeed (pf)
vježbati|vježbaš|vježbaju|to practise
prevesti|prevedeš|prevedu|to translate (pf)|preveo prevela
naručiti|naručiš|naruče|to order (pf)
rezervirati|rezerviraš|rezerviraju|to book
preporučiti|preporučiš|preporuče|to recommend (pf)
roditi se|rodiš|rode|to be born (pf)
okrenuti|okreneš|okrenu|to turn (pf)
kucati|kucaš|kucaju|to knock, to type
provjeriti|provjeriš|provjere|to check (pf)
penjati se|penješ|penju|to climb
skakati|skačeš|skaču|to jump
udariti|udariš|udare|to hit (pf)
gurati|guraš|guraju|to push
gorjeti|goriš|gore|to burn
čuvati|čuvaš|čuvaju|to keep, to look after
brinuti se|brineš|brinu|to worry, to take care
bojati se|bojiš|boje|to be afraid
veseliti se|veseliš|vesele|to look forward, to be glad
sviđati se|sviđaš|sviđaju|to be liked (I like = sviđa mi se)
kasniti|kasniš|kasne|to be late
žuriti se|žuriš|žure|to hurry
razgovarati|razgovaraš|razgovaraju|to talk
pričati|pričaš|pričaju|to talk, to tell
opisati|opišeš|opišu|to describe (pf)
ponoviti|ponoviš|ponove|to repeat (pf)
pogledati|pogledaš|pogledaju|to look, to have a look (pf)
dogovoriti se|dogovoriš|dogovore|to agree, to arrange (pf)
složiti se|složiš|slože|to agree (pf)
odbiti|odbiješ|odbiju|to refuse (pf)
prihvatiti|prihvatiš|prihvate|to accept (pf)
oprostiti|oprostiš|oproste|to forgive (pf)
ručati|ručaš|ručaju|to have lunch
večerati|večeraš|večeraju|to have dinner
doručkovati|doručkuješ|doručkuju|to have breakfast
zaspati|zaspiš|zaspe|to fall asleep (pf)
kupati se|kupaš|kupaju|to bathe, to swim
`;

type Entry = { verb: string; reflexive: boolean; you: string; they: string; meaning: string; l?: [string, string] };

const VERBS: Entry[] = DATA.trim().split('\n').slice(0, 200).map((line) => {
  const [infinitive, you, they, meaning, l] = line.split('|');
  const reflexive = infinitive.endsWith(' se');
  return {
    verb: infinitive.replace(/ se$/, ''), reflexive, you, they, meaning,
    l: l ? (l.split(' ') as [string, string]) : undefined,
  };
});

/** Imperatives that the regular rule gets wrong. */
const IMPERATIVE: Record<string, string> = { biti: 'budi', pomoći: 'pomozi', leći: 'lezi', otići: 'otiđi', stajati: 'stoj', sjesti: 'sjedni', davati: 'davaj', prodavati: 'prodavaj' };
const NO_IMPERATIVE = new Set(['htjeti', 'moći', 'morati', 'trebati', 'koštati', 'značiti', 'vrijediti', 'postojati', 'trajati', 'izgledati', 'dogoditi', 'nedostajati', 'sviđati', 'roditi', 'umrijeti']);

const SOFT: Record<string, string> = { k: 'c', g: 'z', h: 's' };

/** Masculine and feminine l-participle: radio/radila, živio/živjela, imao/imala. */
function participle(entry: Entry): [string, string] {
  if (entry.l) return entry.l;
  const base = entry.verb.slice(0, -2); // radi, ima, živje
  if (base.endsWith('ije')) return [base.slice(0, -3) + 'io', base + 'la']; // donio, donijela
  if (base.endsWith('je')) return [base.slice(0, -2) + 'io', base + 'la'];
  return [base + 'o', base + 'la'];
}

function imperativeOf(entry: Entry) {
  if (IMPERATIVE[entry.verb]) return IMPERATIVE[entry.verb];
  if (entry.they.endsWith('e') && !entry.they.endsWith('u')) return entry.you.slice(0, -1); // radiš → radi
  const base = entry.they.slice(0, -1); // čitaj(u), piš(u), pij(u)
  if (/[aeiou]j$/.test(base)) return base;
  return base.replace(/[kgh]$/, (letter) => SOFT[letter]) + 'i'; // piši, peci, idi
}

export function conjugate(infinitive: string): VerbTables {
  const entry = VERBS.find((item) => item.verb + (item.reflexive ? ' se' : '') === infinitive) ?? VERBS[0];
  const se = entry.reflexive ? ' se' : '';
  const [m, f] = participle(entry);
  const pm = f.slice(0, -1) + 'i';
  const pf = f.slice(0, -1) + 'e';
  const stem = entry.you.slice(0, -1); // radi, čita, piše
  const present: [string, string][] = entry.verb === 'biti'
    ? [['ja', 'sam (jesam)'], ['ti', 'si (jesi)'], ['on / ona / ono', 'je (jest)'], ['mi', 'smo (jesmo)'], ['vi', 'ste (jeste)'], ['oni / one / ona', 'su (jesu)']]
    : [
      ['ja', (entry.verb === 'moći' ? 'mogu' : entry.verb === 'htjeti' ? 'hoću (ću)' : stem + 'm') + se],
      ['ti', entry.you + se], ['on / ona / ono', stem + se], ['mi', stem + 'mo' + se], ['vi', stem + 'te' + se], ['oni / one / ona', entry.they + se],
    ];
  const persons = ['ja', 'ti', 'on / ona', 'mi', 'vi', 'oni / one'];
  const sam = ['sam', 'si', 'je', 'smo', 'ste', 'su'];
  const cu = ['ću', 'ćeš', 'će', 'ćemo', 'ćete', 'će'];
  const budem = ['budem', 'budeš', 'bude', 'budemo', 'budete', 'budu'];
  const bih = ['bih', 'bi', 'bi', 'bismo', 'biste', 'bi'];
  const gendered = (index: number, after: string) => `${index < 3 ? `${m} / ${f}` : `${pm} / ${pf}`} ${after}`;
  const short = entry.verb.endsWith('ti') ? entry.verb.slice(0, -1) : entry.verb; // radit ću, doći ću
  const tenses: VerbTense[] = [
    { name: 'Prezent', hint: 'present', rows: present },
    { name: 'Perfekt', hint: 'past', rows: persons.map((person, index) => [person, gendered(index, sam[index]) + se]) },
    { name: 'Futur I.', hint: 'will', rows: persons.map((person, index) => [person, `${short} ${cu[index]}${se}`]) },
    { name: 'Futur II.', hint: 'will have (after ako, kad)', rows: persons.map((person, index) => [person, `${budem[index]}${se} ${index < 3 ? `${m} / ${f}` : `${pm} / ${pf}`}`]) },
    { name: 'Kondicional I.', hint: 'would', rows: persons.map((person, index) => [person, gendered(index, bih[index]) + se]) },
    { name: 'Kondicional II.', hint: 'would have', rows: persons.map((person, index) => [person, `${index < 3 ? 'bio / bila' : 'bili / bile'} ${bih[index]}${se} ${index < 3 ? `${m} / ${f}` : `${pm} / ${pf}`}`]) },
  ];
  if (!NO_IMPERATIVE.has(entry.verb)) {
    const imperative = imperativeOf(entry);
    tenses.push({ name: 'Imperativ', hint: 'commands', rows: [['ti', `${imperative}${se}!`], ['mi', `${imperative}mo${se}!`], ['vi', `${imperative}te${se}!`]] });
  }
  return {
    infinitive: entry.verb + se,
    meaning: entry.meaning,
    extra: [['Glagolski pridjev radni', `${m}, ${f}, ${pm}`], ['Aspect', entry.meaning.includes('(pf)') ? 'perfective' : 'imperfective']],
    tenses,
  };
}

export const croatianVerbs: VerbBook = {
  verbs: VERBS.map((entry) => [entry.verb + (entry.reflexive ? ' se' : ''), entry.meaning]),
  conjugate,
  ambiguous: ['je', 'su', 'se', 'si', 'da', 'bi', 'ste', 'smo', 'sam', 'pa', 'stoj', 'pala', 'bila', 'žive', 'vole', 'vode', 'gore', 'jela', 'pao', 'mira', 'rasla', 'stala', 'kupa', 'nosi', 'sretna', 'zove', 'rade'],
};
