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
ul.cols{columns:2 180px;padding:0;list-style:none}ul.cols li{margin:4px 0;break-inside:avoid}ul.cols a{color:var(--navy);font-weight:700;text-decoration:none}
ul.cols span{color:var(--soft);font-size:14px}.facts{color:var(--soft);font-size:15px}`;

function page({ title, description, canonical, body, jsonLd, lang = 'en' }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${canonical}"><link rel="icon" href="${APP}/favicon.ico">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}${APP}/pwa-512.png"><meta property="og:type" content="article">
<link rel="stylesheet" href="/grammar/grammar.css"><link rel="stylesheet" href="/verbs/verbs.css">
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : ''}
</head><body><header><a href="/verbs/">Grammar<span>Bay</span></a></header><main data-lang="${esc(lang)}">${body}</main>
<footer>Free conjugation tables and grammar lessons · <a href="/grammar/">Grammar</a> · <a href="${APP}/">GrammarBay app</a> · <a href="${APP}/privacy">Privacy</a> · <a href="${APP}/imprint">Imprint</a></footer>
</body></html>
`;
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'verbs.css'), extraStyle);
const urls = ['/verbs/'];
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
    const title = `${item.verb} conjugation – ${course.name} verb “${item.meaning.split(/[;,]/)[0]}”, all tenses | GrammarBay`;
    const description = `Conjugate the ${course.name} verb ${item.verb} (${meaning}): ${tenseNames.slice(0, 4).join(', ')} and more, in every person. Free tables and exercises.`;
    fs.writeFileSync(path.join(out, lang, `${item.url.split('/').pop()}.html`), page({
      title, description, canonical: item.url, lang: course.id,
      jsonLd: { '@context': 'https://schema.org', '@type': 'LearningResource', name: `${course.name} verb ${item.verb}: conjugation`,
        inLanguage: 'en', learningResourceType: 'Conjugation table', isAccessibleForFree: true,
        about: `${course.name} verbs`, provider: { '@type': 'Organization', name: 'GrammarBay', url: SITE } },
      body: `<div class="crumbs"><a href="/verbs/">Verbs</a> › <a href="/verbs/${lang}/">${esc(course.name)}</a> › #${item.rank} of ${items.length}</div>
<h1><span dir="${dir}">${esc(item.verb)}</span> – ${esc(course.name)} conjugation</h1>
<p><b>Meaning:</b> ${esc(meaning)}. One of the ${items.length} most used ${esc(course.name)} verbs, with ${tables.tenses.length} tenses and forms below.</p>${facts}
<p><a href="${APP}/verb?course=${encodeURIComponent(course.id)}&amp;verb=${encodeURIComponent(item.verb)}"><b>▶ Practise ${esc(item.verb)} in the free app</b></a></p>
<div class="grid">${cards}</div>
<a class="cta" href="${APP}/verb?course=${encodeURIComponent(course.id)}&amp;verb=${encodeURIComponent(item.verb)}">🏴‍☠️ Learn ${esc(course.name)} for free with GrammarBay</a>
<p class="crumbs">${near ? `More verbs: ${near} · ` : ''}<a href="/verbs/${lang}/">All ${items.length} ${esc(course.name)} verbs</a> · <a href="/grammar/${lang}/">${esc(course.name)} grammar</a></p>`,
    }));
  });

  urls.push(`/verbs/${lang}/`);
  overview.push({ course, lang, count: items.length });
  fs.writeFileSync(path.join(out, lang, 'index.html'), page({
    title: `${course.name} verbs: the ${items.length} most used, conjugated in all tenses | GrammarBay`,
    description: `Conjugation tables for the ${items.length} most common ${course.name} verbs, from ${items.slice(0, 4).map((item) => item.verb).join(', ')} onwards. Free, with exercises in the app.`,
    canonical: `/verbs/${lang}/`, lang: course.id,
    body: `<div class="crumbs"><a href="/verbs/">Verbs</a> › ${esc(course.name)}</div><h1>${esc(course.name)} verbs</h1>
<p>The ${items.length} most used ${esc(course.name)} verbs, most frequent first. Each page shows every tense in every person.</p>
<ul class="cols">${items.map((item) => `<li><a href="${item.url}" dir="${dir}">${esc(item.verb)}</a> <span>${esc(course.id === 'en' ? item.meaning : item.meaning.split(';')[0])}</span></li>`).join('')}</ul>
<a class="cta" href="${APP}/verbs?course=${encodeURIComponent(course.id)}">Practise ${esc(course.name)} verbs for free</a>`,
  }));
}

overview.sort((a, b) => a.course.name.localeCompare(b.course.name));
fs.writeFileSync(path.join(out, 'index.html'), page({
  title: `Verb conjugation in ${overview.length} languages – free tables | GrammarBay`,
  description: `Conjugation tables for the 200 most used verbs in ${overview.length} languages, from Spanish and French to Irish, Welsh and Yiddish. Every tense, every person, free.`,
  canonical: '/verbs/',
  body: `<h1>Verb conjugation in ${overview.length} languages</h1><p>Pick a language: the 200 most used verbs, each with every tense in every person.</p>
<ul class="cols">${overview.map(({ course, lang, count }) => `<li><a href="/verbs/${lang}/">${esc(course.name)}</a> <span>${count} verbs</span></li>`).join('')}</ul>
<a class="cta" href="${APP}/">Open GrammarBay</a>`,
}));

// Sitemap: replace the verbs block, keep everything else.
const sitemapFile = path.join(repo, 'sitemap.xml');
let sitemap = fs.readFileSync(sitemapFile, 'utf8').replace(/\s*<!-- verbs:start -->[\s\S]*<!-- verbs:end -->/, '');
const today = new Date().toISOString().slice(0, 10);
const block = `\n  <!-- verbs:start -->\n${urls.map((url) => `  <url><loc>${SITE}${url}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n  <!-- verbs:end -->`;
sitemap = sitemap.replace('</urlset>', `${block}\n</urlset>`);
fs.writeFileSync(sitemapFile, sitemap);
console.log(`Wrote ${urls.length} verb pages for ${overview.length} languages.`);
