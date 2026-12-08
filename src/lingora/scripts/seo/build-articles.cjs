/**
 * Public GrammarBay articles (/articles/**): longer guides about grammar and
 * language learning for search, in English (/articles/<slug>) and in German,
 * Russian and Spanish (/articles/<locale>/<slug>). Every article links to the
 * matching free /grammar/** pages and into the app (the course of the language
 * it is about, and the lesson of its first grammar page). Translations of the
 * same article share a `group` (the English slug) and are linked with hreflang.
 *
 * Content: articles-*.cjs; the German placement test: level-test.cjs.
 * Writes /articles/** at the repo root and the article URLs into sitemap.xml;
 * fails if an article links to a grammar page that does not exist.
 * Run: node src/lingora/scripts/seo/build-articles.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const shell = require('./site-shell.cjs');
const levelTest = require('./level-test.cjs');

const { APP, esc } = shell;
const repo = path.resolve(__dirname, '../../../..');
const out = path.join(repo, 'articles');
const SITE = 'https://grammarbay.com';
const PUBLISHED = '2026-12-08';

const articles = ['german', 'languages', 'learning', 'more', 'tests', 'de', 'ru', 'es', 'more-i18n', 'german2', 'de2', 'ru2', 'de3', 'ru3', 'compare']
  .flatMap((file) => require(`./articles-${file}.cjs`))
  .map((a) => ({ locale: 'en', ...a, group: a.group ?? a.slug }));

const COURSE = { german: 'de', english: 'en', spanish: 'es', french: 'fr', italian: 'it', russian: 'ru', 'swiss-german': 'gsw' };
const FLAG = { german: '🇩🇪', english: '🇬🇧', spanish: '🇪🇸', french: '🇫🇷', italian: '🇮🇹', russian: '🇷🇺', 'swiss-german': '🇨🇭' };

const UI = {
  en: {
    name: 'English', articles: 'Articles', minRead: (n) => `${n} min read`,
    languages: { german: 'German', english: 'English', spanish: 'Spanish', french: 'French', italian: 'Italian', russian: 'Russian', 'swiss-german': 'Swiss German' },
    cta: (lang) => `Practise ${lang} free in the GrammarBay app`, ctaAny: 'Start learning a language for free',
    ctaNote: 'Short daily lessons from A1 to C2 – explanations in English, German, Spanish or Russian.',
    free: 'Free to start · works in the browser and as an app', rule: 'Practise this rule now',
    grammar: 'Free grammar pages on this topic', faq: 'Frequently asked questions', next: 'Read next', also: 'Also available in',
    indexTitle: 'Language learning articles: grammar explained, study tips | GrammarBay',
    indexDescription: 'Clear guides to German, English, Spanish, French, Italian and Russian grammar, plus proven tips for learning languages faster – free from GrammarBay.',
    indexHero: 'Articles about languages and learning', indexSub: (n) => `${n} in-depth guides`,
    indexLead: 'Grammar explained simply, study methods that work and honest answers to the questions every learner asks.',
    start: 'Start learning for free', otherLanguages: 'Articles in other languages',
    reference: 'Looking for one specific rule? The <a href="/grammar/">grammar pages</a> explain over a thousand rules in more than 60 languages, and the <a href="/verbs/">verb tables</a> conjugate the most important verbs.',
  },
  de: {
    name: 'Deutsch', articles: 'Artikel', minRead: (n) => `${n} Min. Lesezeit`,
    languages: { german: 'Deutsch', english: 'Englisch', spanish: 'Spanisch', french: 'Französisch', italian: 'Italienisch', russian: 'Russisch', 'swiss-german': 'Schweizerdeutsch' },
    cta: (lang) => `${lang} kostenlos in der GrammarBay-App üben`, ctaAny: 'Kostenlos eine Sprache lernen',
    ctaNote: 'Kurze tägliche Lektionen von A1 bis C2 – mit Erklärungen auf Deutsch.',
    free: 'Kostenlos starten · im Browser und als App', rule: 'Diese Regel jetzt üben',
    grammar: 'Kostenlose Grammatikseiten zum Thema (auf Englisch)', faq: 'Häufige Fragen', next: 'Weiterlesen', also: 'Auch verfügbar auf',
    indexTitle: 'Sprachen lernen: Ratgeber, Grammatik und Lerntipps | GrammarBay',
    indexDescription: 'Ratgeber zu deutscher Grammatik, Englisch, Spanisch und Schweizerdeutsch, Sprachniveaus und Lernmethoden – verständlich erklärt und kostenlos von GrammarBay.',
    indexHero: 'Ratgeber zum Sprachenlernen', indexSub: (n) => `${n} ausführliche Artikel`,
    indexLead: 'Grammatik einfach erklärt, Lernmethoden, die funktionieren, und ehrliche Antworten auf die Fragen aller Lernenden.',
    start: 'Kostenlos loslernen', otherLanguages: 'Artikel in anderen Sprachen',
    reference: 'Du suchst eine bestimmte Regel? Die <a href="/grammar/">Grammatikseiten</a> erklären über tausend Regeln in mehr als 60 Sprachen.',
  },
  ru: {
    name: 'Русский', articles: 'Статьи', minRead: (n) => `${n} мин чтения`,
    languages: { german: 'немецкий', english: 'английский', spanish: 'испанский', french: 'французский', italian: 'итальянский', russian: 'русский', 'swiss-german': 'швейцарский немецкий' },
    cta: (lang) => `Учить ${lang} бесплатно в приложении GrammarBay`, ctaAny: 'Начать учить язык бесплатно',
    ctaNote: 'Короткие ежедневные уроки от A1 до C2 – с объяснениями на русском языке.',
    free: 'Бесплатно · в браузере и как приложение', rule: 'Потренировать это правило',
    grammar: 'Бесплатные страницы по грамматике (на английском)', faq: 'Частые вопросы', next: 'Читать дальше', also: 'Также на других языках',
    indexTitle: 'Статьи об изучении языков: немецкий, грамматика, советы | GrammarBay',
    indexDescription: 'Понятные статьи о немецкой грамматике, уровнях языка и швейцарском немецком на русском языке – бесплатно от GrammarBay.',
    indexHero: 'Статьи об изучении языков', indexSub: (n) => `${n} подробных статей`,
    indexLead: 'Немецкая грамматика простыми словами, рабочие методы и честные ответы на главные вопросы.',
    start: 'Начать бесплатно', otherLanguages: 'Статьи на других языках',
    reference: 'Ищете конкретное правило? На <a href="/grammar/">страницах грамматики</a> объяснено более тысячи правил на 60 с лишним языках.',
  },
  es: {
    name: 'Español', articles: 'Artículos', minRead: (n) => `${n} min de lectura`,
    languages: { german: 'alemán', english: 'inglés', spanish: 'español', french: 'francés', italian: 'italiano', russian: 'ruso', 'swiss-german': 'alemán suizo' },
    cta: (lang) => `Practica ${lang} gratis en la app GrammarBay`, ctaAny: 'Empieza a aprender un idioma gratis',
    ctaNote: 'Lecciones diarias cortas de A1 a C2, con explicaciones en español.',
    free: 'Gratis · en el navegador y como app', rule: 'Practica esta regla ahora',
    grammar: 'Páginas de gramática gratuitas sobre el tema (en inglés)', faq: 'Preguntas frecuentes', next: 'Sigue leyendo', also: 'También disponible en',
    indexTitle: 'Artículos para aprender idiomas: alemán, inglés, gramática | GrammarBay',
    indexDescription: 'Guías claras sobre la gramática alemana e inglesa, los niveles A1–C2 y cómo aprender alemán, en español y gratis de GrammarBay.',
    indexHero: 'Artículos para aprender idiomas', indexSub: (n) => `${n} guías completas`,
    indexLead: 'Gramática explicada fácil, métodos que funcionan y respuestas honestas a las preguntas de todo estudiante.',
    start: 'Empieza gratis', otherLanguages: 'Artículos en otros idiomas',
    reference: '¿Buscas una regla concreta? Las <a href="/grammar/">páginas de gramática</a> explican más de mil reglas en más de 60 idiomas.',
  },
};

const urlOf = (a) => (a.locale === 'en' ? `/articles/${a.slug}` : `/articles/${a.locale}/${a.slug}`);
const indexOf = (locale) => (locale === 'en' ? '/articles/' : `/articles/${locale}/`);

// Grammar page title and the app lesson it links to ("German grammar: Dative case (A2) – GrammarBay").
function grammarPage(ref) {
  const [lang, slug] = ref.split('/');
  const file = slug === 'index' ? path.join(repo, 'grammar', lang, 'index.html') : path.join(repo, 'grammar', lang, `${slug}.html`);
  if (!fs.existsSync(file)) throw new Error(`Article links to a missing grammar page: /grammar/${ref}`);
  const html = fs.readFileSync(file, 'utf8');
  const title = (/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? ref).replace(/\s*[–|-]\s*GrammarBay.*$/, '').replace(/&amp;/g, '&');
  const label = slug === 'index' ? title.replace(/:.*$/, '') : title.replace(/^[^:]+:\s*/, '');
  const lesson = new RegExp(`href="(${APP}/lesson/[^"]+)"`).exec(html)?.[1];
  return { url: slug === 'index' ? `/grammar/${lang}/` : `/grammar/${lang}/${slug}`, label, lesson };
}

