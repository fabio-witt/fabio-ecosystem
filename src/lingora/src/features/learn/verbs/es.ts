import type { VerbBook, VerbTables, VerbTense } from './types';

// Spanish: the 200 most used verbs with every tense. Regular verbs follow the
// three patterns (-ar, -er, -ir); stem changes, spelling changes and the
// irregular verbs are listed below and applied on top.

const PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ustedes'];

type Change = 'ie' | 'ue' | 'i' | 'ie-i' | 'ue-u' | 'jugar' | 'zco' | 'uir' | 'í' | 'ú';

/** [infinitive, meaning, stem or spelling change]. Most frequent first. */
const LIST: [string, string, Change?][] = [
  ['ser', 'to be'], ['estar', 'to be (state, place)'], ['haber', 'to have (auxiliary)'], ['tener', 'to have'],
  ['hacer', 'to do, to make'], ['poder', 'can, to be able'], ['decir', 'to say, to tell'], ['ir', 'to go'],
  ['ver', 'to see'], ['dar', 'to give'], ['saber', 'to know (facts)'], ['querer', 'to want, to love'],
  ['llegar', 'to arrive'], ['pasar', 'to pass, to happen'], ['deber', 'must, to owe'], ['poner', 'to put'],
  ['parecer', 'to seem', 'zco'], ['quedar', 'to stay, to remain'], ['creer', 'to believe'], ['hablar', 'to speak'],
  ['llevar', 'to carry, to wear'], ['dejar', 'to leave, to let'], ['seguir', 'to follow, to continue', 'i'], ['encontrar', 'to find', 'ue'],
  ['llamar', 'to call'], ['venir', 'to come'], ['pensar', 'to think', 'ie'], ['salir', 'to go out, to leave'],
  ['volver', 'to return', 'ue'], ['tomar', 'to take, to drink'], ['conocer', 'to know (people, places)', 'zco'], ['vivir', 'to live'],
  ['sentir', 'to feel', 'ie-i'], ['tratar', 'to try, to treat'], ['mirar', 'to look'], ['contar', 'to count, to tell', 'ue'],
  ['empezar', 'to begin', 'ie'], ['esperar', 'to wait, to hope'], ['buscar', 'to look for'], ['existir', 'to exist'],
  ['entrar', 'to enter'], ['trabajar', 'to work'], ['escribir', 'to write'], ['perder', 'to lose', 'ie'],
  ['producir', 'to produce'], ['ocurrir', 'to happen'], ['entender', 'to understand', 'ie'], ['pedir', 'to ask for, to order', 'i'],
  ['recibir', 'to receive'], ['recordar', 'to remember', 'ue'], ['terminar', 'to finish'], ['permitir', 'to allow'],
  ['aparecer', 'to appear', 'zco'], ['conseguir', 'to get, to achieve', 'i'], ['comenzar', 'to begin', 'ie'], ['servir', 'to serve', 'i'],
  ['sacar', 'to take out'], ['necesitar', 'to need'], ['mantener', 'to keep, to maintain'], ['resultar', 'to turn out'],
  ['leer', 'to read'], ['caer', 'to fall'], ['cambiar', 'to change'], ['presentar', 'to present, to introduce'],
  ['crear', 'to create'], ['abrir', 'to open'], ['considerar', 'to consider'], ['oír', 'to hear'],
  ['acabar', 'to finish'], ['convertir', 'to convert, to turn into', 'ie-i'], ['ganar', 'to win, to earn'], ['formar', 'to form'],
  ['traer', 'to bring'], ['partir', 'to leave, to split'], ['morir', 'to die', 'ue-u'], ['aceptar', 'to accept'],
  ['realizar', 'to carry out'], ['suponer', 'to suppose'], ['comprender', 'to understand'], ['lograr', 'to achieve'],
  ['explicar', 'to explain'], ['preguntar', 'to ask'], ['tocar', 'to touch, to play (instrument)'], ['reconocer', 'to recognise', 'zco'],
  ['estudiar', 'to study'], ['alcanzar', 'to reach'], ['nacer', 'to be born', 'zco'], ['dirigir', 'to direct'],
  ['correr', 'to run'], ['utilizar', 'to use'], ['pagar', 'to pay'], ['ayudar', 'to help'],
  ['gustar', 'to please (to like)'], ['jugar', 'to play (games, sport)', 'jugar'], ['escuchar', 'to listen'], ['cumplir', 'to fulfil, to turn (age)'],
  ['ofrecer', 'to offer', 'zco'], ['descubrir', 'to discover'], ['levantar', 'to lift, to raise'], ['intentar', 'to try'],
  ['usar', 'to use'], ['decidir', 'to decide'], ['repetir', 'to repeat', 'i'], ['olvidar', 'to forget'],
  ['valer', 'to be worth'], ['comer', 'to eat'], ['mostrar', 'to show', 'ue'], ['ocupar', 'to occupy'],
  ['mover', 'to move', 'ue'], ['continuar', 'to continue', 'ú'], ['suceder', 'to happen'], ['preferir', 'to prefer', 'ie-i'],
  ['acercar', 'to bring closer'], ['dedicar', 'to dedicate'], ['aprender', 'to learn'], ['comprar', 'to buy'],
  ['subir', 'to go up, to upload'], ['dormir', 'to sleep', 'ue-u'], ['evitar', 'to avoid'], ['interesar', 'to interest'],
  ['cerrar', 'to close', 'ie'], ['echar', 'to throw, to pour'], ['sentar', 'to seat', 'ie'], ['responder', 'to answer'],
  ['cortar', 'to cut'], ['desarrollar', 'to develop'], ['conducir', 'to drive'], ['preparar', 'to prepare'],
  ['imaginar', 'to imagine'], ['desear', 'to wish'], ['elegir', 'to choose', 'i'], ['crecer', 'to grow', 'zco'],
  ['viajar', 'to travel'], ['enseñar', 'to teach, to show'], ['beber', 'to drink'], ['cocinar', 'to cook'],
  ['limpiar', 'to clean'], ['lavar', 'to wash'], ['vender', 'to sell'], ['enviar', 'to send', 'í'],
  ['cantar', 'to sing'], ['bailar', 'to dance'], ['nadar', 'to swim'], ['caminar', 'to walk'],
  ['andar', 'to walk, to go'], ['construir', 'to build', 'uir'], ['incluir', 'to include', 'uir'], ['huir', 'to flee', 'uir'],
  ['mentir', 'to lie', 'ie-i'], ['divertir', 'to amuse', 'ie-i'], ['despertar', 'to wake up', 'ie'], ['probar', 'to try, to taste', 'ue'],
  ['costar', 'to cost', 'ue'], ['volar', 'to fly', 'ue'], ['soñar', 'to dream', 'ue'], ['llover', 'to rain', 'ue'],
  ['devolver', 'to give back', 'ue'], ['resolver', 'to solve', 'ue'], ['almorzar', 'to have lunch', 'ue'], ['cenar', 'to have dinner'],
  ['desayunar', 'to have breakfast'], ['vestir', 'to dress', 'i'], ['reír', 'to laugh'], ['sonreír', 'to smile'],
  ['contestar', 'to answer'], ['mandar', 'to send, to order'], ['invitar', 'to invite'], ['visitar', 'to visit'],
  ['celebrar', 'to celebrate'], ['descansar', 'to rest'], ['disfrutar', 'to enjoy'], ['amar', 'to love'],
  ['sufrir', 'to suffer'], ['compartir', 'to share'], ['pertenecer', 'to belong', 'zco'], ['obtener', 'to obtain'],
  ['contener', 'to contain'], ['proponer', 'to propose'], ['traducir', 'to translate'], ['agradecer', 'to thank', 'zco'],
  ['establecer', 'to establish', 'zco'], ['coger', 'to take, to catch'], ['proteger', 'to protect'], ['negar', 'to deny', 'ie'],
  ['caber', 'to fit'], ['oler', 'to smell'], ['abrazar', 'to hug'], ['llorar', 'to cry'],
  ['gritar', 'to shout'], ['saludar', 'to greet'], ['cuidar', 'to look after'], ['guardar', 'to keep, to save'],
  ['romper', 'to break'], ['cubrir', 'to cover'], ['acostar', 'to put to bed', 'ue'], ['encender', 'to switch on, to light', 'ie'],
  ['apagar', 'to switch off'], ['bajar', 'to go down, to download'], ['tirar', 'to throw, to pull'], ['nevar', 'to snow', 'ie'],
  ['confiar', 'to trust', 'í'],
];

