import type { VerbBook, VerbTables, VerbTense } from './types';

// Catalan (central standard, like the course): the 200 most used verbs with
// every tense, including the everyday past “vaig parlar”. Regular -ar, -re
// and -ir verbs (with or without -eix-) follow their pattern with the spelling
// rules (toquem, mengem, comencem); irregular verbs list their stems.

const PERSONS = ['jo', 'tu', 'ell / ella / vostè', 'nosaltres', 'vosaltres', 'ells / elles / vostès'];

type Kind = 'ar' | 're' | 'ir' | 'eix';

/** [infinitive, meaning, kind for -ir verbs: 'ir' = dormir type, default = servir (-eix-)]. Most frequent first. */
const LIST: [string, string, Kind?][] = [
  ['ser', 'to be'], ['estar', 'to be (state, place)'], ['haver', 'to have (auxiliary)'], ['tenir', 'to have'], ['fer', 'to do, to make'],
  ['poder', 'can, to be able'], ['dir', 'to say'], ['anar', 'to go'], ['veure', 'to see'], ['donar', 'to give'],
  ['saber', 'to know (facts)'], ['voler', 'to want'], ['arribar', 'to arrive'], ['passar', 'to pass, to happen'], ['deure', 'must, to owe'],
  ['posar', 'to put'], ['semblar', 'to seem'], ['quedar', 'to stay, to meet'], ['creure', 'to believe'], ['parlar', 'to speak'],
  ['portar', 'to carry, to bring'], ['deixar', 'to leave, to let'], ['seguir', 'to follow', 'ir'], ['trobar', 'to find'], ['dur', 'to carry, to bring'],
  ['venir', 'to come'], ['pensar', 'to think'], ['sortir', 'to go out', 'ir'], ['tornar', 'to return'], ['prendre', 'to take'],
  ['conèixer', 'to know (people, places)'], ['viure', 'to live'], ['sentir', 'to hear, to feel', 'ir'], ['mirar', 'to look'], ['explicar', 'to explain'],
  ['començar', 'to begin'], ['esperar', 'to wait, to hope'], ['buscar', 'to look for'], ['entrar', 'to enter'], ['treballar', 'to work'],
  ['escriure', 'to write'], ['perdre', 'to lose'], ['entendre', 'to understand'], ['demanar', 'to ask for, to order'], ['rebre', 'to receive'],
  ['recordar', 'to remember'], ['acabar', 'to finish'], ['permetre', 'to allow'], ['aparèixer', 'to appear'], ['aconseguir', 'to get, to achieve', 'ir'],
  ['servir', 'to serve'], ['treure', 'to take out'], ['necessitar', 'to need'], ['llegir', 'to read'], ['caure', 'to fall'],
  ['canviar', 'to change'], ['presentar', 'to present'], ['crear', 'to create'], ['obrir', 'to open', 'ir'], ['considerar', 'to consider'],
  ['sentir-se', 'to feel'], ['guanyar', 'to win, to earn'], ['formar', 'to form'], ['morir', 'to die', 'ir'], ['acceptar', 'to accept'],
  ['aprendre', 'to learn'], ['comprendre', 'to understand'], ['preguntar', 'to ask'], ['tocar', 'to touch, to play'], ['estudiar', 'to study'],
  ['córrer', 'to run'], ['pagar', 'to pay'], ['ajudar', 'to help'], ['agradar', 'to please (to like)'], ['jugar', 'to play'],
  ['escoltar', 'to listen'], ['oferir', 'to offer'], ['descobrir', 'to discover'], ['aixecar', 'to lift'], ['intentar', 'to try'],
  ['usar', 'to use'], ['decidir', 'to decide'], ['repetir', 'to repeat'], ['oblidar', 'to forget'], ['menjar', 'to eat'],
  ['mostrar', 'to show'], ['moure', 'to move'], ['continuar', 'to continue'], ['preferir', 'to prefer'], ['comprar', 'to buy'],
  ['pujar', 'to go up'], ['dormir', 'to sleep', 'ir'], ['evitar', 'to avoid'], ['tancar', 'to close'], ['seure', 'to sit'],
  ['respondre', 'to answer'], ['tallar', 'to cut'], ['conduir', 'to drive'], ['preparar', 'to prepare'], ['imaginar', 'to imagine'],
  ['desitjar', 'to wish'], ['escollir', 'to choose'], ['créixer', 'to grow'], ['viatjar', 'to travel'], ['ensenyar', 'to teach, to show'],
  ['beure', 'to drink'], ['cuinar', 'to cook'], ['netejar', 'to clean'], ['rentar', 'to wash'], ['vendre', 'to sell'],
  ['enviar', 'to send'], ['cantar', 'to sing'], ['ballar', 'to dance'], ['nedar', 'to swim'], ['caminar', 'to walk'],
  ['construir', 'to build'], ['destruir', 'to destroy'], ['incloure', 'to include'], ['fugir', 'to flee', 'ir'], ['mentir', 'to lie', 'ir'],
  ['divertir', 'to amuse'], ['despertar', 'to wake'], ['provar', 'to try, to taste'], ['costar', 'to cost'], ['volar', 'to fly'],
  ['somiar', 'to dream'], ['ploure', 'to rain'], ['tornar_', ''], ['resoldre', 'to solve'], ['dinar', 'to have lunch'],
  ['sopar', 'to have dinner'], ['esmorzar', 'to have breakfast'], ['vestir', 'to dress', 'ir'], ['riure', 'to laugh'], ['somriure', 'to smile'],
  ['contestar', 'to answer'], ['enviar_', ''], ['convidar', 'to invite'], ['visitar', 'to visit'], ['celebrar', 'to celebrate'],
  ['descansar', 'to rest'], ['gaudir', 'to enjoy'], ['estimar', 'to love'], ['odiar', 'to hate'], ['patir', 'to suffer'],
  ['compartir', 'to share'], ['quedar-se', 'to stay'], ['obtenir', 'to obtain'], ['mantenir', 'to keep'], ['proposar', 'to propose'],
  ['traduir', 'to translate'], ['agrair', 'to thank'], ['protegir', 'to protect'], ['negar', 'to deny'], ['olorar', 'to smell'],
  ['abraçar', 'to hug'], ['plorar', 'to cry'], ['cridar', 'to shout, to call'], ['saludar', 'to greet'], ['cuidar', 'to look after'],
  ['guardar', 'to keep'], ['trencar', 'to break'], ['cobrir', 'to cover'], ['encendre', 'to switch on'], ['apagar', 'to switch off'],
  ['baixar', 'to go down'], ['llençar', 'to throw (away)'], ['nevar', 'to snow'], ['confiar', 'to trust'], ['llogar', 'to rent'],
  ['comptar', 'to count'], ['dibuixar', 'to draw'], ['pintar', 'to paint'], ['trucar', 'to call (phone)'], ['telefonar', 'to phone'],
  ['xerrar', 'to chat'], ['riure_', ''], ['fumar', 'to smoke'], ['casar-se', 'to get married'], ['mudar-se', 'to move house'],
  ['omplir', 'to fill'], ['buidar', 'to empty'], ['empènyer', 'to push'], ['estirar', 'to pull'], ['saltar', 'to jump'],
  ['pujar_', ''], ['agafar', 'to take, to catch'], ['triar', 'to choose'], ['reservar', 'to book'], ['demanar_', ''],
  ['tastar', 'to taste'], ['banyar-se', 'to bathe'], ['dutxar-se', 'to shower'], ['llevar-se', 'to get up'], ['vestir-se', 'to get dressed', 'ir'],
  ['anomenar', 'to name'], ['dir-se', 'to be called'], ['assistir', 'to attend'], ['discutir', 'to argue, to discuss'], ['succeir', 'to happen'],
  ['construir_', ''], ['reparar', 'to repair'], ['corregir', 'to correct'], ['exigir', 'to demand'], ['dirigir', 'to direct'],
  ['afegir', 'to add'], ['elegir', 'to elect'], ['complir', 'to fulfil'], ['acollir', 'to welcome', 'ir'], ['collir', 'to pick', 'ir'],
  ['batre', 'to beat'], ['admetre', 'to admit'], ['prometre', 'to promise'], ['sorprendre', 'to surprise'], ['defensar', 'to defend'],
  ['dependre', 'to depend'], ['pertànyer', 'to belong'], ['aprovar', 'to pass (an exam)'], ['suspendre', 'to fail (an exam)'], ['esborrar', 'to delete'],
  ['carregar', 'to load, to charge'], ['descarregar', 'to download'], ['enganxar', 'to stick'], ['oblidar-se', 'to forget'], ['preocupar-se', 'to worry'],
];

