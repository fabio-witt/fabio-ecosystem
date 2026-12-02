import type { VerbBook, VerbTables, VerbTense } from './types';

// European Portuguese (like the course): the 200 most used verbs with every
// tense. Regular -ar, -er and -ir verbs follow their pattern with the spelling
// rules (fiquei, comecei, conheço, protejo); stem changes and irregular verbs
// list the forms that differ. Vós is left out, as in everyday speech.

const PERSONS = ['eu', 'tu', 'ele / ela / você', 'nós', 'eles / elas / vocês'];

/** [infinitive, meaning]. Most frequent first. */
const LIST: [string, string][] = [
  ['ser', 'to be'], ['estar', 'to be (state, place)'], ['ter', 'to have'], ['haver', 'there to be, to have'], ['fazer', 'to do, to make'],
  ['poder', 'can, to be able'], ['dizer', 'to say, to tell'], ['ir', 'to go'], ['ver', 'to see'], ['dar', 'to give'],
  ['saber', 'to know (facts)'], ['querer', 'to want'], ['ficar', 'to stay, to become'], ['dever', 'must, to owe'], ['passar', 'to pass, to spend'],
  ['vir', 'to come'], ['falar', 'to speak'], ['achar', 'to find, to think'], ['deixar', 'to leave, to let'], ['chegar', 'to arrive'],
  ['levar', 'to take, to carry'], ['começar', 'to begin'], ['pensar', 'to think'], ['conhecer', 'to know (people, places)'], ['viver', 'to live'],
  ['sentir', 'to feel'], ['tornar', 'to turn, to become'], ['trazer', 'to bring'], ['encontrar', 'to find, to meet'], ['chamar', 'to call'],
  ['continuar', 'to continue'], ['pôr', 'to put'], ['olhar', 'to look'], ['parecer', 'to seem'], ['acabar', 'to finish'],
  ['perguntar', 'to ask'], ['entrar', 'to enter'], ['sair', 'to go out'], ['voltar', 'to come back'], ['trabalhar', 'to work'],
  ['ouvir', 'to hear'], ['escrever', 'to write'], ['ler', 'to read'], ['esperar', 'to wait, to hope'], ['perder', 'to lose'],
  ['tomar', 'to take, to drink'], ['pedir', 'to ask for, to order'], ['gostar', 'to like'], ['precisar', 'to need'], ['receber', 'to receive'],
  ['lembrar', 'to remember'], ['entender', 'to understand'], ['morrer', 'to die'], ['nascer', 'to be born'], ['abrir', 'to open'],
  ['fechar', 'to close'], ['comer', 'to eat'], ['beber', 'to drink'], ['dormir', 'to sleep'], ['correr', 'to run'],
  ['comprar', 'to buy'], ['vender', 'to sell'], ['pagar', 'to pay'], ['ganhar', 'to win, to earn'], ['gastar', 'to spend'],
  ['aprender', 'to learn'], ['ensinar', 'to teach'], ['estudar', 'to study'], ['ajudar', 'to help'], ['usar', 'to use'],
  ['mudar', 'to change, to move'], ['mostrar', 'to show'], ['explicar', 'to explain'], ['contar', 'to tell, to count'], ['responder', 'to answer'],
  ['seguir', 'to follow'], ['servir', 'to serve'], ['preferir', 'to prefer'], ['repetir', 'to repeat'], ['vestir', 'to dress'],
  ['mentir', 'to lie'], ['subir', 'to go up'], ['fugir', 'to flee'], ['construir', 'to build'], ['destruir', 'to destroy'],
  ['incluir', 'to include'], ['cair', 'to fall'], ['rir', 'to laugh'], ['sorrir', 'to smile'], ['valer', 'to be worth'],
  ['caber', 'to fit'], ['crer', 'to believe'], ['medir', 'to measure'], ['cobrir', 'to cover'], ['descobrir', 'to discover'],
  ['jogar', 'to play (games)'], ['tocar', 'to touch, to play (music)'], ['cantar', 'to sing'], ['dançar', 'to dance'], ['nadar', 'to swim'],
  ['andar', 'to walk'], ['viajar', 'to travel'], ['cozinhar', 'to cook'], ['limpar', 'to clean'], ['lavar', 'to wash'],
  ['preparar', 'to prepare'], ['morar', 'to live (somewhere)'], ['escutar', 'to listen'], ['acordar', 'to wake up'], ['levantar', 'to lift, to get up'],
  ['deitar', 'to lie down'], ['sentar', 'to sit'], ['descansar', 'to rest'], ['chorar', 'to cry'], ['gritar', 'to shout'],
  ['amar', 'to love'], ['odiar', 'to hate'], ['beijar', 'to kiss'], ['abraçar', 'to hug'], ['casar', 'to marry'],
  ['convidar', 'to invite'], ['visitar', 'to visit'], ['telefonar', 'to phone'], ['enviar', 'to send'], ['mandar', 'to send, to order'],
  ['partir', 'to leave, to break'], ['decidir', 'to decide'], ['permitir', 'to allow'], ['existir', 'to exist'], ['assistir', 'to watch, to attend'],
  ['resistir', 'to resist'], ['insistir', 'to insist'], ['dividir', 'to divide, to share'], ['discutir', 'to discuss'], ['unir', 'to unite'],
  ['produzir', 'to produce'], ['traduzir', 'to translate'], ['conduzir', 'to drive'], ['reduzir', 'to reduce'], ['proteger', 'to protect'],
  ['escolher', 'to choose'], ['crescer', 'to grow'], ['oferecer', 'to offer'], ['aparecer', 'to appear'], ['esquecer', 'to forget'],
  ['agradecer', 'to thank'], ['acontecer', 'to happen'], ['pertencer', 'to belong'], ['merecer', 'to deserve'], ['obedecer', 'to obey'],
  ['correr_', ''], ['mover', 'to move'], ['resolver', 'to solve'], ['devolver', 'to give back'], ['envolver', 'to involve'],
  ['sofrer', 'to suffer'], ['beber_', ''], ['chover', 'to rain'], ['nevar', 'to snow'], ['custar', 'to cost'],
  ['durar', 'to last'], ['tentar', 'to try'], ['experimentar', 'to try (out)'], ['provar', 'to taste, to prove'], ['aceitar', 'to accept'],
  ['recusar', 'to refuse'], ['evitar', 'to avoid'], ['parar', 'to stop'], ['conduzir_', ''], ['guiar', 'to guide'],
  ['virar', 'to turn'], ['atravessar', 'to cross'], ['procurar', 'to look for'], ['buscar', 'to fetch'], ['carregar', 'to carry, to charge'],
  ['empurrar', 'to push'], ['puxar', 'to pull'], ['atirar', 'to throw'], ['apanhar', 'to catch, to pick up'], ['guardar', 'to keep'],
  ['marcar', 'to book, to mark'], ['reservar', 'to reserve'], ['alugar', 'to rent'], ['desenhar', 'to draw'], ['pintar', 'to paint'],
  ['fumar', 'to smoke'], ['sonhar', 'to dream'], ['voar', 'to fly'], ['nadar_', ''], ['saltar', 'to jump'],
  ['cumprimentar', 'to greet'], ['desculpar', 'to excuse'], ['celebrar', 'to celebrate'], ['festejar', 'to celebrate'], ['partilhar', 'to share'],
  ['criar', 'to create'], ['formar', 'to form'], ['realizar', 'to carry out'], ['organizar', 'to organise'], ['utilizar', 'to use'],
  ['desejar', 'to wish'], ['imaginar', 'to imagine'], ['notar', 'to notice'], ['reparar', 'to notice, to repair'], ['corrigir', 'to correct'],
  ['dirigir', 'to direct, to drive'], ['exigir', 'to demand'], ['fingir', 'to pretend'], ['atingir', 'to reach'], ['conseguir', 'to manage, to get'],
  ['perseguir', 'to chase'], ['divertir', 'to amuse'], ['advertir', 'to warn'], ['convidar_', ''], ['tossir', 'to cough'],
];

