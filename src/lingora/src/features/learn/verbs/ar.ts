import type { VerbBook, VerbTables, VerbTense } from './types';

// Modern Standard Arabic: the 200 most used verbs, fully vowelled, with a
// transliteration. Each verb gives its past (he) and present (he) form and its
// type: sound verbs and the derived forms follow one pattern, hollow (قال),
// defective (مشى, دعا, نسي), assimilated (وصل) and doubled (ظنّ) verbs have
// their own. Shown are the most used persons; dual and feminine plural are left
// out, as in most learner tables.

type Kind = 'sound' | 'hollow' | 'def-i' | 'def-u' | 'def-a' | 'doubled' | 'assim' | 'irregular';

/** past (he) | present (he) | meaning | kind | short past stem (hollow verbs: قُلْ) | imperative (you, m) if irregular */
const DATA = `
كانَ|يَكُونُ|to be|hollow|كُنْ|كُنْ
قالَ|يَقُولُ|to say|hollow|قُلْ|قُلْ
ذَهَبَ|يَذْهَبُ|to go|sound||
جاءَ|يَجِيءُ|to come|hollow|جِئْ|تَعالَ
رَأَى|يَرَى|to see|irregular||
أَرادَ|يُرِيدُ|to want|hollow|أَرَدْ|
عَرَفَ|يَعْرِفُ|to know|sound||
أَكَلَ|يَأْكُلُ|to eat|sound||كُلْ
شَرِبَ|يَشْرَبُ|to drink|sound||
كَتَبَ|يَكْتُبُ|to write|sound||
قَرَأَ|يَقْرَأُ|to read|sound||
فَتَحَ|يَفْتَحُ|to open|sound||
دَرَسَ|يَدْرُسُ|to study|sound||
عَمِلَ|يَعْمَلُ|to work, to do|sound||
سَكَنَ|يَسْكُنُ|to live (somewhere)|sound||
جَلَسَ|يَجْلِسُ|to sit|sound||
خَرَجَ|يَخْرُجُ|to go out|sound||
دَخَلَ|يَدْخُلُ|to enter|sound||
رَجَعَ|يَرْجِعُ|to return|sound||
سَمِعَ|يَسْمَعُ|to hear|sound||
فَهِمَ|يَفْهَمُ|to understand|sound||
أَخَذَ|يَأْخُذُ|to take|sound||خُذْ
سَأَلَ|يَسْأَلُ|to ask|sound||
طَلَبَ|يَطْلُبُ|to request, to order|sound||
لَعِبَ|يَلْعَبُ|to play|sound||
رَكِبَ|يَرْكَبُ|to ride|sound||
نَزَلَ|يَنْزِلُ|to go down, to get off|sound||
صَعِدَ|يَصْعَدُ|to go up|sound||
وَصَلَ|يَصِلُ|to arrive|assim||
وَجَدَ|يَجِدُ|to find|assim||
وَضَعَ|يَضَعُ|to put|assim||
وَقَفَ|يَقِفُ|to stand, to stop|assim||
نامَ|يَنامُ|to sleep|hollow|نِمْ|نَمْ
زارَ|يَزُورُ|to visit|hollow|زُرْ|زُرْ
عادَ|يَعُودُ|to come back|hollow|عُدْ|عُدْ
باعَ|يَبِيعُ|to sell|hollow|بِعْ|بِعْ
قامَ|يَقُومُ|to get up|hollow|قُمْ|قُمْ
طارَ|يَطِيرُ|to fly|hollow|طِرْ|طِرْ
صامَ|يَصُومُ|to fast|hollow|صُمْ|صُمْ
خافَ|يَخافُ|to be afraid|hollow|خِفْ|خَفْ
عاشَ|يَعِيشُ|to live|hollow|عِشْ|عِشْ
ماتَ|يَمُوتُ|to die|hollow|مُتْ|مُتْ
مَشَى|يَمْشِي|to walk|def-i||
بَكَى|يَبْكِي|to cry|def-i||
جَرَى|يَجْرِي|to run|def-i||
رَمَى|يَرْمِي|to throw|def-i||
دَعا|يَدْعُو|to invite, to call|def-u||
نَسِيَ|يَنْسَى|to forget|def-a||
بَقِيَ|يَبْقَى|to stay|def-a||
لَقِيَ|يَلْقَى|to meet, to find|def-a||
ظَنَّ|يَظُنُّ|to think, to suppose|doubled|ظَنَنْ|ظُنَّ
رَدَّ|يَرُدُّ|to answer, to give back|doubled|رَدَدْ|رُدَّ
مَرَّ|يَمُرُّ|to pass|doubled|مَرَرْ|مُرَّ
دَلَّ|يَدُلُّ|to show the way|doubled|دَلَلْ|دُلَّ
ضَحِكَ|يَضْحَكُ|to laugh|sound||
حَمَلَ|يَحْمِلُ|to carry|sound||
غَسَلَ|يَغْسِلُ|to wash|sound||
طَبَخَ|يَطْبُخُ|to cook|sound||
لَبِسَ|يَلْبَسُ|to wear|sound||
سَبَحَ|يَسْبَحُ|to swim|sound||
رَسَمَ|يَرْسُمُ|to draw|sound||
نَجَحَ|يَنْجَحُ|to succeed|sound||
خَسِرَ|يَخْسَرُ|to lose|sound||
كَسَرَ|يَكْسِرُ|to break|sound||
قَطَعَ|يَقْطَعُ|to cut|sound||
تَرَكَ|يَتْرُكُ|to leave|sound||
بَحَثَ|يَبْحَثُ|to search|sound||
شَكَرَ|يَشْكُرُ|to thank|sound||
حَفِظَ|يَحْفَظُ|to memorise, to keep|sound||
نَظَرَ|يَنْظُرُ|to look|sound||
شَعَرَ|يَشْعُرُ|to feel|sound||
صَنَعَ|يَصْنَعُ|to make|sound||
دَفَعَ|يَدْفَعُ|to pay, to push|sound||
سَرَقَ|يَسْرِقُ|to steal|sound||
حَضَرَ|يَحْضُرُ|to attend, to come|sound||
سَكَتَ|يَسْكُتُ|to be silent|sound||
قَتَلَ|يَقْتُلُ|to kill|sound||
مَنَعَ|يَمْنَعُ|to forbid|sound||
زَرَعَ|يَزْرَعُ|to plant|sound||
جَمَعَ|يَجْمَعُ|to collect|sound||
ضَرَبَ|يَضْرِبُ|to hit|sound||
سَمَحَ|يَسْمَحُ|to allow|sound||
بَدَأَ|يَبْدَأُ|to begin|sound||
كَبِرَ|يَكْبَرُ|to grow up|sound||
تَعِبَ|يَتْعَبُ|to get tired|sound||
فَرِحَ|يَفْرَحُ|to be glad|sound||
غَضِبَ|يَغْضَبُ|to get angry|sound||
حَزِنَ|يَحْزَنُ|to be sad|sound||
كَلَّمَ|يُكَلِّمُ|to speak to|sound||
عَلَّمَ|يُعَلِّمُ|to teach|sound||
دَرَّسَ|يُدَرِّسُ|to teach (a subject)|sound||
فَكَّرَ|يُفَكِّرُ|to think|sound||
قَرَّرَ|يُقَرِّرُ|to decide|sound||
جَرَّبَ|يُجَرِّبُ|to try|sound||
حَضَّرَ|يُحَضِّرُ|to prepare|sound||
رَتَّبَ|يُرَتِّبُ|to tidy, to arrange|sound||
نَظَّفَ|يُنَظِّفُ|to clean|sound||
غَيَّرَ|يُغَيِّرُ|to change|sound||
صَدَّقَ|يُصَدِّقُ|to believe|sound||
سَلَّمَ|يُسَلِّمُ|to greet, to hand over|sound||
فَضَّلَ|يُفَضِّلُ|to prefer|sound||
دَخَّنَ|يُدَخِّنُ|to smoke|sound||
صَلَّحَ|يُصَلِّحُ|to repair|sound||
وَصَّلَ|يُوَصِّلُ|to deliver, to give a lift|sound||
ذَكَّرَ|يُذَكِّرُ|to remind|sound||
سافَرَ|يُسافِرُ|to travel|sound||
ساعَدَ|يُساعِدُ|to help|sound||
شاهَدَ|يُشاهِدُ|to watch|sound||
قابَلَ|يُقابِلُ|to meet|sound||
حاوَلَ|يُحاوِلُ|to try|sound||
ناقَشَ|يُناقِشُ|to discuss|sound||
شارَكَ|يُشارِكُ|to take part, to share|sound||
راسَلَ|يُراسِلُ|to write to|sound||
تابَعَ|يُتابِعُ|to follow|sound||
عامَلَ|يُعامِلُ|to treat|sound||
أَرْسَلَ|يُرْسِلُ|to send|sound||
أَكْمَلَ|يُكْمِلُ|to complete|sound||
أَخْبَرَ|يُخْبِرُ|to inform|sound||
أَحْضَرَ|يُحْضِرُ|to bring|sound||
أَغْلَقَ|يُغْلِقُ|to close|sound||
أَصْلَحَ|يُصْلِحُ|to repair|sound||
أَنْهَى|يُنْهِي|to finish|def-i||
أَعْطَى|يُعْطِي|to give|def-i||
أَحَبَّ|يُحِبُّ|to love, to like|doubled|أَحْبَبْ|أَحِبَّ
أَعْجَبَ|يُعْجِبُ|to please|sound||
أَمْكَنَ|يُمْكِنُ|to be possible|sound||
أَقامَ|يُقِيمُ|to stay, to reside|hollow|أَقَمْ|أَقِمْ
تَكَلَّمَ|يَتَكَلَّمُ|to speak|sound||
تَعَلَّمَ|يَتَعَلَّمُ|to learn|sound||
تَذَكَّرَ|يَتَذَكَّرُ|to remember|sound||
تَعَرَّفَ|يَتَعَرَّفُ|to get to know|sound||
تَأَخَّرَ|يَتَأَخَّرُ|to be late|sound||
تَوَقَّفَ|يَتَوَقَّفُ|to stop|sound||
تَخَرَّجَ|يَتَخَرَّجُ|to graduate|sound||
تَحَدَّثَ|يَتَحَدَّثُ|to talk|sound||
تَزَوَّجَ|يَتَزَوَّجُ|to marry|sound||
تَمَنَّى|يَتَمَنَّى|to wish|def-a||
تَناوَلَ|يَتَناوَلُ|to have (a meal)|sound||
تَعاوَنَ|يَتَعاوَنُ|to cooperate|sound||
تَبادَلَ|يَتَبادَلُ|to exchange|sound||
اِنْتَظَرَ|يَنْتَظِرُ|to wait|sound||
اِسْتَمَعَ|يَسْتَمِعُ|to listen|sound||
اِجْتَمَعَ|يَجْتَمِعُ|to meet (together)|sound||
اِحْتَفَلَ|يَحْتَفِلُ|to celebrate|sound||
اِشْتَرَى|يَشْتَرِي|to buy|def-i||
اِخْتارَ|يَخْتارُ|to choose|hollow|اِخْتَرْ|اِخْتَرْ
اِحْتاجَ|يَحْتاجُ|to need|hollow|اِحْتَجْ|
اِبْتَسَمَ|يَبْتَسِمُ|to smile|sound||
اِتَّصَلَ|يَتَّصِلُ|to call (phone)|sound||
اِنْتَقَلَ|يَنْتَقِلُ|to move|sound||
اِنْطَلَقَ|يَنْطَلِقُ|to set off|sound||
اِسْتَعْمَلَ|يَسْتَعْمِلُ|to use|sound||
اِسْتَخْدَمَ|يَسْتَخْدِمُ|to use|sound||
اِسْتَيْقَظَ|يَسْتَيْقِظُ|to wake up|sound||
اِسْتَطاعَ|يَسْتَطِيعُ|to be able|hollow|اِسْتَطَعْ|
اِسْتَراحَ|يَسْتَرِيحُ|to rest|hollow|اِسْتَرَحْ|اِسْتَرِحْ
اِسْتَقْبَلَ|يَسْتَقْبِلُ|to receive, to welcome|sound||
اِسْتَمَرَّ|يَسْتَمِرُّ|to continue|doubled|اِسْتَمْرَرْ|اِسْتَمِرَّ
اِسْتَمْتَعَ|يَسْتَمْتِعُ|to enjoy|sound||
اِعْتَذَرَ|يَعْتَذِرُ|to apologise|sound||
اِخْتَلَفَ|يَخْتَلِفُ|to differ|sound||
اِتَّفَقَ|يَتَّفِقُ|to agree|sound||
اِشْتَغَلَ|يَشْتَغِلُ|to work|sound||
اِسْتَأْجَرَ|يَسْتَأْجِرُ|to rent|sound||
اِسْتَغْرَقَ|يَسْتَغْرِقُ|to take (time)|sound||
اِنْتَهَى|يَنْتَهِي|to end|def-i||
تَمَشَّى|يَتَمَشَّى|to stroll|def-a||
تَغَيَّرَ|يَتَغَيَّرُ|to change (itself)|sound||
تَحَسَّنَ|يَتَحَسَّنُ|to improve|sound||
تَدَرَّبَ|يَتَدَرَّبُ|to train|sound||
تَسَوَّقَ|يَتَسَوَّقُ|to go shopping|sound||
تَصَرَّفَ|يَتَصَرَّفُ|to behave|sound||
تَعَشَّى|يَتَعَشَّى|to have dinner|def-a||
تَغَدَّى|يَتَغَدَّى|to have lunch|def-a||
فَطَرَ|يَفْطُرُ|to have breakfast|sound||
حَجَزَ|يَحْجِزُ|to book|sound||
سَجَّلَ|يُسَجِّلُ|to register, to record|sound||
صَوَّرَ|يُصَوِّرُ|to photograph|sound||
رَحَّبَ|يُرَحِّبُ|to welcome|sound||
وَدَّعَ|يُوَدِّعُ|to say goodbye|sound||
هَنَّأَ|يُهَنِّئُ|to congratulate|sound||
شَرَحَ|يَشْرَحُ|to explain|sound||
تَرْجَمَ|يُتَرْجِمُ|to translate|sound||
أَجابَ|يُجِيبُ|to answer|hollow|أَجَبْ|أَجِبْ
أَعادَ|يُعِيدُ|to repeat|hollow|أَعَدْ|أَعِدْ
أَشارَ|يُشِيرُ|to point|hollow|أَشَرْ|أَشِرْ
حاوَرَ|يُحاوِرُ|to talk with|sound||
وافَقَ|يُوافِقُ|to agree|sound||
صَرَفَ|يَصْرِفُ|to spend (money)|sound||
كَسَبَ|يَكْسِبُ|to earn|sound||
قَبِلَ|يَقْبَلُ|to accept|sound||
رَفَضَ|يَرْفُضُ|to refuse|sound||
وَعَدَ|يَعِدُ|to promise|assim||
سَقَطَ|يَسْقُطُ|to fall|sound||
هَرَبَ|يَهْرُبُ|to flee|sound||
عَبَرَ|يَعْبُرُ|to cross|sound||
سَحَبَ|يَسْحَبُ|to pull|sound||
لَمَسَ|يَلْمِسُ|to touch|sound||
شَمَّ|يَشَمُّ|to smell|doubled|شَمَمْ|شَمَّ
عَدَّ|يَعُدُّ|to count|doubled|عَدَدْ|عُدَّ
`;

