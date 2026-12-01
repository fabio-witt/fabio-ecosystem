// Builds GrammarBay's public, indexable pages from the real course data:
//   /                        the GrammarBay product page (grammarbay.com)
//   /lingora/<sprache>-lernen one landing page per main course
// and keeps their entries in sitemap.xml current. Run after adding or changing
// courses:  node scripts/make-grammarbay-pages.cjs
// scripts/tests in src/lingora fail when the pages are out of date.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const { load } = require(path.join(root, 'src/lingora/scripts/tests/load.cjs'));
const { courses, entriesForUnit } = load('features/learn/catalog.ts');
const deModule = load('i18n/de.ts');
const de = deModule.de ?? deModule.default ?? Object.values(deModule)[0];
const flags = load('components/flag-art.ts');

const SITE = 'https://grammarbay.com';
const APP = '/grammarfirst/lingora/';
/** Courses with at least this many lessons get their own landing page. */
const MIN_LESSONS = 20;
const LEVEL_NAMES = {
  A1: 'Einstieg', A2: 'Grundlagen', B1: 'Mittelstufe', B2: 'Gute Mittelstufe', C1: 'Fortgeschritten', C2: 'Nahezu muttersprachlich',
};

const escape = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const germanName = (course) => de[course.name] ?? course.name;
const slugOf = (course) => germanName(course).toLowerCase()
  .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function flagSvg(course) {
  const id = course.id.toLowerCase();
  const alias = flags.languageAliases[id];
  const svg = flags.languageFlags[id] ?? (alias ? flags.regionFlags[alias] ?? flags.countryFlags[alias] : undefined)
    ?? (course.flagId ? flags.regionFlags[course.flagId] ?? flags.countryFlags[course.flagId] : undefined)
    ?? flags.countryFlags[id];
  if (!svg) return `<span class="gb-flag gb-flag--emoji" aria-hidden="true">${course.flag ?? '🏳️'}</span>`;
  return `<span class="gb-flag" aria-hidden="true">${svg.replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ')}</span>`;
}

function courseFacts(course) {
  const entries = course.units.flatMap(entriesForUnit);
  const levels = [...new Set(course.units.map((unit) => unit.level).filter(Boolean))];
  return { lessons: entries.length, levels, first: levels[0], last: levels[levels.length - 1] };
}

const main = courses
  .filter((course) => !course.parent && courseFacts(course).lessons >= MIN_LESSONS)
  .map((course) => ({ course, facts: courseFacts(course), name: germanName(course), slug: `${slugOf(course)}-lernen` }));

// One tap into learning: the start page starts a guest session (onboarding asks
// for the language), a course page opens that course's first lesson directly.
const appLink = (course) => (course
  ? `${APP}start-course?course=${encodeURIComponent(course.id)}&amp;lesson=${encodeURIComponent(course.units.flatMap(entriesForUnit)[0]?.id ?? '')}&amp;start=1`
  : `${APP}login?start=guest`);

function head({ title, description, canonical, jsonLd, extra = '' }) {
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0B2B45">
<link rel="icon" href="/assets/grammarbay-pirate.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${APP}apple-touch-icon.png">
<link rel="manifest" href="${APP}manifest.webmanifest">
<meta property="og:site_name" content="GrammarBay">
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/assets/grammarbay-og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}/assets/grammarbay-og.png">
<link rel="stylesheet" href="/shared-assets/grammarbay-site.css">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
${extra}</head>`;
}

function header() {
  return `<a class="gb-skip" href="#inhalt">Zum Inhalt springen</a>
<header class="gb-header">
  <div class="gb-wrap gb-header__row">
    <a class="gb-brand" href="/" aria-label="GrammarBay – Startseite"><img src="/assets/grammarbay-pirate.svg" alt="" width="36" height="36"><span>GrammarBay</span></a>
    <nav class="gb-nav" aria-label="Hauptnavigation">
      <a href="/#kurse">Kurse</a>
      <a href="/#so-gehts">So geht’s</a>
      <a href="/#faq">FAQ</a>
      <a class="gb-nav__login" href="${APP}login">Anmelden</a>
      <a class="gb-btn gb-btn--small" href="${appLink()}">Gratis starten</a>
    </nav>
  </div>
