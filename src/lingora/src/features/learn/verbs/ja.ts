import type { VerbBook, VerbTables, VerbTense } from './types';

// Japanese: the 200 most used verbs with every form. Japanese verbs do not
// change by person; they change by politeness, time, yes/no and mood. Godan
// verbs (かく → かきます) and ichidan verbs (たべる → たべます) follow their
// pattern, する and くる are irregular. Forms are written in kana with a
// romanisation, like the course.

type Group = 'u' | 'ru' | 'suru' | 'kuru';

/** [kana, kanji, meaning, group (ichidan verbs ending in -iru / -eru are marked ru)]. Most frequent first. */
const LIST: [string, string, string, Group][] = [
  ['する', 'する', 'to do', 'suru'], ['いる', '居る', 'to be (people, animals)', 'ru'], ['ある', '有る', 'to be (things)', 'u'], ['なる', '成る', 'to become', 'u'], ['いう', '言う', 'to say', 'u'],
  ['いく', '行く', 'to go', 'u'], ['くる', '来る', 'to come', 'kuru'], ['みる', '見る', 'to see', 'ru'], ['おもう', '思う', 'to think', 'u'], ['できる', '出来る', 'can, to be able', 'ru'],
  ['もつ', '持つ', 'to hold, to have', 'u'], ['わかる', '分かる', 'to understand', 'u'], ['しる', '知る', 'to get to know', 'u'], ['かんがえる', '考える', 'to think about', 'ru'], ['きく', '聞く', 'to hear, to ask', 'u'],
  ['つかう', '使う', 'to use', 'u'], ['たべる', '食べる', 'to eat', 'ru'], ['のむ', '飲む', 'to drink', 'u'], ['かう', '買う', 'to buy', 'u'], ['うる', '売る', 'to sell', 'u'],
  ['よむ', '読む', 'to read', 'u'], ['かく', '書く', 'to write', 'u'], ['はなす', '話す', 'to speak', 'u'], ['まつ', '待つ', 'to wait', 'u'], ['あう', '会う', 'to meet', 'u'],
  ['かえる', '帰る', 'to go home', 'u'], ['はいる', '入る', 'to enter', 'u'], ['でる', '出る', 'to go out, to leave', 'ru'], ['ねる', '寝る', 'to sleep', 'ru'], ['おきる', '起きる', 'to get up', 'ru'],
  ['すむ', '住む', 'to live (somewhere)', 'u'], ['はたらく', '働く', 'to work', 'u'], ['やすむ', '休む', 'to rest', 'u'], ['あそぶ', '遊ぶ', 'to play', 'u'], ['およぐ', '泳ぐ', 'to swim', 'u'],
  ['はしる', '走る', 'to run', 'u'], ['あるく', '歩く', 'to walk', 'u'], ['のる', '乗る', 'to ride, to get on', 'u'], ['おりる', '降りる', 'to get off', 'ru'], ['とまる', '止まる', 'to stop', 'u'],
  ['まがる', '曲がる', 'to turn', 'u'], ['わたる', '渡る', 'to cross', 'u'], ['つく', '着く', 'to arrive', 'u'], ['でかける', '出かける', 'to go out', 'ru'], ['もどる', '戻る', 'to return', 'u'],
  ['あける', '開ける', 'to open', 'ru'], ['しめる', '閉める', 'to close', 'ru'], ['つける', '付ける', 'to switch on', 'ru'], ['けす', '消す', 'to switch off', 'u'], ['おく', '置く', 'to put', 'u'],
  ['とる', '取る', 'to take', 'u'], ['あげる', '上げる', 'to give', 'ru'], ['もらう', '貰う', 'to receive', 'u'], ['くれる', '呉れる', 'to give (to me)', 'ru'], ['かす', '貸す', 'to lend', 'u'],
  ['かりる', '借りる', 'to borrow', 'ru'], ['かえす', '返す', 'to give back', 'u'], ['おくる', '送る', 'to send', 'u'], ['もってくる', '持って来る', 'to bring', 'kuru'], ['つくる', '作る', 'to make', 'u'],
  ['りょうりする', '料理する', 'to cook', 'suru'], ['あらう', '洗う', 'to wash', 'u'], ['そうじする', '掃除する', 'to clean', 'suru'], ['せんたくする', '洗濯する', 'to do laundry', 'suru'], ['きる', '着る', 'to wear (top)', 'ru'],
  ['はく', '履く', 'to wear (shoes, trousers)', 'u'], ['ぬぐ', '脱ぐ', 'to take off', 'u'], ['あびる', '浴びる', 'to shower', 'ru'], ['みがく', '磨く', 'to brush, to polish', 'u'], ['すわる', '座る', 'to sit', 'u'],
  ['たつ', '立つ', 'to stand', 'u'], ['ならう', '習う', 'to learn (from someone)', 'u'], ['べんきょうする', '勉強する', 'to study', 'suru'], ['おしえる', '教える', 'to teach', 'ru'], ['おぼえる', '覚える', 'to remember', 'ru'],
  ['わすれる', '忘れる', 'to forget', 'ru'], ['しつもんする', '質問する', 'to ask a question', 'suru'], ['こたえる', '答える', 'to answer', 'ru'], ['せつめいする', '説明する', 'to explain', 'suru'], ['しらべる', '調べる', 'to look up', 'ru'],
  ['みせる', '見せる', 'to show', 'ru'], ['みつける', '見つける', 'to find', 'ru'], ['さがす', '探す', 'to look for', 'u'], ['なくす', '無くす', 'to lose', 'u'], ['おとす', '落とす', 'to drop', 'u'],
  ['おちる', '落ちる', 'to fall', 'ru'], ['こわす', '壊す', 'to break', 'u'], ['こわれる', '壊れる', 'to get broken', 'ru'], ['なおす', '直す', 'to fix', 'u'], ['つかれる', '疲れる', 'to get tired', 'ru'],
  ['わらう', '笑う', 'to laugh', 'u'], ['なく', '泣く', 'to cry', 'u'], ['おこる', '怒る', 'to get angry', 'u'], ['よろこぶ', '喜ぶ', 'to be glad', 'u'], ['こまる', '困る', 'to be in trouble', 'u'],
  ['あいする', '愛する', 'to love', 'suru'], ['すきになる', '好きになる', 'to come to like', 'u'], ['まなぶ', '学ぶ', 'to learn', 'u'], ['うたう', '歌う', 'to sing', 'u'], ['おどる', '踊る', 'to dance', 'u'],
  ['ひく', '弾く', 'to play (an instrument)', 'u'], ['えがく', '描く', 'to draw', 'u'], ['とる_', '撮る', 'to take (a photo)', 'u'], ['みせる_', '', '', 'ru'], ['ふる', '降る', 'to fall (rain, snow)', 'u'],
  ['はれる', '晴れる', 'to clear up', 'ru'], ['ふく', '吹く', 'to blow', 'u'], ['さく', '咲く', 'to bloom', 'u'], ['ちる', '散る', 'to scatter', 'u'], ['かわる', '変わる', 'to change', 'u'],
  ['かえる_', '変える', 'to change (something)', 'ru'], ['はじめる', '始める', 'to begin (something)', 'ru'], ['はじまる', '始まる', 'to begin', 'u'], ['おわる', '終わる', 'to end', 'u'], ['つづける', '続ける', 'to continue', 'ru'],
  ['やめる', '止める', 'to quit', 'ru'], ['きめる', '決める', 'to decide', 'ru'], ['えらぶ', '選ぶ', 'to choose', 'u'], ['たのむ', '頼む', 'to ask for, to order', 'u'], ['ちゅうもんする', '注文する', 'to order', 'suru'],
  ['はらう', '払う', 'to pay', 'u'], ['よやくする', '予約する', 'to book', 'suru'], ['りょこうする', '旅行する', 'to travel', 'suru'], ['さんぽする', '散歩する', 'to go for a walk', 'suru'], ['うんてんする', '運転する', 'to drive', 'suru'],
  ['でんわする', '電話する', 'to phone', 'suru'], ['しょうかいする', '紹介する', 'to introduce', 'suru'], ['けっこんする', '結婚する', 'to marry', 'suru'], ['しぬ', '死ぬ', 'to die', 'u'], ['うまれる', '生まれる', 'to be born', 'ru'],
  ['いきる', '生きる', 'to live', 'ru'], ['そだつ', '育つ', 'to grow up', 'u'], ['そだてる', '育てる', 'to raise', 'ru'], ['てつだう', '手伝う', 'to help', 'u'], ['たすける', '助ける', 'to save, to help', 'ru'],
  ['まもる', '守る', 'to protect', 'u'], ['まける', '負ける', 'to lose (a game)', 'ru'], ['かつ', '勝つ', 'to win', 'u'], ['なげる', '投げる', 'to throw', 'ru'], ['うける', '受ける', 'to receive, to take (a test)', 'ru'],
  ['とどく', '届く', 'to arrive (mail)', 'u'], ['とどける', '届ける', 'to deliver', 'ru'], ['ひらく', '開く', 'to open', 'u'], ['とじる', '閉じる', 'to close', 'ru'], ['いれる', '入れる', 'to put in', 'ru'],
  ['だす', '出す', 'to take out, to send', 'u'], ['ひっこす', '引っ越す', 'to move house', 'u'], ['すてる', '捨てる', 'to throw away', 'ru'], ['ひろう', '拾う', 'to pick up', 'u'], ['あつめる', '集める', 'to collect', 'ru'],
  ['ならべる', '並べる', 'to line up', 'ru'], ['かける', '掛ける', 'to hang, to call', 'ru'], ['かぶる', '被る', 'to wear (a hat)', 'u'], ['わける', '分ける', 'to divide, to share', 'ru'], ['きる_', '切る', 'to cut', 'u'],
  ['まぜる', '混ぜる', 'to mix', 'ru'], ['やく', '焼く', 'to grill, to bake', 'u'], ['にる', '煮る', 'to boil, to simmer', 'ru'], ['あじわう', '味わう', 'to taste', 'u'], ['におう', '匂う', 'to smell', 'u'],
  ['かんじる', '感じる', 'to feel', 'ru'], ['しんじる', '信じる', 'to believe', 'ru'], ['ねがう', '願う', 'to wish', 'u'], ['いのる', '祈る', 'to pray', 'u'], ['まねく', '招く', 'to invite', 'u'],
  ['いわう', '祝う', 'to celebrate', 'u'], ['あやまる', '謝る', 'to apologise', 'u'], ['ゆるす', '許す', 'to forgive, to allow', 'u'], ['やくそくする', '約束する', 'to promise', 'suru'], ['さそう', '誘う', 'to invite (out)', 'u'],
  ['のぼる', '登る', 'to climb', 'u'], ['とぶ', '飛ぶ', 'to fly, to jump', 'u'], ['うごく', '動く', 'to move', 'u'], ['うごかす', '動かす', 'to move (something)', 'u'], ['おす', '押す', 'to push', 'u'],
  ['ひっぱる', '引っ張る', 'to pull', 'u'], ['さわる', '触る', 'to touch', 'u'], ['だく', '抱く', 'to hug', 'u'], ['よぶ', '呼ぶ', 'to call', 'u'], ['さけぶ', '叫ぶ', 'to shout', 'u'],
  ['つたえる', '伝える', 'to tell, to pass on', 'ru'], ['しらせる', '知らせる', 'to inform', 'ru'], ['きこえる', '聞こえる', 'to be audible', 'ru'], ['みえる', '見える', 'to be visible', 'ru'], ['にあう', '似合う', 'to suit', 'u'],
  ['まにあう', '間に合う', 'to be in time', 'u'], ['おくれる', '遅れる', 'to be late', 'ru'], ['いそぐ', '急ぐ', 'to hurry', 'u'], ['すぎる', '過ぎる', 'to pass', 'ru'], ['すごす', '過ごす', 'to spend (time)', 'u'],
  ['のこる', '残る', 'to remain', 'u'], ['のこす', '残す', 'to leave (behind)', 'u'], ['たりる', '足りる', 'to be enough', 'ru'], ['ふえる', '増える', 'to increase', 'ru'], ['へる', '減る', 'to decrease', 'u'],
  ['おもいだす', '思い出す', 'to recall', 'u'], ['うたがう', '疑う', 'to doubt', 'u'],
  ['かよう', '通う', 'to commute', 'u'], ['うつ', '打つ', 'to hit', 'u'], ['もつ_', '', '', 'u'], ['ねむる', '眠る', 'to sleep', 'u'], ['ゆめをみる', '夢を見る', 'to dream', 'ru'],
];

