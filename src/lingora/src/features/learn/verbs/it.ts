import type { VerbBook, VerbTables, VerbTense } from './types';

// Italian: the 200 most used verbs with every tense. Regular -are, -ere and
// -ire (also -isc- like finire) follow their pattern with the spelling rules
// (cerchi, paghi, mangi); irregular verbs list the forms that differ.

const PERSONS = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];

/** [infinitive, meaning]. Most frequent first. */
const LIST: [string, string][] = [
  ['essere', 'to be'], ['avere', 'to have'], ['fare', 'to do, to make'], ['dire', 'to say, to tell'], ['potere', 'can, to be able'],
  ['volere', 'to want'], ['andare', 'to go'], ['vedere', 'to see'], ['dovere', 'must, to have to'], ['sapere', 'to know (facts)'],
  ['dare', 'to give'], ['stare', 'to stay, to be'], ['venire', 'to come'], ['parlare', 'to speak'], ['trovare', 'to find'],
  ['sentire', 'to hear, to feel'], ['lasciare', 'to leave, to let'], ['prendere', 'to take'], ['guardare', 'to look at'], ['mettere', 'to put'],
  ['pensare', 'to think'], ['passare', 'to pass, to spend'], ['credere', 'to believe'], ['portare', 'to bring, to carry'], ['parere', 'to seem'],
  ['tenere', 'to hold, to keep'], ['conoscere', 'to know (people, places)'], ['rimanere', 'to stay, to remain'], ['chiamare', 'to call'], ['diventare', 'to become'],
  ['lavorare', 'to work'], ['chiedere', 'to ask'], ['arrivare', 'to arrive'], ['uscire', 'to go out'], ['entrare', 'to enter'],
  ['tornare', 'to return'], ['cercare', 'to look for'], ['capire', 'to understand'], ['scrivere', 'to write'], ['leggere', 'to read'],
  ['aspettare', 'to wait'], ['vivere', 'to live'], ['cominciare', 'to begin'], ['finire', 'to finish'], ['perdere', 'to lose'],
  ['aprire', 'to open'], ['chiudere', 'to close'], ['rispondere', 'to answer'], ['morire', 'to die'], ['nascere', 'to be born'],
  ['decidere', 'to decide'], ['vincere', 'to win'], ['piacere', 'to please (to like)'], ['mangiare', 'to eat'], ['bere', 'to drink'],
  ['dormire', 'to sleep'], ['correre', 'to run'], ['comprare', 'to buy'], ['pagare', 'to pay'], ['vendere', 'to sell'],
  ['imparare', 'to learn'], ['insegnare', 'to teach'], ['studiare', 'to study'], ['ascoltare', 'to listen'], ['abitare', 'to live (somewhere)'],
  ['giocare', 'to play'], ['cantare', 'to sing'], ['ballare', 'to dance'], ['nuotare', 'to swim'], ['camminare', 'to walk'],
  ['viaggiare', 'to travel'], ['cucinare', 'to cook'], ['pulire', 'to clean'], ['lavare', 'to wash'], ['preparare', 'to prepare'],
  ['preferire', 'to prefer'], ['spedire', 'to send'], ['costruire', 'to build'], ['servire', 'to serve, to be needed'], ['seguire', 'to follow'],
  ['partire', 'to leave'], ['offrire', 'to offer'], ['soffrire', 'to suffer'], ['coprire', 'to cover'], ['scoprire', 'to discover'],
  ['salire', 'to go up'], ['scendere', 'to go down'], ['cadere', 'to fall'], ['scegliere', 'to choose'], ['togliere', 'to take off'],
  ['spegnere', 'to switch off'], ['accendere', 'to switch on'], ['spendere', 'to spend'], ['ridere', 'to laugh'], ['sorridere', 'to smile'],
  ['piangere', 'to cry'], ['muovere', 'to move'], ['rompere', 'to break'], ['crescere', 'to grow'], ['tradurre', 'to translate'],
  ['produrre', 'to produce'], ['condurre', 'to lead'], ['discutere', 'to discuss'], ['succedere', 'to happen'], ['sembrare', 'to seem'],
  ['restare', 'to stay'], ['continuare', 'to continue'], ['cambiare', 'to change'], ['usare', 'to use'], ['mostrare', 'to show'],
  ['spiegare', 'to explain'], ['ricordare', 'to remember'], ['dimenticare', 'to forget'], ['incontrare', 'to meet'], ['aiutare', 'to help'],
  ['amare', 'to love'], ['sperare', 'to hope'], ['provare', 'to try'], ['tentare', 'to attempt'], ['riuscire', 'to manage, to succeed'],
  ['ottenere', 'to obtain'], ['mantenere', 'to keep'], ['ricevere', 'to receive'], ['permettere', 'to allow'], ['promettere', 'to promise'],
  ['riconoscere', 'to recognise'], ['apparire', 'to appear'], ['sedere', 'to sit'], ['valere', 'to be worth'], ['porre', 'to put, to place'],
  ['proporre', 'to propose'], ['supporre', 'to suppose'], ['dipendere', 'to depend'], ['difendere', 'to defend'], ['descrivere', 'to describe'],
  ['raccontare', 'to tell'], ['mandare', 'to send'], ['toccare', 'to touch'], ['ordinare', 'to order'], ['prenotare', 'to book'],
  ['visitare', 'to visit'], ['guidare', 'to drive'], ['fermare', 'to stop'], ['girare', 'to turn'], ['salutare', 'to greet'],
  ['baciare', 'to kiss'], ['abbracciare', 'to hug'], ['invitare', 'to invite'], ['festeggiare', 'to celebrate'], ['riposare', 'to rest'],
  ['svegliare', 'to wake'], ['alzare', 'to raise'], ['vestire', 'to dress'], ['divertire', 'to amuse'], ['annoiare', 'to bore'],
  ['arrabbiare', 'to anger'], ['sognare', 'to dream'], ['volare', 'to fly'], ['nevicare', 'to snow'], ['piovere', 'to rain'],
  ['costare', 'to cost'], ['durare', 'to last'], ['mancare', 'to miss, to lack'], ['bastare', 'to be enough'], ['bisognare', 'to be necessary'],
  ['accettare', 'to accept'], ['rifiutare', 'to refuse'], ['scusare', 'to excuse'], ['ringraziare', 'to thank'], ['augurare', 'to wish'],
  ['regalare', 'to give (a gift)'], ['prestare', 'to lend'], ['tirare', 'to pull'], ['spingere', 'to push'], ['gettare', 'to throw'],
  ['riempire', 'to fill'], ['suonare', 'to play (instrument), to ring'], ['disegnare', 'to draw'], ['dipingere', 'to paint'], ['fumare', 'to smoke'],
  ['sciare', 'to ski'], ['affittare', 'to rent'], ['nascondere', 'to hide'], ['proteggere', 'to protect'], ['correggere', 'to correct'],
  ['esprimere', 'to express'], ['raggiungere', 'to reach'], ['aggiungere', 'to add'], ['convincere', 'to convince'], ['dividere', 'to divide'],
  ['uccidere', 'to kill'], ['distruggere', 'to destroy'], ['riflettere', 'to reflect'], ['assumere', 'to hire, to assume'], ['interrompere', 'to interrupt'],
  ['telefonare', 'to phone'], ['tagliare', 'to cut'], ['sposare', 'to marry'], ['pregare', 'to pray, to ask'], ['lanciare', 'to throw, to launch'],
];

