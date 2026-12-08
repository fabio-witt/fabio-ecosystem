/** Placement tests as articles (rendered by level-test.cjs inside build-articles.cjs). */
module.exports = [
  {
    slug: 'german-level-test', lang: 'german', test: true, topic: 'German level test',
    title: 'German level test: what is my German level? (free, 15 questions)',
    description: 'Free German placement test with 15 questions from A1 to C1. Get your estimated level instantly, with explanations and where to continue.',
    intro: 'Find out your German level in about five minutes. The 15 questions get harder step by step – from A1 to C1. Tap an answer to see whether it is right and why. At the end you get your estimated level and a tip on what to learn next.',
    body: '<h2>How the test works</h2><p>Three questions per level, from basic present tense to Konjunktiv I and hedging. The result is an estimate – a full exam also tests listening, speaking and writing – but it tells you where to start in the course.</p>',
    links: ['german/index', 'german/accusative-den', 'german/perfekt-with-sein', 'german/konjunktiv-ii-wurde-hatte-ware', 'german/attributing-claims-with-konjunktiv-i'],
    faq: [
      ['How accurate is an online German level test?', 'A short grammar test gives a good first estimate. Official exams (Goethe, telc, TestDaF) also test listening, reading, speaking and writing.'],
      ['How long does it take to go up one level?', 'With 30 minutes a day, roughly 3–6 months per level at A1–B1, longer at B2 and above.'],
    ],
  },
  {
    locale: 'ru', slug: 'test-urovnya-nemetskogo', group: 'german-level-test', lang: 'german', test: true, topic: 'Тест по немецкому',
    title: 'Тест на уровень немецкого языка: бесплатно, 15 вопросов',
    description: 'Бесплатный тест на уровень немецкого: 15 вопросов от A1 до C1 с объяснениями на русском. Узнайте свой уровень сразу и с чего продолжить.',
    intro: 'Узнайте свой уровень немецкого примерно за пять минут. 15 вопросов становятся сложнее шаг за шагом – от A1 до C1. Нажмите на ответ, чтобы увидеть, верен ли он и почему. В конце вы получите примерный уровень и совет, что учить дальше.',
    body: '<h2>Как устроен тест</h2><p>По три вопроса на каждый уровень – от настоящего времени до Konjunktiv I. Результат – это ориентир: настоящий экзамен проверяет ещё аудирование, говорение и письмо. Но тест подскажет, с какого места начать курс.</p>',
    links: ['german/index', 'german/accusative-den', 'german/perfekt-with-sein', 'german/konjunktiv-ii-wurde-hatte-ware', 'german/attributing-claims-with-konjunktiv-i'],
    faq: [
      ['Насколько точен онлайн-тест?', 'Короткий грамматический тест даёт хорошую первую оценку. Официальные экзамены (Goethe, telc, TestDaF) проверяют также аудирование, чтение, говорение и письмо.'],
      ['Сколько времени нужно на один уровень?', 'При 30 минутах в день – примерно 3–6 месяцев на уровень от A1 до B1, дальше дольше.'],
    ],
  },
  {
    locale: 'es', slug: 'test-de-nivel-de-aleman', group: 'german-level-test', lang: 'german', test: true, topic: 'Test de alemán',
    title: 'Test de nivel de alemán gratis: ¿qué nivel tengo? (15 preguntas)',
    description: 'Test de nivel de alemán gratuito: 15 preguntas de A1 a C1 con explicaciones en español. Descubre tu nivel al instante y por dónde seguir.',
    intro: 'Descubre tu nivel de alemán en unos cinco minutos. Las 15 preguntas se vuelven más difíciles paso a paso, de A1 a C1. Toca una respuesta para ver si es correcta y por qué. Al final verás tu nivel aproximado y qué aprender después.',
    body: '<h2>Cómo funciona el test</h2><p>Tres preguntas por nivel, desde el presente hasta el Konjunktiv I. El resultado es una estimación: un examen oficial evalúa también comprensión auditiva, expresión oral y escrita. Pero te dice por dónde empezar el curso.</p>',
    links: ['german/index', 'german/accusative-den', 'german/perfekt-with-sein', 'german/konjunktiv-ii-wurde-hatte-ware', 'german/attributing-claims-with-konjunktiv-i'],
    faq: [
      ['¿Es fiable un test de nivel online?', 'Un test corto de gramática da una buena primera estimación. Los exámenes oficiales (Goethe, telc, TestDaF) evalúan también escuchar, leer, hablar y escribir.'],
      ['¿Cuánto se tarda en subir un nivel?', 'Con 30 minutos al día, unos 3–6 meses por nivel entre A1 y B1; más a partir de B2.'],
    ],
  },
];
