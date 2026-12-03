import type { VerbBook, VerbTables, VerbTense } from './types';

// Latin: 200 of the most used verbs (school and classical vocabulary) with
// every tense: indicative and subjunctive active, imperative and the main
// passive tenses. Each line gives the principal parts, the conjugation
// (1, 2, 3, 3i = -io, 4; “d” = deponent; irr = irregular) and the meaning.

const DATA = `
sum esse fui -|irr|to be
possum posse potui -|irr|can, to be able
habeo habere habui habitum|2|to have, to hold
facio facere feci factum|3i|to do, to make
dico dicere dixi dictum|3|to say
video videre vidi visum|2|to see
do dare dedi datum|1|to give
venio venire veni ventum|4|to come
eo ire ii itum|irr|to go
fero ferre tuli latum|irr|to carry, to bear
volo velle volui -|irr|to want
nolo nolle nolui -|irr|not to want
malo malle malui -|irr|to prefer
fio fieri factus|irr|to become, to happen
capio capere cepi captum|3i|to take, to seize
ago agere egi actum|3|to do, to drive
duco ducere duxi ductum|3|to lead
mitto mittere misi missum|3|to send
pono ponere posui positum|3|to put, to place
scribo scribere scripsi scriptum|3|to write
lego legere legi lectum|3|to read, to choose
audio audire audivi auditum|4|to hear
amo amare amavi amatum|1|to love
laudo laudare laudavi laudatum|1|to praise
voco vocare vocavi vocatum|1|to call
porto portare portavi portatum|1|to carry
specto spectare spectavi spectatum|1|to watch, to look at
ambulo ambulare ambulavi ambulatum|1|to walk
habito habitare habitavi habitatum|1|to live, to dwell
laboro laborare laboravi laboratum|1|to work
clamo clamare clamavi clamatum|1|to shout
narro narrare narravi narratum|1|to tell
pugno pugnare pugnavi pugnatum|1|to fight
paro parare paravi paratum|1|to prepare
puto putare putavi putatum|1|to think
existimo existimare existimavi existimatum|1|to judge, to think
rogo rogare rogavi rogatum|1|to ask
oro orare oravi oratum|1|to pray, to beg
nuntio nuntiare nuntiavi nuntiatum|1|to announce
servo servare servavi servatum|1|to save, to keep
libero liberare liberavi liberatum|1|to free
vito vitare vitavi vitatum|1|to avoid
curo curare curavi curatum|1|to care for
cogito cogitare cogitavi cogitatum|1|to think, to consider
erro errare erravi erratum|1|to wander, to err
intro intrare intravi intratum|1|to enter
navigo navigare navigavi navigatum|1|to sail
appello appellare appellavi appellatum|1|to call, to name
supero superare superavi superatum|1|to overcome
exspecto exspectare exspectavi exspectatum|1|to wait for
impero imperare imperavi imperatum|1|to command
postulo postulare postulavi postulatum|1|to demand
nego negare negavi negatum|1|to deny, to say no
monstro monstrare monstravi monstratum|1|to show
muto mutare mutavi mutatum|1|to change
dono donare donavi donatum|1|to give, to present
aedifico aedificare aedificavi aedificatum|1|to build
canto cantare cantavi cantatum|1|to sing
saluto salutare salutavi salutatum|1|to greet
iuvo iuvare iuvi iutum|1|to help
sto stare steti statum|1|to stand
veto vetare vetui vetitum|1|to forbid
dubito dubitare dubitavi dubitatum|1|to doubt, to hesitate
festino festinare festinavi festinatum|1|to hurry
neco necare necavi necatum|1|to kill
moneo monere monui monitum|2|to warn, to advise
teneo tenere tenui tentum|2|to hold
maneo manere mansi mansum|2|to stay
doceo docere docui doctum|2|to teach
debeo debere debui debitum|2|to owe, must
timeo timere timui -|2|to fear
taceo tacere tacui tacitum|2|to be silent
respondeo respondere respondi responsum|2|to answer
sedeo sedere sedi sessum|2|to sit
iubeo iubere iussi iussum|2|to order
rideo ridere risi risum|2|to laugh
moveo movere movi motum|2|to move
terreo terrere terrui territum|2|to frighten
placeo placere placui placitum|2|to please
pareo parere parui -|2|to obey
valeo valere valui -|2|to be strong, to be well
doleo dolere dolui -|2|to grieve, to hurt
iaceo iacere iacui -|2|to lie
noceo nocere nocui -|2|to harm
studeo studere studui -|2|to strive, to study
careo carere carui -|2|to lack
persuadeo persuadere persuasi persuasum|2|to persuade
augeo augere auxi auctum|2|to increase
deleo delere delevi deletum|2|to destroy
fleo flere flevi fletum|2|to weep
caveo cavere cavi cautum|2|to beware
prohibeo prohibere prohibui prohibitum|2|to prevent
exerceo exercere exercui exercitum|2|to train, to practise
mereo merere merui meritum|2|to deserve, to earn
vivo vivere vixi victum|3|to live
peto petere petivi petitum|3|to seek, to ask
quaero quaerere quaesivi quaesitum|3|to look for, to ask
relinquo relinquere reliqui relictum|3|to leave behind
vinco vincere vici victum|3|to conquer, to win
curro currere cucurri cursum|3|to run
cado cadere cecidi casum|3|to fall
credo credere credidi creditum|3|to believe
reddo reddere reddidi redditum|3|to give back
trado tradere tradidi traditum|3|to hand over
ostendo ostendere ostendi ostentum|3|to show
defendo defendere defendi defensum|3|to defend
descendo descendere descendi descensum|3|to go down
disco discere didici -|3|to learn
cognosco cognoscere cognovi cognitum|3|to get to know
cresco crescere crevi -|3|to grow
bibo bibere bibi -|3|to drink
claudo claudere clausi clausum|3|to close
colo colere colui cultum|3|to cultivate, to worship
constituo constituere constitui constitutum|3|to decide, to set up
metuo metuere metui -|3|to fear
solvo solvere solvi solutum|3|to loosen, to pay
verto vertere verti versum|3|to turn
emo emere emi emptum|3|to buy
sumo sumere sumpsi sumptum|3|to take
gero gerere gessi gestum|3|to carry on, to wage
rego regere rexi rectum|3|to rule
surgo surgere surrexi -|3|to rise
tego tegere texi tectum|3|to cover
traho trahere traxi tractum|3|to drag
cedo cedere cessi cessum|3|to go, to yield
discedo discedere discessi discessum|3|to go away
occido occidere occidi occisum|3|to kill
ludo ludere lusi lusum|3|to play
promitto promittere promisi promissum|3|to promise
amitto amittere amisi amissum|3|to lose
permitto permittere permisi permissum|3|to allow
tango tangere tetigi tactum|3|to touch
frango frangere fregi fractum|3|to break
iungo iungere iunxi iunctum|3|to join
pingo pingere pinxi pictum|3|to paint
tollo tollere sustuli sublatum|3|to raise, to remove
fallo fallere fefelli falsum|3|to deceive
contendo contendere contendi contentum|3|to hurry, to strive
intellego intellegere intellexi intellectum|3|to understand
neglego neglegere neglexi neglectum|3|to neglect
diligo diligere dilexi dilectum|3|to love, to value
eligo eligere elegi electum|3|to choose
quiesco quiescere quievi quietum|3|to rest
accipio accipere accepi acceptum|3i|to receive
incipio incipere incepi inceptum|3i|to begin
iacio iacere ieci iactum|3i|to throw
fugio fugere fugi fugitum|3i|to flee
cupio cupere cupivi cupitum|3i|to desire
rapio rapere rapui raptum|3i|to snatch
interficio interficere interfeci interfectum|3i|to kill
conspicio conspicere conspexi conspectum|3i|to catch sight of
efficio efficere effeci effectum|3i|to bring about
recipio recipere recepi receptum|3i|to take back
invenio invenire inveni inventum|4|to find
pervenio pervenire perveni perventum|4|to arrive
convenio convenire conveni conventum|4|to meet, to come together
sentio sentire sensi sensum|4|to feel, to perceive
dormio dormire dormivi dormitum|4|to sleep
scio scire scivi scitum|4|to know
nescio nescire nescivi nescitum|4|not to know
aperio aperire aperui apertum|4|to open
reperio reperire repperi repertum|4|to find
finio finire finivi finitum|4|to finish
servio servire servivi servitum|4|to serve
impedio impedire impedivi impeditum|4|to hinder
adsum adesse adfui -|irr|to be present
absum abesse afui -|irr|to be absent
redeo redire redii reditum|irr|to go back
exeo exire exii exitum|irr|to go out
abeo abire abii abitum|irr|to go away
adeo adire adii aditum|irr|to approach
transeo transire transii transitum|irr|to cross
pereo perire perii peritum|irr|to perish
refero referre rettuli relatum|irr|to bring back, to report
offero offerre obtuli oblatum|irr|to offer
affero afferre attuli allatum|irr|to bring
confero conferre contuli collatum|irr|to bring together, to compare
loquor loqui locutus|3d|to speak
sequor sequi secutus|3d|to follow
hortor hortari hortatus|1d|to encourage
conor conari conatus|1d|to try
arbitror arbitrari arbitratus|1d|to think, to judge
miror mirari miratus|1d|to wonder at
moror morari moratus|1d|to delay
precor precari precatus|1d|to pray
vereor vereri veritus|2d|to fear, to respect
polliceor polliceri pollicitus|2d|to promise
videor videri visus|2d|to seem
fateor fateri fassus|2d|to admit
nascor nasci natus|3d|to be born
morior mori mortuus|3id|to die
patior pati passus|3id|to suffer, to allow
utor uti usus|3d|to use
proficiscor proficisci profectus|3d|to set out
obliviscor oblivisci oblitus|3d|to forget
queror queri questus|3d|to complain
ingredior ingredi ingressus|3id|to enter
egredior egredi egressus|3id|to go out
experior experiri expertus|4d|to try, to experience
mentior mentiri mentitus|4d|to lie
`;