const VERBS = LIST;

// ---- Irregular data --------------------------------------------------------

/** Full present forms of irregular verbs. */
const PRESENT: Record<string, string[]> = {
  ser: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
  estar: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
  ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
  haber: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
  dar: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
  ver: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
  oír: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'],
  reír: ['río', 'ríes', 'ríe', 'reímos', 'reís', 'ríen'],
  sonreír: ['sonrío', 'sonríes', 'sonríe', 'sonreímos', 'sonreís', 'sonríen'],
  oler: ['huelo', 'hueles', 'huele', 'olemos', 'oléis', 'huelen'],
};

/** Irregular yo forms in the present (the subjunctive is built from them). */
const YO: Record<string, string> = {
  tener: 'tengo', venir: 'vengo', poner: 'pongo', salir: 'salgo', hacer: 'hago', decir: 'digo',
  traer: 'traigo', caer: 'caigo', valer: 'valgo', saber: 'sé', caber: 'quepo', conducir: 'conduzco',
  producir: 'produzco', traducir: 'traduzco',
};

/** Stem changes of irregular verbs that also change their stem (tener → tienes). */
const IRREGULAR_CHANGE: Record<string, Change> = { tener: 'ie', venir: 'ie-i', decir: 'i', querer: 'ie', poder: 'ue' };

