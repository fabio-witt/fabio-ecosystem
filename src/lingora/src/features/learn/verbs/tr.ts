import type { VerbBook, VerbTables, VerbTense } from './types';

// Turkish: the 200 most used verbs with every tense. Turkish verbs are very
// regular: endings follow vowel harmony (geliyorum, okuyorum, yapıyorum),
// t softens to d before a vowel (gitmek → gidiyor) and the aorist (geniş
// zaman) has a short list of exceptions (gelir, alır, bilir …).

const PERSONS = ['ben', 'sen', 'o', 'biz', 'siz', 'onlar'];

/** [infinitive, meaning]. Most frequent first. */
const LIST: [string, string][] = [
  ['olmak', 'to be, to become'], ['etmek', 'to do (with nouns)'], ['yapmak', 'to do, to make'], ['demek', 'to say'], ['gelmek', 'to come'],
  ['gitmek', 'to go'], ['vermek', 'to give'], ['almak', 'to take, to buy'], ['bilmek', 'to know'], ['görmek', 'to see'],
  ['istemek', 'to want'], ['bakmak', 'to look'], ['bulmak', 'to find'], ['çıkmak', 'to go out'], ['kalmak', 'to stay'],
  ['başlamak', 'to begin'], ['düşünmek', 'to think'], ['konuşmak', 'to speak'], ['söylemek', 'to say, to tell'], ['yaşamak', 'to live'],
  ['girmek', 'to enter'], ['getirmek', 'to bring'], ['anlamak', 'to understand'], ['çalışmak', 'to work, to study'], ['sevmek', 'to love, to like'],
  ['oturmak', 'to sit, to live'], ['tutmak', 'to hold'], ['koymak', 'to put'], ['beklemek', 'to wait'], ['okumak', 'to read'],
  ['yazmak', 'to write'], ['dinlemek', 'to listen'], ['duymak', 'to hear'], ['sormak', 'to ask'], ['cevap vermek', 'to answer'],
  ['yemek', 'to eat'], ['içmek', 'to drink'], ['uyumak', 'to sleep'], ['kalkmak', 'to get up'], ['yatmak', 'to lie down'],
  ['koşmak', 'to run'], ['yürümek', 'to walk'], ['dönmek', 'to return, to turn'], ['açmak', 'to open'], ['kapatmak', 'to close'],
  ['satın almak', 'to buy'], ['satmak', 'to sell'], ['ödemek', 'to pay'], ['öğrenmek', 'to learn'], ['öğretmek', 'to teach'],
  ['yardım etmek', 'to help'], ['bitirmek', 'to finish'], ['bitmek', 'to end'], ['unutmak', 'to forget'], ['hatırlamak', 'to remember'],
  ['seçmek', 'to choose'], ['kullanmak', 'to use'], ['göstermek', 'to show'], ['anlatmak', 'to tell, to explain'], ['açıklamak', 'to explain'],
  ['göndermek', 'to send'], ['aramak', 'to search, to call'], ['tanımak', 'to know (people)'], ['tanışmak', 'to get to know'], ['buluşmak', 'to meet'],
  ['sevinmek', 'to be glad'], ['gülmek', 'to laugh'], ['ağlamak', 'to cry'], ['korkmak', 'to be afraid'], ['inanmak', 'to believe'],
  ['ummak', 'to hope'], ['beğenmek', 'to like'], ['nefret etmek', 'to hate'], ['kazanmak', 'to win, to earn'], ['kaybetmek', 'to lose'],
  ['ölmek', 'to die'], ['doğmak', 'to be born'], ['büyümek', 'to grow'], ['düşmek', 'to fall'], ['binmek', 'to get on'],
  ['inmek', 'to get off, to go down'], ['çıkarmak', 'to take out'], ['taşımak', 'to carry'], ['atmak', 'to throw'], ['çekmek', 'to pull'],
  ['itmek', 'to push'], ['kırmak', 'to break'], ['kesmek', 'to cut'], ['pişirmek', 'to cook'], ['temizlemek', 'to clean'],
  ['yıkamak', 'to wash'], ['giymek', 'to wear, to put on'], ['çıkartmak', 'to take off'], ['seyahat etmek', 'to travel'], ['uçmak', 'to fly'],
  ['yüzmek', 'to swim'], ['dans etmek', 'to dance'], ['şarkı söylemek', 'to sing'], ['oynamak', 'to play'], ['izlemek', 'to watch'],
  ['ziyaret etmek', 'to visit'], ['davet etmek', 'to invite'], ['kutlamak', 'to celebrate'], ['dinlenmek', 'to rest'], ['eğlenmek', 'to have fun'],
  ['acıkmak', 'to get hungry'], ['susamak', 'to get thirsty'], ['yorulmak', 'to get tired'], ['hastalanmak', 'to get ill'], ['iyileşmek', 'to get better'],
  ['değişmek', 'to change (itself)'], ['değiştirmek', 'to change (something)'], ['taşınmak', 'to move house'], ['kiralamak', 'to rent'], ['ödünç almak', 'to borrow'],
  ['vermek_', ''], ['sürmek', 'to drive, to last'], ['park etmek', 'to park'], ['durmak', 'to stop, to stand'], ['durdurmak', 'to stop (something)'],
  ['geçmek', 'to pass'], ['geçirmek', 'to spend (time)'], ['harcamak', 'to spend (money)'], ['biriktirmek', 'to save'], ['saymak', 'to count'],
  ['ölçmek', 'to measure'], ['çizmek', 'to draw'], ['boyamak', 'to paint'], ['kurmak', 'to set up, to build'], ['yıkmak', 'to tear down'],
  ['tamir etmek', 'to repair'], ['fotoğraf çekmek', 'to take a photo'], ['telefon etmek', 'to phone'], ['mesaj atmak', 'to text'], ['tartışmak', 'to discuss, to argue'],
  ['olmak_', ''], ['karar vermek', 'to decide'], ['denemek', 'to try'], ['çalmak', 'to ring, to steal, to play'], ['yalan söylemek', 'to lie'],
  ['saklamak', 'to hide, to keep'], ['korumak', 'to protect'], ['kurtarmak', 'to save, to rescue'], ['öldürmek', 'to kill'], ['savaşmak', 'to fight'],
  ['rüya görmek', 'to dream'], ['uyanmak', 'to wake up'], ['yıkanmak', 'to wash oneself'], ['giyinmek', 'to get dressed'], ['hazırlamak', 'to prepare'],
  ['hazırlanmak', 'to get ready'], ['tatmak', 'to taste'], ['koklamak', 'to smell'], ['hissetmek', 'to feel'], ['fark etmek', 'to notice'],
  ['keşfetmek', 'to discover'], ['merak etmek', 'to wonder'], ['cesaret etmek', 'to dare'], ['izin vermek', 'to allow'], ['yasaklamak', 'to forbid'],
  ['teşekkür etmek', 'to thank'], ['özür dilemek', 'to apologise'], ['selamlamak', 'to greet'], ['sarılmak', 'to hug'], ['öpmek', 'to kiss'],
  ['evlenmek', 'to marry'], ['boşanmak', 'to divorce'], ['özlemek', 'to miss'], ['bırakmak', 'to leave, to let go'], ['ayrılmak', 'to leave, to separate'],
  ['takip etmek', 'to follow'], ['yönetmek', 'to manage'], ['planlamak', 'to plan'], ['düzenlemek', 'to organise'], ['önermek', 'to suggest'],
  ['teklif etmek', 'to offer'], ['istemek_', ''], ['kabul etmek', 'to accept'], ['reddetmek', 'to refuse'], ['başarmak', 'to succeed'],
  ['çevirmek', 'to translate, to turn'], ['tekrarlamak', 'to repeat'], ['telaffuz etmek', 'to pronounce'], ['hecelemek', 'to spell'], ['pratik yapmak', 'to practise'],
  ['alışveriş yapmak', 'to go shopping'], ['kahvaltı yapmak', 'to have breakfast'], ['yağmak', 'to rain, to snow'], ['esmek', 'to blow'], ['donmak', 'to freeze'],
  ['yanmak', 'to burn'], ['parlamak', 'to shine'], ['vurmak', 'to hit'], ['zıplamak', 'to jump'], ['tırmanmak', 'to climb'],
  ['yaklaşmak', 'to approach'], ['uzaklaşmak', 'to move away'], ['ulaşmak', 'to reach'], ['varmak', 'to arrive'], ['ayırmak', 'to separate, to book'],
  ['doldurmak', 'to fill'], ['boşaltmak', 'to empty'], ['paylaşmak', 'to share'], ['göndermek_', ''], ['taşımak_', ''],
  ['dokunmak', 'to touch'], ['bağırmak', 'to shout'], ['fısıldamak', 'to whisper'], ['söz vermek', 'to promise'], ['emin olmak', 'to be sure'],
];

