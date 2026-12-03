import type { VerbBook, VerbTables, VerbTense } from './types';

// Swiss German (Zurich German): the 200 most used verbs. Swiss German has no
// simple past and hardly any future: people use the present for the future
// and the perfect (with ha or sii) for the past. Spellings follow the course
// (ich bi, ich ha, gaa, choo). Each line: infinitive (separable verbs as
// particle+verb) | participle | auxiliary (h = ha, s = sii) | meaning |
// present (ich, du, er, mir) if irregular | imperative (du, ihr) if irregular |
// Konjunktiv II stem if the verb has its own (wär, hett, chäm).

const DATA = `
sii|gsi|s|to be|bi,bisch,isch,sind|bis,sind|wär
ha|gha|h|to have|ha,häsch,hät,händ|hab,händ|hett
wärde|worde|s|to become|wirde,wirsch,wird,wärded||würd
chöne|chöne|h|can|cha,chasch,cha,chönd||chönnt
müese|müese|h|must|mues,muesch,mues,müend||müesst
wele|wele|h|to want|wott,wotsch,wott,wänd||wett
dörfe|dörfe|h|may, to be allowed|dörf,dörfsch,dörf,dörfed||dörft
söle|söle|h|should, to be supposed to|söll,söllsch,söll,söled||sött
möge|möge|h|to like|mag,magsch,mag,möged||möcht
gaa|gange|s|to go|gaa,gaasch,gaat,gönd|gang,gönd|gieng
choo|cho|s|to come|chume,chunnsch,chunnt,chömed|chumm,chömed|chäm
mache|gmacht|h|to make, to do
säge|gseit|h|to say|säge,seisch,seit,säged|säg,säged
gää|gää|h|to give|gibe,gisch,git,gänd|gib,gänd|gäb
näh|gnoo|h|to take|nime,nimmsch,nimmt,nämed|nimm,nämed|nähm
gseh|gseh|h|to see|gsehne,gsehsch,gseht,gsehnd||gsäch
wüsse|gwüsst|h|to know (facts)|weiss,weisch,weiss,wüssed||wüsst
luege|gluegt|h|to look, to watch
lose|gloset|h|to listen
ghöre|ghört|h|to hear
schaffe|gschaffet|h|to work
ässe|gässe|h|to eat|isse,issisch,isst,ässed|iss,ässed
trinke|trunke|h|to drink
schlafe|gschlafe|h|to sleep|schlafe,schlafsch,schlaft,schlafed
wohne|gwohnt|h|to live (somewhere)
läbe|gläbt|h|to live
rede|gredt|h|to talk, to speak
spile|gspilt|h|to play
lerne|glernt|h|to learn
läse|gläse|h|to read|lise,lisisch,list,läsed|lis,läsed
schriibe|gschribe|h|to write
chaufe|gchauft|h|to buy
zahle|zahlt|h|to pay
choschte|gchoschtet|h|to cost
fahre|gfahre|s|to drive, to go (by vehicle)|fahre,fahrsch,fahrt,fahred
laufe|gloffe|s|to walk
renne|grennt|s|to run
schwümme|gschwumme|s|to swim
flüüge|gfloge|s|to fly
reise|greist|s|to travel
warte|gwartet|h|to wait
sueche|gsuecht|h|to look for
finde|gfunde|h|to find, to think
verliere|verlore|h|to lose
vergässe|vergässe|h|to forget|vergisse,vergissisch,vergisst,vergässed|vergiss,vergässed
verstaa|verstande|h|to understand|verstaa,verstaasch,verstaat,verstönd|verstand,verstönd
dänke|tänkt|h|to think
meine|gmeint|h|to mean, to think
glaube|glaubt|h|to believe
gfalle|gfalle|h|to please (es gfallt mer = I like it)|gfalle,gfallsch,gfallt,gfalled
kenne|kännt|h|to know (people)
hälfe|ghulfe|h|to help|hilfe,hilfsch,hilft,hälfed|hilf,hälfed
bruuche|bruucht|h|to need, to use
probiere|probiert|h|to try
aa+fange|aagfange|h|to begin
uf+höre|ufghört|h|to stop
uf+staa|ufgstande|s|to get up
aa+lüüte|aaglüütet|h|to call (phone)
uf+mache|ufgmacht|h|to open
zue+mache|zuegmacht|h|to close
ii+lade|iiglade|h|to invite
poschte|gposchtet|h|to do the shopping
koche|kocht|h|to cook
putze|putzt|h|to clean
wäsche|gwäsche|h|to wash
singe|gsunge|h|to sing
tanze|tanzt|h|to dance
lache|glachet|h|to laugh
brüele|brüelet|h|to cry, to shout
liebe|gliebt|h|to love
hasse|ghasst|h|to hate
hoffe|ghofft|h|to hope
wünsche|gwünscht|h|to wish
danke|dankt|h|to thank
verzelle|verzellt|h|to tell
erkläre|erklärt|h|to explain
entscheide|entschiede|h|to decide
wähle|gwählt|h|to choose, to vote
ändere|gänderet|h|to change
zügle|zügelt|h|to move house
miete|gmietet|h|to rent
trage|treit|h|to carry, to wear|trage,treisch,treit,traged
zieh|zoge|h|to pull|zieh,ziehsch,zieht,ziehnd
werfe|gworfe|h|to throw|wirfe,wirfsch,wirft,werfed|wirf,werfed
gwünne|gwunne|h|to win
stärbe|gstorbe|s|to die|stirbe,stirbsch,stirbt,stärbed
wachse|gwachse|s|to grow
gheie|gheit|s|to fall|gheie,gheisch,gheit,gheied
rägne|grägnet|h|to rain
schneie|gschneit|h|to snow
schiine|gschine|h|to shine
schlaa|gschlage|h|to hit|schlaa,schlaasch,schlaat,schlönd|schlaa,schlönd
springe|gsprunge|s|to jump, to run
chlättere|gchlätteret|s|to climb
wandere|gwanderet|s|to hike
spaziere|spaziert|s|to go for a walk
bliibe|blibe|s|to stay
sitze|gsässe|s|to sit
staa|gstande|s|to stand|staa,staasch,staat,stönd|stand,stönd|stüend
ligge|gläge|s|to lie|lige,ligsch,ligt,liged
setze|gsetzt|h|to put, to set
stelle|gstellt|h|to put (upright)
lege|gleit|h|to lay, to put|lege,leisch,leit,leged
hänke|ghänkt|h|to hang
fülle|gfüllt|h|to fill
teile|teilt|h|to share
zelle|zellt|h|to count
zeichne|zeichnet|h|to draw
male|gmalt|h|to paint
baue|baut|h|to build
flicke|gflickt|h|to repair, to mend
lüüge|gloge|h|to lie (not tell the truth)
stähle|gstole|h|to steal|stihle,stihlsch,stihlt,stähled
verstecke|versteckt|h|to hide
rette|grettet|h|to save, to rescue
ruebe|gruebet|h|to rest
träume|träumt|h|to dream
aa+lege|aagleit|h|to put on (clothes)
dusche|duscht|h|to shower
bache|bache|h|to bake
schmöcke|gschmöckt|h|to smell, to taste
merke|gmerkt|h|to notice
entdecke|entdeckt|h|to discover
fröge|gfröget|h|to ask
antworte|antwortet|h|to answer
telefoniere|telefoniert|h|to phone
schicke|gschickt|h|to send
bechoo|bechoo|h|to get, to receive|bechume,bechunnsch,bechunnt,bechömed||bechäm
träffe|troffe|h|to meet|triffe,triffsch,trifft,träffed|triff,träffed
bsueche|bsuecht|h|to visit
zrugg+choo|zruggcho|s|to come back
wiiter+mache|wiitergmacht|h|to carry on
gspüre|gspürt|h|to feel
verdiene|verdient|h|to earn
spare|gspart|h|to save (money)
passiere|passiert|s|to happen
bhalte|bhalte|h|to keep|bhalte,bhaltsch,bhaltet,bhalted
verlaa|verlaa|h|to leave|verlaa,verlaasch,verlaat,verlönd|verlaa,verlönd
folge|gfolgt|s|to follow
plane|planet|h|to plan
diskutiere|diskutiert|h|to discuss
vor+schlaa|vorgschlage|h|to suggest
aa+büüte|aabotte|h|to offer
verlange|verlangt|h|to demand
erlaube|erlaubt|h|to allow
verbüüte|verbotte|h|to forbid
übersetze|übersetzt|h|to translate
hole|gholt|h|to fetch
packe|packt|h|to pack
bstelle|bstellt|h|to order
biisse|bisse|h|to bite
parkiere|parkiert|h|to park
trainiere|trainiert|h|to train
lande|glandet|s|to land
starte|gstartet|h|to start
tschutte|tschuttet|h|to play football
jasse|gjasst|h|to play Jass (cards)
grilliere|grilliert|h|to barbecue
chüsse|gchüsst|h|to kiss
umarme|umarmt|h|to hug
vermisse|vermisst|h|to miss
fiire|gfiiret|h|to celebrate
verspreche|versproche|h|to promise|versprich,versprichsch,verspricht,verspräched|versprich,verspräched
zeige|zeigt|h|to show
bringe|bracht|h|to bring
fotografiere|fotografiert|h|to take photos
studiere|studiert|h|to study
üebe|güebt|h|to practise
vergliiche|vergliche|h|to compare
uf+wache|ufgwachet|s|to wake up
ab+fahre|abgfahre|s|to leave (by vehicle)
aa+choo|aacho|s|to arrive
mit+choo|mitcho|s|to come along
ii+schlafe|iigschlafe|s|to fall asleep
hei+gaa|heigange|s|to go home
us+gaa|usgange|s|to go out
us+gää|usgää|h|to spend
zue+lose|zueglost|h|to listen to
aa+luege|aagluegt|h|to look at
begriife|begriffe|h|to understand, to grasp
erläbe|erläbt|h|to experience
erwarte|erwartet|h|to expect
überlegge|überleit|h|to think about|überlegge,überleisch,überleit,überlegged
versueche|versuecht|h|to try
organisiere|organisiert|h|to organise
reserviere|reserviert|h|to book
korrigiere|korrigiert|h|to correct
repariere|repariert|h|to repair
funktioniere|funktioniert|h|to work, to function
friere|gfrore|h|to be cold, to freeze
brenne|brännt|h|to burn
schliesse|gschlosse|h|to close, to lock
lüüte|glüütet|h|to ring
schmeisse|gschmisse|h|to throw
schniide|gschnitte|h|to cut
schwiige|gschwige|h|to be silent
stiige|gstige|s|to climb, to get (on/off)
falle|gfalle|s|to fall|falle,fallsch,fallt,falled
jogge|gjoggt|h|to jog
velofahre|velogfahre|s|to cycle|fahre Velo,fahrsch Velo,fahrt Velo,fahred Velo|fahr Velo,fahred Velo
`;

