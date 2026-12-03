import type { VerbBook, VerbTables, VerbTense } from './types';

// Polish: the 200 most used verbs, as aspect pairs. Imperfective verbs have a
// present, a past and a compound future (będę czytać); perfective verbs have a
// simple future (przeczytam) and a past. Each entry gives ja, ty and oni of the
// present / simple future, the imperative (ty) and, where it is irregular, the
// past (on, ona, oni). The past changes by gender: czytałem / czytałam.

/** infinitive | meaning | aspect (i / p) | partner | ja, ty, oni | imperative | past on, ona, oni (only if irregular) */
const DATA = `
być|to be|i||jestem,jesteś,są|bądź|
mieć|to have|i||mam,masz,mają|miej|
robić|to do, to make|i|zrobić|robię,robisz,robią|rób|
zrobić|to do, to make|p|robić|zrobię,zrobisz,zrobią|zrób|
mówić|to speak, to say|i|powiedzieć|mówię,mówisz,mówią|mów|
powiedzieć|to say|p|mówić|powiem,powiesz,powiedzą|powiedz|
wiedzieć|to know (facts)|i||wiem,wiesz,wiedzą||
znać|to know (people, places)|i||znam,znasz,znają||
móc|can|i||mogę,możesz,mogą||mógł,mogła,mogli
chcieć|to want|i||chcę,chcesz,chcą||
musieć|must|i||muszę,musisz,muszą||
iść|to go (on foot, now)|i|pójść|idę,idziesz,idą|idź|szedł,szła,szli
pójść|to go, to set off|p|iść|pójdę,pójdziesz,pójdą|pójdź|poszedł,poszła,poszli
chodzić|to go (on foot, often)|i||chodzę,chodzisz,chodzą|chodź|
jechać|to go (by transport, now)|i|pojechać|jadę,jedziesz,jadą|jedź|
pojechać|to go (by transport)|p|jechać|pojadę,pojedziesz,pojadą|pojedź|
jeździć|to go (by transport, often)|i||jeżdżę,jeździsz,jeżdżą|jeźdź|
widzieć|to see|i|zobaczyć|widzę,widzisz,widzą||
zobaczyć|to see|p|widzieć|zobaczę,zobaczysz,zobaczą|zobacz|
myśleć|to think|i|pomyśleć|myślę,myślisz,myślą|myśl|
pomyśleć|to think (for a while)|p|myśleć|pomyślę,pomyślisz,pomyślą|pomyśl|
pracować|to work|i||pracuję,pracujesz,pracują|pracuj|
mieszkać|to live (somewhere)|i||mieszkam,mieszkasz,mieszkają|mieszkaj|
żyć|to live|i||żyję,żyjesz,żyją|żyj|
czytać|to read|i|przeczytać|czytam,czytasz,czytają|czytaj|
przeczytać|to read (through)|p|czytać|przeczytam,przeczytasz,przeczytają|przeczytaj|
pisać|to write|i|napisać|piszę,piszesz,piszą|pisz|
napisać|to write (down)|p|pisać|napiszę,napiszesz,napiszą|napisz|
dawać|to give|i|dać|daję,dajesz,dają|dawaj|
dać|to give|p|dawać|dam,dasz,dadzą|daj|
brać|to take|i|wziąć|biorę,bierzesz,biorą|bierz|
wziąć|to take|p|brać|wezmę,weźmiesz,wezmą|weź|wziął,wzięła,wzięli
rozumieć|to understand|i|zrozumieć|rozumiem,rozumiesz,rozumieją||
zrozumieć|to understand|p|rozumieć|zrozumiem,zrozumiesz,zrozumieją|zrozum|
pytać|to ask|i|zapytać|pytam,pytasz,pytają|pytaj|
zapytać|to ask|p|pytać|zapytam,zapytasz,zapytają|zapytaj|
odpowiadać|to answer|i|odpowiedzieć|odpowiadam,odpowiadasz,odpowiadają|odpowiadaj|
odpowiedzieć|to answer|p|odpowiadać|odpowiem,odpowiesz,odpowiedzą|odpowiedz|
zaczynać|to begin|i|zacząć|zaczynam,zaczynasz,zaczynają|zaczynaj|
zacząć|to begin|p|zaczynać|zacznę,zaczniesz,zaczną|zacznij|zaczął,zaczęła,zaczęli
kończyć|to finish|i|skończyć|kończę,kończysz,kończą|kończ|
skończyć|to finish|p|kończyć|skończę,skończysz,skończą|skończ|
patrzeć|to look|i|popatrzeć|patrzę,patrzysz,patrzą|patrz|
oglądać|to watch|i|obejrzeć|oglądam,oglądasz,oglądają|oglądaj|
obejrzeć|to watch|p|oglądać|obejrzę,obejrzysz,obejrzą|obejrzyj|
słuchać|to listen|i|posłuchać|słucham,słuchasz,słuchają|słuchaj|
posłuchać|to listen (a while)|p|słuchać|posłucham,posłuchasz,posłuchają|posłuchaj|
słyszeć|to hear|i|usłyszeć|słyszę,słyszysz,słyszą||
usłyszeć|to hear|p|słyszeć|usłyszę,usłyszysz,usłyszą||
kochać|to love|i||kocham,kochasz,kochają|kochaj|
lubić|to like|i|polubić|lubię,lubisz,lubią|lub|
polubić|to come to like|p|lubić|polubię,polubisz,polubią|polub|
stać|to stand|i||stoję,stoisz,stoją|stój|
siedzieć|to sit|i||siedzę,siedzisz,siedzą|siedź|
leżeć|to lie|i||leżę,leżysz,leżą|leż|
siadać|to sit down|i|usiąść|siadam,siadasz,siadają|siadaj|
usiąść|to sit down|p|siadać|usiądę,usiądziesz,usiądą|usiądź|usiadł,usiadła,usiedli
wstawać|to get up|i|wstać|wstaję,wstajesz,wstają|wstawaj|
wstać|to get up|p|wstawać|wstanę,wstaniesz,wstaną|wstań|
przychodzić|to come (on foot)|i|przyjść|przychodzę,przychodzisz,przychodzą|przychodź|
przyjść|to come, to arrive|p|przychodzić|przyjdę,przyjdziesz,przyjdą|przyjdź|przyszedł,przyszła,przyszli
wychodzić|to go out|i|wyjść|wychodzę,wychodzisz,wychodzą|wychodź|
wyjść|to go out|p|wychodzić|wyjdę,wyjdziesz,wyjdą|wyjdź|wyszedł,wyszła,wyszli
przyjeżdżać|to arrive (by transport)|i|przyjechać|przyjeżdżam,przyjeżdżasz,przyjeżdżają|przyjeżdżaj|
przyjechać|to arrive (by transport)|p|przyjeżdżać|przyjadę,przyjedziesz,przyjadą|przyjedź|
jeść|to eat|i|zjeść|jem,jesz,jedzą|jedz|jadł,jadła,jedli
zjeść|to eat up|p|jeść|zjem,zjesz,zjedzą|zjedz|zjadł,zjadła,zjedli
pić|to drink|i|wypić|piję,pijesz,piją|pij|
wypić|to drink (up)|p|pić|wypiję,wypijesz,wypiją|wypij|
spać|to sleep|i||śpię,śpisz,śpią|śpij|
kupować|to buy|i|kupić|kupuję,kupujesz,kupują|kupuj|
kupić|to buy|p|kupować|kupię,kupisz,kupią|kup|
sprzedawać|to sell|i|sprzedać|sprzedaję,sprzedajesz,sprzedają|sprzedawaj|
sprzedać|to sell|p|sprzedawać|sprzedam,sprzedasz,sprzedadzą|sprzedaj|
płacić|to pay|i|zapłacić|płacę,płacisz,płacą|płać|
zapłacić|to pay|p|płacić|zapłacę,zapłacisz,zapłacą|zapłać|
uczyć się|to learn|i|nauczyć się|uczę się,uczysz się,uczą się|ucz się|
nauczyć się|to learn (fully)|p|uczyć się|nauczę się,nauczysz się,nauczą się|naucz się|
uczyć|to teach|i|nauczyć|uczę,uczysz,uczą|ucz|
pomagać|to help|i|pomóc|pomagam,pomagasz,pomagają|pomagaj|
pomóc|to help|p|pomagać|pomogę,pomożesz,pomogą|pomóż|pomógł,pomogła,pomogli
szukać|to look for|i|znaleźć|szukam,szukasz,szukają|szukaj|
znaleźć|to find|p|szukać|znajdę,znajdziesz,znajdą|znajdź|znalazł,znalazła,znaleźli
gubić|to lose|i|zgubić|gubię,gubisz,gubią|gub|
zgubić|to lose|p|gubić|zgubię,zgubisz,zgubią|zgub|
otwierać|to open|i|otworzyć|otwieram,otwierasz,otwierają|otwieraj|
otworzyć|to open|p|otwierać|otworzę,otworzysz,otworzą|otwórz|
zamykać|to close|i|zamknąć|zamykam,zamykasz,zamykają|zamykaj|
zamknąć|to close|p|zamykać|zamknę,zamkniesz,zamkną|zamknij|zamknął,zamknęła,zamknęli
czekać|to wait|i|poczekać|czekam,czekasz,czekają|czekaj|
poczekać|to wait (a while)|p|czekać|poczekam,poczekasz,poczekają|poczekaj|
dzwonić|to call (phone)|i|zadzwonić|dzwonię,dzwonisz,dzwonią|dzwoń|
zadzwonić|to call (phone)|p|dzwonić|zadzwonię,zadzwonisz,zadzwonią|zadzwoń|
gotować|to cook|i|ugotować|gotuję,gotujesz,gotują|gotuj|
ugotować|to cook|p|gotować|ugotuję,ugotujesz,ugotują|ugotuj|
myć|to wash|i|umyć|myję,myjesz,myją|myj|
umyć|to wash|p|myć|umyję,umyjesz,umyją|umyj|
śpiewać|to sing|i|zaśpiewać|śpiewam,śpiewasz,śpiewają|śpiewaj|
zaśpiewać|to sing|p|śpiewać|zaśpiewam,zaśpiewasz,zaśpiewają|zaśpiewaj|
tańczyć|to dance|i|zatańczyć|tańczę,tańczysz,tańczą|tańcz|
grać|to play|i|zagrać|gram,grasz,grają|graj|
zagrać|to play (a game)|p|grać|zagram,zagrasz,zagrają|zagraj|
biegać|to run (around)|i||biegam,biegasz,biegają|biegaj|
biec|to run (now)|i|pobiec|biegnę,biegniesz,biegną|biegnij|biegł,biegła,biegli
pływać|to swim|i||pływam,pływasz,pływają|pływaj|
latać|to fly (often)|i||latam,latasz,latają|lataj|
lecieć|to fly (now)|i|polecieć|lecę,lecisz,lecą|leć|
polecieć|to fly off|p|lecieć|polecę,polecisz,polecą|poleć|
nieść|to carry|i|przynieść|niosę,niesiesz,niosą|nieś|niósł,niosła,nieśli
przynieść|to bring|p|nieść|przyniosę,przyniesiesz,przyniosą|przynieś|przyniósł,przyniosła,przynieśli
nosić|to carry, to wear|i||noszę,nosisz,noszą|noś|
pamiętać|to remember|i|zapamiętać|pamiętam,pamiętasz,pamiętają|pamiętaj|
zapamiętać|to memorise|p|pamiętać|zapamiętam,zapamiętasz,zapamiętają|zapamiętaj|
zapominać|to forget|i|zapomnieć|zapominam,zapominasz,zapominają|nie zapominaj|
zapomnieć|to forget|p|zapominać|zapomnę,zapomnisz,zapomną|zapomnij|
decydować|to decide|i|zdecydować|decyduję,decydujesz,decydują|decyduj|
zdecydować|to decide|p|decydować|zdecyduję,zdecydujesz,zdecydują|zdecyduj|
pokazywać|to show|i|pokazać|pokazuję,pokazujesz,pokazują|pokazuj|
pokazać|to show|p|pokazywać|pokażę,pokażesz,pokażą|pokaż|
tłumaczyć|to explain, to translate|i|przetłumaczyć|tłumaczę,tłumaczysz,tłumaczą|tłumacz|
przetłumaczyć|to translate|p|tłumaczyć|przetłumaczę,przetłumaczysz,przetłumaczą|przetłumacz|
opowiadać|to tell|i|opowiedzieć|opowiadam,opowiadasz,opowiadają|opowiadaj|
opowiedzieć|to tell|p|opowiadać|opowiem,opowiesz,opowiedzą|opowiedz|
prosić|to ask (for)|i|poprosić|proszę,prosisz,proszą|proś|
poprosić|to ask (for)|p|prosić|poproszę,poprosisz,poproszą|poproś|
dostawać|to receive|i|dostać|dostaję,dostajesz,dostają|dostawaj|
dostać|to receive|p|dostawać|dostanę,dostaniesz,dostaną|dostań|
wysyłać|to send|i|wysłać|wysyłam,wysyłasz,wysyłają|wysyłaj|
wysłać|to send|p|wysyłać|wyślę,wyślesz,wyślą|wyślij|
spotykać|to meet|i|spotkać|spotykam,spotykasz,spotykają|spotykaj|
spotkać|to meet|p|spotykać|spotkam,spotkasz,spotkają|spotkaj|
wracać|to return|i|wrócić|wracam,wracasz,wracają|wracaj|
wrócić|to return|p|wracać|wrócę,wrócisz,wrócą|wróć|
podobać się|to please (to like)|i|spodobać się|podobam się,podobasz się,podobają się||
uśmiechać się|to smile|i|uśmiechnąć się|uśmiecham się,uśmiechasz się,uśmiechają się|uśmiechaj się|
śmiać się|to laugh|i|zaśmiać się|śmieję się,śmiejesz się,śmieją się|śmiej się|
płakać|to cry|i|zapłakać|płaczę,płaczesz,płaczą|nie płacz|
bać się|to be afraid|i||boję się,boisz się,boją się|nie bój się|
mieć nadzieję|to hope|i||mam nadzieję,masz nadzieję,mają nadzieję||
wierzyć|to believe|i|uwierzyć|wierzę,wierzysz,wierzą|wierz|
uwierzyć|to believe|p|wierzyć|uwierzę,uwierzysz,uwierzą|uwierz|
czuć|to feel|i|poczuć|czuję,czujesz,czują|czuj|
ubierać się|to get dressed|i|ubrać się|ubieram się,ubierasz się,ubierają się|ubieraj się|
ubrać się|to get dressed|p|ubierać się|ubiorę się,ubierzesz się,ubiorą się|ubierz się|
budzić się|to wake up|i|obudzić się|budzę się,budzisz się,budzą się|budź się|
obudzić się|to wake up|p|budzić się|obudzę się,obudzisz się,obudzą się|obudź się|
kłaść się|to lie down|i|położyć się|kładę się,kładziesz się,kładą się|kładź się|kładł się,kładła się,kładli się
odpoczywać|to rest|i|odpocząć|odpoczywam,odpoczywasz,odpoczywają|odpoczywaj|
odpocząć|to rest|p|odpoczywać|odpocznę,odpoczniesz,odpoczną|odpocznij|odpoczął,odpoczęła,odpoczęli
podróżować|to travel|i||podróżuję,podróżujesz,podróżują|podróżuj|
spacerować|to go for a walk|i||spaceruję,spacerujesz,spacerują|spaceruj|
rysować|to draw|i|narysować|rysuję,rysujesz,rysują|rysuj|
narysować|to draw|p|rysować|narysuję,narysujesz,narysują|narysuj|
budować|to build|i|zbudować|buduję,budujesz,budują|buduj|
zbudować|to build|p|budować|zbuduję,zbudujesz,zbudują|zbuduj|
psuć|to break|i|zepsuć|psuję,psujesz,psują|nie psuj|
zepsuć|to break|p|psuć|zepsuję,zepsujesz,zepsują||
naprawiać|to repair|i|naprawić|naprawiam,naprawiasz,naprawiają|naprawiaj|
naprawić|to repair|p|naprawiać|naprawię,naprawisz,naprawią|napraw|
kłaść|to put (lying)|i|położyć|kładę,kładziesz,kładą|kładź|kładł,kładła,kładli
położyć|to put (lying)|p|kłaść|położę,położysz,położą|połóż|
stawiać|to put (upright)|i|postawić|stawiam,stawiasz,stawiają|stawiaj|
postawić|to put (upright)|p|stawiać|postawię,postawisz,postawią|postaw|
rzucać|to throw|i|rzucić|rzucam,rzucasz,rzucają|rzucaj|
rzucić|to throw|p|rzucać|rzucę,rzucisz,rzucą|rzuć|
padać|to fall, to rain|i|upaść|padam,padasz,padają||
upaść|to fall|p|padać|upadnę,upadniesz,upadną||upadł,upadła,upadli
umierać|to die|i|umrzeć|umieram,umierasz,umierają||
umrzeć|to die|p|umierać|umrę,umrzesz,umrą||umarł,umarła,umarli
rodzić się|to be born|i|urodzić się|rodzę się,rodzisz się,rodzą się||
urodzić się|to be born|p|rodzić się|urodzę się,urodzisz się,urodzą się||
rosnąć|to grow|i|urosnąć|rosnę,rośniesz,rosną|rośnij|rósł,rosła,rośli
stawać się|to become|i|stać się|staję się,stajesz się,stają się||
stać się|to become|p|stawać się|stanę się,staniesz się,staną się||
zostawać|to stay|i|zostać|zostaję,zostajesz,zostają|zostawaj|
zostać|to stay, to become|p|zostawać|zostanę,zostaniesz,zostaną|zostań|
zostawiać|to leave (behind)|i|zostawić|zostawiam,zostawiasz,zostawiają|zostawiaj|
zostawić|to leave (behind)|p|zostawiać|zostawię,zostawisz,zostawią|zostaw|
wygrywać|to win|i|wygrać|wygrywam,wygrywasz,wygrywają|wygrywaj|
wygrać|to win|p|wygrywać|wygram,wygrasz,wygrają|wygraj|
przegrywać|to lose (a game)|i|przegrać|przegrywam,przegrywasz,przegrywają|nie przegrywaj|
przegrać|to lose (a game)|p|przegrywać|przegram,przegrasz,przegrają||
próbować|to try, to taste|i|spróbować|próbuję,próbujesz,próbują|próbuj|
spróbować|to try, to taste|p|próbować|spróbuję,spróbujesz,spróbują|spróbuj|
starać się|to try hard|i|postarać się|staram się,starasz się,starają się|staraj się|
powtarzać|to repeat|i|powtórzyć|powtarzam,powtarzasz,powtarzają|powtarzaj|
powtórzyć|to repeat|p|powtarzać|powtórzę,powtórzysz,powtórzą|powtórz|
obiecywać|to promise|i|obiecać|obiecuję,obiecujesz,obiecują|obiecuj|
obiecać|to promise|p|obiecywać|obiecam,obiecasz,obiecają|obiecaj|
zapraszać|to invite|i|zaprosić|zapraszam,zapraszasz,zapraszają|zapraszaj|
zaprosić|to invite|p|zapraszać|zaproszę,zaprosisz,zaproszą|zaproś|
dziękować|to thank|i|podziękować|dziękuję,dziękujesz,dziękują|dziękuj|
podziękować|to thank|p|dziękować|podziękuję,podziękujesz,podziękują|podziękuj|
przepraszać|to apologise|i|przeprosić|przepraszam,przepraszasz,przepraszają|przepraszaj|
przeprosić|to apologise|p|przepraszać|przeproszę,przeprosisz,przeproszą|przeproś|
całować|to kiss|i|pocałować|całuję,całujesz,całują|całuj|
pocałować|to kiss|p|całować|pocałuję,pocałujesz,pocałują|pocałuj|
palić|to smoke, to burn|i||palę,palisz,palą|pal|
zmieniać|to change|i|zmienić|zmieniam,zmieniasz,zmieniają|zmieniaj|
zmienić|to change|p|zmieniać|zmienię,zmienisz,zmienią|zmień|
`;

