import type { VerbBook, VerbTables, VerbTense } from './types';

// Irish (An Caighdeán): the 200 most used verbs. A verb is named by its
// imperative stem, as in the course (ól, cuir). Each line: stem | verbal noun |
// meaning | options: 2 (second conjugation: ceannaigh, éirigh), 2:<root> for
// syncopated verbs (oscail → oscl-), b:<base> when endings attach to another
// base (siúil → siúl-). The eleven irregular verbs and a few -igh verbs are
// written out in IRREGULAR.

const DATA = `
bí|bheith|to be
déan|déanamh|to do, to make
téigh|dul|to go
tar|teacht|to come
abair|rá|to say
faigh|fáil|to get
feic|feiceáil|to see
tabhair|tabhairt|to give
ith|ithe|to eat
clois|cloisteáil|to hear
beir|breith|to catch, to bear
ól|ól|to drink
cuir|cur|to put
bris|briseadh|to break
dún|dúnadh|to close
fan|fanacht|to wait, to stay
rith|rith|to run
léigh|léamh|to read
scríobh|scríobh|to write
ceannaigh|ceannach|to buy|2
díol|díol|to sell
íoc|íoc|to pay
oscail|oscailt|to open|2:oscl
tosaigh|tosú|to begin|2
críochnaigh|críochnú|to finish|2
éist|éisteacht|to listen
féach|féachaint|to look
suigh|suí|to sit
seas|seasamh|to stand
siúil|siúl|to walk|b:siúl
codail|codladh|to sleep|2:codl
dúisigh|dúiseacht|to wake up|2
éirigh|éirí|to get up, to rise|2
imigh|imeacht|to leave|2
fill|filleadh|to return
foghlaim|foghlaim|to learn|2:foghlaim
múin|múineadh|to teach
labhair|labhairt|to speak|2:labhr
inis|insint|to tell|2:ins
freagair|freagairt|to answer|2:freagr
fiafraigh|fiafraí|to ask|2
iarr|iarraidh|to ask for
smaoinigh|smaoineamh|to think|2
creid|creidiúint|to believe
cabhraigh|cabhrú|to help|2
úsáid|úsáid|to use
bain|baint|to take, to remove
tóg|tógáil|to take, to build
cas|casadh|to turn, to meet
cuardaigh|cuardach|to search|2
aimsigh|aimsiú|to find|2
caill|cailleadh|to lose
tuig|tuiscint|to understand
cónaigh|cónaí|to live (somewhere)|2
oibrigh|oibriú|to work|2
ullmhaigh|ullmhú|to prepare|2
glan|glanadh|to clean
nigh|ní|to wash
can|canadh|to sing
damhsaigh|damhsa|to dance|2
gáir|gáire|to laugh
caoin|caoineadh|to cry
mol|moladh|to praise, to recommend
glaoigh|glaoch|to call
seol|seoladh|to send
fág|fágáil|to leave (something)
lean|leanúint|to follow
coinnigh|coinneáil|to keep|2
taispeáin|taispeáint|to show|b:taispeán
mothaigh|mothú|to feel|2
cuimhnigh|cuimhneamh|to remember|2
athraigh|athrú|to change|2
roghnaigh|roghnú|to choose|2
socraigh|socrú|to decide, to arrange|2
mínigh|míniú|to explain|2
aistrigh|aistriú|to translate, to move|2
pléigh|plé|to discuss
tiomáin|tiomáint|to drive
eitil|eitilt|to fly|2:eitl
snámh|snámh|to swim
taistil|taisteal|to travel|2:taisteal
léim|léim|to jump
tit|titim|to fall
fás|fás|to grow
faigh bás|fáil bháis|to die
buail|bualadh|to hit, to meet
caith|caitheamh|to spend, to wear, to throw
iompair|iompar|to carry|2:iompr
tarraing|tarraingt|to pull, to draw
brúigh|brú|to push
crith|crith|to shake
gearr|gearradh|to cut
dóigh|dó|to burn
las|lasadh|to light, to switch on
múch|múchadh|to switch off
cóirigh|cóiriú|to fix, to arrange|2
deisigh|deisiú|to repair|2
péinteáil|péinteáil|to paint
tóg suas|tógáil suas|to pick up
sábháil|sábháil|to save|b:sábhál
coigil|coigilt|to save (money)|2:coigl
tuill|tuilleamh|to earn
buaigh|bua|to win
imir|imirt|to play (a game)|2:imr
seinn|seinm|to play (music)
cuidigh|cuidiú|to help|2
geall|gealladh|to promise
pós|pósadh|to marry
póg|pógadh|to kiss
ceiliúir|ceiliúradh|to celebrate|b:ceiliúr
guigh|guí|to pray
beannaigh|beannú|to bless, to greet|2
gabh|gabháil|to go, to take
glac|glacadh|to accept, to take
diúltaigh|diúltú|to refuse|2
aontaigh|aontú|to agree|2
áitigh|áitiú|to argue|2
eagraigh|eagrú|to organise|2
cuir in áirithe|cur in áirithe|to book
tomhais|tomhas|to measure, to guess
meáigh|meá|to weigh
comhair|comhaireamh|to count|2:comhr
cosain|cosaint|to cost, to defend|2:cosn
ciallaigh|ciallú|to mean|2
tarlaigh|tarlú|to happen|2
teastaigh|teastáil|to be needed|2
tosaigh ag|tosú ag|to start doing|2
stop|stopadh|to stop
cuir fáilte|cur fáilte|to welcome
cuir isteach|cur isteach|to apply, to interrupt
gearán|gearán|to complain
fiosraigh|fiosrú|to enquire|2
scrúdaigh|scrúdú|to examine|2
tástáil|tástáil|to test, to taste|b:tástál
blais|blaiseadh|to taste
bolaigh|bolú|to smell|2
tabhair faoi deara|tabhairt faoi deara|to notice
aimsigh amach|aimsiú amach|to find out|2
fionn|fionnadh|to discover
fan le|fanacht le|to wait for
breathnaigh|breathnú|to watch, to look|2
cuir glao|cur glao|to phone
cuir ríomhphost|cur ríomhphost|to email
priontáil|priontáil|to print|b:priontál
íoslódáil|íoslódáil|to download|b:íoslódál
clóscríobh|clóscríobh|to type
roinn|roinnt|to share, to divide
bailigh|bailiú|to collect|2
cuir síos|cur síos|to describe
cruthaigh|cruthú|to create, to prove|2
forbair|forbairt|to develop|2:forbr
bainistigh|bainistiú|to manage|2
stiúir|stiúradh|to steer, to direct|b:stiúr
treoraigh|treorú|to guide|2
fostaigh|fostú|to employ|2
oil|oiliúint|to train
cleacht|cleachtadh|to practise
traenáil|traenáil|to train (sport)|b:traenál
lig|ligean|to let
ceadaigh|ceadú|to allow|2
toirmisc|toirmeasc|to forbid
ordaigh|ordú|to order|2
seachain|seachaint|to avoid|2:seachn
sroich|sroicheadh|to reach, to arrive
fill abhaile|filleadh abhaile|to go home
bog|bogadh|to move
dreap|dreapadh|to climb
trasnaigh|trasnú|to cross|2
páirceáil|páirceáil|to park|b:páirceál
pacáil|pacáil|to pack|b:pacál
iarnáil|iarnáil|to iron|b:iarnál
cócaráil|cócaráil|to cook|b:cócarál
bácáil|bácáil|to bake|b:bácál
ullmhaigh bia|ullmhú bia|to prepare food|2
caith tobac|caitheamh tobac|to smoke
nocht|nochtadh|to reveal
ceil|ceilt|to hide
folaigh|folú|to hide|2
sábháil airgead|sábháil airgid|to save money
cosain ar|cosaint ar|to protect from|2:cosn
tabhair aire|tabhairt aire|to take care
bí buartha|bheith buartha|to worry
cuir eagla|cur eagla|to frighten
scanraigh|scanrú|to frighten|2
ionsaigh|ionsaí|to attack|2
troid|troid|to fight
maraigh|marú|to kill|2
sábháil beatha|sábháil beatha|to save a life
cúitigh|cúiteamh|to repay|2
admhaigh|admháil|to admit|2
séan|séanadh|to deny
geall le|gealladh le|to bet
dearbhaigh|dearbhú|to confirm|2
deimhnigh|deimhniú|to confirm|2
cinntigh|cinntiú|to make sure|2
fiosraigh arís|fiosrú arís|to check again|2
tóg grianghraf|tógáil grianghraif|to take a photo
taifead|taifeadadh|to record
craol|craoladh|to broadcast
foilsigh|foilsiú|to publish|2
léirigh|léiriú|to show, to stage|2
mínigh arís|míniú arís|to explain again|2
réitigh|réiteach|to solve, to get on|2
tacaigh|tacú|to support|2
measc|meascadh|to mix
doirt|doirteadh|to pour, to spill
líon|líonadh|to fill
folmhaigh|folmhú|to empty|2
crochaigh|crochadh|to hang|2
cniog|cniogadh|to knock
cnag|cnagadh|to knock
fáiltigh|fáiltiú|to welcome|2
aithin|aithint|to recognise|2:aithn
pléasc|pléascadh|to explode
leáigh|leá|to melt
reoigh|reo|to freeze
téigh i bhfeidhm|dul i bhfeidhm|to impress
bácáil arán|bácáil aráin|to bake bread
dírigh|díriú|to direct, to aim|2
fógair|fógairt|to announce|2:fógr
tairg|tairiscint|to offer
mill|milleadh|to spoil, to ruin
sín|síneadh|to stretch, to hand
tochail|tochailt|to dig|2:tochl
scuab|scuabadh|to sweep
crom|cromadh|to bend
tuirsigh|tuirsiú|to tire|2
leigheas|leigheas|to heal
lorg|lorg|to look for
réitigh bia|réiteach bia|to prepare food|2
dealraigh|dealramh|to seem, to shine|2
`;

