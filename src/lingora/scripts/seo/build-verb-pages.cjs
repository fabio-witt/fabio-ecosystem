/**
 * Static verb conjugation pages for search engines: one page per verb
 * ("tener conjugation – Spanish verb, all tenses") with every tense from the
 * app's verb books, an overview per language and one for all. Every page links
 * into the app's verb page and the course.
 *
 *   node scripts/seo/build-verb-pages.cjs
 *
 * Writes /verbs/** at the repo root and the verb URLs into sitemap.xml. Uses
 * the grammar pages' stylesheet (/grammar/grammar.css).
 */
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('../tests/load.cjs');
const shell = require('./site-shell.cjs');
const { TENSES, EXTRA, RU_MEANING } = require('./verbs-i18n.cjs');

const repo = path.resolve(__dirname, '../../../..');
const courses = JSON.parse(fs.readFileSync(path.join(repo, 'src/grammarfirst/lingora-courses.json'), 'utf8'));
const { verbBookFor } = load('features/learn/verbs/index.ts');
const out = path.join(repo, 'verbs');
const SITE = 'https://grammarbay.com';
const APP = '/grammarfirst/lingora';

const esc = (text) => String(text ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (text) => String(text).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/ß/g, 'ss').replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/[ðđ]/g, 'd').replace(/ł/g, 'l').replace(/ı/g, 'i')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

// Latin letters for addresses in other scripts (говорить → govorit).
const CYRILLIC = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' };
const GREEK = { α: 'a', β: 'v', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'i', θ: 'th', ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'x', ο: 'o', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'y', φ: 'f', χ: 'ch', ψ: 'ps', ω: 'o' };
const ARABIC = { 'ا': 'a', 'أ': 'a', 'إ': 'i', 'آ': 'a', 'ء': '', 'ؤ': '', 'ئ': '', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd', 'ط': 't', 'ظ': 'z', 'ع': '', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ى': 'a', 'ة': 'a', '\u064E': 'a', '\u064F': 'u', '\u0650': 'i', '\u0651': '*', '\u0652': '' };
function latin(text, id, tables) {
  if (id === 'ja') return tables.extra.find(([label]) => label === 'Romaji')?.[1] ?? '';
  const map = id === 'ru' ? CYRILLIC : id === 'el' ? GREEK : id === 'ar' ? ARABIC : null;
  if (!map) return text;
  let result = '';
  for (const char of text.toLowerCase().normalize(id === 'el' ? 'NFD' : 'NFC')) {
    if (char === '\u0651') { result += result.slice(-1); continue; }
    result += map[char] ?? (/[a-z0-9 -]/.test(char) ? char : '');
  }
  return result.replace(/^a(?=[aiu])/, '').replace(/aa+/g, 'a').replace(/([aiu])\1+/g, '$1');
}

const extraStyle = `table.conj{width:100%;border-collapse:collapse}table.conj td{padding:6px 4px;border-bottom:1px solid var(--line);vertical-align:top}
table.conj td:first-child{color:var(--soft);width:38%;font-size:15px}table.conj td:last-child{font-weight:700}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}.grid .card{margin:0}
.grid h2{margin:0 0 2px;font-size:18px}.hint{color:var(--soft);font-size:14px;margin:0 0 8px}
ul.cols{columns:2 180px;padding:0;list-style:none}ul.cols li{margin:4px 0;break-inside:avoid}ul.cols a{color:var(--navy);font-weight:800;text-decoration:none}
.grid h2{display:block}
ul.cols span{color:var(--soft);font-size:14px}.facts{color:var(--soft);font-size:15px}`;

