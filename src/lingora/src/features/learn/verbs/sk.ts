import type { VerbBook, VerbTables, VerbTense } from './types';

// Slovak: the 200 most used verbs with every tense. Each line gives the
// infinitive, the 2nd person singular and 3rd person plural present (they show
// the present type: -áš/-ajú, -íš/-ia, -eš/-ú), the meaning and, for irregular
// verbs, the masculine and feminine past form after a “|”. (pf) marks
// perfective verbs: their present form refers to the future.

const DATA = `
byť|si|sú|to be|bol bola
mať|máš|majú|to have
môcť|môžeš|môžu|can|mohol mohla
chcieť|chceš|chcú|to want
musieť|musíš|musia|must
vedieť|vieš|vedia|to know
ísť|ideš|idú|to go|išiel išla
prísť|prídeš|prídu|to come (pf)|prišiel prišla
povedať|povieš|povedia|to say (pf)
hovoriť|hovoríš|hovoria|to speak, to say
robiť|robíš|robia|to do, to make, to work
urobiť|urobíš|urobia|to do, to make (pf)
pracovať|pracuješ|pracujú|to work
vidieť|vidíš|vidia|to see
pozerať|pozeráš|pozerajú|to watch, to look
pozrieť sa|pozrieš|pozrú|to have a look (pf)|pozrel pozrela
dať|dáš|dajú|to give (pf)
dávať|dávaš|dávajú|to give
vziať|vezmeš|vezmú|to take (pf)|vzal vzala
brať|berieš|berú|to take
dostať|dostaneš|dostanú|to get (pf)
myslieť|myslíš|myslia|to think
veriť|veríš|veria|to believe
žiť|žiješ|žijú|to live
bývať|bývaš|bývajú|to live (somewhere)
rozumieť|rozumieš|rozumejú|to understand
pochopiť|pochopíš|pochopia|to understand (pf)
učiť sa|učíš|učia|to learn
naučiť sa|naučíš|naučia|to learn (pf)
učiť|učíš|učia|to teach
študovať|študuješ|študujú|to study
čítať|čítaš|čítajú|to read
prečítať|prečítaš|prečítajú|to read (pf)
písať|píšeš|píšu|to write
napísať|napíšeš|napíšu|to write (pf)
počúvať|počúvaš|počúvajú|to listen
počuť|počuješ|počujú|to hear
jesť|ješ|jedia|to eat|jedol jedla
piť|piješ|pijú|to drink
spať|spíš|spia|to sleep
kupovať|kupuješ|kupujú|to buy
kúpiť|kúpiš|kúpia|to buy (pf)
predávať|predávaš|predávajú|to sell
platiť|platíš|platia|to pay
stáť|stojíš|stoja|to stand, to cost
cestovať|cestuješ|cestujú|to travel
šoférovať|šoféruješ|šoférujú|to drive
letieť|letíš|letia|to fly
plávať|plávaš|plávajú|to swim
bežať|bežíš|bežia|to run (now)
chodiť|chodíš|chodia|to walk, to go (regularly)
pomáhať|pomáhaš|pomáhajú|to help
pomôcť|pomôžeš|pomôžu|to help (pf)|pomohol pomohla
potrebovať|potrebuješ|potrebujú|to need
používať|používaš|používajú|to use
skúsiť|skúsiš|skúsia|to try (pf)
zabudnúť|zabudneš|zabudnú|to forget (pf)|zabudol zabudla
pamätať si|pamätáš|pamätajú|to remember
spomenúť si|spomenieš|spomenú|to remember (pf)|spomenul spomenula
začať|začneš|začnú|to begin (pf)
skončiť|skončíš|skončia|to finish (pf)
otvoriť|otvoríš|otvoria|to open (pf)
zatvoriť|zatvoríš|zatvoria|to close (pf)
čakať|čakáš|čakajú|to wait
hľadať|hľadáš|hľadajú|to look for
nájsť|nájdeš|nájdu|to find (pf)|našiel našla
stratiť|stratíš|stratia|to lose (pf)
pýtať sa|pýtaš|pýtajú|to ask
odpovedať|odpovedáš|odpovedajú|to answer
volať|voláš|volajú|to call
volať sa|voláš|volajú|to be called
poslať|pošleš|pošlú|to send (pf)
stretnúť|stretneš|stretnú|to meet (pf)|stretol stretla
spoznať|spoznáš|spoznajú|to get to know (pf)
navštíviť|navštíviš|navštívia|to visit (pf)
vrátiť sa|vrátiš|vrátia|to return (pf)
zostať|zostaneš|zostanú|to stay (pf)
odísť|odídeš|odídu|to leave (pf)|odišiel odišla
vojsť|vojdeš|vojdú|to enter (pf)|vošiel vošla
vyjsť|vyjdeš|vyjdú|to go out (pf)|vyšiel vyšla
pokračovať|pokračuješ|pokračujú|to continue
prestať|prestaneš|prestanú|to stop (pf)
stať sa|staneš|stanú|to happen, to become (pf)
trvať|trváš|trvajú|to last
hrať|hráš|hrajú|to play
spievať|spievaš|spievajú|to sing
tancovať|tancuješ|tancujú|to dance
smiať sa|smeješ|smejú|to laugh
plakať|plačeš|plačú|to cry
milovať|miluješ|milujú|to love
páčiť sa|páčiš|páčia|to please (páči sa mi = I like)
nenávidieť|nenávidíš|nenávidia|to hate
dúfať|dúfaš|dúfajú|to hope
želať|želáš|želajú|to wish
ďakovať|ďakuješ|ďakujú|to thank
ukázať|ukážeš|ukážu|to show (pf)
vysvetliť|vysvetlíš|vysvetlia|to explain (pf)
rozhodnúť sa|rozhodneš|rozhodnú|to decide (pf)|rozhodol rozhodla
vybrať|vyberieš|vyberú|to choose (pf)
zmeniť|zmeníš|zmenia|to change (pf)
presťahovať sa|presťahuješ|presťahujú|to move house (pf)
prenajať|prenajmeš|prenajmú|to rent (pf)|prenajal prenajala
požičať|požičiaš|požičajú|to lend, to borrow (pf)
niesť|nesieš|nesú|to carry|niesol niesla
nosiť|nosíš|nosia|to carry, to wear
priniesť|prinesieš|prinesú|to bring (pf)|priniesol priniesla
hodiť|hodíš|hodia|to throw (pf)
chytiť|chytíš|chytia|to catch (pf)
vyhrať|vyhráš|vyhrajú|to win (pf)
zomrieť|zomrieš|zomrú|to die (pf)|zomrel zomrela
rásť|rastieš|rastú|to grow|rástol rástla
padať|padáš|padajú|to fall
pršať|pršíš|pršia|to rain
snežiť|snežíš|snežia|to snow
sedieť|sedíš|sedia|to sit
sadnúť si|sadneš|sadnú|to sit down (pf)|sadol sadla
ležať|ležíš|ležia|to lie
ľahnúť si|ľahneš|ľahnú|to lie down (pf)|ľahol ľahla
vstať|vstaneš|vstanú|to get up (pf)
zobudiť sa|zobudíš|zobudia|to wake up (pf)
pripraviť|pripravíš|pripravia|to prepare (pf)
variť|varíš|varia|to cook
umývať|umývaš|umývajú|to wash
upratovať|upratuješ|upratujú|to clean, to tidy
cítiť|cítiš|cítia|to feel
považovať|považuješ|považujú|to consider
stavať|staviaš|stavajú|to build
opraviť|opravíš|opravia|to repair (pf)
kresliť|kreslíš|kreslia|to draw
maľovať|maľuješ|maľujú|to paint
počítať|počítaš|počítajú|to count
kričať|kričíš|kričia|to shout
sľúbiť|sľúbiš|sľúbia|to promise (pf)
klamať|klameš|klamú|to lie (not tell the truth)
ukradnúť|ukradneš|ukradnú|to steal (pf)|ukradol ukradla
schovať|schováš|schovajú|to hide (pf)
zachrániť|zachrániš|zachránia|to save, to rescue (pf)
odpočívať|odpočívaš|odpočívajú|to rest
snívať|snívaš|snívajú|to dream
obliecť sa|oblečieš|oblečú|to get dressed (pf)|obliekol obliekla
piecť|pečieš|pečú|to bake|piekol piekla
všimnúť si|všimneš|všimnú|to notice (pf)|všimol všimla
objaviť|objavíš|objavia|to discover (pf)
stihnúť|stihneš|stihnú|to make it in time (pf)|stihol stihla
nechať|necháš|nechajú|to let, to leave (pf)
vyzerať|vyzeráš|vyzerajú|to look, to seem
pozvať|pozveš|pozvú|to invite (pf)
oslavovať|oslavuješ|oslavujú|to celebrate
objať|objímeš|objímu|to hug (pf)|objal objala
chýbať|chýbaš|chýbajú|to be missing (chýbaš mi = I miss you)
trénovať|trénuješ|trénujú|to train
pristáť|pristaneš|pristanú|to land (pf)
parkovať|parkuješ|parkujú|to park
šetriť|šetríš|šetria|to save (money)
zarábať|zarábaš|zarábajú|to earn
znamenať|znamenáš|znamenajú|to mean
zdať sa|zdáš|zdajú|to seem
nasledovať|nasleduješ|nasledujú|to follow
viesť|vedieš|vedú|to lead|viedol viedla
organizovať|organizuješ|organizujú|to organise
plánovať|plánuješ|plánujú|to plan
diskutovať|diskutuješ|diskutujú|to discuss
navrhnúť|navrhneš|navrhnú|to suggest (pf)|navrhol navrhla
ponúknuť|ponúkneš|ponúknu|to offer (pf)|ponúkol ponúkla
žiadať|žiadaš|žiadajú|to ask for, to demand
dovoliť|dovolíš|dovolia|to allow (pf)
zakázať|zakážeš|zakážu|to forbid (pf)
podariť sa|podarí|podaria|to succeed (podarilo sa mi = I managed)
cvičiť|cvičíš|cvičia|to exercise, to practise
preložiť|preložíš|preložia|to translate (pf)
objednať|objednáš|objednajú|to order (pf)
rezervovať|rezervuješ|rezervujú|to book
odporučiť|odporučíš|odporučia|to recommend (pf)
narodiť sa|narodíš|narodia|to be born (pf)
otočiť sa|otočíš|otočia|to turn around (pf)
klopať|klopeš|klopú|to knock
skontrolovať|skontroluješ|skontrolujú|to check (pf)
liezť|lezieš|lezú|to climb|liezol liezla
skákať|skáčeš|skáču|to jump
tlačiť|tlačíš|tlačia|to push, to print
horieť|horíš|horia|to burn
starať sa|staráš|starajú|to take care
báť sa|bojíš|boja|to be afraid|bál bála
tešiť sa|tešíš|tešia|to look forward, to be glad
meškať|meškáš|meškajú|to be late
ponáhľať sa|ponáhľaš|ponáhľajú|to hurry
rozprávať|rozprávaš|rozprávajú|to talk, to tell
opísať|opíšeš|opíšu|to describe (pf)
opakovať|opakuješ|opakujú|to repeat
dohodnúť sa|dohodneš|dohodnú|to agree (pf)|dohodol dohodla
súhlasiť|súhlasíš|súhlasia|to agree
odmietnuť|odmietneš|odmietnu|to refuse (pf)|odmietol odmietla
prijať|prijmeš|prijmú|to accept (pf)|prijal prijala
odpustiť|odpustíš|odpustia|to forgive (pf)
obedovať|obeduješ|obedujú|to have lunch
večerať|večeriaš|večerajú|to have dinner
raňajkovať|raňajkuješ|raňajkujú|to have breakfast
zaspať|zaspíš|zaspia|to fall asleep (pf)
kúpať sa|kúpeš|kúpu|to bathe, to swim
fajčiť|fajčíš|fajčia|to smoke
`;

