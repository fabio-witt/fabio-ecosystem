/**
 * Static grammar pages for search engines: one page per lesson
 * ("Russian: -то and -нибудь – someone, anyone") in one fixed structure:
 * short answer, pattern, table, explanation, examples, common mistakes,
 * a quick check (works without the app), tip, "Practise now" and related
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

const style = `:root{--bg:#F6F1E7;--card:#FFFDF8;--ink:#1C2430;--soft:#5B6573;--navy:#0F4C75;--gold:#F2B705;--line:#E6DFCF}
@media (prefers-color-scheme:dark){:root{--bg:#0E141B;--card:#16202B;--ink:#EEF2F6;--soft:#A9B4C0;--navy:#7CC7E8;--line:#24313F}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
header{background:#0F4C75;color:#fff;padding:14px 16px}header a{color:#fff;text-decoration:none;font-weight:900;font-size:20px}header span{color:#F2B705}
main{max-width:760px;margin:0 auto;padding:20px 16px 48px}h1{font-size:30px;line-height:1.2;margin:8px 0 12px}h2{font-size:20px;margin:28px 0 8px}
.crumbs{font-size:14px;color:var(--soft)}.crumbs a{color:var(--navy)}.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 18px;margin:14px 0}
.pattern{border:2px dashed var(--navy);border-radius:14px;padding:12px 14px;font-weight:700;white-space:pre-line}
.ex{border-bottom:1px solid var(--line);padding:10px 0}.ex:last-child{border:0}.ex b{display:block;font-size:19px}.ex span{color:var(--soft)}
.cta{display:block;text-align:center;background:var(--gold);color:#2B2000;font-weight:900;font-size:18px;padding:15px;border-radius:14px;text-decoration:none;margin:22px 0;border-bottom:4px solid #C99600}
ul.list{padding:0;list-style:none}ul.list li{margin:6px 0}ul.list a{color:var(--navy);font-weight:700;text-decoration:none}
footer{text-align:center;font-size:13px;color:var(--soft);padding:24px}footer a{color:var(--soft)}
.answer{border-left:6px solid var(--gold)}.answer p{margin:4px 0;font-size:19px;font-weight:700}.label{font-size:13px;font-weight:900;letter-spacing:.06em;color:var(--navy);text-transform:uppercase}
table{border-collapse:collapse;width:100%;font-size:16px}th,td{border-bottom:1px solid var(--line);padding:7px 8px;text-align:left}th{color:var(--soft);font-size:14px}
.mistake{padding:8px 0;border-bottom:1px solid var(--line)}.mistake:last-child{border:0}.bad{color:#B3261E;text-decoration:line-through}.good{color:#1E7B34;font-weight:800}
.q{padding:10px 0;border-bottom:1px solid var(--line)}.q:last-child{border:0}.q p{margin:0 0 8px;font-weight:700}.opts{display:flex;flex-wrap:wrap;gap:8px}
.opts button{font:inherit;padding:8px 14px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}
.opts button.right{border-color:#1E7B34;background:#E3F4E6;color:#14532D}.opts button.wrong{border-color:#B3261E;background:#FBE4E2;color:#7F1D1D}
details{margin-top:6px;color:var(--soft)}summary{cursor:pointer;color:var(--navy);font-weight:700}
.related{display:flex;flex-wrap:wrap;gap:8px;padding:0;list-style:none}.related a{display:inline-block;padding:6px 12px;border:1px solid var(--line);border-radius:999px;background:var(--card);color:var(--navy);text-decoration:none;font-weight:700;font-size:15px}
.tree.js .node{display:none}.tree.js .node.on{display:block}.tree .node{padding:6px 0}.tree:not(.js) .node{border-bottom:1px solid var(--line)}
.tq{font-weight:800;font-size:18px;margin:0 0 10px}.steps{display:flex;flex-direction:column;gap:8px}
.steps button,.again{font:inherit;text-align:left;padding:11px 14px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}
.steps button:hover{border-color:var(--navy)}.verdict{font-size:24px;font-weight:900;color:var(--navy);margin:2px 0 6px}.tex{font-style:italic}.again{margin-top:8px;font-weight:700}`;

// Quick check without the app: tap an option, see right/wrong and the reason.
const quiz = `document.querySelectorAll('.q').forEach(function(q){q.querySelectorAll('.opts button').forEach(function(b){b.addEventListener('click',function(){
q.querySelectorAll('.opts button').forEach(function(o){o.disabled=true;if(o.dataset.ok==='1')o.classList.add('right')});
if(b.dataset.ok!=='1')b.classList.add('wrong');var d=q.querySelector('details');if(d)d.open=true;});});});`;

// Decision trees: one step visible at a time; all steps stay in the HTML for readers without JavaScript.
const trees = require('./decision-trees.cjs');
function renderTree(tree) {
  const node = (id, n) => n.answer
    ? `<div class="node${id === tree.start ? ' on' : ''}" data-node="${id}"><div class="label">Use</div><p class="verdict">${esc(n.answer)}</p><p>${esc(n.why)}</p><p class="tex">${esc(n.ex)}</p><button type="button" class="again" data-go="${tree.start}">↺ Start again</button></div>`
    : `<div class="node${id === tree.start ? ' on' : ''}" data-node="${id}"><p class="tq">${esc(n.q)}</p><div class="steps">${
      n.options.map((o) => `<button type="button" data-go="${o.go}">${esc(o.label)}</button>`).join('')}</div></div>`;
  return `<h2>Decide step by step</h2><div class="card tree">${Object.entries(tree.nodes).map(([id, n]) => node(id, n)).join('')}</div>`;
}
const treeJs = `document.querySelectorAll('.tree').forEach(function(t){t.classList.add('js');t.addEventListener('click',function(e){var b=e.target.closest('button[data-go]');if(!b)return;
t.querySelectorAll('.node').forEach(function(n){n.classList.toggle('on',n.dataset.node===b.dataset.go)});});});`;

function page({ title, description, canonical, body, jsonLd }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${canonical}"><link rel="icon" href="${APP}/favicon.ico">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}${APP}/pwa-512.png"><meta property="og:type" content="article">
<link rel="stylesheet" href="/grammar/grammar.css">
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : ''}
${body.includes('class="q"') ? '<script src="/grammar/quiz.js" defer></script>' : ''}${body.includes('class="card tree"') ? '<script src="/grammar/tree.js" defer></script>' : ''}
</head><body><header><a href="/grammar/">Grammar<span>Bay</span></a></header><main>${body}</main>
<footer>Free grammar lessons from A1 to C2 · <a href="/verbs/">Verb conjugation</a> · <a href="${APP}/">GrammarBay app</a> · <a href="${APP}/privacy">Privacy</a> · <a href="${APP}/imprint">Imprint</a></footer>
</body></html>
`;
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'grammar.css'), style);
fs.writeFileSync(path.join(out, 'quiz.js'), quiz);
fs.writeFileSync(path.join(out, 'tree.js'), treeJs);
const urls = ['/grammar/'];
const overview = [];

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
  // Second pass: pages can link to their neighbours (related rules).
  items.forEach(({ lesson, url, name }, index) => {
    const examples = (lesson.examples ?? []).slice(0, 6)
      .map(([text, meaning]) => `<div class="ex"><b>${esc(text)}</b><span>${esc(meaning)}</span></div>`).join('');
    const pattern = lesson.structure ? `<h2>Pattern</h2><div class="pattern">${esc(String(lesson.structure).split(' | ').join('\n'))}</div>` : '';
    const table = lesson.table?.head && lesson.table?.rows?.length
      ? `<h2>Table</h2><div class="card"><table><thead><tr>${lesson.table.head.map((cell) => `<th>${esc(cell)}</th>`).join('')}</tr></thead><tbody>${
        lesson.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    const explanation = lesson.more ? `<h2>Explanation</h2><div class="card"><p>${esc(lesson.more)}</p></div>` : '';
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
      return `<div class="mistake">✗ ${fill(wrong).replace('WHO', 'bad')}<br>✓ ${fill(right).replace('WHO', 'good')}${item.explain ? `<br><small>${esc(item.explain)}</small>` : ''}</div>`;
    }).filter(Boolean).join('');
    const checks = quizItems.map((item) => `<div class="q"><p>${esc(item.prompt)}</p><div class="opts">${
      item.options.map((option, i) => `<button type="button" data-ok="${i === item.answer ? 1 : 0}">${esc(option)}</button>`).join('')}</div>
<details><summary>Show answer</summary>${esc(item.options[item.answer])}${item.explain ? ` – ${esc(item.explain)}` : ''}</details></div>`).join('');
    const nearby = [items[index - 1], items[index + 1], ...items.filter((other, i) => i !== index && Math.abs(i - index) > 1 && other.lesson.level === lesson.level).slice(0, 4)]
      .filter(Boolean);
    const related = nearby.length ? `<h2>Related rules</h2><ul class="related">${nearby.map((other) => `<li><a href="${other.url}">${esc(other.lesson.title)}</a></li>`).join('')}</ul>` : '';
    const title = `${course.name} grammar: ${lesson.title} (${lesson.level}) – GrammarBay`;
    const description = `${lesson.rule}`.slice(0, 155);
    fs.writeFileSync(path.join(out, lang, `${name}.html`), page({
      title, description, canonical: url,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'LearningResource', name: `${course.name}: ${lesson.title}`,
          educationalLevel: lesson.level, inLanguage: 'en', learningResourceType: 'Grammar lesson', isAccessibleForFree: true,
          description: lesson.rule, about: `${course.name} grammar`, provider: { '@type': 'Organization', name: 'GrammarBay', url: SITE } },
        { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Grammar', item: `${SITE}/grammar/` },
          { '@type': 'ListItem', position: 2, name: course.name, item: `${SITE}/grammar/${lang}/` },
          { '@type': 'ListItem', position: 3, name: lesson.title, item: `${SITE}${url}` },
        ] },
      ],
      body: `<div class="crumbs"><a href="/grammar/">Grammar</a> › <a href="/grammar/${lang}/">${esc(course.name)}</a> › ${esc(lesson.level)}</div>
<h1>${esc(course.name)}: ${esc(lesson.title)}</h1>
<div class="card answer"><div class="label">Short answer</div><p>${esc(lesson.rule)}</p></div>
${trees[`${lang}/${name}`] ? renderTree(trees[`${lang}/${name}`]) + '\n' : ''}${pattern}${table}${explanation}
<h2>Examples</h2><div class="card">${examples}</div>
${mistakes ? `<h2>Common mistakes</h2><div class="card">${mistakes}</div>` : ''}
${checks ? `<h2>Quick check</h2><div class="card">${checks}</div>` : ''}
${lesson.tip ? `<div class="card">💡 ${esc(lesson.tip)}</div>` : ''}
<a class="cta" href="${APP}/lesson/${encodeURIComponent(lesson.id)}">🏴‍☠️ Practise this now – free</a>
<p class="crumbs">Short exercises by tapping, a personal mistake trainer that brings back what you got wrong, and real language partners. No account needed.</p>
${related}`,
    }));
  });
  const byLevel = new Map();
  for (const item of items) byLevel.set(item.lesson.level, [...(byLevel.get(item.lesson.level) ?? []), item]);
  const sections = [...byLevel].map(([level, list]) => `<h2>${esc(level)}</h2><ul class="list">${list.map(({ lesson, url }) =>
    `<li><a href="${url}">${esc(lesson.title)}</a></li>`).join('')}</ul>`).join('');
  urls.push(`/grammar/${lang}/`);
  overview.push({ course, lang, count: items.length });
  fs.writeFileSync(path.join(out, lang, 'index.html'), page({
    title: `${course.name} grammar explained simply – ${items.length} free lessons | GrammarBay`,
    description: `${course.name} grammar from A1 upwards: ${items.length} short explanations with examples and free exercises.`,
    canonical: `/grammar/${lang}/`,
    body: `<div class="crumbs"><a href="/grammar/">Grammar</a> › ${esc(course.name)}</div><h1>${esc(course.name)} grammar</h1>
<p>${items.length} short lessons, each with the rule, a pattern and examples. Practise any of them for free in the app.</p>
<a class="cta" href="${APP}/">Start ${esc(course.name)} for free</a>${sections}`,
  }));
}

overview.sort((a, b) => b.count - a.count);
fs.writeFileSync(path.join(out, 'index.html'), page({
  title: 'Grammar explained simply – free lessons in many languages | GrammarBay',
  description: 'Short, clear grammar explanations with examples for many languages, from A1 to C2 – and free exercises in the GrammarBay app.',
  canonical: '/grammar/',
  body: `<h1>Grammar, explained simply</h1><p>Pick a language. Every page explains one rule with a pattern and examples, and links to free exercises.</p>
<ul class="list">${overview.map(({ course, lang, count }) => `<li><a href="/grammar/${lang}/">${esc(course.name)}</a> · ${count} lessons</li>`).join('')}</ul>
<a class="cta" href="${APP}/">Open GrammarBay</a>`,
}));

// Sitemap: replace the grammar block, keep everything else.
const sitemapFile = path.join(repo, 'sitemap.xml');
let sitemap = fs.readFileSync(sitemapFile, 'utf8').replace(/\s*<!-- grammar:start -->[\s\S]*<!-- grammar:end -->/, '');
const today = new Date().toISOString().slice(0, 10);
const block = `\n  <!-- grammar:start -->\n${urls.map((url) => `  <url><loc>${SITE}${url}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n  <!-- grammar:end -->`;
sitemap = sitemap.replace('</urlset>', `${block}\n</urlset>`);
fs.writeFileSync(sitemapFile, sitemap);
console.log(`Wrote ${urls.length} grammar pages for ${overview.length} languages.`);