function page({ title, description, canonical, body, jsonLd, lang = 'en', htmlLang = 'en', alternates = [] }) {
  return `<!doctype html>
<html lang="${htmlLang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${canonical}">${alternates.map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="${SITE}${href}">`).join('')}<link rel="icon" href="${APP}/favicon.ico">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="article"><meta property="og:url" content="${SITE}${canonical}">${shell.ogTags('verbs')}
<meta name="theme-color" content="#0B2B45">
<link rel="stylesheet" href="/grammar/grammar.css"><link rel="stylesheet" href="/verbs/verbs.css"><script src="/grammar/site.js" defer></script>
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : ''}
</head><body>${shell.header('verbs')}<main id="main" data-lang="${esc(lang)}">${body}</main>
${shell.footer}
</body></html>
`;
}

// Quick check from the tables themselves: pick the right form for a person (the other options are forms of the same tense).
// Some verb books repeat the pronoun in the form ("ich" → "ich gehe"); the quiz and summary show the bare form.
function bare(person, form) {
  for (const alt of String(person).split('/').map((x) => x.trim()).filter(Boolean)) {
    if (String(form).startsWith(`${alt} `)) return String(form).slice(alt.length + 1);
  }
  return String(form);
}
function verbQuiz(tables, rank, dir) {
  const questions = [];
  tables.tenses.slice(0, 4).forEach((tense, t) => {
    if (questions.length >= 3) return;
    const rows = tense.rows.filter(([person, form]) => person && form).map(([person, form]) => [person, bare(person, form)]);
    if (rows.length < 3) return;
    const [person, form] = rows[(rank + t * 2) % rows.length];
    const others = [...new Set(rows.map(([, f]) => f))].filter((f) => f !== form).slice(0, 2);
    if (others.length < 2) return;
    const options = [form, ...others];
    const shift = (rank + t) % options.length;
    const shuffled = [...options.slice(shift), ...options.slice(0, shift)];
    questions.push(`<div class="q"><p>${esc(tense.name)}: <span dir="${dir}">${esc(person)}</span> ___</p><div class="opts">${
      shuffled.map((o) => `<button type="button" dir="${dir}" data-ok="${o === form ? 1 : 0}">${esc(o)}</button>`).join('')}</div><p class="fb" aria-live="polite"></p>