const CLEAN = LIST.filter(([kana, , meaning]) => meaning && kana).map(([kana, kanji, meaning, group]): [string, string, string, Group] => [kana.replace(/_$/, ''), kanji, meaning, group]);
/** Same kana, different verb (かえる 帰る / 変える): the key adds the kanji. */
const keyOf = (kana: string, kanji: string) => (CLEAN.filter(([other]) => other === kana).length > 1 ? `${kana}（${kanji}）` : kana);
const ENTRIES = CLEAN.map(([kana, kanji, meaning, group]) => ({ key: keyOf(kana, kanji), kana, kanji, meaning, group })).slice(0, 200);

// ---- Kana helpers -------------------------------------------------------------

const ROWS: Record<string, string[]> = {
  う: ['わ', 'い', 'う', 'え', 'お'], く: ['か', 'き', 'く', 'け', 'こ'], ぐ: ['が', 'ぎ', 'ぐ', 'げ', 'ご'], す: ['さ', 'し', 'す', 'せ', 'そ'],
  つ: ['た', 'ち', 'つ', 'て', 'と'], ぬ: ['な', 'に', 'ぬ', 'ね', 'の'], ぶ: ['ば', 'び', 'ぶ', 'べ', 'ぼ'], む: ['ま', 'み', 'む', 'め', 'も'], る: ['ら', 'り', 'る', 'れ', 'ろ'],
};
const row = (verb: string, index: number) => verb.slice(0, -1) + ROWS[verb.slice(-1)][index];

