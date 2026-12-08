/**
 * German grammar pages with Russian explanations (/grammar/ru/german/**).
 * The app's German course is translated into Russian (src/i18n/course/ru.ts);
 * every lesson whose rule has a Russian translation gets a Russian page with the
 * same structure as the English one, linked to it with hreflang. Called from
 * build-grammar-pages.cjs (which owns /grammar/ and the sitemap block).
 */
const { load } = require('../tests/load.cjs');

const { ru } = load('i18n/course/ru.ts');
const { localizeCourse } = load('features/learn/course-localize.ts');

const COURSES = { german: { id: 'de', name: 'Немецкий язык', genitive: 'немецкого языка', adjective: 'Немецкая' } };
const LEVEL_WORD = { A1: 'A1', A2: 'A2', B1: 'B1', B2: 'B2', C1: 'C1', C2: 'C2' };

/** Does this lesson get a Russian page? (only if its rule is translated) */
const ready = (lang, lesson) => Boolean(COURSES[lang] && ru[lesson.rule]);
const ruUrl = (lang, name) => `/grammar/ru/${lang}/${name}`;

function build({ course, lang, items, page, esc, shell, guides, write, urls, words, APP, tools }) {
  const meta = COURSES[lang];
  if (!meta) return;
  const localized = localizeCourse(course, ru, 'ru');
  const byId = new Map(localized.units.flatMap((unit) => unit.lessons.map((lesson) => [lesson.id, lesson])));
  const list = items.filter(({ lesson }) => ready(lang, lesson))
    .map((item) => ({ ...item, en: item.url, url: ruUrl(lang, item.name), lesson: { ...byId.get(item.lesson.id), level: item.lesson.level } }));
  const base = `/grammar/ru/${lang}/`;
  const crumb = `<a href="/grammar/">Грамматика</a> › <a href="${base}">${esc(meta.name)}</a>`;
  const alt = (enUrl, ruPage) => [['en', enUrl], ['ru', ruPage], ['x-default', enUrl]];

  list.forEach(({ lesson, url, en, name }, index) => {
    const examples = (lesson.examples ?? []).slice(0, 6)
      .map(([text, meaning], i) => `<div class="ex"><span class="n" aria-hidden="true">${i + 1}</span><div><b lang="de">${esc(text)}</b><span>${esc(meaning)}</span></div></div>`).join('');
    const pattern = lesson.structure ? `<h2 id="pattern"><span class="ico">🧩</span>Схема</h2><div class="pattern">${esc(String(lesson.structure).split(' | ').join('\n'))}</div>` : '';
    const table = lesson.table?.head && lesson.table?.rows?.length
      ? `<h2 id="table"><span class="ico">📋</span>Таблица</h2><div class="card tablewrap"><table><thead><tr>${lesson.table.head.map((cell) => `<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead><tbody>${
        lesson.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    const explanation = lesson.more ? `<h2 id="explanation"><span class="ico">📖</span>Объяснение</h2><div class="card"><p>${esc(lesson.more)}</p></div>` : '';
    const choices = (lesson.ex ?? []).filter((item) => item.type === 'choice' && Array.isArray(item.options) && typeof item.answer === 'number'
      && item.options[item.answer] && !item.audio && !item.picture);
    const quizItems = choices.slice(0, choices.length > 3 ? 3 : Math.max(1, choices.length - 1));
    const gapped = choices.filter((item) => String(item.prompt).includes('___') && !quizItems.includes(item));
    const mistakes = gapped.slice(0, 3).map((item) => {
      const right = item.options[item.answer];
      const wrong = item.options.find((option, i) => i !== item.answer && option !== right);
      if (!wrong) return '';
      const fill = (word) => esc(String(item.prompt).replace('___', '⟨' + word + '⟩')).replace('⟨', '<span class="WHO">').replace('⟩', '</span>');
      return `<div class="mistake"><div class="row no"><span aria-label="Неправильно">✗</span> ${fill(wrong).replace('WHO', 'bad')}</div><div class="row yes"><span aria-label="Правильно">✓</span> ${fill(right).replace('WHO', 'good')}</div>${item.explain ? `<small>${esc(item.explain)}</small>` : ''}</div>`;
    }).filter(Boolean).join('');
    const checks = quizItems.map((item) => `<div class="q"><p>${esc(item.prompt)}</p><div class="opts">${
      item.options.map((option, i) => `<button type="button" data-ok="${i === item.answer ? 1 : 0}">${esc(option)}</button>`).join('')}</div><p class="fb" aria-live="polite"></p>
<details class="reveal"><summary>Показать ответ</summary>${esc(item.options[item.answer])}${item.explain ? ` – ${esc(item.explain)}` : ''}</details></div>`).join('');
    const practise = `${APP}/lesson/${encodeURIComponent(lesson.id)}`;
    const nearby = [list[index - 1], list[index + 1], ...list.filter((other, i) => i !== index && Math.abs(i - index) > 1 && other.lesson.level === lesson.level).slice(0, 4)].filter(Boolean);
    const related = nearby.length ? `<h2 id="related"><span class="ico">🔗</span>Похожие правила</h2><ul class="related">${nearby.map((other) => `<li><a href="${other.url}">${esc(other.lesson.title)}</a></li>`).join('')}</ul>` : '';
    const prev = list[index - 1];
    const next = list[index + 1];
    const pager = prev || next ? `<nav class="pager" aria-label="Предыдущее и следующее правило">${prev ? `<a class="tile" href="${prev.url}"><small>← Назад</small><b>${esc(prev.lesson.title)}</b></a>` : '<span></span>'}${
      next ? `<a class="tile next" href="${next.url}"><small>Далее →</small><b>${esc(next.lesson.title)}</b></a>` : ''}</nav>` : '';
    const ref = `${lang}/${name}`;
    const found = guides[ref] ?? [];
    const guideItems = [...found.filter((g) => g.locale === 'ru'), ...found.filter((g) => g.locale === 'en').slice(0, 2)];
    const tool = tools.find(([re]) => re.test(ref));
    const guideBlock = guideItems.length || tool ? `<h2 id="guides"><span class="ico">📚</span>Статьи и бесплатные упражнения</h2><ul class="related">${
      tool ? `<li><a href="${tool[1]}">🎯 ${esc(tool[3])}</a></li>` : ''}${guideItems.map((g) => `<li><a href="${g.url}"${g.locale === 'ru' ? '' : ' hreflang="en" lang="en"'}>📘 ${esc(g.title)}</a>${g.locale === 'ru' ? '' : ' <small>(English)</small>'}</li>`).join('')}</ul>` : '';
    const jump = [pattern && ['pattern', 'Схема'], table && ['table', 'Таблица'], explanation && ['explanation', 'Объяснение'],
      ['examples', 'Примеры'], mistakes && ['mistakes', 'Ошибки'], checks && ['check', 'Проверка']].filter(Boolean);
    const minutes = Math.max(1, Math.round(words([lesson.rule, lesson.more, lesson.structure, lesson.tip, ...(lesson.examples ?? []).flat()].join(' ')) / 160) + (checks ? 1 : 0));
    const title = `${meta.adjective} грамматика: ${lesson.title} (${lesson.level}) – объяснение на русском | GrammarBay`;
    write(lang, name, page({
      lang: 'ru', title, description: String(lesson.rule).slice(0, 155), canonical: url, alternates: alt(en, url),
      dock: `<div class="dock"><a class="btn" href="${practise}">🏴‍☠️ Тренировать бесплатно</a></div>`,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'LearningResource', name: `${meta.name}: ${lesson.title}`,
          educationalLevel: lesson.level, inLanguage: 'ru', learningResourceType: 'Grammar lesson', isAccessibleForFree: true,
          description: lesson.rule, about: `Грамматика ${meta.genitive}`, provider: { '@type': 'Organization', name: 'GrammarBay', url: 'https://grammarbay.com' } },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Грамматика', item: 'https://grammarbay.com/grammar/' },
          { '@type': 'ListItem', position: 2, name: meta.name, item: `https://grammarbay.com${base}` },
          { '@type': 'ListItem', position: 3, name: lesson.title, item: `https://grammarbay.com${url}` },
        ] },
      ],
      hero: shell.hero({
        crumbs: `${crumb} › ${esc(lesson.level)}`,
        title: `${esc(meta.name)}: ${esc(lesson.title)}`,
        chips: [`<span class="chip">${esc(course.flag ?? '')} ${esc(meta.name)}</span>`, `<span class="chip gold">${esc(lesson.level)}</span>`, `<span class="chip">⏱ ${minutes} мин</span>`,
          `<a class="chip" href="${en}" hreflang="en" lang="en">English</a>`],
      }),
      body: `<div class="card answer lift"><div class="label">Кратко</div><p>${esc(lesson.rule)}</p></div>
${jump.length > 2 ? `<nav class="jump" aria-label="На этой странице">${jump.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>` : ''}
${pattern}${table}${explanation}
<h2 id="examples"><span class="ico">💬</span>Примеры</h2><div class="card">${examples}</div>
${mistakes ? `<h2 id="mistakes"><span class="ico">⚠️</span>Типичные ошибки</h2><div class="card">${mistakes}</div>` : ''}
${checks ? `<h2 id="check"><span class="ico">✅</span>Быстрая проверка</h2><div class="card check" data-yes="✓ Верно!" data-no="✗ Не совсем." data-score="Правильно: {r} из {n}" data-all=" – отлично! 🎉" data-some=" – закрепите правило в приложении.">${checks}<div class="score" aria-live="polite"><span class="res"></span><a class="btn blue" href="${practise}">Больше упражнений</a></div></div>` : ''}
${lesson.tip ? `<div class="card tip"><span class="ico" aria-hidden="true">💡</span><div>${esc(lesson.tip)}</div></div>` : ''}
<a class="btn cta-main" href="${practise}">🏴‍☠️ Тренировать это правило бесплатно</a>
<p class="note">Короткие упражнения, тренажёр ошибок, который возвращает то, что вы перепутали, и весь курс немецкого с объяснениями на русском. Без регистрации.</p>
${guideBlock}${pager}${related}`,
    }));
    urls.push(url);
  });

  // Overview of the Russian pages, by level.
  const levels = [...new Set(list.map(({ lesson }) => lesson.level))];
  const sections = levels.map((level) => {
    const inLevel = list.filter(({ lesson }) => lesson.level === level);
    return `<section data-group><h2>${esc(LEVEL_WORD[level] ?? level)} <span class="lvl">${inLevel.length}</span></h2><div class="grid">${
      inLevel.map(({ lesson, url }) => `<a class="tile" href="${url}" data-item="${esc(`${lesson.title} ${lesson.rule}`.toLowerCase())}" data-level="${esc(level)}"><div class="top-row"><b>${esc(lesson.title)}</b><span class="lvl">${esc(level)}</span></div><span>${esc(String(lesson.rule).slice(0, 110))}</span></a>`).join('')}</div></section>`;
  }).join('');
  write(lang, 'index', page({
    lang: 'ru', canonical: base, alternates: alt(`/grammar/${lang}/`, base), wide: true,
    title: `Грамматика ${meta.genitive} на русском – ${list.length} правил с упражнениями | GrammarBay`,
    description: `Немецкая грамматика от A1 до C1 с объяснениями на русском: ${list.length} правил с примерами, типичными ошибками и бесплатной проверкой.`,
    hero: shell.hero({
      wide: true, crumbs: `<a href="/grammar/">Грамматика</a> › ${esc(meta.name)}`,
      title: `<span class="flag" aria-hidden="true">${esc(course.flag ?? '')}</span>Грамматика ${esc(meta.genitive)} на русском`,
      sub: `${list.length} правил – просто и понятно`,
      lead: 'Каждое правило: краткий ответ, схема, примеры с переводом, типичные ошибки и быстрая проверка. Тренировать можно бесплатно в приложении.',
      chips: [...levels.map((level) => `<span class="chip">${esc(level)} · ${list.filter(({ lesson }) => lesson.level === level).length}</span>`),
        `<a class="chip" href="/grammar/${lang}/" hreflang="en" lang="en">English</a>`],
    }),
    body: `<div class="lift"><a class="btn" href="${APP}/start-course?course=${meta.id}">🏴‍☠️ Начать курс немецкого бесплатно</a></div>
<div data-filter><h2><span class="ico">📚</span>Все правила</h2>
<div class="tools"><input class="search" type="search" placeholder="Поиск по ${list.length} правилам…" aria-label="Поиск правил">
<div class="levels" role="group" aria-label="Уровень"><button type="button" data-level="all" aria-pressed="true">Все</button>${levels.map((level) => `<button type="button" data-level="${esc(level)}" aria-pressed="false">${esc(level)}</button>`).join('')}</div></div>
<p class="empty">Ничего не найдено.</p>${sections}</div>
<p><a class="btn blue" href="/verbs/ru/german/">Спряжение немецких глаголов →</a> <a class="btn blue" href="/articles/ru/">Статьи на русском →</a> <a class="btn blue" href="/articles/ru/test-urovnya-nemetskogo">Тест на уровень немецкого →</a></p>`,
  }));
  urls.push(base);
  return { count: list.length };
}

module.exports = { build, ready, ruUrl };
