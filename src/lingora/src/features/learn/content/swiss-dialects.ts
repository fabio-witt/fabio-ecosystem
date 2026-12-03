import type { Course } from '../catalog';
import { make, type Spec } from './endangered-europe';
import { bernMore, grisonsMore, valaisMore } from './swiss-dialects-more';

// Sub-courses of Swiss German. Zurich German (gsw) stays the main course –
// there is no standard Swiss German – and these teach the other big dialect
// regions: Bern, Valais and Graubünden. Ids must exist in private.learn_entries
// (*_swiss_dialect_courses.sql).

function dialectCourse(id: string, name: string, flagId: string, specs: Spec[], more: Spec[]): Course {
  const lessons = specs.map(make);
  const later = more.map(make);
  return {
    id, name, flag: '🇨🇭', flagId, category: 'dialect', parent: 'gsw', starter: true,
    units: [
      { title: `Unit 1 · First steps in ${name}`, level: 'A1', lessons: lessons.slice(0, 3) },
      { title: `Unit 2 · Everyday ${name}`, level: 'A1', lessons: lessons.slice(3) },
      { title: `Unit 3 · Life and past in ${name}`, level: 'A2', lessons: later.slice(0, 5) },
      { title: `Unit 4 · Opinions and culture in ${name}`, level: 'B1', lessons: later.slice(5) },
    ],
  };
}

export const bernGermanCourse = dialectCourse('gsw-be', 'Bernese German', 'gsw-be', [
  ['gswbe1', 'Grüessech! Hello in Bern',
    'Bernese greetings: “Grüessech” (polite hello, to one or more people), “Sälü” or “Hoi” (hi), “Merci vilmau” (thanks a lot), “Adieu” or “Tschou” (bye). “Wi geit’s?” – “Guet, merci.”',
    'Grüessech · Sälü · Tschou | Merci vilmau | Wi geit’s? – Guet, merci.',
    [['Grüessech! Wi geit’s?', 'Hello! How are you?'], ['Guet, merci vilmau.', 'Good, thanks a lot.'], ['Tschou zäme!', 'Bye, everyone!']],
    '“Grüessech” is the Bernese form of Zurich “Grüezi” – use it in shops and with strangers.',
    [['Polite hello in Bern:', ['Grüessech', 'Grüezi', 'Tschou']], ['“Merci vilmau” means …', ['thanks a lot', 'see you', 'good morning']], ['Bye, everyone:', ['Tschou zäme!', 'Grüessech zäme!', 'Wi geit’s zäme?']]],
    [['Grüessech', 'hello (polite)'], ['Sälü', 'hi'], ['Tschou', 'bye'], ['Merci vilmau', 'thanks a lot']]],
  ['gswbe2', 'Miuch und Ching: Bernese sounds',
    'Two sounds make Bernese easy to recognise: l before a consonant or at the end becomes u (Milch → Miuch, viel → viu, Vogel → Vogu), and nd becomes ng (Kind → Ching, hinten → hinger).',
    'l → u: Miuch · viu · Vogu · Wäut | nd → ng: Ching · Hung · hinger',
    [['E Glas Miuch, bitte.', 'A glass of milk, please.'], ['Ds Ching schlaft.', 'The child is sleeping.'], ['Das isch viu z’tüür.', 'That is much too expensive.']],
    '“Wäut” is the world (Welt) – the l-to-u change is everywhere in Bernese.',
    [['Bernese for “Kind” (child):', ['Ching', 'Chind', 'Kind']], ['“viu” means …', ['a lot / much', 'four', 'bird']], ['Bernese for “Milch”:', ['Miuch', 'Milch', 'Müch']]],
    [['Miuch', 'milk'], ['Ching', 'child'], ['viu', 'much'], ['Vogu', 'bird']]],
  ['gswbe3', 'I bi, dir sit: to be and the polite “you”',
    'The verb “sy” (to be): i bi, du bisch, är/si isch, mir si, dir sit, si si. Bern is famous for its polite form: instead of “Sie” people say “Dir” (ihr): “Wo wohnet Dir?” = where do you live? (polite).',
    'i bi · du bisch · är isch | mir si · dir sit · si si | polite: Dir sit … · Heit Dir …?',
    [['I bi vo Thun.', 'I am from Thun.'], ['Sit Dir o vo Bärn?', 'Are you also from Bern? (polite)'], ['Mir si früecher hie gsi.', 'We were here earlier.']],
    'Using “Dir” to an older person in Bern sounds respectful and very local.',
    [['I am from Thun:', ['I bi vo Thun.', 'I isch vo Thun.', 'I sit vo Thun.']], ['The polite “you” in Bern is …', ['Dir', 'Sie', 'du']], ['“mir si” means …', ['we are', 'they are', 'you are']]],
    [['i bi', 'I am'], ['du bisch', 'you are'], ['mir si', 'we are'], ['Dir sit', 'you are (polite)']]],
  ['gswbe4', 'Eis, zwöi, drü: numbers and words',
    'Numbers 1–10 in Bernese: eis, zwöi, drü, vier, füf, sächs, sibe, acht, nüün, zäh. Typical words: Gieu (boy), Meitschi (girl), gäng (always), äuä (surely not / probably), gäu (right?).',
    'eis · zwöi · drü · vier · füf | sächs · sibe · acht · nüün · zäh | Gieu · Meitschi · gäng · gäu',
    [['Zwöi Kafi, bitte.', 'Two coffees, please.'], ['Das Meitschi isch gäng fröhlech.', 'The girl is always cheerful.'], ['Schön hie, gäu?', 'Nice here, isn’t it?']],
    '“Äuä!” said with a doubtful face means “surely not!”.',
    [['Bernese for “two”:', ['zwöi', 'zwei', 'zwee']], ['“Meitschi” means …', ['girl', 'boy', 'mother']], ['“gäng” means …', ['always', 'never', 'go']]],
    [['zwöi', 'two'], ['Gieu', 'boy'], ['Meitschi', 'girl'], ['gäu', 'right?']]],
  ['gswbe5', 'Wo? Was? Questions in Bern',
    'Question words: was (what), wo (where), wie (how), wär (who), wenn (when). “Nid” is not: I verstah nid = I don’t understand. Bernese speak slowly – a famous cliché with some truth.',
    'Wo isch dr Bahnhof? · Was choschtet das? | I verstah nid. · Redet Dir Bärndütsch?',
    [['Wo isch dr Bahnhof?', 'Where is the station?'], ['Was choschtet das?', 'How much does this cost?'], ['I verstah nid.', 'I don’t understand.']],
    'The masculine article is “dr” in Bern: dr Bahnhof, dr Bär.',
    [['Where is the station?', ['Wo isch dr Bahnhof?', 'Was isch dr Bahnhof?', 'Wär isch dr Bahnhof?']], ['“nid” means …', ['not', 'now', 'new']], ['How much does it cost?', ['Was choschtet das?', 'Wo choschtet das?', 'Wie isch das?']]],
    [['wo', 'where'], ['was', 'what'], ['nid', 'not'], ['choschte', 'to cost']]],
], bernMore);