</header>`;
}

function footer() {
  return `<footer class="gb-footer">
  <div class="gb-wrap gb-footer__row">
    <p><strong>GrammarBay</strong> – gratis Sprachen lernen, von A1 bis C2.</p>
    <nav aria-label="Rechtliches und Links">
      <a href="${APP}">App öffnen</a>
      <a href="${APP}?mode=work">GrammarBay Professional</a>
      <a href="/impressum">Impressum</a>
      <a href="/datenschutz">Datenschutz</a>
      <a href="/fabio-witt/">Ein Projekt von Fabio Witt</a>
    </nav>
  </div>
</footer>`;
}

const faq = [
  ['Ist GrammarBay wirklich kostenlos?', 'Ja. Alle Kurse, Lektionen, Wiederholungen und Prüfungen sind gratis und ohne Tageslimit. Ein Plus-Abo ist geplant; es soll nur Extras bringen, zum Beispiel Piraten-Outfits und mehr Gespräche mit dem KI-Sprachpartner. Der KI-Sprachpartner ist ohne Plus auf wenige Gespräche pro Tag begrenzt.'],
  ['Muss ich ein Konto erstellen?', 'Nein. Mit «Schnellstart» lernst du sofort als Gast. Ein kostenloses Konto brauchst du erst, wenn du deinen Fortschritt auf mehreren Geräten nutzen oder mit Sprachpartnern schreiben möchtest – dein Fortschritt bleibt dabei erhalten.'],
  ['Welche Niveaus gibt es?', 'Die Kurse folgen dem Gemeinsamen Europäischen Referenzrahmen (GER). Die grossen Kurse gehen von A1 bis C2; jedes Niveau endet mit einer Prüfung.'],
  ['Funktioniert GrammarBay auf dem Handy?', 'Ja. GrammarBay läuft im Browser auf Handy, Tablet und Computer und lässt sich wie eine App auf den Startbildschirm legen.'],
  ['Wer steckt hinter GrammarBay?', 'GrammarBay wird von Fabio Witt in Zürich entwickelt, Sprachlehrer und Gründer. Die Inhalte entstehen aus echtem Unterricht.'],
];

function faqHtml() {
  return faq.map(([q, a]) => `<details class="gb-faq"><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`).join('\n');
}

const faqLd = { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
const appLd = {
  '@type': 'WebApplication', name: 'GrammarBay', url: `${SITE}/`, applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web, iOS, Android', inLanguage: 'de', offers: { '@type': 'Offer', price: '0', priceCurrency: 'CHF' },
};

// Returning learners (a saved Supabase session in this browser) go straight
// into the app; search engines and new visitors see the page.
const returningScript = `<script>try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^sb-.*-auth-token$/.test(k)&&localStorage.getItem(k)){location.replace('${APP}'+location.search+location.hash);break}}}catch(e){}</script>
`;

function courseCard({ course, facts, name, slug }) {
  return `<a class="gb-card" href="/lingora/${slug}">${flagSvg(course)}<span class="gb-card__text"><strong>${escape(name)}</strong><small>${facts.lessons} Lektionen · ${facts.first}–${facts.last}</small></span></a>`;
}

function homePage() {
  const total = courses.length;
  const title = `GrammarBay – Sprachen lernen gratis, von A1 bis C2`;
  const description = `Lerne ${main.map((m) => m.name).slice(0, 6).join(', ')} und ${total - 6} weitere Sprachen gratis: kurze Lektionen, verständliche Grammatik, Vokabeltrainer, Prüfungen und echte Sprachpartner. Sofort im Browser, ohne Anmeldung.`;
  const popular = main.slice(0, 8);
  return `${head({ title, description, canonical: `${SITE}/`, jsonLd: { '@context': 'https://schema.org', '@graph': [appLd, faqLd] }, extra: returningScript })}
