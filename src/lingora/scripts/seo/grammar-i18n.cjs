/**
 * German grammar pages with explanations in another language
 * (/grammar/ru/german/**, /grammar/uk/german/**). The app's German course is translated
 * (src/i18n/course/<code>.ts); every lesson whose rule has a translation gets a page with
 * the same structure as the English one, linked to it and to the other languages with
 * hreflang. Called from build-grammar-pages.cjs (which owns /grammar/ and the sitemap block).
 */
const { load } = require('../tests/load.cjs');

const { localizeCourse } = load('features/learn/course-localize.ts');

// All texts of the pages per language. {n} = number of rules.
const STRINGS = {
  ru: {
    dict: load('i18n/course/ru.ts').ru,
    courses: { german: { id: 'de', name: 'Немецкий язык', genitive: 'немецкого языка', adjective: 'Немецкая' } },
    grammar: 'Грамматика', pattern: 'Схема', table: 'Таблица', explanation: 'Объяснение', examples: 'Примеры', mistakes: 'Ошибки',
    mistakesTitle: 'Типичные ошибки', check: 'Проверка', checkTitle: 'Быстрая проверка', wrong: 'Неправильно', right: 'Правильно',
    showAnswer: 'Показать ответ', related: 'Похожие правила', pager: 'Предыдущее и следующее правило', prev: '← Назад', next: 'Далее →',
    guides: 'Статьи и бесплатные упражнения', titleTail: 'объяснение на русском', practiseFree: 'Тренировать бесплатно',
    min: 'мин', short: 'Кратко', onPage: 'На этой странице', yes: '✓ Верно!', no: '✗ Не совсем.', score: 'Правильно: {r} из {n}',
    all: ' – отлично! 🎉', some: ' – закрепите правило в приложении.', more: 'Больше упражнений', practiseRule: 'Тренировать это правило бесплатно',
    note: 'Короткие упражнения, тренажёр ошибок, который возвращает то, что вы перепутали, и весь курс немецкого с объяснениями на русском. Без регистрации.',
    indexTitle: 'Грамматика {g} на русском – {n} правил с упражнениями',
    indexDescription: 'Немецкая грамматика от A1 до C1 с объяснениями на русском: {n} правил с примерами, типичными ошибками и бесплатной проверкой.',
    indexHeading: 'Грамматика {g} на русском', indexSub: '{n} правил – просто и понятно',
    indexLead: 'Каждое правило: краткий ответ, схема, примеры с переводом, типичные ошибки и быстрая проверка. Тренировать можно бесплатно в приложении.',
    start: 'Начать курс немецкого бесплатно', allRules: 'Все правила', search: 'Поиск по {n} правилам…', searchLabel: 'Поиск правил',
    level: 'Уровень', allLevels: 'Все', empty: 'Ничего не найдено.', languageName: 'Русский', explainedIn: 'Объяснения на русском',
    links: '<a class="btn blue" href="/verbs/ru/german/">Спряжение немецких глаголов →</a> <a class="btn blue" href="/articles/ru/">Статьи на русском →</a> <a class="btn blue" href="/articles/ru/test-urovnya-nemetskogo">Тест на уровень немецкого →</a>',
    tool: (tool) => tool[3],
  },
  uk: {
    dict: load('i18n/course/uk.ts').uk,
    courses: { german: { id: 'de', name: 'Німецька мова', genitive: 'німецької мови', adjective: 'Німецька' } },
    grammar: 'Граматика', pattern: 'Схема', table: 'Таблиця', explanation: 'Пояснення', examples: 'Приклади', mistakes: 'Помилки',
    mistakesTitle: 'Типові помилки', check: 'Перевірка', checkTitle: 'Швидка перевірка', wrong: 'Неправильно', right: 'Правильно',
    showAnswer: 'Показати відповідь', related: 'Схожі правила', pager: 'Попереднє й наступне правило', prev: '← Назад', next: 'Далі →',
    guides: 'Статті та безплатні вправи', titleTail: 'пояснення українською', practiseFree: 'Тренувати безплатно',
    min: 'хв', short: 'Коротко', onPage: 'На цій сторінці', yes: '✓ Правильно!', no: '✗ Не зовсім.', score: 'Правильно: {r} з {n}',
    all: ' – чудово! 🎉', some: ' – закріпіть правило в застосунку.', more: 'Більше вправ', practiseRule: 'Тренувати це правило безплатно',
    note: 'Короткі вправи, тренажер помилок, який повертає те, що ви переплутали, і весь курс німецької з поясненнями українською. Без реєстрації.',
    indexTitle: 'Граматика {g} українською – {n} правил із вправами',
    indexDescription: 'Німецька граматика від A1 до C1 з поясненнями українською: {n} правил із прикладами, типовими помилками та безплатною перевіркою.',
    indexHeading: 'Граматика {g} українською', indexSub: '{n} правил – просто й зрозуміло',
    indexLead: 'Кожне правило: коротка відповідь, схема, приклади з перекладом, типові помилки та швидка перевірка. Тренувати можна безплатно в застосунку.',
    start: 'Почати курс німецької безплатно', allRules: 'Усі правила', search: 'Пошук серед {n} правил…', searchLabel: 'Пошук правил',
    level: 'Рівень', allLevels: 'Усі', empty: 'Нічого не знайдено.', languageName: 'Українська', explainedIn: 'Пояснення українською',
    links: '<a class="btn blue" href="/learn-german/ukrainian">Німецька для українців: перші кроки →</a>',
    tool: (tool) => tool[2],
  },
};
const LOCALES = Object.keys(STRINGS);

