/** Weitere Artikel auf Deutsch, Russisch und Spanisch (Runde 3), siehe build-articles.cjs. */
module.exports = [
  // ── Deutsch ────────────────────────────────────────────────────────────
  {
    locale: 'de', slug: 'if-saetze-englisch', group: 'english-conditionals', lang: 'english', topic: 'Englische Grammatik',
    title: 'If-Sätze im Englischen: Typ 1, 2, 3 und gemischte Bedingungssätze',
    description: 'Alle englischen if-Sätze auf einen Blick: Zeitformen, Bedeutung, die Regel „kein will nach if“ und die typischen Fehler von Deutschsprachigen.',
    intro: 'If-Sätze (conditional sentences) gehören zu den wichtigsten Themen im Englischunterricht. Mit einer einzigen Frage wählst du den richtigen Typ: Wie wahrscheinlich ist die Situation?',
    body: `
<h2>Die Typen im Überblick</h2>
<table><thead><tr><th>Typ</th><th>if-Satz</th><th>Hauptsatz</th><th>Bedeutung</th></tr></thead><tbody>
<tr><td>0</td><td>Present</td><td>Present</td><td>immer wahr: <i>If you heat ice, it melts.</i></td></tr>
<tr><td>1</td><td>Present</td><td>will + Verb</td><td>realistisch: <i>If it rains, I'll stay home.</i></td></tr>
<tr><td>2</td><td>Past</td><td>would + Verb</td><td>unwahrscheinlich/irreal jetzt: <i>If I had time, I would travel.</i></td></tr>
<tr><td>3</td><td>Past Perfect</td><td>would have + Partizip</td><td>irreal in der Vergangenheit: <i>If I had known, I would have come.</i></td></tr>
</tbody></table>

<h2>Regel 1: Kein „will“ und kein „would“ im if-Satz</h2>
<p>Der häufigste Fehler von Deutschsprachigen: <span class="bad">If I would have time, …</span> – weil wir im Deutschen „Wenn ich Zeit hätte“ oder umgangssprachlich „wenn ich Zeit haben würde“ sagen. Richtig: <span class="good">If I had time, I would …</span></p>
<div class="card tip"><span class="ico">💡</span><p>Merksatz: <b>„If-Sätze sind would-los.“</b> Das <i>would</i> gehört nur in den Hauptsatz.</p></div>

<h2>Regel 2: „If I were you“</h2>
<p>Im Typ 2 steht für alle Personen gern <i>were</i>: <i>If I <b>were</b> you, I would ask.</i> „If I was …“ hört man in der Umgangssprache, <i>If I were you</i> ist aber fest.</p>

<h2>Gemischte if-Sätze</h2>
<p>Bedingung in der Vergangenheit, Folge jetzt: <i>If I <b>had studied</b> medicine, I <b>would be</b> a doctor now.</i> – Hätte ich Medizin studiert, wäre ich jetzt Ärztin.</p>

<h2>Wenn = if oder when?</h2>
<p>Deutsch „wenn“ hat zwei Übersetzungen: <b>if</b> (falls, Bedingung) und <b>when</b> (sobald, sicher): <i>When I get home, I'll call you</i> – ich komme sicher nach Hause.</p>`,
    links: ['english/first-conditional', 'english/second-conditional', 'english/third-conditional', 'english/mixed-conditionals', 'english/i-wish-and-if-only'],
    faq: [
      ['Darf man „would“ im if-Satz benutzen?', 'Normalerweise nicht. Ausnahme: höfliche Bitten wie „If you would follow me…“.'],
      ['Wann nimmt man „when“ statt „if“?', 'when, wenn etwas sicher passiert (sobald); if, wenn es nur möglich ist (falls).'],
    ],
  },
  {
    locale: 'de', slug: 'gerund-oder-infinitiv', group: 'gerund-or-infinitive', lang: 'english', topic: 'Englische Grammatik',
    title: 'Gerund oder Infinitiv im Englischen? „enjoy doing“ vs. „want to do“',
    description: 'Welche englischen Verben -ing und welche to + Infinitiv brauchen, Verben mit Bedeutungsunterschied (stop, remember, try) und eine Liste der wichtigsten Verben.',
    intro: '„I enjoy to swim“ klingt für Muttersprachler falsch, „I want swimming“ auch. Ob nach einem Verb -ing oder to + Infinitiv folgt, hängt vom ersten Verb ab – aber es gibt hilfreiche Muster.',
    body: `
<h2>Verben mit -ing (Gerund)</h2>
<p><i>enjoy, finish, avoid, mind, suggest, keep, miss, practise, can't stand, look forward to</i></p>
<div class="card"><p>I <b>enjoy cooking</b>. Would you <b>mind opening</b> the window? I'm <b>looking forward to seeing</b> you.</p></div>

<h2>Verben mit to + Infinitiv</h2>
<p><i>want, need, decide, hope, plan, promise, refuse, learn, agree, afford, manage, would like</i></p>
<div class="card"><p>I <b>want to learn</b> Spanish. We <b>decided to stay</b>.</p></div>
<p>Faustregel: Verben über <b>Pläne, Wünsche und Zukunft</b> nehmen eher <i>to</i>; Verben über <b>Tätigkeiten und Erfahrungen</b> eher <i>-ing</i>.</p>

<h2>Beides möglich – mit anderer Bedeutung</h2>
<table><thead><tr><th>Verb</th><th>+ -ing</th><th>+ to</th></tr></thead><tbody>
<tr><td>stop</td><td>I stopped smoking. (aufgehört)</td><td>I stopped to smoke. (angehalten, um zu rauchen)</td></tr>
<tr><td>remember</td><td>I remember meeting her. (sich erinnern)</td><td>Remember to call her. (daran denken)</td></tr>
<tr><td>try</td><td>Try restarting it. (ausprobieren)</td><td>I tried to open it. (versuchen)</td></tr>
</tbody></table>

<h2>Nach Präpositionen immer -ing</h2>
<p><i>interested <b>in learning</b>, good <b>at cooking</b>, <b>before leaving</b></i>. Achtung: In <i>look forward <b>to seeing</b></i> und <i>get used <b>to living</b></i> ist <i>to</i> eine Präposition.</p>`,
    links: ['english/enjoy-doing-want-to-do', 'english/gerund-or-infinitive-stop-remember-try', 'english/used-to-and-would'],
    faq: [
      ['Heißt es „look forward to see“ oder „to seeing“?', 'look forward to seeing – to ist hier eine Präposition, deshalb folgt die -ing-Form.'],
      ['Was ist ein Gerund?', 'Die -ing-Form eines Verbs, die wie ein Nomen verwendet wird: Swimming is fun.'],
    ],
  },
  {
    locale: 'de', slug: 'subjuntivo-spanisch', group: 'spanish-subjunctive', lang: 'spanish', topic: 'Spanische Grammatik',
    title: 'Subjuntivo im Spanischen: wann du ihn brauchst – einfach erklärt',
    description: 'Wünsche, Gefühle, Zweifel, Zweck und cuando: Wann Spanisch den Subjuntivo verlangt, wie du ihn bildest und welche Fehler Deutschsprachige machen.',
    intro: 'Der Subjuntivo ist für Deutschsprachige das große Angstthema im Spanischen. Dabei steckt eine klare Logik dahinter: Er steht bei allem, was nicht als Tatsache behauptet wird.',
    body: `
<h2>So bildest du den Presente de subjuntivo</h2>
<p>Nimm die <b>yo</b>-Form, streiche das -o und hänge die „vertauschten“ Endungen an: -ar-Verben bekommen -e, -er/-ir-Verben -a.</p>
<table><thead><tr><th>Infinitiv</th><th>yo</th><th>Subjuntivo</th></tr></thead><tbody>
<tr><td>hablar</td><td>hablo</td><td>hable, hables, hable …</td></tr>
<tr><td>comer</td><td>como</td><td>coma, comas, coma …</td></tr>
<tr><td>tener</td><td>tengo</td><td>tenga, tengas, tenga …</td></tr>
</tbody></table>

<h2>Wann steht der Subjuntivo?</h2>
<ul>
<li><b>Wünsche:</b> <i>Quiero que <b>vengas</b>.</i> – Ich will, dass du kommst.</li>
<li><b>Gefühle:</b> <i>Me alegra que <b>estés</b> aquí.</i></li>
<li><b>Empfehlungen:</b> <i>Te recomiendo que <b>leas</b> esto.</i></li>
<li><b>Zweifel:</b> <i>No creo que <b>sea</b> verdad.</i></li>
<li><b>Ojalá:</b> <i>Ojalá <b>haga</b> sol mañana.</i> – Hoffentlich ist morgen schönes Wetter.</li>
<li><b>para que:</b> <i>Te lo explico para que lo <b>entiendas</b>.</i></li>
</ul>
<div class="card tip"><span class="ico">💡</span><p>Meist zwei verschiedene Subjekte. Gleiches Subjekt → Infinitiv: <i>Quiero <b>ir</b></i>, aber <i>Quiero que <b>vayas</b></i>.</p></div>

<h2>Die cuando-Falle</h2>
<p>Bei Zukunft steht nach <i>cuando</i> der Subjuntivo – anders als im Deutschen: <i>Cuando <b>llegues</b>, llámame.</i> – Wenn du ankommst, ruf mich an. Bei Gewohnheiten der Indikativ: <i>Cuando llego a casa, ceno.</i></p>

<h2>Creo que vs. no creo que</h2>
<p><i>Creo que <b>es</b> verdad</i> (Indikativ) – <i>No creo que <b>sea</b> verdad</i> (Subjuntivo).</p>`,
    links: ['spanish/subjuntivo-after-querer-que', 'spanish/ojala-subjunctive', 'spanish/para-que-subjunctive', 'spanish/subjunctive-after-feelings', 'spanish/cuando-subjunctive-for-the-future'],
    faq: [
      ['Gibt es den Subjuntivo im Deutschen?', 'Nicht als feste Entsprechung. Der deutsche Konjunktiv hat andere Aufgaben; deshalb muss man die Auslöser des Subjuntivo gezielt lernen.'],
      ['Heißt es „cuando llegas“ oder „cuando llegues“?', 'Für die Zukunft: cuando llegues. Für Gewohnheiten: cuando llegas.'],
    ],
  },
  {
    locale: 'de', slug: 'phrasal-verbs-englisch', group: 'english-phrasal-verbs', lang: 'english', topic: 'Englische Grammatik',
    title: 'Phrasal Verbs lernen: die 25 wichtigsten und wo das Objekt hinkommt',
    description: 'Phrasal Verbs wie give up, look after und turn down: trennbar oder nicht, die 25 wichtigsten mit deutscher Bedeutung und wie du sie dir merkst.',
    intro: 'Phrasal Verbs sind überall im gesprochenen Englisch – und für Deutschsprachige zum Glück gar nicht so fremd: Sie funktionieren ähnlich wie unsere trennbaren Verben (anrufen → ruf mich an).',
    body: `
<h2>Trennbar oder nicht?</h2>
<ul>
<li><b>Trennbar:</b> Das Objekt kann dazwischen – ein Pronomen <b>muss</b> dazwischen: <i>Turn <b>it</b> off</i> (nicht <span class="bad">turn off it</span>).</li>
<li><b>Untrennbar:</b> Das Objekt steht immer danach: <i>Look after <b>them</b>.</i></li>
<li><b>Ohne Objekt:</b> <i>The plane took off.</i></li>
</ul>

<h2>Die 25 wichtigsten</h2>
<table><thead><tr><th>Phrasal Verb</th><th>Deutsch</th></tr></thead><tbody>
<tr><td>find out</td><td>herausfinden</td></tr><tr><td>give up</td><td>aufgeben</td></tr>
<tr><td>look for</td><td>suchen</td></tr><tr><td>look after</td><td>sich kümmern um</td></tr>
<tr><td>look forward to</td><td>sich freuen auf</td></tr><tr><td>get up</td><td>aufstehen</td></tr>
<tr><td>turn on / off</td><td>einschalten / ausschalten</td></tr><tr><td>pick up</td><td>abholen, aufheben</td></tr>
<tr><td>put off</td><td>verschieben</td></tr><tr><td>carry on</td><td>weitermachen</td></tr>
<tr><td>come up with</td><td>sich ausdenken</td></tr><tr><td>run out of</td><td>(etwas) ausgehen</td></tr>
<tr><td>get on with</td><td>sich verstehen mit</td></tr><tr><td>set up</td><td>einrichten, gründen</td></tr>
<tr><td>take off</td><td>ausziehen; abheben</td></tr><tr><td>call back</td><td>zurückrufen</td></tr>
<tr><td>fill in</td><td>ausfüllen</td></tr><tr><td>work out</td><td>lösen; trainieren</td></tr>
<tr><td>break down</td><td>kaputtgehen</td></tr><tr><td>go on</td><td>weitergehen; los sein</td></tr>
<tr><td>figure out</td><td>verstehen, herausfinden</td></tr><tr><td>show up</td><td>auftauchen</td></tr>
<tr><td>bring up</td><td>ansprechen; großziehen</td></tr><tr><td>turn down</td><td>ablehnen; leiser stellen</td></tr>
<tr><td>check in / out</td><td>einchecken / auschecken</td></tr>
</tbody></table>

<h2>So bleiben sie hängen</h2>
<p>Lerne Phrasal Verbs nie als Partikel-Listen, sondern in Sätzen und nach Themen: <i>We ran out of milk. Can you pick me up at eight?</i></p>`,
    links: ['english/phrasal-verbs-separable-or-not', 'english/collocations-make-do-take', 'english/idioms-and-their-register'],
    faq: [
      ['Heißt es „turn off it“ oder „turn it off“?', 'turn it off – bei trennbaren Phrasal Verbs steht ein Pronomen immer zwischen Verb und Partikel.'],
      ['Sind Phrasal Verbs umgangssprachlich?', 'Viele sind neutral und sehr häufig. In formellen Texten gibt es oft ein lateinisches Gegenstück: put off – postpone.'],
    ],
  },
  // ── Русский ────────────────────────────────────────────────────────────
  {
    locale: 'ru', slug: 'perfekt-haben-ili-sein', group: 'perfekt-haben-or-sein', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Perfekt в немецком: haben или sein? Простое правило',
    description: 'Как образуется прошедшее время Perfekt, когда нужен sein, а когда haben, список частых глаголов и особенности юга Германии, Австрии и Швейцарии.',
    intro: 'Perfekt – главное прошедшее время в разговорном немецком. Оно состоит из вспомогательного глагола (haben или sein) и причастия. Выбрать вспомогательный глагол проще, чем кажется.',
    body: `
<h2>Как строится Perfekt</h2>
<div class="pattern">haben / sein (на 2-м месте) + … + Partizip II (в конце)</div>
<div class="card"><p>Ich <b>habe</b> Pizza <b>gegessen</b>. – Я ел пиццу.<br>Wir <b>sind</b> nach Rom <b>geflogen</b>. – Мы летали в Рим.</p></div>

<h2>Правило: sein – для движения и изменения</h2>
<ul>
<li><b>Перемещение</b> из пункта A в пункт B: gehen, fahren, fliegen, kommen, laufen</li>
<li><b>Изменение состояния</b>: aufwachen (проснуться), einschlafen (уснуть), sterben, werden</li>
<li>Особые глаголы: <b>sein, bleiben, passieren</b></li>
</ul>
<p>Все остальные глаголы – а это большинство – образуют Perfekt с <b>haben</b>, включая все возвратные: <i>Ich habe mich gefreut.</i></p>

<h2>Частые глаголы с sein</h2>
<table><thead><tr><th>Глагол</th><th>Perfekt</th></tr></thead><tbody>
<tr><td>gehen – идти</td><td>ist gegangen</td></tr><tr><td>kommen – приходить</td><td>ist gekommen</td></tr>
<tr><td>fahren – ехать</td><td>ist gefahren</td></tr><tr><td>bleiben – оставаться</td><td>ist geblieben</td></tr>
<tr><td>werden – становиться</td><td>ist geworden</td></tr><tr><td>aufstehen – вставать</td><td>ist aufgestanden</td></tr>
</tbody></table>

<h2>Тонкости</h2>
<p><b>Один глагол – два вспомогательных:</b> <i>Ich bin nach Köln gefahren</i> (я ездил), но <i>Ich habe das Auto gefahren</i> (я вёл машину – есть дополнение).</p>
<p><b>Региональные различия:</b> на юге Германии, в Австрии и Швейцарии <i>sitzen, liegen, stehen</i> употребляются с sein: <i>Ich bin gesessen.</i> На севере – с haben. Оба варианта правильные.</p>

<h2>Perfekt или Präteritum?</h2>
<p>В разговоре немцы почти всегда используют Perfekt. Präteritum – в письменной речи, а в устной – для <i>war, hatte</i> и модальных глаголов (<i>konnte, musste</i>).</p>`,
    links: ['german/perfekt-with-haben', 'german/perfekt-with-sein', 'german/war-and-hatte', 'german/plusquamperfekt', 'german/modal-verbs-in-the-past'],
    faq: [
      ['Когда в Perfekt нужен sein?', 'С глаголами перемещения, изменения состояния и с sein, bleiben, passieren.'],
      ['Как сказать «я был» по-немецки?', 'В разговоре чаще всего «ich war» (Präteritum), хотя «ich bin gewesen» тоже правильно.'],
    ],
  },
  {
    locale: 'ru', slug: 'modalnye-glagoly-v-nemetskom', group: 'german-modal-verbs', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Модальные глаголы в немецком: können, müssen, dürfen, sollen, wollen, mögen',
    description: 'Шесть модальных глаголов немецкого языка: значения, спряжение, порядок слов и ловушка «müssen nicht» – понятно для русскоговорящих.',
    intro: 'С помощью шести модальных глаголов можно выразить умение, разрешение, необходимость, желание и совет. И все они работают в предложении одинаково.',
    body: `
<h2>Значения</h2>
<table><thead><tr><th>Глагол</th><th>Значение</th><th>Пример</th></tr></thead><tbody>
<tr><td>können</td><td>мочь, уметь</td><td>Ich kann schwimmen.</td></tr>
<tr><td>müssen</td><td>быть должным, надо</td><td>Ich muss arbeiten.</td></tr>
<tr><td>dürfen</td><td>можно, разрешено</td><td>Hier darf man parken.</td></tr>
<tr><td>sollen</td><td>следует, должен (по чужой воле)</td><td>Du sollst mehr schlafen.</td></tr>
<tr><td>wollen</td><td>хотеть</td><td>Wir wollen reisen.</td></tr>
<tr><td>möchten</td><td>хотел бы</td><td>Ich möchte einen Tee.</td></tr>
</tbody></table>

<h2>Порядок слов: модальный глагол на 2-м месте, инфинитив в конце</h2>
<div class="card"><p>Ich <b>muss</b> heute lange <b>arbeiten</b>. – Сегодня мне надо долго работать.<br><b>Kannst</b> du mir morgen <b>helfen</b>? – Ты можешь мне завтра помочь?</p></div>

<h2>Спряжение</h2>
<p>В единственном числе модальные глаголы меняют гласную, а у <i>ich</i> и <i>er/sie/es</i> нет окончания: ich kann, du kannst, er kann – wir können, ihr könnt, sie können.</p>

<h2>Главная ловушка: müssen nicht</h2>
<p><i>Du musst nicht kommen</i> значит <b>«тебе не нужно приходить»</b>, а не «тебе нельзя». Запрет – это <b>nicht dürfen</b>: <i>Hier darfst du nicht rauchen.</i> – Здесь нельзя курить.</p>

<h2>«Можно» – это können или dürfen?</h2>
<p>Русское «можно» переводится по-разному: возможность – <i>können</i> (<i>Hier kann man gut essen</i>), разрешение – <i>dürfen</i> (<i>Darf ich reinkommen?</i>).</p>`,
    links: ['german/modal-verbs', 'german/modal-verbs-in-the-past', 'german/mochte-polite-wishes', 'german/sollen-and-wollen-for-claims'],
    faq: [
      ['Что значит «du musst nicht»?', 'Тебе не нужно / не обязательно. «Тебе нельзя» – du darfst nicht.'],
      ['Чем wollen отличается от möchten?', 'Ich will звучит прямо и настойчиво, ich möchte – вежливо. В магазине и кафе говорят möchte.'],
    ],
  },
  {
    locale: 'ru', slug: 'okonchaniya-prilagatelnyh-v-nemetskom', group: 'german-adjective-endings', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Окончания прилагательных в немецком: 3 таблицы и одно правило',
    description: 'Der gute Wein, ein guter Wein, guter Wein – почему меняются окончания и простое правило, чтобы ставить их правильно без зубрёжки 48 форм.',
    intro: 'Склонение прилагательных пугает почти всех. Но за ним стоит одна идея: кто-то в группе должен показать род и падеж. Если артикль этого не делает, это делает прилагательное.',
    body: `
<h2>Одно правило</h2>
<p>Посмотрите на артикль. Если он ясно показывает род и падеж (<i>der, die, das, dem, den</i>), прилагательное получает «слабое» окончание <b>-e</b> или <b>-en</b>. Если артикля нет или он неясный (<i>ein</i>), прилагательное берёт «сильное» окончание.</p>
<div class="card"><p><b>der</b> gut<b>e</b> Wein – артикль уже показывает мужской род.<br><b>ein</b> gut<b>er</b> Wein – ein может быть м. или ср. рода, поэтому прилагательное показывает -er.<br>gut<b>er</b> Wein – артикля нет, работу делает прилагательное.</p></div>

<h2>Таблица 1: после der, die, das</h2>
<table><thead><tr><th></th><th>М.</th><th>Ж.</th><th>Ср.</th><th>Мн.</th></tr></thead><tbody>
<tr><td>Nom.</td><td>der alt<b>e</b> Mann</td><td>die alt<b>e</b> Frau</td><td>das alt<b>e</b> Haus</td><td>die alt<b>en</b> Leute</td></tr>
<tr><td>Akk.</td><td>den alt<b>en</b> Mann</td><td>die alt<b>e</b> Frau</td><td>das alt<b>e</b> Haus</td><td>die alt<b>en</b> Leute</td></tr>
<tr><td>Dat.</td><td>dem alt<b>en</b> Mann</td><td>der alt<b>en</b> Frau</td><td>dem alt<b>en</b> Haus</td><td>den alt<b>en</b> Leuten</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>Только пять форм оканчиваются на <b>-e</b>: три Nominativ ед. ч. и Akkusativ женского и среднего рода. <b>Всё остальное – -en.</b></p></div>

<h2>Таблица 2: после ein, kein, mein</h2>
<p>Как таблица 1, но с тремя исключениями: ein alt<b>er</b> Mann (м. р., Nom.), ein alt<b>es</b> Haus (ср. р., Nom. и Akk.).</p>

<h2>Таблица 3: без артикля</h2>
<p>Прилагательное берёт окончание артикля: kalt<b>er</b> Kaffee, kalt<b>e</b> Milch, kalt<b>es</b> Wasser, mit kalt<b>em</b> Wasser.</p>

<h2>Как выучить без таблиц</h2>
<p>Учите готовые фразы: <i>mit freundlichen Grüßen, einen schönen Tag, ein großes Problem</i>. И тренируйте короткие группы слов, пока окончания не начнут «звучать правильно».</p>`,
    links: ['german/adjective-endings-after-der', 'german/adjective-endings-after-ein-and-kein', 'german/comparing-grosser-am-grossten'],
    faq: [
      ['Какое окончание прилагательных самое частое?', '-en. После der/die/das оно стоит везде, кроме пяти форм на -e.'],
      ['Зачем немецким прилагательным окончания?', 'Чтобы показать род, число и падеж, когда артикль этого не показывает.'],
    ],
  },
  {
    locale: 'ru', slug: 'predlogi-v-nemetskom', group: 'german-prepositions', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Предлоги в немецком: с Akkusativ, с Dativ или с обоими?',
    description: 'Какие немецкие предлоги требуют Akkusativ, какие Dativ, а какие оба падежа. Правило wo/wohin, слияния im, zum, ins и подсказки для русскоговорящих.',
    intro: 'В немецком падеж часто определяет предлог. Групп всего три, и каждую можно выучить за вечер. А правило «где? – куда?» русскоговорящим уже знакомо.',
    body: `
<h2>Всегда Akkusativ</h2>
<div class="pattern">durch · für · gegen · ohne · um</div>
<p><i>Das Geschenk ist <b>für den</b> Vater.</i> – Подарок для папы.</p>

<h2>Всегда Dativ</h2>
<div class="pattern">aus · bei · mit · nach · seit · von · zu</div>
<p><i>Ich fahre <b>mit dem</b> Bus.</i> – Я еду на автобусе. Обратите внимание: «на автобусе» – по-немецки <i>mit</i>.</p>

<h2>Оба падежа: куда? или где?</h2>
<div class="pattern">an · auf · hinter · in · neben · über · unter · vor · zwischen</div>
<ul>
<li><b>Wohin?</b> (куда?) → Akkusativ: <i>Ich gehe in <b>die</b> Schule.</i> – в школу.</li>
<li><b>Wo?</b> (где?) → Dativ: <i>Ich bin in <b>der</b> Schule.</i> – в школе.</li>
</ul>
<p>Это работает так же, как в русском: <i>в школу</i> (винительный) – <i>в школе</i> (предложный). Немецкий Dativ здесь заменяет предложный падеж.</p>

<h2>Слияния</h2>
<table><thead><tr><th>Коротко</th><th>Полностью</th><th>Пример</th></tr></thead><tbody>
<tr><td>im</td><td>in dem</td><td>im Kino – в кино</td></tr>
<tr><td>ins</td><td>in das</td><td>ins Kino – в кино (куда)</td></tr>
<tr><td>am</td><td>an dem</td><td>am Montag – в понедельник</td></tr>
<tr><td>zum / zur</td><td>zu dem / zu der</td><td>zum Arzt – к врачу</td></tr>
<tr><td>vom / beim</td><td>von dem / bei dem</td><td>beim Bäcker – у пекаря</td></tr>
</tbody></table>

<h2>Куда поехать?</h2>
<p>В город или страну: <i>nach Berlin</i>. К человеку или в учреждение: <i>zum Arzt, zur Bank</i>. Домой: <i>nach Hause</i>; дома: <i>zu Hause</i>.</p>`,
    links: ['german/accusative-prepositions', 'german/dative-prepositions', 'german/two-way-prepositions', 'german/wegen-trotz-wahrend'],
    faq: [
      ['Какой падеж после mit?', 'Всегда Dativ: mit dem Auto, mit der Bahn.'],
      ['Как сказать «в понедельник» по-немецки?', 'am Montag (an + dem).'],
    ],
  },
  // ── Español ────────────────────────────────────────────────────────────
  {
    locale: 'es', slug: 'perfekt-haben-o-sein', group: 'perfekt-haben-or-sein', lang: 'german', topic: 'Gramática alemana',
    title: 'El Perfekt alemán: ¿con haben o con sein? La regla sencilla',
    description: 'Cómo se forma el pasado Perfekt en alemán, cuándo se usa sein y cuándo haben, una lista de verbos frecuentes y las diferencias regionales.',
    intro: 'El Perfekt es el pasado que más se usa al hablar alemán. Se parece al pretérito perfecto español («he comido»), pero tiene dos auxiliares: haben y sein.',
    body: `
<h2>Cómo se forma</h2>
<div class="pattern">haben / sein (posición 2) + … + participio (al final)</div>
<div class="card"><p>Ich <b>habe</b> Pizza <b>gegessen</b>. – He comido / comí pizza.<br>Wir <b>sind</b> nach Rom <b>geflogen</b>. – Volamos a Roma.</p></div>
<p>Ojo: el Perfekt alemán se usa también donde el español pone el indefinido: <i>Gestern habe ich gearbeitet</i> = «Ayer trabajé».</p>

<h2>La regla: sein para movimiento y cambio</h2>
<ul>
<li><b>Movimiento</b> de A a B: gehen, fahren, fliegen, kommen, laufen</li>
<li><b>Cambio de estado</b>: aufwachen (despertarse), einschlafen (dormirse), sterben, werden</li>
<li>Verbos especiales: <b>sein, bleiben, passieren</b></li>
</ul>
<p>Todos los demás – la gran mayoría – usan <b>haben</b>, también los reflexivos: <i>Ich habe mich gefreut.</i> (En italiano o francés los reflexivos usan «ser»; en alemán no.)</p>

<h2>Verbos frecuentes con sein</h2>
<table><thead><tr><th>Verbo</th><th>Perfekt</th></tr></thead><tbody>
<tr><td>gehen – ir</td><td>ist gegangen</td></tr><tr><td>kommen – venir</td><td>ist gekommen</td></tr>
<tr><td>fahren – ir (en vehículo)</td><td>ist gefahren</td></tr><tr><td>bleiben – quedarse</td><td>ist geblieben</td></tr>
<tr><td>werden – llegar a ser</td><td>ist geworden</td></tr><tr><td>aufstehen – levantarse</td><td>ist aufgestanden</td></tr>
</tbody></table>

<h2>Diferencias regionales</h2>
<p>En el sur de Alemania, Austria y Suiza, <i>sitzen, liegen, stehen</i> van con sein (<i>Ich bin gesessen</i>); en el norte, con haben. Las dos formas son correctas.</p>`,
    links: ['german/perfekt-with-haben', 'german/perfekt-with-sein', 'german/war-and-hatte', 'german/plusquamperfekt'],
    faq: [
      ['¿Cuándo se usa sein en el Perfekt?', 'Con verbos de movimiento, de cambio de estado y con sein, bleiben y passieren.'],
      ['¿Los verbos reflexivos van con sein?', 'No, en alemán van con haben: Ich habe mich gewaschen.'],
    ],
  },
  {
    locale: 'es', slug: 'verbos-modales-aleman', group: 'german-modal-verbs', lang: 'german', topic: 'Gramática alemana',
    title: 'Verbos modales en alemán: können, müssen, dürfen, sollen, wollen, mögen',
    description: 'Los seis verbos modales del alemán: significado, conjugación, orden de las palabras y la trampa «müssen nicht» explicada en español.',
    intro: 'Con seis verbos modales puedes expresar capacidad, permiso, obligación, deseo y consejo. Y todos funcionan igual en la oración.',
    body: `
<h2>Significados</h2>
<table><thead><tr><th>Verbo</th><th>Significado</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>können</td><td>poder, saber hacer</td><td>Ich kann schwimmen.</td></tr>
<tr><td>müssen</td><td>tener que</td><td>Ich muss arbeiten.</td></tr>
<tr><td>dürfen</td><td>tener permiso</td><td>Hier darf man parken.</td></tr>
<tr><td>sollen</td><td>deber (por indicación de otro)</td><td>Du sollst mehr schlafen.</td></tr>
<tr><td>wollen</td><td>querer</td><td>Wir wollen reisen.</td></tr>
<tr><td>möchten</td><td>quisiera, me gustaría</td><td>Ich möchte einen Kaffee.</td></tr>
</tbody></table>

<h2>Orden: modal en posición 2, infinitivo al final</h2>
<div class="card"><p>Ich <b>muss</b> heute lange <b>arbeiten</b>. – Hoy tengo que trabajar mucho.<br><b>Kannst</b> du mir morgen <b>helfen</b>? – ¿Me puedes ayudar mañana?</p></div>

<h2>La gran trampa: müssen nicht</h2>
<p><i>Du musst nicht kommen</i> significa <b>«no hace falta que vengas»</b>, no «no debes venir». Para prohibir se usa <b>nicht dürfen</b>: <i>Hier darfst du nicht rauchen.</i> – Aquí no puedes fumar.</p>

<h2>¿«Poder» es können o dürfen?</h2>
<p>Capacidad o posibilidad → <i>können</i>: <i>Ich kann Deutsch sprechen.</i> Permiso → <i>dürfen</i>: <i>Darf ich reinkommen?</i> – ¿Puedo pasar?</p>

<h2>Querer: wollen o möchten</h2>
<p><i>Ich will</i> suena directo, a veces exigente. En tiendas y restaurantes di <i>Ich möchte …</i></p>`,
    links: ['german/modal-verbs', 'german/modal-verbs-in-the-past', 'german/mochte-polite-wishes'],
    faq: [
      ['¿Qué significa «du musst nicht»?', 'No tienes que / no hace falta. «No debes» (prohibición) es du darfst nicht.'],
      ['¿Cómo se dice «me gustaría» en alemán?', 'Ich möchte … o Ich hätte gern …'],
    ],
  },
  {
    locale: 'es', slug: 'preposiciones-en-aleman', group: 'german-prepositions', lang: 'german', topic: 'Gramática alemana',
    title: 'Preposiciones en alemán: ¿acusativo, dativo o los dos?',
    description: 'Qué preposiciones alemanas llevan acusativo, cuáles dativo y cuáles ambos casos. La regla wo/wohin, contracciones como im, zum, ins y trucos para hispanohablantes.',
    intro: 'En alemán, la preposición decide el caso. Solo hay tres grupos, y cada uno es una lista corta que puedes aprender en una tarde.',
    body: `
<h2>Siempre acusativo</h2>
<div class="pattern">durch · für · gegen · ohne · um</div>
<p><i>Das Geschenk ist <b>für den</b> Vater.</i> – El regalo es para el padre.</p>

<h2>Siempre dativo</h2>
<div class="pattern">aus · bei · mit · nach · seit · von · zu</div>
<p><i>Ich fahre <b>mit dem</b> Bus.</i> – Voy en autobús. Fíjate: «en autobús» se dice con <i>mit</i>.</p>

<h2>Los dos casos: ¿adónde? o ¿dónde?</h2>
<div class="pattern">an · auf · hinter · in · neben · über · unter · vor · zwischen</div>
<ul>
<li><b>Wohin?</b> (¿adónde?) → acusativo: <i>Ich lege das Buch auf <b>den</b> Tisch.</i></li>
<li><b>Wo?</b> (¿dónde?) → dativo: <i>Das Buch liegt auf <b>dem</b> Tisch.</i></li>
</ul>
<p>Truco: en español distinguimos «voy <b>a</b> la escuela» y «estoy <b>en</b> la escuela». En alemán es la misma preposición <i>in</i>, pero cambia el caso.</p>

<h2>Contracciones</h2>
<table><thead><tr><th>Corta</th><th>Larga</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>im</td><td>in dem</td><td>im Kino – en el cine</td></tr>
<tr><td>ins</td><td>in das</td><td>ins Kino – al cine</td></tr>
<tr><td>am</td><td>an dem</td><td>am Montag – el lunes</td></tr>
<tr><td>zum / zur</td><td>zu dem / zu der</td><td>zum Arzt – al médico</td></tr>
</tbody></table>

<h2>¿Adónde vas?</h2>
<p>A una ciudad o país: <i>nach Berlin</i>. A una persona o institución: <i>zum Arzt, zur Bank</i>. A casa: <i>nach Hause</i>; en casa: <i>zu Hause</i>.</p>`,
    links: ['german/accusative-prepositions', 'german/dative-prepositions', 'german/two-way-prepositions', 'german/wegen-trotz-wahrend'],
    faq: [
      ['¿Qué caso lleva «mit»?', 'Siempre dativo: mit dem Auto, mit der Bahn.'],
      ['¿Cómo se dice «voy a casa» en alemán?', 'Ich gehe nach Hause. «Estoy en casa» es Ich bin zu Hause.'],
    ],
  },
  {
    locale: 'es', slug: 'condicionales-en-ingles', group: 'english-conditionals', lang: 'english', topic: 'Gramática inglesa',
    title: 'Condicionales en inglés: tipo 0, 1, 2, 3 y mixtos explicados en español',
    description: 'Todas las oraciones con «if» en inglés: tiempos verbales, significado, la regla «nada de will después de if» y los errores típicos de hispanohablantes.',
    intro: 'Los condicionales en inglés se parecen mucho a los españoles: «si tuviera tiempo, viajaría» funciona igual que «if I had time, I would travel». Aquí tienes todos los tipos con sus equivalencias.',
    body: `
<h2>Los tipos de un vistazo</h2>
<table><thead><tr><th>Tipo</th><th>Inglés</th><th>Español</th></tr></thead><tbody>
<tr><td>0</td><td>If you heat ice, it melts.</td><td>Si calientas hielo, se derrite.</td></tr>
<tr><td>1</td><td>If it rains, I'll stay home.</td><td>Si llueve, me quedaré en casa.</td></tr>
<tr><td>2</td><td>If I had time, I would travel.</td><td>Si tuviera tiempo, viajaría.</td></tr>
<tr><td>3</td><td>If I had known, I would have come.</td><td>Si lo hubiera sabido, habría venido.</td></tr>
</tbody></table>

<h2>Regla 1: nada de «will» después de «if»</h2>
<p>Igual que en español no decimos «si lloverá», en inglés no se dice <span class="bad">if it will rain</span>: <span class="good">If it rains, …</span></p>

<h2>Regla 2: el subjuntivo español → pasado inglés</h2>
<p>Donde el español usa el imperfecto de subjuntivo (<i>si tuviera</i>), el inglés usa el pasado simple (<i>if I had</i>). Donde el español usa el pluscuamperfecto de subjuntivo (<i>si hubiera sabido</i>), el inglés usa el past perfect (<i>if I had known</i>).</p>

<h2>«If I were you»</h2>
<p>«Yo que tú» / «Si yo fuera tú» = <i>If I <b>were</b> you, I would …</i> – con <i>were</i> para todas las personas.</p>

<h2>Condicionales mixtos</h2>
<p><i>If I <b>had studied</b> medicine, I <b>would be</b> a doctor now.</i> – Si hubiera estudiado medicina, ahora sería médico.</p>`,
    links: ['english/first-conditional', 'english/second-conditional', 'english/third-conditional', 'english/mixed-conditionals'],
    faq: [
      ['¿Se puede usar «would» después de «if»?', 'Normalmente no: If I had time, I would go. Excepción: peticiones corteses como «If you would follow me…».'],
      ['¿Cómo se dice «yo que tú» en inglés?', 'If I were you, I would …'],
    ],
  },
];