/** Verbs that only appear as the base of separable verbs (aa+fange, uf+wache …). */
const BASES = `
fange|gfange|h|to catch|fange,fangsch,fangt,fanged
büüte|botte|h|to offer|büüte,büütsch,büütet,büüted
wache|gwachet|s|to be awake
lüüte|glüütet|h|to ring
lade|glade|h|to load|lade,ladsch,ladt,laded
höre|ghört|h|to stop, to hear
`;

type Entry = {
  verb: string; particle: string; base: string; participle: string; aux: 'h' | 's'; meaning: string;
  present?: string[]; imperative?: string[]; konj?: string;
};

const parse = (text: string): Entry[] => text.trim().split('\n').map((line) => {
  const [infinitive, participle, aux, meaning, present, imperative, konj] = line.split('|');
  const [particle, base] = infinitive.includes('+') ? infinitive.split('+') : ['', infinitive];
  return {
    verb: particle + base, particle, base, participle, aux: aux as 'h' | 's', meaning,
    present: present ? present.split(',') : undefined,
    imperative: imperative ? imperative.split(',') : undefined,
    konj: konj || undefined,
  };
});

const VERBS = parse(DATA).slice(0, 200);
const ALL = [...VERBS, ...parse(BASES)];

/** Present (ich, du, er, mir) and imperative (du, ihr) of a simple verb. */
function simple(base: string): { present: string[]; imperative: string[] } {
  const entry = ALL.find((item) => !item.particle && item.verb === base);
  const stem = base.endsWith('e') ? base.slice(0, -1) : base; // mach, wart, ändr…
  const heavy = /([td]|[sz]|sch|[^aeiouäöü][lr])$/.test(stem); // wartisch, putzisch, änderisch
  const present = entry?.present ?? [
    stem + 'e',
    stem + (heavy ? 'isch' : 'sch'),
    stem + (/[td]$|[^aeiouäöü][lr]$/.test(stem) ? 'et' : 't'),
    stem + 'ed',
  ];
  const imperative = entry?.imperative ?? [/[^aeiouäöü][lr]$/.test(stem) ? base : stem, present[3]]; // zügle!, mach!
  return { present, imperative };
}