type Entry = { verb: string; noun: string; meaning: string; second: boolean; root: string };

const parse = (line: string): Entry => {
  const [verb, noun, meaning, flags = ''] = line.split('|');
  const options = flags.split(' ').filter(Boolean);
  const value = (key: string) => options.find((item) => item.startsWith(`${key}:`))?.slice(key.length + 1);
  const second = options.some((item) => item === '2' || item.startsWith('2:'));
  const root = value('2') ?? value('b') ?? (second ? verb.replace(/a?igh$/, '') : verb);
  return { verb, noun, meaning, second, root };
};

const seen = new Set<string>();
const VERBS = DATA.trim().split('\n').map(parse).filter((entry) => {
  if (entry.verb.includes(' ') || seen.has(entry.verb)) return false;
  seen.add(entry.verb);
  return true;
}).slice(0, 200);

const PERSONS = ['mé', 'tú', 'sé / sí', 'muid', 'sibh', 'siad'];

/** Lenition (séimhiú): cuir → chuir, ól → d'ól, fan → d'fhan. */
export function lenite(word: string, past = true): string {
  if (/^[aeiouáéíóú]/i.test(word)) return past ? `d'${word}` : word;
  if (/^f/.test(word)) return past ? `d'fh${word.slice(1)}` : `fh${word.slice(1)}`;
  if (/^s[aeiouáéíóúlnr]/.test(word)) return `sh${word.slice(1)}`;
  if (/^[bcdgmpt](?!h)/.test(word)) return `${word[0]}h${word.slice(1)}`;
  return word;
}