<body>
${header()}
<main id="inhalt">
<section class="gb-hero">
  <div class="gb-wrap gb-hero__grid">
    <div class="gb-hero__text">
      <p class="gb-eyebrow">🏴‍☠️ ${total} Sprachkurse · gratis · ohne Tageslimit</p>
      <h1>Sprachen lernen wie ein Pirat.</h1>
      <p class="gb-lead">Kurze Lektionen, Grammatik, die man versteht, ein Vokabeltrainer und echte Sprachpartner – von A1 bis C2, direkt im Browser.</p>
      <div class="gb-cta">
        <a class="gb-btn" href="${appLink()}">🏴‍☠️ Schnellstart – ohne Anmeldung</a>
        <a class="gb-btn gb-btn--ghost" href="${APP}login">Ich habe schon ein Konto</a>
      </div>
      <p class="gb-note">In 2 Minuten zur ersten Lektion. Ein Konto kannst du später anlegen – dein Fortschritt bleibt.</p>
      <ul class="gb-chips" aria-label="Beliebte Kurse">
        ${popular.map(({ course, name, slug }) => `<li><a href="/lingora/${slug}">${flagSvg(course)}${escape(name)}</a></li>`).join('\n        ')}
      </ul>
    </div>
    <div class="gb-hero__art" aria-hidden="true"><img src="/assets/grammarbay-pirate.svg" alt="" width="320" height="320"></div>
  </div>
</section>

<section id="kurse" class="gb-section">
  <div class="gb-wrap">
    <h2>Unsere Sprachkurse</h2>
    <p class="gb-section__lead">Jeder Kurs führt Schritt für Schritt durch die Grammatik, mit Wortschatz, Hörübungen, Geschichten und Niveau-Prüfungen.</p>
    <div class="gb-grid">
      ${main.map(courseCard).join('\n      ')}
    </div>
    <p class="gb-more">Dazu ${total - main.length} weitere Kurse – von Katalanisch und Latein bis zu Regional- und Minderheitensprachen wie Bretonisch, Sorbisch oder Quechua. <a href="${appLink()}">Alle Kurse in der App ansehen</a></p>
  </div>
</section>

<section id="so-gehts" class="gb-section gb-section--soft">
  <div class="gb-wrap">
    <h2>So geht’s</h2>
    <ol class="gb-steps">
      <li><strong>Sprache wählen</strong><span>Tippe auf eine Flagge – fertig. Keine Anmeldung nötig.</span></li>
      <li><strong>Lektion lernen</strong><span>Regel ansehen, üben, sofort Rückmeldung bekommen. Eine Lektion dauert wenige Minuten.</span></li>
      <li><strong>Dranbleiben</strong><span>Tägliche Wiederholung, Vokabeltrainer, Prüfungen pro Niveau und Sprachpartner aus der Community.</span></li>
    </ol>
  </div>
</section>

<section id="gratis" class="gb-section">
  <div class="gb-wrap gb-narrow">
    <h2>Was ist gratis?</h2>
    <p><strong>Das ganze Lernen.</strong> Alle Lektionen, Wiederholungen, Prüfungen und die Community sind kostenlos und ohne Tageslimit. Ein Plus-Abo ist geplant und soll nur Extras bringen. Der KI-Sprachpartner ist ohne Plus auf wenige Gespräche pro Tag begrenzt.</p>
  </div>
</section>

<section id="faq" class="gb-section gb-section--soft">
  <div class="gb-wrap gb-narrow">
    <h2>Häufige Fragen</h2>
    ${faqHtml()}
  </div>
</section>

<section class="gb-section gb-final">
  <div class="gb-wrap gb-narrow">
    <h2>Bereit zum Ablegen?</h2>
    <a class="gb-btn" href="${appLink()}">🏴‍☠️ Jetzt gratis starten</a>
  </div>
</section>
</main>
${footer()}
</body>
</html>
`;
}

function coursePage(entry) {
  const { course, facts, name, slug } = entry;
  const canonical = `${SITE}/lingora/${slug}`;
  const title = `${name} lernen gratis – ${facts.lessons} Lektionen von ${facts.first} bis ${facts.last} | GrammarBay`;
  const description = `${name} lernen mit GrammarBay: ${facts.lessons} kurze Lektionen von ${facts.first} bis ${facts.last}, verständliche Grammatik, Wortschatz, Hörübungen und Prüfungen. Gratis im Browser, ohne Anmeldung.`;
  const byLevel = facts.levels.map((level) => ({
    level,
    units: course.units.filter((unit) => unit.level === level).map((unit) => ({ title: unit.title, lessons: entriesForUnit(unit).map((item) => item.title) })),
  }));
  const others = main.filter((other) => other.course.id !== course.id);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Course', name: `${name} lernen`, description, url: canonical, inLanguage: 'de',
        educationalLevel: `${facts.first}–${facts.last}`, isAccessibleForFree: true,
        provider: { '@type': 'Organization', name: 'GrammarBay', url: `${SITE}/` },
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: `${facts.lessons} Lektionen` },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'CHF', category: 'Free' },
      },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'GrammarBay', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: `${name} lernen`, item: canonical },
      ] },
      faqLd,
    ],
  };
  return `${head({ title, description, canonical, jsonLd })}