const PERSONS = ['ich', 'du', 'er / si / es', 'mir', 'ihr', 'si'];
const HA = ['ha', 'häsch', 'hät', 'händ', 'händ', 'händ'];
const SII = ['bi', 'bisch', 'isch', 'sind', 'sind', 'sind'];
const six = (forms: string[]) => [forms[0], forms[1], forms[2], forms[3], forms[3], forms[3]];
const konjOf = (stem: string) => [stem, stem + 'sch', stem, stem + 'ed', stem + 'ed', stem + 'ed'];

export function conjugate(verb: string): VerbTables {
  const entry = VERBS.find((item) => item.verb === verb) ?? VERBS[0];
  const { present, imperative } = entry.present && !entry.particle ? { present: entry.present, imperative: entry.imperative ?? simple(entry.base).imperative } : simple(entry.base);
  const tail = entry.particle ? ` ${entry.particle}` : '';
  const aux = entry.aux === 's' ? SII : HA;
  const tenses: VerbTense[] = [
    { name: 'Präsens', hint: 'present (also for the future)', rows: six(present).map((form, index) => [PERSONS[index], form + tail]) },
    { name: 'Perfekt', hint: 'past', rows: aux.map((form, index) => [PERSONS[index], `${form} ${entry.participle}`]) },
    { name: 'Doppelperfekt', hint: 'had done', rows: aux.map((form, index) => [PERSONS[index], `${form} ${entry.participle} ${entry.aux === 's' ? 'gsi' : 'gha'}`]) },
    {
      name: 'Konjunktiv II', hint: 'would',
      rows: (entry.konj ? konjOf(entry.konj).map((form, index) => [PERSONS[index], form + tail]) : konjOf('würd').map((form, index) => [PERSONS[index], `${form} ${entry.verb}`])) as [string, string][],
    },
    {
      name: 'Konjunktiv II Vergangeheit', hint: 'would have',
      rows: konjOf(entry.aux === 's' ? 'wär' : 'hett').map((form, index) => [PERSONS[index], `${form} ${entry.participle}`]),
    },
  ];
  const modal = ['chöne', 'müese', 'wele', 'dörfe', 'söle', 'möge', 'wüsse', 'gseh', 'rägne', 'schneie', 'gfalle', 'choschte', 'passiere', 'wärde'].includes(entry.verb);
  if (!modal) tenses.push({ name: 'Imperativ', hint: 'commands', rows: [['du', `${imperative[0]}${tail}!`], ['ihr', `${imperative[1]}${tail}!`]] });
  return {
    infinitive: entry.verb,
    meaning: entry.meaning,
    extra: [['Partizip', entry.participle], ['Perfekt mit', entry.aux === 's' ? 'sii (ich bi …)' : 'ha (ich ha …)']],
    tenses,
  };
}

export const swissGermanVerbs: VerbBook = {
  verbs: VERBS.map((entry) => [entry.verb, entry.meaning]),
  conjugate,
  ambiguous: ['ich', 'du', 'er', 'si', 'es', 'mir', 'ihr', 'ha', 'bi', 'isch', 'sind', 'gsi', 'gha', 'gaa', 'aa', 'uf', 'ii', 'us', 'mit', 'hei', 'zue', 'vor', 'ab', 'wiiter', 'zrugg', 'velo', 'bis', 'wird', 'git', 'mag', 'lis', 'los', 'stand', 'fang', 'falle', 'gfalle', 'bache', 'gfunde'],
};
