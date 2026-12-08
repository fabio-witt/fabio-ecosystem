/** Deutsche Artikel zu Kernthemen der deutschen Grammatik (/articles/de/**), siehe build-articles.cjs. group = Slug der englischen Fassung. */
module.exports = [
  {
    locale: 'de', slug: 'der-die-das-regeln', group: 'der-die-das-rules', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Der, die oder das? Regeln für das richtige Genus',
    description: 'Welche Endungen zeigen der, die oder das? Die verlässlichsten Regeln für das Genus deutscher Nomen, die wichtigsten Ausnahmen und Lerntipps.',
    intro: 'Das Genus deutscher Nomen wirkt zufällig, ist es aber oft nicht: Bei rund zwei Dritteln der Nomen verrät die Endung oder die Bedeutung, ob es der, die oder das heißt. Für Lernende von Deutsch als Fremdsprache sind diese Regeln der schnellste Weg zu weniger Fehlern.',
    body: `
<h2>Fast immer feminin: die</h2>
<table><thead><tr><th>Endung</th><th>Beispiele</th></tr></thead><tbody>
<tr><td>-ung</td><td>die Zeitung, die Wohnung, die Meinung</td></tr>
<tr><td>-heit, -keit</td><td>die Freiheit, die Möglichkeit</td></tr>
<tr><td>-schaft</td><td>die Freundschaft, die Mannschaft</td></tr>
<tr><td>-ion, -tät, -ik</td><td>die Information, die Universität, die Musik</td></tr>
<tr><td>-ie, -ur, -enz, -anz</td><td>die Familie, die Natur, die Konferenz, die Distanz</td></tr>
</tbody></table>

<h2>Immer neutral: das</h2>
<ul>
<li><b>-chen, -lein</b>: das Mädchen, das Fräulein – auch wenn eine Person gemeint ist.</li>
<li><b>-ment, -um</b>: das Dokument, das Zentrum, das Museum</li>
<li><b>Substantivierte Verben</b>: das Essen, das Lernen, das Schwimmen</li>
<li><b>Ge-</b> bei Sammelbegriffen: das Gebirge, das Gemüse</li>
</ul>

<h2>Meist maskulin: der</h2>
<ul>
<li>Tage, Monate, Jahreszeiten: der Montag, der Mai, der Winter</li>
<li>Himmelsrichtungen und Wetter: der Norden, der Regen, der Schnee</li>
<li><b>-ling, -ismus, -ist</b>: der Frühling, der Tourismus, der Polizist</li>
<li><b>-er</b> bei Personen und Geräten: der Lehrer, der Computer (aber: die Butter, das Fenster)</li>
</ul>

<h2>Zusammengesetzte Nomen</h2>
<p>Das letzte Wort entscheidet: <i>die Tür + <b>der</b> Schlüssel → <b>der</b> Türschlüssel</i>, <i>das Haus + <b>die</b> Tür → <b>die</b> Haustür</i>. Im Plural heißt es immer <b>die</b>.</p>

<h2>Und der Rest?</h2>
<p>Für Nomen ohne Regel hilft nur: immer mit Artikel lernen – <i>der Tisch</i>, nicht <i>Tisch</i>. Viele merken sich das Genus über Farben (der blau, die rot, das grün) oder Bilder. Am schnellsten wird es automatisch, wenn man täglich ein paar Minuten übt, zum Beispiel mit dem kostenlosen <a href="/practice/der-die-das-trainer">Der-die-das-Trainer</a>.</p>`,
    links: ['german/der-die-das', 'german/plural-forms', 'german/compound-nouns-and-the-linking-s', 'german/nicht-or-kein'],
    faq: [
      ['Gibt es Regeln für der, die, das?', 'Ja. Endungen wie -ung, -heit, -keit (die), -chen, -ment (das) oder -ling, -ismus (der) zeigen das Genus sehr zuverlässig.'],
      ['Warum heißt es „das Mädchen“?', 'Alle Nomen auf -chen und -lein sind neutral – die Endung entscheidet, nicht die Bedeutung.'],
      ['Welchen Artikel haben zusammengesetzte Nomen?', 'Den Artikel des letzten Wortes: der Türschlüssel, die Haustür.'],
    ],
  },
  {
    locale: 'de', slug: 'die-vier-faelle', group: 'german-cases-explained', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Die vier Fälle im Deutschen: Nominativ, Akkusativ, Dativ, Genitiv',
    description: 'Die vier Fälle einfach erklärt: Fragen, Artikeltabelle, Präpositionen und Verben, die einen bestimmten Fall verlangen – mit Beispielen.',
    intro: 'Deutsch hat vier Fälle (Kasus). Sie zeigen, welche Rolle ein Nomen im Satz spielt – wer handelt, wen oder was es betrifft, wem etwas gegeben wird, wessen etwas ist. Sichtbar wird der Fall vor allem am Artikel.',
    body: `
<h2>Die vier Fälle und ihre Fragen</h2>
<table><thead><tr><th>Fall</th><th>Frage</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>Nominativ</td><td>Wer? Was?</td><td><b>Der Lehrer</b> erklärt.</td></tr>
<tr><td>Akkusativ</td><td>Wen? Was?</td><td>Ich sehe <b>den Lehrer</b>.</td></tr>
<tr><td>Dativ</td><td>Wem?</td><td>Ich gebe <b>dem Lehrer</b> das Buch.</td></tr>
<tr><td>Genitiv</td><td>Wessen?</td><td>Das Buch <b>des Lehrers</b>.</td></tr>
</tbody></table>

<h2>Alle Artikel auf einen Blick</h2>
<table><thead><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr></thead><tbody>
<tr><td>Nominativ</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>Akkusativ</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>Dativ</td><td>dem / einem</td><td><b>der / einer</b></td><td>dem / einem</td><td><b>den / – (+n)</b></td></tr>
<tr><td>Genitiv</td><td>des / eines (+s)</td><td>der / einer</td><td>des / eines (+s)</td><td>der / –</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>Im Akkusativ ändert sich nur das <b>Maskulinum</b>: der → den. Alles andere sieht aus wie im Nominativ.</p></div>

<h2>Präpositionen bestimmen den Fall</h2>
<ul>
<li><b>Immer Akkusativ</b>: durch, für, gegen, ohne, um</li>
<li><b>Immer Dativ</b>: aus, bei, mit, nach, seit, von, zu (gegenüber)</li>
<li><b>Wechselpräpositionen</b>: in, an, auf, über, unter, vor, hinter, neben, zwischen – <b>wohin?</b> → Akkusativ, <b>wo?</b> → Dativ: <i>Ich gehe in die Stadt. / Ich bin in der Stadt.</i></li>
<li><b>Genitiv</b>: wegen, trotz, während, statt – mündlich oft mit Dativ</li>
</ul>

<h2>Verben bestimmen den Fall</h2>
<p>Die meisten Verben haben ein Akkusativobjekt (<i>Ich kaufe den Kaffee</i>). Eine kleine Gruppe verlangt den Dativ: <i>helfen, danken, gefallen, gehören, antworten, folgen</i> – mehr dazu in <a href="/articles/de/verben-mit-dativ">Verben mit Dativ</a>.</p>

<h2>Und der Genitiv?</h2>
<p>Im Alltag ersetzt man ihn oft durch <i>von</i> + Dativ: <i>das Auto von meinem Bruder</i> statt <i>das Auto meines Bruders</i>. In geschriebenen Texten und nach <i>wegen, trotz, während</i> ist er aber weiterhin Standard.</p>

<h2>So übst du die Fälle</h2>
<p>Die Tabelle allein reicht nicht – du musst den Artikel im Satz schnell wählen. Probiere den kostenlosen <a href="/practice/akkusativ-dativ-trainer">Akkusativ-Dativ-Trainer</a> und den <a href="/practice/adjective-endings-trainer">Trainer für Adjektivendungen</a>.</p>`,
    links: ['german/accusative-den', 'german/dative-case', 'german/the-genitive-des-and-der', 'german/dative-prepositions', 'german/accusative-prepositions', 'german/two-way-prepositions'],
    faq: [
      ['Wie viele Fälle gibt es im Deutschen?', 'Vier: Nominativ, Akkusativ, Dativ und Genitiv.'],
      ['Wie erkenne ich den richtigen Fall?', 'Über die Frage (wer, wen, wem, wessen), die Präposition oder das Verb, das einen bestimmten Fall verlangt.'],
      ['Stirbt der Genitiv aus?', 'Mündlich wird er oft durch von + Dativ ersetzt, schriftlich ist er aber weiterhin üblich.'],
    ],
  },
  {
    locale: 'de', slug: 'adjektivdeklination', group: 'german-adjective-endings', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Adjektivdeklination einfach erklärt: 3 Tabellen, 1 Grundregel',
    description: 'Adjektivendungen nach der, nach ein und ohne Artikel – mit Tabellen, einer einfachen Grundregel und den typischen Fehlern.',
    intro: 'Warum heißt es „der gute Wein“, aber „ein guter Wein“ und „guter Wein“? Die Adjektivdeklination folgt einer einfachen Logik: Irgendein Wort muss das Genus und den Fall zeigen. Tut es der Artikel, bekommt das Adjektiv nur -e oder -en.',
    body: `
<h2>Die Grundregel</h2>
<div class="card tip"><span class="ico">💡</span><p>Zeigt der Artikel Genus und Fall deutlich (der, den, dem …), bekommt das Adjektiv nur <b>-e</b> oder <b>-en</b>. Zeigt der Artikel sie nicht (ein, kein Artikel), übernimmt das Adjektiv die Endung des bestimmten Artikels.</p></div>

<h2>1. Nach der, die, das (schwache Deklination)</h2>
<table><thead><tr><th></th><th>mask.</th><th>fem.</th><th>neutr.</th><th>Plural</th></tr></thead><tbody>
<tr><td>Nom.</td><td>der gut<b>e</b> Wein</td><td>die gut<b>e</b> Suppe</td><td>das gut<b>e</b> Brot</td><td>die gut<b>en</b> Weine</td></tr>
<tr><td>Akk.</td><td>den gut<b>en</b> Wein</td><td>die gut<b>e</b> Suppe</td><td>das gut<b>e</b> Brot</td><td>die gut<b>en</b> Weine</td></tr>
<tr><td>Dat.</td><td>dem gut<b>en</b> Wein</td><td>der gut<b>en</b> Suppe</td><td>dem gut<b>en</b> Brot</td><td>den gut<b>en</b> Weinen</td></tr>
<tr><td>Gen.</td><td>des gut<b>en</b> Weins</td><td>der gut<b>en</b> Suppe</td><td>des gut<b>en</b> Brots</td><td>der gut<b>en</b> Weine</td></tr>
</tbody></table>
<p>Merke: <b>-e</b> nur im Nominativ Singular und im Akkusativ feminin/neutral – sonst überall <b>-en</b>.</p>

<h2>2. Nach ein, kein, mein (gemischte Deklination)</h2>
<p>Wie nach <i>der</i> – außer an den drei Stellen, an denen <i>ein</i> keine Endung hat:</p>
<div class="card"><p>ein gut<b>er</b> Wein (Nom. mask.) · ein gut<b>es</b> Brot (Nom. und Akk. neutr.)</p></div>

<h2>3. Ohne Artikel (starke Deklination)</h2>
<p>Das Adjektiv nimmt die Endung des bestimmten Artikels: <i>gut<b>er</b> Wein (der), gut<b>e</b> Suppe (die), gut<b>es</b> Brot (das), mit gut<b>em</b> Wein (dem)</i>. Einzige Ausnahme: Genitiv maskulin/neutral -en (<i>trotz schlechten Wetters</i>).</p>

<h2>Typische Fehler</h2>
<ul>
<li>✗ <i>ein gute Wein</i> → ✓ <i>ein guter Wein</i></li>
<li>✗ <i>mit dem neuem Auto</i> → ✓ <i>mit dem neuen Auto</i> (nach Artikel im Dativ immer -en)</li>
<li>✗ <i>bei schlechten Wetter</i> → ✓ <i>bei schlechtem Wetter</i> (ohne Artikel: wie <i>dem</i>)</li>
</ul>
<p>Üben kannst du das mit dem kostenlosen <a href="/practice/adjective-endings-trainer">Trainer für Adjektivendungen</a>.</p>`,
    links: ['german/adjective-endings-after-der', 'german/adjective-endings-after-ein-and-kein', 'german/comparing-grosser-am-grossten', 'german/participles-as-adjectives'],
    faq: [
      ['Warum „ein guter Wein“, aber „der gute Wein“?', 'der zeigt schon, dass das Nomen maskulin ist. ein zeigt das nicht – deshalb übernimmt das Adjektiv die Endung -er.'],
      ['Welche Adjektivendung ist am häufigsten?', '-en: nach Artikel in allen Dativ- und Genitivformen, im Plural und im Akkusativ maskulin.'],
      ['Wie heißt es ohne Artikel im Dativ?', 'Wie der Artikel dem: mit gutem Wein, bei schlechtem Wetter.'],
    ],
  },
  {
    locale: 'de', slug: 'konjunktiv-ii', group: 'konjunktiv-ii-explained', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Konjunktiv II: würde, hätte, wäre – Wünsche, Bitten, Irreales',
    description: 'Wie man den Konjunktiv II bildet und verwendet: würde + Infinitiv, hätte, wäre, könnte, die Vergangenheitsform und Sätze mit wenn.',
    intro: 'Mit dem Konjunktiv II spricht man über Dinge, die nicht real sind: Wünsche, Träume, höfliche Bitten und Bedingungen. Im Alltag braucht man dafür vor allem vier Formen: würde, hätte, wäre und könnte.',
    body: `
<h2>Die wichtigsten Formen</h2>
<table><thead><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>andere Verben</th></tr></thead><tbody>
<tr><td>ich</td><td>wäre</td><td>hätte</td><td>könnte</td><td>würde gehen</td></tr>
<tr><td>du</td><td>wärst</td><td>hättest</td><td>könntest</td><td>würdest gehen</td></tr>
<tr><td>er / sie / es</td><td>wäre</td><td>hätte</td><td>könnte</td><td>würde gehen</td></tr>
<tr><td>wir</td><td>wären</td><td>hätten</td><td>könnten</td><td>würden gehen</td></tr>
</tbody></table>
<p>Bei den meisten Verben nimmt man <b>würde + Infinitiv</b>. Eigene Formen benutzt man vor allem bei <i>sein, haben</i>, den Modalverben und einigen häufigen Verben (<i>käme, ginge, wüsste, gäbe</i>).</p>

<h2>Wofür man ihn braucht</h2>
<ul>
<li><b>Höfliche Bitten</b>: <i>Könnten Sie mir helfen? Ich hätte gern einen Kaffee.</i></li>
<li><b>Wünsche</b>: <i>Ich wäre jetzt gern am Meer. Wenn ich nur mehr Zeit hätte!</i></li>
<li><b>Irreale Bedingungen</b>: <i>Wenn ich reich wäre, würde ich reisen.</i></li>
<li><b>Ratschläge</b>: <i>An deiner Stelle würde ich das nicht machen. Du solltest mehr schlafen.</i></li>
</ul>

<h2>Vergangenheit: hätte/wäre + Partizip II</h2>
<div class="card"><p>Wenn ich das gewusst <b>hätte</b>, <b>wäre</b> ich gekommen.<br>Ich <b>hätte</b> fast den Zug verpasst.</p></div>
<p>Mit Modalverb: <i>Du <b>hättest</b> mich anrufen <b>können</b>.</i></p>

<h2>Wenn-Sätze ohne „wenn“</h2>
<p>Man kann <i>wenn</i> weglassen und das Verb nach vorne stellen: <i><b>Hätte</b> ich Zeit, würde ich kommen.</i> Mit <i>als ob</i> beschreibt man einen falschen Eindruck: <i>Er tut, als ob er nichts wüsste.</i></p>`,
    links: ['german/konjunktiv-ii-wurde-hatte-ware', 'german/konjunktiv-ii-in-the-past', 'german/mochte-polite-wishes', 'german/als-ob-and-als-wenn'],
    faq: [
      ['Wann verwendet man würde und wann die eigene Form?', 'würde + Infinitiv bei den meisten Verben; eigene Formen bei sein (wäre), haben (hätte), den Modalverben und häufigen Verben wie wissen (wüsste) oder geben (gäbe).'],
      ['Wie bildet man den Konjunktiv II der Vergangenheit?', 'Mit hätte oder wäre + Partizip II: Ich wäre gekommen, ich hätte es gewusst.'],
      ['Ist „Ich hätte gern …“ höflicher als „Ich will …“?', 'Ja. Beim Bestellen und Bitten klingt der Konjunktiv II deutlich höflicher.'],
    ],
  },
  {
    locale: 'de', slug: 'trennbare-verben', group: 'german-separable-verbs', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Trennbare Verben: anrufen, aufstehen, einkaufen richtig verwenden',
    description: 'Wie trennbare Verben funktionieren: die Satzklammer, Perfekt mit -ge- in der Mitte, zu-Infinitiv, Nebensätze und untrennbare Vorsilben.',
    intro: 'Bei trennbaren Verben springt die Vorsilbe ans Satzende: Ich rufe dich morgen an. Das wirkt am Anfang seltsam, folgt aber festen Regeln – und es gibt nur zwei Fragen: Ist die Vorsilbe trennbar? Und wo steht das Verb gerade?',
    body: `
<h2>Die Satzklammer</h2>
<div class="card"><p>Ich <b>stehe</b> jeden Tag um sieben Uhr <b>auf</b>.<br>Wir <b>kaufen</b> am Samstag im Supermarkt <b>ein</b>.</p></div>
<p>Das konjugierte Verb steht an Position 2, die Vorsilbe ganz am Ende. Dazwischen steht alles andere.</p>

<h2>Wann wird nicht getrennt?</h2>
<ul>
<li><b>Im Nebensatz</b>: <i>…, weil ich früh <b>aufstehe</b>.</i></li>
<li><b>Mit Modalverb</b> (Infinitiv am Ende): <i>Ich muss früh <b>aufstehen</b>.</i></li>
</ul>

<h2>Perfekt und zu-Infinitiv: in der Mitte</h2>
<p>Das <b>-ge-</b> und das <b>zu</b> stehen zwischen Vorsilbe und Verb: <i>auf<b>ge</b>standen, ein<b>ge</b>kauft, an<b>ge</b>rufen</i> – <i>Ich habe vergessen, dich an<b>zu</b>rufen.</i></p>

<h2>Trennbar oder untrennbar?</h2>
<table><thead><tr><th>Trennbar (betont)</th><th>Untrennbar (unbetont)</th></tr></thead><tbody>
<tr><td>an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-, fern-, los-</td><td>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</td></tr>
<tr><td>Ich rufe an. – angerufen</td><td>Ich verstehe. – verstanden (ohne ge-)</td></tr>
</tbody></table>
<p><b>über-, um-, unter-, durch-, wieder-</b> können beides sein – mit unterschiedlicher Bedeutung: <i>Er <b>setzt</b> mit der Fähre <b>über</b>.</i> (fährt hinüber) / <i>Er <b>übersetzt</b> den Text.</i> (in eine andere Sprache).</p>

<h2>Typische Fehler</h2>
<ul>
<li>✗ <i>Ich anrufe dich.</i> → ✓ <i>Ich rufe dich an.</i></li>
<li>✗ <i>Ich habe geeinkauft.</i> → ✓ <i>Ich habe eingekauft.</i></li>
<li>✗ <i>…, weil ich stehe früh auf.</i> → ✓ <i>…, weil ich früh aufstehe.</i></li>
</ul>`,
    links: ['german/separable-verbs', 'german/separable-or-inseparable', 'german/prefixes-ver-zer-ent', 'german/zu-infinitive-and-um-zu', 'german/verb-in-position-2'],
    faq: [
      ['Welche Vorsilben sind trennbar?', 'Betonte Vorsilben wie an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-. Unbetonte wie be-, ent-, er-, ver-, zer- sind untrennbar.'],
      ['Wo steht das -ge- im Perfekt?', 'Zwischen Vorsilbe und Verb: aufgestanden, eingekauft, angerufen.'],
      ['Wird im Nebensatz getrennt?', 'Nein: …, weil ich früh aufstehe.'],
    ],
  },
  {
    locale: 'de', slug: 'satzbau-wortstellung', group: 'german-word-order', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Satzbau im Deutschen: Verb an Position 2 und am Ende',
    description: 'Die Wortstellung im deutschen Satz: Verbzweitstellung, Satzklammer, Nebensätze, Fragen und die Reihenfolge von Zeit, Art und Ort (TeKaMoLo).',
    intro: 'Der deutsche Satzbau hat eine klare Grundregel: Im Hauptsatz steht das konjugierte Verb an Position 2, im Nebensatz am Ende. Wer das verinnerlicht, vermeidet die häufigsten Wortstellungsfehler von Deutschlernenden.',
    body: `
<h2>Hauptsatz: Verb an Position 2</h2>
<table><thead><tr><th>Position 1</th><th>Position 2</th><th>Mittelfeld</th><th>Ende</th></tr></thead><tbody>
<tr><td>Ich</td><td><b>fahre</b></td><td>morgen nach Zürich.</td><td></td></tr>
<tr><td>Morgen</td><td><b>fahre</b></td><td>ich nach Zürich.</td><td></td></tr>
<tr><td>Ich</td><td><b>bin</b></td><td>gestern nach Zürich</td><td><b>gefahren</b>.</td></tr>
<tr><td>Ich</td><td><b>muss</b></td><td>morgen nach Zürich</td><td><b>fahren</b>.</td></tr>
</tbody></table>
<p>Steht etwas anderes als das Subjekt an Position 1, rückt das Subjekt hinter das Verb: <i>Morgen fahre ich …</i> – nicht ✗ <i>Morgen ich fahre</i>.</p>

<h2>Die Satzklammer</h2>
<p>Konjugiertes Verb an Position 2, der zweite Verbteil ans Ende: Partizip (<i>habe … gemacht</i>), Infinitiv nach Modalverb (<i>kann … kommen</i>), trennbare Vorsilbe (<i>rufe … an</i>).</p>

<h2>Nebensatz: Verb am Ende</h2>
<p>Nach <i>weil, dass, wenn, ob, obwohl</i> und Relativpronomen steht das konjugierte Verb ganz am Ende: <i>…, weil ich morgen nach Zürich <b>fahre</b>.</i> Steht der Nebensatz vorne, beginnt der Hauptsatz mit dem Verb: <i>Wenn es regnet, <b>bleibe</b> ich zu Hause.</i></p>

<h2>Fragen</h2>
<ul>
<li>W-Fragen: Verb an Position 2 – <i>Wann <b>kommst</b> du?</i></li>
<li>Ja-Nein-Fragen: Verb an Position 1 – <i><b>Kommst</b> du morgen?</i></li>
</ul>

<h2>Reihenfolge im Mittelfeld: TeKaMoLo</h2>
<p>Faustregel für Angaben: <b>te</b>mporal (wann?) – <b>ka</b>usal (warum?) – <b>mo</b>dal (wie?) – <b>lo</b>kal (wo/wohin?): <i>Ich fahre <b>morgen</b> <b>wegen der Arbeit</b> <b>mit dem Zug</b> <b>nach Bern</b>.</i></p>`,
    links: ['german/verb-in-position-2', 'german/weil-verb-to-the-end', 'german/separable-verbs', 'german/w-questions', 'german/dass-and-ob', 'german/emphasis-through-word-order'],
    faq: [
      ['Wo steht das Verb im deutschen Hauptsatz?', 'Das konjugierte Verb steht immer an Position 2 – egal, was an Position 1 steht.'],
      ['Wo steht das Verb im Nebensatz?', 'Am Ende: …, weil ich krank bin.'],
      ['Was bedeutet TeKaMoLo?', 'Eine Faustregel für die Reihenfolge von Angaben: temporal, kausal, modal, lokal.'],
    ],
  },
];
