/**
 * "Learn German" guides for refugees and newcomers, one per first language:
 * /learn-german/ (English, x-default), /learn-german/ukrainian, /arabic, /dari,
 * /pashto, /turkish, /russian and /learn-german/deutsch (for volunteers).
 * All versions are linked with hreflang; Arabic, Dari and Pashto pages are
 * right-to-left with German examples isolated left-to-right.
 *
 * Content: learn-german-data.cjs. Writes /learn-german/** at the repo root and
 * the URLs into sitemap.xml. Run after build-grammar-pages.cjs (it links the
 * German A1 checklist).
 *   node src/lingora/scripts/seo/build-learn-german.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const shell = require('./site-shell.cjs');
const { g, PHRASES, guides } = require('./learn-german-data.cjs');

const { APP, esc } = shell;
const repo = path.resolve(__dirname, '../../../..');
const out = path.join(repo, 'learn-german');
const SITE = 'https://grammarbay.com';
const START = `${APP}/start-course?course=de`;
// The app opens in the reader's language when it has one (never Russian for a Ukrainian page).
const APP_LANGUAGES = new Set(['en', 'de', 'ru', 'es', 'uk', 'ar']);
const startFor = (guide) => (APP_LANGUAGES.has(guide.hreflang) ? `${START}&ui=${guide.hreflang}` : START);
const TOOLS = ['/practice/der-die-das-trainer', '/practice/akkusativ-dativ-trainer', '/articles/german-level-test', '/grammar/german/a1-grammar-checklist', '/verbs/german/'];
const OG_LOCALE = { uk: 'uk_UA', ar: 'ar_AR', 'fa-AF': 'fa_IR', ps: 'ps_AF', tr: 'tr_TR', ru: 'ru_RU', en: 'en_US', de: 'de_DE' };

const urlOf = (guide) => (guide.slug ? `/learn-german/${guide.slug}` : '/learn-german/');
for (const target of TOOLS) {
  const file = path.join(repo, target.endsWith('/') ? `${target}index.html` : `${target}.html`);
  if (!fs.existsSync(file)) throw new Error(`Learn-German guide links to a missing page: ${target}`);
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const alternates = [...guides.map((guide) => [guide.hreflang, urlOf(guide)]), ['x-default', '/learn-german/']];
const urls = [];

for (const guide of guides) {
  const { ui } = guide;
  const url = urlOf(guide);
  urls.push(url);
  const others = guides.filter((other) => other !== guide);
  const phrases = guide.phrases ? `<h2 id="phrases"><span class="ico">💬</span>${esc(guide.phrasesH)}</h2>
<div class="card tablewrap"><table><thead><tr><th scope="col">${esc(guide.germanCol)}</th><th scope="col">${esc(guide.meaningCol)}</th></tr></thead><tbody>${
    PHRASES.map((german, i) => `<tr><td lang="de" dir="ltr">${esc(german)}</td><td>${esc(guide.phrases[i])}</td></tr>`).join('')}</tbody></table></div>` : '';
  const quiz = guide.quiz ? `<h2 id="check"><span class="ico">✅</span>${esc(guide.quizH)}</h2>
<div class="card check" data-yes="${esc(ui.right)}" data-no="${esc(ui.wrong)}" data-score="${esc(ui.score('{r}', '{n}'))}" data-all=" 🎉" data-some="">${guide.quiz.map((q) => `<div class="q"><p>${q.gap ? `<bdi lang="de" dir="ltr">___ ${esc(q.gap)}</bdi> – ` : ''}${q.gap ? esc(q.prompt.replace(/\s*___.*$/, '').replace(/[?؟]?\s*$/, '')) : (/[a-zäöü]/i.test(q.prompt) && q.prompt.includes('___') ? `<bdi lang="de" dir="ltr">${esc(q.prompt)}</bdi>` : esc(q.prompt))}</p><div class="opts">${
    q.options.map((option, i) => `<button type="button" lang="de" dir="ltr" data-ok="${i === q.answer ? 1 : 0}">${esc(option)}</button>`).join('')}</div><p class="fb" aria-live="polite"></p>
<details class="reveal"><summary>${esc(ui.show)}</summary><bdi lang="de" dir="ltr">${esc(q.options[q.answer])}</bdi> – ${esc(q.explain)}</details></div>`).join('')}<div class="score" aria-live="polite"><span class="res"></span><a class="btn blue" href="${startFor(guide)}">${esc(ui.cta)}</a></div></div>` : '';
  const body = `<div class="card answer lift"><p>${guide.answer}</p></div>
<a class="btn cta-main" href="${startFor(guide)}">🇩🇪 ${esc(ui.cta)}</a><p class="note">${esc(ui.appNote)}</p>
${guide.slug === '' || guide.locale === 'de' ? `<h2 id="languages"><span class="ico">🌍</span>${esc(ui.othersH)}</h2><div class="grid">${others.filter((o) => o.locale !== 'de' && o.locale !== 'en').map((o) =>
    `<a class="tile lang" href="${urlOf(o)}" hreflang="${o.hreflang}" lang="${o.hreflang}" dir="${o.dir}"><span class="flag" aria-hidden="true">${o.flag}</span><div><b>${esc(o.native)}</b><span>${esc(o.h1)}</span></div></a>`).join('')}</div>` : ''}
<h2 id="easy"><span class="ico">👍</span>${esc(guide.easyH)}</h2><div class="card"><ul>${guide.easy.map((item) => `<li>${item}</li>`).join('')}</ul></div>
<h2 id="hard"><span class="ico">⚠️</span>${esc(guide.hardH)}</h2><div class="card"><ul>${guide.hard.map((item) => `<li>${item}</li>`).join('')}</ul></div>
${phrases}
<h2 id="path"><span class="ico">🧭</span>${esc(guide.stepsH)}</h2><div class="card"><ol>${guide.steps.map((item) => `<li>${item}</li>`).join('')}</ol></div>
<h2 id="course"><span class="ico">🏫</span>${esc(guide.courseH)}</h2><div class="card">${guide.course.map((p) => `<p>${p}</p>`).join('')}
<p><a href="https://www.bamf.de/" rel="noopener">${esc(ui.official)} ↗</a></p></div>
${quiz}
<h2 id="practice"><span class="ico">🎯</span>${esc(ui.toolsH)}</h2><ul class="related">${TOOLS.map((href, i) => `<li><a href="${href}">${esc(ui.tools[i])}</a></li>`).join('')}</ul>${ui.extra ?? ''}
<a class="btn" href="${startFor(guide)}">🇩🇪 ${esc(ui.cta)}</a>
<h2 id="faq"><span class="ico">❓</span>${esc(ui.faqH)}</h2><div class="card faq">${guide.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>
${guide.slug !== '' && guide.locale !== 'de' ? `<h2><span class="ico">🌍</span>${esc(ui.othersH)}</h2><ul class="related">${others.map((o) => `<li><a href="${urlOf(o)}" hreflang="${o.hreflang}" lang="${o.hreflang}">${esc(o.native)}</a></li>`).join('')}</ul>` : `<ul class="related">${others.filter((o) => o.locale === 'de' || o.locale === 'en').map((o) => `<li><a href="${urlOf(o)}" hreflang="${o.hreflang}" lang="${o.hreflang}">${esc(o.native)}</a></li>`).join('')}</ul>`}
${shell.updated(ui.updated)}`;
  const plain = (html) => html.replace(/<[^>]+>/g, '');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: guide.title, description: guide.description, inLanguage: guide.hreflang, dateModified: '',
        mainEntityOfPage: `${SITE}${url}`, image: shell.ogImage('learn-german'), author: { '@type': 'Organization', name: 'GrammarBay', url: `${SITE}/` },
        publisher: { '@type': 'Organization', name: 'GrammarBay', logo: { '@type': 'ImageObject', url: `${SITE}${APP}/pwa-512.png` } },
        about: { '@type': 'Language', name: 'German' }, audience: { '@type': 'Audience', audienceType: 'Refugees and newcomers learning German' } },
      { '@type': 'FAQPage', mainEntity: guide.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Learn German', item: `${SITE}/learn-german/` },
        ...(guide.slug ? [{ '@type': 'ListItem', position: 2, name: guide.native, item: `${SITE}${url}` }] : []),
      ] },
    ],
  };
  const html = `<!doctype html>
<html lang="${guide.hreflang}" dir="${guide.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(guide.title)} | GrammarBay</title><meta name="description" content="${esc(guide.description)}">
<link rel="canonical" href="${SITE}${url}">${alternates.map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${SITE}${href}">`).join('')}
<link rel="icon" href="${APP}/favicon.ico"><link rel="apple-touch-icon" href="${APP}/apple-touch-icon.png"><meta name="theme-color" content="#0B2B45">
<meta property="og:title" content="${esc(guide.title)}"><meta property="og:description" content="${esc(guide.description)}"><meta property="og:locale" content="${OG_LOCALE[guide.locale]}">
<meta property="og:type" content="article"><meta property="og:url" content="${SITE}${url}">${shell.ogTags('learn-german')}
<link rel="stylesheet" href="/grammar/grammar.css"><script src="/grammar/site.js" defer></script>
<style>.faq details{margin:0;padding:12px 0;border-bottom:1px solid var(--line);color:var(--ink)}.faq details:last-child{border:0}.faq p{margin:8px 0 0;color:var(--soft)}
.card li{margin:8px 0;line-height:1.6}[dir=rtl] body{font-size:18px}</style>
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head><body>${shell.header('')}${shell.hero({
    crumbs: guide.slug ? `<a href="/learn-german/">Learn German</a> › ${esc(guide.native)}` : 'GrammarBay',
    title: `<span class="flag" aria-hidden="true">${guide.flag}</span>${esc(guide.h1)}`,
    sub: esc(guide.sub),
  })}<main id="main">${body}</main>
${shell.footer}
</body></html>
`;
  fs.writeFileSync(path.join(repo, url === '/learn-german/' ? 'learn-german/index.html' : `${url.slice(1)}.html`), html);
}

// Sitemap: replace the learn-german block, keep everything else.
const sitemapFile = path.join(repo, 'sitemap.xml');
const sitemap = fs.readFileSync(sitemapFile, 'utf8').replace(/\s*<!-- learn-german:start -->[\s\S]*<!-- learn-german:end -->/, '');
const block = `\n  <!-- learn-german:start -->\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n  <!-- learn-german:end -->`;
fs.writeFileSync(sitemapFile, sitemap.replace('</urlset>', `${block}\n</urlset>`));
console.log(`Wrote ${guides.length} learn-German guides.`);
module.exports = { g };