function teTa(verb: string, group: Group): [string, string] {
  if (group === 'ru') return [verb.slice(0, -1) + 'て', verb.slice(0, -1) + 'た'];
  if (verb.endsWith('いく')) return [verb.slice(0, -1) + 'って', verb.slice(0, -1) + 'った'];
  const stem = verb.slice(0, -1);
  switch (verb.slice(-1)) {
    case 'う': case 'つ': case 'る': return [stem + 'って', stem + 'った'];
    case 'む': case 'ぶ': case 'ぬ': return [stem + 'んで', stem + 'んだ'];
    case 'く': return [stem + 'いて', stem + 'いた'];
    case 'ぐ': return [stem + 'いで', stem + 'いだ'];
    default: return [stem + 'して', stem + 'した'];
  }
}

const KANA: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o', か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo', た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do', な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no', は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po', ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo', ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'n',
};
const SMALL: Record<string, string> = { ゃ: 'ya', ゅ: 'yu', ょ: 'yo' };

/** Hepburn romanisation of a kana word (long vowels written out: ou, ii). */
export function romaji(kana: string): string {
  let out = '';
  for (let index = 0; index < kana.length; index++) {
    const char = kana[index];
    const next = kana[index + 1];
    if (char === 'っ') { const following = KANA[next] ?? ''; out += following.startsWith('ch') ? 't' : following[0] ?? ''; continue; }
    if (next && SMALL[next]) {
      const base = KANA[char] ?? char;
      out += (/^(shi|chi|ji)$/.test(base) ? base.slice(0, -1) + SMALL[next].slice(1) : base.slice(0, -1) + SMALL[next]);
      index++;
      continue;
    }
    if (char === ' ' || char === '、') { out += char === ' ' ? ' ' : ', '; continue; }
    out += KANA[char] ?? char;
  }
  return out;
}