const VERBS = LIST.slice(0, 200);

/** Compound tenses with essere. */
const ESSERE = new Set(['essere', 'andare', 'venire', 'stare', 'rimanere', 'diventare', 'arrivare', 'uscire', 'entrare', 'tornare',
  'morire', 'nascere', 'piacere', 'partire', 'salire', 'scendere', 'cadere', 'succedere', 'sembrare', 'restare', 'riuscire',
  'apparire', 'costare', 'durare', 'mancare', 'bastare', 'parere', 'crescere', 'dipendere', 'bisognare']);

/** -ire verbs with -isc- (finisco). */
const ISC = new Set(['capire', 'finire', 'pulire', 'preferire', 'spedire', 'costruire', 'riempire']);

type Irregular = {
  present?: string[]; imperfectStem?: string; future?: string; remoto?: string[] | [strong: string];
  subjunctive?: string[]; subjImperfectStem?: string; participle?: string; gerund?: string; imperative?: string[];
};

const IRREGULAR: Record<string, Irregular> = {
  essere: {
    present: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], imperfectStem: 'er', future: 'sar',
    remoto: ['fui', 'fosti', 'fu', 'fummo', 'foste', 'furono'], subjunctive: ['sia', 'sia', 'sia', 'siamo', 'siate', 'siano'],
    subjImperfectStem: 'fo', participle: 'stato', imperative: ['sii', 'sia', 'siamo', 'siate', 'siano'],
  },
  avere: {
    present: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], future: 'avr', remoto: ['ebb'],
    subjunctive: ['abbia', 'abbia', 'abbia', 'abbiamo', 'abbiate', 'abbiano'], imperative: ['abbi', 'abbia', 'abbiamo', 'abbiate', 'abbiano'],
  },
  fare: {
    present: ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], imperfectStem: 'fac', future: 'far', remoto: ['fec'],
    subjImperfectStem: 'face', participle: 'fatto', gerund: 'facendo', imperative: ['fai', 'faccia', 'facciamo', 'fate', 'facciano'],
  },
  dire: {
    present: ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], imperfectStem: 'dic', future: 'dir', remoto: ['diss'],
    subjImperfectStem: 'dice', participle: 'detto', gerund: 'dicendo', imperative: ['di’', 'dica', 'diciamo', 'dite', 'dicano'],
  },
  andare: {
    present: ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], future: 'andr',
    subjunctive: ['vada', 'vada', 'vada', 'andiamo', 'andiate', 'vadano'], imperative: ['vai', 'vada', 'andiamo', 'andate', 'vadano'],
  },
  stare: {
    present: ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], future: 'star', remoto: ['stetti', 'stesti', 'stette', 'stemmo', 'steste', 'stettero'],
    subjunctive: ['stia', 'stia', 'stia', 'stiamo', 'stiate', 'stiano'], subjImperfectStem: 'ste', imperative: ['stai', 'stia', 'stiamo', 'state', 'stiano'],
  },
  dare: {
    present: ['do', 'dai', 'dà', 'diamo', 'date', 'danno'], future: 'dar', remoto: ['diedi', 'desti', 'diede', 'demmo', 'deste', 'diedero'],
    subjunctive: ['dia', 'dia', 'dia', 'diamo', 'diate', 'diano'], subjImperfectStem: 'de', imperative: ['dai', 'dia', 'diamo', 'date', 'diano'],
  },
  potere: { present: ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], future: 'potr' },
  volere: { present: ['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], future: 'vorr', remoto: ['voll'] },
  dovere: {
    present: ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], future: 'dovr',
    subjunctive: ['debba', 'debba', 'debba', 'dobbiamo', 'dobbiate', 'debbano'],
  },
  sapere: {
    present: ['so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno'], future: 'sapr', remoto: ['sepp'],
    subjunctive: ['sappia', 'sappia', 'sappia', 'sappiamo', 'sappiate', 'sappiano'], imperative: ['sappi', 'sappia', 'sappiamo', 'sappiate', 'sappiano'],
  },
  vedere: { future: 'vedr', remoto: ['vid'], participle: 'visto' },
  venire: {
    present: ['vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], future: 'verr', remoto: ['venn'], participle: 'venuto',
  },
  tenere: { present: ['tengo', 'tieni', 'tiene', 'teniamo', 'tenete', 'tengono'], future: 'terr', remoto: ['tenn'] },
  rimanere: { present: ['rimango', 'rimani', 'rimane', 'rimaniamo', 'rimanete', 'rimangono'], future: 'rimarr', remoto: ['rimas'], participle: 'rimasto' },
  uscire: { present: ['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'] },
  bere: {
    present: ['bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'], imperfectStem: 'bev', future: 'berr', remoto: ['bevv'],
    subjImperfectStem: 'beve', participle: 'bevuto', gerund: 'bevendo',
  },
  salire: { present: ['salgo', 'sali', 'sale', 'saliamo', 'salite', 'salgono'] },
  scegliere: { present: ['scelgo', 'scegli', 'sceglie', 'scegliamo', 'scegliete', 'scelgono'], remoto: ['scels'], participle: 'scelto' },
  togliere: { present: ['tolgo', 'togli', 'toglie', 'togliamo', 'togliete', 'tolgono'], remoto: ['tols'], participle: 'tolto' },
  piacere: { present: ['piaccio', 'piaci', 'piace', 'piacciamo', 'piacete', 'piacciono'], remoto: ['piacqu'], participle: 'piaciuto' },
  parere: { present: ['paio', 'pari', 'pare', 'paiamo', 'parete', 'paiono'], future: 'parr', remoto: ['parv'], participle: 'parso' },
  morire: { present: ['muoio', 'muori', 'muore', 'moriamo', 'morite', 'muoiono'], participle: 'morto' },
  sedere: { present: ['siedo', 'siedi', 'siede', 'sediamo', 'sedete', 'siedono'] },
  valere: { present: ['valgo', 'vali', 'vale', 'valiamo', 'valete', 'valgono'], future: 'varr', remoto: ['vals'], participle: 'valso' },
  cadere: { future: 'cadr', remoto: ['cadd'] },
  vivere: { future: 'vivr', remoto: ['viss'], participle: 'vissuto' },
  nascere: { remoto: ['nacqu'], participle: 'nato' },
  conoscere: { remoto: ['conobb'] },
  crescere: { remoto: ['crebb'], participle: 'cresciuto' },
  apparire: { present: ['appaio', 'appari', 'appare', 'appariamo', 'apparite', 'appaiono'], remoto: ['appars'], participle: 'apparso' },
  piovere: { remoto: ['piovv'] },
  rompere: { remoto: ['rupp'], participle: 'rotto' },
  muovere: { remoto: ['moss'], participle: 'mosso' },
  porre: {
    present: ['pongo', 'poni', 'pone', 'poniamo', 'ponete', 'pongono'], imperfectStem: 'pon', future: 'porr', remoto: ['pos'],
    subjImperfectStem: 'pone', participle: 'posto', gerund: 'ponendo',
  },
  riuscire: { present: ['riesco', 'riesci', 'riesce', 'riusciamo', 'riuscite', 'riescono'] },
};

/** Strong past (and participle) of regular-looking -ere verbs: prendere → presi, preso. */
const STRONG: Record<string, [remoto: string, participle: string]> = {
  prendere: ['pres', 'preso'], mettere: ['mis', 'messo'], chiudere: ['chius', 'chiuso'], decidere: ['decis', 'deciso'],
  rispondere: ['rispos', 'risposto'], scrivere: ['scriss', 'scritto'], leggere: ['less', 'letto'], correre: ['cors', 'corso'],
  perdere: ['pers', 'perso'], scendere: ['sces', 'sceso'], chiedere: ['chies', 'chiesto'], ridere: ['ris', 'riso'],
  sorridere: ['sorris', 'sorriso'], spendere: ['spes', 'speso'], accendere: ['acces', 'acceso'], piangere: ['pians', 'pianto'],
  vincere: ['vins', 'vinto'], spegnere: ['spens', 'spento'], discutere: ['discuss', 'discusso'], succedere: ['success', 'successo'],
  dipendere: ['dipes', 'dipeso'], difendere: ['difes', 'difeso'], spingere: ['spins', 'spinto'], dipingere: ['dipins', 'dipinto'],
  nascondere: ['nascos', 'nascosto'], proteggere: ['protess', 'protetto'], correggere: ['corress', 'corretto'],
  esprimere: ['espress', 'espresso'], raggiungere: ['raggiuns', 'raggiunto'], aggiungere: ['aggiuns', 'aggiunto'],
  convincere: ['convins', 'convinto'], dividere: ['divis', 'diviso'], uccidere: ['uccis', 'ucciso'],
  distruggere: ['distruss', 'distrutto'], riflettere: ['rifless', 'riflesso'], assumere: ['assuns', 'assunto'],
  interrompere: ['interrupp', 'interrotto'], tradurre: ['traduss', 'tradotto'], produrre: ['produss', 'prodotto'],
  condurre: ['conduss', 'condotto'],
};

/** Verbs built on another verb. */
const PREFIXED: Record<string, [string, string]> = {
  ottenere: ['ot', 'tenere'], mantenere: ['man', 'tenere'], permettere: ['per', 'mettere'], promettere: ['pro', 'mettere'],
  riconoscere: ['ri', 'conoscere'], proporre: ['pro', 'porre'], supporre: ['sup', 'porre'], descrivere: ['de', 'scrivere'],
  scoprire: ['s', 'coprire'],
};

const CONTRACTED: Record<string, string> = { fare: 'fac', dire: 'dic', porre: 'pon' };

const PARTICIPLE: Record<string, string> = { aprire: 'aperto', coprire: 'coperto', offrire: 'offerto', soffrire: 'sofferto' };

// ---- Regular patterns ---------------------------------------------------------

/** cerc → cerch before e / i; mangi → mang before e / i; studi → stud before i. */
function before(stem: string, ending: string) {
  if (/^[ei]/.test(ending)) {
    if (/[cg]$/.test(stem)) return stem + 'h';
    if (/[cg]i$/.test(stem) || (stem.endsWith('gli') && ending.startsWith('i'))) return stem.slice(0, -1);
    if (stem.endsWith('i') && ending.startsWith('i')) return stem.slice(0, -1);
  }
  return stem;
}

type Forms = {
  present: string[]; imperfect: string[]; remoto: string[]; future: string[]; conditional: string[];
  subjunctive: string[]; subjImperfect: string[]; imperative: string[]; participle: string; gerund: string;
};

function formsFor(verb: string): Forms {
  const prefixed = PREFIXED[verb];
  if (prefixed) {
    const [prefix, base] = prefixed;
    const forms = formsFor(base);
    const add = (list: string[]) => list.map((form) => prefix + form);
    return {
      present: add(forms.present), imperfect: add(forms.imperfect), remoto: add(forms.remoto), future: add(forms.future),
      conditional: add(forms.conditional), subjunctive: add(forms.subjunctive), subjImperfect: add(forms.subjImperfect),
      imperative: add(forms.imperative), participle: prefix + forms.participle, gerund: prefix + forms.gerund,
    };
  }
  const irregular = IRREGULAR[verb] ?? {};
  const urre = verb.endsWith('urre');
  // fare, dire, porre and -urre verbs conjugate like -ere verbs on their old stem (fac-, dic-, pon-, traduc-).
  const contracted = CONTRACTED[verb] ?? (urre ? verb.slice(0, -4) + 'uc' : undefined);
  const type = contracted ? 'ere' : verb.slice(-3) as 'are' | 'ere' | 'ire';
  const stem = contracted ?? verb.slice(0, -3);
  const isc = ISC.has(verb);
  const join = (base: string, ending: string) => (type === 'are' ? before(base, ending) : base) + ending;

  const presentEnds = type === 'are' ? ['o', 'i', 'a', 'iamo', 'ate', 'ano']
    : type === 'ere' ? ['o', 'i', 'e', 'iamo', 'ete', 'ono'] : ['o', 'i', 'e', 'iamo', 'ite', 'ono'];
  const present = irregular.present ?? presentEnds.map((ending, index) =>
    isc && [0, 1, 2, 5].includes(index) ? stem + ['isco', 'isci', 'isce', '', '', 'iscono'][index] : join(stem, ending));

  const vowel = type === 'are' ? 'a' : type === 'ere' ? 'e' : 'i';
  const imperfectStem = irregular.imperfectStem ?? (urre ? stem : stem);
  const imperfect = verb === 'essere' ? ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano']
    : ['vo', 'vi', 'va', 'vamo', 'vate', 'vano'].map((ending) => imperfectStem + (irregular.imperfectStem && verb !== 'essere' ? 'e' : vowel) + ending);

  const strong = STRONG[verb]?.[0] ?? (irregular.remoto?.length === 1 ? irregular.remoto[0] : undefined);
  const regularRemoto = type === 'are' ? ['ai', 'asti', 'ò', 'ammo', 'aste', 'arono']
    : type === 'ere' ? ['ei', 'esti', 'é', 'emmo', 'este', 'erono'] : ['ii', 'isti', 'ì', 'immo', 'iste', 'irono'];
  const softStem = irregular.subjImperfectStem ? irregular.subjImperfectStem.slice(0, -1) : stem;
  let remoto: string[];
  if (irregular.remoto && irregular.remoto.length === 6) remoto = irregular.remoto;
  else if (strong) {
    remoto = regularRemoto.map((ending, index) => index === 0 ? strong + 'i' : index === 2 ? strong + 'e' : index === 5 ? strong + 'ero'
      : (verb === 'avere' ? 'av' : softStem) + ending);
  } else remoto = regularRemoto.map((ending) => join(stem, ending));

  const futureStem = irregular.future ?? (type === 'are' ? before(stem, 'e') + 'er' : urre ? verb.slice(0, -1) : stem + (type === 'ere' ? 'er' : 'ir'));
  const future = ['ò', 'ai', 'à', 'emo', 'ete', 'anno'].map((ending) => futureStem + ending);
  const conditional = ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'].map((ending) => futureStem + ending);

  let subjunctive = irregular.subjunctive;
  if (!subjunctive) {
    const ending = type === 'are' ? 'i' : 'a';
    const ioStem = present[0].replace(/o$/, '');
    const noi = present[3].replace(/iamo$/, '');
    subjunctive = [0, 1, 2, 3, 4, 5].map((index) => {
      if (index === 3) return present[3];
      if (index === 4) return noi + 'iate';
      if (type === 'are') return join(stem, index === 5 ? 'ino' : 'i');
      const base = isc ? stem + 'isc' : ioStem;
      return base + (index === 5 ? ending + 'no' : ending);
    });
  }

  const sivStem = irregular.subjImperfectStem ?? stem + vowel;
  const subjImperfect = ['ssi', 'ssi', 'sse', 'ssimo', 'ste', 'ssero'].map((ending) => sivStem + ending);

  const participle = irregular.participle ?? STRONG[verb]?.[1] ?? PARTICIPLE[verb]
    ?? (urre ? verb.slice(0, -4) + 'otto' : type === 'are' ? stem + 'ato' : type === 'ere' ? stem + 'uto' : stem + 'ito');
  const gerund = irregular.gerund ?? stem + (type === 'are' ? 'ando' : 'endo');
  const tu = type === 'are' ? join(stem, 'a') : present[1];
  const imperative = irregular.imperative ?? [tu, subjunctive[2], present[3], present[4], subjunctive[5]];

  return { present, imperfect, remoto, future, conditional, subjunctive, subjImperfect, imperative, participle, gerund };
}

// ---- Tables ------------------------------------------------------------------

const AVERE_AUX = {
  present: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], imperfect: ['avevo', 'avevi', 'aveva', 'avevamo', 'avevate', 'avevano'],
  remoto: ['ebbi', 'avesti', 'ebbe', 'avemmo', 'aveste', 'ebbero'], future: ['avrò', 'avrai', 'avrà', 'avremo', 'avrete', 'avranno'],
  conditional: ['avrei', 'avresti', 'avrebbe', 'avremmo', 'avreste', 'avrebbero'], subjunctive: ['abbia', 'abbia', 'abbia', 'abbiamo', 'abbiate', 'abbiano'],
  subjImperfect: ['avessi', 'avessi', 'avesse', 'avessimo', 'aveste', 'avessero'],
};
const ESSERE_AUX = {
  present: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], imperfect: ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano'],
  remoto: ['fui', 'fosti', 'fu', 'fummo', 'foste', 'furono'], future: ['sarò', 'sarai', 'sarà', 'saremo', 'sarete', 'saranno'],
  conditional: ['sarei', 'saresti', 'sarebbe', 'saremmo', 'sareste', 'sarebbero'], subjunctive: ['sia', 'sia', 'sia', 'siamo', 'siate', 'siano'],
  subjImperfect: ['fossi', 'fossi', 'fosse', 'fossimo', 'foste', 'fossero'],
};