type Entry = { past: string; present: string; meaning: string; kind: Kind; short?: string; imperative?: string };

/** Shadda first, then the vowel (كَلَّمَ is stored as ك َ ل ّ َ م َ), so endings and transliteration see the consonant. */
const norm = (text: string) => text.replace(/([َُِ])ّ/g, 'ّ$1');

const ENTRIES: Entry[] = norm(DATA).trim().split('\n').map((line) => line.split('|'))
  .map(([past, present, meaning, kind, short, imperative]) => ({ past, present, meaning, kind: kind as Kind, short: short || undefined, imperative: imperative || undefined }));

const VERBS = ENTRIES.slice(0, 200);

const PERSONS = ['أنا (anā)', 'أنتَ (anta)', 'أنتِ (anti)', 'هو (huwa)', 'هي (hiya)', 'نحن (naḥnu)', 'أنتم (antum)', 'هم (hum)'];

// ---- Transliteration -----------------------------------------------------------------

const LETTERS: Record<string, string> = {
  ب: 'b', ت: 't', ث: 'th', ج: 'j', ح: 'ḥ', خ: 'kh', د: 'd', ذ: 'dh', ر: 'r', ز: 'z', س: 's', ش: 'sh', ص: 'ṣ', ض: 'ḍ', ط: 'ṭ', ظ: 'ẓ',
  ع: 'ʿ', غ: 'gh', ف: 'f', ق: 'q', ك: 'k', ل: 'l', م: 'm', ن: 'n', ه: 'h', ء: 'ʾ', ئ: 'ʾ', ؤ: 'ʾ', ة: 'a',
};
const VOWELS: Record<string, string> = { 'َ': 'a', 'ِ': 'i', 'ُ': 'u' };

