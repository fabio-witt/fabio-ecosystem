/**
 * "In depth" for every lesson: a longer explanation of the grammar or topic,
 * when you need it in real life, and the mistakes learners make most often.
 *
 * Lessons are matched to a topic by their title and rule (English text), so
 * every course – from Spanish to Sardinian – gets the deeper explanation
 * without writing it 57 times. The lesson's own rule, pattern and table stay
 * the language-specific part; this adds the "why" and the context around it.
 *
 * More examples come from the lesson's own exercises (see extraExamples).
 */
import type { UiLanguage } from '@/lib/i18n';

import type { Exercise, Lesson } from './catalog';

type Text = { en: string; de: string };
export type Guide = {
  id: string;
  /** Short name of the topic, e.g. "Past tense". */
  title: Text;
  /** How it works – the longer explanation. */
  how: Text;
  /** Situations where you need it. */
  use: Text[];
  /** Typical mistakes and how to avoid them. */
  mistakes: Text[];
};

type Topic = Guide & { match: RegExp };

const topics: Topic[] = [
  {
    id: 'greetings', match: /\b(greet|hello|introduc|yourself|my name|nice to meet|goodbye|salut|salude|hallo|grüezi)/,
    title: { en: 'Greetings and first contact', de: 'Begrüssen und erster Kontakt' },
    how: {
      en: 'Greetings are fixed phrases: you learn them as whole blocks, not word by word. Most languages have a neutral greeting for any time, special ones for morning, evening and night, and a short question like “How are you?” that expects a short answer, not your life story. Many also change the greeting depending on whom you talk to – friends, older people or strangers.',
      de: 'Begrüssungen sind feste Wendungen: Du lernst sie als ganze Blöcke, nicht Wort für Wort. Die meisten Sprachen haben einen neutralen Gruss für jede Tageszeit, eigene Grüsse für Morgen, Abend und Nacht und eine kurze Frage wie „Wie geht’s?“, auf die man kurz antwortet – nicht mit der ganzen Lebensgeschichte. Oft ändert sich der Gruss auch, je nachdem, mit wem du sprichst: Freunde, ältere Menschen oder Fremde.',
    },
    use: [
      { en: 'Entering a shop, café or office', de: 'Beim Betreten von Laden, Café oder Büro' },
      { en: 'Meeting your neighbours or a host family', de: 'Wenn du Nachbarn oder eine Gastfamilie triffst' },
      { en: 'Starting and ending every phone call or message', de: 'Am Anfang und Ende jedes Telefonats und jeder Nachricht' },
    ],
    mistakes: [
      { en: 'Using the casual greeting with strangers or older people – start polite, switch when they do.', de: 'Den lockeren Gruss bei Fremden oder Älteren verwenden – beginne höflich und wechsle erst, wenn das Gegenüber es tut.' },
      { en: 'Translating “How are you?” literally from your own language – learn the local reply as a block.', de: '„Wie geht’s?“ wörtlich aus der eigenen Sprache übersetzen – lerne die übliche Antwort als festen Block.' },
    ],
  },
  {
    id: 'polite', match: /\b(formal|polite|politeness|courtesy|address|sie\b|vous|usted|lei\b)/,
    title: { en: 'Formal and informal “you”', de: 'Du und Sie: formell und informell' },
    how: {
      en: 'Many languages have two ways to say “you”: a familiar one for friends, family, children and animals, and a polite one for strangers, customers and people you respect. The polite form often changes the verb too, and sometimes uses the plural or the third person. Which one you choose is a social signal, so it matters as much as correct grammar.',
      de: 'Viele Sprachen haben zwei Formen für „du“: eine vertraute für Freunde, Familie, Kinder und Tiere und eine höfliche für Fremde, Kundschaft und Menschen, die man respektiert. Die höfliche Form verändert oft auch das Verb und nutzt manchmal den Plural oder die dritte Person. Welche du wählst, ist ein soziales Signal – das ist so wichtig wie korrekte Grammatik.',
    },
    use: [
      { en: 'Talking to staff in shops, offices and hotels', de: 'Mit Personal in Läden, Ämtern und Hotels sprechen' },
      { en: 'Emails and letters to people you do not know', de: 'E-Mails und Briefe an Unbekannte' },
      { en: 'Job interviews and first meetings at work', de: 'Vorstellungsgespräche und erste Treffen im Job' },
    ],
    mistakes: [
      { en: 'Switching between the forms in the same conversation.', de: 'Im selben Gespräch zwischen beiden Formen hin- und herspringen.' },
      { en: 'Changing the pronoun but forgetting to change the verb ending.', de: 'Das Pronomen ändern, aber die Verbendung vergessen.' },
    ],
  },
  {
    id: 'numbers', match: /\b(number|numbers|count|ordinal|how much|how many|price|quantit)/,
    title: { en: 'Numbers', de: 'Zahlen' },
    how: {
      en: 'Numbers are built from a small set of words: 1–10, the tens, and a few special words like hundred and thousand. Once you know these, bigger numbers follow a pattern – but the order can surprise you (German says “one-and-twenty”, French counts “four-twenty” for 80). Ordinal numbers (first, second, third) are usually formed with an ending, with a few irregular exceptions at the start.',
      de: 'Zahlen werden aus wenigen Bausteinen gebildet: 1–10, die Zehner und ein paar Spezialwörter wie hundert und tausend. Wenn du diese kennst, folgen grössere Zahlen einem Muster – die Reihenfolge kann aber überraschen (Deutsch sagt „einundzwanzig“, Französisch zählt 80 als „vier-zwanzig“). Ordnungszahlen (erste, zweite, dritte) bekommen meist eine Endung, mit ein paar unregelmässigen Ausnahmen am Anfang.',
    },
    use: [
      { en: 'Prices, paying and counting change', de: 'Preise, Bezahlen und Wechselgeld' },
      { en: 'Phone numbers, addresses, dates and times', de: 'Telefonnummern, Adressen, Daten und Uhrzeiten' },
      { en: 'Ordering “two coffees” or “a table for four”', de: '„Zwei Kaffee“ oder „einen Tisch für vier“ bestellen' },
    ],
    mistakes: [
      { en: 'Learning numbers only in order – practise them mixed and out loud, like real prices.', de: 'Zahlen nur der Reihe nach lernen – übe sie durcheinander und laut, wie echte Preise.' },
      { en: 'Forgetting that the noun after a number may need the plural or a special case.', de: 'Vergessen, dass das Nomen nach einer Zahl im Plural oder in einem besonderen Fall stehen kann.' },
    ],
  },
  {
    id: 'time', match: /\b(time|clock|o.?clock|hour|days|week|calendar|month|date|today|tomorrow|yesterday)/,
    title: { en: 'Time, days and dates', de: 'Zeit, Tage und Daten' },
    how: {
      en: 'Telling the time combines numbers with a few fixed words for “half”, “quarter”, “past” and “to”. Many languages count “half” towards the next hour (half three = 2:30 in German). Days and months are often written in lower case, and a small preposition (on, in, at) changes depending on whether you talk about a day, a month or a clock time.',
      de: 'Für die Uhrzeit kombinierst du Zahlen mit ein paar festen Wörtern für „halb“, „Viertel“, „nach“ und „vor“. Viele Sprachen zählen „halb“ zur nächsten Stunde hin (halb drei = 2:30 Uhr). Wochentage und Monate werden oft kleingeschrieben, und eine kleine Präposition (am, im, um) ändert sich, je nachdem, ob es um einen Tag, einen Monat oder eine Uhrzeit geht.',
    },
    use: [
      { en: 'Making appointments and plans with friends', de: 'Termine und Pläne mit Freunden machen' },
      { en: 'Opening hours, timetables and bookings', de: 'Öffnungszeiten, Fahrpläne und Reservierungen' },
      { en: 'Saying when something happened or will happen', de: 'Sagen, wann etwas passiert ist oder passieren wird' },
    ],
    mistakes: [
      { en: 'Translating “half past” word by word – check which hour the language counts towards.', de: '„Halb“ Wort für Wort übersetzen – prüfe, zu welcher Stunde die Sprache hin zählt.' },
      { en: 'Using the wrong little word before days, months and clock times.', de: 'Das falsche kleine Wort vor Tagen, Monaten und Uhrzeiten verwenden.' },
    ],
  },
  {
    id: 'articles', match: /\b(article|articles|gender|der die das|masculine|feminine|neuter|definite|indefinite|kein\b|\bein\b|le la les|el la los)/,
    title: { en: 'Articles and gender', de: 'Artikel und Geschlecht' },
    how: {
      en: 'In many languages every noun has a grammatical gender – masculine, feminine and sometimes neuter. It has little to do with real-world sex: a table can be masculine and a girl neuter. The article (“the”, “a”) shows the gender and often the number and case as well, so it carries a lot of information in a tiny word. The best strategy is to learn every noun together with its article, never alone.',
      de: 'In vielen Sprachen hat jedes Nomen ein grammatisches Geschlecht – männlich, weiblich und manchmal sächlich. Mit dem biologischen Geschlecht hat das wenig zu tun: Ein Tisch kann männlich und ein Mädchen sächlich sein. Der Artikel („der“, „ein“) zeigt das Geschlecht und oft auch Zahl und Fall – ein winziges Wort mit viel Information. Die beste Strategie: Lerne jedes Nomen zusammen mit seinem Artikel, nie allein.',
    },
    use: [
      { en: 'Every sentence with a noun', de: 'In jedem Satz mit einem Nomen' },
      { en: 'Adjectives and pronouns that must agree with the noun', de: 'Bei Adjektiven und Pronomen, die zum Nomen passen müssen' },
      { en: 'Asking for things in shops: “a ticket”, “the bill”', de: 'Beim Bestellen und Einkaufen: „ein Ticket“, „die Rechnung“' },
    ],
    mistakes: [
      { en: 'Guessing the gender from your own language – genders rarely match between languages.', de: 'Das Geschlecht aus der eigenen Sprache ableiten – es stimmt zwischen Sprachen selten überein.' },
      { en: 'Learning the noun without the article and trying to remember it later.', de: 'Das Nomen ohne Artikel lernen und ihn später nachschlagen wollen.' },
    ],
  },
  {
    id: 'plural', match: /\b(plural|plurals|singular)/,
    title: { en: 'Plural', de: 'Plural (Mehrzahl)' },
    how: {
      en: 'The plural is usually made with an ending, but many languages have several endings and a few irregular nouns that change their vowel or their whole form. Often the article and the adjectives change with the noun. Some patterns help: endings often depend on the gender or on how the word ends, so group your nouns by these patterns instead of learning each plural separately.',
      de: 'Der Plural wird meist mit einer Endung gebildet, aber viele Sprachen haben mehrere Endungen und einige unregelmässige Nomen, die ihren Vokal oder ihre ganze Form ändern. Oft ändern sich Artikel und Adjektive mit. Muster helfen: Die Endung hängt häufig vom Geschlecht oder vom Wortende ab – gruppiere deine Nomen nach diesen Mustern, statt jeden Plural einzeln zu lernen.',
    },
    use: [
      { en: 'Shopping and ordering more than one thing', de: 'Einkaufen und mehr als ein Ding bestellen' },
      { en: 'Talking about family, friends and colleagues', de: 'Über Familie, Freunde und Kollegen sprechen' },
      { en: 'Describing places: houses, streets, mountains', de: 'Orte beschreiben: Häuser, Strassen, Berge' },
    ],
    mistakes: [
      { en: 'Adding the plural ending to the noun but leaving the article or adjective in the singular.', de: 'Dem Nomen die Pluralendung geben, aber Artikel oder Adjektiv im Singular lassen.' },
      { en: 'Using one plural ending for every noun.', de: 'Eine einzige Pluralendung für alle Nomen verwenden.' },
    ],
  },
  {
    id: 'present', match: /\b(present|conjugat|regular verb|verbs?\b|to be\b|to have\b|estar|ser\b|être|avoir|sein\b|haben\b|essere|avere)/,
    title: { en: 'Verbs in the present', de: 'Verben in der Gegenwart' },
    how: {
      en: 'The verb is the engine of the sentence. In most languages its ending changes with the person – I, you, he/she, we, you all, they – so the ending alone often tells you who does something, and the pronoun can be left out. Regular verbs follow one pattern; the most common verbs (be, have, go, do, can) are usually irregular and worth learning by heart first, because you need them in almost every sentence.',
      de: 'Das Verb ist der Motor des Satzes. In den meisten Sprachen ändert sich seine Endung mit der Person – ich, du, er/sie, wir, ihr, sie –, sodass die Endung oft schon zeigt, wer etwas tut, und das Pronomen wegfallen kann. Regelmässige Verben folgen einem Muster; die häufigsten Verben (sein, haben, gehen, machen, können) sind meist unregelmässig und lohnen sich zuerst, weil du sie in fast jedem Satz brauchst.',
    },
    use: [
      { en: 'Saying what you do, like and need', de: 'Sagen, was du tust, magst und brauchst' },
      { en: 'Describing your daily routine', de: 'Deinen Alltag beschreiben' },
      { en: 'Asking others about themselves', de: 'Andere nach sich selbst fragen' },
    ],
    mistakes: [
      { en: 'Using the infinitive (“I to go”) instead of the conjugated form.', de: 'Den Infinitiv („ich gehen“) statt der konjugierten Form verwenden.' },
      { en: 'Mixing up two verbs for “to be” in languages that have them (ser/estar).', de: 'Zwei Verben für „sein“ verwechseln, wo eine Sprache beide hat (ser/estar).' },
    ],
  },
  {
    id: 'past', match: /\b(past|perfect|preterit|imperfect|passato|indefinido|pass[ée] compos|pluperfect|happened|yesterday|aorist|simple past)/,
    title: { en: 'Talking about the past', de: 'Über die Vergangenheit sprechen' },
    how: {
      en: 'Most languages have more than one past tense. Typically one form tells a finished event (“I went”), another describes the background or habits in the past (“I used to go”, “it was raining”), and a compound form uses a helper verb like have or be plus a participle (“I have gone”). Which one is used in everyday speech differs a lot: spoken German prefers the perfect, written stories use the simple past.',
      de: 'Die meisten Sprachen haben mehr als eine Vergangenheitsform. Typisch ist: Eine Form erzählt abgeschlossene Ereignisse („ich ging“), eine andere beschreibt Hintergrund und Gewohnheiten („ich ging früher oft“, „es regnete“), und eine zusammengesetzte Form nutzt ein Hilfsverb wie haben oder sein plus Partizip („ich bin gegangen“). Was im Alltag üblich ist, unterscheidet sich stark: Gesprochenes Deutsch nutzt das Perfekt, geschriebene Geschichten das Präteritum.',
    },
    use: [
      { en: 'Telling what you did at the weekend', de: 'Erzählen, was du am Wochenende gemacht hast' },
      { en: 'Explaining your experience in a job interview', de: 'Im Vorstellungsgespräch deine Erfahrung erklären' },
      { en: 'Reporting a problem: “I lost my bag”', de: 'Ein Problem melden: „Ich habe meine Tasche verloren“' },
    ],
    mistakes: [
      { en: 'Choosing the wrong helper verb (have vs be) – verbs of movement and change often take “be”.', de: 'Das falsche Hilfsverb wählen (haben oder sein) – Verben der Bewegung und Veränderung nehmen oft „sein“.' },
      { en: 'Using the background tense for a single, finished event.', de: 'Die Hintergrund-Form für ein einzelnes, abgeschlossenes Ereignis verwenden.' },
    ],
  },
  {
    id: 'future', match: /\b(future|futur|futuro|will\b|going to|ir a\b|aller \+|plans?)\b/,
    title: { en: 'The future', de: 'Die Zukunft' },
    how: {
      en: 'Languages talk about the future in three main ways: a real future tense (often with endings or a helper verb like “will”), a “going to” construction for plans, and simply the present tense with a time word (“Tomorrow I fly to Rome”). In everyday speech the present with a time word is often the most natural choice, while the future tense sounds more formal or expresses a guess.',
      de: 'Sprachen sprechen auf drei Hauptarten über die Zukunft: mit einem echten Futur (oft mit Endungen oder einem Hilfsverb wie „werden“), mit einer „gehen zu“-Konstruktion für Pläne oder einfach mit dem Präsens plus Zeitwort („Morgen fliege ich nach Rom“). Im Alltag ist das Präsens mit Zeitwort oft am natürlichsten; das Futur klingt formeller oder drückt eine Vermutung aus.',
    },
    use: [
      { en: 'Making plans and promises', de: 'Pläne machen und Versprechen geben' },
      { en: 'Talking about holidays and goals', de: 'Über Ferien und Ziele sprechen' },
      { en: 'Guessing: “He will be at home now”', de: 'Vermutungen: „Er wird jetzt zu Hause sein“' },
    ],
    mistakes: [
      { en: 'Using the future tense everywhere – it can sound stiff in casual talk.', de: 'Überall das Futur verwenden – im lockeren Gespräch klingt es steif.' },
      { en: 'Forgetting the time word when you use the present for the future.', de: 'Das Zeitwort vergessen, wenn du das Präsens für die Zukunft verwendest.' },
    ],
  },
  {
    id: 'conditional', match: /\b(conditional|would|unreal|if clause|conditions?|konjunktiv ii|condizionale|conditionnel|wishes|hypothet)/,
    title: { en: 'Conditional: would and if', de: 'Konditional: würde und wenn' },
    how: {
      en: 'The conditional describes what would happen under certain conditions, things you wish for, and polite requests. Real conditions (“If it rains, I stay home”) usually use normal tenses; unreal ones (“If I were rich, I would travel”) shift the verbs into special forms. Learners use the conditional far more for politeness than for hypotheses: “I would like…”, “Could you…?”.',
      de: 'Das Konditional beschreibt, was unter bestimmten Bedingungen passieren würde, Wünsche und höfliche Bitten. Reale Bedingungen („Wenn es regnet, bleibe ich zu Hause“) nutzen meist normale Zeiten; irreale („Wenn ich reich wäre, würde ich reisen“) verschieben die Verben in besondere Formen. Im Alltag brauchst du das Konditional vor allem für Höflichkeit: „Ich hätte gern…“, „Könnten Sie…?“.',
    },
    use: [
      { en: 'Polite requests in shops and restaurants', de: 'Höfliche Bitten in Läden und Restaurants' },
      { en: 'Giving advice: “If I were you…”', de: 'Ratschläge geben: „An deiner Stelle würde ich…“' },
      { en: 'Talking about dreams and plans that depend on something', de: 'Über Träume und Pläne sprechen, die von etwas abhängen' },
    ],
    mistakes: [
      { en: 'Putting “would” in both halves of an if-sentence.', de: '„Würde“ in beide Hälften eines Wenn-Satzes setzen.' },
      { en: 'Using direct commands where a polite conditional is expected.', de: 'Direkte Befehle verwenden, wo eine höfliche Bitte erwartet wird.' },
    ],
  },
  {
    id: 'subjunctive', match: /\b(subjunctive|subjonctif|congiuntivo|subjuntivo|konjunktiv)/,
    title: { en: 'The subjunctive', de: 'Der Subjunktiv' },
    how: {
      en: 'The subjunctive is a verb mood for things that are not simply facts: wishes, doubts, feelings, necessity and possibility. It usually appears in a second clause after a trigger like “I want that…”, “It is important that…”, “I doubt that…”. The trick is to learn the triggers: once you recognise them, you know the next verb has to change.',
      de: 'Der Subjunktiv ist ein Verbmodus für Dinge, die nicht einfach Tatsachen sind: Wünsche, Zweifel, Gefühle, Notwendigkeit und Möglichkeit. Er steht meist in einem Nebensatz nach einem Auslöser wie „Ich will, dass…“, „Es ist wichtig, dass…“, „Ich bezweifle, dass…“. Der Trick: Lerne die Auslöser. Sobald du sie erkennst, weisst du, dass sich das nächste Verb ändern muss.',
    },
    use: [
      { en: 'Expressing wishes and hopes for others', de: 'Wünsche und Hoffnungen für andere ausdrücken' },
      { en: 'Giving opinions with doubt or emotion', de: 'Meinungen mit Zweifel oder Gefühl äussern' },
      { en: 'Formal writing and reported speech', de: 'Formelles Schreiben und indirekte Rede' },
    ],
    mistakes: [
      { en: 'Using the subjunctive after verbs of certainty (“I know that…”), where the normal form belongs.', de: 'Den Subjunktiv nach Verben der Gewissheit („Ich weiss, dass…“) verwenden, wo die normale Form hingehört.' },
      { en: 'Forgetting it after the common triggers like “want that” and “it is important that”.', de: 'Ihn nach den häufigen Auslösern wie „wollen, dass“ und „es ist wichtig, dass“ vergessen.' },
    ],
  },
  {
    id: 'imperative', match: /\b(imperative|commands?|instructions|recipe|directions)/,
    title: { en: 'Commands and instructions', de: 'Befehle und Anweisungen' },
    how: {
      en: 'The imperative gives orders, advice and instructions. It is often the shortest verb form – sometimes just the stem – and has separate forms for one friend, several people and the polite “you”. Because it can sound blunt, most languages soften it with “please”, a small particle or a question form.',
      de: 'Der Imperativ gibt Befehle, Ratschläge und Anweisungen. Er ist oft die kürzeste Verbform – manchmal nur der Stamm – und hat eigene Formen für eine vertraute Person, mehrere Personen und die höfliche Anrede. Weil er schroff klingen kann, wird er in den meisten Sprachen mit „bitte“, einer kleinen Partikel oder einer Frage abgemildert.',
    },
    use: [
      { en: 'Asking for directions and giving them', de: 'Nach dem Weg fragen und ihn erklären' },
      { en: 'Recipes, manuals and signs', de: 'Rezepte, Anleitungen und Schilder' },
      { en: 'Encouraging friends: “Come on! Try it!”', de: 'Freunde anfeuern: „Komm schon! Probier’s!“' },
    ],
    mistakes: [
      { en: 'Using the familiar command with strangers.', de: 'Die vertraute Befehlsform bei Fremden verwenden.' },
      { en: 'Forgetting to soften it – add please or a friendly word.', de: 'Vergessen, ihn abzumildern – ergänze bitte oder ein freundliches Wort.' },
    ],
  },
  {
    id: 'questions', match: /\b(question|questions|asking|question words?|interrogative)\b/,
    title: { en: 'Asking questions', de: 'Fragen stellen' },
    how: {
      en: 'Languages mark questions in three ways: with a question word (who, what, where, when, why, how), by changing the word order (the verb moves forward), or just by intonation – your voice goes up at the end. Some languages add a small question particle instead. Yes/no questions and question-word questions often follow different patterns.',
      de: 'Sprachen markieren Fragen auf drei Arten: mit einem Fragewort (wer, was, wo, wann, warum, wie), durch eine andere Wortstellung (das Verb rückt nach vorn) oder nur durch die Satzmelodie – die Stimme geht am Ende hoch. Manche Sprachen nutzen stattdessen eine kleine Fragepartikel. Ja/Nein-Fragen und Fragen mit Fragewort folgen oft verschiedenen Mustern.',
    },
    use: [
      { en: 'Getting information: prices, times, directions', de: 'Informationen bekommen: Preise, Zeiten, Wege' },
      { en: 'Keeping a conversation going', de: 'Ein Gespräch am Laufen halten' },
      { en: 'Checking that you understood correctly', de: 'Nachfragen, ob du richtig verstanden hast' },
    ],
    mistakes: [
      { en: 'Keeping statement word order when the language needs the verb first.', de: 'Die Wortstellung des Aussagesatzes behalten, wo die Sprache das Verb vorne braucht.' },
      { en: 'Mixing up similar question words like where / where to / where from.', de: 'Ähnliche Fragewörter verwechseln wie wo / wohin / woher.' },
    ],
  },
  {
    id: 'negation', match: /\b(negation|negative|not\b|never|nothing|nobody|nicht\b|kein)/,
    title: { en: 'Saying no: negation', de: 'Verneinung' },
    how: {
      en: 'To say “not”, languages use a small word before the verb, after it, or even around it (French ne … pas). Many have a separate word for “no / not a” before nouns (German kein). Words like never, nothing and nobody can combine with “not” in some languages (double negation) and must not in others.',
      de: 'Für „nicht“ nutzen Sprachen ein kleines Wort vor dem Verb, danach oder sogar darum herum (Französisch ne … pas). Viele haben ein eigenes Wort für „kein“ vor Nomen. Wörter wie nie, nichts und niemand werden in manchen Sprachen mit „nicht“ kombiniert (doppelte Verneinung) und dürfen es in anderen nicht.',
    },
    use: [
      { en: 'Declining politely: “No, thank you”', de: 'Höflich ablehnen: „Nein, danke“' },
      { en: 'Saying what you do not eat, like or understand', de: 'Sagen, was du nicht isst, magst oder verstehst' },
      { en: 'Correcting a misunderstanding', de: 'Ein Missverständnis korrigieren' },
    ],
    mistakes: [
      { en: 'Putting “not” in the wrong place in longer sentences.', de: '„Nicht“ in längeren Sätzen an die falsche Stelle setzen.' },
      { en: 'Using “not” before a noun where the language needs “no / not a”.', de: '„Nicht“ vor einem Nomen verwenden, wo die Sprache „kein“ braucht.' },
    ],
  },
  {
    id: 'pronouns', match: /\b(pronoun|pronouns|possessives?|object pronoun|whose)\b/,
    title: { en: 'Pronouns', de: 'Pronomen' },
    how: {
      en: 'Pronouns replace nouns so you do not repeat them: I, you, him, it, my, your. Most languages have several sets – one for the subject, others for objects (“him”, “to him”) and for possession (“his”). Object pronouns often have a fixed position close to the verb, which may differ from where the full noun would stand. Possessives frequently agree with the thing owned, not with the owner.',
      de: 'Pronomen ersetzen Nomen, damit du sie nicht wiederholst: ich, du, ihn, es, mein, dein. Die meisten Sprachen haben mehrere Reihen – eine fürs Subjekt, andere für Objekte („ihn“, „ihm“) und für Besitz („sein“). Objektpronomen stehen oft an einem festen Platz nah am Verb, der anders sein kann als der des vollen Nomens. Possessivpronomen richten sich häufig nach dem Besitz, nicht nach dem Besitzer.',
    },
    use: [
      { en: 'Talking about people already mentioned', de: 'Über Personen sprechen, die schon erwähnt wurden' },
      { en: 'Saying what belongs to whom', de: 'Sagen, was wem gehört' },
      { en: 'Short answers: “Yes, I like it”', de: 'Kurze Antworten: „Ja, ich mag es“' },
    ],
    mistakes: [
      { en: 'Putting the object pronoun where the noun would go.', de: 'Das Objektpronomen dorthin stellen, wo das Nomen stehen würde.' },
      { en: 'Matching the possessive to the owner instead of the owned thing.', de: 'Das Possessiv nach dem Besitzer statt nach dem Besitz richten.' },
    ],
  },
  {
    id: 'reflexive', match: /\b(reflexive|myself|oneself|sich\b|\bse\b|\bsi\b)/,
    title: { en: 'Reflexive verbs', de: 'Reflexive Verben' },
    how: {
      en: 'A reflexive verb has an extra pronoun that points back to the subject: “I wash myself”, “she gets dressed”. Many everyday verbs are reflexive in other languages even when they are not in yours (to sit down, to remember, to be called). The pronoun changes with the person – me, you, him/herself – and its position follows the same rules as other object pronouns.',
      de: 'Ein reflexives Verb hat ein zusätzliches Pronomen, das auf das Subjekt zurückzeigt: „Ich wasche mich“, „sie zieht sich an“. Viele Alltagsverben sind in anderen Sprachen reflexiv, auch wenn sie es in deiner nicht sind (sich setzen, sich erinnern, heissen). Das Pronomen ändert sich mit der Person – mich, dich, sich – und steht an derselben Stelle wie andere Objektpronomen.',
    },
    use: [
      { en: 'Describing your morning routine', de: 'Deine Morgenroutine beschreiben' },
      { en: 'Introducing yourself (“I am called…”)', de: 'Dich vorstellen („Ich heisse…“)' },
      { en: 'Talking about feelings and memories', de: 'Über Gefühle und Erinnerungen sprechen' },
    ],
    mistakes: [
      { en: 'Leaving out the reflexive pronoun.', de: 'Das Reflexivpronomen weglassen.' },
      { en: 'Using the wrong person: “I wash himself”.', de: 'Die falsche Person verwenden: „Ich wasche sich“.' },
    ],
  },
  {
    id: 'cases', match: /\b(case|cases|accusative|dative|genitive|instrumental|locative|nominative|vocative|declension)/,
    title: { en: 'Cases', de: 'Die Fälle' },
    how: {
      en: 'Cases are endings or article changes that show the role of a word in the sentence: who does something (nominative), what is affected (accusative), to whom it is given (dative), whose it is (genitive) and more. In languages with cases, word order can be freer, because the endings show who is who. Learn each case with its typical questions and the prepositions that always trigger it.',
      de: 'Fälle sind Endungen oder Artikeländerungen, die die Rolle eines Wortes im Satz zeigen: wer etwas tut (Nominativ), was betroffen ist (Akkusativ), wem etwas gegeben wird (Dativ), wessen es ist (Genitiv) und mehr. In Sprachen mit Fällen ist die Wortstellung oft freier, weil die Endungen zeigen, wer wer ist. Lerne jeden Fall mit seinen typischen Fragen und den Präpositionen, die ihn immer auslösen.',
    },
    use: [
      { en: 'Every sentence with an object: “I see the man”', de: 'Jeder Satz mit Objekt: „Ich sehe den Mann“' },
      { en: 'Giving and sending: “I give my friend a book”', de: 'Geben und schicken: „Ich gebe meinem Freund ein Buch“' },
      { en: 'Places and directions after prepositions', de: 'Orte und Richtungen nach Präpositionen' },
    ],
    mistakes: [
      { en: 'Changing the noun but not the article or adjective.', de: 'Das Nomen ändern, aber Artikel oder Adjektiv nicht.' },
      { en: 'Ignoring the preposition – many prepositions decide the case by themselves.', de: 'Die Präposition übersehen – viele Präpositionen bestimmen den Fall selbst.' },
    ],
  },
  {
    id: 'adjectives', match: /\b(adjective|adjectives|agreement|describ|colou?rs?|personality)/,
    title: { en: 'Adjectives and agreement', de: 'Adjektive und Übereinstimmung' },
    how: {
      en: 'Adjectives describe nouns: big, new, red, friendly. In many languages they agree with the noun – they take endings for gender, number and sometimes case. Their position also varies: before the noun in English and German, usually after it in Romance languages, with a few common adjectives that change meaning depending on where they stand.',
      de: 'Adjektive beschreiben Nomen: gross, neu, rot, freundlich. In vielen Sprachen passen sie sich dem Nomen an – sie bekommen Endungen für Geschlecht, Zahl und manchmal Fall. Auch ihre Stellung variiert: im Deutschen und Englischen vor dem Nomen, in romanischen Sprachen meist danach, und einige häufige Adjektive ändern je nach Stellung ihre Bedeutung.',
    },
    use: [
      { en: 'Describing people, places and things', de: 'Menschen, Orte und Dinge beschreiben' },
      { en: 'Shopping: size, colour, price', de: 'Einkaufen: Grösse, Farbe, Preis' },
      { en: 'Giving opinions: good, boring, beautiful', de: 'Meinungen äussern: gut, langweilig, schön' },
    ],
    mistakes: [
      { en: 'Forgetting the ending when the adjective stands before a noun.', de: 'Die Endung vergessen, wenn das Adjektiv vor einem Nomen steht.' },
      { en: 'Copying the adjective position from your own language.', de: 'Die Stellung des Adjektivs aus der eigenen Sprache übernehmen.' },
    ],
  },
  {
    id: 'comparing', match: /\b(compar|superlative|more than|bigger|better|the most|than\b)/,
    title: { en: 'Comparing', de: 'Vergleichen' },
    how: {
      en: 'To compare, languages either add an ending to the adjective (big → bigger → biggest) or put a word like “more” and “most” in front. A small word introduces the second thing (“than”, “as … as”). The most common adjectives – good, bad, much, little – are irregular almost everywhere, so learn those first.',
      de: 'Zum Vergleichen hängen Sprachen entweder eine Endung an das Adjektiv (gross → grösser → am grössten) oder setzen ein Wort wie „mehr“ und „am meisten“ davor. Ein kleines Wort leitet das Verglichene ein („als“, „so … wie“). Die häufigsten Adjektive – gut, schlecht, viel, wenig – sind fast überall unregelmässig, darum lohnen sie sich zuerst.',
    },
    use: [
      { en: 'Choosing between two products or offers', de: 'Zwischen zwei Produkten oder Angeboten wählen' },
      { en: 'Talking about your home country and your new one', de: 'Über dein Heimatland und dein neues Land sprechen' },
      { en: 'Giving recommendations: “the best café in town”', de: 'Empfehlungen geben: „das beste Café der Stadt“' },
    ],
    mistakes: [
      { en: 'Using “more” and the ending together (more bigger).', de: '„Mehr“ und die Endung zusammen verwenden („mehr grösser“).' },
      { en: 'Mixing up “than” and “as” after the comparative.', de: '„Als“ und „wie“ nach dem Komparativ verwechseln.' },
    ],
  },
  {
    id: 'prepositions', match: /\b(preposition|prepositions|places?|location|where is|in on at|position)/,
    title: { en: 'Prepositions and places', de: 'Präpositionen und Orte' },
    how: {
      en: 'Prepositions are small words for place, direction and time: in, on, at, to, from, with. They rarely translate one to one – English “on the bus” is “in the bus” in German. Many languages distinguish “where something is” from “where something goes”, sometimes with different cases. It is best to learn prepositions in short chunks with a noun: “at home”, “to work”, “by train”.',
      de: 'Präpositionen sind kleine Wörter für Ort, Richtung und Zeit: in, auf, an, zu, von, mit. Sie lassen sich selten eins zu eins übersetzen – englisch „on the bus“ heisst auf Deutsch „im Bus“. Viele Sprachen unterscheiden „wo etwas ist“ und „wohin etwas geht“, manchmal mit verschiedenen Fällen. Am besten lernst du Präpositionen in kurzen Blöcken mit Nomen: „zu Hause“, „zur Arbeit“, „mit dem Zug“.',
    },
    use: [
      { en: 'Asking and explaining the way', de: 'Nach dem Weg fragen und ihn erklären' },
      { en: 'Saying where you live, work and go on holiday', de: 'Sagen, wo du wohnst, arbeitest und Ferien machst' },
      { en: 'Finding things: “The keys are on the table”', de: 'Dinge finden: „Die Schlüssel liegen auf dem Tisch“' },
    ],
    mistakes: [
      { en: 'Translating prepositions word by word from your own language.', de: 'Präpositionen Wort für Wort aus der eigenen Sprache übersetzen.' },
      { en: 'Mixing up “where” (location) and “where to” (direction).', de: '„Wo“ (Ort) und „wohin“ (Richtung) verwechseln.' },
    ],
  },
  {
    id: 'word-order', match: /\b(word order|position|verb second|sentence structure|emphasis|focus|inversion)/,
    title: { en: 'Word order', de: 'Wortstellung' },
    how: {
      en: 'Every language has a basic order for subject, verb and object. Some keep it strictly (English: I see the house), others move the verb to a fixed slot (German: the verb is always the second element, and goes to the end in subordinate clauses), and some let you move words around for emphasis. Learn a few model sentences by heart – they show the slots better than any rule.',
      de: 'Jede Sprache hat eine Grundreihenfolge von Subjekt, Verb und Objekt. Manche halten sie streng ein (Englisch: I see the house), andere setzen das Verb an einen festen Platz (Deutsch: Das Verb steht immer an zweiter Stelle und im Nebensatz am Ende), und manche erlauben Umstellungen zur Betonung. Lerne ein paar Mustersätze auswendig – sie zeigen die Plätze besser als jede Regel.',
    },
    use: [
      { en: 'Starting a sentence with time or place: “Tomorrow I…”', de: 'Einen Satz mit Zeit oder Ort beginnen: „Morgen gehe ich…“' },
      { en: 'Joining sentences with because, that, when', de: 'Sätze mit weil, dass, wenn verbinden' },
      { en: 'Stressing what is important in your message', de: 'Betonen, was in deiner Aussage wichtig ist' },
    ],
    mistakes: [
      { en: 'Keeping the order of your own language.', de: 'Die Reihenfolge der eigenen Sprache beibehalten.' },
      { en: 'Forgetting that some connectors move the verb.', de: 'Vergessen, dass manche Bindewörter das Verb verschieben.' },
    ],
  },
  {
    id: 'clauses', match: /\b(relative|clause|clauses|conjunction|conjunctions|connector|connectors|linking|because|although|que\b|che\b|that\b|which\b|purpose)/,
    title: { en: 'Linking sentences', de: 'Sätze verbinden' },
    how: {
      en: 'Connectors and relative pronouns turn short sentences into longer, natural ones: and, but, because, although, so that, who, which. Coordinating words (and, but, or) simply join two main clauses. Subordinating words (because, when, if, that) start a clause that depends on another and can change the word order or the verb form. Relative pronouns describe a noun more closely: “the friend who lives in Rome”.',
      de: 'Bindewörter und Relativpronomen machen aus kurzen Sätzen längere, natürliche Sätze: und, aber, weil, obwohl, damit, der, die, das. Nebenordnende Wörter (und, aber, oder) verbinden einfach zwei Hauptsätze. Unterordnende Wörter (weil, wenn, ob, dass) leiten einen abhängigen Satz ein und können Wortstellung oder Verbform ändern. Relativpronomen beschreiben ein Nomen genauer: „der Freund, der in Rom wohnt“.',
    },
    use: [
      { en: 'Giving reasons and explaining decisions', de: 'Gründe nennen und Entscheidungen erklären' },
      { en: 'Telling stories that sound fluent', de: 'Geschichten erzählen, die flüssig klingen' },
      { en: 'Writing emails and texts for work', de: 'E-Mails und Texte für die Arbeit schreiben' },
    ],
    mistakes: [
      { en: 'Forgetting the change in word order after “because” or “that”.', de: 'Die geänderte Wortstellung nach „weil“ oder „dass“ vergessen.' },
      { en: 'Choosing a relative pronoun that does not match the noun.', de: 'Ein Relativpronomen wählen, das nicht zum Nomen passt.' },
    ],
  },
  {
    id: 'passive', match: /\b(passive|impersonal|\bone\b says|is done|was built)/,
    title: { en: 'The passive', de: 'Das Passiv' },
    how: {
      en: 'The passive puts the action or the thing affected in the foreground, not the person who does it: “The bridge was built in 1900.” It is usually formed with a helper verb (be, become, get) and a participle; the doer can be added with “by” but is often left out. Many languages prefer impersonal forms (“one says”, “they say”, Spanish se) in everyday speech.',
      de: 'Das Passiv stellt die Handlung oder das Betroffene in den Vordergrund, nicht die handelnde Person: „Die Brücke wurde 1900 gebaut.“ Es wird meist mit einem Hilfsverb (sein, werden, bekommen) und einem Partizip gebildet; der Handelnde kann mit „von“ ergänzt werden, fällt aber oft weg. Im Alltag bevorzugen viele Sprachen unpersönliche Formen („man sagt“, spanisch se).',
    },
    use: [
      { en: 'News, reports and history', de: 'Nachrichten, Berichte und Geschichte' },
      { en: 'Instructions and processes at work', de: 'Anleitungen und Abläufe im Beruf' },
      { en: 'Signs and notices: “Smoking is not allowed”', de: 'Schilder und Hinweise: „Rauchen ist nicht erlaubt“' },
    ],
    mistakes: [
      { en: 'Using the wrong helper verb for the passive.', de: 'Das falsche Hilfsverb fürs Passiv verwenden.' },
      { en: 'Using the passive everywhere – active sentences are clearer in conversation.', de: 'Überall das Passiv verwenden – im Gespräch sind Aktivsätze klarer.' },
    ],
  },
  {
    id: 'reported', match: /\b(reported speech|indirect speech|indirect|he said|claims)/,
    title: { en: 'Reported speech', de: 'Indirekte Rede' },
    how: {
      en: 'Reported speech retells what someone said without quoting them: “She said that she was tired.” Pronouns, time words (today → that day) and often the tense shift, because the point of view changes. Some languages use a special verb form to show that you are only passing on information, not claiming it yourself.',
      de: 'Die indirekte Rede gibt wieder, was jemand gesagt hat, ohne wörtlich zu zitieren: „Sie sagte, sie sei müde.“ Pronomen, Zeitwörter (heute → an jenem Tag) und oft die Zeitform verschieben sich, weil sich die Perspektive ändert. Manche Sprachen haben eine eigene Verbform, die zeigt, dass du Informationen nur weitergibst und nicht selbst behauptest.',
    },
    use: [
      { en: 'Passing on messages to colleagues', de: 'Nachrichten an Kollegen weitergeben' },
      { en: 'Retelling news and conversations', de: 'Nachrichten und Gespräche nacherzählen' },
      { en: 'Formal writing and journalism', de: 'Formelle Texte und Journalismus' },
    ],
    mistakes: [
      { en: 'Keeping “I” and “you” from the original sentence.', de: '„Ich“ und „du“ aus dem Originalsatz beibehalten.' },
      { en: 'Forgetting to shift time words like today and tomorrow.', de: 'Vergessen, Zeitwörter wie heute und morgen anzupassen.' },
    ],
  },
  {
    id: 'modal', match: /\b(modal|must\b|should|have to|need to|allowed|können|müssen|dürfen|wollen|sollen)/,
    title: { en: 'Modal verbs', de: 'Modalverben' },
    how: {
      en: 'Modal verbs add an attitude to another verb: ability (can), permission (may), obligation (must, have to), advice (should) and wish (want). They usually take a second verb in the infinitive, which may go to the end of the sentence. They are among the most frequent verbs of all and are often irregular.',
      de: 'Modalverben geben einem anderen Verb eine Haltung: Fähigkeit (können), Erlaubnis (dürfen), Pflicht (müssen), Rat (sollen) und Wunsch (wollen). Sie nehmen meist ein zweites Verb im Infinitiv, das ans Satzende rücken kann. Sie gehören zu den häufigsten Verben überhaupt und sind oft unregelmässig.',
    },
    use: [
      { en: 'Asking for permission: “Can I sit here?”', de: 'Um Erlaubnis bitten: „Darf ich mich hier hinsetzen?“' },
      { en: 'Saying what you need or have to do', de: 'Sagen, was du brauchst oder tun musst' },
      { en: 'Giving and asking for advice', de: 'Rat geben und um Rat fragen' },
    ],
    mistakes: [
      { en: 'Conjugating the second verb as well – it stays in the infinitive.', de: 'Das zweite Verb auch konjugieren – es bleibt im Infinitiv.' },
      { en: 'Confusing “must not” (forbidden) with “do not have to” (not necessary).', de: '„Nicht dürfen“ (verboten) mit „nicht müssen“ (nicht nötig) verwechseln.' },
    ],
  },
  {
    id: 'aspect', match: /\b(aspect|perfective|imperfective|continuous|progressive)/,
    title: { en: 'Aspect: finished or ongoing', de: 'Aspekt: abgeschlossen oder andauernd' },
    how: {
      en: 'Aspect shows how an action unfolds in time, not when it happens: as a whole, finished event or as something ongoing, repeated or in progress. Slavic languages have verb pairs for this (one perfective, one imperfective); English uses -ing forms (“I am reading”). Ask yourself: am I looking at the result, or at the process?',
      de: 'Der Aspekt zeigt, wie eine Handlung zeitlich abläuft, nicht wann: als ganzes, abgeschlossenes Ereignis oder als etwas Andauerndes, Wiederholtes, gerade Laufendes. Slawische Sprachen haben dafür Verbpaare (eines vollendet, eines unvollendet); Englisch nutzt -ing-Formen („I am reading“). Frag dich: Schaue ich auf das Ergebnis oder auf den Verlauf?',
    },
    use: [
      { en: 'Telling stories with background and events', de: 'Geschichten mit Hintergrund und Ereignissen erzählen' },
      { en: 'Saying what you are doing right now', de: 'Sagen, was du gerade tust' },
      { en: 'Talking about habits versus single actions', de: 'Gewohnheiten von einzelnen Handlungen unterscheiden' },
    ],
    mistakes: [
      { en: 'Using the finished form for repeated habits.', de: 'Die abgeschlossene Form für wiederholte Gewohnheiten verwenden.' },
      { en: 'Learning only one verb of an aspect pair.', de: 'Nur ein Verb eines Aspektpaars lernen.' },
    ],
  },
  {
    id: 'infinitive', match: /\b(infinitive|participle|participles|gerund|verbal noun|nominalisation)/,
    title: { en: 'Infinitives and participles', de: 'Infinitiv und Partizip' },
    how: {
      en: 'The infinitive is the dictionary form of a verb (to go). Participles are verb forms that work like adjectives or build compound tenses (gone, going). Languages use them in fixed constructions – after modal verbs, after certain prepositions, or with a small word like “to” or “zu”. Learning which verbs and phrases take which form is mostly a matter of good examples.',
      de: 'Der Infinitiv ist die Grundform eines Verbs (gehen). Partizipien sind Verbformen, die wie Adjektive funktionieren oder zusammengesetzte Zeiten bilden (gegangen, gehend). Sprachen nutzen sie in festen Konstruktionen – nach Modalverben, nach bestimmten Präpositionen oder mit einem kleinen Wort wie „zu“. Welche Verben welche Form verlangen, lernst du am besten über gute Beispiele.',
    },
    use: [
      { en: 'Saying what you like or plan to do', de: 'Sagen, was du gern tust oder vorhast' },
      { en: 'Building past tenses', de: 'Vergangenheitsformen bilden' },
      { en: 'Shorter, more elegant sentences in writing', de: 'Kürzere, elegantere Sätze beim Schreiben' },
    ],
    mistakes: [
      { en: 'Forgetting “to / zu” where it is needed – or adding it after modal verbs.', de: '„Zu“ vergessen, wo es nötig ist – oder es nach Modalverben ergänzen.' },
      { en: 'Using an irregular participle as if it were regular.', de: 'Ein unregelmässiges Partizip wie ein regelmässiges bilden.' },
    ],
  },
  {
    id: 'sounds', match: /\b(sound|sounds|pronunciation|letters|alphabet|spelling|stress|accent|tones?)\b/,
    title: { en: 'Sounds and spelling', de: 'Laute und Schreibung' },
    how: {
      en: 'Each language has a few sounds that do not exist in yours, and its own rules for how letters are pronounced. Spend a little time on these early: they make you understandable, and they make listening much easier. Listen, repeat slowly, record yourself and compare. Stress (which syllable is loud) can change the meaning of a word.',
      de: 'Jede Sprache hat ein paar Laute, die es in deiner nicht gibt, und eigene Regeln, wie Buchstaben ausgesprochen werden. Investiere früh etwas Zeit darin: So wirst du verstanden, und das Hörverstehen wird viel leichter. Hör zu, sprich langsam nach, nimm dich auf und vergleiche. Die Betonung (welche Silbe laut ist) kann die Bedeutung eines Wortes ändern.',
    },
    use: [
      { en: 'Reading signs, names and menus aloud', de: 'Schilder, Namen und Speisekarten vorlesen' },
      { en: 'Being understood on the phone', de: 'Am Telefon verstanden werden' },
      { en: 'Spelling your name and address', de: 'Deinen Namen und deine Adresse buchstabieren' },
    ],
    mistakes: [
      { en: 'Reading letters as in your own language.', de: 'Buchstaben wie in der eigenen Sprache lesen.' },
      { en: 'Only reading, never speaking out loud.', de: 'Nur lesen, nie laut sprechen.' },
    ],
  },
  {
    id: 'food', match: /\b(food|drink|drinks|eat|dining|restaurant|caf[eé]|menu|order|ordering|market|cooking|breakfast)/,
    title: { en: 'Food, drinks and ordering', de: 'Essen, Trinken und Bestellen' },
    how: {
      en: 'Food vocabulary is learned best together with the phrases you use around it: ordering (“I would like…”, “For me…”), asking (“What do you recommend?”, “Is there…?”) and paying (“The bill, please”, “Together or separately?”). Food culture differs too: when people eat, how they tip and how they call the waiter is part of the language.',
      de: 'Wörter rund ums Essen lernst du am besten zusammen mit den Sätzen, die du dabei brauchst: bestellen („Ich hätte gern…“, „Für mich…“), fragen („Was empfehlen Sie?“, „Gibt es…?“) und bezahlen („Die Rechnung, bitte“, „Zusammen oder getrennt?“). Auch die Esskultur unterscheidet sich: Wann man isst, wie man Trinkgeld gibt und wie man die Bedienung ruft, gehört zur Sprache.',
    },
    use: [
      { en: 'Restaurants, cafés and bars', de: 'Restaurants, Cafés und Bars' },
      { en: 'Markets and supermarkets', de: 'Märkte und Supermärkte' },
      { en: 'Explaining allergies or what you do not eat', de: 'Allergien erklären oder sagen, was du nicht isst' },
    ],
    mistakes: [
      { en: 'Ordering with a bare noun – add “I would like” or “please”.', de: 'Nur mit einem Nomen bestellen – ergänze „ich hätte gern“ oder „bitte“.' },
      { en: 'Forgetting the article or the plural with food words.', de: 'Bei Essenswörtern Artikel oder Plural vergessen.' },
    ],
  },
  {
    id: 'family', match: /\b(family|people|friends?|relatives|parents|children|relationship)/,
    title: { en: 'Family and people', de: 'Familie und Menschen' },
    how: {
      en: 'Talking about people combines nouns (mother, brother, friend) with possessives (my, his, our) and verbs like have, be called and live. Some languages have more precise words than yours – separate words for older and younger siblings, or for relatives on the mother’s and father’s side – which tells you a lot about the culture.',
      de: 'Über Menschen sprichst du mit Nomen (Mutter, Bruder, Freundin), Possessivpronomen (mein, sein, unser) und Verben wie haben, heissen und wohnen. Manche Sprachen sind genauer als deine – mit eigenen Wörtern für ältere und jüngere Geschwister oder für Verwandte mütterlicher- und väterlicherseits –, und das verrät viel über die Kultur.',
    },
    use: [
      { en: 'Small talk with new friends and colleagues', de: 'Smalltalk mit neuen Freunden und Kollegen' },
      { en: 'Showing photos and telling about your life', de: 'Fotos zeigen und von deinem Leben erzählen' },
      { en: 'Forms and official documents', de: 'Formulare und offizielle Dokumente' },
    ],
    mistakes: [
      { en: 'Using the possessive with the wrong gender or number.', de: 'Das Possessivpronomen mit falschem Geschlecht oder falscher Zahl verwenden.' },
      { en: 'Translating family words that do not exist one to one.', de: 'Familienwörter eins zu eins übersetzen, die es so nicht gibt.' },
    ],
  },
  {
    id: 'travel', match: /\b(travel|transport|train|bus|ticket|airport|station|holiday|holidays|hotel|directions|town|city|getting around)/,
    title: { en: 'Travel and getting around', de: 'Reisen und unterwegs sein' },
    how: {
      en: 'Travelling needs a small, very practical toolkit: asking where something is, buying a ticket, understanding times and platforms, and dealing with problems like delays. Most of it uses question words, numbers, prepositions of place and polite requests – so this topic is a great way to practise many structures at once.',
      de: 'Zum Reisen brauchst du ein kleines, sehr praktisches Werkzeugset: fragen, wo etwas ist, ein Ticket kaufen, Zeiten und Gleise verstehen und mit Problemen wie Verspätungen umgehen. Das meiste davon nutzt Fragewörter, Zahlen, Ortspräpositionen und höfliche Bitten – darum übst du mit diesem Thema viele Strukturen auf einmal.',
    },
    use: [
      { en: 'Stations, airports and ticket machines', de: 'Bahnhöfe, Flughäfen und Ticketautomaten' },
      { en: 'Checking in at a hotel', de: 'Im Hotel einchecken' },
      { en: 'Asking locals for the way', de: 'Einheimische nach dem Weg fragen' },
    ],
    mistakes: [
      { en: 'Confusing “to” and “from” when asking about connections.', de: 'Bei Verbindungen „nach“ und „von“ verwechseln.' },
      { en: 'Asking without a greeting or “excuse me” first.', de: 'Fragen, ohne vorher zu grüssen oder „Entschuldigung“ zu sagen.' },
    ],
  },
  {
    id: 'shopping', match: /\b(shop|shopping|money|bank|banking|pay|paying|buy|price|clothing|clothes|size)/,
    title: { en: 'Shopping and money', de: 'Einkaufen und Geld' },
    how: {
      en: 'Shopping language is a mix of numbers, colours and sizes, demonstratives (this one, that one), comparisons (cheaper, bigger) and polite questions (“Do you have…?”, “Can I pay by card?”). Banking and services add a few formal words for accounts, transfers and fees that you will see on forms and in apps.',
      de: 'Einkaufssprache ist eine Mischung aus Zahlen, Farben und Grössen, Demonstrativa (dieses, jenes), Vergleichen (billiger, grösser) und höflichen Fragen („Haben Sie…?“, „Kann ich mit Karte zahlen?“). Bank und Dienstleistungen bringen ein paar formelle Wörter für Konto, Überweisung und Gebühren, die du auf Formularen und in Apps siehst.',
    },
    use: [
      { en: 'Shops, markets and online orders', de: 'Läden, Märkte und Online-Bestellungen' },
      { en: 'Returning or exchanging something', de: 'Etwas zurückgeben oder umtauschen' },
      { en: 'Opening an account or asking about fees', de: 'Ein Konto eröffnen oder nach Gebühren fragen' },
    ],
    mistakes: [
      { en: 'Saying prices in your own language’s number order.', de: 'Preise in der Zahlenreihenfolge der eigenen Sprache sagen.' },
      { en: 'Forgetting that “this / that” agrees with the noun.', de: 'Vergessen, dass „dieser / diese / dieses“ sich nach dem Nomen richtet.' },
    ],
  },
  {
    id: 'work', match: /\b(work|job|office|business|email|emails|meeting|career|colleague|interview|professional)/,
    title: { en: 'Work and professional life', de: 'Arbeit und Beruf' },
    how: {
      en: 'Work language is more formal and more fixed than everyday speech. Emails, meetings and phone calls follow set phrases for opening, asking, agreeing, disagreeing politely and closing. Learning a handful of these blocks makes you sound professional quickly, even with simple grammar.',
      de: 'Berufssprache ist formeller und fester als die Alltagssprache. E-Mails, Meetings und Telefonate folgen festen Wendungen fürs Eröffnen, Bitten, Zustimmen, höfliche Widersprechen und Abschliessen. Wenn du eine Handvoll dieser Bausteine kennst, klingst du schnell professionell – auch mit einfacher Grammatik.',
    },
    use: [
      { en: 'Emails, meetings and video calls', de: 'E-Mails, Meetings und Videocalls' },
      { en: 'Job interviews and your CV', de: 'Vorstellungsgespräche und dein Lebenslauf' },
      { en: 'Small talk with colleagues', de: 'Smalltalk mit Kollegen' },
    ],
    mistakes: [
      { en: 'Writing emails as casually as text messages.', de: 'E-Mails so locker schreiben wie Kurznachrichten.' },
      { en: 'Disagreeing too directly – use softeners like “I am not sure that…”.', de: 'Zu direkt widersprechen – nutze Abschwächer wie „Ich bin nicht sicher, ob…“.' },
    ],
  },
  {
    id: 'health', match: /\b(health|body|doctor|pharmacy|ill|sick|pain|emergenc|hospital|accident)/,
    title: { en: 'Health and emergencies', de: 'Gesundheit und Notfälle' },
    how: {
      en: 'For health and emergencies you need a few phrases that work even under stress: saying where it hurts (“My head hurts”, often with a special construction), describing symptoms, asking for help and understanding simple instructions. Body parts are often used with an article instead of a possessive (“the head” instead of “my head”).',
      de: 'Für Gesundheit und Notfälle brauchst du ein paar Sätze, die auch unter Stress funktionieren: sagen, wo es wehtut („Mir tut der Kopf weh“, oft mit einer besonderen Konstruktion), Symptome beschreiben, um Hilfe bitten und einfache Anweisungen verstehen. Körperteile stehen oft mit Artikel statt mit Possessivpronomen („der Kopf“ statt „mein Kopf“).',
    },
    use: [
      { en: 'At the doctor or pharmacy', de: 'Beim Arzt oder in der Apotheke' },
      { en: 'Calling for help in an emergency', de: 'Im Notfall Hilfe rufen' },
      { en: 'Calling in sick at work', de: 'Sich bei der Arbeit krankmelden' },
    ],
    mistakes: [
      { en: 'Translating “my head hurts” word by word.', de: '„Mein Kopf tut weh“ Wort für Wort übersetzen.' },
      { en: 'Not knowing the emergency number and the word for “help” – learn them first.', de: 'Notrufnummer und das Wort für „Hilfe“ nicht kennen – lerne sie zuerst.' },
    ],
  },
  {
    id: 'weather', match: /\b(weather|season|seasons|nature|environment|climate|rain|sun|snow|landscape|animals?)/,
    title: { en: 'Weather and nature', de: 'Wetter und Natur' },
    how: {
      en: 'Weather talk often uses impersonal constructions – “it rains”, “it is cold”, or “it makes cold” in some languages – where “it” refers to nothing in particular. It is the classic small-talk topic, so a few adjectives (warm, cold, windy) and time words (today, tomorrow, in winter) go a long way.',
      de: 'Übers Wetter spricht man oft unpersönlich – „es regnet“, „es ist kalt“, in manchen Sprachen „es macht kalt“ –, wobei „es“ für nichts Bestimmtes steht. Es ist das klassische Smalltalk-Thema: Ein paar Adjektive (warm, kalt, windig) und Zeitwörter (heute, morgen, im Winter) reichen schon weit.',
    },
    use: [
      { en: 'Small talk with neighbours and colleagues', de: 'Smalltalk mit Nachbarn und Kollegen' },
      { en: 'Planning trips and weekends', de: 'Ausflüge und Wochenenden planen' },
      { en: 'Understanding the weather forecast', de: 'Den Wetterbericht verstehen' },
    ],
    mistakes: [
      { en: 'Using “I am cold” where the language says “it is cold” – and the other way round.', de: '„Ich bin kalt“ sagen, wo die Sprache „mir ist kalt“ verlangt – und umgekehrt.' },
      { en: 'Forgetting the impersonal subject (“it”).', de: 'Das unpersönliche Subjekt („es“) vergessen.' },
    ],
  },
  {
    id: 'home', match: /\b(home|house|flat|apartment|room|rooms|furniture|living|neighbou?r)/,
    title: { en: 'Home and living', de: 'Wohnen und Zuhause' },
    how: {
      en: 'Talking about your home combines rooms and furniture with prepositions of place (in, on, next to, under) and verbs like live, rent, move and tidy up. Looking for a flat adds a few typical abbreviations and formal words you will meet in ads and contracts.',
      de: 'Über dein Zuhause sprichst du mit Räumen und Möbeln, Ortspräpositionen (in, auf, neben, unter) und Verben wie wohnen, mieten, umziehen und aufräumen. Bei der Wohnungssuche kommen typische Abkürzungen und formelle Wörter dazu, die du in Inseraten und Verträgen findest.',
    },
    use: [
      { en: 'Looking for a flat and talking to landlords', de: 'Wohnungssuche und Gespräche mit Vermietern' },
      { en: 'Inviting friends and describing your home', de: 'Freunde einladen und deine Wohnung beschreiben' },
      { en: 'Talking to neighbours', de: 'Mit Nachbarn reden' },
    ],
    mistakes: [
      { en: 'Mixing up location and direction (in the room / into the room).', de: 'Ort und Richtung verwechseln (im Zimmer / ins Zimmer).' },
      { en: 'Using “house” for any home – many languages separate house and flat.', de: '„Haus“ für jedes Zuhause verwenden – viele Sprachen trennen Haus und Wohnung.' },
    ],
  },
  {
    id: 'feelings', match: /\b(feeling|feelings|emotion|mood|opinion|opinions|like|love|hate|happy|sad)/,
    title: { en: 'Feelings and opinions', de: 'Gefühle und Meinungen' },
    how: {
      en: 'Many languages express feelings and likes differently from English: “it pleases me” instead of “I like it”, or “to me is cold”. The person who feels is often in a dative-like role, and the thing liked is the grammatical subject. Opinions use a few fixed openers – “I think that…”, “In my opinion…” – that may trigger special verb forms.',
      de: 'Viele Sprachen drücken Gefühle und Vorlieben anders aus als das Englische: „es gefällt mir“ statt „ich mag es“ oder „mir ist kalt“. Die fühlende Person steht oft im Dativ, und das Gemochte ist das grammatische Subjekt. Meinungen beginnen mit festen Wendungen – „Ich finde, dass…“, „Meiner Meinung nach…“ –, die besondere Verbformen auslösen können.',
    },
    use: [
      { en: 'Talking about hobbies, films and food you like', de: 'Über Hobbys, Filme und Essen sprechen, das du magst' },
      { en: 'Saying how you feel today', de: 'Sagen, wie du dich heute fühlst' },
      { en: 'Discussions and debates', de: 'Diskussionen und Debatten' },
    ],
    mistakes: [
      { en: 'Building “I like” like in English when the language says “it pleases me”.', de: '„Ich mag“ wie im Englischen bilden, wo die Sprache „es gefällt mir“ sagt.' },
      { en: 'Making the verb agree with the person instead of the liked thing.', de: 'Das Verb nach der Person statt nach dem Gemochten richten.' },
    ],
  },
  {
    id: 'leisure', match: /\b(hobby|hobbies|leisure|sport|sports|free time|music|film|reading|games?)/,
    title: { en: 'Free time and hobbies', de: 'Freizeit und Hobbys' },
    how: {
      en: 'Hobbies are a perfect topic for practising verbs of liking, frequency words (always, often, sometimes, never) and invitations (“Do you want to…?”, “Shall we…?”). Sports and games often use special verbs – you “play” football but “do” yoga – which differ from language to language.',
      de: 'Hobbys sind ideal, um Verben des Mögens, Häufigkeitswörter (immer, oft, manchmal, nie) und Einladungen („Willst du…?“, „Sollen wir…?“) zu üben. Sport und Spiele nutzen oft eigene Verben – man „spielt“ Fussball, aber „macht“ Yoga –, die sich von Sprache zu Sprache unterscheiden.',
    },
    use: [
      { en: 'Getting to know people', de: 'Menschen kennenlernen' },
      { en: 'Inviting someone and making plans', de: 'Jemanden einladen und Pläne machen' },
      { en: 'Joining a club or a course', de: 'Einem Verein oder Kurs beitreten' },
    ],
    mistakes: [
      { en: 'Using “play” for every activity.', de: '„Spielen“ für jede Aktivität verwenden.' },
      { en: 'Putting frequency words in the wrong place.', de: 'Häufigkeitswörter an die falsche Stelle setzen.' },
    ],
  },
  {
    id: 'celebrations', match: /\b(celebrat|holiday|festival|festivals|tradition|traditions|christmas|birthday|wedding|culture|customs)/,
    title: { en: 'Celebrations and traditions', de: 'Feste und Traditionen' },
    how: {
      en: 'Festivals and traditions come with fixed wishes (“Happy birthday”, “Merry Christmas”, “Cheers”) that you cannot translate literally, and with words that only exist in one culture. Learning them shows respect and opens doors – people love it when visitors know their customs.',
      de: 'Feste und Traditionen bringen feste Wünsche mit („Alles Gute zum Geburtstag“, „Frohe Weihnachten“, „Prost“), die man nicht wörtlich übersetzen kann, und Wörter, die es nur in einer Kultur gibt. Wer sie kennt, zeigt Respekt und öffnet Türen – Menschen freuen sich, wenn Gäste ihre Bräuche kennen.',
    },
    use: [
      { en: 'Birthdays, weddings and invitations', de: 'Geburtstage, Hochzeiten und Einladungen' },
      { en: 'Local festivals and public holidays', de: 'Lokale Feste und Feiertage' },
      { en: 'Cards and messages with good wishes', de: 'Karten und Nachrichten mit guten Wünschen' },
    ],
    mistakes: [
      { en: 'Translating wishes word by word from your own language.', de: 'Wünsche Wort für Wort aus der eigenen Sprache übersetzen.' },
      { en: 'Assuming every country celebrates the same holidays on the same day.', de: 'Annehmen, dass jedes Land dieselben Feste am selben Tag feiert.' },
    ],
  },
  {
    id: 'idioms', match: /\b(idiom|idioms|saying|sayings|proverb|expression|expressions|slang|colloquial)/,
    title: { en: 'Idioms and expressions', de: 'Redewendungen und Ausdrücke' },
    how: {
      en: 'Idioms are fixed expressions whose meaning is more than the sum of their words – “to have tomatoes on your eyes” means not noticing something in German. They make your language sound alive, but they are also tied to style: some are casual, some old-fashioned. Learn them with a situation, and use them sparingly at first.',
      de: 'Redewendungen sind feste Ausdrücke, deren Bedeutung mehr ist als die Summe ihrer Wörter – „Tomaten auf den Augen haben“ heisst, etwas nicht zu bemerken. Sie machen deine Sprache lebendig, sind aber an einen Stil gebunden: Manche sind locker, manche altmodisch. Lerne sie mit einer Situation und verwende sie anfangs sparsam.',
    },
    use: [
      { en: 'Understanding friends, films and social media', de: 'Freunde, Filme und Social Media verstehen' },
      { en: 'Sounding natural in casual conversation', de: 'Im lockeren Gespräch natürlich klingen' },
      { en: 'Recognising jokes and wordplay', de: 'Witze und Wortspiele erkennen' },
    ],
    mistakes: [
      { en: 'Translating idioms literally into another language.', de: 'Redewendungen wörtlich in eine andere Sprache übertragen.' },
      { en: 'Using casual idioms in formal situations.', de: 'Lockere Redewendungen in formellen Situationen verwenden.' },
    ],
  },
  {
    id: 'varieties', match: /\b(dialect|dialects|variet|regional|spoken|standard|swiss|valleys?|accent|old)/,
    title: { en: 'Dialects and varieties', de: 'Dialekte und Varietäten' },
    how: {
      en: 'Every living language has varieties: regional dialects, spoken and written styles, old and new forms. A dialect is not “wrong” – it is a full system with its own sounds, words and sometimes grammar. Knowing the standard first and then the local variety helps you both understand people and be understood everywhere.',
      de: 'Jede lebendige Sprache hat Varietäten: regionale Dialekte, gesprochene und geschriebene Stile, alte und neue Formen. Ein Dialekt ist nicht „falsch“ – er ist ein vollständiges System mit eigenen Lauten, Wörtern und manchmal eigener Grammatik. Wer zuerst den Standard und dann die lokale Varietät kennt, versteht die Menschen und wird überall verstanden.',
    },
    use: [
      { en: 'Living in a region with a strong dialect', de: 'In einer Region mit starkem Dialekt leben' },
      { en: 'Understanding older people and local media', de: 'Ältere Menschen und lokale Medien verstehen' },
      { en: 'Showing that you care about local identity', de: 'Zeigen, dass dir die lokale Identität wichtig ist' },
    ],
    mistakes: [
      { en: 'Mixing dialect and standard in writing.', de: 'Dialekt und Standard beim Schreiben mischen.' },
      { en: 'Thinking a dialect is just “bad” standard language.', de: 'Glauben, ein Dialekt sei bloss „schlechte“ Standardsprache.' },
    ],
  },
  {
    id: 'media', match: /\b(news|media|technology|internet|phone|social|digital|press)/,
    title: { en: 'Media, news and technology', de: 'Medien, Nachrichten und Technik' },
    how: {
      en: 'News and tech language has its own style: more nouns, the passive, reported speech and many international words that are pronounced or spelled differently. Reading short news items is one of the best ways to grow vocabulary fast, because the same topics come back every day.',
      de: 'Nachrichten- und Techniksprache hat einen eigenen Stil: mehr Nomen, Passiv, indirekte Rede und viele internationale Wörter, die anders ausgesprochen oder geschrieben werden. Kurze Nachrichten zu lesen ist einer der besten Wege, schnell Wortschatz aufzubauen, weil dieselben Themen jeden Tag wiederkommen.',
    },
    use: [
      { en: 'Reading news and headlines', de: 'Nachrichten und Schlagzeilen lesen' },
      { en: 'Using apps and settings in another language', de: 'Apps und Einstellungen in einer anderen Sprache nutzen' },
      { en: 'Discussing current events', de: 'Über aktuelle Ereignisse diskutieren' },
    ],
    mistakes: [
      { en: 'Pronouncing international words as in English.', de: 'Internationale Wörter wie im Englischen aussprechen.' },
      { en: 'Missing that headlines leave out articles and verbs.', de: 'Übersehen, dass Schlagzeilen Artikel und Verben weglassen.' },
    ],
  },
  {
    id: 'school', match: /\b(school|study|student|university|learning|lesson|education|course)/,
    title: { en: 'School and learning', de: 'Schule und Lernen' },
    how: {
      en: 'Learning-related vocabulary helps you take part in courses and manage your own learning: asking the teacher to repeat or explain, saying what you do not understand, and talking about subjects and exams. Classroom phrases are worth learning early – they let you learn the rest in the language itself.',
      de: 'Wortschatz rund ums Lernen hilft dir, an Kursen teilzunehmen und dein Lernen selbst zu steuern: die Lehrperson bitten, etwas zu wiederholen oder zu erklären, sagen, was du nicht verstehst, und über Fächer und Prüfungen sprechen. Unterrichtssätze lohnen sich früh – mit ihnen lernst du den Rest direkt in der Sprache.',
    },
    use: [
      { en: 'Language courses and classes', de: 'Sprachkurse und Unterricht' },
      { en: 'Talking about your studies or your children’s school', de: 'Über dein Studium oder die Schule deiner Kinder sprechen' },
      { en: 'Asking for explanations', de: 'Um Erklärungen bitten' },
    ],
    mistakes: [
      { en: 'Pretending to understand instead of asking.', de: 'So tun, als ob man versteht, statt nachzufragen.' },
      { en: 'Mixing up “learn” and “teach” – many languages use different verbs.', de: '„Lernen“ und „lehren“ verwechseln – viele Sprachen nutzen verschiedene Verben.' },
    ],
  },
];