export function conjugate(verb: string): VerbTables {
  const meaning = VERBS.find(([item]) => item === verb)?.[1] ?? '';
  const forms = formsFor(verb);
  const essere = ESSERE.has(verb);
  const aux = essere ? ESSERE_AUX : AVERE_AUX;
  const pp = (index: number) => (essere ? forms.participle.slice(0, -1) + (index < 3 ? 'o/a' : 'i/e') : forms.participle);
  const rows = (list: string[]) => list.map((form, index): [string, string] => [PERSONS[index], form]);
  const compound = (auxForms: string[]) => auxForms.map((form, index): [string, string] => [PERSONS[index], `${form} ${pp(index)}`]);
  const che = (list: [string, string][]) => list.map(([person, form]): [string, string] => [person, `che ${form}`]);
  const tenses: VerbTense[] = [
    { name: 'Presente', hint: 'present', rows: rows(forms.present) },
    { name: 'Passato prossimo', hint: 'past (has done)', rows: compound(aux.present) },
    { name: 'Imperfetto', hint: 'used to / was doing', rows: rows(forms.imperfect) },
    { name: 'Trapassato prossimo', hint: 'had done', rows: compound(aux.imperfect) },
    { name: 'Passato remoto', hint: 'distant past', rows: rows(forms.remoto) },
    { name: 'Trapassato remoto', hint: 'literary', rows: compound(aux.remoto) },
    { name: 'Futuro semplice', hint: 'will', rows: rows(forms.future) },
    { name: 'Futuro anteriore', hint: 'will have done', rows: compound(aux.future) },
    { name: 'Condizionale presente', hint: 'would', rows: rows(forms.conditional) },
    { name: 'Condizionale passato', hint: 'would have done', rows: compound(aux.conditional) },
    { name: 'Congiuntivo presente', hint: 'that … (wishes, doubts)', rows: che(rows(forms.subjunctive)) },
    { name: 'Congiuntivo passato', hint: 'that … has done', rows: che(compound(aux.subjunctive)) },
    { name: 'Congiuntivo imperfetto', hint: 'if I did, that I did', rows: che(rows(forms.subjImperfect)) },
    { name: 'Congiuntivo trapassato', hint: 'if I had done', rows: che(compound(aux.subjImperfect)) },
    { name: 'Imperativo', hint: 'commands', rows: forms.imperative.map((form, index): [string, string] => [['tu', 'Lei', 'noi', 'voi', 'Loro'][index], `${form}!`]) },
  ];
  return {
    infinitive: verb,
    meaning,
    extra: [['Gerundio', forms.gerund], ['Participio passato', forms.participle], ['Ausiliare', essere ? 'essere' : 'avere']],
    tenses,
  };
}

export const italianVerbs: VerbBook = {
  verbs: VERBS,
  conjugate,
  ambiguous: ['come', 'ancora', 'sale', 'porta', 'parte', 'pare', 'lavoro', 'piano', 'canto', 'ballo', 'volo', 'regalo', 'gioco', 'viaggio', 'studio', 'conto', 'posto', 'corso'],
};