type Entry = { verb: string; meaning: string; aspect: 'i' | 'p'; partner: string; forms: string[]; imperative: string; past?: string[] };

const ENTRIES: Entry[] = DATA.trim().split('\n').map((line) => line.split('|')).filter((parts) => parts[1])
  .map(([verb, meaning, aspect, partner, forms, imperative, past]) => ({
    verb, meaning, aspect: aspect as 'i' | 'p', partner, forms: forms.split(','), imperative, past: past ? past.split(',') : undefined,
  }));

const VERBS = ENTRIES.slice(0, 200);

/** Splits off “się” or a fixed object (mieć nadzieję): [verb, tail]. */
function split(text: string): [string, string] {
  const space = text.indexOf(' ');
  return space < 0 ? [text, ''] : [text.slice(0, space), text.slice(space)];
}

/** All six persons from ja, ty and oni. */
function finite(entry: Entry): string[] {
  if (entry.verb === 'być') return ['jestem', 'jesteś', 'jest', 'jesteśmy', 'jesteście', 'są'];
  const [first, second, third] = entry.forms;
  const [verb, tail] = split(second);
  const base = verb.replace(/sz$/, '');
  return [first, second, base + tail, base + 'my' + tail, base + 'cie' + tail, third];
}

/** Past stems: masculine (czytał), feminine (czytała), masculine-personal plural (czytali). */
function pastStems(entry: Entry): [string, string, string, string] {
  const [verb, tail] = split(entry.verb);
  if (entry.past) {
    const [m, f, v] = entry.past.map((form) => split(form)[0]);
    return [m, f.replace(/a$/, ''), v.replace(/i$/, ''), tail];
  }
  if (verb.endsWith('eć')) {
    const stem = verb.slice(0, -2);
    return [stem + 'ał', stem + 'ał', stem + 'el', tail]; // miał, miała, mieli
  }
  const stem = verb.slice(0, -1);
  return [stem + 'ł', stem + 'ł', stem + 'l', tail];
}