/** Does this lesson get a page in this language? (only if its rule is translated) */
const ready = (code, lang, lesson) => Boolean(STRINGS[code].courses[lang] && STRINGS[code].dict[lesson.rule]);
const pageUrl = (code, lang, name) => `/grammar/${code}/${lang}/${name}`;
/** hreflang alternates of one rule: English and every language it is translated into. */
const alternates = (lang, lesson, name, enUrl) =>
  [['en', enUrl], ...LOCALES.filter((code) => ready(code, lang, lesson)).map((code) => [code, pageUrl(code, lang, name)]), ['x-default', enUrl]];
const fill = (text, values) => text.replace(/\{(\w)\}/g, (_m, key) => values[key]);

function build(code, { course, lang, items, page, esc, shell, guides, write, urls, words, APP, tools }) {
  const S = STRINGS[code];
  const meta = S.courses[lang];
  if (!meta) return null;
  const localized = localizeCourse(course, S.dict, code);
  const byId = new Map(localized.units.flatMap((unit) => unit.lessons.map((lesson) => [lesson.id, lesson])));
  const list = items.filter(({ lesson }) => ready(code, lang, lesson))
    .map((item) => ({ ...item, en: item.url, url: pageUrl(code, lang, item.name), original: item.lesson, lesson: { ...byId.get(item.lesson.id), level: item.lesson.level } }));
  const base = `/grammar/${code}/${lang}/`;
  const crumb = `<a href="/grammar/">${S.grammar}</a> › <a href="${base}">${esc(meta.name)}</a>`;

  list.forEach(({ lesson, url, en, name, original }, index) => {
    const examples = (lesson.examples ?? []).slice(0, 6)
      .map(([text, meaning], i) => `<div class="ex"><span class="n" aria-hidden="true">${i + 1}</span><div><b lang="de">${esc(text)}</b><span>${esc(meaning)}</span></div></div>`).join('');
    const pattern = lesson.structure ? `<h2 id="pattern"><span class="ico">🧩</span>${S.pattern}</h2><div class="pattern">${esc(String(lesson.structure).split(' | ').join('\n'))}</div>` : '';
    const table = lesson.table?.head && lesson.table?.rows?.length
      ? `<h2 id="table"><span class="ico">📋</span>${S.table}</h2><div class="card tablewrap"><table><thead><tr>${lesson.table.head.map((cell) => `<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead><tbody>${
        lesson.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    const explanation = lesson.more ? `<h2 id="explanation"><span class="ico">📖</span>${S.explanation}</h2><div class="card"><p>${esc(lesson.more)}</p></div>` : '';
    const choices = (lesson.ex ?? []).filter((item) => item.type === 'choice' && Array.isArray(item.options) && typeof item.answer === 'number'
      && item.options[item.answer] && !item.audio && !item.picture);
    const quizItems = choices.slice(0, choices.length > 3 ? 3 : Math.max(1, choices.length - 1));
    const gapped = choices.filter((item) => String(item.prompt).includes('___') && !quizItems.includes(item));
    const mistakes = gapped.slice(0, 3).map((item) => {
      const right = item.options[item.answer];
      const wrong = item.options.find((option, i) => i !== item.answer && option !== right);
      if (!wrong) return '';
      const fill = (word) => esc(String(item.prompt).replace('___', '⟨' + word + '⟩')).replace('⟨', '<span class="WHO">').replace('⟩', '</span>');
      return `<div class="mistake"><div class="row no"><span aria-label="${S.wrong}">✗</span> ${fill(wrong).replace('WHO', 'bad')}</div><div class="row yes"><span aria-label="${S.right}">✓</span> ${fill(right).replace('WHO', 'good')}</div>${item.explain ? `<small>${esc(item.explain)}</small>` : ''}</div>`;
    }).filter(Boolean).join('');
    const checks = quizItems.map((item) => `<div class="q"><p>${esc(item.prompt)}</p><div class="opts">${
      item.options.map((option, i) => `<button type="button" data-ok="${i === item.answer ? 1 : 0}">${esc(option)}</button>`).join('')}</div><p class="fb" aria-live="polite"></p>
<details class="reveal"><summary>${S.showAnswer}</summary>${esc(item.options[item.answer])}${item.explain ? ` – ${esc(item.explain)}` : ''}</details></div>`).join('');
    const practise = `${APP}/lesson/${encodeURIComponent(lesson.id)}?ui=${code}`;
    const nearby = [list[index - 1], list[index + 1], ...list.filter((other, i) => i !== index && Math.abs(i - index) > 1 && other.lesson.level === lesson.level).slice(0, 4)].filter(Boolean);
    const related = nearby.length ? `<h2 id="related"><span class="ico">🔗</span>${S.related}</h2><ul class="related">${nearby.map((other) => `<li><a href="${other.url}">${esc(other.lesson.title)}</a></li>`).join('')}</ul>` : '';
    const prev = list[index - 1];
    const next = list[index + 1];
    const pager = prev || next ? `<nav class="pager" aria-label="${S.pager}">${prev ? `<a class="tile" href="${prev.url}"><small>${S.prev}</small><b>${esc(prev.lesson.title)}</b></a>` : '<span></span>'}${
      next ? `<a class="tile next" href="${next.url}"><small>${S.next}</small><b>${esc(next.lesson.title)}</b></a>` : ''}</nav>` : '';
    const ref = `${lang}/${name}`;
    const found = guides[ref] ?? [];
    const guideItems = [...found.filter((g) => g.locale === code), ...found.filter((g) => g.locale === 'en').slice(0, 2)];
    const tool = tools.find(([re]) => re.test(ref));
    const guideBlock = guideItems.length || tool ? `<h2 id="guides"><span class="ico">📚</span>${S.guides}</h2><ul class="related">${
      tool ? `<li><a href="${tool[1]}">🎯 ${esc(S.tool(tool))}</a></li>` : ''}${guideItems.map((g) => `<li><a href="${g.url}"${g.locale === code ? '' : ' hreflang="en" lang="en"'}>📘 ${esc(g.title)}</a>${g.locale === code ? '' : ' <small>(English)</small>'}</li>`).join('')}</ul>` : '';
    const jump = [pattern && ['pattern', S.pattern], table && ['table', S.table], explanation && ['explanation', S.explanation],
      ['examples', S.examples], mistakes && ['mistakes', S.mistakes], checks && ['check', S.check]].filter(Boolean);
    const minutes = Math.max(1, Math.round(words([lesson.rule, lesson.more, lesson.structure, lesson.tip, ...(lesson.examples ?? []).flat()].join(' ')) / 160) + (checks ? 1 : 0));
    const title = `${meta.adjective} ${S.grammar.toLowerCase()}: ${lesson.title} (${lesson.level}) – ${S.titleTail} | GrammarBay`;
    write(lang, name, page({
      lang: code, title, description: String(lesson.rule).slice(0, 155), canonical: url, alternates: alternates(lang, original, name, en),
      dock: `<div class="dock"><a class="btn" href="${practise}">🏴‍☠️ ${S.practiseFree}</a></div>`,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'LearningResource', name: `${meta.name}: ${lesson.title}`,
          educationalLevel: lesson.level, inLanguage: code, learningResourceType: 'Grammar lesson', isAccessibleForFree: true,
          description: lesson.rule, about: `${S.grammar} ${meta.genitive}`, provider: { '@type': 'Organization', name: 'GrammarBay', url: 'https://grammarbay.com' } },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: S.grammar, item: 'https://grammarbay.com/grammar/' },
          { '@type': 'ListItem', position: 2, name: meta.name, item: `https://grammarbay.com${base}` },
          { '@type': 'ListItem', position: 3, name: lesson.title, item: `https://grammarbay.com${url}` },
        ] },
      ],
      hero: shell.hero({
        crumbs: `${crumb} › ${esc(lesson.level)}`,
        title: `${esc(meta.name)}: ${esc(lesson.title)}`,
        chips: [`<span class="chip">${esc(course.flag ?? '')} ${esc(meta.name)}</span>`, `<span class="chip gold">${esc(lesson.level)}</span>`, `<span class="chip">⏱ ${minutes} ${S.min}</span>`,
          `<a class="chip" href="${en}" hreflang="en" lang="en">English</a>`,
          ...LOCALES.filter((other) => other !== code && ready(other, lang, original)).map((other) => `<a class="chip" href="${pageUrl(other, lang, name)}" hreflang="${other}" lang="${other}">${STRINGS[other].languageName}</a>`)],
      }),
      body: `<div class="card answer lift"><div class="label">${S.short}</div><p>${esc(lesson.rule)}</p></div>
${jump.length > 2 ? `<nav class="jump" aria-label="${S.onPage}">${jump.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>` : ''}
${pattern}${table}${explanation}
<h2 id="examples"><span class="ico">💬</span>${S.examples}</h2><div class="card">${examples}</div>
${mistakes ? `<h2 id="mistakes"><span class="ico">⚠️</span>${S.mistakesTitle}</h2><div class="card">${mistakes}</div>` : ''}
${checks ? `<h2 id="check"><span class="ico">✅</span>${S.checkTitle}</h2><div class="card check" data-yes="${S.yes}" data-no="${S.no}" data-score="${S.score}" data-all="${S.all}" data-some="${S.some}">${checks}<div class="score" aria-live="polite"><span class="res"></span><a class="btn blue" href="${practise}">${S.more}</a></div></div>` : ''}
${lesson.tip ? `<div class="card tip"><span class="ico" aria-hidden="true">💡</span><div>${esc(lesson.tip)}</div></div>` : ''}
<a class="btn cta-main" href="${practise}">🏴‍☠️ ${S.practiseRule}</a>
<p class="note">${S.note}</p>
${guideBlock}${pager}${related}`,
    }));
    urls.push(url);
  });

  // Overview of the pages in this language, by level.
  const levels = [...new Set(list.map(({ lesson }) => lesson.level))];
  const sections = levels.map((level) => {
    const inLevel = list.filter(({ lesson }) => lesson.level === level);
    return `<section data-group><h2>${esc(level)} <span class="lvl">${inLevel.length}</span></h2><div class="grid">${
      inLevel.map(({ lesson, url }) => `<a class="tile" href="${url}" data-item="${esc(`${lesson.title} ${lesson.rule}`.toLowerCase())}" data-level="${esc(level)}"><div class="top-row"><b>${esc(lesson.title)}</b><span class="lvl">${esc(level)}</span></div><span>${esc(String(lesson.rule).slice(0, 110))}</span></a>`).join('')}</div></section>`;
  }).join('');
  write(lang, 'index', page({
    lang: code, canonical: base, wide: true,
    alternates: [['en', `/grammar/${lang}/`], ...LOCALES.filter((other) => STRINGS[other].courses[lang]).map((other) => [other, `/grammar/${other}/${lang}/`]), ['x-default', `/grammar/${lang}/`]],
    title: `${fill(S.indexTitle, { g: meta.genitive, n: list.length })} | GrammarBay`,
    description: fill(S.indexDescription, { n: list.length }),
    hero: shell.hero({
      wide: true, crumbs: `<a href="/grammar/">${S.grammar}</a> › ${esc(meta.name)}`,
      title: `<span class="flag" aria-hidden="true">${esc(course.flag ?? '')}</span>${esc(fill(S.indexHeading, { g: meta.genitive }))}`,
      sub: fill(S.indexSub, { n: list.length }),
      lead: S.indexLead,
      chips: [...levels.map((level) => `<span class="chip">${esc(level)} · ${list.filter(({ lesson }) => lesson.level === level).length}</span>`),
        `<a class="chip" href="/grammar/${lang}/" hreflang="en" lang="en">English</a>`,
        ...LOCALES.filter((other) => other !== code && STRINGS[other].courses[lang]).map((other) => `<a class="chip" href="/grammar/${other}/${lang}/" hreflang="${other}" lang="${other}">${STRINGS[other].languageName}</a>`)],
    }),
    body: `<div class="lift"><a class="btn" href="${APP}/start-course?course=${meta.id}&ui=${code}">🏴‍☠️ ${S.start}</a></div>
<div data-filter><h2><span class="ico">📚</span>${S.allRules}</h2>
<div class="tools"><input class="search" type="search" placeholder="${fill(S.search, { n: list.length })}" aria-label="${S.searchLabel}">
<div class="levels" role="group" aria-label="${S.level}"><button type="button" data-level="all" aria-pressed="true">${S.allLevels}</button>${levels.map((level) => `<button type="button" data-level="${esc(level)}" aria-pressed="false">${esc(level)}</button>`).join('')}</div></div>
<p class="empty">${S.empty}</p>${sections}</div>
<p>${S.links}</p>`,
  }));
  urls.push(base);
  return { count: list.length };
}

module.exports = { LOCALES, STRINGS, build, ready, pageUrl, alternates };