const slender = (stem: string) => /[eiéí][^aeiouáéíóú]*$/.test(stem);

/**
 * Compact tables: present [1sg, analytic form, 1pl], past [analytic, 1pl],
 * future [analytic, 1pl], conditional and habitual past [1sg, 2sg, 3sg, 1pl, 3pl].
 */
type Spec = { present: string[]; past: string[]; future: string[]; conditional: string[]; habitual: string[]; imperative: [string, string] };

const spread3 = ([one, form, we]: string[]) => [one, `${form} tú`, `${form} sé / sí`, we, `${form} sibh`, `${form} siad`];
const spread2 = ([form, we]: string[]) => [`${form} mé`, `${form} tú`, `${form} sé / sí`, we, `${form} sibh`, `${form} siad`];
const spread5 = ([one, you, it, we, they]: string[]) => [one, you, `${it} sé / sí`, we, `${it} sibh`, they];

const split = (text: string) => text.split(',');
const IRREGULAR: Record<string, Spec> = {
  bí: { present: ['tá mé', 'tá', 'táimid'], past: ['bhí', 'bhíomar'], future: ['beidh', 'beimid'], conditional: split('bheinn,bheifeá,bheadh,bheimis,bheidís'), habitual: split('bhínn,bhíteá,bhíodh,bhímis,bhídís'), imperative: ['bí', 'bígí'] },
  abair: { present: ['deirim', 'deir', 'deirimid'], past: ['dúirt', 'dúramar'], future: ['déarfaidh', 'déarfaimid'], conditional: split('déarfainn,déarfá,déarfadh,déarfaimis,déarfaidís'), habitual: split('deirinn,deirteá,deireadh,deirimis,deiridís'), imperative: ['abair', 'abraigí'] },
  beir: { present: ['beirim', 'beireann', 'beirimid'], past: ['rug', 'rugamar'], future: ['béarfaidh', 'béarfaimid'], conditional: split('bhéarfainn,bhéarfá,bhéarfadh,bhéarfaimis,bhéarfaidís'), habitual: split('bheirinn,bheirteá,bheireadh,bheirimis,bheiridís'), imperative: ['beir', 'beirigí'] },
  clois: { present: ['cloisim', 'cloiseann', 'cloisimid'], past: ['chuala', 'chualamar'], future: ['cloisfidh', 'cloisfimid'], conditional: split('chloisfinn,chloisfeá,chloisfeadh,chloisfimis,chloisfidís'), habitual: split('chloisinn,chloisteá,chloiseadh,chloisimis,chloisidís'), imperative: ['clois', 'cloisigí'] },
  déan: { present: ['déanaim', 'déanann', 'déanaimid'], past: ['rinne', 'rinneamar'], future: ['déanfaidh', 'déanfaimid'], conditional: split('dhéanfainn,dhéanfá,dhéanfadh,dhéanfaimis,dhéanfaidís'), habitual: split('dhéanainn,dhéantá,dhéanadh,dhéanaimis,dhéanaidís'), imperative: ['déan', 'déanaigí'] },
  faigh: { present: ['faighim', 'faigheann', 'faighimid'], past: ['fuair', 'fuaireamar'], future: ['gheobhaidh', 'gheobhaimid'], conditional: split('gheobhainn,gheofá,gheobhadh,gheobhaimis,gheobhaidís'), habitual: split("d'fhaighinn,d'fhaighteá,d'fhaigheadh,d'fhaighimis,d'fhaighidís"), imperative: ['faigh', 'faighigí'] },
  feic: { present: ['feicim', 'feiceann', 'feicimid'], past: ['chonaic', 'chonaiceamar'], future: ['feicfidh', 'feicfimid'], conditional: split("d'fheicfinn,d'fheicfeá,d'fheicfeadh,d'fheicfimis,d'fheicfidís"), habitual: split("d'fheicinn,d'fheicteá,d'fheiceadh,d'fheicimis,d'fheicidís"), imperative: ['feic', 'feicigí'] },
  ith: { present: ['ithim', 'itheann', 'ithimid'], past: ["d'ith", "d'itheamar"], future: ['íosfaidh', 'íosfaimid'], conditional: split("d'íosfainn,d'íosfá,d'íosfadh,d'íosfaimis,d'íosfaidís"), habitual: split("d'ithinn,d'iteá,d'itheadh,d'ithimis,d'ithidís"), imperative: ['ith', 'ithigí'] },
  tabhair: { present: ['tugaim', 'tugann', 'tugaimid'], past: ['thug', 'thugamar'], future: ['tabharfaidh', 'tabharfaimid'], conditional: split('thabharfainn,thabharfá,thabharfadh,thabharfaimis,thabharfaidís'), habitual: split('thugainn,thugtá,thugadh,thugaimis,thugaidís'), imperative: ['tabhair', 'tugaigí'] },
  tar: { present: ['tagaim', 'tagann', 'tagaimid'], past: ['tháinig', 'thángamar'], future: ['tiocfaidh', 'tiocfaimid'], conditional: split('thiocfainn,thiocfá,thiocfadh,thiocfaimis,thiocfaidís'), habitual: split('thagainn,thagtá,thagadh,thagaimis,thagaidís'), imperative: ['tar', 'tagaigí'] },
  téigh: { present: ['téim', 'téann', 'téimid'], past: ['chuaigh', 'chuamar'], future: ['rachaidh', 'rachaimid'], conditional: split('rachainn,rachfá,rachadh,rachaimis,rachaidís'), habitual: split('théinn,théiteá,théadh,théimis,théidís'), imperative: ['téigh', 'téigí'] },
  léigh: { present: ['léim', 'léann', 'léimid'], past: ['léigh', 'léamar'], future: ['léifidh', 'léifimid'], conditional: split('léifinn,léifeá,léifeadh,léifimis,léifidís'), habitual: split('léinn,léiteá,léadh,léimis,léidís'), imperative: ['léigh', 'léigí'] },
  suigh: { present: ['suím', 'suíonn', 'suímid'], past: ['shuigh', 'shuíomar'], future: ['suífidh', 'suífimid'], conditional: split('shuífinn,shuífeá,shuífeadh,shuífimis,shuífidís'), habitual: split('shuínn,shuíteá,shuíodh,shuímis,shuídís'), imperative: ['suigh', 'suígí'] },
  nigh: { present: ['ním', 'níonn', 'nímid'], past: ['nigh', 'níomar'], future: ['nífidh', 'nífimid'], conditional: split('nífinn,nífeá,nífeadh,nífimis,nífidís'), habitual: split('nínn,níteá,níodh,nímis,nídís'), imperative: ['nigh', 'nígí'] },
  glaoigh: { present: ['glaoim', 'glaonn', 'glaoimid'], past: ['ghlaoigh', 'ghlaomar'], future: ['glaofaidh', 'glaofaimid'], conditional: split('ghlaofainn,ghlaofá,ghlaofadh,ghlaofaimis,ghlaofaidís'), habitual: split('ghlaoinn,ghlaoiteá,ghlaodh,ghlaoimis,ghlaoidís'), imperative: ['glaoigh', 'glaoigí'] },
  pléigh: { present: ['pléim', 'pléann', 'pléimid'], past: ['phléigh', 'phléamar'], future: ['pléifidh', 'pléifimid'], conditional: split('phléifinn,phléifeá,phléifeadh,phléifimis,phléifidís'), habitual: split('phléinn,phléiteá,phléadh,phléimis,phléidís'), imperative: ['pléigh', 'pléigí'] },
  guigh: { present: ['guím', 'guíonn', 'guímid'], past: ['ghuigh', 'ghuíomar'], future: ['guífidh', 'guífimid'], conditional: split('ghuífinn,ghuífeá,ghuífeadh,ghuífimis,ghuífidís'), habitual: split('ghuínn,ghuíteá,ghuíodh,ghuímis,ghuídís'), imperative: ['guigh', 'guígí'] },
  buaigh: { present: ['buaim', 'buann', 'buaimid'], past: ['bhuaigh', 'bhuamar'], future: ['buafaidh', 'buafaimid'], conditional: split('bhuafainn,bhuafá,bhuafadh,bhuafaimis,bhuafaidís'), habitual: split('bhuainn,bhuaiteá,bhuadh,bhuaimis,bhuaidís'), imperative: ['buaigh', 'buaigí'] },
  brúigh: { present: ['brúim', 'brúnn', 'brúimid'], past: ['bhrúigh', 'bhrúamar'], future: ['brúfaidh', 'brúfaimid'], conditional: split('bhrúfainn,bhrúfá,bhrúfadh,bhrúfaimis,bhrúfaidís'), habitual: split('bhrúinn,bhrúiteá,bhrúdh,bhrúimis,bhrúidís'), imperative: ['brúigh', 'brúigí'] },
  dóigh: { present: ['dóim', 'dónn', 'dóimid'], past: ['dhóigh', 'dhómar'], future: ['dófaidh', 'dófaimid'], conditional: split('dhófainn,dhófá,dhófadh,dhófaimis,dhófaidís'), habitual: split('dhóinn,dhóiteá,dhódh,dhóimis,dhóidís'), imperative: ['dóigh', 'dóigí'] },
  meáigh: { present: ['meáim', 'meánn', 'meáimid'], past: ['mheáigh', 'mheámar'], future: ['meáfaidh', 'meáfaimid'], conditional: split('mheáfainn,mheáfá,mheáfadh,mheáfaimis,mheáfaidís'), habitual: split('mheáinn,mheáiteá,mheádh,mheáimis,mheáidís'), imperative: ['meáigh', 'meáigí'] },
  leáigh: { present: ['leáim', 'leánn', 'leáimid'], past: ['leáigh', 'leámar'], future: ['leáfaidh', 'leáfaimid'], conditional: split('leáfainn,leáfá,leáfadh,leáfaimis,leáfaidís'), habitual: split('leáinn,leáiteá,leádh,leáimis,leáidís'), imperative: ['leáigh', 'leáigí'] },
  reoigh: { present: ['reoim', 'reonn', 'reoimid'], past: ['reoigh', 'reomar'], future: ['reofaidh', 'reofaimid'], conditional: split('reofainn,reofá,reofadh,reofaimis,reofaidís'), habitual: split('reoinn,reoiteá,reodh,reoimis,reoidís'), imperative: ['reoigh', 'reoigí'] },
};