/** Simple transliteration of a fully vowelled word. */
export function translit(text: string): string {
  let out = '';
  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    const next = text[index + 1];
    const previous = out.slice(-1);
    if (char === ' ') { out += ' '; continue; }
    if (VOWELS[char]) { out += VOWELS[char]; continue; }
    if (char === 'ْ') continue;
    if (char === 'ّ') { out += out.match(/(th|kh|dh|sh|gh|[a-zʿʾḥṣḍṭẓ])$/)?.[0] ?? ''; continue; }
    if (char === 'ا' || char === 'ى') { out += index === 0 ? '' : previous === 'a' ? 'ā'.slice(0) : 'ā'; if (previous === 'a') out = out.slice(0, -2) + 'ā'; continue; }
    if (char === 'آ') { out += 'ʾā'; continue; }
    if (char === 'أ' || char === 'إ') { out += index === 0 || text[index - 1] === ' ' ? '' : 'ʾ'; continue; }
    if (char === 'و') { if (previous === 'u' && (!next || !VOWELS[next])) { out = out.slice(0, -1) + 'ū'; } else out += 'w'; continue; }
    if (char === 'ي') { if (previous === 'i' && (!next || !VOWELS[next])) { out = out.slice(0, -1) + 'ī'; } else out += 'y'; continue; }
    out += LETTERS[char] ?? '';
  }
  return out.replace(/āā/g, 'ā').replace(/ūā(?=\s|$)/g, 'ū').replace(/awā(?=\s|$)/g, 'aw');
}