const VERBS = LIST.filter(([verb]) => !verb.endsWith('_')).slice(0, 200);

type Irregular = {
  present?: string[]; subjunctive?: string[]; subjStem?: string; pastStem?: string; imperfect?: string;
  future?: string; participle?: string; gerund?: string; tu?: string; ps?: string[]; subjImperfect?: string[];
};

const IRREGULAR: Record<string, Irregular> = {
  ser: {
    present: ['sóc', 'ets', 'és', 'som', 'sou', 'són'], subjunctive: ['sigui', 'siguis', 'sigui', 'siguem', 'sigueu', 'siguin'],
    ps: ['fui', 'fores', 'fou', 'fórem', 'fóreu', 'foren'], subjImperfect: ['fos', 'fossis', 'fos', 'fóssim', 'fóssiu', 'fossin'],
    imperfect: 'er', future: 'ser', participle: 'estat', gerund: 'sent', tu: 'sigues',
  },
  estar: { present: ['estic', 'estàs', 'està', 'estem', 'esteu', 'estan'], subjStem: 'estigu', pastStem: 'estigu', tu: 'estigues' },
  haver: {
    present: ['he', 'has', 'ha', 'hem', 'heu', 'han'], subjunctive: ['hagi', 'hagis', 'hagi', 'hàgim', 'hàgiu', 'hagin'],
    pastStem: 'hagu', future: 'haur', participle: 'hagut',
  },
  tenir: { present: ['tinc', 'tens', 'té', 'tenim', 'teniu', 'tenen'], subjStem: 'tingu', pastStem: 'tingu', future: 'tindr', participle: 'tingut', tu: 'tingues' },
  venir: { present: ['vinc', 'vens', 've', 'venim', 'veniu', 'vénen'], subjStem: 'vingu', pastStem: 'vingu', future: 'vindr', participle: 'vingut', tu: 'vine' },
  anar: { present: ['vaig', 'vas', 'va', 'anem', 'aneu', 'van'], subjunctive: ['vagi', 'vagis', 'vagi', 'anem', 'aneu', 'vagin'], future: 'anir', tu: 'vés' },
  fer: {
    present: ['faig', 'fas', 'fa', 'fem', 'feu', 'fan'], subjunctive: ['faci', 'facis', 'faci', 'fem', 'feu', 'facin'],
    ps: ['fiu', 'feres', 'féu', 'férem', 'féreu', 'feren'], subjImperfect: ['fes', 'fessis', 'fes', 'féssim', 'féssiu', 'fessin'],
    imperfect: 'fe', future: 'far', participle: 'fet', gerund: 'fent', tu: 'fes',
  },
  dir: { present: ['dic', 'dius', 'diu', 'diem', 'dieu', 'diuen'], subjStem: 'digu', pastStem: 'digu', imperfect: 'de', future: 'dir', participle: 'dit', gerund: 'dient', tu: 'digues' },
  poder: { present: ['puc', 'pots', 'pot', 'podem', 'podeu', 'poden'], subjStem: 'pugu', pastStem: 'pogu', future: 'podr', participle: 'pogut' },
  voler: { present: ['vull', 'vols', 'vol', 'volem', 'voleu', 'volen'], subjStem: 'vulgu', pastStem: 'volgu', future: 'voldr', participle: 'volgut', tu: 'vulgues' },
  saber: {
    present: ['sé', 'saps', 'sap', 'sabem', 'sabeu', 'saben'], subjunctive: ['sàpiga', 'sàpigues', 'sàpiga', 'sapiguem', 'sapigueu', 'sàpiguen'],
    future: 'sabr', participle: 'sabut', tu: 'sàpigues',
  },
  veure: {
    present: ['veig', 'veus', 'veu', 'veiem', 'veieu', 'veuen'], subjunctive: ['vegi', 'vegis', 'vegi', 'vegem', 'vegeu', 'vegin'],
    pastStem: 'vei', imperfect: 've', future: 'veur', participle: 'vist', gerund: 'veient', tu: 'veges',
  },
  deure: { present: ['dec', 'deus', 'deu', 'devem', 'deveu', 'deuen'], subjStem: 'degu', pastStem: 'degu', imperfect: 'dev', future: 'deur', participle: 'degut', gerund: 'devent' },
  creure: { present: ['crec', 'creus', 'creu', 'creiem', 'creieu', 'creuen'], subjStem: 'cregu', pastStem: 'cregu', imperfect: 'cre', future: 'creur', participle: 'cregut', gerund: 'creient', tu: 'creu' },
  dur: { present: ['duc', 'duus', 'duu', 'duem', 'dueu', 'duen'], subjStem: 'dugu', pastStem: 'dugu', imperfect: 'du', future: 'dur', participle: 'dut', gerund: 'duent', tu: 'duu' },
  prendre: { present: ['prenc', 'prens', 'pren', 'prenem', 'preneu', 'prenen'], subjStem: 'prengu', pastStem: 'prengu', imperfect: 'pren', future: 'prendr', participle: 'pres', gerund: 'prenent', tu: 'pren' },
  conèixer: { present: ['conec', 'coneixes', 'coneix', 'coneixem', 'coneixeu', 'coneixen'], subjStem: 'conegu', pastStem: 'conegu', imperfect: 'coneix', future: 'coneixer', participle: 'conegut', gerund: 'coneixent', tu: 'coneix' },
  aparèixer: { present: ['aparec', 'apareixes', 'apareix', 'apareixem', 'apareixeu', 'apareixen'], subjStem: 'aparegu', pastStem: 'aparegu', imperfect: 'apareix', future: 'apareixer', participle: 'aparegut', gerund: 'apareixent', tu: 'apareix' },
  viure: { present: ['visc', 'vius', 'viu', 'vivim', 'viviu', 'viuen'], subjStem: 'visqu', pastStem: 'visqu', imperfect: 'viv', future: 'viur', participle: 'viscut', gerund: 'vivint', tu: 'viu' },
  escriure: { present: ['escric', 'escrius', 'escriu', 'escrivim', 'escriviu', 'escriuen'], subjStem: 'escrigu', pastStem: 'escrigu', imperfect: 'escriv', future: 'escriur', participle: 'escrit', gerund: 'escrivint', tu: 'escriu' },
  entendre: { present: ['entenc', 'entens', 'entén', 'entenem', 'enteneu', 'entenen'], subjStem: 'entengu', pastStem: 'entengu', imperfect: 'enten', future: 'entendr', participle: 'entès', gerund: 'entenent', tu: 'entén' },
  rebre: { present: ['rebo', 'reps', 'rep', 'rebem', 'rebeu', 'reben'], future: 'rebr', participle: 'rebut', tu: 'rep' },
  permetre: { present: ['permeto', 'permets', 'permet', 'permetem', 'permeteu', 'permeten'], future: 'permetr', participle: 'permès', tu: 'permet' },
  treure: { present: ['trec', 'treus', 'treu', 'traiem', 'traieu', 'treuen'], subjStem: 'tregu', pastStem: 'tragu', imperfect: 'tre', future: 'treur', participle: 'tret', gerund: 'traient', tu: 'treu' },
  caure: { present: ['caic', 'caus', 'cau', 'caiem', 'caieu', 'cauen'], subjStem: 'caigu', pastStem: 'caigu', imperfect: 'que', future: 'caur', participle: 'caigut', gerund: 'caient', tu: 'cau' },
  córrer: { present: ['corro', 'corres', 'corre', 'correm', 'correu', 'corren'], pastStem: 'corregu', future: 'correr', participle: 'corregut', gerund: 'corrent', tu: 'corre' },
  moure: { present: ['moc', 'mous', 'mou', 'movem', 'moveu', 'mouen'], subjStem: 'mogu', pastStem: 'mogu', imperfect: 'mov', future: 'mour', participle: 'mogut', gerund: 'movent', tu: 'mou' },
  seure: { present: ['sec', 'seus', 'seu', 'seiem', 'seieu', 'seuen'], subjStem: 'segu', pastStem: 'segu', imperfect: 'se', future: 'seur', participle: 'segut', gerund: 'seient', tu: 'seu' },
  respondre: { present: ['responc', 'respons', 'respon', 'responem', 'responeu', 'responen'], subjStem: 'respongu', pastStem: 'respongu', imperfect: 'respon', future: 'respondr', participle: 'respost', gerund: 'responent', tu: 'respon' },
  créixer: { present: ['creixo', 'creixes', 'creix', 'creixem', 'creixeu', 'creixen'], pastStem: 'cresqu', imperfect: 'creix', future: 'creixer', participle: 'crescut', gerund: 'creixent', tu: 'creix' },
  beure: { present: ['bec', 'beus', 'beu', 'bevem', 'beveu', 'beuen'], subjStem: 'begu', pastStem: 'begu', imperfect: 'bev', future: 'beur', participle: 'begut', gerund: 'bevent', tu: 'beu' },
  vendre: { present: ['venc', 'vens', 'ven', 'venem', 'veneu', 'venen'], subjStem: 'vengu', pastStem: 'vengu', imperfect: 'ven', future: 'vendr', participle: 'venut', gerund: 'venent', tu: 'ven' },
  incloure: { present: ['incloc', 'inclous', 'inclou', 'incloem', 'incloeu', 'inclouen'], subjStem: 'inclogu', pastStem: 'inclogu', imperfect: 'inclo', future: 'incloure', participle: 'inclòs', gerund: 'incloent', tu: 'inclou' },
  ploure: { present: ['ploc', 'plous', 'plou', 'plovem', 'ploveu', 'plouen'], subjStem: 'plogu', pastStem: 'plogu', imperfect: 'plov', future: 'plour', participle: 'plogut', gerund: 'plovent', tu: 'plou' },
  resoldre: { present: ['resolc', 'resols', 'resol', 'resolem', 'resoleu', 'resolen'], subjStem: 'resolgu', pastStem: 'resolgu', imperfect: 'resol', future: 'resoldr', participle: 'resolt', gerund: 'resolent', tu: 'resol' },
  riure: { present: ['ric', 'rius', 'riu', 'riem', 'rieu', 'riuen'], subjStem: 'rigu', pastStem: 'rigu', imperfect: 're', future: 'riur', participle: 'rigut', gerund: 'rient', tu: 'riu' },
  encendre: { present: ['encenc', 'encens', 'encén', 'encenem', 'enceneu', 'encenen'], subjStem: 'encengu', pastStem: 'encengu', imperfect: 'encen', future: 'encendr', participle: 'encès', gerund: 'encenent', tu: 'encén' },
  empènyer: { present: ['empenyo', 'empenys', 'empeny', 'empenyem', 'empenyeu', 'empenyen'], pastStem: 'empeny', future: 'empenyer', participle: 'empès', gerund: 'empenyent', tu: 'empeny' },
  pertànyer: { present: ['pertanyo', 'pertanys', 'pertany', 'pertanyem', 'pertanyeu', 'pertanyen'], pastStem: 'pertany', future: 'pertanyer', participle: 'pertangut', gerund: 'pertanyent', tu: 'pertany' },
  dependre: { present: ['depenc', 'depens', 'depèn', 'depenem', 'depeneu', 'depenen'], subjStem: 'depengu', pastStem: 'depengu', imperfect: 'depen', future: 'dependr', participle: 'depès', gerund: 'depenent', tu: 'depèn' },
  suspendre: { present: ['suspenc', 'suspens', 'suspèn', 'suspenem', 'suspeneu', 'suspenen'], subjStem: 'suspengu', pastStem: 'suspengu', imperfect: 'suspen', future: 'suspendr', participle: 'suspès', gerund: 'suspenent', tu: 'suspèn' },
  obrir: { participle: 'obert' }, morir: { participle: 'mort' }, oferir: { participle: 'ofert' }, cobrir: { participle: 'cobert' }, descobrir: { participle: 'descobert' },
  sortir: { present: ['surto', 'surts', 'surt', 'sortim', 'sortiu', 'surten'], subjunctive: ['surti', 'surtis', 'surti', 'sortim', 'sortiu', 'surtin'], tu: 'surt' },
  fugir: { present: ['fujo', 'fuges', 'fuig', 'fugim', 'fugiu', 'fugen'], subjunctive: ['fugi', 'fugis', 'fugi', 'fugim', 'fugiu', 'fugin'], tu: 'fuig' },
  collir: { present: ['cullo', 'culls', 'cull', 'collim', 'colliu', 'cullen'], subjunctive: ['culli', 'cullis', 'culli', 'collim', 'colliu', 'cullin'], tu: 'cull' },
  acollir: { present: ['acullo', 'aculls', 'acull', 'acollim', 'acolliu', 'acullen'], subjunctive: ['aculli', 'acullis', 'aculli', 'acollim', 'acolliu', 'acullin'], tu: 'acull' },
};

