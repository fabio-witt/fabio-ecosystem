/**
 * Articles about German (see build-articles.cjs). Body HTML may use
 * [[lang/slug|label]] for links to /grammar/** pages; the build checks they exist.
 */
module.exports = [
  {
    slug: 'german-cases-explained',
    lang: 'german',
    topic: 'German grammar',
    title: 'German cases explained simply: nominative, accusative, dative, genitive',
    description: 'What the four German cases do, how to spot them in a sentence and a table of every article form – with examples and a 4-question shortcut.',
    intro: 'German has four cases, and they scare almost every learner. The good news: a case is just a label for the job a noun does in the sentence. Once you can ask “who does what to whom?”, you can choose the right article.',
    body: `
<h2>What a case actually is</h2>
<p>In English, word order tells you who does what: <i>The dog bites the man</i> is not the same as <i>The man bites the dog</i>. German marks the job of a noun on the article (and sometimes on the noun) instead. That is why German word order can move around without the meaning getting lost:</p>
<div class="card"><p><b>Der Hund beißt den Mann.</b> – The dog bites the man.<br><b>Den Mann beißt der Hund.</b> – The dog bites the man (stress on <i>the man</i>).</p></div>
<p>Both sentences mean the same thing, because <b>der</b> marks the subject and <b>den</b> marks the object.</p>

<h2>The four cases and their questions</h2>
<table><thead><tr><th>Case</th><th>Job</th><th>Question</th><th>Example</th></tr></thead><tbody>
<tr><td>Nominative</td><td>Subject – who does it</td><td>Wer? Was?</td><td><b>Der Lehrer</b> erklärt.</td></tr>
<tr><td>Accusative</td><td>Direct object – what is affected</td><td>Wen? Was?</td><td>Ich sehe <b>den Lehrer</b>.</td></tr>
<tr><td>Dative</td><td>Indirect object – who receives</td><td>Wem?</td><td>Ich gebe <b>dem Lehrer</b> das Buch.</td></tr>
<tr><td>Genitive</td><td>Owner – whose</td><td>Wessen?</td><td>Das Buch <b>des Lehrers</b>.</td></tr>
</tbody></table>

<h2>All article forms in one table</h2>
<p>Learn this table once and you will use it every day. The highlighted cells are where most mistakes happen.</p>
<table><thead><tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr></thead><tbody>
<tr><td>Nominative</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>Accusative</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>Dative</td><td>dem / einem</td><td><b>der / einer</b></td><td>dem / einem</td><td><b>den / – (+n)</b></td></tr>
<tr><td>Genitive</td><td>des / eines (+s)</td><td>der / einer</td><td>des / eines (+s)</td><td>der / –</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>Only the <b>masculine</b> article changes in the accusative (der → den). Feminine, neuter and plural look exactly like the nominative. That alone fixes half of all accusative mistakes.</p></div>

<h2>The shortcut: four questions in a row</h2>
<ol>
<li><b>Is it the subject?</b> → nominative. Also after <i>sein</i> and <i>werden</i>: <i>Er ist <b>ein</b> guter Arzt.</i></li>
<li><b>Is there a preposition?</b> → the preposition decides. <i>mit, nach, bei, seit, von, zu, aus</i> always take the dative; <i>für, durch, gegen, ohne, um</i> always take the accusative.</li>
<li><b>Does the verb need a receiver?</b> Verbs like <i>geben, schenken, zeigen, helfen, danken</i> → the person is in the dative.</li>
<li><b>Everything else that is affected by the action</b> → accusative.</li>
</ol>
<p>The genitive is mostly used for possession in writing (<i>das Auto meines Vaters</i>) and after a few prepositions such as <i>wegen</i> and <i>trotz</i>. In everyday speech many Germans say <i>von meinem Vater</i> instead.</p>

<h2>Two-way prepositions: where or where to?</h2>
<p>Nine prepositions – <i>in, an, auf, über, unter, vor, hinter, neben, zwischen</i> – take either case. Ask: is there movement towards a goal (<b>wohin?</b>) → accusative; a location (<b>wo?</b>) → dative.</p>
<div class="card"><p><b>Ich lege das Buch auf den Tisch.</b> (wohin? → accusative)<br><b>Das Buch liegt auf dem Tisch.</b> (wo? → dative)</p></div>

<h2>How to practise cases so they stick</h2>
<p>Reading the table is not enough – your brain needs to choose the article quickly, many times. Short, daily exercises work better than one long session: build a sentence, choose <i>den</i> or <i>dem</i>, hear it, repeat it a few days later. That is exactly how the German course in the GrammarBay app is structured, one case at a time.</p>`,
    links: ['german/accusative-den', 'german/dative-case', 'german/the-genitive-des-and-der', 'german/dative-prepositions', 'german/accusative-prepositions', 'german/two-way-prepositions', 'german/pronouns-mich-and-mir'],
    faq: [
      ['How many cases does German have?', 'Four: nominative, accusative, dative and genitive.'],
      ['Which German case should I learn first?', 'Nominative and accusative first, then the dative. The genitive is used less in everyday speech and can come last.'],
      ['Is the genitive dying out in German?', 'In speech it is often replaced by von + dative, but it is still standard in writing and after prepositions such as wegen, trotz and während.'],
    ],
  },
  {
    slug: 'der-die-das-rules',
    lang: 'german',
    topic: 'German grammar',
    title: 'Der, die or das? 12 rules that predict German noun gender',
    description: 'German gender is not random: endings like -ung, -chen and -er give it away. 12 reliable rules, the main exceptions and a smart way to memorise the rest.',
    intro: 'Every German noun is masculine (der), feminine (die) or neuter (das). Many learners believe the choice is random – but about two thirds of nouns follow patterns you can learn in an afternoon.',
    body: `
<h2>Rule 1: always learn the noun with its article</h2>
<p>Never learn <i>Tisch</i>. Learn <b>der Tisch</b>. A trick many learners use: imagine masculine words in blue, feminine in red and neuter in green. Colour memory is surprisingly strong.</p>

<h2>Endings that are almost always feminine (die)</h2>
<table><thead><tr><th>Ending</th><th>Examples</th></tr></thead><tbody>
<tr><td>-ung</td><td>die Zeitung, die Wohnung, die Meinung</td></tr>
<tr><td>-heit / -keit</td><td>die Freiheit, die Möglichkeit</td></tr>
<tr><td>-schaft</td><td>die Freundschaft, die Mannschaft</td></tr>
<tr><td>-ion</td><td>die Information, die Nation</td></tr>
<tr><td>-tät</td><td>die Universität, die Qualität</td></tr>
<tr><td>-ik</td><td>die Musik, die Politik (but: der Atlantik)</td></tr>
<tr><td>-ie</td><td>die Familie, die Energie</td></tr>
</tbody></table>
<p>These endings alone cover thousands of words – and they are 100% reliable for -ung, -heit, -keit, -schaft and -tät.</p>

<h2>Endings that are always neuter (das)</h2>
<ul>
<li><b>-chen</b> and <b>-lein</b> (small things): das Mädchen, das Brötchen, das Fräulein – even when the word means a girl!</li>
<li><b>-ment</b> and <b>-um</b>: das Dokument, das Museum, das Zentrum</li>
<li><b>Verbs used as nouns</b>: das Essen, das Lernen, das Schwimmen</li>
</ul>

<h2>Signals for masculine (der)</h2>
<ul>
<li>Days, months and seasons: der Montag, der Mai, der Sommer</li>
<li>Weather and directions: der Regen, der Wind, der Norden</li>
<li><b>-ling</b> and <b>-ismus</b>: der Lehrling, der Tourismus</li>
<li><b>-er</b> for people and tools made from verbs: der Lehrer, der Computer (but: die Butter, das Fenster)</li>
<li>Most nouns made from a verb stem without ending: der Gang, der Lauf, der Sprung</li>
</ul>

<h2>Compound nouns: the last word decides</h2>
<p>German loves long compounds. The gender always comes from the last part: <b>die</b> Tür + <b>der</b> Schlüssel → <b>der</b> Türschlüssel. <b>das</b> Haus + <b>die</b> Tür → <b>die</b> Haustür.</p>

<h2>Plural is easy</h2>
<p>All plurals use <b>die</b> in the nominative, whatever the gender: der Tisch → die Tische, das Kind → die Kinder.</p>

<h2>What to do with the rest</h2>
<p>For nouns without a helpful ending, there is no shortcut – but there is a good method: spaced repetition. You see the noun with its article, answer, and the word comes back after one day, then three, then a week. In the GrammarBay app, every German noun is practised together with its article, so <i>der/die/das</i> becomes a reflex instead of a guess.</p>`,
    links: ['german/der-die-das', 'german/plural-forms', 'german/compound-nouns-and-the-linking-s', 'german/nicht-or-kein', 'german/words-first-words'],
    faq: [
      ['Is German noun gender random?', 'Partly. Many endings predict the gender reliably (for example -ung is always feminine, -chen always neuter), but some common words must simply be learned.'],
      ['Why is “das Mädchen” neuter?', 'Because of the diminutive ending -chen, which always makes a noun neuter – grammar wins over meaning.'],
      ['What is the most common gender in German?', 'Counting dictionary entries, feminine nouns are the largest group, mainly because of productive endings like -ung, -heit and -keit.'],
    ],
  },
  {
    slug: 'german-word-order',
    lang: 'german',
    topic: 'German grammar',
    title: 'German word order: verb second, verb at the end – the complete guide',
    description: 'Why the German verb is always in position 2, when it jumps to the end and how separable verbs split the sentence. Clear rules with examples.',
    intro: 'German word order follows a small number of strict rules. Learn where the verb goes and you will suddenly understand long German sentences that seemed impossible before.',
    body: `
<h2>Rule 1: the conjugated verb is in position 2</h2>
<p>In a normal statement, the conjugated verb is always the <b>second element</b>. The first position can be the subject, a time, a place or an object – whatever you want to stress.</p>
<table><thead><tr><th>Position 1</th><th>Position 2 (verb)</th><th>Rest</th></tr></thead><tbody>
<tr><td>Ich</td><td>fahre</td><td>morgen nach Berlin.</td></tr>
<tr><td>Morgen</td><td>fahre</td><td>ich nach Berlin.</td></tr>
<tr><td>Nach Berlin</td><td>fahre</td><td>ich morgen.</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">⚠️</span><p>The classic mistake of English speakers: <span class="bad">Morgen ich fahre nach Berlin.</span> In German the verb must come right after the first element: <span class="good">Morgen fahre ich nach Berlin.</span></p></div>

<h2>Rule 2: the sentence bracket</h2>
<p>When a verb has two parts – a modal verb plus infinitive, a perfect tense, or a separable verb – German puts the second part at the very end. Everything else goes in between, like inside a bracket.</p>
<div class="card"><p>Ich <b>kann</b> heute leider nicht <b>kommen</b>.<br>Wir <b>haben</b> gestern einen Film <b>gesehen</b>.<br>Der Zug <b>kommt</b> um acht Uhr <b>an</b>.</p></div>

<h2>Rule 3: in subordinate clauses the verb goes to the end</h2>
<p>After conjunctions like <i>weil, dass, wenn, ob, obwohl</i> and after relative pronouns, the conjugated verb moves to the end of its clause.</p>
<div class="card"><p>Ich lerne Deutsch, <b>weil</b> ich in Wien <b>arbeite</b>.<br>Ich weiß nicht, <b>ob</b> er heute <b>kommt</b>.<br>Ich glaube, <b>dass</b> sie schon gegessen <b>hat</b>.</p></div>
<p>If the subordinate clause comes first, it counts as position 1 – so the main verb follows immediately: <i><b>Weil ich müde bin, gehe</b> ich nach Hause.</i></p>

<h2>Rule 4: questions</h2>
<p>Yes/no questions start with the verb: <i><b>Kommst</b> du mit?</i> W-questions put the question word first and the verb second: <i>Wann <b>kommst</b> du?</i></p>

<h2>Rule 5: time – manner – place</h2>
<p>In the middle of the sentence, German usually orders information as <b>when – how – where</b>: <i>Ich fahre <b>morgen</b> <b>mit dem Zug</b> <b>nach Hamburg</b>.</i></p>

<h2>Connectors that don't change word order</h2>
<p><i>und, aber, oder, denn, sondern</i> sit in “position 0” – they don't count, so the verb stays second: <i>Ich bleibe zu Hause, <b>denn</b> ich bin krank.</i> Compare <i>weil</i>, which sends the verb to the end.</p>

<h2>Practise until it feels natural</h2>
<p>Word order is a habit, not a fact you know. The fastest way to build it is building sentences from word tiles – you physically put the verb in position 2 again and again. The GrammarBay app has hundreds of these exercises, from simple statements at A1 to complex sentences at C1.</p>`,
    links: ['german/verb-in-position-2', 'german/weil-verb-to-the-end', 'german/separable-verbs', 'german/w-questions', 'german/dass-and-ob', 'german/relative-clauses', 'german/emphasis-through-word-order'],
    faq: [
      ['Why does the verb go to the end in German?', 'In subordinate clauses (after weil, dass, wenn, ob…) the conjugated verb moves to the end of the clause. Main clauses keep the verb in position 2.'],
      ['Does “denn” send the verb to the end?', 'No. denn is a coordinating conjunction like und and aber; the verb stays in position 2. weil sends it to the end.'],
    ],
  },
  {
    slug: 'perfekt-haben-or-sein',
    lang: 'german',
    topic: 'German grammar',
    title: 'Perfekt with haben or sein? The simple rule and the exceptions',
    description: 'How to choose between haben and sein in the German perfect tense: movement and change take sein, everything else haben. With list of common verbs.',
    intro: 'The German perfect tense (Perfekt) is the main way to talk about the past in conversation. It needs a helper verb – haben or sein – plus a past participle. Choosing the helper is easier than it looks.',
    body: `
<h2>How the Perfekt is built</h2>
<div class="pattern">haben / sein (conjugated, position 2) + … + past participle (end)</div>
<div class="card"><p>Ich <b>habe</b> Pizza <b>gegessen</b>. – I ate pizza / I have eaten pizza.<br>Wir <b>sind</b> nach Rom <b>geflogen</b>. – We flew to Rome.</p></div>

<h2>The rule: sein for movement and change</h2>
<p>Use <b>sein</b> when the verb</p>
<ul>
<li>describes <b>movement from A to B</b> without an object: gehen, fahren, fliegen, kommen, laufen, reisen</li>
<li>describes a <b>change of state</b>: aufwachen, einschlafen, sterben, werden, wachsen</li>
<li>is one of the special verbs <b>sein, bleiben, passieren</b> (and <i>geschehen</i>)</li>
</ul>
<p>Everything else – which is the large majority of verbs – takes <b>haben</b>. This includes all verbs with an accusative object and all reflexive verbs: <i>Ich habe mich gefreut.</i></p>

<h2>Common sein verbs at a glance</h2>
<table><thead><tr><th>Verb</th><th>Perfekt</th></tr></thead><tbody>
<tr><td>gehen</td><td>ist gegangen</td></tr><tr><td>kommen</td><td>ist gekommen</td></tr>
<tr><td>fahren</td><td>ist gefahren</td></tr><tr><td>bleiben</td><td>ist geblieben</td></tr>
<tr><td>werden</td><td>ist geworden</td></tr><tr><td>passieren</td><td>ist passiert</td></tr>
<tr><td>aufstehen</td><td>ist aufgestanden</td></tr><tr><td>einschlafen</td><td>ist eingeschlafen</td></tr>
</tbody></table>

<h2>The tricky cases</h2>
<p><b>Same verb, two helpers.</b> <i>fahren</i> takes sein when you move (<i>Ich bin nach Köln gefahren</i>), but haben when you drive something (<i>Ich habe das Auto gefahren</i>) – because now there is an object.</p>
<p><b>Regional differences.</b> In southern Germany, Austria and Switzerland, <i>sitzen, liegen</i> and <i>stehen</i> usually take sein (<i>Ich bin gesessen</i>); in the north they take haben (<i>Ich habe gesessen</i>). Both are correct.</p>

<h2>Perfekt or Präteritum?</h2>
<p>In speech, Germans use the Perfekt for almost all verbs. The simple past (Präteritum) is standard in writing and for a few very common verbs even in speech: <i>war, hatte</i>, and the modal verbs (<i>konnte, musste, wollte</i>).</p>

<h2>Practise it</h2>
<p>The fastest way to make <i>bin gegangen</i> sound right is to hear and build it many times. The GrammarBay German course practises the Perfekt with haben and sein in separate steps first, then mixes them.</p>`,
    links: ['german/perfekt-with-haben', 'german/perfekt-with-sein', 'german/war-and-hatte', 'german/plusquamperfekt', 'german/modal-verbs-in-the-past', 'german/separable-verbs'],
    faq: [
      ['When do you use sein in the German perfect?', 'With verbs of movement from one place to another, verbs of change of state, and with sein, bleiben and passieren.'],
      ['Is it “ich bin gesessen” or “ich habe gesessen”?', 'Both are correct: “bin gesessen” is standard in southern Germany, Austria and Switzerland, “habe gesessen” in the north.'],
    ],
  },
  {
    slug: 'german-adjective-endings',
    lang: 'german',
    topic: 'German grammar',
    title: 'German adjective endings made easy: 3 tables and 1 rule',
    description: 'Der gute Wein, ein guter Wein, guter Wein – why the endings change and a simple rule to get them right without memorising 48 forms.',
    intro: 'Adjective endings are the part of German grammar learners fear most. But they follow one idea: somebody in the phrase has to show the case and gender – if the article does not, the adjective does.',
    body: `
<h2>The one rule behind all endings</h2>
<p>Look at the article. If it already shows gender and case clearly (<i>der, die, das, dem, den</i>…), the adjective just adds a weak <b>-e</b> or <b>-en</b>. If the article is missing or does not show it (<i>ein</i>, no article), the adjective takes the “strong” ending that the article would have had.</p>
<div class="card"><p><b>der</b> gut<b>e</b> Wein – the article shows masculine, so the adjective relaxes.<br><b>ein</b> gut<b>er</b> Wein – <i>ein</i> could be masculine or neuter, so the adjective shows -er (like de<b>r</b>).<br>gut<b>er</b> Wein – no article at all, the adjective does the job.</p></div>

<h2>Table 1: after der, die, das (weak endings)</h2>
<table><thead><tr><th></th><th>Masc.</th><th>Fem.</th><th>Neut.</th><th>Plural</th></tr></thead><tbody>
<tr><td>Nom.</td><td>der alt<b>e</b> Mann</td><td>die alt<b>e</b> Frau</td><td>das alt<b>e</b> Haus</td><td>die alt<b>en</b> Leute</td></tr>
<tr><td>Acc.</td><td>den alt<b>en</b> Mann</td><td>die alt<b>e</b> Frau</td><td>das alt<b>e</b> Haus</td><td>die alt<b>en</b> Leute</td></tr>
<tr><td>Dat.</td><td>dem alt<b>en</b> Mann</td><td>der alt<b>en</b> Frau</td><td>dem alt<b>en</b> Haus</td><td>den alt<b>en</b> Leuten</td></tr>
<tr><td>Gen.</td><td>des alt<b>en</b> Mannes</td><td>der alt<b>en</b> Frau</td><td>des alt<b>en</b> Hauses</td><td>der alt<b>en</b> Leute</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>Only five forms end in <b>-e</b>: the three nominatives singular plus feminine and neuter accusative. <b>Everything else is -en.</b></p></div>

<h2>Table 2: after ein, kein, mein (mixed endings)</h2>
<p>Same as table 1, with three exceptions where <i>ein</i> has no ending: ein alt<b>er</b> Mann (masc. nom.), ein alt<b>es</b> Haus (neut. nom. and acc.).</p>

<h2>Table 3: no article (strong endings)</h2>
<p>The adjective takes the ending of <i>der/die/das</i>: kalt<b>er</b> Kaffee, kalt<b>e</b> Milch, kalt<b>es</b> Wasser, mit kalt<b>em</b> Wasser. Only one surprise: masculine and neuter genitive use -en (<i>trotz schlecht<b>en</b> Wetters</i>).</p>

<h2>How to learn them without tables</h2>
<p>Nobody speaks fluent German by looking up tables. Learn frequent chunks by heart – <i>mit freundlichen Grüßen, einen schönen Tag, ein großes Problem</i> – and practise short phrases until the endings sound right. The GrammarBay app trains adjective endings in small steps: first after <i>der</i>, then after <i>ein</i>, then without an article.</p>`,
    links: ['german/adjective-endings-after-der', 'german/adjective-endings-after-ein-and-kein', 'german/comparing-grosser-am-grossten', 'german/participles-as-adjectives'],
    faq: [
      ['Why do German adjectives have endings?', 'To show gender, number and case when the article does not show them clearly.'],
      ['What is the most common German adjective ending?', '-en. After der/die/das it is used in every form except the five singular forms that take -e.'],
    ],
  },
  {
    slug: 'konjunktiv-ii-explained',
    lang: 'german',
    topic: 'German grammar',
    title: 'Konjunktiv II: how to say “would”, “could” and “if only” in German',
    description: 'Würde + infinitive, wäre, hätte, könnte: the German subjunctive II for wishes, polite requests and unreal conditions – explained with examples.',
    intro: 'The Konjunktiv II is the German mood for things that are not real: wishes, hypothetical situations and polite requests. In everyday speech you only need a handful of forms.',
    body: `
<h2>The three uses</h2>
<ul>
<li><b>Polite requests:</b> <i>Könnten Sie mir helfen? Ich hätte gern einen Kaffee.</i></li>
<li><b>Wishes:</b> <i>Wenn ich doch mehr Zeit hätte!</i></li>
<li><b>Unreal conditions:</b> <i>Wenn ich reich wäre, würde ich reisen.</i></li>
</ul>

<h2>The forms you really need</h2>
<table><thead><tr><th>Verb</th><th>Konjunktiv II</th><th>Meaning</th></tr></thead><tbody>
<tr><td>sein</td><td>ich wäre</td><td>I would be</td></tr>
<tr><td>haben</td><td>ich hätte</td><td>I would have</td></tr>
<tr><td>können</td><td>ich könnte</td><td>I could</td></tr>
<tr><td>müssen</td><td>ich müsste</td><td>I would have to</td></tr>
<tr><td>werden</td><td>ich würde</td><td>I would</td></tr>
<tr><td>mögen</td><td>ich möchte</td><td>I would like</td></tr>
</tbody></table>
<p>For almost every other verb, use <b>würde + infinitive</b>: <i>Ich würde gern mitkommen.</i></p>

<h2>Unreal conditions with wenn</h2>
<div class="pattern">Wenn + subject + … + Konjunktiv II (end), Konjunktiv II / würde + … + infinitive</div>
<div class="card"><p><b>Wenn</b> ich Zeit <b>hätte</b>, <b>würde</b> ich dich besuchen.<br><b>Wenn</b> das Wetter besser <b>wäre</b>, <b>könnten</b> wir grillen.</p></div>
<p>Note the word order: in the wenn-clause the verb goes to the end; the main clause then starts with the verb.</p>

<h2>Talking about the past</h2>
<p>For things that did not happen, use <b>hätte/wäre + past participle</b>: <i>Wenn ich das gewusst <b>hätte</b>, <b>wäre</b> ich früher <b>gekommen</b>.</i> – If I had known that, I would have come earlier.</p>

<h2>Giving advice</h2>
<p><i>An deiner Stelle würde ich …</i> (If I were you, I would …) and <i>Du solltest …</i> (You should …) are the two most common ways to give advice politely.</p>

<h2>Practise it</h2>
<p>The GrammarBay German course introduces <i>möchte</i> and <i>könnte</i> early for polite requests, and the full Konjunktiv II at B1 – with listening exercises so you hear the difference between <i>hatte</i> and <i>hätte</i>.</p>`,
    links: ['german/konjunktiv-ii-wurde-hatte-ware', 'german/konjunktiv-ii-in-the-past', 'german/mochte-polite-wishes', 'german/als-ob-and-als-wenn', 'german/elevated-konjunktiv-ii-forms'],
    faq: [
      ['What is the difference between hatte and hätte?', 'hatte is the simple past (I had), hätte is Konjunktiv II (I would have). The umlaut changes the meaning.'],
      ['Can I always use würde + infinitive?', 'In speech almost always – except with sein, haben and the modal verbs, where wäre, hätte, könnte etc. are preferred.'],
    ],
  },
  {
    slug: 'swiss-german-vs-standard-german',
    lang: 'swiss-german',
    topic: 'Swiss German',
    title: 'Swiss German vs Standard German: what is really different?',
    description: 'Can Germans understand Swiss German? Pronunciation, grammar, vocabulary and when the Swiss speak Standard German – a practical overview for learners.',
    intro: 'If you move to Zurich after learning German, the first weeks can be a shock: you understand the newspaper, but not your colleagues at lunch. Here is what is different – and how to cope.',
    body: `
<h2>Two languages in daily life</h2>
<p>German-speaking Switzerland lives with two varieties side by side. <b>Swiss Standard German</b> (Schweizer Hochdeutsch) is used for writing, news, school and formal speeches. <b>Swiss German</b> (Schweizerdeutsch) – really a family of Alemannic dialects – is spoken almost everywhere else: at work, with friends, on the radio, even by politicians in many debates.</p>

<h2>Swiss Standard German: small differences</h2>
<ul>
<li>No <b>ß</b>: Swiss spelling always writes <i>ss</i> – <i>Strasse, Grüsse</i>.</li>
<li>Own words (Helvetisms): <i>das Velo</i> (bike), <i>parkieren</i> (to park), <i>das Trottoir</i> (pavement), <i>der Znüni</i> (morning snack), <i>grillieren</i>.</li>
<li>Different stress on some French loanwords: <i>das <b>Bü</b>ro</i>, <i>das <b>Ca</b>fé</i>.</li>
</ul>

<h2>Swiss German: a different system</h2>
<table><thead><tr><th>Standard German</th><th>Zurich German</th><th>English</th></tr></thead><tbody>
<tr><td>Ich habe gearbeitet.</td><td>Ich ha gschaffet.</td><td>I worked.</td></tr>
<tr><td>Ich gehe einkaufen.</td><td>Ich gang go poschte.</td><td>I'm going shopping.</td></tr>
<tr><td>Kommst du auch?</td><td>Chunsch au?</td><td>Are you coming too?</td></tr>
<tr><td>das Häuschen</td><td>s Hüsli</td><td>the little house</td></tr>
</tbody></table>
<p>Some key grammar differences: there is <b>no simple past</b> (everything is perfect tense), there is no genitive in everyday speech, relative clauses use <i>wo</i>, and the vowels are often the older long vowels (<i>Huus</i> instead of <i>Haus</i>).</p>

<h2>Is it a separate language?</h2>
<p>Linguistically, Swiss German dialects are varieties of German, but they differ so much in sound and vocabulary that untrained Germans often understand little. There is no single official spelling – people write dialect in WhatsApp messages the way it sounds.</p>

<h2>Should you learn Swiss German?</h2>
<p>If you live in Switzerland: learn to <b>understand</b> it early – it changes how included you feel. Speaking it is a bonus; most Swiss happily switch to Standard German. Start with greetings (<i>Grüezi, Merci vilmal, Uf Widerluege</i>) and the most common verbs.</p>
<p>GrammarBay is one of the few apps with a full Zurich German course, plus a Swiss Standard German unit inside the German course.</p>`,
    links: ['swiss-german/gruezi-and-hoi', 'swiss-german/how-zurich-german-sounds', 'swiss-german/not-one-swiss-german', 'swiss-german/past-without-simple-past', 'swiss-german/diminutive-with-li', 'german/swiss-standard-german', 'german/germany-austria-switzerland-one-language-three-standards'],
    faq: [
      ['Can Germans understand Swiss German?', 'Often only partly. Many Germans need weeks of exposure before they follow a conversation in Swiss German.'],
      ['Do the Swiss write in Swiss German?', 'Formal writing is in Swiss Standard German. Dialect is written informally, for example in chats and on social media, without a fixed spelling.'],
      ['Is there one Swiss German?', 'No. Zurich, Bern, Basel and Valais German differ noticeably. Zurich German is the most widely heard.'],
    ],
  },
  {
    slug: 'learn-german-fast',
    lang: 'german',
    topic: 'Learning tips',
    title: 'How to learn German fast: a realistic plan from A1 to B1',
    description: 'How long it takes to learn German, what to learn in which order and a daily routine that works – an honest plan for beginners.',
    intro: '“Fast” in language learning means: no wasted time. Here is a realistic plan that takes you from zero to conversational German (B1) with a clear order of topics and a daily routine.',
    body: `
<h2>How long does it take?</h2>
<p>The US Foreign Service Institute estimates about <b>900 class hours</b> for an English speaker to reach professional working proficiency in German – more than for Spanish or French, less than for Russian. For everyday conversation (B1) you need much less: with 30–45 minutes a day, many learners reach a solid B1 within 12–18 months.</p>

<h2>Phase 1 (A1): the skeleton – weeks 1 to 10</h2>
<ul>
<li>Pronunciation and the alphabet – German is spelled almost as it is spoken.</li>
<li><i>sein</i> and <i>haben</i>, regular verbs in the present tense.</li>
<li><i>der, die, das</i> – always learn nouns with their article.</li>
<li>Verb in position 2, yes/no and W-questions.</li>
<li>Numbers, time, days; 500 most frequent words.</li>
</ul>

<h2>Phase 2 (A2): talking about your life – months 3 to 7</h2>
<ul>
<li>Accusative and dative, the most common prepositions.</li>
<li>Perfekt with haben and sein – so you can tell what you did.</li>
<li>Modal verbs (<i>können, müssen, wollen</i>), separable verbs.</li>
<li><i>weil</i> and <i>dass</i> – the verb at the end.</li>
</ul>

<h2>Phase 3 (B1): fluency – months 8 to 15</h2>
<ul>
<li>Adjective endings, relative clauses, Konjunktiv II.</li>
<li>Reflexive verbs, verbs with prepositions, passive.</li>
<li>Lots of listening: podcasts, series with German subtitles.</li>
</ul>

<h2>The daily routine that works</h2>
<ol>
<li><b>5 minutes review</b> – spaced repetition of words and sentences you already met.</li>
<li><b>10–15 minutes new grammar</b> – one rule, many examples, active exercises.</li>
<li><b>10 minutes listening or reading</b> – something you understand about 80% of.</li>
<li><b>Speak out loud</b> – repeat sentences, describe your day in 3 sentences.</li>
</ol>
<p>Consistency beats intensity: 30 minutes every day is far better than four hours on Sunday.</p>

<h2>The three biggest time-wasters</h2>
<ul>
<li><b>Only learning vocabulary lists</b> without sentences – words without grammar don't let you speak.</li>
<li><b>Waiting until you are “ready” to speak</b> – start with simple sentences from week one.</li>
<li><b>Switching methods every week</b> – pick one structured path and stick to it.</li>
</ul>
<p>The GrammarBay German course follows exactly this order, from A1 to C2, with short daily lessons, a review system and explanations in English, Spanish or Russian.</p>`,
    links: ['german/how-german-sounds', 'german/sein-to-be', 'german/der-die-das', 'german/verb-in-position-2', 'german/perfekt-with-haben', 'german/modal-verbs', 'german/weil-verb-to-the-end'],
    faq: [
      ['Can I learn German in 3 months?', 'You can reach a solid A2 in three months with daily practice of about an hour. Fluency takes longer.'],
      ['Is German harder than Spanish?', 'For English speakers, yes – mainly because of the cases, noun genders and word order. Vocabulary, however, is often surprisingly close to English.'],
    ],
  },
  {
    slug: 'german-modal-verbs',
    lang: 'german',
    topic: 'German grammar',
    title: 'German modal verbs: können, müssen, dürfen, sollen, wollen, mögen',
    description: 'The six German modal verbs with meanings, conjugation table, word order and the traps (müssen nicht ≠ must not).',
    intro: 'Modal verbs are among the most useful words in German. With six verbs you can express ability, permission, obligation, wishes and advice – and they all work the same way in the sentence.',
    body: `
<h2>Meanings at a glance</h2>
<table><thead><tr><th>Verb</th><th>Meaning</th><th>Example</th></tr></thead><tbody>
<tr><td>können</td><td>can, be able to</td><td>Ich kann schwimmen.</td></tr>
<tr><td>müssen</td><td>must, have to</td><td>Ich muss arbeiten.</td></tr>
<tr><td>dürfen</td><td>may, be allowed to</td><td>Hier darf man parken.</td></tr>
<tr><td>sollen</td><td>should, be supposed to</td><td>Du sollst mehr schlafen.</td></tr>
<tr><td>wollen</td><td>want to</td><td>Wir wollen reisen.</td></tr>
<tr><td>mögen / möchten</td><td>like / would like</td><td>Ich möchte einen Tee.</td></tr>
</tbody></table>

<h2>Word order: modal in position 2, infinitive at the end</h2>
<div class="card"><p>Ich <b>muss</b> heute lange <b>arbeiten</b>.<br><b>Kannst</b> du mir morgen <b>helfen</b>?</p></div>

<h2>Conjugation: irregular in the singular</h2>
<p>In the singular, modal verbs change their vowel and <i>ich</i> and <i>er/sie/es</i> have <b>no ending</b>: ich kann, du kannst, er kann – wir können, ihr könnt, sie können.</p>

<h2>The big trap: müssen nicht</h2>
<p><i>Du musst nicht kommen</i> means <b>you don't have to come</b> – not “you must not come”. To forbid something, use <b>nicht dürfen</b>: <i>Du darfst nicht rauchen.</i></p>

<h2>Wollen vs. möchten</h2>
<p><i>Ich will</i> sounds direct, sometimes demanding. In shops and restaurants say <i>Ich möchte …</i> or <i>Ich hätte gern …</i>.</p>

<h2>Past tense</h2>
<p>Modal verbs normally use the simple past even in speech: <i>Ich konnte nicht kommen. Wir mussten warten.</i></p>`,
    links: ['german/modal-verbs', 'german/modal-verbs-in-the-past', 'german/mochte-polite-wishes', 'german/sollen-and-wollen-for-claims', 'german/passive-with-modal-verbs'],
    faq: [
      ['What does “du musst nicht” mean?', 'You don’t have to. “You must not” is “du darfst nicht”.'],
      ['How many modal verbs does German have?', 'Six: können, müssen, dürfen, sollen, wollen and mögen (with the very common form möchten).'],
    ],
  },
];