<body>
${header()}
<main id="inhalt">
<section class="gb-hero gb-hero--course">
  <div class="gb-wrap">
    <nav class="gb-crumbs" aria-label="Brotkrümel"><a href="/">GrammarBay</a> › <span>${escape(name)} lernen</span></nav>
    <div class="gb-course-head">${flagSvg(course)}<h1>${escape(name)} lernen – gratis, von ${facts.first} bis ${facts.last}</h1></div>
    <p class="gb-lead">${facts.lessons} kurze Lektionen, die aufeinander aufbauen: Grammatik verständlich erklärt, Wortschatz mit Bildern, Hörübungen, Geschichten und eine Prüfung pro Niveau.</p>
    <div class="gb-cta">
      <a class="gb-btn" href="${appLink(course)}">🏴‍☠️ ${escape(name)}-Kurs jetzt starten</a>
      <a class="gb-btn gb-btn--ghost" href="${APP}login">Anmelden</a>
    </div>
    <ul class="gb-facts">
      <li><strong>${facts.lessons}</strong> Lektionen</li>
      <li><strong>${facts.levels.length}</strong> Niveaus</li>
      <li><strong>CHF 0</strong> ohne Tageslimit</li>
    </ul>
  </div>
</section>

<section class="gb-section">
  <div class="gb-wrap gb-narrow">
    <h2>Was du im ${escape(name)}-Kurs lernst</h2>
    ${byLevel.map(({ level, units }, index) => `<details class="gb-level"${index === 0 ? ' open' : ''}>
      <summary><span class="gb-level__badge">${level}</span> ${escape(LEVEL_NAMES[level] ?? level)} · ${units.reduce((sum, unit) => sum + unit.lessons.length, 0)} Lektionen</summary>
      ${units.map((unit) => `<h3>${escape(unit.title.replace(/^(Unit \d+|[ABC][12]) · /, ''))}</h3>
      <ul>${unit.lessons.map((lesson) => `<li>${escape(lesson)}</li>`).join('')}</ul>`).join('\n      ')}
    </details>`).join('\n    ')}
  </div>
</section>

<section class="gb-section gb-section--soft">
  <div class="gb-wrap gb-narrow">
    <h2>Häufige Fragen</h2>
    ${faqHtml()}
  </div>
</section>

<section class="gb-section">
  <div class="gb-wrap">
    <h2>Weitere Sprachkurse</h2>
    <div class="gb-grid">
      ${others.map(courseCard).join('\n      ')}
    </div>
  </div>
</section>
</main>
${footer()}
</body>
</html>
`;
}

function pages() {
  return [
    { file: 'index.html', html: homePage(), url: `${SITE}/` },
    ...main.map((entry) => ({ file: `lingora/${entry.slug}.html`, html: coursePage(entry), url: `${SITE}/lingora/${entry.slug}` })),
  ];
}

/** sitemap.xml with the GrammarBay pages first; other entries stay as they are. */
function sitemap(existing, list, today) {
  const generated = new Set(list.map((page) => page.url));
  const others = [...existing.matchAll(/<url>[\s\S]*?<\/url>/g)].map((match) => match[0])
    .filter((entry) => !generated.has(entry.match(/<loc>([^<]+)<\/loc>/)?.[1]));
  const own = list.map((page) => `  <url><loc>${page.url}</loc><lastmod>${today}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...own, ...others.map((entry) => `  ${entry.trim()}`)].join('\n')}\n</urlset>\n`;
}

if (require.main === module) {
  const list = pages();
  for (const page of list) fs.writeFileSync(path.join(root, page.file), page.html);
  const mapFile = path.join(root, 'sitemap.xml');
  fs.writeFileSync(mapFile, sitemap(fs.readFileSync(mapFile, 'utf8'), list, new Date().toISOString().slice(0, 10)));
  console.log(`${list.length} GrammarBay pages written: ${list.map((page) => page.file).join(', ')}`);
}

module.exports = { pages, main };
