/*
 * Gemeinsamer Baukasten für den privaten Lernpfad (/fabio/lernpfad/) und den
 * öffentlichen SAP EWM Kurs (/sap-ewm-kurs/).
 *
 * Inhalte schreiben (kurs-data.cjs):
 *   {{Deutsch|English}}   Begriff mit englischer Übersetzung, landet im Glossar
 *   <mt>…</mt>           nur im privaten Lernpfad (Mettler Toledo, persönliche Hinweise)
 *   <pub>…</pub>         nur im öffentlichen Kurs (neutrale Formulierung)
 *   quiz: [[Frage, Antwort]]                         Aufklappkarten
 *   mc:   [[Frage, [Optionen], richtigerIndex, Erklärung]]  Quiz mit Auswertung
 *   exam: true            Lektion ist ein Abschlusstest (nur mc)
 * Hausregel: keine Gedankenstriche im Text (der Build bricht sonst ab).
 */
const fs = require('fs');
const path = require('path');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

/** Private/öffentliche Varianten auflösen und Begriffe markieren. */
function variant(html, isPublic) {
  return String(html)
    .replace(/<mt>([\s\S]*?)<\/mt>/g, (_, inner) => (isPublic ? '' : inner))
    .replace(/<pub>([\s\S]*?)<\/pub>/g, (_, inner) => (isPublic ? inner : ''));
}

