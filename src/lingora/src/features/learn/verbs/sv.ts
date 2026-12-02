import type { VerbBook, VerbTables, VerbTense } from './types';

// Swedish: the 200 most used verbs with every tense. Swedish verbs do not
// change by person, so each tense is one form for everybody. Weak verbs belong
// to group 1 (tala – talade – talat), 2a (stänga – stängde – stängt),
// 2b (köpa – köpte – köpt) or 3 (bo – bodde – bott); strong and irregular verbs
// list their forms.

/** [infinitive, meaning, group (1, 2, 3) – strong verbs are listed below]. Most frequent first. */
const LIST: [string, string, (1 | 2 | 3)?][] = [
  ['vara', 'to be'], ['ha', 'to have'], ['kunna', 'can'], ['bli', 'to become'], ['få', 'to get, may'],
  ['göra', 'to do, to make'], ['säga', 'to say'], ['komma', 'to come'], ['ska', 'shall, will'], ['vilja', 'to want'],
  ['gå', 'to go, to walk'], ['se', 'to see'], ['ta', 'to take'], ['ge', 'to give'], ['veta', 'to know (facts)'],
  ['finnas', 'to exist (there is)'], ['stå', 'to stand'], ['tänka', 'to think', 2], ['tycka', 'to think, to like', 2], ['tro', 'to believe', 3],
  ['känna', 'to feel, to know', 2], ['hålla', 'to hold'], ['sätta', 'to put'], ['ligga', 'to lie'], ['sitta', 'to sit'],
  ['leva', 'to live', 2], ['bo', 'to live (somewhere)', 3], ['prata', 'to talk', 1], ['tala', 'to speak', 1], ['fråga', 'to ask', 1],
  ['svara', 'to answer', 1], ['börja', 'to begin', 1], ['sluta', 'to stop, to end', 1], ['arbeta', 'to work', 1], ['jobba', 'to work', 1],
  ['spela', 'to play', 1], ['titta', 'to look', 1], ['lyssna', 'to listen', 1], ['höra', 'to hear', 2], ['läsa', 'to read', 2],
  ['skriva', 'to write'], ['äta', 'to eat'], ['dricka', 'to drink'], ['sova', 'to sleep'], ['vakna', 'to wake up', 1],
  ['köpa', 'to buy', 2], ['sälja', 'to sell'], ['betala', 'to pay', 1], ['kosta', 'to cost', 1], ['resa', 'to travel', 2],
  ['åka', 'to go (by vehicle)', 2], ['flyga', 'to fly'], ['köra', 'to drive', 2], ['cykla', 'to cycle', 1], ['simma', 'to swim', 1],
  ['springa', 'to run'], ['hjälpa', 'to help', 2], ['behöva', 'to need', 2], ['använda', 'to use', 2], ['försöka', 'to try', 2],
  ['förstå', 'to understand'], ['glömma', 'to forget', 2], ['minnas', 'to remember'], ['lära', 'to teach, to learn', 2], ['studera', 'to study', 1],
  ['träffa', 'to meet', 1], ['hälsa', 'to greet', 1], ['ringa', 'to call (phone)', 2], ['skicka', 'to send', 1], ['öppna', 'to open', 1],
  ['stänga', 'to close', 2], ['laga', 'to cook, to fix', 1], ['städa', 'to clean', 1], ['tvätta', 'to wash', 1], ['diska', 'to do the dishes', 1],
  ['handla', 'to shop', 1], ['sjunga', 'to sing'], ['dansa', 'to dance', 1], ['skratta', 'to laugh', 1], ['gråta', 'to cry'],
  ['le', 'to smile'], ['älska', 'to love', 1], ['gilla', 'to like', 1], ['hata', 'to hate', 1], ['hoppas', 'to hope'],
  ['önska', 'to wish', 1], ['tacka', 'to thank', 1], ['vänta', 'to wait', 1], ['visa', 'to show', 1], ['berätta', 'to tell', 1],
  ['förklara', 'to explain', 1], ['bestämma', 'to decide', 2], ['välja', 'to choose'], ['byta', 'to change, to swap', 2], ['ändra', 'to change', 1],
  ['flytta', 'to move', 1], ['hyra', 'to rent', 2], ['låna', 'to borrow', 1], ['äga', 'to own', 2], ['bära', 'to carry'],
  ['dra', 'to pull'], ['skjuta', 'to shoot, to push'], ['trycka', 'to press', 2], ['kasta', 'to throw', 1], ['fånga', 'to catch', 1],
  ['hitta', 'to find', 1], ['leta', 'to search', 1], ['söka', 'to look for, to apply', 2], ['förlora', 'to lose', 1], ['vinna', 'to win'],
  ['dö', 'to die'], ['växa', 'to grow', 2], ['falla', 'to fall'], ['stiga', 'to rise, to step'], ['sjunka', 'to sink'],
  ['regna', 'to rain', 1], ['snöa', 'to snow', 1], ['blåsa', 'to blow', 2], ['frysa', 'to freeze'], ['brinna', 'to burn'],
  ['lysa', 'to shine', 2], ['slå', 'to hit'], ['sparka', 'to kick', 1], ['hoppa', 'to jump', 1], ['klättra', 'to climb', 1],
  ['vandra', 'to hike', 1], ['promenera', 'to go for a walk', 1], ['stanna', 'to stop, to stay', 1], ['fortsätta', 'to continue'], ['lägga', 'to lay, to put'],
  ['ställa', 'to put (upright)', 2], ['hänga', 'to hang', 2], ['fylla', 'to fill', 2], ['tömma', 'to empty', 2], ['dela', 'to share', 1],
  ['räkna', 'to count', 1], ['mäta', 'to measure', 2], ['väga', 'to weigh', 2], ['rita', 'to draw', 1], ['måla', 'to paint', 1],
  ['bygga', 'to build', 2], ['reparera', 'to repair', 1], ['fotografera', 'to take photos', 1], ['skrika', 'to scream'], ['viska', 'to whisper', 1],
  ['lova', 'to promise', 1], ['ljuga', 'to lie (not tell the truth)'], ['stjäla', 'to steal'], ['gömma', 'to hide', 2], ['skydda', 'to protect', 1],
  ['rädda', 'to save, to rescue', 1], ['vila', 'to rest', 1], ['drömma', 'to dream', 2], ['klä', 'to dress', 3], ['duscha', 'to shower', 1],
  ['borsta', 'to brush', 1], ['baka', 'to bake', 1], ['steka', 'to fry', 2], ['koka', 'to boil', 1], ['grilla', 'to grill', 1],
  ['smaka', 'to taste', 1], ['lukta', 'to smell', 1], ['märka', 'to notice', 2], ['upptäcka', 'to discover', 2], ['undra', 'to wonder', 1],
  ['våga', 'to dare', 1], ['orka', 'to have the energy', 1], ['hinna', 'to have time'], ['måste', 'must'], ['låta', 'to let, to sound'],
  ['verka', 'to seem', 1], ['heta', 'to be called'], ['kalla', 'to call', 1], ['nämna', 'to mention', 2], ['bjuda', 'to invite, to offer'],
  ['fira', 'to celebrate', 1], ['kyssa', 'to kiss', 2], ['krama', 'to hug', 1], ['sakna', 'to miss', 1], ['träna', 'to train', 1],
  ['tävla', 'to compete', 1], ['landa', 'to land', 1], ['starta', 'to start', 1], ['parkera', 'to park', 1], ['tanka', 'to fill up (fuel)', 1],
  ['spara', 'to save', 1], ['tjäna', 'to earn', 1], ['mena', 'to mean', 1], ['betyda', 'to mean', 2], ['gälla', 'to apply, to be valid', 2],
  ['passa', 'to fit, to suit', 1], ['hända', 'to happen', 2], ['behålla', 'to keep'], ['lämna', 'to leave', 1], ['besöka', 'to visit', 2],
  ['följa', 'to follow', 2], ['leda', 'to lead', 2], ['styra', 'to steer, to govern', 2], ['ordna', 'to arrange', 1], ['planera', 'to plan', 1],
  ['diskutera', 'to discuss', 1], ['föreslå', 'to suggest'], ['erbjuda', 'to offer'], ['kräva', 'to demand', 2], ['tillåta', 'to allow'],
  ['förbjuda', 'to forbid'], ['lyckas', 'to succeed'], ['öva', 'to practise', 1], ['översätta', 'to translate'], ['stava', 'to spell', 1],
];