const VERBS = LIST.filter(([verb]) => !verb.endsWith('_')).slice(0, 200);

/** One-syllable stems that take -ir / -ır in the aorist instead of -er / -ar. */
const AORIST_I = new Set(['al', 'bil', 'bul', 'dur', 'gel', 'gör', 'kal', 'ol', 'öl', 'san', 'var', 'ver', 'vur']);
/** Stems whose final t becomes d before a vowel. */
const SOFT_T = new Set(['git', 'et', 'tat', 'güt', 'dit']);

const BACK = /[aıou]/;
const lastVowel = (word: string) => [...word].reverse().find((char) => 'aeıioöuü'.includes(char)) ?? 'e';
/** Two-way harmony: a / e. */
const a2 = (word: string) => (BACK.test(lastVowel(word)) ? 'a' : 'e');
/** Four-way harmony: ı / i / u / ü. */
const i4 = (word: string) => ({ a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' } as Record<string, string>)[lastVowel(word)];
const voiceless = (word: string) => /[fstkçşhp]$/.test(word);
const endsVowel = (word: string) => /[aeıioöuü]$/.test(word);
const syllables = (word: string) => [...word].filter((char) => 'aeıioöuü'.includes(char)).length;

/** Stem before a vowel-initial suffix: git → gid, et → ed. */
const softened = (stem: string) => (SOFT_T.has(stem) ? stem.slice(0, -1) + 'd' : stem);

/** Personal endings after a tense suffix (type 1: geliyorum; type 2: geldim). */
function type1(base: string) {
  const v = i4(base);
  const y = endsVowel(base) ? 'y' : '';
  return [`${base}${y}${v}m`, `${base}s${v}n`, base, `${base}${y}${v}z`, `${base}s${v}n${v}z`, `${base}l${a2(base)}r`];
}
function type2(base: string) {
  const v = i4(base);
  return [`${base}m`, `${base}n`, base, `${base}k`, `${base}n${v}z`, `${base}l${a2(base)}r`];
}

function conjugateStem(stem: string) {
  const soft = softened(stem);
  // ye- and de- raise their vowel before y: yiyecek, diyeceğim.
  const raised = stem === 'ye' ? 'yi' : stem === 'de' ? 'di' : soft;
  const mak = a2(stem) === 'a' ? 'mak' : 'mek';
  // Present continuous: -iyor (gel-iyor, oku-yor, ye → yiyor, de → diyor).
  const yor = stem === 'ye' ? 'yiyor' : stem === 'de' ? 'diyor'
    : endsVowel(stem) ? stem.slice(0, -1) + i4(stem.slice(0, -1)) + 'yor' : soft + i4(stem) + 'yor';
  const present = type1(yor).map((form) => form.replace(/yorım|yorim|yorüm/, 'yorum').replace(/yors[ıiü]n/, 'yorsun').replace(/yor[ıiü]z/, 'yoruz').replace(/yorsunuz|yors[ıiü]n[ıiü]z/, 'yorsunuz').replace(/yorler/, 'yorlar'));
  const negYor = stem + 'm' + i4(stem) + 'yor';
  const negative = type1(negYor).map((form) => form.replace(/yorım|yorim|yorüm/, 'yorum').replace(/yors[ıiü]n/, 'yorsun').replace(/yor[ıiü]z/, 'yoruz').replace(/yorsunuz|yors[ıiü]n[ıiü]z/, 'yorsunuz').replace(/yorler/, 'yorlar'));
  // Past -di (yaptı, geldi).
  const past = type2(stem + (voiceless(stem) ? 't' : 'd') + i4(stem));
  // Reported past -miş.
  const reported = type1(stem + 'm' + i4(stem) + 'ş');
  // Future -ecek (k → ğ before a vowel).
  const future = type1(raised + (endsVowel(stem) ? 'y' : '') + a2(stem) + 'c' + a2(stem) + 'k').map((form, index) =>
    index === 0 || index === 3 ? form.replace(/k([ıi][mz])$/, 'ğ$1') : form);
  // Aorist (geniş zaman).
  const aoristBase = endsVowel(stem) ? stem + 'r'
    : syllables(stem) === 1 && !AORIST_I.has(stem) ? soft + a2(stem) + 'r'
      : soft + i4(stem) + 'r';
  const aorist = type1(aoristBase);
  const m = 'm' + a2(stem);
  const negAorist = [`${stem}${m}m`, `${stem}${m}zs${i4(m)}n`, `${stem}${m}z`, `${stem}${m}y${i4(m)}z`, `${stem}${m}zs${i4(m)}n${i4(m)}z`, `${stem}${m}zl${a2(stem)}r`];
  // Past continuous (-iyordu).
  const pastContinuous = type2(yor + 'du');
  // Necessity -meli.
  const necessity = type1(stem + 'm' + a2(stem) + 'l' + (a2(stem) === 'a' ? 'ı' : 'i'));
  // Conditional -se.
  const conditional = type2(stem + 's' + a2(stem));
  // Optative.
  const opt = raised + (endsVowel(stem) ? 'y' : '') + a2(stem);
  const optative = [`${opt}y${i4(opt)}m`, `${opt}s${i4(opt)}n`, opt, `${opt}l${i4(opt)}m`, `${opt}s${i4(opt)}n${i4(opt)}z`, `${opt}l${a2(opt)}r`];
  // Imperative.
  const imperative = [stem, `${stem}s${i4(stem)}n`, `${stem === 'ye' ? 'yi' : soft}${endsVowel(stem) ? 'y' : ''}${i4(stem)}n`, `${stem}s${i4(stem)}nl${a2(stem)}r`];
  return { present, negative, past, reported, future, aorist, negAorist, pastContinuous, necessity, conditional, optative, imperative, mak };
}

export function conjugate(verb: string): VerbTables {
  const meaning = VERBS.find(([item]) => item === verb)?.[1] ?? '';
  const words = verb.split(' ');
  const head = words.slice(0, -1).join(' ');
  const last = words[words.length - 1];
  const stem = last.replace(/m[ae]k$/, '');
  const forms = conjugateStem(stem);
  const join = (form: string) => (head ? `${head} ${form}` : form);
  const rows = (list: string[]) => list.map((form, index): [string, string] => [PERSONS[index], join(form)]);
  const tenses: VerbTense[] = [
    { name: 'Şimdiki zaman', hint: 'present (now)', rows: rows(forms.present) },
    { name: 'Şimdiki zaman (olumsuz)', hint: 'present, negative', rows: rows(forms.negative) },
    { name: 'Geniş zaman', hint: 'habits, general truths', rows: rows(forms.aorist) },
    { name: 'Geniş zaman (olumsuz)', hint: 'habits, negative', rows: rows(forms.negAorist) },
    { name: 'Görülen geçmiş zaman', hint: 'past (seen)', rows: rows(forms.past) },
    { name: 'Duyulan geçmiş zaman', hint: 'past (heard, apparently)', rows: rows(forms.reported) },
    { name: 'Şimdiki zamanın hikâyesi', hint: 'was doing', rows: rows(forms.pastContinuous) },
    { name: 'Gelecek zaman', hint: 'will', rows: rows(forms.future) },
    { name: 'Gereklilik kipi', hint: 'must', rows: rows(forms.necessity) },
    { name: 'Dilek-şart kipi', hint: 'if …', rows: rows(forms.conditional) },
    { name: 'İstek kipi', hint: 'let me … / shall we …', rows: rows(forms.optative) },
    { name: 'Emir kipi', hint: 'commands', rows: forms.imperative.map((form, index): [string, string] => [['sen', 'o', 'siz', 'onlar'][index], `${join(form)}!`]) },
  ];
  return { infinitive: verb, meaning, extra: [['Kök (stem)', join(stem)]], tenses };
}

export const turkishVerbs: VerbBook = {
  verbs: VERBS.map(([verb, meaning]) => [verb, meaning]),
  conjugate,
  ambiguous: ['ben', 'sen', 'biz', 'siz', 'onlar', 'yemek', 'çay', 'gel', 'al', 'ver', 'kal', 'ol', 'yaz', 'say', 'at', 'iç', 'aç', 'git', 'bil'],
};