const VERBS = LIST.filter(([verb]) => !verb.endsWith('_')).slice(0, 200);

type Irregular = {
  present?: string[]; perfect?: string[]; imperfect?: string[]; future?: string; subjunctive?: string[];
  participle?: string; gerund?: string; imperative?: [tu: string];
};

const IRREGULAR: Record<string, Irregular> = {
  ser: {
    present: ['sou', 'és', 'é', 'somos', 'são'], perfect: ['fui', 'foste', 'foi', 'fomos', 'foram'],
    imperfect: ['era', 'eras', 'era', 'éramos', 'eram'], subjunctive: ['seja', 'sejas', 'seja', 'sejamos', 'sejam'],
    imperative: ['sê'],
  },
  estar: {
    present: ['estou', 'estás', 'está', 'estamos', 'estão'], perfect: ['estive', 'estiveste', 'esteve', 'estivemos', 'estiveram'],
    subjunctive: ['esteja', 'estejas', 'esteja', 'estejamos', 'estejam'],
  },
  ter: {
    present: ['tenho', 'tens', 'tem', 'temos', 'têm'], perfect: ['tive', 'tiveste', 'teve', 'tivemos', 'tiveram'],
    imperfect: ['tinha', 'tinhas', 'tinha', 'tínhamos', 'tinham'], imperative: ['tem'],
  },
  haver: {
    present: ['hei', 'hás', 'há', 'havemos', 'hão'], perfect: ['houve', 'houveste', 'houve', 'houvemos', 'houveram'],
    subjunctive: ['haja', 'hajas', 'haja', 'hajamos', 'hajam'],
  },
  ir: {
    present: ['vou', 'vais', 'vai', 'vamos', 'vão'], perfect: ['fui', 'foste', 'foi', 'fomos', 'foram'],
    imperfect: ['ia', 'ias', 'ia', 'íamos', 'iam'], subjunctive: ['vá', 'vás', 'vá', 'vamos', 'vão'], imperative: ['vai'],
  },
  vir: {
    present: ['venho', 'vens', 'vem', 'vimos', 'vêm'], perfect: ['vim', 'vieste', 'veio', 'viemos', 'vieram'],
    imperfect: ['vinha', 'vinhas', 'vinha', 'vínhamos', 'vinham'], participle: 'vindo', gerund: 'vindo', imperative: ['vem'],
  },
  fazer: {
    present: ['faço', 'fazes', 'faz', 'fazemos', 'fazem'], perfect: ['fiz', 'fizeste', 'fez', 'fizemos', 'fizeram'],
    future: 'far', participle: 'feito', imperative: ['faz'],
  },
  dizer: {
    present: ['digo', 'dizes', 'diz', 'dizemos', 'dizem'], perfect: ['disse', 'disseste', 'disse', 'dissemos', 'disseram'],
    future: 'dir', participle: 'dito', imperative: ['diz'],
  },
  trazer: {
    present: ['trago', 'trazes', 'traz', 'trazemos', 'trazem'], perfect: ['trouxe', 'trouxeste', 'trouxe', 'trouxemos', 'trouxeram'],
    future: 'trar', imperative: ['traz'],
  },
  poder: {
    present: ['posso', 'podes', 'pode', 'podemos', 'podem'], perfect: ['pude', 'pudeste', 'pôde', 'pudemos', 'puderam'],
  },
  querer: {
    present: ['quero', 'queres', 'quer', 'queremos', 'querem'], perfect: ['quis', 'quiseste', 'quis', 'quisemos', 'quiseram'],
    subjunctive: ['queira', 'queiras', 'queira', 'queiramos', 'queiram'],
  },
  saber: {
    present: ['sei', 'sabes', 'sabe', 'sabemos', 'sabem'], perfect: ['soube', 'soubeste', 'soube', 'soubemos', 'souberam'],
    subjunctive: ['saiba', 'saibas', 'saiba', 'saibamos', 'saibam'],
  },
  dar: {
    present: ['dou', 'dás', 'dá', 'damos', 'dão'], perfect: ['dei', 'deste', 'deu', 'demos', 'deram'],
    subjunctive: ['dê', 'dês', 'dê', 'demos', 'deem'],
  },
  ver: {
    present: ['vejo', 'vês', 'vê', 'vemos', 'veem'], perfect: ['vi', 'viste', 'viu', 'vimos', 'viram'], participle: 'visto',
  },
  pôr: {
    present: ['ponho', 'pões', 'põe', 'pomos', 'põem'], perfect: ['pus', 'puseste', 'pôs', 'pusemos', 'puseram'],
    imperfect: ['punha', 'punhas', 'punha', 'púnhamos', 'punham'], future: 'por', participle: 'posto', gerund: 'pondo', imperative: ['põe'],
  },
  ler: { present: ['leio', 'lês', 'lê', 'lemos', 'leem'] },
  crer: { present: ['creio', 'crês', 'crê', 'cremos', 'creem'] },
  ouvir: { present: ['ouço', 'ouves', 'ouve', 'ouvimos', 'ouvem'] },
  pedir: { present: ['peço', 'pedes', 'pede', 'pedimos', 'pedem'] },
  medir: { present: ['meço', 'medes', 'mede', 'medimos', 'medem'] },
  perder: { present: ['perco', 'perdes', 'perde', 'perdemos', 'perdem'] },
  valer: { present: ['valho', 'vales', 'vale', 'valemos', 'valem'] },
  caber: {
    present: ['caibo', 'cabes', 'cabe', 'cabemos', 'cabem'], perfect: ['coube', 'coubeste', 'coube', 'coubemos', 'couberam'],
  },
  rir: { present: ['rio', 'ris', 'ri', 'rimos', 'riem'] },
  sorrir: { present: ['sorrio', 'sorris', 'sorri', 'sorrimos', 'sorriem'] },
};