<details class="reveal"><summary>Show answer</summary><span dir="${dir}">${esc(person)} ${esc(form)}</span></details></div>`);
  });
  return questions.join('');
}

// German verbs also get pages with Russian and German texts (same tables, hreflang-linked).
const LOCALIZED = { de: true };
const localAlternates = (lang, name) => [['en', `/verbs/${lang}/${name}`], ['de', `/verbs/de/${lang}/${name}`], ['ru', `/verbs/ru/${lang}/${name}`], ['x-default', `/verbs/${lang}/${name}`]];
const L = {
  ru: { verbs: 'Глаголы', lang: 'Немецкий язык', of: (rank, n) => `№ ${rank} из ${n}`, h1: (v) => `${v} – спряжение немецкого глагола`,
    title: (v, m) => `Спряжение глагола ${v} (${m}) – все времена | GrammarBay`,
    description: (v, m) => `Спряжение немецкого глагола ${v} (${m}): Präsens, Perfekt, Präteritum, Futur, Konjunktiv и Imperativ во всех лицах. Бесплатно, с упражнениями.`,
    meaning: (m, n, t) => `<b>Перевод:</b> ${m}. Один из ${n} самых частых немецких глаголов – ниже все ${t} времён и форм.`,
    aux: (a) => a === 'sein' ? 'Perfekt образуется с <b>sein</b> (движение или изменение состояния).' : 'Perfekt образуется с <b>haben</b>.',
    practise: (v) => `▶ Тренировать ${v} в бесплатном приложении`, cta: '🏴‍☠️ Учить немецкий бесплатно – с объяснениями на русском',
    more: 'Другие глаголы', all: (n) => `Все ${n} немецких глаголов`, grammar: 'Грамматика немецкого на русском', grammarUrl: '/grammar/ru/german/',
    article: ['/articles/ru/praeteritum-ili-perfekt', 'Präteritum или Perfekt?'], also: 'Также на',
    indexTitle: (n) => `Спряжение немецких глаголов: ${n} самых частых глаголов во всех временах | GrammarBay`,
    indexDescription: (n, list) => `Таблицы спряжения ${n} самых частых немецких глаголов с переводом на русский: ${list} и другие. Бесплатно.`,
    indexH1: 'Спряжение немецких глаголов', indexLead: (n) => `${n} самых частых немецких глаголов с переводом – на каждой странице все времена во всех лицах.`,
    indexCta: 'Тренировать немецкие глаголы бесплатно' },
  de: { verbs: 'Verben', lang: 'Deutsch', of: (rank, n) => `Nr. ${rank} von ${n}`, h1: (v) => `${v} konjugieren`,
    title: (v) => `${v} konjugieren – Konjugation in allen Zeitformen | GrammarBay`,
    description: (v) => `Konjugation von ${v}: Präsens, Perfekt, Präteritum, Futur, Konjunktiv I und II und Imperativ in allen Personen – übersichtlich und kostenlos.`,
    meaning: (m, n, t) => `Eines der ${n} häufigsten deutschen Verben – unten alle ${t} Zeitformen und Modi in allen Personen.`,
    aux: (a) => `Das Perfekt bildet man mit <b>${a}</b>${a === 'sein' ? ' (Bewegung oder Zustandsveränderung)' : ''}.`,
    practise: (v) => `▶ ${v} kostenlos in der App üben`, cta: '🏴‍☠️ Deutsch kostenlos mit GrammarBay lernen',
    more: 'Weitere Verben', all: (n) => `Alle ${n} deutschen Verben`, grammar: 'Ratgeber zur deutschen Grammatik', grammarUrl: '/articles/de/',
    article: ['/articles/de/praeteritum-oder-perfekt', 'Präteritum oder Perfekt?'], also: 'Auch auf',
    indexTitle: (n) => `Deutsche Verben konjugieren: die ${n} häufigsten Verben in allen Zeitformen | GrammarBay`,
    indexDescription: (n, list) => `Konjugationstabellen der ${n} häufigsten deutschen Verben: ${list} und mehr – alle Zeitformen, alle Personen, kostenlos.`,
    indexH1: 'Deutsche Verben konjugieren', indexLead: (n) => `Die ${n} häufigsten deutschen Verben, die häufigsten zuerst. Jede Seite zeigt alle Zeitformen in allen Personen.`,
    indexCta: 'Deutsche Verben kostenlos üben' },
};
function localized(locale, course, lang, items, book, dir) {
  const t = L[locale];
  const base = `/verbs/${locale}/${lang}`;
  fs.mkdirSync(path.join(out, locale, lang), { recursive: true });
  const meaningOf = (item) => (locale === 'ru' ? RU_MEANING[item.verb] : '') || '';
  items.forEach((item, index) => {
    const name = item.url.split('/').pop();
    const url = `${base}/${name}`;
    const tables = book.conjugate(item.verb);
    const aux = tables.extra.find(([label]) => label === 'Hilfsverb')?.[1];
    const cards = tables.tenses.map((tense) => `<div class="card"><h2 lang="de">${esc(tense.name)}</h2><p class="hint">${esc(TENSES[locale][tense.name] ?? tense.hint)}</p>
<table class="conj" lang="de">${tense.rows.map(([person, form]) => `<tr><td>${esc(person)}</td><td>${esc(form)}</td></tr>`).join('')}</table></div>`).join('');
    const facts = `<p class="facts">${tables.extra.map(([label, value]) => `${esc(EXTRA[locale][label] ?? label)}: <b lang="de">${esc(value)}</b>`).join(' · ')}</p>`;
    const near = [items[index - 1], items[index + 1]].filter(Boolean).map((other) => `<a href="${base}/${other.url.split('/').pop()}" lang="de">${esc(other.verb)}</a>`).join(' · ');
    const appUrl = `${APP}/verb?course=${encodeURIComponent(course.id)}&amp;verb=${encodeURIComponent(item.verb)}`;
    const meaning = meaningOf(item);
    fs.writeFileSync(path.join(out, locale, lang, `${name}.html`), page({
      title: t.title(item.verb, meaning), description: t.description(item.verb, meaning), canonical: url, lang: course.id, htmlLang: locale,
      alternates: localAlternates(lang, name),
      jsonLd: { '@context': 'https://schema.org', '@type': 'LearningResource', name: t.h1(item.verb), inLanguage: locale, learningResourceType: 'Conjugation table',
        isAccessibleForFree: true, about: 'German verbs', provider: { '@type': 'Organization', name: 'GrammarBay', url: SITE } },
      body: `<div class="crumbs"><a href="/verbs/">${t.verbs}</a> › <a href="${base}/">${t.lang}</a> › ${t.of(item.rank, items.length)}</div>
