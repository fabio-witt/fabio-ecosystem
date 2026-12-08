/**
 * Public GrammarBay articles (/articles/**): longer guides about grammar and
 * language learning for search. Every article links to the matching free
 * /grammar/** pages and to the app. Content lives in articles-*.cjs.
 *
 * Writes /articles/** at the repo root, the article URLs into sitemap.xml and
 * fails if an article links to a grammar page that does not exist.
 * Run: node src/lingora/scripts/seo/build-articles.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const shell = require('./site-shell.cjs');

const { APP, esc } = shell;
const repo = path.resolve(__dirname, '../../../..');
const out = path.join(repo, 'articles');
const SITE = 'https://grammarbay.com';
const PUBLISHED = '2026-12-08';

const articles = [...require('./articles-german.cjs'), ...require('./articles-languages.cjs'), ...require('./articles-learning.cjs')];

const LANGUAGES = {
  german: ['German', '🇩🇪'], english: ['English', '🇬🇧'], spanish: ['Spanish', '🇪🇸'], french: ['French', '🇫🇷'],
  italian: ['Italian', '🇮🇹'], russian: ['Russian', '🇷🇺'], 'swiss-german': ['Swiss German', '🇨🇭'],
};

// Grammar page titles, read from the generated pages ("German grammar: Dative case (A2) – GrammarBay").
function grammarLink(ref) {
  const [lang, slug] = ref.split('/');
  const file = slug === 'index' ? path.join(repo, 'grammar', lang, 'index.html') : path.join(repo, 'grammar', lang, `${slug}.html`);
  if (!fs.existsSync(file)) throw new Error(`Article links to a missing grammar page: /grammar/${ref}`);
  const title = (/<title>([^<]*)<\/title>/.exec(fs.readFileSync(file, 'utf8'))?.[1] ?? ref).replace(/\s*[–|-]\s*GrammarBay.*$/, '');
  const label = slug === 'index' ? title.replace(/:.*$/, '') : title.replace(/^[^:]+:\s*/, '');
  return { url: slug === 'index' ? `/grammar/${lang}/` : `/grammar/${lang}/${slug}`, label: label.replace(/&amp;/g, '&') };
}

const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
// Tables scroll inside a card on small screens.
const prose = (html) => html.replace(/<table>/g, '<div class="card tablewrap"><table>').replace(/<\/table>/g, '</table></div>');

const extraStyle = `<style>.prose p,.prose li{line-height:1.7}.prose ol,.prose ul{padding-left:22px}.prose li{margin:6px 0}.prose h2{margin-top:30px}
.meta{color:#DCEAF5;font-weight:700;font-size:15px;margin-top:10px}.faq details{margin:0;padding:12px 0;border-bottom:1px solid var(--line);color:var(--ink)}
.faq details:last-child{border:0}.faq summary{font-size:17px}.faq p{margin:8px 0 0;color:var(--soft)}
.tile .topic{font-size:12px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:var(--primary)}</style>`;

function page({ title, description, canonical, hero, body, jsonLd }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${canonical}"><link rel="icon" href="${APP}/favicon.ico"><link rel="apple-touch-icon" href="${APP}/apple-touch-icon.png">
<meta name="theme-color" content="#0B2B45">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${SITE}${APP}/pwa-512.png"><meta property="og:type" content="article"><meta property="og:url" content="${SITE}${canonical}">
<link rel="stylesheet" href="/grammar/grammar.css"><script src="/grammar/site.js" defer></script>${extraStyle}
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head><body>${shell.header('articles')}${hero}<main id="main">${body}</main>
${shell.footer}
</body></html>
`;
}

const seen = new Set();
for (const a of articles) {
  if (seen.has(a.slug)) throw new Error(`Duplicate article slug: ${a.slug}`);
  seen.add(a.slug);
  if (a.description.length > 170) console.warn(`Long description (${a.description.length}): ${a.slug}`);
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const crumbsLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${url}` })) });