/** Verbs built on another verb: obtenir = ob + tenir. */
const PREFIXED: Record<string, [string, string]> = {
  obtenir: ['ob', 'tenir'], mantenir: ['man', 'tenir'], aprendre: ['a', 'prendre'], comprendre: ['com', 'prendre'],
  sorprendre: ['sor', 'prendre'], admetre: ['ad', 'metre'], prometre: ['pro', 'metre'], somriure: ['som', 'riure'],
};
IRREGULAR.metre = { present: ['meto', 'mets', 'met', 'metem', 'meteu', 'meten'], future: 'metr', participle: 'mès', tu: 'met' };

/** Spelling before e / i: toc → toqu, pag → pagu, començ → comenc, menj → meng. */
function soft(stem: string) {
  if (stem.endsWith('ç')) return stem.slice(0, -1) + 'c';
  if (stem.endsWith('c')) return stem.slice(0, -1) + 'qu';
  if (stem.endsWith('g')) return stem.slice(0, -1) + 'gu';
  if (stem.endsWith('j')) return stem.slice(0, -1) + 'g';
  return stem;
}

/** Accent for the -ir verbs whose stem ends in a vowel: construir → construïm. */
const diaeresis = (stem: string, ending: string) => (/[aeiou]$/.test(stem) && /^i/.test(ending) ? stem + 'ï' + ending.slice(1) : stem + ending);