type Kind = '1' | '2' | '3' | '3i' | '4' | 'irr';
type Entry = { verb: string; parts: string[]; kind: Kind; deponent: boolean; meaning: string };

const VERBS: Entry[] = DATA.trim().split('\n').slice(0, 200).map((line) => {
  const [parts, kind, meaning] = line.split('|');
  const list = parts.split(' ');
  return { verb: list[0], parts: list, kind: kind.replace('d', '') as Kind, deponent: kind.endsWith('d'), meaning };
});

const PERSONS = ['ego', 'tu', 'is / ea / id', 'nos', 'vos', 'ei / eae / ea'];
const ACT = ['m', 's', 't', 'mus', 'tis', 'nt'];
const PASS = ['r', 'ris', 'tur', 'mur', 'mini', 'ntur'];
const SUM = ['sum', 'es', 'est', 'sumus', 'estis', 'sunt'];
const rows = (forms: string[]): [string, string][] => forms.map((form, index) => [PERSONS[index], form]);

/** Present system of a regular verb: stem and the forms built from it. */
function presentSystem(kind: Exclude<Kind, 'irr'>, infinitive: string, deponent: boolean) {
  // Active infinitive (for deponents rebuilt: hortari → hortare, loqui → loquere, pati → patere).
  const activeInf = !deponent ? infinitive
    : kind === '3' || kind === '3i' ? infinitive.slice(0, -1) + 'ere' : infinitive.slice(0, -1) + 'e';
  const base = activeInf.slice(0, -3); // am(are), mon(ere), reg(ere), cap(ere), aud(ire)
  const stem = kind === '1' ? base + 'a' : kind === '2' ? base + 'e' : kind === '4' ? base + 'i' : base;
  const long = kind === '3i' ? base + 'i' : kind === '4' ? base + 'i' : stem; // capi-, audi-
  const first = kind === '1' ? base + 'o' : kind === '3' ? base + 'o' : long + 'o'; // amo, moneo, rego, capio, audio
  // Present active: amo amas amat …
  const present = kind === '1' ? [base + 'o', ...['s', 't', 'mus', 'tis', 'nt'].map((ending) => stem + ending)]
    : kind === '2' ? [stem + 'o', ...['s', 't', 'mus', 'tis', 'nt'].map((ending) => stem + ending)]
    : kind === '4' ? [stem + 'o', stem + 's', stem + 't', stem + 'mus', stem + 'tis', stem + 'unt']
    : [kind === '3i' ? base + 'io' : base + 'o', base + 'is', base + 'it', base + 'imus', base + 'itis', kind === '3i' ? base + 'iunt' : base + 'unt'];
  const presentPassive = kind === '1' ? [base + 'or', stem + 'ris', stem + 'tur', stem + 'mur', stem + 'mini', stem + 'ntur']
    : kind === '2' ? [stem + 'or', stem + 'ris', stem + 'tur', stem + 'mur', stem + 'mini', stem + 'ntur']
    : kind === '4' ? [stem + 'or', stem + 'ris', stem + 'tur', stem + 'mur', stem + 'mini', stem + 'untur']
    : [kind === '3i' ? base + 'ior' : base + 'or', base + 'eris', base + 'itur', base + 'imur', base + 'imini', kind === '3i' ? base + 'iuntur' : base + 'untur'];
  const imperfectStem = kind === '1' || kind === '2' ? stem + 'ba' : long + 'eba';
  const futureBo = kind === '1' || kind === '2';
  const future = futureBo ? ['bo', 'bis', 'bit', 'bimus', 'bitis', 'bunt'].map((ending) => stem + ending) : ['am', 'es', 'et', 'emus', 'etis', 'ent'].map((ending) => long + ending);
  const futurePassive = futureBo ? ['bor', 'beris', 'bitur', 'bimur', 'bimini', 'buntur'].map((ending) => stem + ending) : ['ar', 'eris', 'etur', 'emur', 'emini', 'entur'].map((ending) => long + ending);
  const subjStem = kind === '1' ? base + 'e' : kind === '2' ? stem + 'a' : long + 'a'; // ame-, monea-, rega-, capia-, audia-
  const subjunctive = ACT.map((ending, index) => (index === 0 ? subjStem + 'm' : subjStem + ending));
  const subjunctivePassive = PASS.map((ending, index) => (index === 0 ? subjStem + 'r' : subjStem + ending));
  const imperfectSubjunctive = ACT.map((ending) => activeInf + ending);
  const imperfectSubjunctivePassive = PASS.map((ending) => activeInf + ending);
  const imperative = kind === '3' || kind === '3i' ? [base + 'e', base + 'ite'] : [stem, stem + 'te'];
  const imperativePassive = [activeInf, kind === '3' || kind === '3i' ? base + 'imini' : stem + 'mini']; // hortare, hortamini
  const participle = kind === '1' ? stem + 'ns' : kind === '2' ? stem + 'ns' : long + 'ens';
  return {
    first, present, presentPassive,
    imperfect: ACT.map((ending, index) => imperfectStem + (index === 0 ? 'm' : ending)),
    imperfectPassive: PASS.map((ending, index) => imperfectStem + (index === 0 ? 'r' : ending)),
    future, futurePassive, subjunctive, subjunctivePassive, imperfectSubjunctive, imperfectSubjunctivePassive,
    imperative, imperativePassive, participle,
  };
}

