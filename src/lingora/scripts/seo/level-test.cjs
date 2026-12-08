/**
 * German placement test (A1–C1): 15 questions, 3 per level. Rendered into the
 * article pages by build-articles.cjs, works with the quick-check script of
 * /grammar/site.js; a small inline script turns the score into a level.
 */
const questions = [
  ['A1', 'Ich ___ aus Spanien.', ['komme', 'kommst', 'kommt'], 'ich → -e: ich komme.'],
  ['A1', 'Das ist ___ Tisch.', ['der', 'die', 'das'], 'Tisch is masculine: der Tisch.'],
  ['A1', '___ heißt du?', ['Wie', 'Was', 'Wo'], 'Wie heißt du? – What is your name?'],
  ['A2', 'Ich sehe ___ Mann.', ['den', 'der', 'dem'], 'Accusative masculine: den.'],
  ['A2', 'Gestern ___ ich ins Kino gegangen.', ['bin', 'habe', 'war'], 'gehen (movement) → Perfekt with sein.'],
  ['A2', 'Ich lerne Deutsch, weil ich ___', ['in Berlin arbeite.', 'arbeite in Berlin.', 'in Berlin arbeiten.'], 'After weil the verb goes to the end.'],
  ['B1', 'Ich helfe ___ Frau.', ['der', 'die', 'den'], 'helfen + dative; feminine dative: der.'],
  ['B1', 'Wenn ich mehr Zeit ___, würde ich reisen.', ['hätte', 'habe', 'hatte'], 'Unreal condition → Konjunktiv II: hätte.'],
  ['B1', 'Das ist der Mann, ___ ich gestern gesehen habe.', ['den', 'der', 'dem'], 'Relative pronoun in the accusative (ich habe den Mann gesehen).'],
  ['B2', 'Das Haus ___ 1900 gebaut.', ['wurde', 'wird', 'hat'], 'Passive in the past: wurde + participle.'],
  ['B2', 'Trotz ___ Regens gingen wir spazieren.', ['des', 'dem', 'den'], 'trotz + genitive: des Regens.'],
  ['B2', 'Er tut so, als ___ er alles wüsste.', ['ob', 'wenn', 'dass'], 'als ob + Konjunktiv II.'],
  ['C1', 'Der Sprecher sagte, die Firma ___ keine Fehler gemacht.', ['habe', 'hat', 'hätte gehabt'], 'Reported speech → Konjunktiv I: habe.'],
  ['C1', 'Er spricht kein Englisch, ___ Chinesisch.', ['geschweige denn', 'zumal', 'sondern'], 'geschweige denn = let alone, after a negative.'],
  ['C1', 'Die Ergebnisse ___ auch auf andere Länder übertragbar sein.', ['dürften', 'durften', 'dürfen'], 'dürfte(n) = probably (hedging).'],
];

const WHY = { ru: ["ich → -e: ich komme.", "Tisch – мужской род: der Tisch.", "Wie heißt du? – Как тебя зовут?", "Akkusativ мужского рода: den.", "gehen (движение) → Perfekt с sein.", "После weil глагол уходит в конец.", "helfen + Dativ; женский род в Dativ: der.", "Нереальное условие → Konjunktiv II: hätte.", "Относительное местоимение в Akkusativ (ich habe den Mann gesehen).", "Пассив в прошедшем: wurde + причастие.", "trotz + Genitiv: des Regens.", "als ob + Konjunktiv II.", "Косвенная речь → Konjunktiv I: habe.", "geschweige denn = не говоря уже о (после отрицания).", "dürfte(n) = вероятно (осторожная формулировка)."], es: ["ich → -e: ich komme.", "Tisch es masculino: der Tisch.", "Wie heißt du? – ¿Cómo te llamas?", "Acusativo masculino: den.", "gehen (movimiento) → Perfekt con sein.", "Después de weil el verbo va al final.", "helfen + dativo; femenino en dativo: der.", "Condición irreal → Konjunktiv II: hätte.", "Pronombre relativo en acusativo (ich habe den Mann gesehen).", "Pasiva en pasado: wurde + participio.", "trotz + genitivo: des Regens.", "als ob + Konjunktiv II.", "Estilo indirecto → Konjunktiv I: habe.", "geschweige denn = y mucho menos (tras una negación).", "dürfte(n) = probablemente (lenguaje prudente)."] };

const RESULT = ['A1', 'A1', 'A1', 'A1', 'A2', 'A2', 'A2', 'B1', 'B1', 'B1', 'B2', 'B2', 'B2', 'C1', 'C1', 'C2'];