const VERBS = LIST.slice(0, 200);

/** Strong and irregular verbs: [present, past, supine, imperative]. */
const STRONG: Record<string, [string, string, string, string?]> = {
  vara: ['är', 'var', 'varit', 'var'], ha: ['har', 'hade', 'haft', 'ha'], kunna: ['kan', 'kunde', 'kunnat'], bli: ['blir', 'blev', 'blivit', 'bli'],
  få: ['får', 'fick', 'fått', 'få'], göra: ['gör', 'gjorde', 'gjort', 'gör'], säga: ['säger', 'sa', 'sagt', 'säg'], komma: ['kommer', 'kom', 'kommit', 'kom'],
  ska: ['ska', 'skulle', 'skolat'], vilja: ['vill', 'ville', 'velat'], gå: ['går', 'gick', 'gått', 'gå'], se: ['ser', 'såg', 'sett', 'se'],
  ta: ['tar', 'tog', 'tagit', 'ta'], ge: ['ger', 'gav', 'gett', 'ge'], veta: ['vet', 'visste', 'vetat', 'vet'],
  finnas: ['finns', 'fanns', 'funnits'], stå: ['står', 'stod', 'stått', 'stå'], hålla: ['håller', 'höll', 'hållit', 'håll'],
  sätta: ['sätter', 'satte', 'satt', 'sätt'], ligga: ['ligger', 'låg', 'legat', 'ligg'], sitta: ['sitter', 'satt', 'suttit', 'sitt'],
  skriva: ['skriver', 'skrev', 'skrivit', 'skriv'], äta: ['äter', 'åt', 'ätit', 'ät'], dricka: ['dricker', 'drack', 'druckit', 'drick'],
  sova: ['sover', 'sov', 'sovit', 'sov'], sälja: ['säljer', 'sålde', 'sålt', 'sälj'], flyga: ['flyger', 'flög', 'flugit', 'flyg'],
  springa: ['springer', 'sprang', 'sprungit', 'spring'], förstå: ['förstår', 'förstod', 'förstått', 'förstå'], minnas: ['minns', 'mindes', 'mints'],
  sjunga: ['sjunger', 'sjöng', 'sjungit', 'sjung'], gråta: ['gråter', 'grät', 'gråtit', 'gråt'], le: ['ler', 'log', 'lett', 'le'],
  hoppas: ['hoppas', 'hoppades', 'hoppats'], välja: ['väljer', 'valde', 'valt', 'välj'], bära: ['bär', 'bar', 'burit', 'bär'],
  dra: ['drar', 'drog', 'dragit', 'dra'], skjuta: ['skjuter', 'sköt', 'skjutit', 'skjut'], vinna: ['vinner', 'vann', 'vunnit', 'vinn'],
  dö: ['dör', 'dog', 'dött', 'dö'], falla: ['faller', 'föll', 'fallit', 'fall'], stiga: ['stiger', 'steg', 'stigit', 'stig'],
  sjunka: ['sjunker', 'sjönk', 'sjunkit', 'sjunk'], frysa: ['fryser', 'frös', 'frusit', 'frys'], brinna: ['brinner', 'brann', 'brunnit', 'brinn'],
  slå: ['slår', 'slog', 'slagit', 'slå'], fortsätta: ['fortsätter', 'fortsatte', 'fortsatt', 'fortsätt'], lägga: ['lägger', 'la', 'lagt', 'lägg'],
  skrika: ['skriker', 'skrek', 'skrikit', 'skrik'], ljuga: ['ljuger', 'ljög', 'ljugit', 'ljug'], stjäla: ['stjäl', 'stal', 'stulit', 'stjäl'],
  hinna: ['hinner', 'hann', 'hunnit', 'hinn'], måste: ['måste', 'måste', 'måst'], låta: ['låter', 'lät', 'låtit', 'låt'],
  heta: ['heter', 'hette', 'hetat'], bjuda: ['bjuder', 'bjöd', 'bjudit', 'bjud'], behålla: ['behåller', 'behöll', 'behållit', 'behåll'],
  föreslå: ['föreslår', 'föreslog', 'föreslagit', 'föreslå'], erbjuda: ['erbjuder', 'erbjöd', 'erbjudit', 'erbjud'],
  tillåta: ['tillåter', 'tillät', 'tillåtit', 'tillåt'], förbjuda: ['förbjuder', 'förbjöd', 'förbjudit', 'förbjud'],
  lyckas: ['lyckas', 'lyckades', 'lyckats'], översätta: ['översätter', 'översatte', 'översatt', 'översätt'],
};