/** Perfect active tenses from the perfect stem (amav-). */
function perfectSystem(stem: string) {
  return {
    perfect: ['i', 'isti', 'it', 'imus', 'istis', 'erunt'].map((ending) => stem + ending),
    pluperfect: ['eram', 'eras', 'erat', 'eramus', 'eratis', 'erant'].map((ending) => stem + ending),
    futurePerfect: ['ero', 'eris', 'erit', 'erimus', 'eritis', 'erint'].map((ending) => stem + ending),
    perfectSubjunctive: ['erim', 'eris', 'erit', 'erimus', 'eritis', 'erint'].map((ending) => stem + ending),
    pluperfectSubjunctive: ['issem', 'isses', 'isset', 'issemus', 'issetis', 'issent'].map((ending) => stem + ending),
  };
}

/** Perfect passive (and deponent) tenses: amatus sum, amati sumus. */
function compound(ppp: string, helper: string[]) {
  const plural = ppp.slice(0, -2) + 'i';
  return helper.map((form, index) => `${index < 3 ? ppp : plural} ${form}`);
}

const ERAM = ['eram', 'eras', 'erat', 'eramus', 'eratis', 'erant'];
const ERO = ['ero', 'eris', 'erit', 'erimus', 'eritis', 'erunt'];
const SIM = ['sim', 'sis', 'sit', 'simus', 'sitis', 'sint'];
const ESSEM = ['essem', 'esses', 'esset', 'essemus', 'essetis', 'essent'];