export const valaisGermanCourse = dialectCourse('gsw-vs', 'Valais German', 'wae', [
  ['gswvs1', 'Güete Tag! Hello in the Valais',
    'Valais German (Walliserdeutsch) greetings: “Güete Tag” (good day), “Hoi” (hi), “Merci vilmal” or “Danke” (thanks), “Tschüss” or “Bhüet di” (bye). “Wie geits?” – “Güet.”',
    'Güete Tag · Hoi · Bhüet di | Merci vilmal | Wie geits? – Güet!',
    [['Güete Tag! Wie geits?', 'Good day! How is it going?'], ['Güet, merci.', 'Good, thanks.'], ['Bhüet di!', 'Bye! (to one person)']],
    'Valais German is one of the hardest Swiss dialects to understand – even for other Swiss.',
    [['“Güet” means …', ['good', 'day', 'thanks']], ['Bye (to one person):', ['Bhüet di', 'Güete Tag', 'Hoi']], ['How is it going?', ['Wie geits?', 'Wo geits?', 'Was geits?']]],
    [['Güete Tag', 'good day'], ['Hoi', 'hi'], ['Bhüet di', 'bye'], ['Güet', 'good']]],
  ['gswvs2', 'Redu und machu: verbs in -u',
    'A typical Valais feature: many verbs end in -u instead of -e: redu (to speak), machu (to make), schaffu (to work), luegu (to look). The old long ü also stays: Hüs (house), Müs (mouse).',
    'redu · machu · schaffu · luegu | Hüs · Müs · Ziit',
    [['Ich chan nit Wallisertitsch redu.', 'I can’t speak Valais German.'], ['Was wellt er machu?', 'What do you (pl.) want to do?'], ['Ds Hüs isch alt.', 'The house is old.']],
    '“Titsch” is the Valais word for German – Wallisertitsch.',
    [['Valais for “to speak”:', ['redu', 'rede', 'reden']], ['“Hüs” means …', ['house', 'mouse', 'time']], ['“Titsch” means …', ['German', 'cheese', 'Swiss']]],
    [['redu', 'to speak'], ['machu', 'to make'], ['Hüs', 'house'], ['Titsch', 'German']]],
  ['gswvs3', 'Ich bi, schii isch: to be',
    'The verb “sii” (to be): ich bi, dü bisch, är/schii isch, wiär sii, iär sit, schii sii. Valais uses “schii” for she and they, and “wiär” for we.',
    'ich bi · dü bisch · är/schii isch | wiär sii · iär sit · schii sii',
    [['Ich bi va Brig.', 'I am from Brig.'], ['Schii isch mii Schwester.', 'She is my sister.'], ['Wiär sii hiä deheimu.', 'We are at home here.']],
    '“Va” (from) and “hiä” (here) are Valais forms you will hear on every train to Zermatt.',
    [['She is:', ['schii isch', 'si isch', 'schii sii']], ['“wiär sii” means …', ['we are', 'they are', 'I am']], ['I am from Brig:', ['Ich bi va Brig.', 'Ich isch va Brig.', 'Ich sii va Brig.']]],
    [['ich bi', 'I am'], ['dü bisch', 'you are'], ['schii isch', 'she is'], ['wiär sii', 'we are']]],
  ['gswvs4', 'Eis, zwei, drii: numbers and words',
    'Numbers 1–10: eis, zwei, drii, viär, füf, sächs, sibu, acht, nii, zäh. Valais words: Gitzi (young goat), Raclette, Fendant (white wine), Suonen (old water channels), d’Matta (the meadow).',
    'eis · zwei · drii · viär · füf | sächs · sibu · acht · nii · zäh',
    [['Zwei Gläser Fendant, bitte.', 'Two glasses of Fendant, please.'], ['Drii Gitzi uf dr Matta.', 'Three kids on the meadow.'], ['Sibu Täg', 'seven days']],
    '“Sibu” (7) has the typical Valais -u ending.',
    [['Valais for “seven”:', ['sibu', 'sibe', 'siebe']], ['“Gitzi” means …', ['young goat', 'cheese', 'meadow']], ['“Matta” means …', ['meadow', 'mother', 'market']]],
    [['drii', 'three'], ['sibu', 'seven'], ['Gitzi', 'young goat'], ['Matta', 'meadow']]],
  ['gswvs5', 'Wa? Wiä? Questions',
    'Question words: was (what), wa (where), wiä (how), wer (who), wenn (when). “Nit” is not: Ich verstah nit.',
    'Wa isch dr Bahnhof? · Wiä heissisch dü? | Ich verstah nit.',
    [['Wa isch dr Bahnhof?', 'Where is the station?'], ['Wiä heissisch dü?', 'What is your name?'], ['Ich verstah nit.', 'I don’t understand.']],
    'If you get lost, “Ich verstah nit, chasch langsamer redu?” (can you speak slower?) helps.',
    [['“wa” means …', ['where', 'what', 'who']], ['What is your name?', ['Wiä heissisch dü?', 'Wa heissisch dü?', 'Wer heissisch dü?']], ['“nit” means …', ['not', 'now', 'night']]],
    [['wa', 'where'], ['wiä', 'how'], ['wer', 'who'], ['nit', 'not']]],
], valaisMore);