/** Present, past, supine and imperative of a weak verb. */
function weak(verb: string, group: 1 | 2 | 3): [string, string, string, string] {
  if (group === 1) return [verb + 'r', verb + 'de', verb + 't', verb];
  if (group === 3) return [verb + 'r', verb + 'dde', verb + 'tt', verb];
  const stem = verb.slice(0, -1); // stäng, köp, hör, använd
  const present = /r$/.test(stem) ? stem : stem + 'er';
  const voiceless = /[kpstx]$/.test(stem);
  if (/[aeiouyåäö]d$/.test(stem)) return [present, stem + 'de', stem.slice(0, -1) + 'tt', stem]; // betydde, betytt
  if (/d$/.test(stem)) return [present, stem + 'e', stem.slice(0, -1) + 't', stem]; // använde, använt
  if (/[^aeiouyåäö]t$/.test(stem)) return [present, stem + 'e', stem, stem]; // (rare)
  if (/t$/.test(stem)) return [present, stem + 'te', stem + 't', stem]; // möta → mötte, mött
  if (/(mm|nn)$/.test(stem)) {
    const short = stem.slice(0, -1);
    return [present, short + (voiceless ? 'te' : 'de'), short + 't', stem]; // glömma → glömde, glömt
  }
  return [present, stem + (voiceless ? 'te' : 'de'), stem + 't', stem];
}