/** Strong preterite stems: tuv-e, tuv-iste, tuv-o … */
const STRONG: Record<string, string> = {
  tener: 'tuv', estar: 'estuv', andar: 'anduv', poder: 'pud', poner: 'pus', saber: 'sup', caber: 'cup',
  haber: 'hub', querer: 'quis', venir: 'vin', hacer: 'hic', decir: 'dij', traer: 'traj',
  conducir: 'conduj', producir: 'produj', traducir: 'traduj',
};

const PRETERITE: Record<string, string[]> = {
  ser: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
  ir: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
  dar: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
  ver: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
  reír: ['reí', 'reíste', 'rio', 'reímos', 'reísteis', 'rieron'],
  sonreír: ['sonreí', 'sonreíste', 'sonrió', 'sonreímos', 'sonreísteis', 'sonrieron'],
};

const IMPERFECT: Record<string, string[]> = {
  ser: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
  ir: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
  ver: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
};

/** Future and conditional stems. */
const FUTURE: Record<string, string> = {
  tener: 'tendr', poner: 'pondr', salir: 'saldr', venir: 'vendr', valer: 'valdr', poder: 'podr',
  saber: 'sabr', caber: 'cabr', haber: 'habr', querer: 'querr', hacer: 'har', decir: 'dir',
};

const SUBJUNCTIVE: Record<string, string[]> = {
  ser: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'],
  estar: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'],
  ir: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
  haber: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'],
  dar: ['dé', 'des', 'dé', 'demos', 'deis', 'den'],
  saber: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'],
  reír: ['ría', 'rías', 'ría', 'riamos', 'riais', 'rían'],
  sonreír: ['sonría', 'sonrías', 'sonría', 'sonriamos', 'sonriais', 'sonrían'],
  oler: ['huela', 'huelas', 'huela', 'olamos', 'oláis', 'huelan'],
  oír: ['oiga', 'oigas', 'oiga', 'oigamos', 'oigáis', 'oigan'],
  ver: ['vea', 'veas', 'vea', 'veamos', 'veáis', 'vean'],
};

const TU_IMPERATIVE: Record<string, string> = {
  ser: 'sé', ir: 've', tener: 'ten', venir: 'ven', poner: 'pon', salir: 'sal', hacer: 'haz', decir: 'di',
  mantener: 'mantén', obtener: 'obtén', contener: 'contén', suponer: 'supón', proponer: 'propón',
};

const PARTICIPLE: Record<string, string> = {
  hacer: 'hecho', decir: 'dicho', ver: 'visto', poner: 'puesto', escribir: 'escrito', abrir: 'abierto',
  volver: 'vuelto', devolver: 'devuelto', resolver: 'resuelto', morir: 'muerto', romper: 'roto',
  cubrir: 'cubierto', descubrir: 'descubierto', suponer: 'supuesto', proponer: 'propuesto',
  oír: 'oído', leer: 'leído', creer: 'creído', caer: 'caído', traer: 'traído', reír: 'reído', sonreír: 'sonreído',
};

