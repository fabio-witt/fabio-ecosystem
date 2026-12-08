/** Deutsche Artikel zur deutschen Grammatik (/articles/de/**), siehe build-articles.cjs. group = Slug der englischen Fassung. */
module.exports = [
  {
    locale: 'de', slug: 'verben-mit-dativ', group: 'german-dative-verbs', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Verben mit Dativ: die Liste, die du wirklich brauchst',
    description: 'helfen, danken, gefallen, gehören … Die wichtigsten Verben mit Dativ, Verben mit Dativ und Akkusativ und die Regel für die Wortstellung.',
    intro: 'Die meisten deutschen Verben verlangen den Akkusativ: Ich sehe den Mann. Eine kleine Gruppe verlangt den Dativ – und genau diese Verben gehören zu den häufigsten der Sprache. Wer die rund dreißig wichtigsten kennt, vermeidet die meisten Dativ-Fehler.',
    body: `
<h2>Die wichtigsten Verben mit Dativ</h2>
<table><thead><tr><th>Verb</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>helfen</td><td>Ich helfe <b>dir</b>.</td></tr>
<tr><td>danken</td><td>Wir danken <b>Ihnen</b>.</td></tr>
<tr><td>gefallen</td><td>Das Kleid gefällt <b>mir</b>.</td></tr>
<tr><td>gehören</td><td>Das Auto gehört <b>meinem Vater</b>.</td></tr>
<tr><td>antworten</td><td>Sie antwortet <b>dem Lehrer</b>.</td></tr>
<tr><td>glauben</td><td>Ich glaube <b>dir</b>.</td></tr>
<tr><td>folgen</td><td>Folgen Sie <b>mir</b>!</td></tr>
<tr><td>gratulieren</td><td>Ich gratuliere <b>dir</b>!</td></tr>
<tr><td>schmecken</td><td>Schmeckt <b>dir</b> die Suppe?</td></tr>
<tr><td>passen</td><td>Die Hose passt <b>mir</b> nicht.</td></tr>
<tr><td>fehlen</td><td>Du fehlst <b>mir</b>.</td></tr>
<tr><td>vertrauen</td><td>Ich vertraue <b>ihr</b>.</td></tr>
<tr><td>zuhören</td><td>Hör <b>mir</b> zu!</td></tr>
<tr><td>wehtun</td><td>Der Kopf tut <b>mir</b> weh.</td></tr>
<tr><td>leidtun</td><td>Es tut <b>mir</b> leid.</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>Bei <i>gefallen, schmecken, fehlen, wehtun</i> steht die Person, die etwas empfindet, im Dativ – die Sache ist das Subjekt: <i>Das Kleid gefällt mir.</i></p></div>

<h2>Verben mit Dativ und Akkusativ</h2>
<p>Verben des Gebens und Mitteilens haben zwei Objekte: die <b>Person</b> (Dativ, wem?) und die <b>Sache</b> (Akkusativ, was?). Typisch: <i>geben, schenken, zeigen, schicken, bringen, erklären, empfehlen, leihen, erzählen, kaufen</i>.</p>
<div class="card"><p>Ich schenke <b>meiner Mutter</b> (Dat) <b>einen Schal</b> (Akk).<br>Kannst du <b>mir</b> (Dat) <b>das Problem</b> (Akk) erklären?</p></div>

<h2>Wortstellung: Nomen oder Pronomen</h2>
<ul>
<li>Zwei Nomen: <b>Dativ vor Akkusativ</b> – Ich gebe dem Kind den Ball.</li>
<li>Ein Pronomen: <b>Pronomen zuerst</b> – Ich gebe ihn dem Kind. / Ich gebe ihm den Ball.</li>
<li>Zwei Pronomen: <b>Akkusativ vor Dativ</b> – Ich gebe ihn ihm.</li>
</ul>

<h2>Typische Fehler</h2>
<ul>
<li><b>fragen</b> und <b>anrufen</b> verlangen den Akkusativ: <i>Ich frage dich. Ich rufe dich an.</i> Viele Lernende, besonders mit Russisch als Muttersprache, sagen hier „dir“.</li>
<li>Dativ Plural: das Nomen bekommt <b>-n</b>: <i>Ich helfe den Kinder<b>n</b>.</i></li>
<li>Umgangssprachlich hört man manchmal „Ich rufe dir an“ – in der Standardsprache ist das falsch.</li>
</ul>

<h2>Üben, bis es automatisch geht</h2>
<p>Die Liste zu kennen ist der erste Schritt, <i>mir</i> oder <i>mich</i> ohne Nachdenken zu wählen der zweite. Probiere den kostenlosen <a href="/practice/akkusativ-dativ-trainer">Akkusativ-Dativ-Trainer</a> und mach danach im Deutschkurs der App weiter.</p>`,
    links: ['german/dative-case', 'german/pronouns-mich-and-mir', 'german/dative-prepositions', 'german/accusative-den'],
    faq: [
      ['Welche Verben stehen mit Dativ?', 'Die häufigsten sind helfen, danken, gefallen, gehören, antworten, glauben, folgen, gratulieren, schmecken, passen, fehlen, vertrauen, zuhören, wehtun und leidtun.'],
      ['Steht „fragen“ mit Dativ?', 'Nein, fragen verlangt den Akkusativ: Ich frage dich. Ebenso anrufen: Ich rufe dich an.'],
      ['Was steht zuerst: Dativ oder Akkusativ?', 'Bei zwei Nomen der Dativ. Ist der Akkusativ ein Pronomen, steht er vorne: Ich gebe es dem Kind.'],
    ],
  },
  {
    locale: 'de', slug: 'relativsaetze', group: 'german-relative-clauses', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Relativsätze im Deutschen: der, die, das, dessen, denen',
    description: 'So funktionieren Relativsätze: Tabelle der Relativpronomen, Verb am Ende, Präpositionen und wann man „was“ und „wo“ verwendet.',
    intro: 'Ein Relativsatz beschreibt ein Nomen genauer: der Mann, der dort steht. Das Relativpronomen sieht fast aus wie der bestimmte Artikel – nur fünf Formen weichen ab. Die zwei wichtigen Regeln: Das Genus kommt vom Nomen, der Kasus vom Relativsatz.',
    body: `
<h2>Die Relativpronomen</h2>
<table><thead><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr></thead><tbody>
<tr><td>Nominativ</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Akkusativ</td><td>den</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dativ</td><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr>
<tr><td>Genitiv</td><td><b>dessen</b></td><td><b>deren</b></td><td><b>dessen</b></td><td><b>deren</b></td></tr>
</tbody></table>

<h2>Genus vom Nomen, Kasus vom Satz</h2>
<div class="card"><p>Der Mann, <b>der</b> dort steht, ist mein Chef. <small>(er steht → Nominativ)</small><br>
Der Mann, <b>den</b> du siehst, ist mein Chef. <small>(du siehst ihn → Akkusativ)</small><br>
Der Mann, <b>dem</b> ich helfe, ist mein Chef. <small>(ich helfe ihm → Dativ)</small><br>
Der Mann, <b>dessen</b> Auto dort steht, ist mein Chef. <small>(sein Auto → Genitiv)</small></p></div>
<p>Der Trick: Bilde den Relativsatz als eigenen Satz mit Pronomen. <i>Ich helfe <b>ihm</b></i> → Dativ → <i>dem</i>.</p>

<h2>Verb am Ende, Komma davor</h2>
<p>Der Relativsatz ist ein Nebensatz: Das konjugierte Verb steht am Ende, Kommas trennen ihn ab. <i>Das ist das Buch, das ich gestern gekauft <b>habe</b>.</i></p>

<h2>Präpositionen stehen vorne</h2>
<div class="card"><p>Die Stadt, <b>in der</b> ich wohne …<br>Die Kollegin, <b>mit der</b> ich arbeite …</p></div>

<h2>„was“ und „wo“</h2>
<ul>
<li><b>was</b> nach <i>alles, nichts, etwas, vieles, das</i> und nach Superlativen: <i>Das ist alles, was ich weiß. Das Beste, was du tun kannst …</i></li>
<li><b>was</b> bezieht sich auch auf einen ganzen Satz: <i>Er kam zu spät, was mich ärgerte.</i></li>
<li><b>wo</b> bei Orten, vor allem mündlich: <i>die Stadt, wo ich wohne</i>.</li>
</ul>

<h2>Typische Fehler</h2>
<ul>
<li>Genus nach Bedeutung statt nach Nomen: <i>das Mädchen, <b>das</b></i> (nicht „die“).</li>
<li><i>denen</i> vergessen: <i>die Leute, <b>denen</b> ich helfe</i>.</li>
<li>Verb an zweiter Stelle: ✗ <i>der Mann, der steht dort</i>.</li>
</ul>`,
    links: ['german/relative-clauses', 'german/weil-verb-to-the-end', 'german/the-genitive-des-and-der', 'german/dative-case'],
    faq: [
      ['Wie wähle ich das richtige Relativpronomen?', 'Genus und Numerus kommen vom Bezugswort, der Kasus von der Rolle des Pronomens im Relativsatz.'],
      ['Wann heißt es „denen“?', 'Im Dativ Plural: die Kinder, denen ich helfe.'],
      ['Wann verwendet man „was“ als Relativpronomen?', 'Nach alles, nichts, etwas, vieles, das, nach Superlativen und wenn sich der Relativsatz auf einen ganzen Satz bezieht.'],
    ],
  },
  {
    locale: 'de', slug: 'passiv', group: 'german-passive-voice', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Passiv im Deutschen: alle Zeitformen, Zustandspassiv, Alternativen',
    description: 'Vorgangspassiv mit werden in allen Zeiten, „worden“ statt „geworden“, von oder durch, Passiv mit Modalverben und Zustandspassiv mit sein.',
    intro: 'Das Passiv bildet man mit werden und dem Partizip II: Das Haus wird gebaut. Man verwendet es, wenn die Handlung wichtiger ist als die Person, die sie ausführt – in Nachrichten, Anleitungen, Behördentexten und in der Wissenschaft.',
    body: `
<h2>werden + Partizip II in allen Zeitformen</h2>
<table><thead><tr><th>Zeitform</th><th>Passiv</th></tr></thead><tbody>
<tr><td>Präsens</td><td>Das Haus <b>wird gebaut</b>.</td></tr>
<tr><td>Präteritum</td><td>Das Haus <b>wurde gebaut</b>.</td></tr>
<tr><td>Perfekt</td><td>Das Haus <b>ist gebaut worden</b>.</td></tr>
<tr><td>Plusquamperfekt</td><td>Das Haus <b>war gebaut worden</b>.</td></tr>
<tr><td>Futur</td><td>Das Haus <b>wird gebaut werden</b>.</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>Im Perfekt Passiv heißt es <b>worden</b>, nicht „geworden“ – und das Hilfsverb ist immer <b>sein</b>.</p></div>

<h2>von oder durch?</h2>
<p><b>von + Dativ</b> für die handelnde Person oder Ursache: <i>Das Buch wurde <b>von einer Schweizerin</b> geschrieben.</i> <b>durch + Akkusativ</b> für Mittel oder Vorgang: <i>Die Stadt wurde <b>durch ein Erdbeben</b> zerstört.</i> Meist lässt man den Handelnden ganz weg.</p>

<h2>Passiv mit Modalverben</h2>
<p>Modalverb + Partizip II + <b>werden</b>: <i>Das Formular <b>muss</b> bis Freitag <b>ausgefüllt werden</b>.</i> Präteritum: <i>Das Auto <b>konnte</b> nicht <b>repariert werden</b>.</i></p>

<h2>Vorgang oder Zustand?</h2>
<div class="card"><p><b>Die Tür wird geschlossen.</b> – Jemand schließt sie gerade (Vorgangspassiv).<br><b>Die Tür ist geschlossen.</b> – Sie ist zu (Zustandspassiv).</p></div>

<h2>Passiv ohne Subjekt</h2>
<p>Auch Verben ohne Akkusativobjekt bilden ein Passiv: <i>Hier <b>wird</b> nicht <b>geraucht</b>. Am Samstag <b>wird gefeiert</b>.</i></p>

<h2>Alternativen zum Passiv</h2>
<ul>
<li><b>man</b>: <i>Man baut hier ein Haus.</i></li>
<li><b>sich lassen</b>: <i>Das Problem <b>lässt sich</b> lösen.</i></li>
<li><b>-bar</b>: <i>Das Problem ist lös<b>bar</b>.</i></li>
<li><b>sein + zu + Infinitiv</b>: <i>Der Antrag <b>ist</b> bis Montag <b>abzugeben</b>.</i></li>
</ul>`,
    links: ['german/the-passive', 'german/passive-with-modal-verbs', 'german/alternatives-to-the-passive', 'german/perfekt-with-sein'],
    faq: [
      ['Wie bildet man das Passiv?', 'Mit einer Form von werden und dem Partizip II am Satzende: Der Brief wird geschrieben.'],
      ['Heißt es „worden“ oder „geworden“?', 'Im Passiv „worden“: Der Brief ist geschrieben worden. „geworden“ nur, wenn werden „sich verändern“ bedeutet: Er ist Arzt geworden.'],
      ['Was ist der Unterschied zwischen Vorgangs- und Zustandspassiv?', 'Das Vorgangspassiv (wird geschlossen) beschreibt die Handlung, das Zustandspassiv (ist geschlossen) das Ergebnis.'],
    ],
  },
  {
    locale: 'de', slug: 'praeteritum-oder-perfekt', group: 'praeteritum-or-perfekt', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Präteritum oder Perfekt? Welche Vergangenheit wann',
    description: 'Wann man Perfekt und wann Präteritum verwendet – mündlich und schriftlich –, welche Verben fast immer im Präteritum stehen und regionale Unterschiede.',
    intro: 'Das Deutsche hat zwei Vergangenheitsformen, die sich in der Bedeutung kaum unterscheiden. Der Unterschied liegt im Stil: Perfekt beim Sprechen, Präteritum beim Schreiben – und ein paar Verben stehen fast überall im Präteritum.',
    body: `
<h2>Die kurze Antwort</h2>
<table><thead><tr><th></th><th>Gespräch, Nachrichten</th><th>Geschriebener Text (Erzählung, Bericht)</th></tr></thead><tbody>
<tr><td>Die meisten Verben</td><td><b>Perfekt</b>: Ich habe gegessen.</td><td><b>Präteritum</b>: Ich aß.</td></tr>
<tr><td>sein, haben</td><td><b>Präteritum</b>: Ich war müde.</td><td>Präteritum</td></tr>
<tr><td>Modalverben</td><td><b>Präteritum</b>: Ich musste arbeiten.</td><td>Präteritum</td></tr>
</tbody></table>

<h2>Verben, die auch mündlich im Präteritum stehen</h2>
<p><i>war, hatte, konnte, musste, wollte, durfte, sollte, mochte</i>, dazu <i>es gab</i> und <i>wusste</i>. „Ich bin müde gewesen“ ist korrekt, klingt aber schwerfällig – gesagt wird „Ich war müde“.</p>

<h2>So bildet man das Perfekt</h2>
<p><b>haben/sein + Partizip II am Ende</b>. Die meisten Verben nehmen <i>haben</i>, Verben der Bewegung und Zustandsveränderung <i>sein</i>: <i>Ich <b>bin</b> nach Zürich gefahren. Er <b>ist</b> eingeschlafen.</i></p>

<h2>So bildet man das Präteritum</h2>
<ul>
<li>Regelmäßige Verben: <b>-te</b> – <i>machen → machte, wohnen → wohnte</i></li>
<li>Starke Verben: Vokalwechsel, in der 1. und 3. Person ohne Endung – <i>gehen → ging, kommen → kam, sehen → sah</i></li>
<li>Gemischte Verben: beides – <i>denken → dachte, bringen → brachte, wissen → wusste</i></li>
</ul>

<h2>Regionale Unterschiede</h2>
<p>Im Norden hört man das Präteritum auch mündlich häufiger als im Süden. In Süddeutschland, Österreich und der Schweiz spricht man fast nur im Perfekt – das Schweizerdeutsche kennt gar kein Präteritum (<i>ich bi gsii</i> = ich bin gewesen).</p>

<h2>Und das Plusquamperfekt?</h2>
<p>Für etwas, das vor einem anderen vergangenen Ereignis passiert ist: <i>Als ich ankam, <b>war</b> der Zug schon <b>abgefahren</b>.</i></p>`,
    links: ['german/war-and-hatte', 'german/perfekt-with-haben', 'german/perfekt-with-sein', 'german/plusquamperfekt', 'german/modal-verbs-in-the-past'],
    faq: [
      ['Gibt es einen Bedeutungsunterschied zwischen Perfekt und Präteritum?', 'Kaum. Der Unterschied ist vor allem stilistisch: Perfekt im Gespräch, Präteritum in geschriebenen Erzählungen und Berichten.'],
      ['Welche Verben verwendet man mündlich im Präteritum?', 'Vor allem sein (war), haben (hatte) und die Modalverben, dazu es gab und wusste.'],
      ['Was sollten Anfänger zuerst lernen?', 'Das Perfekt und dazu war und hatte. Damit kann man fast alles über die Vergangenheit erzählen.'],
    ],
  },
  {
    locale: 'de', slug: 'reflexive-verben', group: 'german-reflexive-verbs', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Reflexive Verben: sich freuen, sich waschen – mir oder mich?',
    description: 'Reflexivpronomen im Akkusativ und Dativ, die wichtigsten reflexiven Verben, sich freuen auf oder über und die Stellung von „sich“ im Satz.',
    intro: 'Bei reflexiven Verben bezieht sich das Objekt auf das Subjekt zurück: Ich wasche mich. Viele Verben sind im Deutschen reflexiv, in anderen Sprachen aber nicht – sich beeilen, sich erinnern, sich freuen. Schwierig ist eigentlich nur die Wahl zwischen mich und mir.',
    body: `
<h2>Die Reflexivpronomen</h2>
<table><thead><tr><th></th><th>Akkusativ</th><th>Dativ</th></tr></thead><tbody>
<tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr>
<tr><td>er / sie / es</td><td>sich</td><td>sich</td></tr><tr><td>wir</td><td>uns</td><td>uns</td></tr>
<tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie / Sie</td><td>sich</td><td>sich</td></tr>
</tbody></table>
<p>Nur bei <i>ich</i> und <i>du</i> unterscheiden sich Akkusativ und Dativ.</p>

<h2>mich oder mir?</h2>
<div class="card"><p>Ich wasche <b>mich</b>. <small>(kein weiteres Objekt → Akkusativ)</small><br>Ich wasche <b>mir</b> die Hände. <small>(„die Hände“ ist das Akkusativobjekt → Reflexivpronomen im Dativ)</small><br>Ich ziehe <b>mich</b> an. / Ich ziehe <b>mir</b> die Jacke an.</p></div>

<h2>Häufige reflexive Verben</h2>
<ul>
<li><b>Immer reflexiv</b>: sich beeilen, sich erholen, sich erkälten, sich verlieben, sich bedanken, sich verabschieden</li>
<li><b>Mit Präposition</b>: sich freuen auf/über, sich interessieren für, sich erinnern an, sich ärgern über, sich kümmern um, sich gewöhnen an</li>
<li><b>Reflexiv oder nicht</b>: waschen, anziehen, setzen, treffen – <i>Ich treffe dich. / Wir treffen uns.</i></li>
<li><b>Mit Dativ</b>: sich etwas vorstellen, sich etwas merken, sich etwas wünschen – <i>Ich wünsche <b>mir</b> ein Fahrrad.</i></li>
</ul>

<h2>sich freuen auf oder über?</h2>
<p><b>auf</b> = Vorfreude auf etwas Zukünftiges: <i>Ich freue mich auf den Urlaub.</i> <b>über</b> = Freude über etwas, das gerade ist oder war: <i>Ich freue mich über dein Geschenk.</i></p>

<h2>Wo steht „sich“?</h2>
<p>Direkt nach dem konjugierten Verb: <i>Ich freue <b>mich</b>.</i> Bei Umstellung nach dem Subjektpronomen: <i>Freust du <b>dich</b>? Morgen treffen wir <b>uns</b>.</i> Im Nebensatz: <i>…, weil ich <b>mich</b> erkältet habe.</i> Das Perfekt bildet man mit <b>haben</b>.</p>`,
    links: ['german/reflexive-verbs', 'german/pronouns-mich-and-mir', 'german/verbs-with-prepositions', 'german/dative-case'],
    faq: [
      ['Wann „mich“ und wann „mir“?', '„mich“, wenn es kein weiteres Objekt gibt (Ich wasche mich), „mir“, wenn ein Akkusativobjekt folgt (Ich wasche mir die Hände).'],
      ['Haben oder sein im Perfekt?', 'Reflexive Verben bilden das Perfekt mit haben: Ich habe mich gefreut.'],
      ['Was ist der Unterschied zwischen sich freuen auf und über?', 'auf für etwas in der Zukunft, über für etwas, das gerade passiert oder schon passiert ist.'],
    ],
  },
  {
    locale: 'de', slug: 'nicht-oder-kein', group: 'nicht-or-kein', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'nicht oder kein? So funktioniert die Verneinung',
    description: 'Wann man „kein“ und wann „nicht“ verwendet, wo „nicht“ im Satz steht, „doch“ als Antwort auf verneinte Fragen und „sondern“ nach einer Verneinung.',
    intro: 'Im Deutschen gibt es zwei Wörter für die Verneinung: „kein“ verneint Nomen, „nicht“ alles andere. Ein einfacher Test entscheidet fast jeden Satz – und ein paar Regeln zeigen, wo „nicht“ steht.',
    body: `
<h2>Der Test</h2>
<p>Steht im bejahten Satz <b>ein</b> oder <b>kein Artikel</b> vor dem Nomen? Dann <b>kein</b>. In allen anderen Fällen <b>nicht</b>.</p>
<div class="card"><p>Ich habe <b>ein</b> Auto. → Ich habe <b>kein</b> Auto.<br>Ich habe Zeit. → Ich habe <b>keine</b> Zeit.<br>Ich habe <b>das</b> Auto. → Ich habe das Auto <b>nicht</b>.<br>Ich arbeite. → Ich arbeite <b>nicht</b>.</p></div>
<p><i>kein</i> hat dieselben Endungen wie <i>ein</i> und zusätzlich einen Plural: <i>keine Kinder, keinen Hund, keinem Menschen</i>.</p>

<h2>Wo steht „nicht“?</h2>
<ul>
<li>Verneint es den ganzen Satz: am <b>Ende</b> – <i>Ich kenne ihn <b>nicht</b>. Er kommt heute <b>nicht</b>.</i></li>
<li>Aber <b>vor</b>: Adjektiven (<i>nicht müde</i>), Präpositionalgruppen (<i>nicht in Berlin</i>), Verbzusätzen und Infinitiven (<i>Ich komme <b>nicht</b> mit. Ich kann <b>nicht</b> schwimmen.</i>), Partizipien (<i>Ich habe es <b>nicht</b> gesehen.</i>).</li>
<li>Verneint es nur ein Wort: direkt davor, oft mit <b>sondern</b> – <i>Nicht ich, sondern mein Bruder hat angerufen.</i></li>
</ul>

<h2>doch: Ja auf eine verneinte Frage</h2>
<div class="card"><p>Hast du keinen Hunger? – <b>Doch!</b> / <b>Nein.</b><br>Kommst du nicht mit? – <b>Doch</b>, ich komme mit.</p></div>

<h2>Weitere Verneinungswörter</h2>
<p><i>nichts, niemand, nie, nirgends</i>. Anders als im Russischen oder Spanischen gibt es nur <b>eine</b> Verneinung pro Satz: <i>Ich habe <b>nichts</b> gesehen</i> – nicht ✗ „nicht nichts“.</p>

<h2>Typische Fehler von Lernenden</h2>
<ul>
<li>✗ <i>Ich habe nicht Zeit</i> → ✓ <i>Ich habe keine Zeit</i></li>
<li>✗ <i>Ich bin kein müde</i> → ✓ <i>Ich bin nicht müde</i></li>
<li>✗ <i>Ich nicht verstehe</i> → ✓ <i>Ich verstehe nicht</i></li>
</ul>`,
    links: ['german/nicht-or-kein', 'german/yes-no-questions-and-doch', 'german/accusative-den', 'german/verb-in-position-2'],
    faq: [
      ['Wann verwendet man „kein“?', 'Vor Nomen, die im bejahten Satz „ein“ oder keinen Artikel hätten: Ich habe kein Auto, keine Zeit.'],
      ['Wo steht „nicht“ im Satz?', 'Am Ende, wenn es den ganzen Satz verneint – aber vor Adjektiven, Präpositionalgruppen, Infinitiven, Partizipien und Verbzusätzen.'],
      ['Wie antwortet man mit Ja auf eine verneinte Frage?', 'Mit „doch“: Bist du nicht müde? – Doch!'],
    ],
  },
  {
    locale: 'de', slug: 'nebensaetze-weil-dass-wenn', group: 'german-subordinate-clauses', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Nebensätze mit weil, dass, wenn, obwohl: Verb ans Ende',
    description: 'Warum nach weil, dass, wenn und obwohl das Verb am Ende steht, weil oder denn, als oder wenn und was passiert, wenn der Nebensatz vorne steht.',
    intro: 'Im deutschen Nebensatz rückt das konjugierte Verb ganz ans Ende: Ich bleibe zu Hause, weil ich krank bin. Wer diese Regel verinnerlicht hat, baut auch lange Sätze ohne Wortstellungsfehler.',
    body: `
<h2>Die Regel</h2>
<div class="card"><p>Hauptsatz: Ich <b>bin</b> krank.<br>Nebensatz: …, weil ich krank <b>bin</b>.</p></div>
<p>Das Verb ans Ende schicken: <b>weil, dass, wenn, als, ob, obwohl, damit, bevor, nachdem, während, bis, seit</b> und alle Fragewörter in indirekten Fragen (<i>Ich weiß nicht, wo er <b>wohnt</b>.</i>). Ein Komma trennt immer Haupt- und Nebensatz.</p>

<h2>Mit mehreren Verben</h2>
<ul>
<li>Trennbare Verben werden wieder zusammengeschrieben: <i>…, weil ich früh <b>aufstehe</b>.</i></li>
<li>Perfekt: das Hilfsverb steht ganz hinten – <i>…, weil ich lange gearbeitet <b>habe</b>.</i></li>
<li>Modalverb: das Modalverb steht ganz hinten – <i>…, weil ich arbeiten <b>muss</b>.</i></li>
</ul>

<h2>Nebensatz vorne: Verb, Komma, Verb</h2>
<p>Steht der Nebensatz am Anfang, besetzt er Position 1 – der Hauptsatz beginnt mit dem Verb:</p>
<div class="card"><p><b>Wenn es regnet</b>, <b>bleibe</b> ich zu Hause.<br><b>Obwohl er müde war</b>, <b>hat</b> er weitergearbeitet.</p></div>

<h2>weil oder denn?</h2>
<p>Gleiche Bedeutung, andere Wortstellung. Nach <b>weil</b> steht das Verb am Ende, nach <b>denn</b> bleibt die normale Wortstellung: <i>…, <b>denn</b> ich <b>bin</b> krank.</i> Mündlich hört man oft „weil“ mit Verbzweitstellung („weil ich bin krank“) – das ist verbreitet, gilt in Prüfungen aber als Fehler.</p>

<h2>als oder wenn?</h2>
<p><b>als</b> für ein einmaliges Ereignis in der Vergangenheit: <i>Als ich zehn war, …</i> <b>wenn</b> für Gegenwart, Zukunft und wiederholte Ereignisse in der Vergangenheit: <i>Wenn ich Zeit habe, … Immer wenn wir in Zürich waren, …</i></p>

<h2>dass oder ob?</h2>
<p><b>dass</b> für Aussagen (<i>Ich glaube, dass er kommt.</i>), <b>ob</b> für Ja-Nein-Fragen (<i>Ich weiß nicht, ob er kommt.</i>).</p>`,
    links: ['german/weil-verb-to-the-end', 'german/dass-and-ob', 'german/obwohl-and-trotzdem', 'german/als-or-wenn', 'german/verb-in-position-2'],
    faq: [
      ['Warum steht das Verb nach „weil“ am Ende?', '„weil“ leitet einen Nebensatz ein, und im deutschen Nebensatz steht das konjugierte Verb immer am Ende.'],
      ['Was ist der Unterschied zwischen weil und denn?', 'Die Bedeutung ist gleich. Nach weil steht das Verb am Ende, nach denn bleibt die normale Wortstellung.'],
      ['Wann als, wann wenn?', 'als für ein einmaliges Ereignis in der Vergangenheit, wenn für Gegenwart, Zukunft und Wiederholungen.'],
    ],
  },
  {
    locale: 'de', slug: 'verben-mit-praepositionen', group: 'german-verbs-with-prepositions', lang: 'german', topic: 'Deutsche Grammatik',
    title: 'Verben mit Präpositionen: warten auf, denken an & Co. (mit Kasus)',
    description: 'Die wichtigsten Verben mit festen Präpositionen und ihr Kasus, dazu darauf, worauf und wie man nach Personen fragt.',
    intro: 'Viele deutsche Verben haben eine feste Präposition: warten auf, denken an, sich interessieren für. Die Präposition ist oft nicht logisch und bestimmt den Kasus. Am besten lernt man Verb, Präposition und Kasus als ein Paket.',
    body: `
<h2>Die wichtigsten Verben</h2>
<table><thead><tr><th>Verb</th><th>Kasus</th><th>Beispiel</th></tr></thead><tbody>
<tr><td>warten auf</td><td>Akk</td><td>Ich warte auf <b>den</b> Bus.</td></tr>
<tr><td>denken an</td><td>Akk</td><td>Ich denke an <b>dich</b>.</td></tr>
<tr><td>sich erinnern an</td><td>Akk</td><td>Erinnerst du dich an <b>den</b> Urlaub?</td></tr>
<tr><td>sich freuen auf / über</td><td>Akk</td><td>Ich freue mich auf <b>das</b> Wochenende.</td></tr>
<tr><td>sich interessieren für</td><td>Akk</td><td>Sie interessiert sich für <b>Kunst</b>.</td></tr>
<tr><td>sich ärgern über</td><td>Akk</td><td>Er ärgert sich über <b>den</b> Stau.</td></tr>
<tr><td>sprechen über</td><td>Akk</td><td>Wir sprechen über <b>das</b> Projekt.</td></tr>
<tr><td>sich kümmern um</td><td>Akk</td><td>Ich kümmere mich um <b>die</b> Kinder.</td></tr>
<tr><td>bitten um</td><td>Akk</td><td>Er bittet um <b>Hilfe</b>.</td></tr>
<tr><td>Angst haben vor</td><td>Dat</td><td>Sie hat Angst vor <b>dem</b> Hund.</td></tr>
<tr><td>träumen von</td><td>Dat</td><td>Ich träume von <b>einem</b> Haus am See.</td></tr>
<tr><td>teilnehmen an</td><td>Dat</td><td>Ich nehme an <b>dem</b> Kurs teil.</td></tr>
<tr><td>sprechen mit</td><td>Dat</td><td>Ich spreche mit <b>meiner</b> Chefin.</td></tr>
<tr><td>abhängen von</td><td>Dat</td><td>Das hängt von <b>dem</b> Wetter ab.</td></tr>
<tr><td>sich beschäftigen mit</td><td>Dat</td><td>Ich beschäftige mich mit <b>Geschichte</b>.</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>Faustregel: Bei festen Verb-Präposition-Verbindungen stehen <b>auf</b> und <b>über</b> fast immer mit <b>Akkusativ</b>. <i>mit, von, zu, bei, nach, aus</i> sind sowieso Dativ, <i>für, um</i> sowieso Akkusativ.</p></div>

<h2>darauf, daran, damit: für Sachen</h2>
<p>Für Sachen verbindet man <b>da(r)- + Präposition</b>: <i>Wartest du auf den Bus? – Ja, ich warte <b>darauf</b>.</i> Fragen nach Sachen: <b>wo(r)- + Präposition</b>: <i><b>Worauf</b> wartest du?</i> Vor Vokal kommt ein <b>r</b> dazu: dar-an, wor-über.</p>

<h2>Für Personen: Präposition + Pronomen</h2>
<p><i>Ich warte auf <b>ihn</b>. Auf <b>wen</b> wartest du? Mit <b>wem</b> sprichst du?</i> – für Personen nie ✗ „darauf“.</p>

<h2>So lernst du sie</h2>
<p>Lerne jedes Verb in einem eigenen kurzen Satz, in dem der Artikel den Kasus zeigt: <i>Ich warte auf den Bus.</i> Sortiere nach Präposition statt alphabetisch – so findet dein Gedächtnis sie schneller.</p>`,
    links: ['german/verbs-with-prepositions', 'german/two-way-prepositions', 'german/accusative-prepositions', 'german/dative-prepositions'],
    faq: [
      ['Welchen Kasus hat „warten auf“?', 'Den Akkusativ: Ich warte auf den Bus.'],
      ['Wann „darauf“ und wann „auf ihn“?', '„darauf“ für Sachen, „auf ihn“ (Präposition + Pronomen) für Personen.'],
      ['Wie fragt man bei Verben mit Präposition?', 'Bei Sachen mit wo(r)- + Präposition (Worauf wartest du?), bei Personen mit Präposition + wen/wem (Auf wen wartest du?).'],
    ],
  },
];