// ---- Conjugation ----------------------------------------------------------------

function forms(verb: string, group: Group) {
  if (group === 'suru' || group === 'kuru') {
    const isSuru = group === 'suru';
    const head = verb.slice(0, isSuru ? -2 : -2);
    const [s, n, e, te, ta] = isSuru ? ['し', 'し', 'すれ', 'して', 'した'] : ['き', 'こ', 'くれ', 'きて', 'きた'];
    return {
      dict: verb, masu: head + s, nai: head + n + 'ない', te: head + te, ta: head + ta, ba: head + e + 'ば',
      potential: head + (isSuru ? 'できる' : 'こられる'), volitional: head + (isSuru ? 'しよう' : 'こよう'),
      imperative: head + (isSuru ? 'しろ' : 'こい'), passive: head + (isSuru ? 'される' : 'こられる'), causative: head + (isSuru ? 'させる' : 'こさせる'),
    };
  }
  if (group === 'ru') {
    const stem = verb.slice(0, -1);
    return {
      dict: verb, masu: stem, nai: stem + 'ない', te: stem + 'て', ta: stem + 'た', ba: stem + 'れば', potential: stem + 'られる',
      volitional: stem + 'よう', imperative: stem + 'ろ', passive: stem + 'られる', causative: stem + 'させる',
    };
  }
  const [te, ta] = teTa(verb, group);
  return {
    dict: verb, masu: row(verb, 1), nai: verb === 'ある' ? 'ない' : row(verb, 0) + 'ない', te, ta, ba: row(verb, 3) + 'ば',
    potential: row(verb, 3) + 'る', volitional: row(verb, 4) + 'う', imperative: row(verb, 3),
    passive: row(verb, 0) + 'れる', causative: row(verb, 0) + 'せる',
  };
}