export function conjugate(verb: string): VerbTables {
  const entry = VERBS.find(([item]) => item === verb);
  const meaning = entry?.[1] ?? '';
  const [present, past, supine, imperative] = STRONG[verb] ?? weak(verb, entry?.[2] ?? 1);
  const everyone: [string, string] = ['jag / du / han / hon / vi / ni / de', ''];
  const one = (form: string): [string, string][] => [[everyone[0], form]];
  const modal = ['kunna', 'ska', 'vilja', 'måste', 'finnas', 'minnas', 'hoppas', 'lyckas'].includes(verb);
  const tenses: VerbTense[] = [
    { name: 'Presens', hint: 'present', rows: one(present) },
    { name: 'Preteritum', hint: 'simple past', rows: one(past) },
    { name: 'Perfekt', hint: 'has done', rows: one(`har ${supine}`) },
    { name: 'Pluskvamperfekt', hint: 'had done', rows: one(`hade ${supine}`) },
    { name: 'Futurum', hint: 'will', rows: [[everyone[0], `ska ${verb}`], [everyone[0] + ' (forecast)', `kommer att ${verb}`]] },
    { name: 'Futurum exaktum', hint: 'will have done', rows: one(`ska ha ${supine}`) },
    { name: 'Konditionalis', hint: 'would', rows: one(`skulle ${verb}`) },
    { name: 'Konditionalis perfekt', hint: 'would have done', rows: one(`skulle ha ${supine}`) },
  ];
  if (!modal && imperative) tenses.push({ name: 'Imperativ', hint: 'commands', rows: [['du / ni', `${imperative[0].toUpperCase()}${imperative.slice(1)}!`]] });
  return {
    infinitive: verb === 'måste' ? 'måste' : `att ${verb}`,
    meaning,
    extra: [['Supinum', supine], ['Presens particip', verb.endsWith('a') ? verb + 'nde' : verb + 'ende']],
    tenses,
  };
}

export const swedishVerbs: VerbBook = {
  verbs: VERBS.map(([verb, meaning]) => [verb, meaning]),
  conjugate,
  ambiguous: ['var', 'satt', 'kom', 'sov', 'bar', 'fall', 'lag', 'tro', 'sitt', 'stod', 'håll', 'gav', 'vet', 'sa', 'le', 'se', 'ge'],
};