const words = (html) => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
// Tables scroll inside a card on small screens.
const prose = (html) => html.replace(/<table>/g, '<div class="card tablewrap"><table>').replace(/<\/table>/g, '</table></div>');

const extraStyle = `<style>.prose p,.prose li{line-height:1.7}.prose ol,.prose ul{padding-left:22px}.prose li{margin:6px 0}.prose h2{margin-top:30px}
.meta{color:#DCEAF5;font-weight:700;font-size:15px;margin-top:10px}.faq details{margin:0;padding:12px 0;border-bottom:1px solid var(--line);color:var(--ink)}
.faq details:last-child{border:0}.faq summary{font-size:17px}.faq p{margin:8px 0 0;color:var(--soft)}.adv{font-weight:700;margin:6px 0 0}
.tile .topic{font-size:12px;font-weight:900;letter-spacing:.06em;text-transform:uppercase;color:var(--primary)}.also{margin:14px 0 0}</style>`;

function page({ locale, title, description, canonical, alternates = [], hero, body, jsonLd }) {
  return `<!doctype html>
<html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${canonical}">${alternates.map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${SITE}${href}">`).join('')}
<link rel="icon" href="${APP}/favicon.ico"><link rel="apple-touch-icon" href="${APP}/apple-touch-icon.png">
<meta name="theme-color" content="#0B2B45">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:locale" content="${{ en: 'en_US', de: 'de_DE', ru: 'ru_RU', es: 'es_ES' }[locale]}">
<meta property="og:type" content="article"><meta property="og:url" content="${SITE}${canonical}">${shell.ogTags('articles')}
<link rel="stylesheet" href="/grammar/grammar.css"><script src="/grammar/site.js" defer></script>${extraStyle}
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head><body>${shell.header('articles')}${hero}<main id="main">${body}</main>
${shell.footer}
</body></html>
`;
}

const seen = new Set();
for (const a of articles) {
  if (!UI[a.locale]) throw new Error(`Unknown locale ${a.locale}: ${a.slug}`);
  if (seen.has(urlOf(a))) throw new Error(`Duplicate article: ${urlOf(a)}`);
  seen.add(urlOf(a));
  if (a.description.length > 170) console.warn(`Long description (${a.description.length}): ${a.slug}`);
}
for (const a of articles) {
  if (a.locale !== 'en' && !articles.some((b) => b.locale === 'en' && b.slug === a.group)) throw new Error(`Unknown group ${a.group}: ${urlOf(a)}`);
}

fs.rmSync(out, { recursive: true, force: true });
for (const locale of Object.keys(UI)) fs.mkdirSync(path.join(out, locale === 'en' ? '' : locale), { recursive: true });

const crumbsLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE}${url}` })) });

