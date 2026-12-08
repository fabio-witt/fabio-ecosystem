/** Deutschsprachige Artikel (/articles/de/**), siehe build-articles.cjs. group = Slug des englischen Gegenstücks (hreflang). */
module.exports = [
  {
    locale: 'de', slug: 'schweizerdeutsch-lernen', group: 'swiss-german-vs-standard-german', lang: 'swiss-german',
    topic: 'Schweizerdeutsch',
    title: 'Schweizerdeutsch lernen: Unterschiede zum Hochdeutschen und wie du anfängst',
    description: 'Du ziehst in die Schweiz? Was Schweizerdeutsch vom Hochdeutschen unterscheidet, welche Wörter du zuerst brauchst und wie du es in wenigen Wochen verstehst.',
    intro: 'Wer aus Deutschland oder Österreich in die Schweiz zieht, erlebt oft eine Überraschung: Die Zeitung verstehst du problemlos – das Gespräch in der Kaffeepause nicht. Schweizerdeutsch ist kein „Akzent“, sondern ein eigenes System. Die gute Nachricht: Als Deutschsprachige hast du einen riesigen Vorsprung.',
    body: `
<h2>Zwei Sprachformen im Alltag</h2>
<p>In der Deutschschweiz gilt die sogenannte <b>Diglossie</b>: Geschrieben wird Schweizer Hochdeutsch, gesprochen wird fast überall Mundart – im Büro, beim Arzt, im Radio, unter Freunden. Hochdeutsch hört man vor allem in den Nachrichten, in der Schule und bei offiziellen Reden.</p>

<h2>Die wichtigsten Unterschiede</h2>
<table><thead><tr><th>Hochdeutsch</th><th>Zürichdeutsch</th></tr></thead><tbody>
<tr><td>Ich habe gearbeitet.</td><td>Ich ha gschaffet.</td></tr>
<tr><td>Ich gehe einkaufen.</td><td>Ich gang go poschte.</td></tr>
<tr><td>Kommst du auch?</td><td>Chunsch au?</td></tr>
<tr><td>das Häuschen</td><td>s Hüsli</td></tr>
<tr><td>Das Fahrrad, das ich gekauft habe</td><td>S Velo, won ich kauft ha</td></tr>
</tbody></table>
<ul>
<li><b>Kein Präteritum:</b> Die Vergangenheit wird immer mit dem Perfekt gebildet – <i>ich bi gsi</i> statt <i>ich war</i>.</li>
<li><b>Alte lange Vokale:</b> <i>Huus</i> (Haus), <i>Ziit</i> (Zeit), <i>Lüüt</i> (Leute).</li>
<li><b>„ch“ statt „k“</b> am Wortanfang: <i>Chind, Chuchi, chaufe</i>.</li>
<li><b>Relativsätze mit „wo“:</b> <i>de Maa, wo dött staht</i>.</li>
<li><b>Eigene Wörter:</b> <i>poschte</i> (einkaufen), <i>luege</i> (schauen), <i>schaffe</i> (arbeiten), <i>Znüni</i> (Pausensnack).</li>
</ul>

<h2>Es gibt nicht „das“ Schweizerdeutsch</h2>
<p>Zürich, Bern, Basel und das Wallis klingen deutlich verschieden. Für den Einstieg ist <b>Zürichdeutsch</b> am praktischsten: Es wird am meisten gehört, und mit ihm verstehst du auch die anderen Dialekte schnell besser.</p>

<h2>So fängst du an</h2>
<ol>
<li><b>Begrüßungen zuerst:</b> <i>Grüezi</i> (förmlich), <i>Hoi / Sali</i> (locker), <i>Merci vilmal</i>, <i>Uf Widerluege</i>.</li>
<li><b>Die 20 häufigsten Verben:</b> <i>sii, ha, gaa, cho, mache, chöne, müese</i> – sie stecken in fast jedem Satz.</li>
<li><b>Viel hören:</b> Schweizer Radio (SRF), Podcasts, Gespräche im Zug.</li>
<li><b>Nicht ins Hochdeutsch flüchten:</b> Sag ruhig „Ich verstah no nöd alles, aber ich lern“ – das öffnet Türen.</li>
</ol>
<p>Verstehen lernst du mit täglicher Übung in wenigen Wochen bis Monaten. Sprechen ist ein Bonus – die meisten Schweizer wechseln gern ins Hochdeutsche, freuen sich aber sehr über jeden Versuch.</p>
<p>GrammarBay hat einen vollständigen Zürichdeutsch-Kurs von A1 bis C2 – mit Audio, Alltagsdialogen und Erklärungen auf Deutsch.</p>`,
    links: ['swiss-german/gruezi-and-hoi', 'swiss-german/how-zurich-german-sounds', 'swiss-german/past-without-simple-past', 'swiss-german/relative-clause-with-wo', 'swiss-german/diminutive-with-li', 'german/swiss-standard-german'],
    faq: [
      ['Wie lange dauert es, Schweizerdeutsch zu verstehen?', 'Mit täglicher Übung verstehen die meisten Deutschsprachigen nach einigen Wochen bis wenigen Monaten Alltagsgespräche.'],
      ['Welchen Dialekt soll ich lernen?', 'Am besten den Dialekt deines Wohnorts. Wenn du unsicher bist: Zürichdeutsch ist am weitesten verbreitet.'],
      ['Muss ich Schweizerdeutsch sprechen können?', 'Nein. Hochdeutsch wird überall verstanden. Wer Mundart versteht, ist aber im Alltag und im Job viel besser integriert.'],
    ],
  },
  {
    locale: 'de', slug: 'sprachniveaus-a1-bis-c2', group: 'cefr-levels-explained',
    topic: 'Lerntipps',
    title: 'Sprachniveaus A1, A2, B1, B2, C1, C2 einfach erklärt',
    description: 'Was die Sprachniveaus des GER bedeuten, was du auf jeder Stufe kannst, wie lange sie ungefähr dauern und welches Niveau du für Job, Studium oder Einbürgerung brauchst.',
    intro: 'Der Gemeinsame Europäische Referenzrahmen (GER) teilt Sprachkenntnisse in sechs Stufen ein. Lebenslauf, Sprachkurse, Prüfungen und Behörden verwenden ihn. Hier steht, was die Stufen im echten Leben bedeuten.',
    body: `
<h2>Die sechs Stufen</h2>
<table><thead><tr><th>Niveau</th><th>Bezeichnung</th><th>Was du kannst</th></tr></thead><tbody>
<tr><td>A1</td><td>Anfänger</td><td>Dich vorstellen, einfache Fragen stellen, langsame, klare Sätze verstehen.</td></tr>
<tr><td>A2</td><td>Grundlagen</td><td>Über deinen Alltag sprechen, einkaufen, bestellen, einfach von früher erzählen.</td></tr>
<tr><td>B1</td><td>Mittelstufe</td><td>Die meisten Reisesituationen meistern, über Erfahrungen, Pläne und Meinungen sprechen.</td></tr>
<tr><td>B2</td><td>Gute Mittelstufe</td><td>Fließend über viele Themen diskutieren, Filme verstehen, im Beruf arbeiten.</td></tr>
<tr><td>C1</td><td>Fortgeschritten</td><td>Die Sprache flexibel in Studium und Beruf nutzen, auch Zwischentöne verstehen.</td></tr>
<tr><td>C2</td><td>Exzellent</td><td>Praktisch alles verstehen und dich sehr genau und nuanciert ausdrücken.</td></tr>
</tbody></table>

<h2>Wie lange dauert welches Niveau?</h2>
<p>Häufig genannte Richtwerte (etwa von Cambridge für Englisch) sprechen von rund <b>180–200 Lernstunden bis A2</b>, <b>350–400 bis B1</b>, <b>500–600 bis B2</b>, <b>700–800 bis C1</b> und etwa <b>1000–1200 bis C2</b> – jeweils ab null. Für Sprachen, die weit vom Deutschen entfernt sind (Arabisch, Japanisch, Chinesisch), brauchst du deutlich mehr.</p>

<h2>Welches Niveau brauchst du wofür?</h2>
<ul>
<li><b>Reisen:</b> Mit A2 macht Urlaub deutlich mehr Spaß.</li>
<li><b>Einbürgerung in Deutschland:</b> B1 Deutsch.</li>
<li><b>Bürojob:</b> meistens B2, bei kundennahen Stellen C1.</li>
<li><b>Studium:</b> meistens B2–C1, für ein Studium auf Deutsch etwa DSH-2 oder TestDaF 4 (ungefähr C1).</li>
</ul>

<h2>Das Plateau bei B1</h2>
<p>Viele bleiben zwischen B1 und B2 stecken: Man „kommt durch“, also fehlt der Druck. Der Weg hinaus führt über genaue Grammatik (Konjunktiv, Konnektoren, Nuancen) und viel echten Input. Deshalb gehen die GrammarBay-Kurse bis C1 und C2.</p>`,
    links: ['english/index', 'spanish/index', 'french/index', 'italian/index'],
    faq: [
      ['Was bedeutet B1?', 'B1 ist die Mittelstufe: Du kommst im Alltag zurecht, kannst über Erfahrungen und Pläne sprechen und einfach deine Meinung sagen.'],
      ['Ist B2 fließend?', 'B2 heißt „selbstständige Sprachverwendung“: Du sprichst flüssig über viele Themen, machst aber noch Fehler und verpasst Feinheiten.'],
      ['Welches Niveau steht im Lebenslauf bei Schulenglisch?', 'Nach dem Abitur liegt Englisch oft bei B2, nach der mittleren Reife eher bei B1 – ehrlich einschätzen lohnt sich.'],
    ],
  },
  {
    locale: 'de', slug: 'vokabeln-lernen', group: 'how-to-remember-vocabulary',
    topic: 'Lerntipps',
    title: 'Vokabeln lernen, die hängen bleiben: Spaced Repetition und 7 Methoden',
    description: 'Warum du neue Wörter vergisst, wie verteilte Wiederholung gegen die Vergessenskurve hilft und 7 Methoden, mit denen Vokabeln wirklich im Kopf bleiben.',
    intro: 'Du lernst 20 neue Wörter, und nach drei Tagen sind 15 weg. Das ist kein Talentproblem – so funktioniert das Gedächtnis. Die Gedächtnisforschung zeigt aber genau, wie man es besser macht.',
    body: `
<h2>Die Vergessenskurve</h2>
<p>Hermann Ebbinghaus hat schon in den 1880er-Jahren gemessen, wie schnell wir vergessen: Ohne Wiederholung ist ein großer Teil neuer Inhalte nach ein, zwei Tagen weg. Jedes erfolgreiche Erinnern macht die Spur aber stabiler als vorher.</p>

<h2>Verteilte Wiederholung (Spaced Repetition)</h2>
<p>Wiederhole jedes Wort <b>kurz bevor du es vergessen würdest</b>: nach einem Tag, nach drei Tagen, nach einer Woche, nach einem Monat. Leichte Wörter kommen selten, schwierige oft. Apps berechnen diese Abstände automatisch.</p>

<h2>7 Methoden, die funktionieren</h2>
<ol>
<li><b>Abrufen statt nochmal lesen.</b> Deck die Übersetzung ab und hol das Wort selbst aus dem Gedächtnis.</li>
<li><b>Wörter im Satz lernen.</b> <i>I'm looking forward to it</i> bleibt besser hängen als <i>to look forward</i>.</li>
<li><b>Nomen mit Artikel lernen:</b> <i>el problema, la mano, le livre</i>.</li>
<li><b>Laut aussprechen.</b> Sprechen und Hören sind ein zweiter Gedächtnisweg.</li>
<li><b>Eselsbrücken für Problemwörter.</b> Spanisch <i>embarazada</i> heißt schwanger – nicht „peinlich“. Gerade weil es peinlich wäre, merkt man es sich.</li>
<li><b>Häufige Wörter zuerst.</b> Die 1000 häufigsten Wörter decken einen großen Teil aller Alltagstexte ab.</li>
<li><b>Schlafen.</b> Im Schlaf wird Gelerntes gefestigt – eine kurze Wiederholung am Abend hilft.</li>
</ol>

<h2>Wie viele Wörter pro Tag?</h2>
<p>Für die meisten sind <b>10–15 neue Wörter am Tag</b> mit konsequenter Wiederholung gut machbar. Das sind über 3500 Wörter im Jahr – genug für B2.</p>
<p>In der GrammarBay-App kommt jedes Wort in einem Satz und einer Lektion vor. Die tägliche Wiederholung holt automatisch zurück, was du gerade zu vergessen drohst.</p>`,
    links: ['english/words-first-words', 'spanish/words-first-words', 'french/words-first-words', 'italian/words-first-words'],
    faq: [
      ['Was ist Spaced Repetition?', 'Eine Lernmethode, bei der Inhalte in wachsenden Abständen wiederholt werden – kurz bevor man sie vergessen würde. So wandern sie ins Langzeitgedächtnis.'],
      ['Wie viele Vokabeln sollte ich am Tag lernen?', 'Etwa 10 bis 15 neue Wörter mit regelmäßiger Wiederholung sind für die meisten gut durchzuhalten.'],
    ],
  },
  {
    locale: 'de', slug: 'present-perfect-oder-simple-past', group: 'present-perfect-vs-simple-past', lang: 'english',
    topic: 'Englische Grammatik',
    title: 'Present Perfect oder Simple Past? Der Unterschied für Deutschsprachige',
    description: '„I have seen him yesterday“ ist falsch – aber warum? Die Regel, Signalwörter und der typische Fehler von Deutschsprachigen, einfach erklärt.',
    intro: 'Kaum ein Fehler verrät Deutschsprachige im Englischen so schnell wie „I have seen him yesterday“. Der Grund: Im Deutschen erzählen wir mit dem Perfekt – im Englischen ist das Present Perfect aber eine ganz andere Zeitform.',
    body: `
<h2>Die Grundregel</h2>
<ul>
<li><b>Simple Past</b> – abgeschlossene Handlung in einer <b>abgeschlossenen Zeit</b>: <i>I <b>saw</b> him yesterday.</i></li>
<li><b>Present Perfect</b> – Vergangenes mit <b>Bezug zur Gegenwart</b>, ohne abgeschlossenen Zeitpunkt: <i>I <b>have seen</b> this film.</i> (Ich kenne ihn jetzt.)</li>
</ul>
<div class="card tip"><span class="ico">💡</span><p>Faustregel: <b>Wenn du sagst, wann es passiert ist, nimm das Simple Past.</b></p></div>

<h2>Signalwörter</h2>
<table><thead><tr><th>Simple Past</th><th>Present Perfect</th></tr></thead><tbody>
<tr><td>yesterday, last week, in 2019</td><td>ever, never, already, yet, just</td></tr>
<tr><td>… ago, when I was a child</td><td>so far, recently, since, for (bis jetzt)</td></tr>
</tbody></table>

<h2>Die Falle „seit“</h2>
<p>Deutsch: <i>Ich wohne <b>seit</b> zehn Jahren hier</i> (Präsens). Englisch: <i>I <b>have lived</b> here <b>for</b> ten years</i> – nicht <span class="bad">I live here since ten years</span>. Merke: <b>for</b> + Zeitraum, <b>since</b> + Zeitpunkt (<i>since 2015</i>).</p>

<h2>Drei typische Verwendungen des Present Perfect</h2>
<ol>
<li><b>Lebenserfahrung:</b> <i>Have you ever been to Japan?</i></li>
<li><b>Ergebnis jetzt:</b> <i>I've lost my keys.</i> (Ich komme nicht rein.)</li>
<li><b>Dauert noch an:</b> <i>We've known each other since school.</i></li>
</ol>

<h2>Britisch und amerikanisch</h2>
<p>Im amerikanischen Englisch hört man oft <i>Did you eat yet?</i>, im britischen eher <i>Have you eaten yet?</i> Beides ist in seiner Variante korrekt.</p>`,
    links: ['english/present-perfect-or-simple-past', 'english/present-perfect', 'english/simple-past', 'english/for-since-and-ago', 'english/present-perfect-continuous'],
    faq: [
      ['Kann man „yesterday“ mit dem Present Perfect verwenden?', 'Nein. Mit abgeschlossenen Zeitangaben wie yesterday oder last year steht im Englischen das Simple Past.'],
      ['Wie sagt man „seit“ auf Englisch?', 'for + Zeitraum (for ten years), since + Zeitpunkt (since 2015) – meist mit dem Present Perfect.'],
    ],
  },
  {
    locale: 'de', slug: 'ser-oder-estar', group: 'ser-vs-estar', lang: 'spanish',
    topic: 'Spanische Grammatik',
    title: 'Ser oder estar? Der Unterschied endlich verständlich erklärt',
    description: 'Beide heißen „sein“. Wann du ser und wann estar brauchst – mit Merkhilfe, Ausnahmen und Adjektiven, die ihre Bedeutung ändern.',
    intro: 'Spanisch hat zwei Verben für „sein“. Die Schulregel „ser ist dauerhaft, estar vorübergehend“ hilft am Anfang, bricht aber schnell (estar muerto?). Hier ist eine bessere Denkweise.',
    body: `
<h2>Die bessere Regel: Was etwas ist – wie und wo es ist</h2>
<ul>
<li><b>Ser</b> sagt, <b>was</b> etwas ist: Identität, Herkunft, Beruf, Eigenschaften, Uhrzeit, Material.</li>
<li><b>Estar</b> sagt, <b>wie</b> und <b>wo</b> etwas ist: Zustand, Ort, Ergebnis einer Veränderung.</li>
</ul>

<h2>Beispiele</h2>
<table><thead><tr><th>ser</th><th>estar</th></tr></thead><tbody>
<tr><td>Soy alemán. (Herkunft)</td><td>Estoy en Madrid. (Ort)</td></tr>
<tr><td>Es médica. (Beruf)</td><td>Está cansada. (Zustand)</td></tr>
<tr><td>Son las tres. (Uhrzeit)</td><td>Estamos comiendo. (gerade jetzt)</td></tr>
<tr><td>La mesa es de madera. (Material)</td><td>La sopa está fría. (Zustand)</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">⚠️</span><p>Ausnahme: <b>Veranstaltungen</b> stehen mit <b>ser</b> – <i>La fiesta <b>es</b> en mi casa.</i></p></div>

<h2>Adjektive, die ihre Bedeutung ändern</h2>
<table><thead><tr><th>Adjektiv</th><th>mit ser</th><th>mit estar</th></tr></thead><tbody>
<tr><td>listo</td><td>klug</td><td>fertig, bereit</td></tr>
<tr><td>aburrido</td><td>langweilig</td><td>gelangweilt</td></tr>
<tr><td>malo</td><td>schlecht</td><td>krank</td></tr>
<tr><td>rico</td><td>reich</td><td>lecker</td></tr>
</tbody></table>

<h2>Hay oder está?</h2>
<p>Dass es etwas gibt: <b>hay</b> (<i>Hay un banco cerca</i>). Wo ein bekanntes Ding ist: <b>está</b> (<i>El banco está cerca</i>).</p>`,
    links: ['spanish/ser-or-estar', 'spanish/ser-and-estar-changes-in-meaning', 'spanish/hay-or-esta', 'spanish/estar-gerundio'],
    faq: [
      ['Heißt es „es muerto“ oder „está muerto“?', 'Está muerto – der Tod gilt als Ergebnis einer Veränderung. Deshalb versagt die Regel „dauerhaft vs. vorübergehend“ hier.'],
      ['Welches Verb nimmt man für den Ort einer Party?', 'ser: „La fiesta es en mi casa.“ Bei Personen und Dingen dagegen estar.'],
    ],
  },
  {
    locale: 'de', slug: 'welche-sprache-lernen', group: 'easiest-languages-for-english-speakers',
    topic: 'Sprache wählen',
    title: 'Welche Sprache lernen? Die leichtesten Sprachen für Deutschsprachige',
    description: 'Niederländisch, Englisch, Schwedisch oder Spanisch? Welche Sprachen für Deutschsprachige am schnellsten gehen, welche am meisten bringen und wie du dich entscheidest.',
    intro: 'Wie schwer eine Sprache ist, hängt von deiner Muttersprache ab. Für Deutschsprachige sind manche Sprachen fast ein Geschenk – andere ein Marathon. Hier ein ehrlicher Überblick.',
    body: `
<h2>Am schnellsten: die germanischen Verwandten</h2>
<ul>
<li><b>Niederländisch:</b> Viele Wörter und sogar der Satzbau (Verb am Ende im Nebensatz) sind fast deutsch. Lesen kannst du nach wenigen Wochen erstaunlich viel.</li>
<li><b>Schwedisch, Norwegisch, Dänisch:</b> Einfache Verbformen (kein Personalendung-Chaos), viele verwandte Wörter. Dänisch ist wegen der Aussprache am schwersten.</li>
<li><b>Englisch:</b> Die meisten können es schon – der Sprung von B1 auf C1 lohnt sich beruflich enorm.</li>
</ul>

<h2>Gut machbar: die romanischen Sprachen</h2>
<p><b>Spanisch, Italienisch, Portugiesisch und Französisch</b> haben viele Fremdwörter, die du aus dem Deutschen kennst (<i>información, possibile</i>). Spanisch und Italienisch werden fast so ausgesprochen, wie man sie schreibt. Französisch braucht mehr Zeit für die Aussprache und die Rechtschreibung.</p>

<h2>Mehr Aufwand: Russisch, Polnisch und Co.</h2>
<p>Russisch hat sechs Fälle und ein neues Alphabet – das Kyrillische lernst du aber in ein, zwei Wochen. Wer die deutschen Fälle kennt, hat beim Prinzip sogar einen Vorteil.</p>

<h2>Der Marathon: Arabisch, Chinesisch, Japanisch, Koreanisch</h2>
<p>Neue Schrift, kaum gemeinsame Wörter, andere Grammatik. Machbar – aber rechne mit mehreren Jahren bis zu einem guten Niveau.</p>

<h2>So entscheidest du dich</h2>
<ol>
<li><b>Wofür brauchst du sie?</b> Job, Partner, Familie, Auswanderung, Reisen.</li>
<li><b>Wo hörst du sie?</b> Eine Sprache, die du im Alltag hörst, lernst du viel schneller.</li>
<li><b>Macht sie dir Freude?</b> Motivation schlägt Schwierigkeit. Eine „schwere“ Sprache, die du liebst, schlägt eine „leichte“, die dir egal ist.</li>
</ol>
<p>In GrammarBay gibt es vollständige Kurse für Englisch, Spanisch, Französisch, Italienisch, Russisch, Zürichdeutsch und viele mehr – mit Erklärungen auf Deutsch.</p>`,
    links: ['dutch/index', 'swedish/index', 'english/index', 'spanish/index', 'italian/index', 'russian/index'],
    faq: [
      ['Welche Sprache ist für Deutsche am leichtesten?', 'Niederländisch – Wortschatz und Satzbau sind dem Deutschen sehr nah. Danach folgen die skandinavischen Sprachen.'],
      ['Ist Spanisch leicht für Deutsche?', 'Ja, vergleichsweise: Die Aussprache ist regelmäßig und viele Wörter sind bekannt. Schwieriger sind die vielen Verbformen und der Subjuntivo.'],
    ],
  },
];