export function conjugate(verb: string): VerbTables {
  const entry = ENTRIES.find((item) => item.verb === verb)!;
  const forms = finite(entry);
  const [m, f, v, tail] = pastStems(entry);
  // m = "czytał", f = "czytał" (+a), v = "czytal" (+i)
  const feminine = f + 'a';
  const neuter = f + 'o';
  const virile = v + 'i';
  const nonVirile = f + 'y';
  const t = tail;
  const past: [string, string][] = [
    ['ja (m / f)', `${m}em${t} / ${feminine}m${t}`],
    ['ty (m / f)', `${m}eś${t} / ${feminine}ś${t}`],
    ['on / ona / ono', `${m}${t} / ${feminine}${t} / ${neuter}${t}`],
    ['my (m / f)', `${virile}śmy${t} / ${nonVirile}śmy${t}`],
    ['wy (m / f)', `${virile}ście${t} / ${nonVirile}ście${t}`],
    ['oni / one', `${virile}${t} / ${nonVirile}${t}`],
  ];
  const conditional: [string, string][] = [
    ['ja (m / f)', `${m}bym${t} / ${feminine}bym${t}`],
    ['ty (m / f)', `${m}byś${t} / ${feminine}byś${t}`],
    ['on / ona', `${m}by${t} / ${feminine}by${t}`],
    ['my (m / f)', `${virile}byśmy${t} / ${nonVirile}byśmy${t}`],
    ['wy (m / f)', `${virile}byście${t} / ${nonVirile}byście${t}`],
    ['oni / one', `${virile}by${t} / ${nonVirile}by${t}`],
  ];
  const persons = ['ja', 'ty', 'on / ona / ono', 'my', 'wy', 'oni / one'];
  const rows = (list: string[]): [string, string][] => list.map((form, index) => [persons[index], form]);
  const będę = ['będę', 'będziesz', 'będzie', 'będziemy', 'będziecie', 'będą'];
  const tenses: VerbTense[] = [];
  if (verb === 'być') {
    tenses.push(
      { name: 'Czas teraźniejszy', hint: 'present', rows: rows(forms) },
      { name: 'Czas przeszły', hint: 'past', rows: past },
      { name: 'Czas przyszły', hint: 'will', rows: rows(będę) },
    );
  } else if (entry.aspect === 'i') {
    tenses.push(
      { name: 'Czas teraźniejszy', hint: 'present', rows: rows(forms) },
      { name: 'Czas przeszły', hint: 'past (process, habit)', rows: past },
      { name: 'Czas przyszły złożony', hint: 'will (process, habit)', rows: rows(będę.map((form) => `${form} ${verb}`)) },
    );
  } else {
    tenses.push(
      { name: 'Czas przyszły prosty', hint: 'will (once, completed)', rows: rows(forms) },
      { name: 'Czas przeszły', hint: 'past (completed)', rows: past },
    );
  }
  tenses.push({ name: 'Tryb przypuszczający', hint: 'would', rows: conditional });
  if (entry.imperative) {
    const [imperative, imperativeTail] = split(entry.imperative);
    const negative = imperative === 'nie';
    const plural = (suffix: string) => (negative
      ? `nie ${split(imperativeTail.trim())[0]}${suffix}${split(imperativeTail.trim())[1]}`
      : `${imperative}${suffix}${imperativeTail}`);
    tenses.push({
      name: 'Tryb rozkazujący', hint: 'commands',
      rows: [['ty', `${entry.imperative}!`], ['my', `${plural('my')}!`], ['wy', `${plural('cie')}!`]],
    });
  }
  const partner = entry.partner ? ENTRIES.find((item) => item.verb === entry.partner) : undefined;
  return {
    infinitive: verb,
    meaning: entry.meaning,
    extra: [
      ['Aspekt', entry.aspect === 'i' ? 'niedokonany (imperfective)' : 'dokonany (perfective)'],
      ...(partner ? [['Para (pair)', partner.verb] as [string, string]] : []),
    ],
    tenses,
  };
}

export const polishVerbs: VerbBook = {
  verbs: VERBS.map((entry) => [entry.verb, entry.meaning]),
  conjugate,
  ambiguous: ['się', 'nie', 'jem', 'mam', 'lub', 'pal', 'stać', 'nadzieję'],
};