const GERUND: Record<string, string> = {
  ir: 'yendo', poder: 'pudiendo', decir: 'diciendo', venir: 'viniendo', oír: 'oyendo', leer: 'leyendo',
  creer: 'creyendo', caer: 'cayendo', traer: 'trayendo', reír: 'riendo', sonreír: 'sonriendo',
};

/** Verbs built on another verb: mantener = man + tener. */
const PREFIXED: Record<string, [prefix: string, base: string]> = {
  mantener: ['man', 'tener'], obtener: ['ob', 'tener'], contener: ['con', 'tener'],
  suponer: ['su', 'poner'], proponer: ['pro', 'poner'],
};

// ---- Helpers ---------------------------------------------------------------

const ACCENT: Record<string, string> = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };

/** Puts the accent on the last vowel of a stem: habla → hablá (hablá-ramos). */
function accentLast(stem: string) {
  for (let index = stem.length - 1; index >= 0; index--) {
    const accented = ACCENT[stem[index]];
    if (accented) return stem.slice(0, index) + accented + stem.slice(index + 1);
  }
  return stem;
}

/** Changes the last e / o of the stem: pens → piens, volv → vuelv, ped → pid. */
function changeStem(stem: string, from: string, to: string) {
  const index = stem.lastIndexOf(from);
  return index < 0 ? stem : stem.slice(0, index) + to + stem.slice(index + from.length);
}

function strongVowel(change?: Change): ['e' | 'o' | 'u', string] | null {
  switch (change) {
    case 'ie': case 'ie-i': return ['e', 'ie'];
    case 'ue': case 'ue-u': return ['o', 'ue'];
    case 'jugar': return ['u', 'ue'];
    case 'i': return ['e', 'i'];
    default: return null;
  }
}

/** The weak change of -ir verbs (sintió, durmieron, pidamos). */
function weakVowel(change?: Change): ['e' | 'o', string] | null {
  switch (change) {
    case 'ie-i': case 'i': return ['e', 'i'];
    case 'ue-u': return ['o', 'u'];
    default: return null;
  }
}

/** Spelling before e (buscar → busqué, llegar → llegué, empezar → empecé). */
function beforeE(stem: string) {
  if (stem.endsWith('c')) return stem.slice(0, -1) + 'qu';
  if (stem.endsWith('g')) return stem.slice(0, -1) + 'gu';
  if (stem.endsWith('z')) return stem.slice(0, -1) + 'c';
  return stem;
}

/** Spelling before a / o (coger → cojo, seguir → sigo, vencer → venzo). */
function beforeA(stem: string, type: string) {
  if (type !== 'ar' && stem.endsWith('gu')) return stem.slice(0, -1);
  if (type !== 'ar' && stem.endsWith('g')) return stem.slice(0, -1) + 'j';
  return stem;
}

/** Stress on i / u in enviar → envío, continuar → continúo. */
function stressed(stem: string, change?: Change) {
  if (change === 'í') return changeStem(stem, 'i', 'í');
  if (change === 'ú') return changeStem(stem, 'u', 'ú');
  return stem;
}

const BOOT = [true, true, true, false, false, true];

// ---- Conjugation -----------------------------------------------------------

