/** Ещё статьи на русском (/articles/ru/**), см. build-articles.cjs. group = slug английской версии (hreflang). */
module.exports = [
  {
    locale: 'ru', slug: 'konjunktiv-ii-v-nemetskom', group: 'konjunktiv-ii-explained', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Konjunktiv II в немецком: как сказать «бы» – würde, hätte, wäre',
    description: 'Немецкое сослагательное наклонение для русскоговорящих: формы würde, hätte, wäre, könnte, вежливые просьбы, мечты и «если бы».',
    intro: 'В русском всё просто: добавляем «бы» – «я бы пошёл», «если бы я знал». В немецком для этого есть Konjunktiv II. Хорошая новость: в разговорной речи хватает четырёх форм – würde, hätte, wäre и könnte.',
    body: `
<h2>Главные формы</h2>
<table><thead><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>другие глаголы</th></tr></thead><tbody>
<tr><td>ich</td><td>wäre</td><td>hätte</td><td>könnte</td><td>würde gehen</td></tr>
<tr><td>du</td><td>wärst</td><td>hättest</td><td>könntest</td><td>würdest gehen</td></tr>
<tr><td>er / sie / es</td><td>wäre</td><td>hätte</td><td>könnte</td><td>würde gehen</td></tr>
<tr><td>wir</td><td>wären</td><td>hätten</td><td>könnten</td><td>würden gehen</td></tr>
</tbody></table>
<p><b>würde + инфинитив</b> = русское «бы» + глагол: <i>Ich würde gehen</i> – я бы пошёл.</p>

<h2>Где он нужен</h2>
<ul>
<li><b>Вежливые просьбы</b>: <i>Könnten Sie mir helfen?</i> – Не могли бы вы мне помочь? <i>Ich hätte gern einen Kaffee.</i> – Мне, пожалуйста, кофе.</li>
<li><b>Мечты</b>: <i>Ich wäre jetzt gern am Meer.</i> – Я бы сейчас с удовольствием был на море.</li>
<li><b>«Если бы»</b>: <i>Wenn ich Zeit hätte, würde ich kommen.</i> – Если бы у меня было время, я бы пришёл.</li>
<li><b>Советы</b>: <i>An deiner Stelle würde ich das nicht machen.</i> – На твоём месте я бы этого не делал.</li>
</ul>

<h2>«Сделал бы» в прошлом</h2>
<p>В русском «если бы я знал» – и про сейчас, и про прошлое. В немецком для прошлого другая форма: <b>hätte/wäre + Partizip II</b>.</p>
<div class="card"><p>Wenn ich das gewusst <b>hätte</b>, <b>wäre</b> ich gekommen. – Если бы я это знал (тогда), я бы пришёл.</p></div>

<h2>Типичные ошибки русскоговорящих</h2>
<ul>
<li>✗ <i>Wenn ich würde Zeit haben</i> → ✓ <i>Wenn ich Zeit hätte</i> (в придаточном с wenn обычно hätte/wäre, глагол в конце).</li>
<li>✗ <i>Ich will einen Kaffee</i> в кафе звучит грубовато → ✓ <i>Ich hätte gern einen Kaffee</i> или <i>Ich möchte einen Kaffee</i>.</li>
</ul>`,
    links: ['german/konjunktiv-ii-wurde-hatte-ware', 'german/konjunktiv-ii-in-the-past', 'german/mochte-polite-wishes', 'german/als-ob-and-als-wenn'],
    faq: [
      ['Как сказать «бы» по-немецки?', 'С помощью Konjunktiv II: würde + инфинитив (Ich würde gehen) или особые формы wäre, hätte, könnte.'],
      ['Как сказать «если бы я знал» о прошлом?', 'Wenn ich das gewusst hätte – hätte/wäre + Partizip II.'],
      ['Как вежливо заказать в кафе?', 'Ich hätte gern … или Ich möchte … – это вежливее, чем Ich will.'],
    ],
  },
  {
    locale: 'ru', slug: 'otdelyaemye-glagoly-v-nemetskom', group: 'german-separable-verbs', lang: 'german', topic: 'Немецкая грамматика',
    title: 'Отделяемые приставки в немецком: anrufen, aufstehen, einkaufen',
    description: 'Как работают немецкие глаголы с отделяемыми приставками: приставка в конце, Perfekt с ge- в середине, придаточные и неотделяемые приставки.',
    intro: 'В немецком приставка глагола может «уехать» в конец предложения: Ich rufe dich morgen an – я позвоню тебе завтра. Для русскоговорящих это непривычно, ведь у нас приставка всегда при глаголе. Но правила здесь простые.',
    body: `
<h2>Приставка уходит в конец</h2>
<div class="card"><p>Ich <b>stehe</b> jeden Tag um sieben Uhr <b>auf</b>. – Я каждый день встаю в семь.<br>Wir <b>kaufen</b> am Samstag <b>ein</b>. – В субботу мы ходим за покупками.</p></div>
<p>Спрягаемая часть – на втором месте, приставка – в самом конце, всё остальное между ними.</p>

<h2>Когда приставка не отделяется</h2>
<ul>
<li><b>В придаточном</b>: <i>…, weil ich früh <b>aufstehe</b>.</i></li>
<li><b>С модальным глаголом</b>: <i>Ich muss früh <b>aufstehen</b>.</i></li>
</ul>

<h2>Perfekt: ge- в середине</h2>
<p><i>auf<b>ge</b>standen, ein<b>ge</b>kauft, an<b>ge</b>rufen</i>. Так же с zu: <i>Ich habe vergessen, dich an<b>zu</b>rufen.</i> – Я забыл тебе позвонить.</p>

<h2>Какие приставки отделяются</h2>
<table><thead><tr><th>Отделяемые (ударные)</th><th>Неотделяемые (безударные)</th></tr></thead><tbody>
<tr><td>an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-, fern-</td><td>be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</td></tr>
<tr><td>Ich rufe an. – angerufen</td><td>Ich verstehe. – verstanden (без ge-)</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>Подсказка: если ударение падает на приставку (<b>AN</b>rufen), она отделяется. Если на корень (ver<b>STE</b>hen) – нет.</p></div>

<h2>Типичные ошибки</h2>
<ul>
<li>✗ <i>Ich anrufe dich.</i> → ✓ <i>Ich rufe dich an.</i></li>
<li>✗ <i>Ich habe geeinkauft.</i> → ✓ <i>Ich habe eingekauft.</i></li>
<li>Помните: <i>anrufen</i> – с Akkusativ: <i>Ich rufe <b>dich</b> an</i>, хотя по-русски «звоню <b>тебе</b>».</li>
</ul>`,
    links: ['german/separable-verbs', 'german/separable-or-inseparable', 'german/prefixes-ver-zer-ent', 'german/zu-infinitive-and-um-zu', 'german/verb-in-position-2'],
    faq: [
      ['Какие приставки в немецком отделяются?', 'Ударные: an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück- и др. Безударные be-, ent-, er-, ver-, zer- не отделяются.'],
      ['Где ставится ge- в Perfekt?', 'Между приставкой и корнем: aufgestanden, eingekauft, angerufen.'],
      ['Отделяется ли приставка в придаточном?', 'Нет: …, weil ich früh aufstehe.'],
    ],
  },
];