/** First conjugation (ól, cuir) and second (ceannaigh, oscail). */
function regular(entry: Entry): Spec {
  const root = entry.root;
  const thin = slender(root);
  const past = lenite(entry.verb);
  const pastRoot = lenite(root);
  if (entry.second) {
    const [a, o] = thin ? ['í', 'eo'] : ['aí', 'ó'];
    return {
      present: [`${root}${a}m`, `${root}${a}onn`, `${root}${a}mid`],
      past: [past, `${pastRoot}${a}omar`],
      future: [`${root}${o}idh`, `${root}${o}imid`],
      conditional: [`${pastRoot}${o}inn`, `${pastRoot}${o}fá`, `${pastRoot}${o}dh`, `${pastRoot}${o}imis`, `${pastRoot}${o}idís`],
      habitual: [`${pastRoot}${a}nn`, `${pastRoot}${a}teá`, `${pastRoot}${a}odh`, `${pastRoot}${a}mis`, `${pastRoot}${a}dís`],
      imperative: [entry.verb, `${root}${a}gí`],
    };
  }
  const v = thin ? '' : 'a';
  const e = thin ? 'e' : '';
  const f = thin ? 'f' : 'fa';
  return {
    present: [`${root}${v}im`, `${root}${e}ann`, `${root}${thin ? 'imid' : 'aimid'}`],
    past: [past, `${pastRoot}${thin ? 'eamar' : 'amar'}`],
    future: [`${root}${f}idh`, `${root}${thin ? 'fimid' : 'faimid'}`],
    conditional: [`${pastRoot}${thin ? 'finn' : 'fainn'}`, `${pastRoot}${thin ? 'feá' : 'fá'}`, `${pastRoot}${thin ? 'feadh' : 'fadh'}`, `${pastRoot}${thin ? 'fimis' : 'faimis'}`, `${pastRoot}${thin ? 'fidís' : 'faidís'}`],
    habitual: [`${pastRoot}${thin ? 'inn' : 'ainn'}`, `${pastRoot}${thin ? 'teá' : 'tá'}`, `${pastRoot}${thin ? 'eadh' : 'adh'}`, `${pastRoot}${thin ? 'imis' : 'aimis'}`, `${pastRoot}${thin ? 'idís' : 'aidís'}`],
    imperative: [entry.verb, `${root}${thin ? 'igí' : 'aigí'}`],
  };
}