<h1><span lang="de">${esc(item.verb)}</span>${locale === 'ru' ? ' – спряжение немецкого глагола' : ' konjugieren'}</h1>
<p>${t.meaning(esc(meaning), items.length, tables.tenses.length)} ${aux ? t.aux(aux) : ''}</p>${facts}
<p><a href="${appUrl}"><b>${esc(t.practise(item.verb))}</b></a></p>
<p class="facts">${t.also}: <a href="${item.url}" hreflang="en" lang="en">English</a> · ${locale === 'ru' ? `<a href="/verbs/de/${lang}/${name}" hreflang="de" lang="de">Deutsch</a>` : `<a href="/verbs/ru/${lang}/${name}" hreflang="ru" lang="ru">Русский</a>`}</p>
<div class="grid">${cards}</div>
<a class="cta" href="${appUrl}">${t.cta}</a>
<p class="crumbs">${near ? `${t.more}: ${near} · ` : ''}<a href="${base}/">${t.all(items.length)}</a> · <a href="${t.grammarUrl}">${t.grammar}</a> · <a href="${t.article[0]}">${t.article[1]}</a></p>`,
    }));
    urls.push(url);
  });
  fs.writeFileSync(path.join(out, locale, lang, 'index.html'), page({
    title: t.indexTitle(items.length), description: t.indexDescription(items.length, items.slice(0, 4).map((item) => item.verb).join(', ')),
    canonical: `${base}/`, lang: course.id, htmlLang: locale, alternates: localAlternates(lang, ''),
    body: `<div class="crumbs"><a href="/verbs/">${t.verbs}</a> › ${t.lang}</div><h1>${t.indexH1}</h1><p>${t.indexLead(items.length)}</p>