// ---- Conjugation ---------------------------------------------------------------------

const strip = (word: string) => word.replace(/[ُ]$/, '');

function pastForms(entry: Entry): string[] {
  const { past, kind } = entry;
  if (kind === 'irregular') return ['رَأَيْتُ', 'رَأَيْتَ', 'رَأَيْتِ', 'رَأَى', 'رَأَتْ', 'رَأَيْنا', 'رَأَيْتُمْ', 'رَأَوْا'];
  if (kind === 'hollow') {
    const short = entry.short!;
    const long = past.slice(0, -1); // قالَ → قال
    return [short.slice(0, -1) + 'ْتُ', short.slice(0, -1) + 'ْتَ', short.slice(0, -1) + 'ْتِ', past, long + 'َتْ', short.slice(0, -1) + 'ْنا', short.slice(0, -1) + 'ْتُمْ', long + 'ُوا']
      .map((form) => form.replace(/ْْ/g, 'ْ'));
  }
  if (kind === 'def-i' || kind === 'def-a' && past.endsWith('ى')) {
    const stem = past.slice(0, -1); // مَشَ (+ى)
    return [stem + 'يْتُ', stem + 'يْتَ', stem + 'يْتِ', past, stem.replace(/َ$/, '') + 'َتْ', stem + 'يْنا', stem + 'يْتُمْ', stem.replace(/َ$/, '') + 'َوْا'];
  }
  if (kind === 'def-u') {
    const stem = past.slice(0, -1) + 'َ'; // دَعَ (+ا)
    return [stem + 'وْتُ', stem + 'وْتَ', stem + 'وْتِ', past, stem + 'تْ', stem + 'وْنا', stem + 'وْتُمْ', stem + 'وْا'];
  }
  if (kind === 'def-a') {
    const stem = past.slice(0, -2); // نَسِ (+يَ)
    return [stem + 'يتُ', stem + 'يتَ', stem + 'يتِ', past, past.slice(0, -1) + 'َتْ', stem + 'ينا', stem + 'يتُمْ', stem.replace(/ِ$/, 'ُ') + 'وا'];
  }
  if (kind === 'doubled') {
    const short = entry.short!.slice(0, -1); // ظَنَن
    return [short + 'ْتُ', short + 'ْتَ', short + 'ْتِ', past, past.slice(0, -1) + 'َتْ', short + 'ْنا', short + 'ْتُمْ', past.slice(0, -1) + 'ُوا'];
  }
  const stem = strip(past.slice(0, -1)); // كَتَب
  return [stem + 'ْتُ', stem + 'ْتَ', stem + 'ْتِ', past, stem + 'َتْ', stem + 'ْنا', stem + 'ْتُمْ', stem + 'ُوا'];
}