const PRESENT_BE = ['tá mé', 'tá tú', 'tá sé / sí', 'táimid', 'tá sibh', 'tá siad'];
const PAST_BE = ['bhí mé', 'bhí tú', 'bhí sé / sí', 'bhíomar', 'bhí sibh', 'bhí siad'];

export function conjugate(verb: string): VerbTables {
  const entry = VERBS.find((item) => item.verb === verb) ?? VERBS[0];
  const spec = IRREGULAR[entry.verb] ?? regular(entry);
  const be = entry.verb === 'bí';
  const tenses: VerbTense[] = [
    { name: 'Aimsir láithreach', hint: 'present', rows: (be ? PRESENT_BE : spread3(spec.present)).map((form, index) => [PERSONS[index], form]) },
    { name: 'Aimsir chaite', hint: 'past', rows: spread2(spec.past).map((form, index) => [PERSONS[index], form]) },
    { name: 'Aimsir fháistineach', hint: 'will', rows: spread2(spec.future).map((form, index) => [PERSONS[index], form]) },
    { name: 'Modh coinníollach', hint: 'would', rows: spread5(spec.conditional).map((form, index) => [PERSONS[index], form]) },
    { name: 'Aimsir ghnáthchaite', hint: 'used to', rows: spread5(spec.habitual).map((form, index) => [PERSONS[index], form]) },
  ];
  if (!be) {
    tenses.push(
      { name: 'Ag + ainm briathartha', hint: 'is doing right now', rows: PRESENT_BE.map((form, index) => [PERSONS[index], `${form} ag ${entry.noun}`]) },
      { name: 'Bhí … ag', hint: 'was doing', rows: PAST_BE.map((form, index) => [PERSONS[index], `${form} ag ${entry.noun}`]) },
    );
  }
  const impersonal = ['tarlaigh', 'teastaigh', 'ciallaigh'].includes(entry.verb);
  if (!impersonal) {
    const [one, many] = spec.imperative;
    const not = (form: string) => `ná ${/^[aeiouáéíóú]/.test(form) ? `h${form}` : form}!`;
    tenses.push({ name: 'Modh ordaitheach', hint: 'commands', rows: [['tú', `${one}!`], ['sibh', `${many}!`], ['ná', not(one)]] });
  }
  return {
    infinitive: entry.verb,
    meaning: entry.meaning,
    extra: [['Verbal noun', entry.noun], ['Conjugation', IRREGULAR[entry.verb] ? 'irregular' : entry.second ? '2nd (-aigh / -igh)' : '1st']],
    tenses,
  };
}

export const irishVerbs: VerbBook = {
  verbs: VERBS.map((entry) => [entry.verb, entry.meaning]),
  conjugate,
  ambiguous: ['mé', 'tú', 'sé', 'sí', 'muid', 'sibh', 'siad', 'ag', 'ná', 'tá', 'bhí', 'beidh', 'an', 'ar', 'níl', 'ní', 'níor', 'léim', 'fás', 'ól', 'ithe', 'snámh', 'scríobh', 'rith', 'díol', 'íoc', 'troid', 'gearán', 'úsáid', 'foghlaim', 'crith', 'lig', 'bog', 'dó', 'dóigh'],
};