type Entry = { verb: string; reflexive: string; you: string; they: string; meaning: string; l?: [string, string] };

const VERBS: Entry[] = DATA.trim().split('\n').slice(0, 200).map((line) => {
  const [infinitive, you, they, meaning, l] = line.split('|');
  const match = infinitive.match(/ (sa|si)$/);
  return {
    verb: infinitive.replace(/ (sa|si)$/, ''), reflexive: match ? ` ${match[1]}` : '', you, they, meaning,
    l: l ? (l.split(' ') as [string, string]) : undefined,
  };
});

const IMPERATIVE: Record<string, string> = {
  byť: 'buď', ísť: 'choď', jesť: 'jedz', zjesť: 'zjedz', vedieť: 'vedz', mať: 'maj', piť: 'pi', vypiť: 'vypi', prísť: 'príď', odísť: 'odíď',
  vojsť: 'vojdi', vyjsť: 'vyjdi', nájsť: 'nájdi', stáť: 'stoj', báť: 'boj', povedať: 'povedz', pomôcť: 'pomôž', vziať: 'vezmi', smiať: 'smej',
  žiť: 'ži', umyť: 'umy', zomrieť: 'zomri', pozrieť: 'pozri', objať: 'objím', prijať: 'prijmi', prenajať: 'prenajmi', viesť: 'veď',
};
const NO_IMPERATIVE = new Set(['môcť', 'chcieť', 'musieť', 'pršať', 'snežiť', 'trvať', 'stať', 'podariť', 'páčiť', 'chýbať', 'zdať', 'znamenať', 'narodiť', 'vyzerať']);
const SOFT: Record<string, string> = { t: 'ť', d: 'ď', n: 'ň', l: 'ľ' };