/** Present, subjunctive and jussive for every person, from the “he” form. */
function presentSets(entry: Entry) {
  const { present, kind } = entry;
  const prefixVowel = present[1]; // َ or ُ
  const body = present.slice(2); // كْتُبُ
  const make = (person: number, stem: string, ending: string) => {
    const prefix = ['أ', 'ت', 'ت', 'ي', 'ت', 'ن', 'ت', 'ي'][person];
    return prefix + prefixVowel + stem + ending;
  };
  if (kind === 'irregular') {
    const p = ['أَرَى', 'تَرَى', 'تَرَيْنَ', 'يَرَى', 'تَرَى', 'نَرَى', 'تَرَوْنَ', 'يَرَوْنَ'];
    const j = ['أَرَ', 'تَرَ', 'تَرَيْ', 'يَرَ', 'تَرَ', 'نَرَ', 'تَرَوْا', 'يَرَوْا'];
    return { indicative: p, subjunctive: p.map((form, index) => (index === 2 || index > 5 ? j[index] : form)), jussive: j };
  }
  if (kind === 'def-i' || kind === 'def-u' || kind === 'def-a') {
    const stem = body.slice(0, -1); // مْشِ / دْعُ / نْسَ
    const long = body.slice(-1) === 'ي' || kind === 'def-i' ? 'ي' : kind === 'def-u' ? 'و' : 'ى';
    const base = stem.slice(0, -1);
    const indicative = [0, 1, 3, 4, 5].reduce((list, person) => { list[person] = make(person, stem, long); return list; }, [] as string[]);
    if (kind === 'def-a') {
      indicative[2] = make(2, base + 'َ', 'يْنَ');
      indicative[6] = make(6, base + 'َ', 'وْنَ');
      indicative[7] = make(7, base + 'َ', 'وْنَ');
    } else {
      indicative[2] = make(2, base + 'ِ', 'ينَ');
      indicative[6] = make(6, base + 'ُ', 'ونَ');
      indicative[7] = make(7, base + 'ُ', 'ونَ');
    }
    const jussive = indicative.map((form, person) => (person === 2 ? form.replace(/نَ$/, '') : person > 5 ? form.replace(/نَ$/, 'ا') : form.slice(0, -1)));
    const subjunctive = indicative.map((form, person) => (person === 2 || person > 5 ? jussive[person] : kind === 'def-a' ? form : form + 'َ'));
    return { indicative, subjunctive, jussive };
  }
  const core = body.replace(/ُ$/, ''); // كْتُب / قُول / ظُنّ
  const indicative = [0, 1, 3, 4, 5].reduce((list, person) => { list[person] = make(person, core, 'ُ'); return list; }, [] as string[]);
  indicative[2] = make(2, core, 'ِينَ');
  indicative[6] = make(6, core, 'ُونَ');
  indicative[7] = make(7, core, 'ُونَ');
  const subjunctive = indicative.map((form, person) => (person === 2 ? form.replace(/نَ$/, '') : person > 5 ? form.replace(/نَ$/, 'ا') : form.replace(/ُ$/, 'َ')));
  let jussive = subjunctive.map((form, person) => (person === 2 || person > 5 ? form : form.replace(/َ$/, 'ْ')));
  if (kind === 'hollow') {
    // يَقُولُ → لَمْ يَقُلْ: the long vowel shortens when the ending is silent.
    const shortCore = core.replace(/[وي]/, '').replace(/ا/, 'َ').replace(/ََ/, 'َ');
    jussive = jussive.map((form, person) => (person === 2 || person > 5 ? form : make(person, shortCore, 'ْ')));
  }
  if (kind === 'doubled') jussive = subjunctive;
  return { indicative, subjunctive, jussive };
}