export function conjugate(verb: string): VerbTables {
  const entry = ENTRIES.find((item) => item.key === verb)!;
  const { kana, kanji, meaning, group } = entry;
  const f = forms(kana, group);
  const naiStem = f.nai.slice(0, -2);
  const show = (kana: string): string => `${kana} (${romaji(kana)})`;
  const tense = (name: string, hint: string, rows: [string, string][]): VerbTense => ({ name, hint, rows: rows.map(([label, kana]) => [label, show(kana)]) });
  const tenses: VerbTense[] = [
    tense('Present (non-past)', 'now, habits and the future', [
      ['polite', f.masu + 'ます'], ['polite, negative', f.masu + 'ません'], ['plain', f.dict], ['plain, negative', f.nai],
    ]),
    tense('Past', 'past', [
      ['polite', f.masu + 'ました'], ['polite, negative', f.masu + 'ませんでした'], ['plain', f.ta], ['plain, negative', naiStem + 'なかった'],
    ]),
    tense('-te form', 'joining verbs, requests', [
      ['te-form', f.te], ['please …', f.te + 'ください'], ['please don’t …', f.nai + 'でください'],
    ]),
    tense('Progressive', 'is doing / state', [
      ['polite', f.te + 'います'], ['plain', f.te + 'いる'], ['polite, past', f.te + 'いました'],
    ]),
    tense('Want to', 'I want to …', [
      ['polite', f.masu + 'たいです'], ['plain', f.masu + 'たい'], ['negative', f.masu + 'たくない'],
    ]),
    tense('Volitional', 'let’s … / I’ll …', [['polite', f.masu + 'ましょう'], ['plain', f.volitional]]),
    tense('Potential', 'can', [['plain', f.potential], ['polite', f.potential.slice(0, -1) + 'ます']]),
    tense('Conditional', 'if …', [['-ba', f.ba], ['-tara', f.ta + 'ら']]),
    tense('Imperative', 'commands (blunt)', [['plain', f.imperative], ['negative', f.dict + 'な']]),
    tense('Passive', 'is done (by)', [['plain', f.passive]]),
    tense('Causative', 'makes / lets someone …', [['plain', f.causative]]),
  ];
  return {
    infinitive: kanji !== kana ? `${kana}（${kanji}）` : kana,
    meaning,
    extra: [['Romaji', romaji(kana)], ['Group', group === 'u' ? 'godan (u-verb)' : group === 'ru' ? 'ichidan (ru-verb)' : 'irregular']],
    tenses,
  };
}

export const japaneseVerbs: VerbBook = {
  verbs: ENTRIES.map((item) => [item.key, item.meaning]),
  conjugate,
  ambiguous: [],
  // Japanese has no spaces: forms are found inside the sentence.
  matchInside: true,
};