function buildCourse(opts) {
  const { modules, out, base, isPublic, site, rootDir } = opts;
  const glossary = new Map();

  function addTerm(de, en, where) {
    const key = strip(de).trim().toLowerCase();
    if (!key) return;
    const entry = glossary.get(key) || { de: strip(de).trim(), en: new Set(), where: new Map() };
    for (const part of strip(en).split(/\s*\/\s*(?![^()]*\))/)) if (part.trim()) entry.en.add(part.trim());
    if (where) entry.where.set(where.href, where.title);
    glossary.set(key, entry);
  }

  function renderBody(html, where) {
    let out = variant(html, isPublic).replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, (_, de, en) => {
      addTerm(de, en, where);
      return `<span class="term">${de}<span class="en" lang="en">${en}</span></span>`;
    });
    // Zweisprachige Tabellen (erste Spalten Deutsch | Englisch) ebenfalls ins Glossar
    out.replace(/<table>([\s\S]*?)<\/table>/g, (_, inner) => {
      const rows = [...inner.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/<t[hd]>([\s\S]*?)<\/t[hd]>/g)].map((c) => c[1]));
      if (rows.length && /^deutsch$/i.test(strip(rows[0][0] || '')) && /^englisch$/i.test(strip(rows[0][1] || ''))) {
        for (const r of rows.slice(1)) {
          const de = strip(r[0] || '');
          if (de.split(' ').length <= 5 && !/[?.]$/.test(de)) addTerm(de, r[1] || '', where);
        }
      }
      return '';
    });
    return out;
  }

  const t = (s) => variant(s, isPublic);

  function page({ title, desc, body, crumbs = [], canonicalPath, jsonLd }) {
    const crumbHtml = [`<a href="${base}/">${esc(site.crumb)}</a>`, ...crumbs].join(' <span aria-hidden="true">›</span> ');
    const canonical = isPublic && canonicalPath !== undefined ? `<link rel="canonical" href="${site.origin}${canonicalPath}">\n<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${site.origin}${canonicalPath}">` : '';
    const ld = jsonLd ? `\n<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : '';
    return `<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="${isPublic ? 'index,follow' : 'noindex,nofollow,noarchive'}">
<title>${esc(title)} · ${esc(site.titleSuffix)}</title>
<meta name="description" content="${esc(desc)}">
${canonical}
<link rel="icon" href="${site.icon}" type="image/svg+xml">
<link rel="stylesheet" href="${base}/lernpfad.css">${ld}
</head><body>
<header class="top"><div class="in"><a class="brand" href="${base}/">${site.brand}</a>
<nav aria-label="Kursnavigation">${site.nav}</nav>
<button class="entoggle" type="button" data-entoggle aria-pressed="true" title="Englische Begriffe ein oder aus">EN an</button></div></header>
<main class="in"><p class="crumbs">${crumbHtml}</p>
${body}
</main>
<footer class="in foot">${site.footer} · Stand ${new Date().toISOString().slice(0, 10).split('-').reverse().join('.')}</footer>
<script src="${base}/lernpfad.js" defer></script>
</body></html>
`;
  }

  function mcHtml(items, id, exam) {
    if (!items || !items.length) return '';
    const qs = items.map(([q, options, right, why], i) => `<div class="mc" data-mc>
<p class="q"><b>${i + 1}.</b> ${t(q)}</p>
<div class="opts">${options.map((o, j) => `<button type="button" data-ok="${j === right ? 1 : 0}">${t(o)}</button>`).join('')}</div>
<p class="why" hidden>${t(why || '')}</p></div>`).join('\n');
    return `<section class="quizbox" data-quiz="${id}"><h2>${exam ? '🎯 Abschlusstest' : '🧠 Quiz'}</h2>
<p class="meta">${exam ? 'Wähle jeweils eine Antwort. Am Ende siehst du dein Ergebnis.' : 'Eine Antwort anklicken, die Erklärung erscheint sofort.'}</p>
${qs}
<p class="score" data-score hidden></p>
<button type="button" class="btn ghost" data-reset hidden>Nochmal versuchen</button></section>`;
  }

  // ---- Lektionen --------------------------------------------------------------
  const flat = [];
  for (const m of modules) for (const l of m.lessons) flat.push({ m, l, href: `${base}/${isPublic ? '' : `${m.id}/`}${l.id}` });

  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });

  flat.forEach(({ m, l, href }, i) => {
    const pos = m.lessons.indexOf(l) + 1;
    const body = renderBody(l.body || '', { href, title: `${isPublic ? '' : `${m.nr}.`}${pos} ${l.title}` });
    const prev = flat[i - 1];
    const next = flat[i + 1];
    const quiz = l.quiz && l.quiz.length ? `<section class="quiz"><h2>✅ Selbsttest</h2>${l.quiz.map(([q, a]) => `<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`).join('')}</section>` : '';
    const lessonId = `${m.id}/${l.id}`;
    const html = page({
      title: l.title,
      desc: isPublic ? t(l.desc || `${l.title}: ${m.title}. Kostenlose Lektion auf Deutsch mit englischen Fachbegriffen.`) : `${m.title}: ${l.title}`,
      crumbs: isPublic ? [esc(l.title)] : [`<a href="${base}/#${m.id}">${m.nr}. ${esc(m.title)}</a>`],
      canonicalPath: `${href}`,
      jsonLd: isPublic ? {
        '@context': 'https://schema.org', '@type': 'LearningResource', name: l.title, inLanguage: 'de', isAccessibleForFree: true,
        learningResourceType: l.exam ? 'Quiz' : 'Lesson', timeRequired: `PT${l.minutes}M`, isPartOf: { '@type': 'Course', name: site.courseName, url: `${site.origin}${base}/` },
        author: { '@type': 'Person', name: 'Fabio Witt' },
      } : undefined,
      body: `<article class="lesson" data-lesson="${lessonId}">
<p class="kicker">${m.icon} ${isPublic ? '' : `Modul ${m.nr} · `}Lektion ${pos} von ${m.lessons.length} · ca. ${l.minutes} Min.</p>
<h1>${esc(l.title)}</h1>
${body}
${quiz}
${mcHtml(l.mc, lessonId, l.exam)}
<label class="done"><input type="checkbox" data-done="${lessonId}"> Lektion erledigt</label>
<nav class="pager">${prev ? `<a href="${prev.href}">‹ ${esc(prev.l.title)}</a>` : '<span></span>'}${next ? `<a class="next" href="${next.href}">${esc(next.l.title)} ›</a>` : `<a class="next" href="${base}/glossar">Zum Glossar ›</a>`}</nav>
</article>`,
    });
    const file = isPublic ? path.join(out, `${l.id}.html`) : path.join(out, m.id, `${l.id}.html`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  });

  // ---- Startseite -------------------------------------------------------------
  const totalMin = flat.reduce((s, x) => s + x.l.minutes, 0);
  const hours = (Math.round(totalMin / 6) / 10).toLocaleString('de-DE');
  const moduleList = modules.map((m) => `<section class="module" id="${m.id}"><h2>${m.icon} ${isPublic ? '' : `${m.nr}. `}${esc(m.title)} <small lang="en">${esc(m.en)}</small></h2><p>${esc(t(m.summary))}</p>
<ol class="lessons">${m.lessons.map((l) => `<li><a href="${base}/${isPublic ? '' : `${m.id}/`}${l.id}">${esc(l.title)}</a> <span class="min">${l.minutes} Min.</span> <span class="tick" data-tick="${m.id}/${l.id}"></span></li>`).join('')}</ol></section>`).join('\n');
  const hub = page({
    title: site.hubTitle,
    desc: site.hubDesc,
    canonicalPath: `${base}/`,
    jsonLd: isPublic ? {
      '@context': 'https://schema.org', '@type': 'Course', name: site.courseName, description: site.hubDesc, inLanguage: 'de', isAccessibleForFree: true,
      url: `${site.origin}${base}/`, provider: { '@type': 'Person', name: 'Fabio Witt', url: `${site.origin}/fabio/` },
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: `PT${totalMin}M` },
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'CHF', category: 'Free' },
    } : undefined,
    body: `<section class="hero">${site.hero({ modules: modules.length, lessons: flat.length, hours, first: flat[0].href })}</section>
${moduleList}
<section class="module"><h2>📒 Glossar und Karteikarten</h2><p>Alle Begriffe aus dem Kurs, durchsuchbar, Deutsch und Englisch, mit Karteikarten zum Abfragen.</p><p><a href="${base}/glossar">Zum Glossar</a></p></section>
${site.hubExtra || ''}`,
  });
  fs.writeFileSync(path.join(out, 'index.html'), hub);

  // ---- Glossar ----------------------------------------------------------------
  const entries = [...glossary.values()].sort((a, b) => a.de.localeCompare(b.de, 'de'));
  const gloss = page({
    title: isPublic ? 'SAP EWM Glossar Deutsch Englisch' : 'Glossar Deutsch Englisch',
    desc: isPublic ? `${entries.length} SAP-EWM- und Lagerbegriffe auf Deutsch und Englisch, mit Karteikarten zum Lernen.` : 'Supply-Chain- und SAP-Begriffe auf Deutsch und Englisch.',
    crumbs: ['Glossar'],
    canonicalPath: `${base}/glossar`,
    body: `<h1>Glossar Deutsch · Englisch</h1>
<p>${entries.length} Begriffe aus allen Lektionen. Tipp: Englisch ausblenden (Knopf oben rechts) oder mit den Karteikarten üben.</p>
<section class="cards" data-cards hidden><p class="meta" data-cards-count></p><div class="card" data-card><p class="de" data-card-de></p><p class="enc" data-card-en hidden></p></div>
<div class="cta"><button type="button" class="btn" data-card-show>Aufdecken</button><button type="button" class="btn ghost" data-card-again hidden>Nochmal</button><button type="button" class="btn" data-card-known hidden>Gewusst</button><button type="button" class="btn ghost" data-cards-close>Beenden</button></div></section>
<p class="cta"><button type="button" class="btn" data-cards-start>🃏 Karteikarten starten</button></p>
<input class="search" type="search" placeholder="Begriff suchen, deutsch oder englisch" data-search aria-label="Glossar durchsuchen">
<table class="glossary"><thead><tr><th>Deutsch</th><th>Englisch</th><th>Lektion</th></tr></thead><tbody>
${entries.map((e) => `<tr><td>${esc(e.de)}</td><td lang="en"><span class="en">${esc([...e.en].join(' / '))}</span></td><td>${[...e.where].map(([h, ti]) => `<a href="${h}">${esc(ti)}</a>`).join(', ')}</td></tr>`).join('\n')}
</tbody></table>`,
  });
  fs.writeFileSync(path.join(out, 'glossar.html'), gloss);

  // ---- Seitenverzeichnis ------------------------------------------------------
  const seiten = page({
    title: 'Alle Seiten',
    desc: isPublic ? `Alle Lektionen des ${site.courseName} auf einen Blick.` : 'Seitenverzeichnis des Lernpfads.',
    crumbs: ['Alle Seiten'],
    canonicalPath: `${base}/seiten`,
    body: `<h1>Alle Seiten</h1>
<ul class="sitemap">
${site.sitemapExtra || ''}<li><a href="${base}/">Kursübersicht</a></li>
${modules.map((m) => `<li>${m.icon} <b>${isPublic ? '' : `${m.nr}. `}${esc(m.title)}</b><ul>${m.lessons.map((l, i) => `<li><a href="${base}/${isPublic ? '' : `${m.id}/`}${l.id}">${isPublic ? '' : `${m.nr}.`}${i + 1} ${esc(l.title)}</a></li>`).join('')}</ul></li>`).join('\n')}
<li><a href="${base}/glossar">Glossar Deutsch · Englisch</a> (${entries.length} Begriffe)</li>
</ul>`,
  });
  fs.writeFileSync(path.join(out, 'seiten.html'), seiten);

  // ---- Statische Dateien ------------------------------------------------------
  for (const f of ['lernpfad.css', 'lernpfad.js']) fs.copyFileSync(path.join(__dirname, f), path.join(out, f));

  // ---- Prüfungen --------------------------------------------------------------
  const bad = [];
  const leaks = [];
  (function walk(d) {
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (/\.html$/.test(f)) {
        const html = fs.readFileSync(p, 'utf8');
        if (/[–—]/.test(html)) bad.push(path.relative(rootDir, p));
        if (/<\/?(mt|pub)>/.test(html)) leaks.push(path.relative(rootDir, p));
        // Der öffentliche Kurs darf nichts Firmenspezifisches oder Persönliches enthalten.
        if (isPublic && /mettler|toledo|greifensee|nänikon|\buster\b|\/fabio\/lernpfad|persönlicher überblick/i.test(strip(html.replace(/<script[\s\S]*?<\/script>/g, '')))) leaks.push(`${path.relative(rootDir, p)} (privater Inhalt)`);
      }
    }
  })(out);
  if (bad.length) { console.error('Gedankenstriche gefunden in:', bad.join(', ')); process.exit(1); }
  if (leaks.length) { console.error('Nicht aufgelöste oder private Inhalte in:', leaks.join(', ')); process.exit(1); }

  return { modules: modules.length, lessons: flat.length, terms: entries.length, urls: [`${base}/`, ...flat.map((x) => x.href), `${base}/glossar`, `${base}/seiten`] };
}

module.exports = { buildCourse, esc, variant, strip };
