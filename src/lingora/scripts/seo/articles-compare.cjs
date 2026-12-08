/** "X or Y" comparison guides (English), see build-articles.cjs. */
module.exports = [
  {
    slug: 'wenn-or-als', lang: 'german', topic: 'German grammar',
    title: 'Wenn or als? The German rule for “when” in one table',
    description: 'Wenn or als: als for one event in the past, wenn for the present, future and repeated events. Table, examples, typical mistakes and a quick test.',
    intro: 'German has two words for “when”. Use als for a single event or period in the past, and wenn for everything else: the present, the future and things that happened again and again.',
    body: `
<h2>The rule in one table</h2>
<table><thead><tr><th></th><th>Once</th><th>Repeated (every time)</th></tr></thead><tbody>
<tr><td>Past</td><td><b>als</b> – Als ich nach Berlin kam, regnete es.</td><td><b>wenn</b> – Wenn ich nach Berlin kam, regnete es immer.</td></tr>
<tr><td>Present / future</td><td><b>wenn</b> – Wenn ich morgen ankomme, rufe ich an.</td><td><b>wenn</b> – Wenn ich Zeit habe, lese ich.</td></tr>
</tbody></table>
<p>So there is only one place for <i>als</i>: one event, in the past. A useful check: if you could add <i>immer</i> (always) or <i>jedes Mal</i> (every time), use <i>wenn</i>.</p>

<h2>Periods of life count as “once”</h2>
<p><i>Als ich ein Kind war, …</i> – childhood is one period, so it takes <i>als</i>, even though it lasted years. The same goes for <i>als ich in Spanien wohnte</i> or <i>als ich studierte</i>.</p>

<h2>Wenn also means “if”</h2>
<p><i>Wenn es regnet, bleibe ich zu Hause</i> can mean “when it rains” or “if it rains” – German does not separate them. For a clear “if”, <i>falls</i> is possible: <i>Falls es regnet, …</i></p>

<h2>Don’t forget: the verb goes to the end</h2>
<p>Both <i>wenn</i> and <i>als</i> start a subordinate clause, so the conjugated verb moves to the end: <i>als ich nach Hause <b>kam</b></i>. If the clause comes first, the main clause starts with the verb: <i>Als ich nach Hause kam, <b>war</b> niemand da.</i></p>

<h2>Wann is a question word</h2>
<p><i>Wann</i> asks “at what time?”: <i>Wann kommst du?</i> It is also used in indirect questions: <i>Ich weiß nicht, wann der Zug fährt.</i> It never means “when” in the sense of <i>wenn</i> or <i>als</i>.</p>`,
    links: ['german/als-or-wenn', 'german/weil-verb-to-the-end', 'german/als-ob-and-als-wenn', 'german/dass-and-ob'],
    faq: [
      ['Is it “als ich ein Kind war” or “wenn ich ein Kind war”?', 'Als ich ein Kind war – childhood is one period in the past.'],
      ['When do I use wenn in the past?', 'For repeated events: Immer wenn ich ihn besuchte, kochte er.'],
      ['What is the difference between wenn and wann?', 'Wann is a question word (at what time?); wenn connects two clauses (when, whenever, if).'],
    ],
  },
  {
    slug: 'seit-or-vor', lang: 'german', topic: 'German grammar',
    title: 'Seit or vor? “For”, “since” and “ago” in German',
    description: 'seit = since/for (still true now), vor = ago (finished). Both take the dative. Rule, tense, examples and the most common mistakes of English speakers.',
    intro: 'Seit is for something that started in the past and is still going on; vor is for something that happened at a point in the past and is over. Both are followed by the dative.',
    body: `
<h2>Seit: still true now – with the present tense</h2>
<p><i>Ich wohne <b>seit</b> drei Jahren in Wien.</i> – I have lived in Vienna for three years (and still do). German uses the <b>present tense</b> here, where English uses the present perfect. <i>Ich habe seit drei Jahren in Wien gewohnt</i> is a typical mistake.</p>
<p><i>Seit</i> works with a length of time (<i>seit zwei Wochen</i> – for two weeks) and with a starting point (<i>seit Montag, seit 2020</i> – since Monday, since 2020).</p>

<h2>Vor: finished – with a past tense</h2>
<p><i>Ich bin <b>vor</b> drei Jahren nach Wien gezogen.</i> – I moved to Vienna three years ago. The action is over, so a past tense follows. Unlike English “ago”, <i>vor</i> comes <b>before</b> the time.</p>

<h2>Both take the dative</h2>
<table><thead><tr><th></th><th>Example</th></tr></thead><tbody>
<tr><td>der Monat</td><td>seit einem Monat · vor einem Monat</td></tr>
<tr><td>die Woche</td><td>seit einer Woche · vor einer Woche</td></tr>
<tr><td>das Jahr</td><td>seit einem Jahr · vor einem Jahr</td></tr>
<tr><td>plural</td><td>seit drei Jahre<b>n</b> · vor zwei Tage<b>n</b></td></tr>
</tbody></table>
<p>Watch the extra <b>-n</b> in the dative plural: <i>seit drei Jahren</i>, not <i>seit drei Jahre</i>.</p>

<h2>Quick check</h2>
<ul><li>She has been learning German for a year. → <i>Sie lernt <b>seit</b> einem Jahr Deutsch.</i></li>
<li>She started a year ago. → <i>Sie hat <b>vor</b> einem Jahr angefangen.</i></li></ul>`,
    links: ['german/seit-and-vor', 'german/dative-prepositions', 'german/dative-case', 'german/perfekt-with-haben'],
    faq: [
      ['Which tense goes with seit?', 'The present tense, when the situation is still going on: Ich arbeite seit Mai hier.'],
      ['Does vor take the accusative or the dative?', 'In time expressions vor always takes the dative: vor einer Stunde, vor zwei Jahren.'],
      ['How do I say “for” for a finished period?', 'Use a plain accusative or lang: Ich war zwei Wochen (lang) in Italien.'],
    ],
  },
  {
    slug: 'since-for-ago', lang: 'english', topic: 'English grammar',
    title: 'Since, for or ago? English time words explained',
    description: 'for + a length of time, since + a starting point, ago for finished past events. With the right tense, examples and the classic mistakes of learners.',
    intro: 'Use for with a length of time (for three years), since with a starting point (since 2020) and ago for a finished event in the past (three years ago). For and since usually go with the present perfect; ago goes with the past simple.',
    body: `
<h2>The three words side by side</h2>
<table><thead><tr><th>Word</th><th>Followed by</th><th>Tense</th><th>Example</th></tr></thead><tbody>
<tr><td>for</td><td>a length of time</td><td>present perfect (or any tense)</td><td>I have lived here <b>for</b> five years.</td></tr>
<tr><td>since</td><td>a point in time</td><td>present perfect</td><td>I have lived here <b>since</b> 2020.</td></tr>
<tr><td>ago</td><td>a length of time, before <i>ago</i></td><td>past simple</td><td>I moved here five years <b>ago</b>.</td></tr>
</tbody></table>

<h2>The most common mistake: present tense with for and since</h2>
<p>Many languages say “I live here since five years” (German <i>seit</i>, French <i>depuis</i>, Spanish <i>desde hace</i>, Russian <i>уже пять лет</i>). In English this is wrong: an action that started in the past and continues now takes the <b>present perfect</b> – <i>I <b>have lived</b> here for five years</i> – or the present perfect continuous: <i>I have been living here for five years.</i></p>

<h2>Ago always looks back from now</h2>
<p><i>Ago</i> comes <b>after</b> the time and needs the past simple: <i>She called ten minutes ago</i>, not <i>She has called ten minutes ago</i>. Looking back from another point in the past, use <i>before</i> or <i>earlier</i>: <i>He had left two days before.</i></p>

<h2>For in other tenses</h2>
<p><i>For</i> is not limited to the present perfect: <i>I lived in Rome for two years</i> (finished), <i>I’ll stay for a week</i> (future).</p>`,
    links: ['english/for-since-and-ago', 'english/present-perfect', 'english/present-perfect-continuous', 'english/present-perfect-or-simple-past'],
    faq: [
      ['Is it “since two years” or “for two years”?', 'For two years – since needs a starting point (since 2023, since Monday).'],
      ['Can I use ago with the present perfect?', 'No. Ago marks a finished time, so it takes the past simple: I saw him a week ago.'],
      ['Which tense goes with since?', 'Usually the present perfect: I have known her since school.'],
    ],
  },
  {
    slug: 'depuis-il-y-a-pendant', lang: 'french', topic: 'French grammar',
    title: 'Depuis, il y a or pendant? French time expressions explained',
    description: 'depuis = since/for (still true, present tense), il y a = ago, pendant = during/for a finished period. Rule, tenses, examples and typical mistakes.',
    intro: 'Use depuis for something that started in the past and still goes on (with the present tense), il y a for “ago” (with a past tense) and pendant for a limited period that is over or planned.',
    body: `
<h2>The three expressions</h2>
<table><thead><tr><th>Expression</th><th>Meaning</th><th>Tense</th><th>Example</th></tr></thead><tbody>
<tr><td>depuis</td><td>since / for (still true)</td><td>présent</td><td>J’habite à Lyon <b>depuis</b> trois ans.</td></tr>
<tr><td>il y a</td><td>ago</td><td>passé composé / imparfait</td><td>Je suis arrivé <b>il y a</b> trois ans.</td></tr>
<tr><td>pendant</td><td>during / for (limited period)</td><td>any</td><td>J’ai habité à Lyon <b>pendant</b> trois ans.</td></tr>
</tbody></table>

<h2>Depuis takes the present tense</h2>
<p>An action that started in the past and continues now takes the <b>present</b> in French: <i>J’apprends le français depuis six mois.</i> English speakers often say <i>j’ai appris … depuis</i> – that changes the meaning or sounds wrong.</p>

<h2>Il y a: “ago”, placed before the time</h2>
<p><i>Il y a</i> comes before the length of time: <i>il y a deux jours</i> – two days ago. Do not confuse it with <i>il y a</i> meaning “there is”: the context makes it clear.</p>

<h2>Pendant: a closed period</h2>
<p><i>J’ai dormi pendant huit heures</i> – the sleep is over. With a plan: <i>Je vais rester pendant une semaine.</i> In speech <i>pendant</i> is often left out: <i>J’ai attendu deux heures.</i></p>

<h2>Depuis que and il y a … que</h2>
<p><i>Il y a trois ans que j’habite ici</i> and <i>ça fait trois ans que j’habite ici</i> mean the same as <i>j’habite ici depuis trois ans</i>.</p>`,
    links: ['french/depuis-and-il-y-a', 'french/passe-compose-or-imparfait'],
    faq: [
      ['Which tense goes with depuis?', 'The present tense when the action still continues: Je travaille ici depuis mai.'],
      ['How do I say “ago” in French?', 'il y a + time, with a past tense: Il est parti il y a une heure.'],
      ['What is the difference between depuis and pendant?', 'depuis: still going on now; pendant: a limited period that is over or planned.'],
    ],
  },
];
