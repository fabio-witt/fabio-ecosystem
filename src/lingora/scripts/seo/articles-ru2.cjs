/** Ещё статьи на русском (/articles/ru/**), см. build-articles.cjs. group = slug английской версии (hreflang). */
module.exports = [
  {
    locale: 'ru', slug: 'glagoly-s-dativom', group: 'german-dative-verbs', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Немецкие глаголы с дательным падежом (Dativ): список и ловушки',
    description: 'helfen, danken, gefallen, gehören … Глаголы с Dativ, глаголы с двумя дополнениями и где русскоговорящие ошибаются чаще всего.',
    intro: 'Большинство немецких глаголов требуют Akkusativ. Небольшая группа требует Dativ – и это одни из самых частых глаголов. Для русскоговорящих коварство в том, что управление часто не совпадает с русским: «помогать кому» совпадает, а «спрашивать кого» – нет.',
    body: `
<h2>Главные глаголы с Dativ</h2>
<table><thead><tr><th>Глагол</th><th>Пример</th><th>Перевод</th></tr></thead><tbody>
<tr><td>helfen</td><td>Ich helfe <b>dir</b>.</td><td>Я помогаю тебе.</td></tr>
<tr><td>danken</td><td>Ich danke <b>dir</b>.</td><td>Я благодарю <b>тебя</b> (в русском – винительный!).</td></tr>
<tr><td>gefallen</td><td>Das Kleid gefällt <b>mir</b>.</td><td>Мне нравится платье.</td></tr>
<tr><td>gehören</td><td>Das Auto gehört <b>meinem Vater</b>.</td><td>Машина принадлежит моему отцу.</td></tr>
<tr><td>antworten</td><td>Sie antwortet <b>dem Lehrer</b>.</td><td>Она отвечает учителю.</td></tr>
<tr><td>glauben</td><td>Ich glaube <b>dir</b>.</td><td>Я тебе верю.</td></tr>
<tr><td>folgen</td><td>Folgen Sie <b>mir</b>!</td><td>Следуйте за мной!</td></tr>
<tr><td>gratulieren</td><td>Ich gratuliere <b>dir</b>!</td><td>Поздравляю <b>тебя</b>! (в русском – винительный)</td></tr>
<tr><td>schmecken</td><td>Schmeckt <b>dir</b> die Suppe?</td><td>Тебе нравится суп?</td></tr>
<tr><td>fehlen</td><td>Du fehlst <b>mir</b>.</td><td>Я по тебе скучаю.</td></tr>
<tr><td>wehtun</td><td>Der Kopf tut <b>mir</b> weh.</td><td>У меня болит голова.</td></tr>
<tr><td>leidtun</td><td>Es tut <b>mir</b> leid.</td><td>Мне жаль.</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p><i>gefallen</i> устроен как русское «нравиться»: <b>мне</b> нравится – gefällt <b>mir</b>. Тот, кто испытывает чувство, стоит в дательном падеже.</p></div>

<h2>Ловушки для русскоговорящих</h2>
<ul>
<li><b>fragen</b> + Akkusativ: <i>Ich frage <b>dich</b></i> – как «спрашиваю тебя». Здесь всё совпадает.</li>
<li><b>anrufen</b> + Akkusativ: <i>Ich rufe <b>dich</b> an</i> – хотя по-русски «звоню <b>тебе</b>». Самая частая ошибка: ✗ <i>Ich rufe dir an</i>.</li>
<li><b>danken, gratulieren</b> + Dativ – хотя по-русски «благодарю <b>тебя</b>, поздравляю <b>тебя</b>».</li>
</ul>

<h2>Глаголы с двумя дополнениями</h2>
<p>Глаголы «давать» и «сообщать»: <b>кому</b> – Dativ, <b>что</b> – Akkusativ, как в русском: <i>geben, schenken, zeigen, schicken, bringen, erklären, empfehlen, erzählen</i>.</p>
<div class="card"><p>Ich schenke <b>meiner Mutter</b> <b>einen Schal</b>. – Я дарю маме шарф.</p></div>
<p><b>Порядок слов:</b> два существительных – сначала Dativ (<i>Ich gebe dem Kind den Ball</i>); местоимение в Akkusativ всегда впереди (<i>Ich gebe <b>ihn</b> dem Kind. Ich gebe <b>ihn</b> ihm.</i>).</p>

<h2>Тренировка</h2>
<p>Список полезен, но в речи нужен автоматизм. Попробуйте бесплатный <a href="/practice/akkusativ-dativ-trainer">тренажёр Akkusativ/Dativ</a>, а в приложении GrammarBay курс немецкого полностью объяснён на русском.</p>`,
    links: ['german/dative-case', 'german/pronouns-mich-and-mir', 'german/dative-prepositions', 'german/accusative-den'],
    faq: [
      ['Какие немецкие глаголы требуют Dativ?', 'Самые частые: helfen, danken, gefallen, gehören, antworten, glauben, folgen, gratulieren, schmecken, passen, fehlen, vertrauen, zuhören, wehtun, leidtun.'],
      ['Почему «Ich rufe dich an», а не «dir»?', 'Глагол anrufen требует Akkusativ, хотя по-русски мы звоним «кому». Это нужно просто запомнить.'],
      ['Что стоит первым – Dativ или Akkusativ?', 'Если оба – существительные, сначала Dativ. Если Akkusativ – местоимение, он стоит первым: Ich gebe es dem Kind.'],
    ],
  },
  {
    locale: 'ru', slug: 'otnositelnye-pridatochnye-v-nemetskom', group: 'german-relative-clauses', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Относительные придаточные в немецком: der, die, das, dessen, denen',
    description: 'Немецкие относительные местоимения в таблице, глагол в конце, предлоги и слова was и wo – с параллелями к русскому «который».',
    intro: 'Немецкое относительное придаточное – это русское «который»: der Mann, der dort steht – мужчина, который там стоит. И правило то же самое: род берём от существительного, а падеж – из придаточного предложения.',
    body: `
<h2>Таблица относительных местоимений</h2>
<table><thead><tr><th></th><th>Муж. р.</th><th>Жен. р.</th><th>Ср. р.</th><th>Мн. ч.</th></tr></thead><tbody>
<tr><td>Nominativ</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Akkusativ</td><td>den</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td>Dativ</td><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr>
<tr><td>Genitiv</td><td><b>dessen</b></td><td><b>deren</b></td><td><b>dessen</b></td><td><b>deren</b></td></tr>
</tbody></table>
<p>Почти как определённый артикль – отличаются только пять выделенных форм.</p>

<h2>Как в русском «который»</h2>
<div class="card"><p>Der Mann, <b>der</b> dort steht … – мужчина, <b>который</b> там стоит<br>
Der Mann, <b>den</b> du siehst … – мужчина, <b>которого</b> ты видишь<br>
Der Mann, <b>dem</b> ich helfe … – мужчина, <b>которому</b> я помогаю<br>
Der Mann, <b>dessen</b> Auto dort steht … – мужчина, <b>чья</b> машина там стоит</p></div>
<p>Подсказка: переведите на русский с «который» – падеж почти всегда совпадёт. Исключения – глаголы с другим управлением (anrufen, danken).</p>

<h2>Глагол в конце, запятая обязательна</h2>
<p><i>Das ist das Buch, das ich gestern gekauft <b>habe</b>.</i> – Спрягаемый глагол уходит в самый конец придаточного.</p>

<h2>Предлог – перед местоимением</h2>
<div class="card"><p>Die Stadt, <b>in der</b> ich wohne … – город, <b>в котором</b> я живу<br>Die Kollegin, <b>mit der</b> ich arbeite … – коллега, <b>с которой</b> я работаю</p></div>

<h2>was и wo</h2>
<ul>
<li><b>was</b> после <i>alles, nichts, etwas, das</i> и превосходной степени: <i>Das ist alles, <b>was</b> ich weiß.</i> – Это всё, <b>что</b> я знаю.</li>
<li><b>wo</b> для мест (разговорно): <i>die Stadt, <b>wo</b> ich wohne</i> – город, <b>где</b> я живу.</li>
</ul>

<h2>Типичные ошибки</h2>
<ul>
<li>Род по смыслу, а не по слову: <i>das Mädchen, <b>das</b></i> (а не <i>die</i>), хотя по-русски «девочка, которая».</li>
<li>Глагол на втором месте: ✗ <i>der Mann, der steht dort</i>.</li>
</ul>`,
    links: ['german/relative-clauses', 'german/weil-verb-to-the-end', 'german/the-genitive-des-and-der', 'german/dative-case'],
    faq: [
      ['Как выбрать der, die или das в придаточном?', 'Род и число – от существительного, падеж – по роли местоимения в придаточном предложении, как с русским «который».'],
      ['Когда denen?', 'В дательном падеже множественного числа: die Kinder, denen ich helfe – дети, которым я помогаю.'],
      ['Где стоит глагол в относительном придаточном?', 'В самом конце: der Mann, der dort steht.'],
    ],
  },
  {
    locale: 'ru', slug: 'passiv-v-nemetskom', group: 'german-passive-voice', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Пассив в немецком языке (Passiv): werden + Partizip II',
    description: 'Как образуется немецкий пассив во всех временах, worden вместо geworden, von или durch, пассив с модальными глаголами и Zustandspassiv.',
    intro: 'Немецкий пассив строится с глаголом werden и причастием II: Das Haus wird gebaut – дом строится. В русском часто подходит форма на -ся или «строят»: важно действие, а не тот, кто его выполняет.',
    body: `
<h2>werden + Partizip II во всех временах</h2>
<table><thead><tr><th>Время</th><th>Пассив</th><th>По-русски</th></tr></thead><tbody>
<tr><td>Präsens</td><td>Das Haus <b>wird gebaut</b>.</td><td>Дом строится.</td></tr>
<tr><td>Präteritum</td><td>Das Haus <b>wurde gebaut</b>.</td><td>Дом был построен / строился.</td></tr>
<tr><td>Perfekt</td><td>Das Haus <b>ist gebaut worden</b>.</td><td>Дом был построен.</td></tr>
<tr><td>Futur</td><td>Das Haus <b>wird gebaut werden</b>.</td><td>Дом будет построен.</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>В Perfekt пассива – <b>worden</b>, а не <i>geworden</i>, и вспомогательный глагол всегда <b>sein</b>.</p></div>

<h2>Кем? – von или durch</h2>
<p><b>von + Dativ</b> – кем (человек, причина): <i>Das Buch wurde <b>von einer Schweizerin</b> geschrieben.</i> <b>durch + Akkusativ</b> – посредством чего: <i>Die Stadt wurde <b>durch ein Erdbeben</b> zerstört.</i> Чаще всего деятеля вообще не называют.</p>

<h2>Пассив с модальными глаголами</h2>
<p><i>Das Formular <b>muss</b> bis Freitag <b>ausgefüllt werden</b>.</i> – Форму нужно заполнить до пятницы.</p>

<h2>Процесс или состояние</h2>
<div class="card"><p><b>Die Tür wird geschlossen.</b> – Дверь закрывают (процесс).<br><b>Die Tür ist geschlossen.</b> – Дверь закрыта (результат, Zustandspassiv).</p></div>
<p>Zustandspassiv похож на русское краткое причастие: <i>закрыт, сделан, написан</i>.</p>

<h2>Альтернативы</h2>
<ul>
<li><b>man</b> = неопределённо-личная форма: <i>Man baut hier ein Haus.</i> – Здесь строят дом.</li>
<li><b>sich lassen</b> = «можно»: <i>Das Problem lässt sich lösen.</i> – Проблему можно решить.</li>
<li><b>Hier wird nicht geraucht.</b> – Здесь не курят.</li>
</ul>`,
    links: ['german/the-passive', 'german/passive-with-modal-verbs', 'german/alternatives-to-the-passive', 'german/perfekt-with-sein'],
    faq: [
      ['Как образуется пассив в немецком?', 'Формой глагола werden и причастием II в конце: Der Brief wird geschrieben – письмо пишется.'],
      ['worden или geworden?', 'В пассиве – worden: Der Brief ist geschrieben worden. geworden – только в значении «стать»: Er ist Arzt geworden.'],
      ['Чем «wird geschlossen» отличается от «ist geschlossen»?', 'wird geschlossen – процесс (закрывают), ist geschlossen – состояние (закрыто).'],
    ],
  },
  {
    locale: 'ru', slug: 'praeteritum-ili-perfekt', group: 'praeteritum-or-perfekt', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Präteritum или Perfekt? Какое прошедшее время выбрать',
    description: 'В немецком два прошедших времени. Когда говорят в Perfekt, когда пишут в Präteritum, какие глаголы почти всегда в Präteritum.',
    intro: 'В русском одно прошедшее время, в немецком – два основных. Хорошая новость: по смыслу они почти не отличаются, вида как в русском (делал/сделал) тут нет. Разница в стиле: Perfekt – в разговоре, Präteritum – в письменном тексте.',
    body: `
<h2>Коротко</h2>
<table><thead><tr><th></th><th>Разговор, сообщения</th><th>Письменный текст</th></tr></thead><tbody>
<tr><td>Большинство глаголов</td><td><b>Perfekt</b>: Ich habe gegessen.</td><td><b>Präteritum</b>: Ich aß.</td></tr>
<tr><td>sein, haben</td><td><b>Präteritum</b>: Ich war müde.</td><td>Präteritum</td></tr>
<tr><td>Модальные глаголы</td><td><b>Präteritum</b>: Ich musste arbeiten.</td><td>Präteritum</td></tr>
</tbody></table>

<h2>Немецкий не различает вид</h2>
<p><i>Ich habe gelesen</i> – и «я читал», и «я прочитал». Если важно, что действие завершено, это показывают другими словами: <i>Ich habe das Buch <b>zu Ende</b> gelesen</i> – я дочитал книгу.</p>

<h2>Perfekt: haben или sein</h2>
<p>Большинство глаголов – с <b>haben</b>. С <b>sein</b> – движение из точки в точку и изменение состояния: <i>Ich <b>bin</b> nach Zürich gefahren. Er <b>ist</b> eingeschlafen.</i> Плюс <i>sein, bleiben, werden, passieren</i>.</p>

<h2>Präteritum: формы</h2>
<ul>
<li>Слабые глаголы: <b>-te</b> – <i>machen → machte</i></li>
<li>Сильные глаголы: меняют корень – <i>gehen → ging, kommen → kam, sehen → sah</i></li>
<li>Смешанные: <i>denken → dachte, wissen → wusste</i></li>
</ul>

<h2>Где как говорят</h2>
<p>На севере Германии Präteritum в речи слышен чаще. На юге, в Австрии и Швейцарии говорят почти только в Perfekt – в швейцарском немецком Präteritum нет вообще.</p>

<h2>С чего начать</h2>
<p>Выучите Perfekt плюс <i>war, hatte</i> и модальные глаголы в Präteritum – этого хватит для любого разговора о прошлом.</p>`,
    links: ['german/war-and-hatte', 'german/perfekt-with-haben', 'german/perfekt-with-sein', 'german/plusquamperfekt', 'german/modal-verbs-in-the-past'],
    faq: [
      ['Есть ли разница в значении между Perfekt и Präteritum?', 'Почти нет. Разница в стиле: Perfekt в разговоре, Präteritum в письменных текстах.'],
      ['Какие глаголы и в разговоре стоят в Präteritum?', 'sein (war), haben (hatte), модальные глаголы (konnte, musste, wollte …), а также es gab и wusste.'],
      ['Как в немецком передать русский совершенный вид?', 'Отдельной формы нет. Используют приставки или слова вроде fertig, zu Ende: Ich habe das Buch zu Ende gelesen.'],
    ],
  },
  {
    locale: 'ru', slug: 'vozvratnye-glagoly-v-nemetskom', group: 'german-reflexive-verbs', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Возвратные глаголы в немецком: sich вместо -ся',
    description: 'Немецкие возвратные местоимения mich, mir, sich, частые возвратные глаголы, sich freuen auf и über и где ставить sich.',
    intro: 'В русском возвратность показывает частица -ся: мыться, радоваться. В немецком – отдельное местоимение: sich waschen, sich freuen. Главное отличие: местоимение меняется по лицам, а не только «sich».',
    body: `
<h2>Возвратные местоимения</h2>
<table><thead><tr><th></th><th>Akkusativ</th><th>Dativ</th></tr></thead><tbody>
<tr><td>ich</td><td>mich</td><td>mir</td></tr><tr><td>du</td><td>dich</td><td>dir</td></tr>
<tr><td>er / sie / es</td><td>sich</td><td>sich</td></tr><tr><td>wir</td><td>uns</td><td>uns</td></tr>
<tr><td>ihr</td><td>euch</td><td>euch</td></tr><tr><td>sie / Sie</td><td>sich</td><td>sich</td></tr>
</tbody></table>
<div class="card"><p>Я радуюсь – Ich freue <b>mich</b>. Мы радуемся – Wir freuen <b>uns</b>.<br>✗ <i>Ich freue sich</i> – частая ошибка русскоговорящих.</p></div>

<h2>mich или mir?</h2>
<p>Если есть ещё одно дополнение в Akkusativ, возвратное местоимение уходит в Dativ: <i>Ich wasche <b>mich</b></i> (я моюсь), но <i>Ich wasche <b>mir</b> die Hände</i> (я мою руки).</p>

<h2>-ся и sich совпадают не всегда</h2>
<ul>
<li>Возвратные в обоих языках: <i>sich freuen</i> – радоваться, <i>sich waschen</i> – мыться, <i>sich treffen</i> – встречаться.</li>
<li>Возвратные только в немецком: <i>sich beeilen</i> – спешить, <i>sich erholen</i> – отдыхать, <i>sich erkälten</i> – простудиться, <i>sich setzen</i> – сесть, <i>sich erinnern</i> – помнить, вспоминать.</li>
<li>Возвратные только в русском: <i>учиться</i> – lernen, <i>смеяться</i> – lachen, <i>нравиться</i> – gefallen, <i>начинаться</i> – beginnen.</li>
</ul>

<h2>sich freuen auf или über?</h2>
<p><b>auf</b> – ждать с радостью (будущее): <i>Ich freue mich auf den Urlaub.</i> <b>über</b> – радоваться тому, что уже есть: <i>Ich freue mich über dein Geschenk.</i></p>

<h2>Где стоит sich</h2>
<p>Сразу после спрягаемого глагола: <i>Ich freue <b>mich</b>.</i> В вопросе – после подлежащего-местоимения: <i>Freust du <b>dich</b>?</i> Perfekt – с <b>haben</b>: <i>Ich habe mich erkältet.</i></p>`,
    links: ['german/reflexive-verbs', 'german/pronouns-mich-and-mir', 'german/verbs-with-prepositions', 'german/dative-case'],
    faq: [
      ['Как сказать «я радуюсь» по-немецки?', 'Ich freue mich. Возвратное местоимение меняется по лицам: mich, dich, sich, uns, euch, sich.'],
      ['Когда mich, а когда mir?', 'mich – если других дополнений нет (Ich wasche mich), mir – если есть дополнение в Akkusativ (Ich wasche mir die Hände).'],
      ['«Учиться» по-немецки возвратный глагол?', 'Нет: lernen без sich. Ich lerne Deutsch.'],
    ],
  },
  {
    locale: 'ru', slug: 'nicht-ili-kein', group: 'nicht-or-kein', lang: 'german', topic: 'Немецкая грамматика',
    title: 'nicht или kein? Отрицание в немецком языке',
    description: 'Когда kein, а когда nicht, где ставить nicht в предложении, ответ doch и почему в немецком нет двойного отрицания.',
    intro: 'В русском одно «не» на всё. В немецком два слова: kein отрицает существительные, nicht – всё остальное. И главное отличие от русского: в немецком отрицание в предложении только одно.',
    body: `
<h2>Простой тест</h2>
<p>Если в утвердительном предложении перед существительным стоит <b>ein</b> или <b>нет артикля</b> – используйте <b>kein</b>. Во всех остальных случаях – <b>nicht</b>.</p>
<div class="card"><p>Ich habe <b>ein</b> Auto. → Ich habe <b>kein</b> Auto. – У меня нет машины.<br>Ich habe Zeit. → Ich habe <b>keine</b> Zeit. – У меня нет времени.<br>Ich arbeite. → Ich arbeite <b>nicht</b>. – Я не работаю.<br>Ich bin müde. → Ich bin <b>nicht</b> müde. – Я не устал.</p></div>

<h2>Где стоит nicht</h2>
<ul>
<li>Отрицание всего предложения – <b>в конце</b>: <i>Ich kenne ihn <b>nicht</b>.</i> – Я его не знаю.</li>
<li>Но <b>перед</b> прилагательным, предлогом с существительным, инфинитивом, причастием, отделяемой приставкой: <i>Ich wohne <b>nicht</b> in Berlin. Ich kann <b>nicht</b> schwimmen. Ich komme <b>nicht</b> mit.</i></li>
<li>Не ставьте nicht перед глаголом, как в русском: ✗ <i>Ich nicht verstehe</i> → ✓ <i>Ich verstehe <b>nicht</b></i>.</li>
</ul>

<h2>Нет двойного отрицания</h2>
<p>По-русски: <i>Я <b>ничего не</b> видел. <b>Никто не</b> пришёл.</i> По-немецки отрицание одно: <i>Ich habe <b>nichts</b> gesehen. <b>Niemand</b> ist gekommen.</i> ✗ <i>Ich habe nicht nichts gesehen</i> – ошибка.</p>

<h2>doch – «нет, да!»</h2>
<div class="card"><p>Hast du keinen Hunger? – <b>Doch!</b> – Ты не голоден? – Нет, голоден!<br>Kommst du nicht mit? – <b>Doch</b>, ich komme mit.</p></div>
<p>На отрицательный вопрос <i>ja</i> не отвечают – только <i>doch</i> (возражение) или <i>nein</i> (согласие с отрицанием).</p>`,
    links: ['german/nicht-or-kein', 'german/yes-no-questions-and-doch', 'german/accusative-den', 'german/verb-in-position-2'],
    faq: [
      ['Когда kein, а когда nicht?', 'kein – перед существительным, которое в утвердительном предложении было бы с ein или без артикля. В остальных случаях – nicht.'],
      ['Где ставить nicht?', 'В конце, если отрицается всё предложение; перед прилагательными, предлогами, инфинитивами, причастиями и приставками.'],
      ['Есть ли в немецком двойное отрицание?', 'Нет. Ich habe nichts gesehen – я ничего не видел, без второго отрицания.'],
    ],
  },
  {
    locale: 'ru', slug: 'pridatochnye-weil-dass-wenn', group: 'german-subordinate-clauses', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Придаточные предложения в немецком: weil, dass, wenn – глагол в конец',
    description: 'Почему после weil, dass, wenn, obwohl глагол уходит в конец, weil или denn, als или wenn – с примерами и переводом.',
    intro: 'В русском порядок слов свободный, в немецком – строгий. В придаточном предложении спрягаемый глагол стоит в самом конце: Ich bleibe zu Hause, weil ich krank bin – я остаюсь дома, потому что я болен.',
    body: `
<h2>Правило</h2>
<div class="card"><p>Главное: Ich <b>bin</b> krank.<br>Придаточное: …, weil ich krank <b>bin</b>.</p></div>
<p>Глагол в конец отправляют: <b>weil</b> (потому что), <b>dass</b> (что), <b>wenn</b> (если, когда), <b>als</b> (когда – в прошлом), <b>ob</b> (ли), <b>obwohl</b> (хотя), <b>damit</b> (чтобы), <b>bevor</b> (прежде чем), <b>nachdem</b> (после того как) и вопросительные слова в косвенных вопросах.</p>

<h2>Если глаголов несколько</h2>
<ul>
<li>Отделяемая приставка снова пишется слитно: <i>…, weil ich früh <b>aufstehe</b>.</i></li>
<li>Perfekt: вспомогательный глагол – последним: <i>…, weil ich lange gearbeitet <b>habe</b>.</i></li>
<li>Модальный глагол – последним: <i>…, weil ich arbeiten <b>muss</b>.</i></li>
</ul>

<h2>Придаточное в начале</h2>
<p>Тогда главное предложение начинается с глагола: <i><b>Wenn es regnet</b>, <b>bleibe</b> ich zu Hause.</i> – Если идёт дождь, я остаюсь дома.</p>

<h2>weil или denn?</h2>
<p>Оба – «потому что». После <b>weil</b> глагол в конце, после <b>denn</b> – обычный порядок: <i>…, denn ich <b>bin</b> krank.</i></p>

<h2>als или wenn? (оба – «когда»)</h2>
<p><b>als</b> – один раз в прошлом: <i>Als ich zehn war, …</i> – Когда мне было десять … <b>wenn</b> – настоящее, будущее и повторение в прошлом: <i>Immer wenn wir in Zürich waren, …</i> – Каждый раз, когда мы бывали в Цюрихе …</p>

<h2>dass или ob?</h2>
<p><b>dass</b> = «что»: <i>Ich glaube, dass er kommt.</i> <b>ob</b> = «ли»: <i>Ich weiß nicht, ob er kommt.</i> – Я не знаю, придёт ли он.</p>`,
    links: ['german/weil-verb-to-the-end', 'german/dass-and-ob', 'german/obwohl-and-trotzdem', 'german/als-or-wenn', 'german/verb-in-position-2'],
    faq: [
      ['Почему после weil глагол в конце?', 'weil вводит придаточное предложение, а в немецком придаточном спрягаемый глагол всегда стоит последним.'],
      ['Чем weil отличается от denn?', 'Значение одинаковое («потому что»). После weil глагол в конце, после denn – обычный порядок слов.'],
      ['Как перевести «когда»: als или wenn?', 'als – для однократного события в прошлом, wenn – для настоящего, будущего и повторяющихся событий.'],
    ],
  },
  {
    locale: 'ru', slug: 'glagoly-s-predlogami-v-nemetskom', group: 'german-verbs-with-prepositions', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Немецкие глаголы с предлогами: warten auf, denken an и другие',
    description: 'Самые важные немецкие глаголы с устойчивыми предлогами и падежами, darauf и worauf, и как спрашивать о людях.',
    intro: 'Многие немецкие глаголы требуют определённого предлога, и он часто не совпадает с русским: ждать (кого?) – warten auf, думать о – denken an. Учите глагол, предлог и падеж вместе, одним блоком.',
    body: `
<h2>Главные глаголы</h2>
<table><thead><tr><th>Глагол</th><th>Падеж</th><th>Пример</th><th>По-русски</th></tr></thead><tbody>
<tr><td>warten auf</td><td>Akk</td><td>Ich warte auf den Bus.</td><td>ждать автобус</td></tr>
<tr><td>denken an</td><td>Akk</td><td>Ich denke an dich.</td><td>думать о тебе</td></tr>
<tr><td>sich erinnern an</td><td>Akk</td><td>Ich erinnere mich an den Urlaub.</td><td>помнить отпуск</td></tr>
<tr><td>sich freuen auf</td><td>Akk</td><td>Ich freue mich auf das Wochenende.</td><td>ждать с радостью</td></tr>
<tr><td>sich interessieren für</td><td>Akk</td><td>Sie interessiert sich für Kunst.</td><td>интересоваться искусством</td></tr>
<tr><td>sprechen über</td><td>Akk</td><td>Wir sprechen über das Projekt.</td><td>говорить о проекте</td></tr>
<tr><td>sich kümmern um</td><td>Akk</td><td>Ich kümmere mich um die Kinder.</td><td>заботиться о детях</td></tr>
<tr><td>Angst haben vor</td><td>Dat</td><td>Sie hat Angst vor dem Hund.</td><td>бояться собаки</td></tr>
<tr><td>träumen von</td><td>Dat</td><td>Ich träume von einem Haus.</td><td>мечтать о доме</td></tr>
<tr><td>teilnehmen an</td><td>Dat</td><td>Ich nehme an dem Kurs teil.</td><td>участвовать в курсе</td></tr>
<tr><td>abhängen von</td><td>Dat</td><td>Das hängt vom Wetter ab.</td><td>зависеть от погоды</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>«О» по-русски – это то <i>an</i> (denken an), то <i>über</i> (sprechen über), то <i>von</i> (träumen von), то <i>um</i> (sich kümmern um). Переводить предлог дословно не получится.</p></div>

<h2>darauf, daran – о вещах</h2>
<p>Для вещей: <b>da(r)- + предлог</b>: <i>Wartest du auf den Bus? – Ja, ich warte <b>darauf</b>.</i> Вопрос о вещи: <b>wo(r)- + предлог</b>: <i><b>Worauf</b> wartest du?</i> – Чего ты ждёшь?</p>

<h2>О людях – предлог + местоимение</h2>
<p><i>Ich warte auf <b>ihn</b>. Auf <b>wen</b> wartest du?</i> – Кого ты ждёшь? Для людей <i>darauf</i> не используют.</p>

<h2>Как учить</h2>
<p>Составьте к каждому глаголу короткое предложение с артиклем, который показывает падеж: <i>Ich warte auf <b>den</b> Bus.</i> Группируйте по предлогам – так легче запомнить.</p>`,
    links: ['german/verbs-with-prepositions', 'german/two-way-prepositions', 'german/accusative-prepositions', 'german/dative-prepositions'],
    faq: [
      ['Какой падеж после warten auf?', 'Akkusativ: Ich warte auf den Bus.'],
      ['Когда darauf, а когда auf ihn?', 'darauf – для вещей, auf ihn (предлог + местоимение) – для людей.'],
      ['Как спросить «о чём?» по-немецки?', 'wo(r) + предлог: Worüber sprecht ihr? – О чём вы говорите? Wovon träumst du? – О чём ты мечтаешь?'],
    ],
  },
  {
    locale: 'ru', slug: 'present-perfect-ili-past-simple', group: 'present-perfect-vs-simple-past', lang: 'english', topic: 'Английская грамматика',
    title: 'Present Perfect или Past Simple: разница простыми словами',
    description: 'Когда в английском Present Perfect, а когда Past Simple: слова-маркеры, for и since, типичные ошибки русскоговорящих.',
    intro: 'В русском одно прошедшее время, в английском – выбор между Present Perfect и Past Simple. Правило простое: если указано или подразумевается законченное время в прошлом – Past Simple. Если важен результат сейчас или период ещё не закончился – Present Perfect.',
    body: `
<h2>Главное правило</h2>
<table><thead><tr><th>Past Simple</th><th>Present Perfect</th></tr></thead><tbody>
<tr><td>Законченное время: <i>yesterday, last week, in 2020, ago</i></td><td>Время не названо или ещё идёт: <i>ever, never, already, yet, just, this week</i></td></tr>
<tr><td>I <b>lost</b> my keys yesterday.</td><td>I <b>have lost</b> my keys. (их нет сейчас)</td></tr>
<tr><td>She <b>went</b> to London in 2019.</td><td>She <b>has been</b> to London. (есть опыт)</td></tr>
</tbody></table>

<h2>Слова-маркеры</h2>
<ul>
<li><b>Past Simple</b>: yesterday, last …, … ago, in 2015, when I was a child, What time …?</li>
<li><b>Present Perfect</b>: ever, never, already, yet, just, so far, recently, for, since, this year (если год не закончился)</li>
</ul>

<h2>for и since</h2>
<p>Русское «я живу здесь три года» – по-английски <b>I have lived here for three years</b>, а не ✗ <i>I live here for three years</i>. <b>for</b> + период (for three years), <b>since</b> + начальная точка (since 2021).</p>

<h2>Типичные ошибки русскоговорящих</h2>
<ul>
<li>✗ <i>I have seen him yesterday</i> → ✓ <i>I saw him yesterday</i> (есть yesterday).</li>
<li>✗ <i>I know him for ten years</i> → ✓ <i>I have known him for ten years</i>.</li>
<li>✗ <i>When have you arrived?</i> → ✓ <i>When did you arrive?</i> (вопрос «когда» – всегда Past Simple).</li>
</ul>

<h2>Британский и американский английский</h2>
<p>В американском английском с <i>just, already, yet</i> часто используют Past Simple: <i>I just ate.</i> В британском – Present Perfect: <i>I've just eaten.</i> Оба варианта правильные.</p>`,
    links: ['english/present-perfect-or-simple-past', 'english/present-perfect', 'english/simple-past', 'english/for-since-and-ago', 'english/present-perfect-continuous'],
    faq: [
      ['Когда в английском Present Perfect?', 'Когда время не названо, важен результат сейчас или период ещё не закончился: I have lost my keys. I have lived here for three years.'],
      ['Можно ли сказать «I have seen him yesterday»?', 'Нет. С yesterday, last week, ago и другими указаниями на законченное время используется Past Simple: I saw him yesterday.'],
      ['Как сказать «я живу здесь три года»?', 'I have lived here for three years (или I have been living here for three years).'],
    ],
  },
  {
    locale: 'ru', slug: 'uslovnye-predlozheniya-v-angliyskom', group: 'english-conditionals', lang: 'english', topic: 'Английская грамматика',
    title: 'Условные предложения в английском (Conditionals): 0, 1, 2, 3',
    description: 'Четыре типа условных предложений в английском с таблицей, переводом на русский и главной ошибкой русскоговорящих: will после if.',
    intro: 'В русском условие выражается двумя способами: «если пойдёт дождь» и «если бы шёл дождь». В английском – четыре типа Conditionals. Главное правило для русскоговорящих: после if не ставится will.',
    body: `
<h2>Четыре типа в одной таблице</h2>
<table><thead><tr><th>Тип</th><th>Схема</th><th>Пример</th><th>По-русски</th></tr></thead><tbody>
<tr><td>Zero</td><td>if + Present, Present</td><td>If you heat ice, it melts.</td><td>Если нагреть лёд, он тает (всегда).</td></tr>
<tr><td>First</td><td>if + Present, will</td><td>If it rains, I will stay home.</td><td>Если пойдёт дождь, я останусь дома.</td></tr>
<tr><td>Second</td><td>if + Past, would</td><td>If I had time, I would travel.</td><td>Если бы у меня было время, я бы путешествовал.</td></tr>
<tr><td>Third</td><td>if + Past Perfect, would have</td><td>If I had known, I would have come.</td><td>Если бы я знал (тогда), я бы пришёл.</td></tr>
</tbody></table>

<h2>Главная ошибка: will после if</h2>
<p>По-русски «если пойдёт» – будущее время. По-английски после <b>if</b> будущее выражается настоящим: ✗ <i>If it will rain</i> → ✓ <i><b>If it rains</b>, I will stay home.</i> То же после <i>when, as soon as, before, after, until</i>.</p>

<h2>Русское «бы» = Second или Third</h2>
<p>В русском «если бы» одно для настоящего и прошлого. В английском нужно выбрать: <b>сейчас/вообще</b> – Second (<i>If I were rich …</i>), <b>в прошлом</b> – Third (<i>If I had been there …</i>).</p>
<div class="card tip"><span class="ico">💡</span><p><i>If I were you</i> – «на твоём месте». <i>were</i> для всех лиц – это нормальный, правильный вариант.</p></div>

<h2>Смешанные условия</h2>
<p>Прошлое условие – результат сейчас: <i>If I had studied medicine, I <b>would be</b> a doctor now.</i> – Если бы я изучал медицину, я бы сейчас был врачом.</p>

<h2>Как тренировать</h2>
<p>Составьте по одному своему примеру на каждый тип – о своей жизни. Личные предложения запоминаются в разы лучше. В приложении GrammarBay курс английского можно проходить с объяснениями на русском.</p>`,
    links: ['english/first-conditional', 'english/second-conditional', 'english/third-conditional', 'english/mixed-conditionals', 'english/i-wish-and-if-only'],
    faq: [
      ['Можно ли ставить will после if?', 'В условных предложениях – нет: If it rains, I will stay home. Будущее после if выражается настоящим временем.'],
      ['Как перевести «если бы» на английский?', 'Для настоящего – Second Conditional (If I had time, I would …), для прошлого – Third Conditional (If I had had time, I would have …).'],
      ['Почему «If I were», а не «If I was»?', 'were – классическая форма для всех лиц в нереальных условиях. If I was тоже встречается в разговорной речи, но If I were you – устойчивое выражение.'],
    ],
  },
];