/** A general guide for lessons that match no topic. */
const general: Guide = {
  id: 'general',
  title: { en: 'How to learn this lesson', de: 'So lernst du diese Lektion' },
  how: {
    en: 'Look at the pattern first and find it again in every example: which words stay the same, which change, and why? Then say each example out loud, cover the meaning and try to recall it. Small, regular repetitions beat long sessions – come back to this lesson tomorrow and in a few days.',
    de: 'Schau dir zuerst das Muster an und finde es in jedem Beispiel wieder: Welche Wörter bleiben gleich, welche ändern sich, und warum? Sprich dann jedes Beispiel laut, deck die Bedeutung ab und versuche, sie abzurufen. Kurze, regelmässige Wiederholungen schlagen lange Sitzungen – komm morgen und in ein paar Tagen wieder auf diese Lektion zurück.',
  },
  use: [
    { en: 'Everyday conversations', de: 'Gespräche im Alltag' },
    { en: 'Messages to friends and partners', de: 'Nachrichten an Freunde und Sprachpartner' },
  ],
  mistakes: [
    { en: 'Translating word by word from your own language.', de: 'Wort für Wort aus der eigenen Sprache übersetzen.' },
    { en: 'Only reading – say the examples out loud.', de: 'Nur lesen – sprich die Beispiele laut.' },
  ],
};