/** -ir verbs whose stem vowel changes: [eu, tu/ele/eles]. */
const STEM_CHANGE: Record<string, [first: string, others?: string]> = {
  sentir: ['sint'], preferir: ['prefir'], repetir: ['repit'], vestir: ['vist'], mentir: ['mint'], servir: ['sirv'],
  seguir: ['sig'], conseguir: ['consig'], perseguir: ['persig'], divertir: ['divirt'], advertir: ['advirt'],
  dormir: ['durm'], cobrir: ['cubr'], descobrir: ['descubr'], tossir: ['tuss', 'toss'],
  subir: ['sub', 'sob'], fugir: ['fuj', 'fog'],
};

const PARTICIPLE: Record<string, string> = {
  abrir: 'aberto', escrever: 'escrito', cobrir: 'coberto', descobrir: 'descoberto', pagar: 'pago', ganhar: 'ganho', gastar: 'gasto',
};

// ---- Spelling ----------------------------------------------------------------

/** Before e: fic → fiqu, pag → pagu, começ → comec. */
function beforeE(stem: string) {
  if (stem.endsWith('c')) return stem.slice(0, -1) + 'qu';
  if (stem.endsWith('g')) return stem + 'u';
  if (stem.endsWith('ç')) return stem.slice(0, -1) + 'c';
  return stem;
}

