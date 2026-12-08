/** More English articles, round 3 (see build-articles.cjs). */
module.exports = [
  {
    slug: 'german-prepositions', lang: 'german', topic: 'German grammar',
    title: 'German prepositions: accusative, dative or both? The complete list',
    description: 'Which German prepositions take the accusative, which the dative and which both – with mnemonics, the wo/wohin rule and common contractions like im, zum, ins.',
    intro: 'Prepositions decide the case in German. The good news: there are only three groups, and each has a short list you can learn in an evening.',
    body: `
<h2>Group 1: always accusative</h2>
<div class="pattern">durch · für · gegen · ohne · um</div>
<p>Mnemonic: <b>DOGFU</b> (durch, ohne, gegen, für, um). <i>Das Geschenk ist <b>für den</b> Vater. Wir gehen <b>durch den</b> Park.</i></p>

<h2>Group 2: always dative</h2>
<div class="pattern">aus · bei · mit · nach · seit · von · zu (+ gegenüber)</div>
<p>Sing it to the tune of “The Blue Danube” – generations of learners have. <i>Ich fahre <b>mit dem</b> Bus. Ich komme <b>aus der</b> Schweiz.</i></p>

<h2>Group 3: two-way prepositions</h2>
<div class="pattern">an · auf · hinter · in · neben · über · unter · vor · zwischen</div>
<ul>
<li><b>Wohin?</b> (movement towards a place) → accusative: <i>Ich hänge das Bild <b>an die</b> Wand.</i></li>
<li><b>Wo?</b> (location) → dative: <i>Das Bild hängt <b>an der</b> Wand.</i></li>
</ul>
<p>Verb pairs help: <i>legen/liegen, stellen/stehen, hängen/hängen, setzen/sitzen</i> – the first (action) takes accusative, the second (state) dative.</p>

<h2>Contractions you will hear all the time</h2>
<table><thead><tr><th>Short</th><th>Long</th><th>Example</th></tr></thead><tbody>
<tr><td>im</td><td>in dem</td><td>im Kino</td></tr>
<tr><td>ins</td><td>in das</td><td>ins Kino</td></tr>
<tr><td>am</td><td>an dem</td><td>am Montag</td></tr>
<tr><td>zum</td><td>zu dem</td><td>zum Bahnhof</td></tr>
<tr><td>zur</td><td>zu der</td><td>zur Arbeit</td></tr>
<tr><td>vom</td><td>von dem</td><td>vom Arzt</td></tr>
<tr><td>beim</td><td>bei dem</td><td>beim Bäcker</td></tr>
</tbody></table>

<h2>Genitive prepositions</h2>
<p><i>wegen, trotz, während, statt</i> take the genitive in writing: <i>wegen <b>des</b> Wetters</i>. In speech you will often hear the dative: <i>wegen dem Wetter</i>.</p>

<h2>Which preposition for places?</h2>
<p>Going to a city or country: <i>nach Berlin</i>. To a person or building: <i>zum Arzt, zur Bank</i>. Into a building: <i>ins Kino</i>. At home: <i>zu Hause</i>; going home: <i>nach Hause</i>.</p>`,
    links: ['german/accusative-prepositions', 'german/dative-prepositions', 'german/two-way-prepositions', 'german/wegen-trotz-wahrend', 'german/formal-prepositions-with-the-genitive', 'german/verbs-with-prepositions'],
    faq: [
      ['Is “mit” accusative or dative?', 'Always dative: mit dem Auto, mit der Bahn, mit den Kindern.'],
      ['When is “in” accusative?', 'When there is movement towards a goal (wohin?): Ich gehe in die Stadt. For location (wo?) it is dative: Ich bin in der Stadt.'],
    ],
  },
  {
    slug: 'german-separable-verbs', lang: 'german', topic: 'German grammar',
    title: 'German separable verbs: how anrufen, aufstehen and einkaufen work',
    description: 'Why German verbs split in two, which prefixes separate, where the prefix goes and how separable verbs behave in the Perfekt and with zu.',
    intro: '“Ich rufe dich morgen an.” – where did the verb go? German has many verbs whose prefix jumps to the end of the sentence. Once you know the pattern, they are easy.',
    body: `
<h2>The pattern</h2>
<div class="pattern">verb stem (position 2) + … + prefix (end)</div>
<div class="card"><p><b>anrufen</b> → Ich <b>rufe</b> dich morgen <b>an</b>.<br><b>aufstehen</b> → Ich <b>stehe</b> um sieben Uhr <b>auf</b>.<br><b>einkaufen</b> → Wir <b>kaufen</b> am Samstag <b>ein</b>.</p></div>

<h2>Which prefixes separate?</h2>
<table><thead><tr><th>Separable (stressed)</th><th>Never separable (unstressed)</th></tr></thead><tbody>
<tr><td>ab, an, auf, aus, bei, ein, mit, nach, vor, weg, zu, zurück</td><td>be, emp, ent, er, ge, miss, ver, zer</td></tr>
</tbody></table>
<p>The separable prefix carries the stress: <i><b>AN</b>rufen</i>. Inseparable prefixes are never stressed: <i>be<b>SU</b>chen</i>.</p>

<h2>When the verb stays together</h2>
<ul>
<li><b>Infinitive at the end</b>: <i>Ich muss morgen früh <b>aufstehen</b>.</i></li>
<li><b>Subordinate clauses</b>: <i>…, weil ich früh <b>aufstehe</b>.</i></li>
</ul>

<h2>Perfekt and zu</h2>
<p>The <i>ge-</i> and <i>zu</i> go between prefix and stem: <i>angerufen, aufgestanden, eingekauft</i>; <i>Ich habe keine Lust, <b>einzukaufen</b>.</i></p>

<h2>Prefixes that can be both</h2>
<p><i>über, um, durch, unter, wieder</i> can be separable or inseparable, with different meanings: <i>Die Fähre <b>setzt</b> uns <b>über</b></i> (ferries us across) vs. <i>Sie <b>übersetzt</b> den Text</i> (translates).</p>`,
    links: ['german/separable-verbs', 'german/separable-or-inseparable', 'german/prefixes-ver-zer-ent', 'german/zu-infinitive-and-um-zu', 'german/verb-in-position-2'],
    faq: [
      ['Is “besuchen” separable?', 'No. be- is an inseparable prefix: Ich besuche dich. Perfekt: Ich habe dich besucht (no ge-).'],
      ['Where does “zu” go with separable verbs?', 'Between prefix and stem: anzurufen, aufzustehen, einzukaufen.'],
    ],
  },
  {
    slug: 'english-conditionals', lang: 'english', topic: 'English grammar',
    title: 'English if-clauses: zero, first, second, third and mixed conditionals',
    description: 'All English conditionals in one place: forms, meanings, the “no will after if” rule and mixed conditionals – with a clear table and examples.',
    intro: 'Conditionals are sentences with “if”. English has four main types, and choosing the right one depends on one question: how real is the situation?',
    body: `
<h2>All types at a glance</h2>
<table><thead><tr><th>Type</th><th>If-clause</th><th>Main clause</th><th>Meaning</th></tr></thead><tbody>
<tr><td>Zero</td><td>present</td><td>present</td><td>always true: <i>If you heat ice, it melts.</i></td></tr>
<tr><td>First</td><td>present</td><td>will + verb</td><td>real future: <i>If it rains, I'll stay home.</i></td></tr>
<tr><td>Second</td><td>past</td><td>would + verb</td><td>unreal now: <i>If I had time, I would travel.</i></td></tr>
<tr><td>Third</td><td>past perfect</td><td>would have + participle</td><td>unreal past: <i>If I had known, I would have come.</i></td></tr>
</tbody></table>

<h2>Rule 1: no “will” after if</h2>
<p><span class="bad">If it will rain, …</span> → <span class="good">If it rains, …</span>. The same applies after <i>when, as soon as, unless</i>.</p>

<h2>Rule 2: “were” in the second conditional</h2>
<p>Formal English uses <i>were</i> for all persons: <i>If I <b>were</b> you, I would ask.</i> In speech, <i>If I was…</i> is common, but <i>If I were you</i> is fixed.</p>

<h2>Mixed conditionals</h2>
<p>Past condition, present result: <i>If I <b>had studied</b> medicine, I <b>would be</b> a doctor now.</i> Present condition, past result: <i>If I <b>were</b> braver, I <b>would have asked</b> her.</i></p>

<h2>Typical mistakes of German and Spanish speakers</h2>
<ul>
<li>Using <i>would</i> in both halves: <span class="bad">If I would have time…</span> → <span class="good">If I had time…</span></li>
<li>Copying the German Konjunktiv word order: <span class="bad">Had I time, I would come</span> is only possible in very formal inversion (<i>Had I known…</i>).</li>
</ul>`,
    links: ['english/first-conditional', 'english/second-conditional', 'english/third-conditional', 'english/mixed-conditionals', 'english/i-wish-and-if-only'],
    faq: [
      ['Can I use “will” after “if”?', 'Normally not: If it rains, we’ll stay. Exception: polite requests (If you will wait here…) and when will means “be willing to”.'],
      ['Is “if I was” wrong?', 'It is common in informal speech. “If I were” is preferred in writing and is fixed in “If I were you”.'],
    ],
  },
  {
    slug: 'gerund-or-infinitive', lang: 'english', topic: 'English grammar',
    title: 'Gerund or infinitive? “Enjoy doing” vs. “want to do” explained',
    description: 'Which English verbs take -ing and which take to + infinitive, verbs that change meaning (stop, remember, try) and a list of the most common verbs.',
    intro: '“I enjoy to swim” sounds wrong to native speakers, “I want swimming” too. Whether a verb is followed by -ing or by to + infinitive is mostly a matter of the first verb – but there are useful patterns.',
    body: `
<h2>Verbs + -ing (gerund)</h2>
<p><i>enjoy, finish, avoid, mind, suggest, keep, consider, miss, practise, can't stand, look forward to</i></p>
<div class="card"><p>I <b>enjoy cooking</b>. Would you <b>mind opening</b> the window? I'm <b>looking forward to seeing</b> you.</p></div>

<h2>Verbs + to + infinitive</h2>
<p><i>want, need, decide, hope, plan, promise, refuse, learn, agree, afford, manage, would like</i></p>
<div class="card"><p>I <b>want to learn</b> German. We <b>decided to stay</b>. She <b>managed to finish</b>.</p></div>
<p>A helpful pattern: verbs about the <b>future, plans and wishes</b> tend to take <i>to</i>; verbs about <b>experiences and activities</b> tend to take <i>-ing</i>.</p>

<h2>Both, with a change in meaning</h2>
<table><thead><tr><th>Verb</th><th>+ -ing</th><th>+ to</th></tr></thead><tbody>
<tr><td>stop</td><td>I stopped smoking. (quit)</td><td>I stopped to smoke. (paused in order to)</td></tr>
<tr><td>remember</td><td>I remember meeting her. (memory of the past)</td><td>Remember to call her. (don't forget)</td></tr>
<tr><td>try</td><td>Try restarting it. (experiment)</td><td>I tried to open it. (make an effort)</td></tr>
</tbody></table>

<h2>After prepositions: always -ing</h2>
<p><i>interested <b>in learning</b>, good <b>at cooking</b>, <b>before leaving</b>, <b>without saying</b></i>. Watch out for <i>to</i> as a preposition: <i>look forward <b>to seeing</b></i>, <i>get used <b>to living</b></i>.</p>`,
    links: ['english/enjoy-doing-want-to-do', 'english/gerund-or-infinitive-stop-remember-try', 'english/used-to-and-would', 'english/would-rather-had-better-it-s-time'],
    faq: [
      ['Is it “look forward to see” or “look forward to seeing”?', 'Look forward to seeing – here to is a preposition, so the -ing form follows.'],
      ['Does “like” take -ing or to?', 'Both are possible: I like swimming / I like to swim. “Would like” always takes to.'],
    ],
  },
  {
    slug: 'spanish-subjunctive', lang: 'spanish', topic: 'Spanish grammar',
    title: 'The Spanish subjunctive explained: when to use it (WEIRDO and more)',
    description: 'When Spanish needs the subjunctive: wishes, emotions, doubt, purpose and the future after cuando. Forms, triggers and the most common mistakes.',
    intro: 'The subjunctive (subjuntivo) is the Spanish mood for things that are not stated as facts: wishes, feelings, doubts and goals. It is used every day – “¡Que te vaya bien!” is already a subjunctive.',
    body: `
<h2>How to form the present subjunctive</h2>
<p>Take the <b>yo</b> form of the present, drop the -o and add the “opposite” endings: -ar verbs get -e, -er/-ir verbs get -a.</p>
<table><thead><tr><th>Infinitive</th><th>yo</th><th>Subjunctive</th></tr></thead><tbody>
<tr><td>hablar</td><td>hablo</td><td>hable, hables, hable…</td></tr>
<tr><td>comer</td><td>como</td><td>coma, comas, coma…</td></tr>
<tr><td>tener</td><td>tengo</td><td>tenga, tengas, tenga…</td></tr>
</tbody></table>

<h2>The triggers (WEIRDO)</h2>
<ul>
<li><b>W</b>ishes: <i>Quiero que <b>vengas</b>.</i></li>
<li><b>E</b>motions: <i>Me alegra que <b>estés</b> aquí.</i></li>
<li><b>I</b>mpersonal expressions: <i>Es importante que <b>duermas</b>.</i></li>
<li><b>R</b>ecommendations: <i>Te recomiendo que <b>leas</b> esto.</i></li>
<li><b>D</b>oubt and denial: <i>No creo que <b>sea</b> verdad.</i></li>
<li><b>O</b>jalá: <i>Ojalá <b>haga</b> sol mañana.</i></li>
</ul>
<div class="card tip"><span class="ico">💡</span><p>Key condition: usually two different subjects. Same subject → infinitive: <i>Quiero <b>ir</b></i> but <i>Quiero que <b>vayas</b></i>.</p></div>

<h2>Purpose and future time</h2>
<ul>
<li><b>para que</b> always takes the subjunctive: <i>Te lo explico para que lo <b>entiendas</b>.</i></li>
<li><b>cuando</b> + future idea → subjunctive: <i>Cuando <b>llegues</b>, llámame.</i> (But for habits: <i>Cuando llego, como.</i>)</li>
</ul>

<h2>Creo que vs. no creo que</h2>
<p>Belief states a fact → indicative: <i>Creo que <b>es</b> verdad.</i> Negated belief expresses doubt → subjunctive: <i>No creo que <b>sea</b> verdad.</i></p>`,
    links: ['spanish/subjuntivo-after-querer-que', 'spanish/ojala-subjunctive', 'spanish/para-que-subjunctive', 'spanish/subjunctive-after-feelings', 'spanish/doubt-dudo-que-no-creo-que', 'spanish/cuando-subjunctive-for-the-future'],
    faq: [
      ['Is it “cuando llegas” or “cuando llegues”?', 'For the future: cuando llegues. For a habit or general truth: cuando llegas.'],
      ['Does “ojalá” always take the subjunctive?', 'Yes: Ojalá venga (present) or Ojalá viniera (less likely / unreal).'],
    ],
  },
  {
    slug: 'french-subjunctive', lang: 'french', topic: 'French grammar',
    title: 'The French subjunctive (subjonctif): when you need it and how to form it',
    description: 'Il faut que, bien que, pour que: when French uses the subjonctif, how to form it from the ils-form, irregular verbs and common traps.',
    intro: 'The subjonctif is not a rare literary form – French speakers use it daily after “il faut que”. It appears after expressions of necessity, wishes, emotions and doubt, and after some conjunctions.',
    body: `
<h2>Formation</h2>
<p>Take the <b>ils</b> form of the present, remove -ent, add <i>-e, -es, -e, -ions, -iez, -ent</i>: <i>ils finissent → que je finisse</i>.</p>
<p>Important irregular verbs: <i>être → que je sois, avoir → que j'aie, aller → que j'aille, faire → que je fasse, pouvoir → que je puisse, savoir → que je sache, vouloir → que je veuille</i>.</p>

<h2>When to use it</h2>
<ul>
<li><b>Necessity</b>: <i>Il faut que tu <b>viennes</b>.</i></li>
<li><b>Wishes and will</b>: <i>Je veux que tu <b>sois</b> heureux.</i></li>
<li><b>Emotions</b>: <i>Je suis content que tu <b>sois</b> là.</i></li>
<li><b>Doubt</b>: <i>Je doute qu'il <b>vienne</b>.</i></li>
<li><b>Conjunctions</b>: <i>bien que, pour que, avant que, à condition que, sans que</i>.</li>
</ul>

<h2>The trap: espérer and penser</h2>
<p><i>J'espère que tu <b>viendras</b></i> – espérer takes the <b>indicative</b>. <i>Je pense qu'il <b>a</b> raison</i> – indicative; but negated: <i>Je ne pense pas qu'il <b>ait</b> raison</i> – subjunctive.</p>

<h2>Après que: indicative!</h2>
<p>Officially <i>après que</i> takes the indicative (<i>après qu'il est parti</i>), while <i>avant que</i> takes the subjunctive (<i>avant qu'il parte</i>). Many native speakers use the subjunctive after <i>après que</i> too.</p>`,
    links: ['french/subjonctif-after-il-faut-que', 'french/subjonctif-after-feelings-and-doubt', 'french/subjunctive-after-conjunctions', 'french/subjonctif-passe', 'french/choosing-mood-with-avant-que-and-apres-que', 'french/bien-que-malgre-pourtant'],
    faq: [
      ['Does “espérer que” take the subjunctive?', 'No, espérer que takes the indicative: J’espère qu’il viendra.'],
      ['Is the subjunctive used in spoken French?', 'Yes, every day – especially after il faut que, vouloir que and bien que.'],
    ],
  },
  {
    slug: 'italian-congiuntivo', lang: 'italian', topic: 'Italian grammar',
    title: 'Italian congiuntivo: when to use the subjunctive after penso che',
    description: 'Penso che sia or penso che è? When Italian uses the congiuntivo, how to form it and which conjunctions trigger it – clear rules and examples.',
    intro: 'In Italian, opinions are not facts – grammatically speaking. That is why “Penso che sia vero” uses the congiuntivo. Here is when you need it and how it works.',
    body: `
<h2>Main uses</h2>
<ul>
<li><b>Opinion</b>: <i>Penso che <b>sia</b> una buona idea. Credo che <b>abbia</b> ragione.</i></li>
<li><b>Wish and will</b>: <i>Voglio che tu <b>venga</b>.</i></li>
<li><b>Emotion and doubt</b>: <i>Sono contento che tu <b>sia</b> qui. Dubito che <b>arrivi</b> in tempo.</i></li>
<li><b>Impersonal expressions</b>: <i>È importante che tu <b>dorma</b>.</i></li>
<li><b>Conjunctions</b>: <i>benché, sebbene, affinché, prima che, a meno che, purché</i>.</li>
</ul>

<h2>Present congiuntivo</h2>
<table><thead><tr><th></th><th>parlare</th><th>prendere / dormire</th></tr></thead><tbody>
<tr><td>io, tu, lui/lei</td><td>parli</td><td>prenda / dorma</td></tr>
<tr><td>noi</td><td>parliamo</td><td>prendiamo / dormiamo</td></tr>
<tr><td>voi</td><td>parliate</td><td>prendiate / dormiate</td></tr>
<tr><td>loro</td><td>parlino</td><td>prendano / dormano</td></tr>
</tbody></table>
<p>The three singular forms are identical, so Italians often add the pronoun: <i>che <b>tu</b> parli</i>.</p>

<h2>Is the congiuntivo dying out?</h2>
<p>In casual speech you will hear <i>penso che è</i>, but the congiuntivo is still expected in writing, at work and in exams. Learning it makes your Italian sound educated.</p>

<h2>Congiuntivo imperfetto</h2>
<p>For unreal conditions: <i>Se <b>avessi</b> tempo, viaggerei.</i> – If I had time, I would travel.</p>`,
    links: ['italian/congiuntivo-after-penso-che', 'italian/congiuntivo-after-conjunctions', 'italian/imperfect-subjunctive', 'italian/congiuntivo-passato', 'italian/if-clauses', 'italian/benche-sebbene-nonostante'],
    faq: [
      ['“Penso che è” or “penso che sia”?', 'Penso che sia is the standard form. Penso che è is heard informally but considered a mistake in writing.'],
      ['Does “sperare che” take the congiuntivo?', 'Yes, in Italian: Spero che tu stia bene. (Unlike French espérer.)'],
    ],
  },
  {
    slug: 'russian-verbs-of-motion', lang: 'russian', topic: 'Russian grammar',
    title: 'Russian verbs of motion: идти or ходить, ехать or ездить?',
    description: 'The difference between unidirectional and multidirectional verbs of motion in Russian, walking vs. going by transport, and prefixes like при-, у-, вы-.',
    intro: 'Russian has two verbs for “to go” on foot and two by transport – plus prefixes. It looks complicated, but it follows two simple questions: on foot or by vehicle, and one direction or not?',
    body: `
<h2>Question 1: on foot or by vehicle?</h2>
<ul>
<li><b>идти / ходить</b> – on foot</li>
<li><b>ехать / ездить</b> – by car, bus, train, bike</li>
</ul>
<p><i>Я иду в магазин</i> (on foot) – <i>Я еду в Москву</i> (by train/car). Russian always specifies.</p>

<h2>Question 2: one direction or not?</h2>
<table><thead><tr><th></th><th>One direction, now</th><th>Habit, round trip, no direction</th></tr></thead><tbody>
<tr><td>on foot</td><td>идти: <i>Я иду домой.</i></td><td>ходить: <i>Я хожу в спортзал.</i></td></tr>
<tr><td>by vehicle</td><td>ехать: <i>Мы едем на дачу.</i></td><td>ездить: <i>Мы ездим на дачу каждое лето.</i></td></tr>
</tbody></table>
<p>Past round trip: <i>Вчера я <b>ходил</b> в кино</i> – I went to the cinema (and came back).</p>

<h2>Other pairs</h2>
<p><i>лететь/летать</i> (fly), <i>бежать/бегать</i> (run), <i>плыть/плавать</i> (swim, sail), <i>нести/носить</i> (carry), <i>вести/водить</i> (lead), <i>везти/возить</i> (transport).</p>

<h2>Prefixes add direction</h2>
<table><thead><tr><th>Prefix</th><th>Meaning</th><th>Example</th></tr></thead><tbody>
<tr><td>при-</td><td>arrive</td><td>Он пришёл домой.</td></tr>
<tr><td>у-</td><td>leave</td><td>Она ушла на работу.</td></tr>
<tr><td>вы-</td><td>go out</td><td>Я вышел из дома.</td></tr>
<tr><td>в(о)-</td><td>go in</td><td>Он вошёл в комнату.</td></tr>
<tr><td>пере-</td><td>cross</td><td>Мы перешли улицу.</td></tr>
</tbody></table>
<p>With prefixes, the unidirectional verb becomes perfective (<i>прийти</i>) and the multidirectional one imperfective (<i>приходить</i>).</p>`,
    links: ['russian/idti-and-ekhat', 'russian/verbs-of-motion-round-trips', 'russian/verbs-of-motion-with-prefixes', 'russian/nesti-and-nosit-carrying', 'russian/gde-kuda-otkuda', 'russian/aspect'],
    faq: [
      ['What is the difference between идти and ходить?', 'идти is one direction at one time (I am going now); ходить is habitual, round trips or movement without a direction.'],
      ['How do you say “I went to Moscow last year”?', 'Я ездил в Москву в прошлом году – a round trip by vehicle.'],
    ],
  },
  {
    slug: 'swiss-german-phrases', lang: 'swiss-german', topic: 'Swiss German',
    title: '30 Swiss German phrases you will hear every day in Zurich',
    description: 'Grüezi, Merci vilmal, En Guete: the most useful Swiss German phrases for greetings, shopping, work and small talk – with Standard German and English.',
    intro: 'You don\'t need to speak Swiss German to live in Zurich – but knowing these phrases makes everyday life friendlier and helps you understand what people say.',
    body: `
<h2>Greetings and goodbyes</h2>
<table><thead><tr><th>Swiss German</th><th>Standard German</th><th>English</th></tr></thead><tbody>
<tr><td>Grüezi (mitenand)</td><td>Guten Tag (zusammen)</td><td>Hello (everyone) – formal</td></tr>
<tr><td>Hoi / Sali</td><td>Hallo</td><td>Hi</td></tr>
<tr><td>Uf Widerluege</td><td>Auf Wiedersehen</td><td>Goodbye</td></tr>
<tr><td>Tschüss / Ciao zäme</td><td>Tschüss zusammen</td><td>Bye all</td></tr>
<tr><td>Schöne Tag no!</td><td>Noch einen schönen Tag!</td><td>Have a nice day!</td></tr>
<tr><td>Wie gaht's?</td><td>Wie geht's?</td><td>How are you?</td></tr>
</tbody></table>

<h2>Politeness</h2>
<table><tbody>
<tr><td>Merci (vilmal)</td><td>Danke (vielmals)</td><td>Thank you (very much)</td></tr>
<tr><td>Bitte gern</td><td>Gern geschehen</td><td>You're welcome</td></tr>
<tr><td>Exgüsi</td><td>Entschuldigung</td><td>Excuse me</td></tr>
<tr><td>Isch guet</td><td>Ist gut / Kein Problem</td><td>It's fine</td></tr>
</tbody></table>

<h2>Eating and drinking</h2>
<table><tbody>
<tr><td>En Guete!</td><td>Guten Appetit!</td><td>Enjoy your meal!</td></tr>
<tr><td>Proscht! / Zum Wohl!</td><td>Prost!</td><td>Cheers!</td></tr>
<tr><td>Ich hett gern es Kafi.</td><td>Ich hätte gern einen Kaffee.</td><td>I'd like a coffee.</td></tr>
<tr><td>Zahle, bitte.</td><td>Zahlen, bitte.</td><td>The bill, please.</td></tr>
<tr><td>Znüni / Zvieri</td><td>Snack um 9 / um 16 Uhr</td><td>morning / afternoon snack</td></tr>
</tbody></table>

<h2>At work and in small talk</h2>
<table><tbody>
<tr><td>Ich gang go schaffe.</td><td>Ich gehe arbeiten.</td><td>I'm off to work.</td></tr>
<tr><td>Hesch Ziit?</td><td>Hast du Zeit?</td><td>Do you have time?</td></tr>
<tr><td>Gell?</td><td>Nicht wahr?</td><td>Right?</td></tr>
<tr><td>Läck mir!</td><td>Wow! / Krass!</td><td>Wow!</td></tr>
<tr><td>Es isch mer glich.</td><td>Es ist mir egal.</td><td>I don't mind.</td></tr>
<tr><td>Ich verstah nöd.</td><td>Ich verstehe nicht.</td><td>I don't understand.</td></tr>
</tbody></table>

<h2>Shopping and getting around</h2>
<table><tbody>
<tr><td>Go poschte</td><td>Einkaufen gehen</td><td>Go shopping</td></tr>
<tr><td>s Velo</td><td>das Fahrrad</td><td>the bike</td></tr>
<tr><td>s Tram</td><td>die Straßenbahn</td><td>the tram</td></tr>
<tr><td>de Bahnhof / HB</td><td>der Hauptbahnhof</td><td>main station</td></tr>
<tr><td>Wie vill choschtet das?</td><td>Wie viel kostet das?</td><td>How much is this?</td></tr>
</tbody></table>`,
    links: ['swiss-german/gruezi-and-hoi', 'swiss-german/guete-morge-en-guete-greetings-through-the-day', 'swiss-german/im-restaurant-ordering-and-paying', 'swiss-german/gell-oder-abe-little-words-in-conversation', 'swiss-german/poschte-grilliere-parkiere-swiss-verbs', 'swiss-german/franke-rappe-stutz-money'],
    faq: [
      ['How do you say hello in Swiss German?', 'Grüezi (formal, to strangers) or Hoi / Sali (informal, to friends).'],
      ['What does “En Guete” mean?', 'Enjoy your meal – Swiss people say it to everyone at the table before eating.'],
    ],
  },
  {
    slug: 'english-phrasal-verbs', lang: 'english', topic: 'English grammar',
    title: 'English phrasal verbs: how to learn them and where the object goes',
    description: 'Why phrasal verbs are hard, separable vs. inseparable (turn it off vs. look after it), and the 25 most useful phrasal verbs for everyday English.',
    intro: 'Phrasal verbs like “give up”, “look after” and “turn down” are everywhere in spoken English. Their meaning is often not obvious – but their grammar follows clear rules.',
    body: `
<h2>Separable or not?</h2>
<ul>
<li><b>Separable</b>: the object can go between verb and particle – and a pronoun <b>must</b>: <i>Turn off the light / Turn the light off / Turn <b>it</b> off</i> (not <span class="bad">turn off it</span>).</li>
<li><b>Inseparable</b>: the object always comes after: <i>Look after the kids / Look after <b>them</b>.</i></li>
<li><b>No object</b>: <i>The plane took off. Prices went up.</i></li>
</ul>

<h2>25 phrasal verbs you need</h2>
<table><thead><tr><th>Phrasal verb</th><th>Meaning</th></tr></thead><tbody>
<tr><td>find out</td><td>discover</td></tr><tr><td>give up</td><td>stop trying / quit</td></tr>
<tr><td>look for</td><td>search</td></tr><tr><td>look after</td><td>take care of</td></tr>
<tr><td>look forward to</td><td>be excited about</td></tr><tr><td>get up</td><td>leave bed</td></tr>
<tr><td>turn on / off</td><td>switch on / off</td></tr><tr><td>pick up</td><td>collect, lift</td></tr>
<tr><td>put off</td><td>postpone</td></tr><tr><td>carry on</td><td>continue</td></tr>
<tr><td>come up with</td><td>think of (an idea)</td></tr><tr><td>run out of</td><td>have none left</td></tr>
<tr><td>get on with</td><td>have a good relationship</td></tr><tr><td>set up</td><td>start, organise</td></tr>
<tr><td>take off</td><td>remove; leave the ground</td></tr><tr><td>call back</td><td>return a call</td></tr>
<tr><td>fill in</td><td>complete (a form)</td></tr><tr><td>work out</td><td>solve; exercise</td></tr>
<tr><td>break down</td><td>stop working</td></tr><tr><td>go on</td><td>continue; happen</td></tr>
<tr><td>figure out</td><td>understand</td></tr><tr><td>show up</td><td>arrive</td></tr>
<tr><td>bring up</td><td>mention; raise a child</td></tr><tr><td>turn down</td><td>refuse; lower volume</td></tr>
<tr><td>check in / out</td><td>register / leave (hotel)</td></tr>
</tbody></table>

<h2>How to learn them</h2>
<p>Never learn phrasal verbs as lists of particles. Learn them in context and in sentences: <i>We ran out of milk. Can you pick me up at eight?</i> Group them by topic (travel, work, relationships) rather than by verb.</p>`,
    links: ['english/phrasal-verbs-separable-or-not', 'english/collocations-make-do-take', 'english/idioms-and-their-register', 'english/spoken-discourse-markers'],
    faq: [
      ['Is it “turn off it” or “turn it off”?', 'Turn it off. With separable phrasal verbs a pronoun must go between verb and particle.'],
      ['How many phrasal verbs are there?', 'Thousands, but a few hundred cover most everyday English.'],
    ],
  },
];