/** Irregular verbs: present-system forms written out (sum, possum, eo, fero, volo, nolo, malo, fio). */
function irregular(entry: Entry) {
  const verb = entry.verb;
  const sumLike = (prefix: string, before: string = prefix): ReturnType<typeof presentSystem> => ({
    first: verb,
    present: SUM.map((form) => (/^e/.test(form) ? prefix + form : before + form)),
    presentPassive: [],
    imperfect: ERAM.map((form) => prefix + form), imperfectPassive: [],
    future: ERO.map((form) => prefix + form), futurePassive: [],
    subjunctive: SIM.map((form) => before + form), subjunctivePassive: [],
    imperfectSubjunctive: ESSEM.map((form) => prefix + form), imperfectSubjunctivePassive: [],
    imperative: prefix ? [prefix + 'es', prefix + 'este'] : ['es', 'este'], imperativePassive: [], participle: prefix === 'ab' ? 'absens' : prefix === 'ad' ? 'praesens' : '',
  });
  if (verb === 'sum') return sumLike('');
  if (verb === 'adsum') return sumLike('ad');
  if (verb === 'absum') return { ...sumLike('ab'), present: ['absum', 'abes', 'abest', 'absumus', 'abestis', 'absunt'], subjunctive: SIM.map((form) => 'ab' + form) };
  if (verb === 'possum') return {
    ...sumLike('pot', 'pos'),
    present: ['possum', 'potes', 'potest', 'possumus', 'potestis', 'possunt'],
    imperfectSubjunctive: ['possem', 'posses', 'posset', 'possemus', 'possetis', 'possent'], imperative: [], participle: 'potens',
  };
  if (verb.endsWith('eo') && entry.parts[1].endsWith('ire')) {
    const p = verb.slice(0, -2); // red, ex, ab, ad, trans, per, ''
    return {
      first: verb,
      present: ['eo', 'is', 'it', 'imus', 'itis', 'eunt'].map((form) => p + form),
      presentPassive: [],
      imperfect: ['ibam', 'ibas', 'ibat', 'ibamus', 'ibatis', 'ibant'].map((form) => p + form), imperfectPassive: [],
      future: ['ibo', 'ibis', 'ibit', 'ibimus', 'ibitis', 'ibunt'].map((form) => p + form), futurePassive: [],
      subjunctive: ['eam', 'eas', 'eat', 'eamus', 'eatis', 'eant'].map((form) => p + form), subjunctivePassive: [],
      imperfectSubjunctive: ['irem', 'ires', 'iret', 'iremus', 'iretis', 'irent'].map((form) => p + form), imperfectSubjunctivePassive: [],
      imperative: [p + 'i', p + 'ite'], imperativePassive: [], participle: p + 'iens',
    };
  }
  if (verb.endsWith('fero')) {
    const p = verb.slice(0, -4); // re, of, af, con, ''
    const f = (forms: string[]) => forms.map((form) => p + form);
    return {
      first: verb,
      present: f(['fero', 'fers', 'fert', 'ferimus', 'fertis', 'ferunt']),
      presentPassive: f(['feror', 'ferris', 'fertur', 'ferimur', 'ferimini', 'feruntur']),
      imperfect: f(['ferebam', 'ferebas', 'ferebat', 'ferebamus', 'ferebatis', 'ferebant']),
      imperfectPassive: f(['ferebar', 'ferebaris', 'ferebatur', 'ferebamur', 'ferebamini', 'ferebantur']),
      future: f(['feram', 'feres', 'feret', 'feremus', 'feretis', 'ferent']),
      futurePassive: f(['ferar', 'fereris', 'feretur', 'feremur', 'feremini', 'ferentur']),
      subjunctive: f(['feram', 'feras', 'ferat', 'feramus', 'feratis', 'ferant']),
      subjunctivePassive: f(['ferar', 'feraris', 'feratur', 'feramur', 'feramini', 'ferantur']),
      imperfectSubjunctive: f(['ferrem', 'ferres', 'ferret', 'ferremus', 'ferretis', 'ferrent']),
      imperfectSubjunctivePassive: f(['ferrer', 'ferreris', 'ferretur', 'ferremur', 'ferremini', 'ferrentur']),
      imperative: f(['fer', 'ferte']), imperativePassive: [], participle: p + 'ferens',
    };
  }
  const table: Record<string, string[][]> = {
    // present, imperfect, future, subjunctive, imperfect subjunctive, imperative
    volo: [['volo', 'vis', 'vult', 'volumus', 'vultis', 'volunt'], ['volebam', 'volebas', 'volebat', 'volebamus', 'volebatis', 'volebant'], ['volam', 'voles', 'volet', 'volemus', 'voletis', 'volent'], ['velim', 'velis', 'velit', 'velimus', 'velitis', 'velint'], ['vellem', 'velles', 'vellet', 'vellemus', 'velletis', 'vellent'], []],
    nolo: [['nolo', 'non vis', 'non vult', 'nolumus', 'non vultis', 'nolunt'], ['nolebam', 'nolebas', 'nolebat', 'nolebamus', 'nolebatis', 'nolebant'], ['nolam', 'noles', 'nolet', 'nolemus', 'noletis', 'nolent'], ['nolim', 'nolis', 'nolit', 'nolimus', 'nolitis', 'nolint'], ['nollem', 'nolles', 'nollet', 'nollemus', 'nolletis', 'nollent'], ['noli', 'nolite']],
    malo: [['malo', 'mavis', 'mavult', 'malumus', 'mavultis', 'malunt'], ['malebam', 'malebas', 'malebat', 'malebamus', 'malebatis', 'malebant'], ['malam', 'males', 'malet', 'malemus', 'maletis', 'malent'], ['malim', 'malis', 'malit', 'malimus', 'malitis', 'malint'], ['mallem', 'malles', 'mallet', 'mallemus', 'malletis', 'mallent'], []],
    fio: [['fio', 'fis', 'fit', 'fimus', 'fitis', 'fiunt'], ['fiebam', 'fiebas', 'fiebat', 'fiebamus', 'fiebatis', 'fiebant'], ['fiam', 'fies', 'fiet', 'fiemus', 'fietis', 'fient'], ['fiam', 'fias', 'fiat', 'fiamus', 'fiatis', 'fiant'], ['fierem', 'fieres', 'fieret', 'fieremus', 'fieretis', 'fierent'], []],
  };
  const [present, imperfect, future, subjunctive, imperfectSubjunctive, imperative] = table[verb];
  return {
    first: verb, present, presentPassive: [], imperfect, imperfectPassive: [], future, futurePassive: [],
    subjunctive, subjunctivePassive: [], imperfectSubjunctive, imperfectSubjunctivePassive: [], imperative, imperativePassive: [],
    participle: verb === 'volo' ? 'volens' : verb === 'nolo' ? 'nolens' : '',
  };
}