function past(entry: Entry): [string, string] {
  if (entry.l) return entry.l;
  const base = entry.verb.slice(0, -1); // robi, číta, chcie
  const stem = base.endsWith('ie') ? base.slice(0, -2) + 'e' : base; // chcel, vedel, rozumel
  return [stem + 'l', stem + 'la'];
}

function imperativeOf(entry: Entry) {
  if (IMPERATIVE[entry.verb]) return IMPERATIVE[entry.verb];
  if (entry.they.endsWith('ia') || entry.they.endsWith('a')) {
    // -íš verbs: rob, hovor, vráť
    const stem = entry.you.replace(/[íi]š$/, '');
    if (/[^aeiouáéíóúyýäô][^aeiouáéíóúyýäô]$/.test(stem)) return stem + 'i';
    return stem.replace(/[tdnl]$/, (letter) => SOFT[letter]);
  }
  const base = entry.they.replace(/ú$|u$/, ''); // čítaj, píš, začn, kupuj
  if (/[aeiouáéíóúyýäô]j$/.test(base)) return base;
  if (/[^aeiouáéíóúyýäô][^aeiouáéíóúyýäô]$/.test(base)) return base + 'i'; // začni, pošli
  return base;
}

export function conjugate(infinitive: string): VerbTables {
  const entry = VERBS.find((item) => item.verb + item.reflexive === infinitive) ?? VERBS[0];
  const se = entry.reflexive;
  const [m, f] = past(entry);
  const pl = f.slice(0, -1) + 'i';
  const third = entry.you.slice(0, -1); // robí, číta, píše
  const perfective = entry.meaning.includes('(pf)');
  const persons = ['ja', 'ty', 'on / ona / ono', 'my', 'vy', 'oni / ony'];
  const present = entry.verb === 'byť'
    ? ['som', 'si', 'je', 'sme', 'ste', 'sú']
    : [third + 'm', entry.you, third, third + 'me', third + 'te', entry.they];
  const som = ['som', 'si', '', 'sme', 'ste', ''];
  const budem = ['budem', 'budeš', 'bude', 'budeme', 'budete', 'budú'];
  const by = ['by som', 'by si', 'by', 'by sme', 'by ste', 'by'];
  const pastOf = (index: number) => (index < 3 ? `${m} / ${f}` : pl);
  const join = (...parts: string[]) => parts.filter(Boolean).join(' ');
  const tenses: VerbTense[] = [
    { name: perfective ? 'Prítomný tvar (budúci význam)' : 'Prítomný čas', hint: perfective ? 'future (perfective)' : 'present', rows: present.map((form, index) => [persons[index], form + se]) },
    { name: 'Minulý čas', hint: 'past', rows: persons.map((person, index) => [person, join(pastOf(index), som[index]) + se]) },
  ];
  if (!perfective) {
    const future = entry.verb === 'byť' ? budem
      : entry.verb === 'ísť' ? ['pôjdem', 'pôjdeš', 'pôjde', 'pôjdeme', 'pôjdete', 'pôjdu']
      : budem.map((form) => `${form}${se} ${entry.verb}`);
    tenses.push({ name: 'Budúci čas', hint: 'will', rows: future.map((form, index) => [persons[index], form]) });
  }
  tenses.push(
    { name: 'Podmieňovací spôsob', hint: 'would', rows: persons.map((person, index) => [person, join(pastOf(index), by[index]) + se]) },
    { name: 'Podmieňovací spôsob minulý', hint: 'would have', rows: persons.map((person, index) => [person, join(index < 3 ? 'bol / bola' : 'boli', by[index]) + se + ` ${pastOf(index)}`]) },
  );
  if (!NO_IMPERATIVE.has(entry.verb)) {
    const imperative = imperativeOf(entry);
    tenses.push({ name: 'Rozkazovací spôsob', hint: 'commands', rows: [['ty', `${imperative}${se}!`], ['my', `${imperative}me${se}!`], ['vy', `${imperative}te${se}!`]] });
  }
  return {
    infinitive: entry.verb + se,
    meaning: entry.meaning,
    extra: [['Minulé príčastie', `${m}, ${f}, ${pl}`], ['Aspect', perfective ? 'perfective' : 'imperfective']],
    tenses,
  };
}

export const slovakVerbs: VerbBook = {
  verbs: VERBS.map((entry) => [entry.verb + entry.reflexive, entry.meaning]),
  conjugate,
  ambiguous: ['je', 'sú', 'sa', 'si', 'som', 'sme', 'ste', 'by', 'bude', 'budem', 'mi', 'ma', 'stoj', 'bol', 'bola', 'boli', 'jedla', 'mal', 'mala', 'rád', 'hra', 'maj', 'nes', 'pi'],
};