/** Before a / o: conhec → conheç, proteg → protej, segu → seg. */
function beforeA(stem: string) {
  if (stem.endsWith('gu')) return stem.slice(0, -1);
  if (stem.endsWith('c')) return stem.slice(0, -1) + 'ç';
  if (stem.endsWith('g')) return stem.slice(0, -1) + 'j';
  return stem;
}


type Forms = {
  present: string[]; perfect: string[]; imperfect: string[]; future: string[]; conditional: string[];
  subjunctive: string[]; subjImperfect: string[]; subjFuture: string[]; personal: string[];
  imperative: string[]; participle: string; gerund: string;
};

function formsFor(verb: string): Forms {
  const irregular = IRREGULAR[verb] ?? {};
  const type = verb === 'pôr' ? 'er' : verb.slice(-2) as 'ar' | 'er' | 'ir';
  const stem = verb === 'pôr' ? 'p' : verb.slice(0, -2);
  const uir = /[^gq]uir$/.test(verb);
  const vowelStem = /a$/.test(stem); // sair, cair
  const hiatus = vowelStem || uir; // saí, construí

  // Present.
  const change = STEM_CHANGE[verb];
  let present = irregular.present;
  if (!present) {
    if (type === 'ar') present = ['o', 'as', 'a', 'amos', 'am'].map((ending) => stem + ending);
    else if (uir) {
      const strong = verb === 'construir' || verb === 'destruir';
      present = [stem + 'o', stem + (strong ? 'óis' : 'is'), stem + (strong ? 'ói' : 'i'), stem + 'ímos', stem + (strong ? 'oem' : 'em')]
        .map((form) => (strong ? form.replace(/u(óis|ói|oem)$/, '$1') : form));
    } else if (vowelStem) present = [stem + 'io', stem + 'is', stem + 'i', stem + 'ímos', stem + 'em'];
    else {
      const ends = type === 'er' ? ['o', 'es', 'e', 'emos', 'em'] : ['o', 'es', 'e', 'imos', 'em'];
      present = ends.map((ending, index) => {
        if (index === 0) return (change ? change[0] : beforeA(stem)) + ending;
        if (change?.[1] && index !== 3) return change[1] + ending;
        return (verb.endsWith('guir') ? stem : stem) + ending;
      });
    }
  }

  // Preterite.
  const perfect = irregular.perfect ?? (type === 'ar'
    ? ['ei', 'aste', 'ou', 'ámos', 'aram'].map((ending, index) => (index === 0 ? beforeE(stem) : stem) + ending)
    : type === 'er' ? ['i', 'este', 'eu', 'emos', 'eram'].map((ending) => stem + ending)
      : hiatus ? ['í', 'íste', 'iu', 'ímos', 'íram'].map((ending) => stem + ending)
        : ['i', 'iste', 'iu', 'imos', 'iram'].map((ending) => stem + ending));

  // Imperfect.
  const imperfect = irregular.imperfect ?? (type === 'ar'
    ? ['ava', 'avas', 'ava', 'ávamos', 'avam'].map((ending) => stem + ending)
    : ['ia', 'ias', 'ia', 'íamos', 'iam'].map((ending) => stem + (vowelStem || uir ? ending.replace(/^i/, 'í') : ending)));

  // Future and conditional.
  const futureStem = irregular.future ?? verb.replace('ô', 'o');
  const future = ['ei', 'ás', 'á', 'emos', 'ão'].map((ending) => futureStem + ending);
  const conditional = ['ia', 'ias', 'ia', 'íamos', 'iam'].map((ending) => futureStem + ending);

  // Present subjunctive: from the eu form (faço → faça).
  const euStem = present[0].replace(/o$/, '');
  const subjunctive = irregular.subjunctive ?? (type === 'ar'
    ? ['e', 'es', 'e', 'emos', 'em'].map((ending) => beforeE(stem) + ending)
    : ['a', 'as', 'a', 'amos', 'am'].map((ending) => (uir ? stem : euStem) + ending));

  // Imperfect and future subjunctive: from the 3rd plural preterite (falaram → falasse, falar).
  const third = perfect[4].replace(/am$/, '');
  const pastStem = third.slice(0, -1);
  const regularEr = type === 'er' && !irregular.perfect;
  const accented = /[áéíóúâêô]/.test(pastStem) ? pastStem : pastStem.replace(/([aeio])([^aeio]*)$/, (_, vowel: string, rest: string) =>
    ({ a: 'á', i: 'í', o: 'ô', e: regularEr ? 'ê' : 'é' } as Record<string, string>)[vowel] + rest);
  const subjImperfect = ['sse', 'sses', 'sse', 'ssemos', 'ssem'].map((ending, index) => (index === 3 ? accented : pastStem) + ending);
  const plain = third.replace('í', 'i');
  const subjFuture = [plain, third + 'es', plain, plain + 'mos', third + 'em'];
  const personal = [verb, verb + 'es', verb, verb + 'mos', verb + 'em'].map((form) => form.replace('pôres', 'pores').replace('pômos', 'pormos').replace('pôem', 'porem'));

  const participle = irregular.participle ?? PARTICIPLE[verb]
    ?? (type === 'ar' ? stem + 'ado' : hiatus ? stem + 'ído' : stem + 'ido');
  const gerund = irregular.gerund ?? verb.replace(/r$/, 'ndo');
  const tu = irregular.imperative?.[0] ?? present[2];
  const imperative = [tu, subjunctive[2], subjunctive[3], subjunctive[4]];

  return { present, perfect, imperfect, future, conditional, subjunctive, subjImperfect, subjFuture, personal, imperative, participle, gerund };
}