for (const a of articles) {
  const url = `/articles/${a.slug}`;
  const [langName, flag] = LANGUAGES[a.lang] ?? [];
  const minutes = Math.max(3, Math.round(words(a.body) / 200));
  const grammar = a.links.map(grammarLink);
  const related = articles.filter((b) => b !== a && (b.lang && b.lang === a.lang || b.topic === a.topic)).slice(0, 4);
  const more = related.length < 3 ? [...related, ...articles.filter((b) => b !== a && !related.includes(b)).slice(0, 3 - related.length)] : related;
  const cta = langName
    ? { text: `${flag} Practise ${langName} free in the GrammarBay app`, note: `Short daily lessons from A1 to C2 – explanations in English, German, Spanish or Russian.` }
    : { text: '🏴‍☠️ Start learning a language for free', note: 'German, English, Spanish, French, Italian, Russian, Swiss German and more – short daily lessons from A1 to C2.' };
  const body = `<div class="lift"><a class="btn cta-main" href="${APP}/">${cta.text}</a><p class="note">${esc(cta.note)}</p></div>
<div class="card"><p style="margin:0;font-size:18px;font-weight:700">${esc(a.intro)}</p></div>
<article class="prose">${prose(a.body)}</article>
<a class="btn" href="${APP}/">${cta.text}</a><p class="note">Free to start · works in the browser and as an app</p>
<h2><span class="ico">📚</span>Free grammar pages on this topic</h2><ul class="related">${grammar.map((g) => `<li><a href="${g.url}">${esc(g.label)}</a></li>`).join('')}</ul>
${a.faq?.length ? `<h2><span class="ico">❓</span>Frequently asked questions</h2><div class="card faq">${a.faq.map(([q, ans]) => `<details><summary>${esc(q)}</summary><p>${esc(ans)}</p></details>`).join('')}</div>` : ''}
<h2><span class="ico">🧭</span>Read next</h2><div class="grid">${more.map((b) => `<a class="tile" href="/articles/${b.slug}"><span class="topic">${esc(b.topic)}</span><b>${esc(b.title)}</b></a>`).join('')}</div>`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article', headline: a.title, description: a.description, inLanguage: 'en', datePublished: PUBLISHED, dateModified: PUBLISHED,
        mainEntityOfPage: `${SITE}${url}`, image: `${SITE}${APP}/pwa-512.png`, author: { '@type': 'Organization', name: 'GrammarBay', url: `${SITE}/` },
        publisher: { '@type': 'Organization', name: 'GrammarBay', logo: { '@type': 'ImageObject', url: `${SITE}${APP}/pwa-512.png` } },
        ...(langName ? { about: { '@type': 'Language', name: langName } } : {}),
      },
      ...(a.faq?.length ? [{ '@type': 'FAQPage', mainEntity: a.faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })) }] : []),
      crumbsLd([['Articles', '/articles/'], [a.title, url]]),
    ],
  };
  fs.writeFileSync(path.join(out, `${a.slug}.html`), page({
    title: `${a.title} | GrammarBay`,
    description: a.description,
    canonical: url,
    hero: shell.hero({
      crumbs: `<a href="/articles/">Articles</a> › ${esc(a.topic)}`,
      title: esc(a.title),
      extra: `<p class="meta">${flag ? `${flag} ` : ''}${esc(a.topic)} · ${minutes} min read</p>`,
    }),
    body,
    jsonLd,
  }));
}

// Index: grouped by topic.
const topics = [...new Set(articles.map((a) => a.topic))];
fs.writeFileSync(path.join(out, 'index.html'), page({
  title: 'Language learning articles: grammar explained, study tips | GrammarBay',
  description: 'Clear guides to German, English, Spanish, French, Italian and Russian grammar, plus proven tips for learning languages faster – free from GrammarBay.',
  canonical: '/articles/',
  hero: shell.hero({
    title: 'Articles about languages and learning',
    sub: `${articles.length} in-depth guides`,
    lead: 'Grammar explained simply, study methods that work and honest answers to the questions every learner asks.',
  }),
  body: `<div class="lift"><a class="btn" href="${APP}/">🏴‍☠️ Start learning for free</a></div>
${topics.map((topic) => `<h2>${esc(topic)}</h2><div class="grid">${articles.filter((a) => a.topic === topic).map((a) =>
    `<a class="tile" href="/articles/${a.slug}"><b>${a.lang && LANGUAGES[a.lang] ? `${LANGUAGES[a.lang][1]} ` : ''}${esc(a.title)}</b><span>${esc(a.description)}</span></a>`).join('')}</div>`).join('\n')}
<h2><span class="ico">📚</span>Grammar reference</h2><p>Looking for one specific rule? The <a href="/grammar/">grammar pages</a> explain over a thousand rules in more than 60 languages, and the <a href="/verbs/">verb tables</a> conjugate the most important verbs.</p>`,
  jsonLd: {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'GrammarBay articles', url: `${SITE}/articles/`,
    hasPart: articles.map((a) => ({ '@type': 'Article', headline: a.title, url: `${SITE}/articles/${a.slug}` })),
  },
}));

// Sitemap: replace the articles block, keep everything else.
const sitemapFile = path.join(repo, 'sitemap.xml');
let sitemap = fs.readFileSync(sitemapFile, 'utf8').replace(/\s*<!-- articles:start -->[\s\S]*<!-- articles:end -->/, '');
const urls = ['/articles/', ...articles.map((a) => `/articles/${a.slug}`)];
const block = `\n  <!-- articles:start -->\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${PUBLISHED}</lastmod></url>`).join('\n')}\n  <!-- articles:end -->`;
fs.writeFileSync(sitemapFile, sitemap.replace('</urlset>', `${block}\n</urlset>`));
console.log(`Wrote ${articles.length} articles.`);
