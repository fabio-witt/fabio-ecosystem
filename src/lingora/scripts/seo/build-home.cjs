/**
 * GrammarBay home page (grammarbay.com/, index.html at the repo root): a static,
 * crawlable entry to everything public – app, grammar by language, verbs,
 * free trainers, the level test, articles and the guides for newcomers.
 * Before, "/" redirected straight into the app (a JavaScript-only page).
 *
 * Run after the other builders (it counts their pages):
 *   node src/lingora/scripts/seo/build-home.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const shell = require('./site-shell.cjs');
const { guides } = require('./learn-german-data.cjs');

const { APP, esc } = shell;
const repo = path.resolve(__dirname, '../../../..');
const SITE = 'https://grammarbay.com';
const courses = JSON.parse(fs.readFileSync(path.join(repo, 'src/grammarfirst/lingora-courses.json'), 'utf8'));

const count = (dir, filter = () => true) => fs.readdirSync(path.join(repo, dir), { recursive: true })
  .filter((f) => String(f).endsWith('.html') && !String(f).endsWith('index.html') && filter(String(f))).length;
// Localized copies (/grammar/ru/…, /verbs/de/…, /verbs/ru/…) are not counted twice.
const LOCALES = new Set(['de', 'ru', 'es', 'uk']);
const own = (f) => !LOCALES.has(f.split(path.sep)[0]);
const rules = count('grammar', (f) => own(f) && !f.includes('checklist'));
const verbs = count('verbs', own);
const dirs = (dir) => fs.readdirSync(path.join(repo, dir), { withFileTypes: true }).filter((d) => d.isDirectory() && !LOCALES.has(d.name)).length;
const grammarLangs = dirs('grammar');
const verbLangs = dirs('verbs');
const articles = count('articles');

const slug = (text) => String(text).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const TOP = ['de', 'en', 'es', 'fr', 'it', 'ru', 'gsw', 'pt', 'ja', 'ar']
  .map((id) => courses.find((c) => c.id === id)).filter((c) => c && fs.existsSync(path.join(repo, 'grammar', slug(c.name), 'index.html')));
const urlOf = (guide) => (guide.slug ? `/learn-german/${guide.slug}` : '/learn-german/');

const title = 'GrammarBay – learn languages with grammar that makes sense';
const description = `Free grammar explanations for ${grammarLangs} languages, verb tables, trainers and a German level test – plus short daily lessons in the GrammarBay app.`;
const body = `<div class="lift"><a class="btn cta-main" href="${APP}/">🏴‍☠️ Start learning for free</a><p class="note">In the browser or as an app · no credit card · start without an account</p></div>
<div class="grid">
<a class="tile feat" href="/grammar/"><b>📚 Grammar in ${grammarLangs} languages</b><span>${rules.toLocaleString('en')} rules, each with a short answer, examples and a quick check.</span></a>
<a class="tile" href="/verbs/"><b>🔤 Verb conjugation</b><span>${verbs.toLocaleString('en')} verbs in ${verbLangs} languages, every tense in every person.</span></a>
<a class="tile" href="/practice/"><b>🎯 Free trainers</b><span>der/die/das, accusative or dative, Perfekt, ser or estar, por or para and more – with XP and a daily streak.</span></a>
<a class="tile" href="/articles/german-level-test"><b>🧭 German level test</b><span>Find your level from A1 to C1 in a few minutes.</span></a>
<a class="tile" href="/articles/"><b>📘 ${articles} guides</b><span>Grammar explained and learning tips in English, German, Russian and Spanish.</span></a>
<a class="tile" href="/about"><b>🏝️ About GrammarBay</b><span>Who makes it, how lessons are written and checked.</span></a>
</div>
<h2><span class="ico">🌍</span>Popular languages</h2><div class="grid">${TOP.map((c) => `<a class="tile lang" href="/grammar/${slug(c.name)}/"><span class="flag" aria-hidden="true">${esc(c.flag ?? '')}</span><div><b>${esc(c.name)} grammar</b><span>${esc(c.name)} rules from A1</span></div></a>`).join('')}</div>
<h2><span class="ico">🇩🇪</span>New in Germany? Learn German in your language</h2>
<p>Free guides for refugees and newcomers: what is easy or hard in German for speakers of your language, 16 phrases for the first weeks and the way through the integration course.</p>
<ul class="related">${guides.map((g) => `<li><a href="${urlOf(g)}" hreflang="${g.hreflang}" lang="${g.hreflang}" dir="${g.dir}">${esc(g.native)}</a></li>`).join('')}</ul>
<h2><span class="ico">✨</span>Why GrammarBay</h2><div class="card"><ul>
<li><b>Grammar first:</b> every lesson starts with the rule in one sentence, then examples and practice.</li>
<li><b>Short daily lessons:</b> five to fifteen minutes, with a mistake trainer that brings back what you got wrong.</li>
<li><b>Many languages:</b> from German, Spanish and English to Swiss German, Irish, Welsh and Yiddish.</li></ul></div>
<a class="btn" href="${APP}/">🏴‍☠️ Open the GrammarBay app</a>`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'GrammarBay', inLanguage: 'en', publisher: { '@id': `${SITE}/#org` } },
    { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'GrammarBay', url: `${SITE}/`, logo: `${SITE}${APP}/pwa-512.png` },
    { '@type': 'SoftwareApplication', name: 'GrammarBay', applicationCategory: 'EducationalApplication', operatingSystem: 'Web, Android, iOS',
      url: `${SITE}${APP}/`, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: { '@id': `${SITE}/#org` } },
  ],
};

fs.writeFileSync(path.join(repo, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}/"><link rel="icon" href="${APP}/favicon.ico"><link rel="apple-touch-icon" href="${APP}/apple-touch-icon.png">
<meta name="theme-color" content="#0B2B45">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website"><meta property="og:url" content="${SITE}/">${shell.ogTags('home')}
<link rel="stylesheet" href="/grammar/grammar.css"><script src="/grammar/site.js" defer></script>
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head><body>${shell.header('')}${shell.hero({ title: 'Learn languages with grammar that makes sense', sub: `${rules.toLocaleString('en')} free grammar rules · ${grammarLangs} languages`,
  lead: 'Short daily lessons, clear explanations and free practice – for German, Spanish, English and many more.' })}<main id="main">${body}</main>
${shell.footer}
</body></html>
`);
console.log(`Wrote the home page (${rules} rules, ${verbs} verbs, ${articles} articles).`);