type Forms = {
  present: string[]; imperfect: string[]; ps: string[]; future: string[]; conditional: string[];
  subjunctive: string[]; subjImperfect: string[]; imperative: string[]; participle: string; gerund: string;
};

function formsFor(verb: string): Forms {
  const prefixed = PREFIXED[verb];
  if (prefixed) {
    const [prefix, base] = prefixed;
    const forms = formsFor(base);
    // A short stem gets an accent once it is the last syllable of a longer word: aprèn, après.
    const accent = (form: string) => ({ pren: 'prèn', pres: 'près' } as Record<string, string>)[form] ?? form;
    const add = (list: string[]) => list.map((form) => prefix + accent(form));
    return {
      present: add(forms.present), imperfect: add(forms.imperfect), ps: add(forms.ps), future: add(forms.future),
      conditional: add(forms.conditional), subjunctive: add(forms.subjunctive), subjImperfect: add(forms.subjImperfect),
      imperative: add(forms.imperative), participle: prefix + accent(forms.participle), gerund: prefix + forms.gerund,
    };
  }
  const irregular = IRREGULAR[verb] ?? {};
  const entry = LIST.find(([item]) => item === verb);
  const kind: Kind = verb.endsWith('ar') ? 'ar' : /(re|er|ur)$/.test(verb) && !verb.endsWith('ir') ? 're' : entry?.[2] === 'ir' ? 'ir' : 'eix';
  const stem = verb.replace(/(ar|re|er|ir|ur|ïr)$/, '').replace(/è(?=[^aeiou]*$)/, 'e');
  const join = (ending: string) => (kind === 'ar' && /^[ei]/.test(ending) ? soft(stem) : stem) + ending;

  let present = irregular.present;
  if (!present) {
    if (kind === 'ar') present = ['o', 'es', 'a', 'em', 'eu', 'en'].map(join);
    else if (kind === 're') present = ['o', 's', '', 'em', 'eu', 'en'].map((ending) => stem + ending);
    else if (kind === 'ir') present = (/(br|pl|tr)$/.test(stem) ? ['o', 'es', 'e', 'im', 'iu', 'en'] : ['o', 's', '', 'im', 'iu', 'en']).map((ending) => diaeresis(stem, ending));
    else present = ['eixo', 'eixes', 'eix', 'im', 'iu', 'eixen'].map((ending) => diaeresis(stem, ending));
  }

  const imperfectStem = irregular.imperfect ?? stem;
  const imperfect = verb === 'ser' ? ['era', 'eres', 'era', 'érem', 'éreu', 'eren']
    : kind === 'ar' ? ['ava', 'aves', 'ava', 'àvem', 'àveu', 'aven'].map((ending) => stem + ending)
      : /[aiou]$/.test(imperfectStem) && !irregular.imperfect || /o$/.test(imperfectStem) ? ['ïa', 'ïes', 'ïa', 'íem', 'íeu', 'ïen'].map((ending) => imperfectStem + ending)
        : irregular.imperfect && /[eu]$/.test(imperfectStem)
          ? ['ia', 'ies', 'ia', 'iem', 'ieu', 'ien'].map((ending, index) =>
            (index === 3 || index === 4 ? imperfectStem.replace(/e$/, 'è').replace(/u$/, 'ú') : imperfectStem) + ending)
          : ['ia', 'ies', 'ia', 'íem', 'íeu', 'ien'].map((ending) => imperfectStem + ending);

  // Simple past (literary) and imperfect subjunctive share the past stem: tingu-í, tingu-és.
  const pastStem = irregular.pastStem ?? (kind === 'ar' ? stem : stem);
  const velar = !!irregular.pastStem;
  const ps = irregular.ps ?? (velar
    ? ['í', 'eres', 'é', 'érem', 'éreu', 'eren'].map((ending) => pastStem + ending)
    : kind === 'ar'
    ? ['í', 'ares', 'à', 'àrem', 'àreu', 'aren'].map((ending, index) => (index === 0 ? soft(stem) : stem) + ending)
    : kind === 'ir' || kind === 'eix'
      ? ['í', 'ires', 'í', 'írem', 'íreu', 'iren'].map((ending) => diaeresis(stem, ending))
      : ['í', 'eres', 'é', 'érem', 'éreu', 'eren'].map((ending) => pastStem + ending));
  const subjImperfect = irregular.subjImperfect ?? (velar
    ? ['és', 'essis', 'és', 'éssim', 'éssiu', 'essin'].map((ending) => pastStem + ending)
    : kind === 'ar'
    ? ['és', 'essis', 'és', 'éssim', 'éssiu', 'essin'].map((ending) => soft(stem) + ending)
    : kind === 'ir' || kind === 'eix'
      ? ['ís', 'issis', 'ís', 'íssim', 'íssiu', 'issin'].map((ending) => diaeresis(stem, ending))
      : ['és', 'essis', 'és', 'éssim', 'éssiu', 'essin'].map((ending) => pastStem + ending));

  const futureStem = irregular.future ?? (kind === 're' ? verb.replace(/e$/, '').replace(/è/, 'e') : verb.replace('ï', 'i'));
  const future = ['é', 'às', 'à', 'em', 'eu', 'an'].map((ending) => futureStem + ending);
  const conditional = ['ia', 'ies', 'ia', 'íem', 'íeu', 'ien'].map((ending) => futureStem + ending);

  let subjunctive = irregular.subjunctive;
  if (!subjunctive) {
    if (irregular.subjStem) subjunctive = ['i', 'is', 'i', 'em', 'eu', 'in'].map((ending) => irregular.subjStem + ending);
    else if (kind === 'ar') subjunctive = ['i', 'is', 'i', 'em', 'eu', 'in'].map(join);
    else if (kind === 'eix') subjunctive = ['eixi', 'eixis', 'eixi', 'im', 'iu', 'eixin'].map((ending) => diaeresis(stem, ending));
    else if (kind === 'ir') subjunctive = ['i', 'is', 'i', 'im', 'iu', 'in'].map((ending) => diaeresis(stem, ending));
    else subjunctive = ['i', 'is', 'i', 'em', 'eu', 'in'].map((ending) => stem + ending);
  }

  const participle = irregular.participle
    ?? (kind === 'ar' ? stem + 'at' : kind === 're' ? stem + 'ut' : diaeresis(stem, 'it'));
  const gerund = irregular.gerund ?? (kind === 'ar' ? stem + 'ant' : kind === 're' ? stem + 'ent' : diaeresis(stem, 'int'));
  const tu = irregular.tu ?? present[2];
  const imperative = [tu, subjunctive[2], subjunctive[3], /es$/.test(irregular.tu ?? '') ? subjunctive[4] : present[4], subjunctive[5]];
  return { present, imperfect, ps, future, conditional, subjunctive, subjImperfect, imperative, participle, gerund };
}