<ul class="cols">${items.map((item) => `<li><a href="${base}/${item.url.split('/').pop()}" lang="de">${esc(item.verb)}</a>${meaningOf(item) ? ` <span>${esc(meaningOf(item))}</span>` : ''}</li>`).join('')}</ul>
<a class="cta" href="${APP}/verbs?course=${encodeURIComponent(course.id)}">${t.indexCta}</a>`,
  }));
  urls.push(`${base}/`);
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'verbs.css'), extraStyle);
const urls = ['/verbs/'];
const csvRows = [];
const overview = [];

for (const course of courses) {
  const book = verbBookFor(course.id);
  if (!book) continue;
  const lang = slug(course.name);
  const dir = course.id === 'ar' ? 'rtl' : 'auto';
  fs.mkdirSync(path.join(out, lang), { recursive: true });
  const used = new Set();
  const items = [];
  book.verbs.forEach(([verb, meaning], index) => {
    let name = slug(latin(verb, course.id, book.conjugate(verb))) || `verb-${index + 1}`;
    if (used.has(name)) name = `${name}-${slug(String(meaning).split(/[;,(]/)[0])}`;
    if (used.has(name)) name = `${name}-${index + 1}`;
    used.add(name);
    const url = `/verbs/${lang}/${name}`;
    urls.push(url);
    items.push({ verb, meaning, url, rank: index + 1 });
    csvRows.push([course.name, course.id, index + 1, verb, course.id === 'en' ? '' : String(meaning).split(';')[0].trim(), `${SITE}${url}`]);
  });

  items.forEach((item, index) => {
    const tables = book.conjugate(item.verb);
    const meaning = course.id === 'en' ? `German: ${item.meaning}` : item.meaning;
    const tenseNames = tables.tenses.map((tense) => tense.name);
    const cards = tables.tenses.map((tense) => `<div class="card"><h2 dir="auto">${esc(tense.name)}</h2>${tense.hint ? `<p class="hint">${esc(tense.hint)}</p>` : ''}
<table class="conj">${tense.rows.map(([person, form]) => `<tr><td dir="${dir}">${esc(person)}</td><td dir="${dir}">${esc(form)}</td></tr>`).join('')}</table></div>`).join('');
    const facts = tables.extra.length ? `<p class="facts">${tables.extra.map(([label, value]) => `${esc(label)}: <b dir="${dir}">${esc(value)}</b>`).join(' · ')}</p>` : '';
    const near = [items[index - 1], items[index + 1]].filter(Boolean)
      .map((other) => `<a href="${other.url}" dir="${dir}">${esc(other.verb)}</a>`).join(' · ');
    const quiz = verbQuiz(tables, item.rank, dir);
    const practise = `${APP}/verb?course=${encodeURIComponent(course.id)}&amp;verb=${encodeURIComponent(item.verb)}`;
    const first = tables.tenses[0];
    const short = first?.rows?.length ? `${first.name}: ${first.rows.slice(0, 3).map(([p, f]) => `${p} ${bare(p, f)}`).join(', ')}…` : '';
    const title = `${item.verb} conjugation – ${course.name} verb “${item.meaning.split(/[;,]/)[0]}”, all tenses | GrammarBay`;
    const description = `Conjugate the ${course.name} verb ${item.verb} (${meaning}): ${tenseNames.slice(0, 4).join(', ')} and more, in every person. Free tables and exercises.`;
    fs.writeFileSync(path.join(out, lang, `${item.url.split('/').pop()}.html`), page({
      title, description, canonical: item.url, lang: course.id,
      alternates: LOCALIZED[course.id] ? localAlternates(lang, item.url.split('/').pop()) : [],
      jsonLd: { '@context': 'https://schema.org', '@graph': [
        { '@type': 'LearningResource', name: `${course.name} verb ${item.verb}: conjugation`, dateModified: '',
          inLanguage: 'en', learningResourceType: 'Conjugation table', isAccessibleForFree: true, educationalUse: 'practice',
          about: `${course.name} verbs`, provider: { '@type': 'Organization', name: 'GrammarBay', url: SITE } },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Verbs', item: `${SITE}/verbs/` },
          { '@type': 'ListItem', position: 2, name: `${course.name} verbs`, item: `${SITE}/verbs/${lang}/` },
          { '@type': 'ListItem', position: 3, name: item.verb, item: `${SITE}${item.url}` },
        ] },
      ] },
      body: `<div class="crumbs"><a href="/verbs/">Verbs</a> › <a href="/verbs/${lang}/">${esc(course.name)}</a> › #${item.rank} of ${items.length}</div>
<h1><span dir="${dir}">${esc(item.verb)}</span> – ${esc(course.name)} conjugation</h1>
<div class="card answer"><div class="label">In short</div><p><span dir="${dir}">${esc(item.verb)}</span> means “${esc(meaning)}”. ${short ? `<span dir="${dir}">${esc(short)}</span>` : ''}</p></div>
<p>One of the ${items.length} most used ${esc(course.name)} verbs (#${item.rank}), with ${tables.tenses.length} tenses and forms below.</p>${facts}
<p><a href="${practise}"><b>▶ Practise ${esc(item.verb)} in the free app</b></a></p>${LOCALIZED[course.id] ? `
<p class="facts">Also in: <a href="/verbs/de/${lang}/${item.url.split('/').pop()}" hreflang="de" lang="de">Deutsch</a> · <a href="/verbs/ru/${lang}/${item.url.split('/').pop()}" hreflang="ru" lang="ru">Русский</a></p>` : ''}
<div class="grid">${cards}</div>
${quiz ? `<h2 id="check">✅ Quick check: ${esc(item.verb)}</h2><div class="card check">${quiz}<div class="score" aria-live="polite"><span class="res"></span><a class="btn blue" href="${practise}">Practise all forms</a></div></div>` : ''}
<a class="cta" href="${APP}/verb?course=${encodeURIComponent(course.id)}&amp;verb=${encodeURIComponent(item.verb)}">🏴‍☠️ Learn ${esc(course.name)} for free with GrammarBay</a>
<p class="crumbs">${near ? `More verbs: ${near} · ` : ''}<a href="/verbs/${lang}/">All ${items.length} ${esc(course.name)} verbs</a> · <a href="/grammar/${lang}/">${esc(course.name)} grammar</a></p>${shell.updated()}`,
    }));
  });

  if (LOCALIZED[course.id]) for (const locale of ['ru', 'de']) localized(locale, course, lang, items, book, dir);
  urls.push(`/verbs/${lang}/`);
  overview.push({ course, lang, count: items.length });
  fs.writeFileSync(path.join(out, lang, 'index.html'), page({
    title: `${course.name} verbs: the ${items.length} most used, conjugated in all tenses | GrammarBay`,
    description: `Conjugation tables for the ${items.length} most common ${course.name} verbs, from ${items.slice(0, 4).map((item) => item.verb).join(', ')} onwards. Free, with exercises in the app.`,
    canonical: `/verbs/${lang}/`, lang: course.id,
    alternates: LOCALIZED[course.id] ? localAlternates(lang, '') : [],
    body: `<div class="crumbs"><a href="/verbs/">Verbs</a> › ${esc(course.name)}</div><h1>${esc(course.name)} verbs</h1>
<p>The ${items.length} most used ${esc(course.name)} verbs, most frequent first. Each page shows every tense in every person.</p>
<ul class="cols">${items.map((item) => `<li><a href="${item.url}" dir="${dir}">${esc(item.verb)}</a> <span>${esc(course.id === 'en' ? item.meaning : item.meaning.split(';')[0])}</span></li>`).join('')}</ul>
<a class="cta" href="${APP}/verbs?course=${encodeURIComponent(course.id)}">Practise ${esc(course.name)} verbs for free</a>`,
  }));
}

overview.sort((a, b) => a.course.name.localeCompare(b.course.name));
// Open dataset: the most used verbs per language (CC BY 4.0), linked from /verbs/.
const csvCell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
fs.writeFileSync(path.join(out, 'grammarbay-top-verbs.csv'), ['language,language_code,rank,verb,meaning_en,url',
  ...csvRows.map((r) => r.map(csvCell).join(','))].join('\n') + '\n');
fs.writeFileSync(path.join(out, 'index.html'), page({
  title: `Verb conjugation in ${overview.length} languages – free tables | GrammarBay`,
  description: `Conjugation tables for the 200 most used verbs in ${overview.length} languages, from Spanish and French to Irish, Welsh and Yiddish. Every tense, every person, free.`,
  canonical: '/verbs/',
  body: `<h1>Verb conjugation in ${overview.length} languages</h1><p>Pick a language: the 200 most used verbs, each with every tense in every person.</p>
<ul class="cols">${overview.map(({ course, lang, count }) => `<li><a href="/verbs/${lang}/">${esc(course.name)}</a> <span>${count} verbs</span></li>`).join('')}</ul>
<h2>📦 Open dataset: the most used verbs in ${overview.length} languages</h2>
<div class="card"><p>All ${csvRows.length.toLocaleString('en')} verbs on these pages as one CSV file: language, frequency rank, verb, English meaning and link. Free to use under <a href="https://creativecommons.org/licenses/by/4.0/" rel="license noopener">CC BY 4.0</a> – please credit “GrammarBay (grammarbay.com)” with a link.</p>
<p><a class="btn inline" href="/verbs/grammarbay-top-verbs.csv" download>⬇ Download CSV</a></p></div>
<a class="cta" href="${APP}/">Open GrammarBay</a>`,
  jsonLd: { '@context': 'https://schema.org', '@type': 'Dataset', name: `Most used verbs in ${overview.length} languages`, dateModified: '',
    description: `Frequency-ranked lists of the ${csvRows.length} most used verbs in ${overview.length} languages with English meanings, as used in the GrammarBay conjugation tables.`,
    url: `${SITE}/verbs/`, license: 'https://creativecommons.org/licenses/by/4.0/', isAccessibleForFree: true,
    creator: { '@type': 'Organization', name: 'GrammarBay', url: `${SITE}/` },
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE}/verbs/grammarbay-top-verbs.csv` }] },
}));

// Sitemap: replace the verbs block, keep everything else.
const sitemapFile = path.join(repo, 'sitemap.xml');
let sitemap = fs.readFileSync(sitemapFile, 'utf8').replace(/\s*<!-- verbs:start -->[\s\S]*<!-- verbs:end -->/, '');
const block = `\n  <!-- verbs:start -->\n${urls.map((url) => `  <url><loc>${SITE}${url}</loc></url>`).join('\n')}\n  <!-- verbs:end -->`;
sitemap = sitemap.replace('</urlset>', `${block}\n</urlset>`);
fs.writeFileSync(sitemapFile, sitemap);
console.log(`Wrote ${urls.length} verb pages for ${overview.length} languages.`);
