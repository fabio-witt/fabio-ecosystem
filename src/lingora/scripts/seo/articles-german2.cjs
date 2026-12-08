/** More English articles about German grammar (/articles/**), see build-articles.cjs. */
module.exports = [
  {
    slug: 'german-dative-verbs', lang: 'german', topic: 'German grammar',
    title: 'German verbs with the dative: the list you actually need',
    description: 'helfen, danken, gefallen, gehören … The German verbs that take the dative, verbs with a dative and an accusative object, and the word order rule for both.',
    intro: 'Most German verbs take an accusative object: Ich sehe den Mann. A small group takes the dative instead – and they are some of the most common verbs in the language. Learn these thirty or so and most dative mistakes disappear.',
    body: `
<h2>The core dative verbs</h2>
<table><thead><tr><th>Verb</th><th>Example</th><th>Meaning</th></tr></thead><tbody>
<tr><td>helfen</td><td>Ich helfe <b>dir</b>.</td><td>I help you.</td></tr>
<tr><td>danken</td><td>Wir danken <b>Ihnen</b>.</td><td>We thank you.</td></tr>
<tr><td>gefallen</td><td>Das Kleid gefällt <b>mir</b>.</td><td>I like the dress.</td></tr>
<tr><td>gehören</td><td>Das Auto gehört <b>meinem Vater</b>.</td><td>The car belongs to my father.</td></tr>
<tr><td>antworten</td><td>Sie antwortet <b>dem Lehrer</b>.</td><td>She answers the teacher.</td></tr>
<tr><td>glauben</td><td>Ich glaube <b>dir</b>.</td><td>I believe you.</td></tr>
<tr><td>folgen</td><td>Folgen Sie <b>mir</b>!</td><td>Follow me!</td></tr>
<tr><td>gratulieren</td><td>Ich gratuliere <b>dir</b>!</td><td>Congratulations!</td></tr>
<tr><td>schmecken</td><td>Schmeckt <b>dir</b> die Suppe?</td><td>Do you like the soup?</td></tr>
<tr><td>passen</td><td>Die Hose passt <b>mir</b> nicht.</td><td>The trousers don't fit me.</td></tr>
<tr><td>fehlen</td><td>Du fehlst <b>mir</b>.</td><td>I miss you.</td></tr>
<tr><td>vertrauen</td><td>Ich vertraue <b>ihr</b>.</td><td>I trust her.</td></tr>
<tr><td>zuhören</td><td>Hör <b>mir</b> zu!</td><td>Listen to me!</td></tr>
<tr><td>wehtun</td><td>Der Kopf tut <b>mir</b> weh.</td><td>My head hurts.</td></tr>
<tr><td>leidtun</td><td>Es tut <b>mir</b> leid.</td><td>I'm sorry.</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>Look at <i>gefallen, schmecken, fehlen, wehtun</i>: the person who feels something is in the dative, and the thing is the subject. <i>Das Kleid gefällt mir</i> is literally “the dress pleases me”.</p></div>

<h2>Verbs with a dative and an accusative</h2>
<p>Verbs of giving and telling have two objects: the <b>person</b> (dative, wem?) and the <b>thing</b> (accusative, was?). Typical ones: <i>geben, schenken, zeigen, schicken, bringen, erklären, empfehlen, leihen, erzählen, kaufen</i>.</p>
<div class="card"><p>Ich schenke <b>meiner Mutter</b> (Dat) <b>einen Schal</b> (Akk).<br>Kannst du <b>mir</b> (Dat) <b>das Problem</b> (Akk) erklären?</p></div>

<h2>Word order: nouns vs pronouns</h2>
<ul>
<li>Two nouns: <b>dative before accusative</b> – Ich gebe dem Kind den Ball.</li>
<li>One pronoun: <b>pronoun first</b> – Ich gebe ihn dem Kind. / Ich gebe ihm den Ball.</li>
<li>Two pronouns: <b>accusative before dative</b> – Ich gebe ihn ihm.</li>
</ul>

<h2>Common traps</h2>
<ul>
<li><b>fragen</b> and <b>anrufen</b> look like dative verbs to English and Russian speakers, but take the accusative: <i>Ich frage dich. Ich rufe dich an.</i></li>
<li><b>helfen</b> stays dative even with an infinitive: <i>Ich helfe dir, das Auto zu reparieren.</i></li>
<li>Dative plural adds <b>-n</b> to the noun: <i>Ich helfe den Kinder<b>n</b>.</i></li>
</ul>

<h2>Practise until it is automatic</h2>
<p>Knowing the list is step one. Step two is choosing <i>mir</i> or <i>mich</i> without thinking. Try the free <a href="/practice/akkusativ-dativ-trainer">accusative or dative trainer</a>, then continue with the German course in the app.</p>`,
    links: ['german/dative-case', 'german/pronouns-mich-and-mir', 'german/dative-prepositions', 'german/accusative-den'],
    faq: [
      ['Which German verbs take the dative?', 'The most common are helfen, danken, gefallen, gehören, antworten, glauben, folgen, gratulieren, schmecken, passen, fehlen, vertrauen, zuhören, wehtun and leidtun.'],
      ['Is "fragen" a dative verb?', 'No. fragen takes the accusative: Ich frage dich. The same goes for anrufen: Ich rufe dich an.'],
      ['Which comes first, the dative or the accusative?', 'With two nouns the dative comes first. If the accusative is a pronoun, it comes first: Ich gebe es dem Kind.'],
    ],
  },
  {
    slug: 'german-relative-clauses', lang: 'german', topic: 'German grammar',
    title: 'German relative clauses: der, die, das, dessen, denen explained',
    description: 'How German relative clauses work: the relative pronoun table, why the verb goes to the end, prepositions, and when to use was and wo.',
    intro: 'A German relative clause describes a noun: der Mann, der dort steht. The relative pronoun looks almost exactly like the definite article – only five forms are different. The two rules that matter: gender comes from the noun, case comes from the relative clause.',
    body: `
<h2>The relative pronouns</h2>
<table><thead><tr><th></th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr></thead><tbody>
<tr><td>Nominative</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Accusative</td><td>den</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dative</td><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr>
<tr><td>Genitive</td><td><b>dessen</b></td><td><b>deren</b></td><td><b>dessen</b></td><td><b>deren</b></td></tr>
</tbody></table>

<h2>Gender from the noun, case from the clause</h2>
<div class="card"><p>Der Mann, <b>der</b> dort steht, ist mein Chef. <small>(he stands → nominative)</small><br>
Der Mann, <b>den</b> du siehst, ist mein Chef. <small>(you see him → accusative)</small><br>
Der Mann, <b>dem</b> ich helfe, ist mein Chef. <small>(I help him → dative)</small><br>
Der Mann, <b>dessen</b> Auto dort steht, ist mein Chef. <small>(his car → genitive)</small></p></div>
<p>Ask: what would the pronoun be in its own sentence? <i>Ich helfe <b>ihm</b></i> → dative → <i>dem</i>.</p>

<h2>Verb at the end, comma in front</h2>
<p>A relative clause is a subordinate clause: the conjugated verb goes to the end, and commas mark it off. <i>Das ist das Buch, das ich gestern gekauft <b>habe</b>.</i></p>

<h2>Prepositions come first</h2>
<p>If the verb needs a preposition, it stands before the relative pronoun – never at the end as in English.</p>
<div class="card"><p>Die Stadt, <b>in der</b> ich wohne … <small>(the city I live in)</small><br>Die Kollegin, <b>mit der</b> ich arbeite … <small>(the colleague I work with)</small></p></div>

<h2>was and wo</h2>
<ul>
<li><b>was</b> after <i>alles, nichts, etwas, vieles, das</i> and superlatives: <i>Das ist alles, was ich weiß. Das Beste, was du tun kannst …</i></li>
<li><b>was</b> also refers back to a whole sentence: <i>Er kam zu spät, was mich ärgerte.</i></li>
<li><b>wo</b> for places, mainly in speech: <i>die Stadt, wo ich wohne</i> (= in der).</li>
</ul>

<h2>Typical mistakes</h2>
<ul>
<li>Using the gender of the meaning instead of the noun: <i>das Mädchen, <b>das</b></i> (not <i>die</i>).</li>
<li>Forgetting <i>denen</i>: <i>die Leute, <b>denen</b> ich helfe</i>.</li>
<li>Putting the verb in second position: ✗ <i>der Mann, der steht dort</i>.</li>
</ul>`,
    links: ['german/relative-clauses', 'german/weil-verb-to-the-end', 'german/the-genitive-des-and-der', 'german/dative-case'],
    faq: [
      ['How do I choose der, die or das in a relative clause?', 'The gender and number come from the noun it describes; the case comes from the role the pronoun plays inside the relative clause.'],
      ['When do I use denen?', 'In the dative plural: die Kinder, denen ich helfe.'],
      ['Can I end a German relative clause with a preposition?', 'No. The preposition comes before the relative pronoun: das Haus, in dem ich wohne.'],
    ],
  },
  {
    slug: 'german-passive-voice', lang: 'german', topic: 'German grammar',
    title: 'The German passive: werden, worden and the "state passive"',
    description: 'How to form the German passive in every tense, von or durch, the state passive with sein, passive with modal verbs and the alternatives with man.',
    intro: 'The German passive is built with werden and the past participle: Das Haus wird gebaut – the house is being built. It is used whenever the action matters more than who does it: in news, instructions, science and offices.',
    body: `
<h2>werden + past participle, in every tense</h2>
<table><thead><tr><th>Tense</th><th>Passive</th><th>English</th></tr></thead><tbody>
<tr><td>Present</td><td>Das Haus <b>wird gebaut</b>.</td><td>is being built</td></tr>
<tr><td>Präteritum</td><td>Das Haus <b>wurde gebaut</b>.</td><td>was built</td></tr>
<tr><td>Perfekt</td><td>Das Haus <b>ist gebaut worden</b>.</td><td>has been built</td></tr>
<tr><td>Plusquamperfekt</td><td>Das Haus <b>war gebaut worden</b>.</td><td>had been built</td></tr>
<tr><td>Future</td><td>Das Haus <b>wird gebaut werden</b>.</td><td>will be built</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>In the Perfekt passive it is <b>worden</b>, not <i>geworden</i>, and the auxiliary is always <b>sein</b>.</p></div>

<h2>Who did it: von or durch</h2>
<p><b>von + dative</b> for the person or cause: <i>Das Buch wurde <b>von einer Schweizerin</b> geschrieben.</i> <b>durch + accusative</b> for the means or process: <i>Die Stadt wurde <b>durch ein Erdbeben</b> zerstört.</i> Most passive sentences simply leave the agent out.</p>

<h2>Passive with modal verbs</h2>
<p>Modal verb + participle + <b>werden</b> at the end: <i>Das Formular <b>muss</b> bis Freitag <b>ausgefüllt werden</b>.</i> In the past: <i>Das Auto <b>konnte</b> nicht <b>repariert werden</b>.</i></p>

<h2>Process or state: werden vs sein</h2>
<div class="card"><p><b>Die Tür wird geschlossen.</b> – Someone is closing the door (process).<br><b>Die Tür ist geschlossen.</b> – The door is closed (result, state).</p></div>

<h2>Passive without a subject</h2>
<p>German can make a passive from verbs without an object: <i>Hier <b>wird</b> nicht <b>geraucht</b>.</i> (No smoking here.) <i>Am Samstag <b>wird gefeiert</b>.</i></p>

<h2>Alternatives you will hear more often</h2>
<ul>
<li><b>man</b>: <i>Man baut hier ein Haus.</i></li>
<li><b>sich lassen</b> = can be done: <i>Das Problem <b>lässt sich</b> lösen.</i></li>
<li><b>-bar</b>: <i>Das Problem ist lös<b>bar</b>.</i></li>
</ul>`,
    links: ['german/the-passive', 'german/passive-with-modal-verbs', 'german/alternatives-to-the-passive', 'german/perfekt-with-sein'],
    faq: [
      ['How do you form the passive in German?', 'With a form of werden and the past participle at the end: Der Brief wird geschrieben.'],
      ['Is it geworden or worden in the passive?', 'worden: Der Brief ist geschrieben worden. geworden is only used when werden means "to become".'],
      ['What is the difference between "wird geschlossen" and "ist geschlossen"?', 'wird geschlossen describes the action (process passive), ist geschlossen describes the resulting state (state passive).'],
    ],
  },
  {
    slug: 'praeteritum-or-perfekt', lang: 'german', topic: 'German grammar',
    title: 'Präteritum or Perfekt? Which German past tense to use',
    description: 'German has two past tenses. When to use Perfekt and when Präteritum in speech and writing, the verbs that are always Präteritum, and regional differences.',
    intro: 'German has two main past tenses, but unlike English they barely differ in meaning. The real difference is style: Perfekt is for speaking, Präteritum for writing – with a handful of verbs that are Präteritum everywhere.',
    body: `
<h2>The short answer</h2>
<table><thead><tr><th></th><th>Speaking, messages</th><th>Writing (stories, news, reports)</th></tr></thead><tbody>
<tr><td>Most verbs</td><td><b>Perfekt</b>: Ich habe gegessen.</td><td><b>Präteritum</b>: Ich aß.</td></tr>
<tr><td>sein, haben</td><td><b>Präteritum</b>: Ich war müde.</td><td>Präteritum</td></tr>
<tr><td>Modal verbs</td><td><b>Präteritum</b>: Ich musste arbeiten.</td><td>Präteritum</td></tr>
</tbody></table>

<h2>Verbs that are Präteritum even in speech</h2>
<p><i>war, hatte, konnte, musste, wollte, durfte, sollte, mochte</i> – plus common ones like <i>es gab</i> and <i>wusste</i>, and <i>fand</i> in the sense of “thought” (<i>Ich fand den Film gut.</i>). <i>Ich bin müde gewesen</i> is correct but sounds heavy; <i>Ich war müde</i> is what people say.</p>

<h2>How the Perfekt is formed</h2>
<p><b>haben/sein + past participle at the end</b>. Most verbs use <i>haben</i>; verbs of movement or change of state use <i>sein</i>: <i>Ich <b>bin</b> nach Zürich gefahren. Er <b>ist</b> eingeschlafen.</i></p>

<h2>How the Präteritum is formed</h2>
<ul>
<li>Regular verbs add <b>-te</b>: <i>machen → machte, wohnen → wohnte</i></li>
<li>Strong verbs change the vowel and have no ending in the 1st/3rd person: <i>gehen → ging, kommen → kam, sehen → sah, finden → fand</i></li>
<li>Mixed verbs do both: <i>denken → dachte, bringen → brachte, wissen → wusste</i></li>
</ul>

<h2>Regional differences</h2>
<p>In the north, the Präteritum is more common in speech than in the south. In southern Germany, Austria and Switzerland people speak almost only in Perfekt – Swiss German has no Präteritum at all (<i>ich bi gsii</i> = ich bin gewesen).</p>

<h2>And the Plusquamperfekt?</h2>
<p>For something that happened before another past event: <i>Als ich ankam, <b>war</b> der Zug schon <b>abgefahren</b>.</i></p>`,
    links: ['german/war-and-hatte', 'german/perfekt-with-haben', 'german/perfekt-with-sein', 'german/plusquamperfekt', 'german/modal-verbs-in-the-past'],
    faq: [
      ['Is there a difference in meaning between Perfekt and Präteritum?', 'Hardly. The difference is mostly style: Perfekt in conversation, Präteritum in written narratives.'],
      ['Which verbs use the Präteritum in spoken German?', 'Above all sein (war), haben (hatte) and the modal verbs (konnte, musste, wollte …), plus es gab and wusste.'],
      ['Which past tense should beginners learn first?', 'The Perfekt, plus war and hatte. With those you can talk about the past in almost any situation.'],
    ],
  },
  {
    slug: 'german-reflexive-verbs', lang: 'german', topic: 'German grammar',
    title: 'German reflexive verbs: sich freuen, sich waschen, mir or mich',
    description: 'German reflexive pronouns in accusative and dative, the most common reflexive verbs, sich freuen auf or über, and where sich goes in the sentence.',
    intro: 'Reflexive verbs have an object that points back to the subject: Ich wasche mich. Many German verbs are reflexive where English is not – sich freuen, sich beeilen, sich erinnern. The only tricky part is choosing between mich and mir.',
    body: `
<h2>The reflexive pronouns</h2>
<table><thead><tr><th></th><th>Accusative</th><th>Dative</th></tr></thead><tbody>
<tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr>
<tr><td>er / sie / es</td><td>sich</td><td>sich</td></tr><tr><td>wir</td><td>uns</td><td>uns</td></tr>
<tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie / Sie</td><td>sich</td><td>sich</td></tr>
</tbody></table>
<p>Only <i>ich</i> and <i>du</i> have different forms – everyone else uses <i>sich, uns, euch</i>.</p>

<h2>mich or mir?</h2>
<div class="card"><p>Ich wasche <b>mich</b>. <small>(no other object → accusative)</small><br>Ich wasche <b>mir</b> die Hände. <small>(die Hände is the accusative object → reflexive goes into the dative)</small><br>Ich ziehe <b>mich</b> an. / Ich ziehe <b>mir</b> die Jacke an.</p></div>

<h2>Common reflexive verbs</h2>
<ul>
<li><b>Always reflexive</b>: sich beeilen, sich erholen, sich erkälten, sich verlieben, sich bedanken, sich verabschieden</li>
<li><b>Reflexive with a preposition</b>: sich freuen auf/über, sich interessieren für, sich erinnern an, sich ärgern über, sich kümmern um, sich gewöhnen an</li>
<li><b>Reflexive or not</b>: waschen, anziehen, setzen, treffen – <i>Ich treffe dich. / Wir treffen uns.</i></li>
<li><b>Dative reflexive</b>: sich etwas vorstellen, sich etwas merken, sich etwas wünschen – <i>Ich wünsche <b>mir</b> ein Fahrrad.</i></li>
</ul>

<h2>sich freuen auf or über?</h2>
<p><b>auf</b> = looking forward to something in the future: <i>Ich freue mich auf den Urlaub.</i> <b>über</b> = being happy about something now or in the past: <i>Ich freue mich über dein Geschenk.</i></p>

<h2>Where does sich go?</h2>
<p>Right after the conjugated verb: <i>Ich freue <b>mich</b>.</i> In a question or after an inverted subject, after the subject pronoun: <i>Freust du <b>dich</b>? Morgen treffen wir <b>uns</b>.</i> In a subordinate clause: <i>…, weil ich <b>mich</b> erkältet habe.</i> Reflexive verbs form the Perfekt with <b>haben</b>.</p>`,
    links: ['german/reflexive-verbs', 'german/pronouns-mich-and-mir', 'german/verbs-with-prepositions', 'german/dative-case'],
    faq: [
      ['When do I use mich and when mir with reflexive verbs?', 'mich if there is no other object (Ich wasche mich), mir if there is an accusative object (Ich wasche mir die Hände).'],
      ['Do reflexive verbs use haben or sein in the Perfekt?', 'haben: Ich habe mich gefreut.'],
      ['What is the difference between sich freuen auf and über?', 'auf for something in the future, über for something that is happening now or has happened.'],
    ],
  },
  {
    slug: 'nicht-or-kein', lang: 'german', topic: 'German grammar',
    title: 'nicht or kein? How negation works in German',
    description: 'When to use kein and when nicht, where nicht goes in the sentence, doch as the answer to negative questions, and sondern after a negation.',
    intro: 'German has two words for “not”: kein negates nouns, nicht negates everything else. One simple test decides it in almost every sentence – and a few placement rules tell you where nicht goes.',
    body: `
<h2>The test</h2>
<p>Would the positive sentence have <b>ein</b> or <b>no article</b> before the noun? Then use <b>kein</b>. In every other case use <b>nicht</b>.</p>
<div class="card"><p>Ich habe <b>ein</b> Auto. → Ich habe <b>kein</b> Auto.<br>Ich habe Zeit. → Ich habe <b>keine</b> Zeit.<br>Ich habe <b>das</b> Auto. → Ich habe das Auto <b>nicht</b>.<br>Ich arbeite. → Ich arbeite <b>nicht</b>.</p></div>
<p><i>kein</i> takes the same endings as <i>ein</i>, plus a plural: <i>keine Kinder, keinen Hund, keinem Menschen</i>.</p>

<h2>Where nicht goes</h2>
<ul>
<li>Negating the whole sentence: at the <b>end</b> – <i>Ich kenne ihn <b>nicht</b>. Er kommt heute <b>nicht</b>.</i></li>
<li>But <b>before</b>: adjectives (<i>nicht müde</i>), prepositional phrases (<i>nicht in Berlin</i>), separable prefixes and infinitives (<i>Ich komme <b>nicht</b> mit. Ich kann <b>nicht</b> schwimmen.</i>), participles (<i>Ich habe es <b>nicht</b> gesehen.</i>).</li>
<li>Negating one word only: directly before it, often with <b>sondern</b> – <i>Nicht ich, sondern mein Bruder hat angerufen.</i></li>
</ul>

<h2>doch: yes to a negative question</h2>
<div class="card"><p>Hast du keinen Hunger? – <b>Doch!</b> (Yes, I am.) / <b>Nein.</b> (No, I'm not.)<br>Kommst du nicht mit? – <b>Doch</b>, ich komme mit.</p></div>

<h2>Other negative words</h2>
<p><i>nichts</i> (nothing), <i>niemand</i> (nobody), <i>nie</i> (never), <i>nirgends</i> (nowhere). Unlike Russian, German uses only <b>one</b> negation: <i>Ich habe <b>nichts</b> gesehen</i> – never <i>✗ nicht nichts</i>.</p>

<h2>Typical mistakes</h2>
<ul>
<li>✗ <i>Ich habe nicht Zeit</i> → ✓ <i>Ich habe keine Zeit</i></li>
<li>✗ <i>Ich bin kein müde</i> → ✓ <i>Ich bin nicht müde</i></li>
<li>✗ <i>Ich nicht verstehe</i> → ✓ <i>Ich verstehe nicht</i></li>
</ul>`,
    links: ['german/nicht-or-kein', 'german/yes-no-questions-and-doch', 'german/accusative-den', 'german/verb-in-position-2'],
    faq: [
      ['When do you use kein in German?', 'Before nouns that would have ein or no article in the positive sentence: Ich habe kein Auto, keine Zeit.'],
      ['Where does nicht go in a German sentence?', 'At the end when it negates the whole sentence, but before adjectives, prepositional phrases, infinitives, participles and separable prefixes.'],
      ['How do I say "yes" to a negative question?', 'With doch: Bist du nicht müde? – Doch!'],
    ],
  },
  {
    slug: 'german-subordinate-clauses', lang: 'german', topic: 'German grammar',
    title: 'German subordinate clauses: weil, dass, wenn, obwohl – verb to the end',
    description: 'Why the verb goes to the end after weil, dass, wenn and obwohl, weil vs denn, als vs wenn, and what happens when the subordinate clause comes first.',
    intro: 'In a German subordinate clause the conjugated verb moves to the very end: Ich bleibe zu Hause, weil ich krank bin. Once this clicks, you can build long sentences without a single word-order mistake.',
    body: `
<h2>The rule</h2>
<div class="card"><p>Main clause: Ich <b>bin</b> krank.<br>Subordinate clause: …, weil ich krank <b>bin</b>.</p></div>
<p>Conjunctions that send the verb to the end: <b>weil, dass, wenn, als, ob, obwohl, damit, bevor, nachdem, während, bis, seit</b>, and all question words in indirect questions (<i>Ich weiß nicht, wo er <b>wohnt</b>.</i>). A comma always separates the clauses.</p>

<h2>With more than one verb</h2>
<ul>
<li>Separable verbs join up again: <i>…, weil ich früh <b>aufstehe</b>.</i></li>
<li>Perfekt: the auxiliary comes last – <i>…, weil ich lange gearbeitet <b>habe</b>.</i></li>
<li>Modal verb: the modal comes last – <i>…, weil ich arbeiten <b>muss</b>.</i></li>
</ul>

<h2>Subordinate clause first: verb, comma, verb</h2>
<p>If the sentence starts with the subordinate clause, it counts as position 1 – so the main clause starts with its verb:</p>
<div class="card"><p><b>Wenn es regnet</b>, <b>bleibe</b> ich zu Hause.<br><b>Obwohl er müde war</b>, <b>hat</b> er weitergearbeitet.</p></div>

<h2>weil or denn?</h2>
<p>Same meaning, different word order. After <b>weil</b> the verb goes to the end; after <b>denn</b> the word order stays normal: <i>…, <b>denn</b> ich <b>bin</b> krank.</i> In spoken German you often hear <i>weil</i> with normal word order – it is common, but still counts as a mistake in exams.</p>

<h2>als or wenn?</h2>
<p><b>als</b> for a single event in the past: <i>Als ich zehn war, …</i> <b>wenn</b> for the present, the future and repeated events in the past: <i>Wenn ich Zeit habe, … Immer wenn wir in Zürich waren, …</i></p>

<h2>dass or ob?</h2>
<p><b>dass</b> for statements (<i>Ich glaube, dass er kommt.</i>), <b>ob</b> for yes/no questions (<i>Ich weiß nicht, ob er kommt.</i>).</p>`,
    links: ['german/weil-verb-to-the-end', 'german/dass-and-ob', 'german/obwohl-and-trotzdem', 'german/als-or-wenn', 'german/verb-in-position-2'],
    faq: [
      ['Why does the verb go to the end after weil?', 'weil introduces a subordinate clause, and in German subordinate clauses the conjugated verb always comes last.'],
      ['What is the difference between weil and denn?', 'They mean the same. After weil the verb goes to the end, after denn the normal word order stays.'],
      ['When do I use als and when wenn?', 'als for one event in the past, wenn for the present, the future and repeated events.'],
    ],
  },
  {
    slug: 'german-verbs-with-prepositions', lang: 'german', topic: 'German grammar',
    title: 'German verbs with prepositions: warten auf, denken an & co.',
    description: 'The most important German verbs with fixed prepositions and their cases, plus darauf, worauf and how to ask about people.',
    intro: 'Many German verbs come with a fixed preposition: warten auf, denken an, sich interessieren für. The preposition often differs from English (wait for = warten auf) and decides the case. Learn verb, preposition and case as one block.',
    body: `
<h2>The most useful ones</h2>
<table><thead><tr><th>Verb</th><th>Case</th><th>Example</th></tr></thead><tbody>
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
<div class="card tip"><span class="ico">💡</span><p>Rule of thumb: with these fixed verb + preposition pairs, <b>auf</b> and <b>über</b> almost always take the <b>accusative</b>. <i>mit, von, zu, bei, nach, aus</i> are dative anyway, <i>für, um</i> accusative anyway.</p></div>

<h2>darauf, daran, damit: referring to things</h2>
<p>For things, German combines <b>da(r)- + preposition</b>: <i>Wartest du auf den Bus? – Ja, ich warte <b>darauf</b>.</i> For questions about things: <b>wo(r)- + preposition</b>: <i><b>Worauf</b> wartest du?</i> The <b>r</b> is added before a vowel: dar-an, wor-über.</p>

<h2>For people: preposition + pronoun</h2>
<p><i>Ich warte auf <b>ihn</b>. Auf <b>wen</b> wartest du? Mit <b>wem</b> sprichst du?</i> – never <i>✗ darauf</i> for a person.</p>

<h2>How to learn them</h2>
<p>Learn each verb in a short sentence of your own, with the article showing the case: <i>Ich warte auf den Bus.</i> Group them by preposition, not alphabetically – that is how your memory will find them.</p>`,
    links: ['german/verbs-with-prepositions', 'german/two-way-prepositions', 'german/accusative-prepositions', 'german/dative-prepositions'],
    faq: [
      ['Which case does warten auf take?', 'The accusative: Ich warte auf den Bus.'],
      ['When do I use darauf and when auf ihn?', 'darauf for things, auf ihn (preposition + pronoun) for people.'],
      ['How do I ask about a verb with a preposition?', 'For things with wo(r)- + preposition (Worauf wartest du?), for people with preposition + wen/wem (Auf wen wartest du?).'],
    ],
  },
];