function conjugateSimple(verb: string, change?: Change) {
  const type = verb.slice(-2).replace('í', 'i') as 'ar' | 'er' | 'ir';
  const stem = verb.slice(0, -2);
  const strong = strongVowel(change ?? IRREGULAR_CHANGE[verb]);
  const weak = type === 'ir' ? weakVowel(change ?? IRREGULAR_CHANGE[verb]) : null;
  const bootStem = (index: number) => {
    let result = stem;
    if (BOOT[index] && strong) result = changeStem(stem, strong[0], strong[1]);
    if (BOOT[index]) result = stressed(result, change);
    return result;
  };
  const vowelEnd = /[aeoó]$/.test(stem) || verb === 'oír';
  const uir = change === 'uir';

  // Present.
  const presentEnds = type === 'ar' ? ['o', 'as', 'a', 'amos', 'áis', 'an']
    : type === 'er' ? ['o', 'es', 'e', 'emos', 'éis', 'en'] : ['o', 'es', 'e', 'imos', 'ís', 'en'];
  let present = PRESENT[verb] ?? presentEnds.map((ending, index) => {
    if (uir && index !== 3 && index !== 4) return stem + 'y' + ending;
    const base = bootStem(index);
    return (index === 0 ? beforeA(base, type) : base) + ending;
  });
  if (!PRESENT[verb]) {
    if (YO[verb]) present = [YO[verb], ...present.slice(1)];
    else if (change === 'zco') present = [stem.slice(0, -1) + 'zco', ...present.slice(1)];
    if (verb === 'decir') present = ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'];
  }
  // Spelling: unchanged g / c before a and o in -er / -ir (proteger → protejo) is handled by beforeA.

  // Preterite.
  const strongStem = STRONG[verb];
  let preterite: string[];
  if (PRETERITE[verb]) preterite = PRETERITE[verb];
  else if (strongStem) {
    const j = strongStem.endsWith('j');
    preterite = ['e', 'iste', 'o', 'imos', 'isteis', j ? 'eron' : 'ieron'].map((ending) => strongStem + ending);
    if (verb === 'hacer') preterite[2] = 'hizo';
  } else if (type === 'ar') {
    preterite = ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'].map((ending, index) => (index === 0 ? beforeE(stem) : stem) + ending);
  } else if (vowelEnd || uir) {
    // leer → leí, leíste, leyó … ; construir → construí, construiste, construyó …
    preterite = uir
      ? ['í', 'iste', 'yó', 'imos', 'isteis', 'yeron'].map((ending) => stem + ending)
      : ['í', 'íste', 'yó', 'ímos', 'ísteis', 'yeron'].map((ending) => stem + ending);
    if (verb === 'oír') preterite = ['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'];
  } else {
    preterite = ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'].map((ending, index) =>
      (weak && (index === 2 || index === 5) ? changeStem(stem, weak[0], weak[1]) : stem) + ending);
  }

  // Imperfect.
  const imperfect = IMPERFECT[verb] ?? (type === 'ar'
    ? ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban']
    : ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían']).map((ending) => stem + ending);

  // Future and conditional.
  const futureStem = FUTURE[verb] ?? verb.replace('í', 'i');
  const future = ['é', 'ás', 'á', 'emos', 'éis', 'án'].map((ending) => futureStem + ending);
  const conditional = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'].map((ending) => futureStem + ending);

  // Present subjunctive: from the yo form (tengo → tenga), with the -ir weak change in nosotros / vosotros.
  let subjunctive = SUBJUNCTIVE[verb];
  if (!subjunctive) {
    const subjEnds = type === 'ar' ? ['e', 'es', 'e', 'emos', 'éis', 'en'] : ['a', 'as', 'a', 'amos', 'áis', 'an'];
    const yoStem = present[0].slice(0, -1);
    subjunctive = subjEnds.map((ending, index) => {
      if (type === 'ar') {
        const base = index === 3 || index === 4 ? stem : bootStem(index);
        return beforeE(base) + ending;
      }
      if (index === 3 || index === 4) {
        if (YO[verb] || change === 'zco' || uir) return yoStem + ending;
        let base = beforeA(stem, type);
        if (weak) base = changeStem(base, weak[0], weak[1]);
        return base + ending;
      }
      return yoStem + ending;
    });
  }

  // Imperfect subjunctive: from the 3rd person plural preterite (tuvieron → tuviera).
  const pretStem = preterite[5].slice(0, -3);
  const subjImperfect = ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'].map((ending, index) =>
    (index === 3 ? accentLast(pretStem) : pretStem) + ending);

  // Participle and gerund.
  const participle = PARTICIPLE[verb] ?? (type === 'ar' ? stem + 'ado' : vowelEnd ? stem + 'ído' : stem + 'ido');
  const gerund = GERUND[verb] ?? (type === 'ar' ? stem + 'ando'
    : uir || vowelEnd ? stem + 'yendo'
      : (weak ? changeStem(stem, weak[0], weak[1]) : stem) + 'iendo');

  // Imperative.
  const tu = TU_IMPERATIVE[verb] ?? present[2];
  const vosotros = verb === 'ir' ? 'id' : verb.replace(/r$/, 'd').replace('í', 'i').replace(/id$/, verb.endsWith('ír') ? 'íd' : 'id');
  const imperative = [tu, subjunctive[2], verb === 'ir' ? 'vamos' : subjunctive[3], vosotros, subjunctive[5]];

  return { present, preterite, imperfect, future, conditional, subjunctive, subjImperfect, participle, gerund, imperative };
}