// ---- Tables ------------------------------------------------------------------

const REFLEXIVE = ['em ', 'et ', 'es ', 'ens ', 'us ', 'es '];
const ELIDED = ['m’', 't’', 's’', 'ens ', 'us ', 's’'];

const HAVER = {
  present: ['he', 'has', 'ha', 'hem', 'heu', 'han'], imperfect: ['havia', 'havies', 'havia', 'havíem', 'havíeu', 'havien'],
  future: ['hauré', 'hauràs', 'haurà', 'haurem', 'haureu', 'hauran'], conditional: ['hauria', 'hauries', 'hauria', 'hauríem', 'hauríeu', 'haurien'],
  subjunctive: ['hagi', 'hagis', 'hagi', 'hàgim', 'hàgiu', 'hagin'], subjImperfect: ['hagués', 'haguessis', 'hagués', 'haguéssim', 'haguéssiu', 'haguessin'],
};
const ANAR_PAST = ['vaig', 'vas', 'va', 'vam', 'vau', 'van'];

export function conjugate(entry: string): VerbTables {
  const meaning = VERBS.find(([item]) => item === entry)?.[1] ?? '';
  const reflexive = entry.endsWith('-se');
  const verb = reflexive ? entry.slice(0, -3) : entry;
  const forms = formsFor(verb);
  // Reflexive verbs: em llevo, m’he llevat, ens llevem.
  const self = (index: number, form: string) => (reflexive ? (/^[aeiouhàèéíòóú]/.test(form) ? ELIDED[index] : REFLEXIVE[index]) : '');
  const rows = (list: string[]) => list.map((form, index): [string, string] => [PERSONS[index], `${self(index, form)}${form}`]);
  const compound = (aux: string[], end: string) => aux.map((form, index): [string, string] => [PERSONS[index], `${self(index, form)}${form} ${end}`]);
  const que = (list: [string, string][]) => list.map(([person, form]): [string, string] => [person, `que ${form}`]);
  const infinitive = reflexive ? `${verb}-se` : verb;
  const tenses: VerbTense[] = [
    { name: 'Present', hint: 'present', rows: rows(forms.present) },
    { name: 'Passat perifràstic', hint: 'simple past (spoken: vaig + infinitive)', rows: compound(ANAR_PAST, verb) },
    { name: 'Perfet', hint: 'have done (today, this week)', rows: compound(HAVER.present, forms.participle) },
    { name: 'Imperfet', hint: 'used to / was doing', rows: rows(forms.imperfect) },
    { name: 'Plusquamperfet', hint: 'had done', rows: compound(HAVER.imperfect, forms.participle) },
    { name: 'Passat simple', hint: 'literary past', rows: rows(forms.ps) },
    { name: 'Futur', hint: 'will', rows: rows(forms.future) },
    { name: 'Futur perfet', hint: 'will have done', rows: compound(HAVER.future, forms.participle) },
    { name: 'Condicional', hint: 'would', rows: rows(forms.conditional) },
    { name: 'Condicional perfet', hint: 'would have done', rows: compound(HAVER.conditional, forms.participle) },
    { name: 'Present de subjuntiu', hint: 'that … (wishes, doubts)', rows: que(rows(forms.subjunctive)) },
    { name: 'Perfet de subjuntiu', hint: 'that … has done', rows: que(compound(HAVER.subjunctive, forms.participle)) },
    { name: 'Imperfet de subjuntiu', hint: 'if I did, that I did', rows: que(rows(forms.subjImperfect)) },
    { name: 'Plusquamperfet de subjuntiu', hint: 'if I had done', rows: que(compound(HAVER.subjImperfect, forms.participle)) },
  ];
  if (!['haver', 'poder', 'ploure'].includes(verb) && !reflexive) {
    tenses.push({ name: 'Imperatiu', hint: 'commands', rows: forms.imperative.map((form, index): [string, string] => [['tu', 'vostè', 'nosaltres', 'vosaltres', 'vostès'][index], `${form}!`]) });
  }
  return {
    infinitive,
    meaning,
    extra: [['Gerundi', forms.gerund], ['Participi', forms.participle]],
    tenses,
  };
}

export const catalanVerbs: VerbBook = {
  verbs: VERBS.map(([verb, meaning]) => [verb, meaning]),
  conjugate,
  ambiguous: ['em', 'et', 'es', 'ens', 'us', 'com', 'per', 'que', 'casa', 'casa', 'cases', 'sopar', 'dinar', 'esmorzar', 'passeig', 'treball', 'canvi', 'menjar', 'van', 'vaig'],
};
