/** Artículos en español (/articles/es/**), ver build-articles.cjs. group = slug de la versión inglesa (hreflang). */
module.exports = [
  {
    locale: 'es', slug: 'casos-del-aleman', group: 'german-cases-explained', lang: 'german',
    topic: 'Gramática alemana',
    title: 'Los casos del alemán explicados fácil: nominativo, acusativo, dativo y genitivo',
    description: 'Qué hace cada uno de los cuatro casos del alemán, cómo reconocerlos y una tabla con todas las formas del artículo. Con ejemplos y trucos para hispanohablantes.',
    intro: 'El español no tiene casos en los sustantivos, por eso el alemán asusta al principio. Pero ya usas casos sin saberlo: en los pronombres. «Lo veo» y «le doy» son exactamente lo que el alemán hace con sus artículos.',
    body: `
<h2>Qué es un caso</h2>
<p>En español el orden de las palabras dice quién hace qué. En alemán lo dice el <b>artículo</b>. Por eso el orden puede cambiar sin perder el sentido:</p>
<div class="card"><p><b>Der Hund beißt den Mann.</b> – El perro muerde al hombre.<br><b>Den Mann beißt der Hund.</b> – Al hombre lo muerde el perro.</p></div>

<h2>Los cuatro casos</h2>
<table><thead><tr><th>Caso</th><th>Función</th><th>En español…</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Nominativo</td><td>sujeto</td><td>quién</td><td><b>Der Lehrer</b> erklärt.</td></tr>
<tr><td>Acusativo</td><td>complemento directo</td><td>lo, la</td><td>Ich sehe <b>den Lehrer</b>.</td></tr>
<tr><td>Dativo</td><td>complemento indirecto</td><td>le, a quién</td><td>Ich gebe <b>dem Lehrer</b> das Buch.</td></tr>
<tr><td>Genitivo</td><td>posesión</td><td>de quién</td><td>Das Buch <b>des Lehrers</b>.</td></tr>
</tbody></table>

<h2>Todas las formas del artículo</h2>
<table><thead><tr><th></th><th>Masc.</th><th>Fem.</th><th>Neutro</th><th>Plural</th></tr></thead><tbody>
<tr><td>Nom.</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>Ac.</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr>
<tr><td>Dat.</td><td>dem / einem</td><td><b>der / einer</b></td><td>dem / einem</td><td><b>den / – (+n)</b></td></tr>
<tr><td>Gen.</td><td>des / eines (+s)</td><td>der / einer</td><td>des / eines (+s)</td><td>der / –</td></tr>
</tbody></table>
<div class="card tip"><span class="ico">💡</span><p>En acusativo solo cambia el <b>masculino</b> (der → den). Femenino, neutro y plural se quedan igual que en nominativo.</p></div>

<h2>El truco de los pronombres</h2>
<p>Si dudas entre acusativo y dativo, pregúntate cómo lo dirías en español con pronombres: <i>lo/la veo</i> → acusativo; <i>le doy</i> → dativo. Funciona en la mayoría de los casos. Ojo con algunos verbos: <i>helfen</i> (ayudar) lleva dativo – <i>Ich helfe <b>dir</b></i> – aunque en español decimos «te ayudo».</p>

<h2>Las preposiciones mandan</h2>
<p><i>mit, nach, bei, seit, von, zu, aus</i> llevan siempre dativo; <i>für, durch, gegen, ohne, um</i> siempre acusativo. Con <i>in, an, auf…</i> depende: <b>¿adónde?</b> → acusativo, <b>¿dónde?</b> → dativo.</p>
<div class="card"><p><b>Ich gehe in die Schule.</b> – Voy a la escuela.<br><b>Ich bin in der Schule.</b> – Estoy en la escuela.</p></div>
<p>En la app GrammarBay el curso de alemán está explicado completamente en español: un caso cada vez, con ejercicios y audio.</p>`,
    links: ['german/accusative-den', 'german/dative-case', 'german/the-genitive-des-and-der', 'german/two-way-prepositions', 'german/dative-prepositions', 'german/pronouns-mich-and-mir'],
    faq: [
      ['¿Cuántos casos tiene el alemán?', 'Cuatro: nominativo, acusativo, dativo y genitivo.'],
      ['¿Qué caso aprendo primero?', 'Primero nominativo y acusativo, luego el dativo. El genitivo se usa menos al hablar.'],
    ],
  },
  {
    locale: 'es', slug: 'der-die-das-genero-en-aleman', group: 'der-die-das-rules', lang: 'german',
    topic: 'Gramática alemana',
    title: 'Der, die o das: cómo adivinar el género de los sustantivos alemanes',
    description: 'El alemán tiene tres géneros y no coinciden con el español. Terminaciones que delatan el género, excepciones y cómo memorizar el resto.',
    intro: 'En alemán cada sustantivo es masculino (der), femenino (die) o neutro (das). El género casi nunca coincide con el español: «el sol» es die Sonne, «la luna» es der Mond. Pero unas dos terceras partes de los sustantivos siguen reglas.',
    body: `
<h2>Regla de oro: aprende siempre el artículo</h2>
<p>No aprendas <i>Tisch</i>, aprende <b>der Tisch</b>. Un truco: imagina las palabras masculinas en azul, las femeninas en rojo y las neutras en verde.</p>

<h2>Casi siempre femeninas (die)</h2>
<table><thead><tr><th>Terminación</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td>-ung</td><td>die Zeitung, die Wohnung</td></tr>
<tr><td>-heit / -keit</td><td>die Freiheit, die Möglichkeit</td></tr>
<tr><td>-ion</td><td>die Information (¡como en español!)</td></tr>
<tr><td>-tät</td><td>die Universität (-dad en español)</td></tr>
<tr><td>-schaft</td><td>die Freundschaft</td></tr>
</tbody></table>

<h2>Siempre neutras (das)</h2>
<ul>
<li><b>-chen, -lein</b> (diminutivos): das Mädchen – sí, «la niña» es neutro.</li>
<li><b>-ment, -um</b>: das Dokument, das Museum</li>
<li><b>Verbos como sustantivo</b>: das Essen (la comida), das Lernen</li>
</ul>

<h2>Pistas para masculino (der)</h2>
<ul>
<li>Días, meses, estaciones: der Montag, der Mai, der Sommer</li>
<li>Tiempo y puntos cardinales: der Regen, der Norden</li>
<li><b>-er</b> en profesiones y aparatos: der Lehrer, der Computer</li>
<li><b>-ismus</b>: der Tourismus</li>
</ul>

<h2>Palabras compuestas: manda la última</h2>
<p><b>die</b> Tür + <b>der</b> Schlüssel → <b>der</b> Türschlüssel (la llave de la puerta).</p>

<h2>Trampas para hispanohablantes</h2>
<table><thead><tr><th>Español</th><th>Alemán</th></tr></thead><tbody>
<tr><td>el sol</td><td>die Sonne</td></tr>
<tr><td>la luna</td><td>der Mond</td></tr>
<tr><td>la niña</td><td>das Mädchen</td></tr>
<tr><td>el libro</td><td>das Buch</td></tr>
<tr><td>la mesa</td><td>der Tisch</td></tr>
</tbody></table>
<p>Para el resto ayuda la repetición espaciada. En la app GrammarBay cada sustantivo alemán se practica con su artículo, con explicaciones en español.</p>`,
    links: ['german/der-die-das', 'german/plural-forms', 'german/compound-nouns-and-the-linking-s', 'german/nicht-or-kein'],
    faq: [
      ['¿Por qué «das Mädchen» es neutro?', 'Por el diminutivo -chen, que siempre hace neutra la palabra, aunque signifique «niña».'],
      ['¿El género alemán coincide con el español?', 'Muy pocas veces. Por eso conviene aprender cada sustantivo con su artículo.'],
    ],
  },
  {
    locale: 'es', slug: 'como-aprender-aleman', group: 'learn-german-fast', lang: 'german',
    topic: 'Consejos para aprender',
    title: 'Cómo aprender alemán rápido: un plan realista de A1 a B1',
    description: 'Cuánto se tarda en aprender alemán, qué aprender en qué orden y una rutina diaria que funciona. Un plan honesto para principiantes hispanohablantes.',
    intro: 'Aprender «rápido» significa no perder el tiempo. Este es un plan realista para llegar de cero a un alemán conversacional (B1), con el orden de los temas y una rutina diaria.',
    body: `
<h2>¿Cuánto se tarda?</h2>
<p>Con 30–45 minutos al día, muchos llegan a un B1 sólido en 12–18 meses. La pronunciación alemana es más regular de lo que parece y se lee casi como se escribe.</p>

<h2>Fase 1 (A1): el esqueleto – semanas 1 a 10</h2>
<ul>
<li>Pronunciación: ä, ö, ü, ch, la r alemana.</li>
<li><i>sein</i> y <i>haben</i>, verbos regulares en presente.</li>
<li><i>der, die, das</i>: sustantivos siempre con artículo.</li>
<li>El verbo en segunda posición y las preguntas.</li>
<li>Números, la hora, los días; las 500 palabras más frecuentes.</li>
</ul>

<h2>Fase 2 (A2): hablar de tu vida – meses 3 a 7</h2>
<ul>
<li>Acusativo y dativo, las preposiciones más comunes.</li>
<li>El Perfekt con <i>haben</i> y <i>sein</i> para contar lo que hiciste.</li>
<li>Verbos modales y verbos separables.</li>
<li><i>weil</i> y <i>dass</i>: el verbo al final.</li>
</ul>

<h2>Fase 3 (B1): soltura – meses 8 a 15</h2>
<ul>
<li>Declinación de adjetivos, oraciones de relativo, Konjunktiv II.</li>
<li>Verbos reflexivos, verbos con preposición, pasiva.</li>
<li>Mucha escucha: pódcasts, series con subtítulos en alemán.</li>
</ul>

<h2>La rutina diaria</h2>
<ol>
<li><b>5 minutos de repaso</b> con repetición espaciada.</li>
<li><b>10–15 minutos de gramática nueva</b>: una regla, muchos ejemplos, ejercicios activos.</li>
<li><b>10 minutos de escucha o lectura.</b></li>
<li><b>Hablar en voz alta</b>: repite frases o describe tu día en tres oraciones.</li>
</ol>

<h2>Errores típicos de hispanohablantes</h2>
<ul>
<li><b>Omitir el sujeto:</b> en español decimos «voy», en alemán es obligatorio <i><b>ich</b> gehe</i>.</li>
<li><b>El orden de las palabras:</b> <i>Morgen <b>fahre</b> ich</i>, no <span class="bad">Morgen ich fahre</span>.</li>
<li><b>Género por traducción:</b> «la mesa» no es femenino en alemán: <i>der Tisch</i>.</li>
</ul>
<p>El curso de alemán de GrammarBay sigue exactamente este orden, de A1 a C2, con lecciones cortas y explicaciones en español.</p>`,
    links: ['german/how-german-sounds', 'german/sein-to-be', 'german/der-die-das', 'german/verb-in-position-2', 'german/perfekt-with-haben', 'german/modal-verbs', 'german/weil-verb-to-the-end'],
    faq: [
      ['¿Es difícil el alemán para hispanohablantes?', 'Tiene más gramática que el inglés (casos, géneros, orden de palabras), pero la pronunciación es regular y muchas reglas son muy sistemáticas.'],
      ['¿Qué nivel de alemán necesito para trabajar en Alemania?', 'Para la mayoría de trabajos de oficina, B2; para profesiones sanitarias, normalmente B2–C1 con examen específico.'],
    ],
  },
  {
    locale: 'es', slug: 'niveles-de-idioma-a1-c2', group: 'cefr-levels-explained',
    topic: 'Consejos para aprender',
    title: 'Niveles de idioma A1, A2, B1, B2, C1 y C2: qué significan',
    description: 'Qué significa cada nivel del Marco Común Europeo (MCER), qué sabes hacer en cada uno, cuánto tiempo lleva y qué nivel necesitas para trabajar o estudiar.',
    intro: 'El Marco Común Europeo de Referencia (MCER) divide el dominio de un idioma en seis niveles. Lo usan academias, exámenes, empresas y universidades. Esto es lo que significan en la vida real.',
    body: `
<h2>Los seis niveles</h2>
<table><thead><tr><th>Nivel</th><th>Qué sabes hacer</th></tr></thead><tbody>
<tr><td>A1</td><td>Presentarte, hacer preguntas sencillas, entender frases lentas y claras.</td></tr>
<tr><td>A2</td><td>Hablar de tu día a día, comprar, pedir en un restaurante, contar el pasado de forma simple.</td></tr>
<tr><td>B1</td><td>Desenvolverte en casi cualquier viaje, hablar de experiencias, planes y opiniones.</td></tr>
<tr><td>B2</td><td>Hablar con fluidez de muchos temas, entender películas, trabajar en el idioma.</td></tr>
<tr><td>C1</td><td>Usar el idioma con flexibilidad en el trabajo y los estudios, captar matices.</td></tr>
<tr><td>C2</td><td>Entender prácticamente todo y expresarte con gran precisión.</td></tr>
</tbody></table>

<h2>¿Cuánto tiempo lleva?</h2>
<p>Las estimaciones habituales (por ejemplo de Cambridge para el inglés) hablan de unas <b>180–200 horas hasta A2</b>, <b>350–400 hasta B1</b>, <b>500–600 hasta B2</b>, <b>700–800 hasta C1</b> y <b>1000–1200 hasta C2</b>, empezando de cero.</p>

<h2>¿Qué nivel necesitas?</h2>
<ul>
<li><b>Viajar:</b> con A2 se disfruta mucho más.</li>
<li><b>Trabajo de oficina:</b> normalmente B2; C1 para puestos de mucha comunicación.</li>
<li><b>Universidad en el extranjero:</b> suele pedirse B2–C1.</li>
<li><b>Nacionalidad alemana:</b> alemán B1.</li>
</ul>

<h2>El estancamiento en B1</h2>
<p>Muchos se quedan entre B1 y B2: ya «se defienden» y la motivación baja. La salida es una gramática precisa y mucho idioma real. Por eso los cursos de GrammarBay llegan hasta C1 y C2.</p>`,
    links: ['german/index', 'english/index', 'french/index', 'italian/index'],
    faq: [
      ['¿Qué significa tener un B1?', 'Es el nivel intermedio: te desenvuelves en situaciones cotidianas, hablas de experiencias y planes y das tu opinión de forma sencilla.'],
      ['¿B2 es ser fluido?', 'B2 es «usuario independiente»: hablas con fluidez de muchos temas, aunque todavía cometes errores y se te escapan matices.'],
    ],
  },
  {
    locale: 'es', slug: 'present-perfect-o-simple-past', group: 'present-perfect-vs-simple-past', lang: 'english',
    topic: 'Gramática inglesa',
    title: 'Present perfect o simple past: la diferencia explicada en español',
    description: '¿«I have seen» o «I saw»? La regla clave, las palabras señal y por qué el pretérito perfecto español no siempre equivale al present perfect.',
    intro: 'El inglés tiene dos tiempos para hablar del pasado reciente, y el español también: «he visto» y «vi». Parecen iguales, pero no funcionan exactamente igual – sobre todo si eres de Latinoamérica o de Canarias, donde se usa mucho más el indefinido.',
    body: `
<h2>La regla clave</h2>
<ul>
<li><b>Simple past</b> – acción terminada en un <b>momento terminado</b>: <i>I <b>saw</b> him yesterday.</i> (Lo vi ayer.)</li>
<li><b>Present perfect</b> – pasado conectado con el <b>ahora</b>, sin momento concreto: <i>I <b>have seen</b> this film.</i> (Ya la he visto.)</li>
</ul>
<div class="card tip"><span class="ico">💡</span><p>Si dices <b>cuándo</b> pasó, usa el simple past.</p></div>

<h2>Palabras señal</h2>
<table><thead><tr><th>Simple past</th><th>Present perfect</th></tr></thead><tbody>
<tr><td>yesterday, last week, in 2019, … ago</td><td>ever, never, already, yet, just</td></tr>
</tbody></table>

<h2>Diferencias con el español</h2>
<ul>
<li>En España se dice «<b>hoy he comido</b> paella», pero en inglés también se puede decir <i>I <b>had</b> paella for lunch</i> si la comida ya terminó.</li>
<li>«Desde hace»: <i>Vivo aquí desde hace diez años</i> → <i>I <b>have lived</b> here <b>for</b> ten years</i>, no <span class="bad">I live here since ten years</span>.</li>
<li><b>for</b> + período (<i>for two years</i>), <b>since</b> + momento (<i>since 2020</i>).</li>
</ul>

<h2>Tres usos típicos del present perfect</h2>
<ol>
<li><b>Experiencia:</b> <i>Have you ever been to London?</i></li>
<li><b>Resultado ahora:</b> <i>I've lost my keys.</i></li>
<li><b>Algo que sigue:</b> <i>We've known each other since school.</i></li>
</ol>`,
    links: ['english/present-perfect-or-simple-past', 'english/present-perfect', 'english/simple-past', 'english/for-since-and-ago'],
    faq: [
      ['¿Se puede usar «yesterday» con el present perfect?', 'No. Con expresiones de tiempo terminado como yesterday o last year se usa el simple past.'],
      ['¿Cómo se dice «desde hace» en inglés?', 'Con for + período y normalmente el present perfect: I have worked here for five years.'],
    ],
  },
];
