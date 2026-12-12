#!/usr/bin/env node
/*
 * Erzeugt die PDF-Versionen der Kurse (braucht Playwright mit Chromium):
 *   - downloads/sap-ewm-kurs.pdf                              öffentlicher SAP EWM Kurs
 *   - fabio/lernpfad/lernpfad-supply-chain-designer.pdf       kompletter Lernpfad (privat, noindex)
 *
 *   node scripts/lernpfad/build-kurs-pdf.cjs
 *
 * Nach build-lernpfad.cjs und build-ewm-kurs.cjs ausführen (die löschen ihren Ordner neu,
 * deshalb liegt das Lernpfad-PDF erst danach dort). Inhalte: kurs-data.cjs.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { esc, variant, strip } = require('./lernpfad-lib.cjs');
const modules = require('./kurs-data.cjs');

const ROOT = path.join(__dirname, '..', '..');
const today = new Date().toISOString().slice(0, 10).split('-').reverse().join('.');

function render(mods, isPublic) {
  const glossary = new Map();
  const term = (html) => variant(html, isPublic).replace(/\{\{([^|}]+)\|([^}]+)\}\}/g, (_, de, en) => {
    const key = strip(de).trim().toLowerCase();
    if (!glossary.has(key)) glossary.set(key, { de: strip(de).trim(), en: strip(en).trim() });
    return `<b>${de}</b> <i class="en">(EN: ${en})</i>`;
  });
  let n = 0;
  const toc = [];
  const body = mods.map((m) => {
    const lessons = m.lessons.map((l, i) => {
      n++;
      const id = `l${n}`;
      toc.push(`<li><a href="#${id}">${isPublic ? '' : `${m.nr}.`}${i + 1} ${esc(l.title)}</a> <span>${l.minutes} Min.</span></li>`);
      const quiz = (l.quiz || []).length ? `<div class="box"><h4>Selbsttest</h4>${l.quiz.map(([q, a]) => `<p class="q">${term(q)}</p><p class="a">${term(a)}</p>`).join('')}</div>` : '';
      const mc = (l.mc || []).length ? `<div class="box"><h4>${l.exam ? 'Fragen' : 'Quiz'}</h4><ol>${l.mc.map(([q, opts]) => `<li>${term(q)}<ol type="a">${opts.map((o) => `<li>${term(o)}</li>`).join('')}</ol></li>`).join('')}</ol>
<p class="sol"><b>Lösungen:</b> ${l.mc.map(([, opts, r, why], k) => `${k + 1}. ${String.fromCharCode(97 + r)}) ${term(opts[r])}${why ? `. ${term(why)}` : ''}`).join(' · ')}</p></div>` : '';
      return `<section class="lesson" id="${id}"><p class="kicker">${m.icon} ${isPublic ? '' : `Modul ${m.nr} · `}Lektion ${i + 1} von ${m.lessons.length} · ca. ${l.minutes} Min.</p>
<h2>${esc(l.title)}</h2>${term(l.body || '')}${quiz}${mc}</section>`;
    }).join('\n');
    const head = mods.length > 1 ? `<section class="module"><h1>${m.icon} ${m.nr}. ${esc(m.title)}</h1><p class="en">${esc(m.en)}</p><p>${esc(variant(m.summary, isPublic))}</p></section>` : '';
    return head + lessons;
  }).join('\n');
  const terms = [...glossary.values()].sort((a, b) => a.de.localeCompare(b.de, 'de'));
  return { body, toc: toc.join(''), terms, lessons: n };
}

function html({ title, subtitle, intro, footerNote, mods, isPublic }) {
  const r = render(mods, isPublic);
  const minutes = mods.reduce((s, m) => s + m.lessons.reduce((t, l) => t + l.minutes, 0), 0);
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><title>${esc(title)}</title><style>
@page{size:A4;margin:18mm 16mm 20mm}
body{font:10.5pt/1.5 -apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#16202b}
a{color:#0b4f8a;text-decoration:none}
.cover{height:245mm;display:flex;flex-direction:column;justify-content:center;page-break-after:always}
.cover h1{font-size:30pt;line-height:1.15;margin:0 0 10px;color:#0b4f8a}
.cover .sub{font-size:14pt;color:#5b6876;margin:0 0 28px}
.cover .meta{font-size:11pt;color:#16202b}
.cover .note{margin-top:40px;font-size:9pt;color:#5b6876}
.toc{page-break-after:always}.toc ol{padding-left:0;list-style:none}.toc li{display:flex;justify-content:space-between;border-bottom:1px dotted #c8d0d9;padding:3px 0}.toc span{color:#5b6876}
.module{page-break-before:always;border-left:5px solid #0b4f8a;padding-left:14px;margin-bottom:10px}
.module h1{margin:0;font-size:20pt}
.lesson{page-break-before:always}
.module+.lesson{page-break-before:avoid}
h2{font-size:16pt;margin:4px 0 10px;color:#0b4f8a}h3{font-size:12pt;margin:14px 0 4px}h4{margin:0 0 6px;font-size:11pt}
.kicker{color:#5b6876;font-size:9pt;margin:0}
.en{color:#0f766e;font-weight:400}
table{width:100%;border-collapse:collapse;margin:6px 0 10px;font-size:9.5pt;page-break-inside:avoid}
th,td{border:1px solid #dde3ea;padding:4px 6px;text-align:left;vertical-align:top}th{background:#e8f1fa}
.tip{background:#fff7e0;border-left:4px solid #f0c75e;padding:6px 10px;margin:10px 0;page-break-inside:avoid}
.tip.du{background:#eaf3ff;border-left-color:#2f6fb5}
.box{border:1px solid #dde3ea;border-radius:6px;padding:8px 12px;margin:12px 0;page-break-inside:avoid;background:#f7f9fb}
.q{font-weight:600;margin:6px 0 0}.a{margin:0 0 6px}
.sol{font-size:9pt;color:#334;border-top:1px dashed #c8d0d9;padding-top:6px}
details{display:block}summary{font-weight:600;display:block;margin-top:8px}
.glossary{page-break-before:always}.glossary table{font-size:9pt}
</style></head><body>
<section class="cover"><h1>${esc(title)}</h1><p class="sub">${esc(subtitle)}</p>
<p class="meta">${r.lessons} Lektionen · ca. ${(Math.round(minutes / 6) / 10).toLocaleString('de-DE')} Stunden · ${r.terms.length} Fachbegriffe Deutsch und Englisch<br>Stand ${today}</p>
<p>${intro}</p><p class="note">${footerNote}</p></section>
<section class="toc"><h2>Inhalt</h2><ol>${r.toc}<li><a href="#glossar">Glossar Deutsch · Englisch</a> <span>${r.terms.length} Begriffe</span></li></ol></section>
${r.body}
<section class="glossary" id="glossar"><h2>Glossar Deutsch · Englisch</h2><table><tr><th>Deutsch</th><th>Englisch</th></tr>
${r.terms.map((t) => `<tr><td>${esc(t.de)}</td><td class="en">${esc(t.en)}</td></tr>`).join('')}</table></section>
</body></html>`;
}

(async () => {
  const jobs = [
    {
      file: path.join(ROOT, 'downloads', 'sap-ewm-kurs.pdf'),
      isPublic: true,
      title: 'SAP EWM Kurs auf Deutsch',
      subtitle: 'Von der Architektur bis zum Go-live, mit englischen Fachbegriffen',
      intro: 'Kostenloser Kurs von Fabio Witt, SAP-Berater für Produktion und Supply Chain. Online mit interaktivem Quiz und Karteikarten: grammarbay.com/sap-ewm-kurs',
      footerNote: 'SAP, SAP EWM und SAP S/4HANA sind Marken der SAP SE. Unabhängiges Lernangebot, keine offizielle SAP-Schulung. Angaben ohne Gewähr; Funktionen und Lizenzen unterscheiden sich je nach Release.',
      mods: modules.filter((m) => m.id === 'ewm').map((m) => ({ ...m, lessons: m.lessons.filter((l) => !l.privateOnly) })),
      footer: 'SAP EWM Kurs · grammarbay.com/sap-ewm-kurs',
    },
    {
      file: path.join(ROOT, 'fabio', 'lernpfad', 'lernpfad-supply-chain-designer.pdf'),
      isPublic: false,
      title: 'Lernpfad Supply Chain Designer',
      subtitle: 'Mettler Toledo, Supply Chain, SAP und SAP EWM',
      intro: 'Persönlicher Lernpfad für den Start als Supply Chain Designer. Online mit Quiz, Fortschritt und Karteikarten: grammarbay.com/fabio/lernpfad',
      footerNote: 'Enthält nur allgemeines Fachwissen und öffentlich bekannte Firmenfakten. Angaben ohne Gewähr.',
      mods: modules,
      footer: 'Lernpfad Supply Chain Designer',
    },
  ];
  const browser = await chromium.launch();
  for (const job of jobs) {
    const content = html(job);
    if (/[–—]/.test(content)) throw new Error(`Gedankenstrich im PDF-Inhalt: ${job.file}`);
    if (job.isPublic && /mettler|toledo|greifensee|nänikon/i.test(strip(content))) throw new Error('Privater Inhalt im öffentlichen PDF');
    const page = await browser.newPage();
    await page.setContent(content, { waitUntil: 'load' });
    fs.mkdirSync(path.dirname(job.file), { recursive: true });
    await page.pdf({
      path: job.file, format: 'A4', printBackground: true, displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: `<div style="font-size:8px;color:#888;width:100%;padding:0 16mm;display:flex;justify-content:space-between"><span>${esc(job.footer)}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
      margin: { top: '18mm', bottom: '20mm', left: '16mm', right: '16mm' },
    });
    await page.close();
    console.log(`PDF: ${path.relative(ROOT, job.file)} (${Math.round(fs.statSync(job.file).size / 1024)} KB)`);
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