/** The topic of a lesson, found from its title first, then from its rule. */
export function guideFor(lesson: Pick<Lesson, 'title' | 'rule'>): Guide {
  const title = lesson.title.toLowerCase();
  const rule = lesson.rule.toLowerCase();
  return topics.find((topic) => topic.match.test(title)) ?? topics.find((topic) => topic.match.test(rule)) ?? general;
}

export function guideText(text: Text, language: UiLanguage) {
  return language === 'de' ? text.de : text.en;
}

const clean = (text: string) => text.replace(/\s*[→=…]\s*$/u, '').replace(/^[“"„«]|[”"“»]$/gu, '').trim();

/**
 * More example sentences with their meaning, taken from the lesson's own
 * exercises: build answers (sentence + prompt), "“X” means…" questions,
 * "Meaning →" questions and matching pairs. Examples already shown are skipped.
 */
export function extraExamples(lesson: Lesson, limit = 6): [string, string][] {
  const seen = new Set(lesson.examples.map(([text]) => text.toLowerCase()));
  const found: [string, string][] = [];
  const add = (text: string | undefined, meaning: string | undefined) => {
    if (!text || !meaning) return;
    const sentence = clean(text);
    const translation = clean(meaning);
    if (!sentence || !translation || sentence.length > 90 || seen.has(sentence.toLowerCase())) return;
    if (sentence.toLowerCase() === translation.toLowerCase()) return;
    seen.add(sentence.toLowerCase());
    found.push([sentence, translation]);
  };
  for (const exercise of lesson.ex as Exercise[]) {
    if (exercise.type === 'build') {
      // "Translate (woman): I would like…", "Build (PT): "What are you doing?"", "Say that you are 34."
      const meaning = exercise.prompt.replace(/^(translate|build|write|make|ask)\b[^:]*:\s*/i, '').replace(/^say that\s+/i, '');
      add(exercise.answer, meaning);
      continue;
    }
    if (exercise.type !== 'choice') continue;
    const answer = exercise.options[exercise.answer];
    const prompt = exercise.prompt.trim();
    if (/_{2,}|\.\.\.|…|^listen/i.test(prompt)) continue;
    const quoted = /^[“"„«](.+?)[”"“»]\s*(means|heisst|bedeutet)/iu.exec(prompt)
      ?? /^what does [“"„«](.+?)[”"“»] mean\??$/iu.exec(prompt);
    const say = /^how do you say [“"„«]?(.+?)[”"“»]?\?$/iu.exec(prompt);
    if (quoted) add(quoted[1], answer);
    else if (say && !/ in [“"„«]/.test(prompt)) add(answer, say[1]);
    else if (/→\s*$/.test(prompt)) add(answer, prompt);
    // "I like playing tennis." → "Ich spiele gern Tennis."
    else if (/[.!]$/.test(prompt) && /\s/.test(answer) && /[.!?]$/.test(answer)) add(answer, prompt);
  }
  for (const exercise of lesson.ex as Exercise[]) {
    if (exercise.type === 'match') for (const [left, right] of exercise.pairs) add(left, right);
  }
  return found.slice(0, limit);
}