export const grisonsGermanCourse = dialectCourse('gsw-gr', 'Grisons German', 'rm', [
  ['gswgr1', 'Allegra! Hello in Graubünden',
    'In Graubünden you hear German, Romansh and Italian. Many German speakers greet with the Romansh “Allegra!” Other greetings: “Hoi”, “Grüezi”, “Danke vilmol” (thanks a lot), “Ciao” (bye). “Wia gohts?” – “Guat, danke.”',
    'Allegra! · Hoi · Ciao | Danke vilmol | Wia gohts? – Guat!',
    [['Allegra! Wia gohts?', 'Hello! How is it going?'], ['Guat, danke vilmol.', 'Good, thanks a lot.'], ['Ciao zäma!', 'Bye, everyone!']],
    '“Allegra” is Romansh for hello – Bündner German speakers use it too.',
    [['“Allegra” comes from …', ['Romansh', 'Italian', 'Latin school']], ['“Guat” means …', ['good', 'day', 'thanks']], ['How is it going?', ['Wia gohts?', 'Wo gohts?', 'Was gohts?']]],
    [['Allegra', 'hello'], ['Guat', 'good'], ['Danke vilmol', 'thanks a lot'], ['Ciao', 'bye']]],
  ['gswgr2', 'Kääs, nicht Chäs: the Bündner k',
    'Bündner German (especially around Chur) keeps the hard k where Zurich says ch: Kääs (cheese, Zurich Chäs), Kind (Chind), Kuchi (Chuchi, kitchen). It also has the diphthongs ia and ua: liab (lieb), guat (gut).',
    'k: Kääs · Kind · Kuchi | ia / ua: liab · guat · Fuass',
    [['A Stuck Kääs, bitte.', 'A piece of cheese, please.'], ['Das Kind isch liab.', 'The child is sweet.'], ['Miar gönd in d’Kuchi.', 'We go into the kitchen.']],
    'The k makes Chur German sound clear and “sharp” to other Swiss.',
    [['Bündner for “cheese”:', ['Kääs', 'Chäs', 'Käse']], ['“guat” means …', ['good', 'hat', 'goat']], ['“Kuchi” means …', ['kitchen', 'cake', 'cow']]],
    [['Kääs', 'cheese'], ['Kind', 'child'], ['Kuchi', 'kitchen'], ['liab', 'sweet, kind']]],
  ['gswgr3', 'I bin, miar sind: to be',
    'The verb “sii” (to be) around Chur: i bin, du bisch, är/si isch, miar sind, iar sind, si sind. Note “miar” (we) and “iar” (you all).',
    'i bin · du bisch · är isch | miar sind · iar sind · si sind',
    [['I bin vo Chur.', 'I am from Chur.'], ['Miar sind Fründ.', 'We are friends.'], ['Sind iar o do?', 'Are you (pl.) here too?']],
    'Chur is the oldest town in Switzerland – and the capital of Graubünden.',
    [['We are friends:', ['Miar sind Fründ.', 'Mir si Fründ.', 'Miar bin Fründ.']], ['I am from Chur:', ['I bin vo Chur.', 'I isch vo Chur.', 'I sind vo Chur.']], ['“iar” means …', ['you (plural)', 'I', 'they']]],
    [['i bin', 'I am'], ['du bisch', 'you are'], ['miar sind', 'we are'], ['iar sind', 'you are (pl.)']]],
  ['gswgr4', 'Eis, zwei, drü: numbers and food',
    'Numbers 1–10: eis, zwei, drü, vier, füüf, sechs, siba, acht, nüün, zeh. Food from Graubünden: Capuns (chard rolls), Pizokel (dumplings), Bündnerfleisch (air-dried beef), Nusstorta (nut cake).',
    'eis · zwei · drü · vier · füüf | sechs · siba · acht · nüün · zeh',
    [['Zwei Portiona Capuns, bitte.', 'Two portions of Capuns, please.'], ['Drü Stuck Nusstorta', 'three pieces of nut cake'], ['Siba Täg im Engadin', 'seven days in the Engadine']],
    'Capuns and Pizokel have Romansh names – Graubünden’s cuisine mixes its languages too.',
    [['“siba” is …', ['7', '6', '9']], ['Capuns are …', ['chard rolls', 'a mountain', 'a dance']], ['Five:', ['füüf', 'fünf', 'füf']]],
    [['drü', 'three'], ['siba', 'seven'], ['Capuns', 'chard rolls'], ['Nusstorta', 'nut cake']]],
  ['gswgr5', 'Wo? Wia? Questions',
    'Question words: was (what), wo (where), wia (how), wer (who), wenn (when). “Nid” or “nöd” is not: I verstoh nid.',
    'Wo isch dr Bahnhof? · Wia heissisch? | I verstoh nid.',
    [['Wo isch dr Bahnhof?', 'Where is the station?'], ['Wia heissisch?', 'What is your name?'], ['I verstoh nid.', 'I don’t understand.']],
    'In the valleys you may be answered in Romansh – “Allegra” always helps.',
    [['“wia” means …', ['how', 'where', 'who']], ['I don’t understand:', ['I verstoh nid.', 'I nid verstoh.', 'Verstoh i nid wia.']], ['Where is the station?', ['Wo isch dr Bahnhof?', 'Wia isch dr Bahnhof?', 'Wer isch dr Bahnhof?']]],
    [['wo', 'where'], ['wia', 'how'], ['wer', 'who'], ['nid', 'not']]],
], grisonsMore);

export const swissSubCourses = [bernGermanCourse, valaisGermanCourse, grisonsGermanCourse];