const TEXT = {
  en: {
    why: 'Why?', right: '✓ Right!', wrong: '✗ Not quite.', start: 'Start the German course at your level',
    result: (n, total, level) => `${n} of ${total} right – your level is about ${level}.`,
    advice: { A1: 'Start from the beginning: pronunciation, sein and haben, der/die/das.', A2: 'You know the basics. Focus on the accusative, dative and the Perfekt.', B1: 'Good foundation! Next: Konjunktiv II, relative clauses and adjective endings.', B2: 'Very good! Work on the passive, genitive prepositions and connectors.', C1: 'Excellent. Refine style: Konjunktiv I, hedging, nominal style.', C2: 'Outstanding – try the C1 and C2 lessons to polish the last details.' },
  },
  ru: {
    why: 'Почему?', right: '✓ Верно!', wrong: '✗ Не совсем.', start: 'Начать курс немецкого со своего уровня',
    result: (n, total, level) => `Правильно: ${n} из ${total}. Ваш уровень – примерно ${level}.`,
    advice: { A1: 'Начните с основ: произношение, sein и haben, der/die/das.', A2: 'Основы вы знаете. Сосредоточьтесь на Akkusativ, Dativ и Perfekt.', B1: 'Хорошая база! Дальше: Konjunktiv II, относительные предложения и окончания прилагательных.', B2: 'Очень хорошо! Тренируйте пассив, предлоги с Genitiv и связки.', C1: 'Отлично. Шлифуйте стиль: Konjunktiv I, осторожные формулировки, именной стиль.', C2: 'Превосходно – пройдите уроки C1 и C2, чтобы отточить детали.' },
  },
  es: {
    why: '¿Por qué?', right: '✓ ¡Correcto!', wrong: '✗ No exactamente.', start: 'Empieza el curso de alemán en tu nivel',
    result: (n, total, level) => `${n} de ${total} correctas: tu nivel es aproximadamente ${level}.`,
    advice: { A1: 'Empieza desde el principio: pronunciación, sein y haben, der/die/das.', A2: 'Ya tienes la base. Céntrate en el acusativo, el dativo y el Perfekt.', B1: '¡Buena base! Lo siguiente: Konjunktiv II, oraciones de relativo y declinación de adjetivos.', B2: '¡Muy bien! Practica la pasiva, las preposiciones con genitivo y los conectores.', C1: 'Excelente. Pule el estilo: Konjunktiv I, matizar, estilo nominal.', C2: 'Sobresaliente: haz las lecciones de C1 y C2 para pulir los últimos detalles.' },
  },
};

function render(locale, esc, startUrl) {
  const t = TEXT[locale] ?? TEXT.en;
  // The right answer moves around so it is not always the first button.
  const items = questions.map(([level, q, options, why], i) => {
    const shift = (i * 2) % options.length;
    const order = options.map((_, k) => (k + shift) % options.length);
    return `<div class="q"><p><span class="lvl">${level}</span> ${i + 1}. ${esc(q)}</p><div class="opts">${order.map((k) =>
      `<button type="button" data-ok="${k === 0 ? 1 : 0}">${esc(options[k])}</button>`).join('')}</div><p class="fb"></p><details class="reveal"><summary>${esc(t.why)}</summary><p>${esc(WHY[locale]?.[i] ?? why)}</p></details></div>`;
  }).join('');
  const data = JSON.stringify({ right: t.right, wrong: t.wrong, levels: RESULT, advice: t.advice, total: questions.length, result: t.result('{n}', questions.length, '{level}') });
  return `<div class="card check" id="test">${items}<div class="score"><p class="res"></p><p class="adv"></p><a class="btn" href="${startUrl}">${esc(t.start)}</a></div></div>
<script>document.addEventListener('DOMContentLoaded',function(){var d=${data.replace(/</g, '\\u003c')},box=document.getElementById('test');
box.addEventListener('click',function(e){var b=e.target.closest('.opts button');if(!b)return;var q=b.closest('.q'),fb=q.querySelector('.fb');
if(fb)fb.textContent=b.dataset.ok==='1'?d.right:d.wrong;var qs=box.querySelectorAll('.q'),done=box.querySelectorAll('.q.done').length;
if(done===qs.length){var n=qs.length-box.querySelectorAll('.opts button.wrong').length;
var lv=d.levels[n];box.querySelector('.res').textContent=d.result.replace('{n}',n).replace('{level}',lv);box.querySelector('.adv').textContent=d.advice[lv]}});});</script>`;
}

module.exports = { render, count: questions.length };