/** Verbs whose passive is not used personally (intransitive). */
const INTRANSITIVE = new Set(['ambulo', 'habito', 'erro', 'navigo', 'festino', 'sto', 'maneo', 'sedeo', 'iaceo', 'valeo', 'pareo', 'placeo', 'noceo', 'studeo', 'faveo', 'venio', 'pervenio', 'convenio', 'curro', 'cado', 'cedo', 'discedo', 'descendo', 'cresco', 'vivo', 'surgo', 'dormio', 'servio', 'quiesco', 'pugno', 'laboro', 'contendo', 'fugio', 'doleo', 'careo', 'ardeo', 'fleo', 'rideo', 'taceo', 'respondeo', 'intro']);

export function conjugate(verb: string): VerbTables {
  const entry = VERBS.find((item) => item.verb === verb) ?? VERBS[0];
  const [first, infinitive, third, fourth] = entry.parts;
  const tenses: VerbTense[] = [];
  const add = (name: string, hint: string, forms: string[]) => { if (forms.length) tenses.push({ name, hint, rows: rows(forms) }); };
  const present = entry.kind === 'irr' ? irregular(entry) : presentSystem(entry.kind, infinitive, entry.deponent);

  if (entry.deponent || entry.verb === 'fio') {
    // Deponents look passive but mean active: loquor = I speak.
    const ppp = entry.deponent ? third : 'factus';
    if (entry.deponent) {
      add('Praesens', 'present', present.presentPassive);
      add('Imperfectum', 'was doing', present.imperfectPassive);
      add('Futurum I', 'will', present.futurePassive);
    } else {
      add('Praesens', 'present', present.present);
      add('Imperfectum', 'was doing', present.imperfect);
      add('Futurum I', 'will', present.future);
    }
    add('Perfectum', 'did, has done', compound(ppp, SUM));
    add('Plusquamperfectum', 'had done', compound(ppp, ERAM));
    add('Futurum II', 'will have done', compound(ppp, ERO));
    add('Coniunctivus praesentis', 'subjunctive present', entry.deponent ? present.subjunctivePassive : present.subjunctive);
    add('Coniunctivus imperfecti', 'subjunctive imperfect', entry.deponent ? present.imperfectSubjunctivePassive : present.imperfectSubjunctive);
    add('Coniunctivus perfecti', 'subjunctive perfect', compound(ppp, SIM));
    add('Coniunctivus plusquamperfecti', 'subjunctive pluperfect', compound(ppp, ESSEM));
    if (entry.deponent) tenses.push({ name: 'Imperativus', hint: 'commands', rows: [['tu', `${present.imperativePassive[0]}!`], ['vos', `${present.imperativePassive[1]}!`]] });
    return {
      infinitive, meaning: entry.meaning,
      extra: [['Principal parts', entry.parts.join(', ')], ['Participium perfecti', `${ppp}, -a, -um`], ...(present.participle ? [['Participium praesentis', present.participle] as [string, string]] : [])],
      tenses,
    };
  }

  const perfectStem = third.slice(0, -1); // amav, ded, fu
  const perfect = perfectSystem(perfectStem);
  add('Praesens', 'present', present.present);
  add('Imperfectum', 'was doing, used to', present.imperfect);
  add('Futurum I', 'will', present.future);
  add('Perfectum', 'did, has done', perfect.perfect);
  add('Plusquamperfectum', 'had done', perfect.pluperfect);
  add('Futurum II', 'will have done', perfect.futurePerfect);
  add('Coniunctivus praesentis', 'subjunctive present', present.subjunctive);
  add('Coniunctivus imperfecti', 'subjunctive imperfect', present.imperfectSubjunctive);
  add('Coniunctivus perfecti', 'subjunctive perfect', perfect.perfectSubjunctive);
  add('Coniunctivus plusquamperfecti', 'subjunctive pluperfect', perfect.pluperfectSubjunctive);
  const shortImperative: Record<string, string> = { dico: 'dic', duco: 'duc', facio: 'fac' };
  if (present.imperative.length) {
    const [singular, plural] = present.imperative;
    tenses.push({ name: 'Imperativus', hint: 'commands', rows: [['tu', `${shortImperative[entry.verb] ?? singular}!`], ['vos', `${plural}!`]] });
  }
  const ppp = fourth && fourth !== '-' ? fourth.slice(0, -2) + 'us' : '';
  if (ppp && present.presentPassive.length && !INTRANSITIVE.has(entry.verb)) {
    add('Praesens passivi', 'is being done', present.presentPassive);
    add('Imperfectum passivi', 'was being done', present.imperfectPassive);
    add('Futurum I passivi', 'will be done', present.futurePassive);
    add('Perfectum passivi', 'was done, has been done', compound(ppp, SUM));
  }
  const extra: [string, string][] = [['Principal parts', entry.parts.join(', ')]];
  extra.push(['Infinitivus perfecti', perfectStem + 'isse']);
  if (present.participle) extra.push(['Participium praesentis', present.participle]);
  if (ppp) extra.push(['Participium perfecti passivi', `${ppp}, -a, -um`]);
  void first;
  return { infinitive, meaning: entry.meaning, extra, tenses };
}

export const latinVerbs: VerbBook = {
  verbs: VERBS.map((entry) => [entry.verb, entry.meaning]),
  conjugate,
  ambiguous: ['est', 'es', 'sum', 'amor', 'ave', 'vale', 'cave', 'ara', 'dic', 'is', 'it', 'eo', 'ire', 'eas', 'ii', 'ea', 'id', 'ei', 'eae', 'nos', 'vos', 'tu', 'ego', 'non', 'fer', 'malo', 'mala', 'mare', 'legi', 'regis', 'vis', 'sit', 'tuli'],
};