function conjugateForms(verb: string) {
  const prefixed = PREFIXED[verb];
  if (prefixed) {
    const [prefix, base] = prefixed;
    const forms = conjugateSimple(base);
    const add = (list: string[]) => list.map((form) => prefix + form);
    return {
      present: add(forms.present), preterite: add(forms.preterite), imperfect: add(forms.imperfect),
      future: add(forms.future), conditional: add(forms.conditional), subjunctive: add(forms.subjunctive),
      subjImperfect: add(forms.subjImperfect), participle: PARTICIPLE[verb] ?? prefix + forms.participle,
      gerund: prefix + forms.gerund,
      imperative: [TU_IMPERATIVE[verb] ?? prefix + forms.imperative[0], ...add(forms.imperative.slice(1))],
    };
  }
  const change = LIST.find(([item]) => item === verb)?.[2];
  return conjugateSimple(verb, change);
}

const HABER = {
  present: ['he', 'has', 'ha', 'hemos', 'habéis', 'han'],
  imperfect: ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'],
  future: ['habré', 'habrás', 'habrá', 'habremos', 'habréis', 'habrán'],
  conditional: ['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían'],
  subjunctive: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'],
  subjImperfect: ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran'],
};

const rows = (forms: string[]): [string, string][] => forms.map((form, index) => [PERSONS[index], form]);

export function conjugate(verb: string): VerbTables {
  const meaning = VERBS.find(([item]) => item === verb)?.[1] ?? '';
  const forms = conjugateForms(verb);
  const compound = (aux: string[]) => aux.map((form) => `${form} ${forms.participle}`);
  const tenses: VerbTense[] = [
    { name: 'Presente', hint: 'present', rows: rows(forms.present) },
    { name: 'Pretérito perfecto', hint: 'have done (today, this week)', rows: rows(compound(HABER.present)) },
    { name: 'Pretérito indefinido', hint: 'simple past (finished)', rows: rows(forms.preterite) },
    { name: 'Pretérito imperfecto', hint: 'used to / was doing', rows: rows(forms.imperfect) },
    { name: 'Pluscuamperfecto', hint: 'had done', rows: rows(compound(HABER.imperfect)) },
    { name: 'Futuro', hint: 'will', rows: rows(forms.future) },
    { name: 'Futuro perfecto', hint: 'will have done', rows: rows(compound(HABER.future)) },
    { name: 'Condicional', hint: 'would', rows: rows(forms.conditional) },
    { name: 'Condicional perfecto', hint: 'would have done', rows: rows(compound(HABER.conditional)) },
    { name: 'Presente de subjuntivo', hint: 'that I do (wishes, doubts)', rows: rows(forms.subjunctive) },
    { name: 'Pretérito perfecto de subjuntivo', hint: 'that I have done', rows: rows(compound(HABER.subjunctive)) },
    { name: 'Imperfecto de subjuntivo', hint: 'if I did, that I did', rows: rows(forms.subjImperfect) },
    { name: 'Pluscuamperfecto de subjuntivo', hint: 'if I had done', rows: rows(compound(HABER.subjImperfect)) },
  ];
  if (verb !== 'haber') {
    const people = ['tú', 'usted', 'nosotros', 'vosotros', 'ustedes'];
    const negative = [forms.subjunctive[1], forms.subjunctive[2], forms.subjunctive[3], forms.subjunctive[4], forms.subjunctive[5]];
    tenses.push(
      { name: 'Imperativo', hint: 'commands', rows: forms.imperative.map((form, index) => [people[index], `¡${form}!`]) },
      { name: 'Imperativo negativo', hint: 'don’t …', rows: negative.map((form, index) => [people[index], `no ${form}`]) },
    );
  }
  return {
    infinitive: verb,
    meaning,
    extra: [['Gerundio', forms.gerund], ['Participio', forms.participle]],
    tenses,
  };
}

export const spanishVerbs: VerbBook = {
  verbs: VERBS.slice(0, 200).map(([verb, meaning]) => [verb, meaning]),
  conjugate,
  ambiguous: ['como', 'para', 'entre', 'sobre', 'vino', 'cara', 'baja', 'cuenta', 'paso', 'vista'],
};
