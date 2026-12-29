/**
 * Static grammar pages for search engines: one page per lesson
 * ("Russian: -то and -нибудь – someone, anyone") in one fixed structure:
 * short answer, pattern, table, explanation, examples, common mistakes,
 * a quick check (works without the app), tip, "Practise now", previous/next and related
 * rules – plus an overview per language and one for all.
 *
 *   node scripts/seo/build-grammar-pages.cjs
 *
 * Reads src/grammarfirst/lingora-courses.json (written by the app build) and
 * writes /grammar/** and the grammar URLs into sitemap.xml at the repo root.
 */
const fs = require('node:fs');
const path = require('node:path');

const repo = path.resolve(__dirname, '../../../..');
const courses = JSON.parse(fs.readFileSync(path.join(repo, 'src/grammarfirst/lingora-courses.json'), 'utf8'));
const out = path.join(repo, 'grammar');
const SITE = 'https://grammarbay.com';
const APP = '/grammarfirst/lingora';

const esc = (text) => String(text ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const CYRILLIC = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' };
const GREEK = { α: 'a', β: 'v', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'i', θ: 'th', ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'x', ο: 'o', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'y', φ: 'f', χ: 'ch', ψ: 'ps', ω: 'o' };
const KANA = {};
'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya - yu - yo ra ri ru re ro wa - - - wo n'
  .split(' ').forEach((sound, i) => { if (sound !== '-') KANA['あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもや_ゆ_よらりるれろわゐ_ゑをん'[i]] = sound; });
Object.assign(KANA, { が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po' });
const SMALL = { ゃ: 'ya', ゅ: 'yu', ょ: 'yo' };
function romaji(text) {
  const chars = [...text.normalize('NFC')].map((c) => (c >= 'ァ' && c <= 'ヶ' ? String.fromCharCode(c.charCodeAt(0) - 0x60) : c));
  let out = '';
  for (let i = 0; i < chars.length; i += 1) {
    const c = chars[i];
    if (c === 'っ') { const next = KANA[chars[i + 1]]; if (next) out += next[0]; continue; }
    if (c === 'ー') { out += out.slice(-1); continue; }
    if (SMALL[c]) { const stem = out.replace(/i$/, ''); out = stem + (/(sh|ch|j)$/.test(stem) ? SMALL[c].slice(1) : SMALL[c]); continue; }
    out += KANA[c] ?? c;
  }
  return out;
}
// Addresses in Latin letters: Russian and Greek are transliterated, Japanese kana become rōmaji;
// for Chinese, Arabic and other scripts only the English part of the title is used.
function latinTitle(title, id) {
  const lower = String(title).toLowerCase();
  if (id === 'ru') return [...lower].map((c) => CYRILLIC[c] ?? c).join('');
  if (id === 'el') return [...lower.normalize('NFD')].map((c) => GREEK[c] ?? c).join('');
  if (id === 'ja') return romaji(lower.replace(/は(?=[\s、。!?！？]|$)/g, 'わ'));
  return lower;
}
const slug = (text) => String(text).toLowerCase().replace(/ß/g, 'ss').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/[ðđ]/g, 'd').replace(/ł/g, 'l').replace(/ı/g, 'i')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);


const shell = require('./site-shell.cjs');
// The same honest note as in the app (UncheckedNote): which courses no native speaker has checked yet.
const established = new Set(fs.readFileSync(path.join(__dirname, '../../src/features/learn/established-courses.ts'), 'utf8')
  .match(/new Set\(\[(.*?)\]\)/s)[1].match(/[\w-]+/g));
const uncheckedNote = (course, link) => established.has(course.id) ? ''
  : `<p class="note">ℹ️ No native speaker has checked this ${esc(course.name)} course yet. ${link}</p>\n`;

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const CATEGORIES = [
  ['world', 'World languages'], ['regional', 'Regional and endangered languages'], ['dialect', 'Dialects'], ['revived', 'Revived and historic languages'],
];
const words = (text) => String(text ?? '').split(/\s+/).filter(Boolean).length;
const snippet = (text, max = 110) => { const s = String(text ?? ''); return s.length > max ? s.slice(0, max).replace(/\s+\S*$/, '') + '…' : s; };
const searchKey = (...parts) => esc(parts.join(' ').toLowerCase());

// Decision trees: one step visible at a time; all steps stay in the HTML for readers without JavaScript.
const trees = require('./decision-trees.cjs');
const grammarI18n = require('./grammar-i18n.cjs');
// Guides and free tools that link to a rule are linked back from it ("Guides & practice").
const ARTICLE_FILES = ['german', 'languages', 'learning', 'more', 'tests', 'de', 'ru', 'es', 'more-i18n', 'german2', 'de2', 'ru2', 'de3', 'ru3', 'compare'];
const LOCALE_NAME = { en: 'English', de: 'Deutsch', ru: 'Русский', es: 'Español' };
const guides = {};
for (const a of ARTICLE_FILES.flatMap((file) => require(`./articles-${file}.cjs`))) {
  const locale = a.locale ?? 'en';
  const url = locale === 'en' ? `/articles/${a.slug}` : `/articles/${locale}/${a.slug}`;
  for (const ref of a.links ?? []) (guides[ref] ??= []).push({ title: a.title, url, locale });
}
const TOOL_LINKS = [
  [/^german\/(der-die-das|plural-forms|the-n-declension)$/, '/practice/der-die-das-trainer', 'Free der/die/das trainer', 'Бесплатный тренажёр der/die/das'],
  [/^german\/(accusative-|dative-|two-way-prep|pronouns-mich|verbs-with-prep)/, '/practice/akkusativ-dativ-trainer', 'Free accusative or dative trainer', 'Бесплатный тренажёр Akkusativ/Dativ'],
  [/^german\/(perfekt-with-|war-and-hatte|plusquamperfekt)/, '/practice/perfekt-haben-sein-trainer', 'Free Perfekt trainer: haben or sein', 'Бесплатный тренажёр Perfekt: haben или sein'],
  [/^german\/(adjective-endings|comparing-|participles-as-adjectives)/, '/practice/adjective-endings-trainer', 'Free adjective endings trainer', 'Бесплатный тренажёр окончаний прилагательных'],
  [/^spanish\/(ser-or-estar|ser-and-estar|estar-gerundio)/, '/practice/ser-estar-quiz', 'Free ser vs estar quiz', 'Бесплатный тест ser или estar'],
  [/^spanish\/(por-or-para|para-que)/, '/practice/por-para-quiz', 'Free por vs para quiz', 'Бесплатный тест por или para'],
  [/^english\/(present-perfect|simple-past|for-since-and-ago|irregular-past)/, '/practice/present-perfect-past-simple-quiz', 'Free present perfect or past simple quiz', 'Бесплатный тест Present Perfect или Past Simple'],
];
function guidesBlock(ref) {
  const tools = TOOL_LINKS.filter(([re]) => re.test(ref)).map(([, url, label]) => `<li><a href="${url}">🎯 ${esc(label)}</a></li>`);
  // Up to four English guides, then one guide per other language.
  const found = guides[ref] ?? [];
  const picked = [...found.filter((g) => g.locale === 'en').slice(0, 4),
    ...['de', 'ru', 'es'].map((l) => found.find((g) => g.locale === l)).filter(Boolean)];
  const list = picked
    .map((g) => `<li><a href="${g.url}"${g.locale === 'en' ? '' : ` hreflang="${g.locale}" lang="${g.locale}"`}>📘 ${esc(g.title)}</a>${g.locale === 'en' ? '' : ` <small>(${LOCALE_NAME[g.locale]})</small>`}</li>`);
  const all = [...tools, ...list];
  return all.length ? `<h2 id="guides"><span class="ico">📚</span>Guides &amp; free practice</h2><ul class="related">${all.join('')}</ul>` : '';
}
function renderTree(tree) {
  const node = (id, n) => n.answer
    ? `<div class="node${id === tree.start ? ' on' : ''}" data-node="${id}"><div class="label">Use</div><p class="verdict">${esc(n.answer)}</p><p>${esc(n.why)}</p><p class="tex">${esc(n.ex)}</p><button type="button" class="again" data-go="${tree.start}">↺ Start again</button></div>`
    : `<div class="node${id === tree.start ? ' on' : ''}" data-node="${id}"><p class="tq">${esc(n.q)}</p><div class="steps">${
      n.options.map((o) => `<button type="button" data-go="${o.go}">${esc(o.label)}</button>`).join('')}</div></div>`;
  return `<h2 id="decide"><span class="ico">🧭</span>Decide step by step</h2><div class="card tree" aria-live="polite"><p class="trail"></p>${Object.entries(tree.nodes).map(([id, n]) => node(id, n)).join('')}</div>`;
}

function page({ title, description, canonical, hero, body, jsonLd, active = 'grammar', wide = false, dock = '', lang = 'en', alternates = [] }) {
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${canonical}">${alternates.map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="${SITE}${href}">`).join('')}<link rel="icon" href="${APP}/favicon.ico"><link rel="apple-touch-icon" href="${APP}/apple-touch-icon.png">
<meta name="theme-color" content="#0B2B45">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="article"><meta property="og:url" content="${SITE}${canonical}">${shell.ogTags('grammar')}
<link rel="stylesheet" href="/grammar/grammar.css"><script src="/grammar/site.js" defer></script>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : ''}
</head><body${dock ? ' class="has-dock"' : ''}>${shell.header(active)}${hero}<main id="main"${wide ? ' class="wide"' : ''}>${body}</main>
${dock}${shell.footer}
</body></html>
`;
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'grammar.css'), shell.style);
fs.writeFileSync(path.join(out, 'site.js'), shell.script);
const urls = ['/grammar/'];
const overview = [];

// Rule texts that several courses share (e.g. the word lists) get the language
// in front, so every page has its own search snippet.
const ruleUses = new Map();
for (const course of courses) for (const unit of course.units) for (const lesson of unit.lessons ?? []) {
  if (lesson.rule) ruleUses.set(lesson.rule, (ruleUses.get(lesson.rule) ?? 0) + 1);
}

for (const course of courses) {
  const lang = slug(course.name);
  const lessons = course.units.flatMap((unit) => (unit.lessons ?? []).map((lesson) => ({ ...lesson, level: unit.level })))
    .filter((lesson) => lesson.rule && (lesson.examples ?? []).length && !lesson.culture);
  if (lessons.length < 3) continue;
  fs.mkdirSync(path.join(out, lang), { recursive: true });
  const used = new Set();
  const items = [];
  for (const lesson of lessons) {
    let name = slug(latinTitle(lesson.title, course.id)) || slug(String(lesson.title).split(' – ').pop()) || lesson.id;
    if (used.has(name)) name = `${name}-${slug(lesson.id)}`;
    used.add(name);
    const url = `/grammar/${lang}/${name}`;
    urls.push(url);
    items.push({ lesson, url, name });
  }
  const hasVerbs = fs.existsSync(path.join(repo, 'verbs', lang, 'index.html'));
  const langCrumb = `<a href="/grammar/">Grammar</a> › <a href="/grammar/${lang}/">${esc(course.name)}</a>`;
  // Second pass: pages can link to their neighbours (related rules, previous/next).
  items.forEach(({ lesson, url, name }, index) => {
    const tree = trees[`${lang}/${name}`];
    const examples = (lesson.examples ?? []).slice(0, 6)
      .map(([text, meaning], i) => `<div class="ex"><span class="n" aria-hidden="true">${i + 1}</span><div><b>${esc(text)}</b><span>${esc(meaning)}</span></div></div>`).join('');
    const pattern = lesson.structure ? `<h2 id="pattern"><span class="ico">🧩</span>Pattern</h2><div class="pattern">${esc(String(lesson.structure).split(' | ').join('\n'))}</div>` : '';
    const table = lesson.table?.head && lesson.table?.rows?.length
      ? `<h2 id="table"><span class="ico">📋</span>Table</h2><div class="card tablewrap"><table><thead><tr>${lesson.table.head.map((cell) => `<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead><tbody>${
        lesson.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    const explanation = lesson.more ? `<h2 id="explanation"><span class="ico">📖</span>Explanation</h2><div class="card"><p>${esc(lesson.more)}</p></div>` : '';
    // Choice exercises with a gap: the wrong options are the typical mistakes.
    const choices = (lesson.ex ?? []).filter((item) => item.type === 'choice' && Array.isArray(item.options) && typeof item.answer === 'number'
      && item.options[item.answer] && !item.audio && !item.picture);
    // The quick check and the mistakes never show the same question (that would give the answers away).
    const quizItems = choices.slice(0, choices.length > 3 ? 3 : Math.max(1, choices.length - 1));
    const gapped = choices.filter((item) => String(item.prompt).includes('___') && !quizItems.includes(item));
    const mistakes = gapped.slice(0, 3).map((item) => {
      const right = item.options[item.answer];
      const wrong = item.options.find((option, i) => i !== item.answer && option !== right);
      if (!wrong) return '';
      const fill = (word) => esc(String(item.prompt).replace('___', '⟨' + word + '⟩')).replace('⟨', '<span class="WHO">').replace('⟩', '</span>');
      return `<div class="mistake"><div class="row no"><span aria-label="Wrong">✗</span> ${fill(wrong).replace('WHO', 'bad')}</div><div class="row yes"><span aria-label="Right">✓</span> ${fill(right).replace('WHO', 'good')}</div>${item.explain ? `<small>${esc(item.explain)}</small>` : ''}</div>`;
    }).filter(Boolean).join('');
    const checks = quizItems.map((item) => `<div class="q"><p>${esc(item.prompt)}</p><div class="opts">${
      item.options.map((option, i) => `<button type="button" data-ok="${i === item.answer ? 1 : 0}">${esc(option)}</button>`).join('')}</div><p class="fb" aria-live="polite"></p>
<details class="reveal"><summary>Show answer</summary>${esc(item.options[item.answer])}${item.explain ? ` – ${esc(item.explain)}` : ''}</details></div>`).join('');
    const practise = `${APP}/lesson/${encodeURIComponent(lesson.id)}`;
    const nearby = [items[index - 1], items[index + 1], ...items.filter((other, i) => i !== index && Math.abs(i - index) > 1 && other.lesson.level === lesson.level).slice(0, 4)]
      .filter(Boolean);
    const related = nearby.length ? `<h2 id="related"><span class="ico">🔗</span>Related rules</h2><ul class="related">${nearby.map((other) => `<li><a href="${other.url}">${esc(other.lesson.title)}</a></li>`).join('')}</ul>` : '';
    const prev = items[index - 1];
    const next = items[index + 1];
    const pager = prev || next ? `<nav class="pager" aria-label="Previous and next rule">${prev ? `<a class="tile" href="${prev.url}"><small>← Previous</small><b>${esc(prev.lesson.title)}</b></a>` : '<span></span>'}${
      next ? `<a class="tile next" href="${next.url}"><small>Next →</small><b>${esc(next.lesson.title)}</b></a>` : ''}</nav>` : '';
    const jump = [tree && ['decide', 'Decide'], pattern && ['pattern', 'Pattern'], table && ['table', 'Table'], explanation && ['explanation', 'Explanation'],
      ['examples', 'Examples'], mistakes && ['mistakes', 'Mistakes'], checks && ['check', 'Quick check']].filter(Boolean);
    const minutes = Math.max(1, Math.round(words([lesson.rule, lesson.more, lesson.structure, lesson.tip, ...(lesson.examples ?? []).flat()].join(' ')) / 160) + (checks ? 1 : 0));
    const title = `${course.name} grammar: ${lesson.title} (${lesson.level}) – GrammarBay`;
    const shared = (ruleUses.get(lesson.rule) ?? 0) > 1;
    const description = `${shared ? `${course.name} (${lesson.level}): ` : ''}${lesson.rule}`.slice(0, 155);
    fs.writeFileSync(path.join(out, lang, `${name}.html`), page({
      title, description, canonical: url,
      alternates: grammarI18n.LOCALES.some((code) => grammarI18n.ready(code, lang, lesson)) ? grammarI18n.alternates(lang, lesson, name, url) : [],
      dock: `<div class="dock"><a class="btn" href="${practise}">🏴‍☠️ Practise this rule – free</a></div>`,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'LearningResource', name: `${course.name}: ${lesson.title}`,
          educationalLevel: lesson.level, inLanguage: 'en', learningResourceType: 'Grammar lesson', isAccessibleForFree: true, dateModified: '',
          description: lesson.rule, about: `${course.name} grammar`, provider: { '@type': 'Organization', name: 'GrammarBay', url: SITE } },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Grammar', item: `${SITE}/grammar/` },
          { '@type': 'ListItem', position: 2, name: course.name, item: `${SITE}/grammar/${lang}/` },
          { '@type': 'ListItem', position: 3, name: lesson.title, item: `${SITE}${url}` },
        ] },
      ],
      hero: shell.hero({
        crumbs: `${langCrumb} › ${esc(lesson.level)}`,
        title: `${esc(course.name)}: ${esc(lesson.title)}`,
        chips: [`<span class="chip">${esc(course.flag ?? '')} ${esc(course.name)}</span>`, `<span class="chip gold">${esc(lesson.level)}</span>`, `<span class="chip">⏱ ${minutes} min</span>`,
          ...grammarI18n.LOCALES.filter((code) => grammarI18n.ready(code, lang, lesson)).map((code) => `<a class="chip" href="${grammarI18n.pageUrl(code, lang, name)}" hreflang="${code}" lang="${code}">${grammarI18n.STRINGS[code].languageName}</a>`)],
      }),
      body: `<div class="card answer lift"><div class="label">Short answer</div><p>${esc(lesson.rule)}</p></div>
${jump.length > 2 ? `<nav class="jump" aria-label="On this page">${jump.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>` : ''}
${tree ? renderTree(tree) + '\n' : ''}${pattern}${table}${explanation}
<h2 id="examples"><span class="ico">💬</span>Examples</h2><div class="card">${examples}</div>
${mistakes ? `<h2 id="mistakes"><span class="ico">⚠️</span>Common mistakes</h2><div class="card">${mistakes}</div>` : ''}
${checks ? `<h2 id="check"><span class="ico">✅</span>Quick check</h2><div class="card check">${checks}<div class="score" aria-live="polite"><span class="res"></span><a class="btn blue" href="${practise}">Practise with more sentences</a></div></div>` : ''}
${lesson.tip ? `<div class="card tip"><span class="ico" aria-hidden="true">💡</span><div>${esc(lesson.tip)}</div></div>` : ''}
<a class="btn cta-main" href="${practise}">🏴‍☠️ Practise this now – free</a>
<p class="note">Short exercises by tapping, a mistake trainer that brings back what you got wrong, and real language partners. No account needed.</p>
${uncheckedNote(course, `Found a mistake? <a href="${APP}/lesson/${lesson.id}?view=grammar" rel="nofollow">Tell us</a>.`)}${guidesBlock(`${lang}/${name}`)}${pager}${related}
<p class="crumbs">${items.filter((o) => o.lesson.level === lesson.level).length >= 5 ? `<a href="/grammar/${lang}/${lesson.level.toLowerCase()}-grammar-checklist">${esc(course.name)} ${esc(lesson.level)} grammar checklist</a> · ` : ''}${hasVerbs ? `<a href="/verbs/${lang}/">${esc(course.name)} verbs</a> · ` : ''}<a href="/grammar/${lang}/">All ${esc(course.name)} rules</a></p>${shell.updated()}`,
    }));
  });

  const translated = grammarI18n.LOCALES.filter((code) => grammarI18n.build(code, { course, lang, items, page, esc, shell, guides, urls, words, APP, trees, tools: TOOL_LINKS,
    write: (folder, file, html) => { fs.mkdirSync(path.join(out, code, folder), { recursive: true }); fs.writeFileSync(path.join(out, code, folder, `${file}.html`), html); } }));
  // Language overview: rule cards per level, with search and level filter.
  const byLevel = new Map();
  for (const item of items) byLevel.set(item.lesson.level, [...(byLevel.get(item.lesson.level) ?? []), item]);
  const levels = [...byLevel.keys()].sort((a, b) => LEVELS.indexOf(a) - LEVELS.indexOf(b));
  const featured = items.filter(({ name }) => trees[`${lang}/${name}`]);
  const sections = levels.map((level) => `<section data-group><h2>${esc(level)} <span class="lvl">${byLevel.get(level).length} rules</span></h2><div class="grid">${
    byLevel.get(level).map(({ lesson, url }) => `<a class="tile" href="${url}" data-item="${searchKey(lesson.title, lesson.rule)}" data-level="${esc(level)}"><div class="top-row"><b>${esc(lesson.title)}</b><span class="lvl">${esc(level)}</span></div><span>${esc(snippet(lesson.rule))}</span></a>`).join('')
  }</div></section>`).join('');
  // Level checklists: every rule of one level on one page, ticks kept in the browser.
  const checklists = levels.filter((level) => byLevel.get(level).length >= 5);
  for (const level of checklists) {
    const list = byLevel.get(level);
    const file = `${level.toLowerCase()}-grammar-checklist`;
    const curl = `/grammar/${lang}/${file}`;
    urls.push(curl);
    fs.writeFileSync(path.join(out, lang, `${file}.html`), page({
      title: `${course.name} ${level} grammar checklist: all ${list.length} topics | GrammarBay`,
      description: `Everything you need for ${course.name} at level ${level}: ${list.slice(0, 3).map(({ lesson }) => lesson.title).join(', ')} and ${list.length - Math.min(3, list.length)} more topics – tick them off, each with a free explanation.`.slice(0, 160),
      canonical: curl,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'ItemList', name: `${course.name} ${level} grammar`, numberOfItems: list.length, dateModified: '',
          itemListElement: list.map(({ lesson, url: u }, i) => ({ '@type': 'ListItem', position: i + 1, name: lesson.title, url: `${SITE}${u}` })) },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Grammar', item: `${SITE}/grammar/` },
          { '@type': 'ListItem', position: 2, name: course.name, item: `${SITE}/grammar/${lang}/` },
          { '@type': 'ListItem', position: 3, name: `${level} checklist`, item: `${SITE}${curl}` },
        ] },
      ],
      hero: shell.hero({
        crumbs: `${langCrumb} › ${esc(level)}`,
        title: `${esc(course.name)} ${esc(level)} grammar checklist`,
        sub: `${list.length} topics for level ${esc(level)}`,
        lead: 'Tick off each rule once you can use it. Your ticks stay in this browser – print the page for a paper version.',
      }),
      body: `<div class="card lift" data-checklist="${esc(lang)}-${esc(level)}"><p class="label">Done: <span class="done-count">0 / ${list.length}</span></p><ul class="checklist">${
        list.map(({ lesson, url: u }) => `<li><input type="checkbox" value="${esc(lesson.id)}" aria-label="${esc(lesson.title)}"><div><a href="${u}">${esc(lesson.title)}</a><small>${esc(snippet(lesson.rule, 140))}</small></div></li>`).join('')}</ul></div>
<a class="btn cta-main" href="${APP}/start-course?course=${encodeURIComponent(course.id)}">🏴‍☠️ Practise ${esc(course.name)} ${esc(level)} for free</a>
<p class="crumbs">Other levels: ${checklists.filter((l) => l !== level).map((l) => `<a href="/grammar/${lang}/${l.toLowerCase()}-grammar-checklist">${esc(l)}</a>`).join(' · ') || '–'} · <a href="/grammar/${lang}/">All ${esc(course.name)} rules</a></p>${shell.updated()}`,
    }));
  }
  urls.push(`/grammar/${lang}/`);
  overview.push({ course, lang, count: items.length, levels, featured });
  fs.writeFileSync(path.join(out, lang, 'index.html'), page({
    title: `${course.name} grammar explained simply – ${items.length} free lessons | GrammarBay`,
    description: `${course.name} grammar from A1 upwards: ${items.length} short explanations with examples and free exercises.`,
    canonical: `/grammar/${lang}/`,
    alternates: translated.length ? [['en', `/grammar/${lang}/`], ...translated.map((code) => [code, `/grammar/${code}/${lang}/`]), ['x-default', `/grammar/${lang}/`]] : [],
    wide: true,
    hero: shell.hero({
      wide: true,
      crumbs: `<a href="/grammar/">Grammar</a> › ${esc(course.name)}`,
      title: `<span class="flag" aria-hidden="true">${esc(course.flag ?? '')}</span>${esc(course.name)} grammar`,
      sub: `${items.length} rules, explained simply`,
      lead: 'Each rule with a short answer, a pattern, examples and a quick check. Practise any of them for free in the app.',
      chips: levels.map((level) => `<span class="chip">${esc(level)} · ${byLevel.get(level).length}</span>`),
    }),
    body: `<div class="lift"><a class="btn" href="${APP}/">🏴‍☠️ Start ${esc(course.name)} for free</a>${translated.map((code) => ` <a class="btn blue" href="/grammar/${code}/${lang}/" hreflang="${code}" lang="${code}">${grammarI18n.STRINGS[code].explainedIn}</a>`).join('')}</div>
${featured.length ? `<h2><span class="ico">🧭</span>Tricky pairs, decided step by step</h2><div class="grid">${featured.map(({ lesson, url }) => `<a class="tile feat" href="${url}"><div class="top-row"><b>${esc(lesson.title)}</b><span class="lvl">${esc(lesson.level)}</span></div><span>${esc(snippet(lesson.rule, 90))}</span></a>`).join('')}</div>` : ''}
<div data-filter><h2><span class="ico">📚</span>All ${esc(course.name)} rules</h2>
<div class="tools"><input class="search" type="search" placeholder="Search ${items.length} rules…" aria-label="Search rules">
${levels.length > 1 ? `<div class="levels" role="group" aria-label="Level"><button type="button" data-level="all" aria-pressed="true">All</button>${levels.map((level) => `<button type="button" data-level="${esc(level)}" aria-pressed="false">${esc(level)}</button>`).join('')}</div>` : ''}</div>
<p class="empty">No rule matches your search.</p>${sections}</div>
${checklists.length ? `<h2><span class="ico">✅</span>Checklists by level</h2><ul class="related">${checklists.map((level) => `<li><a href="/grammar/${lang}/${level.toLowerCase()}-grammar-checklist">${esc(course.name)} ${esc(level)} checklist</a></li>`).join('')}</ul>` : ''}
${hasVerbs ? `<a class="btn blue" href="/verbs/${lang}/">${esc(course.name)} verb conjugation →</a>` : ''}
${uncheckedNote(course, 'If you find a mistake, please report it in the lesson.')}`,
  }));
}

// Overview of all languages, grouped like the app (world, regional, dialects, revived).
overview.sort((a, b) => b.count - a.count);
const total = overview.reduce((sum, { count }) => sum + count, 0);
const groups = CATEGORIES.map(([key, label]) => [label, overview.filter(({ course }) => (course.category ?? 'world') === key)])
  .concat([['More languages', overview.filter(({ course }) => !CATEGORIES.some(([key]) => key === (course.category ?? 'world')))]])
  .filter(([, list]) => list.length);
const featuredAll = overview.flatMap(({ course, featured }) => featured.map((item) => ({ course, ...item })));
fs.writeFileSync(path.join(out, 'index.html'), page({
  title: 'Grammar explained simply – free lessons in many languages | GrammarBay',
  description: 'Short, clear grammar explanations with examples for many languages, from A1 to C2 – and free exercises in the GrammarBay app.',
  canonical: '/grammar/',
  wide: true,
  hero: shell.hero({
    wide: true,
    title: 'Grammar, explained simply',
    sub: `${total.toLocaleString('en')} free rules in ${overview.length} languages`,
    lead: 'Every page explains one rule with a short answer, a pattern, examples and a quick check – and links to free exercises in the app.',
  }),
  body: `<div class="lift"><a class="btn" href="${APP}/">🏴‍☠️ Start learning for free</a></div>
${featuredAll.length ? `<h2><span class="ico">🧭</span>Tricky pairs, decided step by step</h2><div class="grid">${featuredAll.map(({ course, lesson, url }) =>
    `<a class="tile feat" href="${url}"><div class="top-row"><b>${esc(course.flag ?? '')} ${esc(lesson.title)}</b><span class="lvl">${esc(lesson.level)}</span></div><span>${esc(course.name)} · ${esc(snippet(lesson.rule, 80))}</span></a>`).join('')}</div>` : ''}
<div data-filter><div class="tools"><input class="search" type="search" placeholder="Find a language…" aria-label="Find a language"></div><p class="empty">No language matches your search.</p>
${groups.map(([label, list]) => `<section data-group><h2>${esc(label)}</h2><div class="grid">${list.map(({ course, lang, count, levels }) =>
    `<a class="tile lang" href="/grammar/${lang}/" data-item="${searchKey(course.name, course.id)}" data-level="all"><span class="flag" aria-hidden="true">${esc(course.flag ?? '')}</span><div><b>${esc(course.name)}</b><span>${count} rules · ${esc(levels[0])}${levels.length > 1 ? `–${esc(levels[levels.length - 1])}` : ''}</span></div></a>`).join('')}</div></section>`).join('')}</div>`,
}));

// Sitemap: replace the grammar block, keep everything else.
const sitemapFile = path.join(repo, 'sitemap.xml');
let sitemap = fs.readFileSync(sitemapFile, 'utf8').replace(/\s*<!-- grammar:start -->[\s\S]*<!-- grammar:end -->/, '');
const block = `\n  <!-- grammar:start -->\n${urls.map((url) => `  <url><loc>${SITE}${url}</loc></url>`).join('\n')}\n  <!-- grammar:end -->`;
sitemap = sitemap.replace('</urlset>', `${block}\n</urlset>`);
fs.writeFileSync(sitemapFile, sitemap);
console.log(`Wrote ${urls.length} grammar pages for ${overview.length} languages.`);