function imperative(entry: Entry, jussive: string[]): string[] {
  const drop = (form: string) => form.slice(2); // تَ / تُ
  let forms = [jussive[1], jussive[2], jussive[6]].map(drop);
  const formFour = entry.past.startsWith('أَ') && entry.present[1] === 'ُ';
  if (formFour) return [entry.imperative ?? 'أَ' + forms[0], 'أَ' + forms[1], 'أَ' + forms[2]];
  if (entry.imperative && entry.kind === 'sound') {
    // كُلْ, خُذْ: the feminine and plural follow the short form.
    const base = entry.imperative.slice(0, -1);
    return [entry.imperative, base + 'ِي', base + 'ُوا'];
  }
  if (entry.imperative) forms = [entry.imperative, forms[1], forms[2]];
  // A cluster at the start needs a helping vowel (اُكْتُبْ, اِجْلِسْ), the same for all three.
  const vowel = forms[0][1] === 'ْ' ? forms[0].match(/[َُِ]/)?.[0] : undefined;
  return forms.map((form) => (form[1] === 'ْ' ? (vowel === 'ُ' ? 'اُ' : 'اِ') + form : form));
}

export function conjugate(verb: string): VerbTables {
  const entry = ENTRIES.find((item) => item.past === norm(verb))!;
  const past = pastForms(entry);
  const { indicative, subjunctive, jussive } = presentSets(entry);
  const fix = (form: string) => form.replace(/أَأْ/g, 'آ');
  const show = (form: string) => `${fix(form)} (${translit(fix(form))})`;
  const rows = (list: string[], prefix = ''): [string, string][] => list.map((form, index) => [PERSONS[index], show(prefix + form)]);
  const imperativeForms = imperative(entry, jussive);
  const tenses: VerbTense[] = [
    { name: 'الماضي (past)', hint: 'past', rows: rows(past) },
    { name: 'المضارع (present)', hint: 'present', rows: rows(indicative) },
    { name: 'المستقبل (future)', hint: 'will', rows: rows(indicative.map((form) => 'سَ' + form)) },
    { name: 'النفي في الماضي (lam)', hint: 'did not', rows: rows(jussive.map((form) => 'لَمْ ' + form)) },
    { name: 'النفي في المستقبل (lan)', hint: 'will not', rows: rows(subjunctive.map((form) => 'لَنْ ' + form)) },
    { name: 'المضارع المنصوب (an)', hint: 'that … / to … (أن)', rows: rows(subjunctive.map((form) => 'أَنْ ' + form)) },
    { name: 'الأمر (imperative)', hint: 'commands', rows: imperativeForms.map((form, index): [string, string] => [['أنتَ', 'أنتِ', 'أنتم'][index], show(form)]) },
  ];
  return {
    infinitive: entry.past,
    meaning: entry.meaning,
    extra: [['يفعل (present)', show(entry.present)], ['Transliteration', translit(entry.past)]],
    tenses,
  };
}

export const arabicVerbs: VerbBook = {
  verbs: VERBS.map((entry) => [entry.past, entry.meaning]),
  conjugate,
  ambiguous: [],
};