// ---- Tables ------------------------------------------------------------------

const TER = {
  present: ['tenho', 'tens', 'tem', 'temos', 'têm'], imperfect: ['tinha', 'tinhas', 'tinha', 'tínhamos', 'tinham'],
  future: ['terei', 'terás', 'terá', 'teremos', 'terão'], conditional: ['teria', 'terias', 'teria', 'teríamos', 'teriam'],
  subjunctive: ['tenha', 'tenhas', 'tenha', 'tenhamos', 'tenham'], subjImperfect: ['tivesse', 'tivesses', 'tivesse', 'tivéssemos', 'tivessem'],
  subjFuture: ['tiver', 'tiveres', 'tiver', 'tivermos', 'tiverem'],
};

export function conjugate(verb: string): VerbTables {
  const meaning = VERBS.find(([item]) => item === verb)?.[1] ?? '';
  const forms = formsFor(verb);
  const rows = (list: string[], prefix = '') => list.map((form, index): [string, string] => [PERSONS[index], prefix + form]);
  const compound = (aux: string[], prefix = '') => aux.map((form, index): [string, string] => [PERSONS[index], `${prefix}${form} ${forms.participle}`]);
  const tenses: VerbTense[] = [
    { name: 'Presente', hint: 'present', rows: rows(forms.present) },
    { name: 'Pretérito perfeito', hint: 'simple past (finished)', rows: rows(forms.perfect) },
    { name: 'Pretérito imperfeito', hint: 'used to / was doing', rows: rows(forms.imperfect) },
    { name: 'Pretérito perfeito composto', hint: 'have been doing (lately)', rows: compound(TER.present) },
    { name: 'Mais-que-perfeito', hint: 'had done', rows: compound(TER.imperfect) },
    { name: 'Futuro', hint: 'will', rows: rows(forms.future) },
    { name: 'Futuro perfeito', hint: 'will have done', rows: compound(TER.future) },
    { name: 'Condicional', hint: 'would', rows: rows(forms.conditional) },
    { name: 'Condicional perfeito', hint: 'would have done', rows: compound(TER.conditional) },
    { name: 'Presente do conjuntivo', hint: 'that … (wishes, doubts)', rows: rows(forms.subjunctive, 'que ') },
    { name: 'Pretérito perfeito do conjuntivo', hint: 'that … has done', rows: compound(TER.subjunctive, 'que ') },
    { name: 'Imperfeito do conjuntivo', hint: 'if I did, that I did', rows: rows(forms.subjImperfect, 'se ') },
    { name: 'Mais-que-perfeito do conjuntivo', hint: 'if I had done', rows: compound(TER.subjImperfect, 'se ') },
    { name: 'Futuro do conjuntivo', hint: 'when / if … (future)', rows: rows(forms.subjFuture, 'quando ') },
    { name: 'Infinitivo pessoal', hint: 'for me to …, for you to …', rows: rows(forms.personal, 'para ') },
    { name: 'Imperativo', hint: 'commands', rows: forms.imperative.map((form, index): [string, string] => [['tu', 'você', 'nós', 'vocês'][index], `${form}!`]) },
    { name: 'Imperativo negativo', hint: 'don’t …', rows: [forms.subjunctive[1], forms.subjunctive[2], forms.subjunctive[3], forms.subjunctive[4]].map((form, index): [string, string] => [['tu', 'você', 'nós', 'vocês'][index], `não ${form}`]) },
  ];
  return {
    infinitive: verb,
    meaning,
    extra: [['Gerúndio', forms.gerund], ['Particípio', forms.participle]],
    tenses,
  };
}

export const portugueseVerbs: VerbBook = {
  verbs: VERBS,
  conjugate,
  ambiguous: ['como', 'para', 'casa', 'entre', 'sobre', 'canto', 'jogo', 'conta', 'olho', 'livro', 'passo', 'volta', 'sai', 'vale', 'parte', 'falta'],
};