for (const a of articles) {
  const ui = UI[a.locale];
  const url = urlOf(a);
  const own = articles.filter((b) => b.locale === a.locale);
  const translations = articles.filter((b) => b.group === a.group);
  const alternates = translations.length > 1
    ? [...translations.map((b) => [b.locale, urlOf(b)]), ['x-default', urlOf(translations.find((b) => b.locale === 'en'))]]
    : [];
  const langName = ui.languages[a.lang];
  const flag = FLAG[a.lang] ?? '';
  const minutes = Math.max(3, Math.round(words(a.body + a.intro) / 200));
  const grammar = a.links.map(grammarPage);
  const lesson = grammar.find((g) => g.lesson)?.lesson;
  const startUrl = COURSE[a.lang] ? `${APP}/start-course?course=${COURSE[a.lang]}` : `${APP}/`;
  const ctaText = langName ? `${flag} ${ui.cta(langName)}` : `🏴‍☠️ ${ui.ctaAny}`;
  const related = own.filter((b) => b !== a && ((b.lang && b.lang === a.lang) || b.topic === a.topic));
  const more = [...related, ...own.filter((b) => b !== a && !related.includes(b))].slice(0, 4);
  const also = translations.filter((b) => b !== a);
  const body = `<div class="lift"><a class="btn cta-main" href="${startUrl}">${esc(ctaText)}</a><p class="note">${esc(ui.ctaNote)}</p></div>
<div class="card"><p style="margin:0;font-size:18px;font-weight:700">${esc(a.intro)}</p></div>
${a.test ? levelTest.render(a.locale, esc, startUrl) : ''}
<article class="prose">${prose(a.body)}</article>
<a class="btn" href="${startUrl}">${esc(ctaText)}</a>${lesson && !a.test ? `<a class="btn outline" href="${lesson}">✏️ ${esc(ui.rule)}</a>` : ''}<p class="note">${esc(ui.free)}</p>
<h2><span class="ico">📚</span>${esc(ui.grammar)}</h2><ul class="related">${grammar.map((g) => `<li><a href="${g.url}">${esc(g.label)}</a></li>`).join('')}</ul>
${a.faq?.length ? `<h2><span class="ico">❓</span>${esc(ui.faq)}</h2><div class="card faq">${a.faq.map(([q, ans]) => `<details><summary>${esc(q)}</summary><p>${esc(ans)}</p></details>`).join('')}</div>` : ''}
${also.length ? `<p class="also"><b>${esc(ui.also)}:</b></p><ul class="related">${also.map((b) => `<li><a href="${urlOf(b)}" hreflang="${b.locale}" lang="${b.locale}">${esc(UI[b.locale].name)}</a></li>`).join('')}</ul>` : ''}
${more.length ? `<h2><span class="ico">🧭</span>${esc(ui.next)}</h2><div class="grid">${more.map((b) => `<a class="tile" href="${urlOf(b)}"><span class="topic">${esc(b.topic)}</span><b>${esc(b.title)}</b></a>`).join('')}</div>` : ''}
${shell.updated({ en: 'Updated:', de: 'Aktualisiert:', ru: 'Обновлено:', es: 'Actualizado:' }[a.locale])}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article', headline: a.title, description: a.description, inLanguage: a.locale, datePublished: PUBLISHED, dateModified: '',
        mainEntityOfPage: `${SITE}${url}`, image: shell.ogImage('articles'), author: { '@type': 'Organization', name: 'GrammarBay', url: `${SITE}/` },
        publisher: { '@type': 'Organization', name: 'GrammarBay', logo: { '@type': 'ImageObject', url: `${SITE}${APP}/pwa-512.png` } },
        ...(a.lang ? { about: { '@type': 'Language', name: UI.en.languages[a.lang] } } : {}),
      },
      ...(a.faq?.length ? [{ '@type': 'FAQPage', mainEntity: a.faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })) }] : []),
      crumbsLd([[ui.articles, indexOf(a.locale)], [a.title, url]]),
    ],
  };
  fs.writeFileSync(path.join(repo, `${url.slice(1)}.html`), page({
    locale: a.locale,
    title: `${a.title} | GrammarBay`,
    description: a.description,
    canonical: url,
    alternates,
    hero: shell.hero({
      crumbs: `<a href="${indexOf(a.locale)}">${esc(ui.articles)}</a> › ${esc(a.topic)}`,
      title: esc(a.title),
      extra: `<p class="meta">${flag ? `${flag} ` : ''}${esc(a.topic)} · ${esc(ui.minRead(minutes))}</p>`,
    }),
    body,
    jsonLd,
  }));
}

// One index per language, grouped by topic, with links to the other languages.
const locales = Object.keys(UI);
for (const locale of locales) {
  const ui = UI[locale];
  const list = articles.filter((a) => a.locale === locale);
  const topics = [...new Set(list.map((a) => a.topic))];
  const others = locales.filter((l) => l !== locale);
  fs.writeFileSync(path.join(repo, indexOf(locale).slice(1), 'index.html'), page({
    locale,
    title: ui.indexTitle,
    description: ui.indexDescription,
    canonical: indexOf(locale),
    alternates: [...locales.map((l) => [l, indexOf(l)]), ['x-default', indexOf('en')]],
    hero: shell.hero({ title: esc(ui.indexHero), sub: esc(ui.indexSub(list.length)), lead: esc(ui.indexLead) }),
    body: `<div class="lift"><a class="btn" href="${APP}/">🏴‍☠️ ${esc(ui.start)}</a></div>
${topics.map((topic) => `<h2>${esc(topic)}</h2><div class="grid">${list.filter((a) => a.topic === topic).map((a) =>
      `<a class="tile" href="${urlOf(a)}"><b>${FLAG[a.lang] ? `${FLAG[a.lang]} ` : ''}${esc(a.title)}</b><span>${esc(a.description)}</span></a>`).join('')}</div>`).join('\n')}
<h2><span class="ico">🌍</span>${esc(ui.otherLanguages)}</h2><ul class="related">${others.map((l) => `<li><a href="${indexOf(l)}" hreflang="${l}" lang="${l}">${esc(UI[l].name)} · ${esc(UI[l].indexHero)}</a></li>`).join('')}</ul>
<h2><span class="ico">📚</span>${{ en: 'Grammar', de: 'Grammatik', ru: 'Грамматика', es: 'Gramática' }[locale]}</h2><p>${ui.reference}</p>`,
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'CollectionPage', name: ui.indexHero, inLanguage: locale, url: `${SITE}${indexOf(locale)}`,
      hasPart: list.map((a) => ({ '@type': 'Article', headline: a.title, url: `${SITE}${urlOf(a)}` })),
    },
  }));
}

// Sitemap: replace the articles block, keep everything else.
const sitemapFile = path.join(repo, 'sitemap.xml');
const sitemap = fs.readFileSync(sitemapFile, 'utf8').replace(/\s*<!-- articles:start -->[\s\S]*<!-- articles:end -->/, '');
const urls = [...locales.map(indexOf), ...articles.map(urlOf)];
const block = `\n  <!-- articles:start -->\n${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join('\n')}\n  <!-- articles:end -->`;
fs.writeFileSync(sitemapFile, sitemap.replace('</urlset>', `${block}\n</urlset>`));
console.log(`Wrote ${articles.length} articles in ${locales.length} languages.`);
