/**
 * Social preview images (1200×630) per public section, in the look of the site:
 * deep-sea gradient, gold title, white text. Writes /assets/og/<section>.png.
 * Only needed when a text below changes:
 *   node src/lingora/scripts/seo/make-og-images.cjs
 */
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('playwright');

const repo = path.resolve(__dirname, '../../../..');
const out = path.join(repo, 'assets/og');
const SECTIONS = {
  home: ['GrammarBay', 'Learn languages with grammar that makes sense', '🏴‍☠️'],
  grammar: ['Grammar, explained simply', 'Short answers, examples and quick checks in 60+ languages', '📚'],
  verbs: ['Verb conjugation', 'The most used verbs in 24 languages – every tense, every person', '🔤'],
  articles: ['Guides for language learners', 'Grammar explained and learning tips in 4 languages', '📘'],
  practice: ['Free grammar trainers', 'der/die/das · Akkusativ/Dativ · ser/estar – no sign-up', '🎯'],
  'learn-german': ['Learn German as a newcomer', 'Українська · العربية · دری · پښتو · Türkçe · Русский · English', '🇩🇪'],
};

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const [name, [title, sub, icon]] of Object.entries(SECTIONS)) {
    await page.setContent(`<!doctype html><html><body style="margin:0;width:1200px;height:630px;font-family:-apple-system,'Segoe UI',Roboto,'Noto Sans','Noto Sans Arabic',sans-serif;
background:radial-gradient(circle,rgba(255,255,255,.35) 1.5px,transparent 2px) 0 0/58px 48px,linear-gradient(180deg,#0B2B45 0%,#0F4C75 55%,#1B76AD 100%);color:#fff;display:flex;flex-direction:column;justify-content:center;padding:0 80px;box-sizing:border-box">
<div style="font-size:96px;line-height:1">${icon}</div>
<div style="font-size:76px;font-weight:900;letter-spacing:-2px;line-height:1.05;margin-top:24px;color:#F2C230">${title}</div>
<div style="font-size:36px;font-weight:700;margin-top:22px;color:#DCEAF5;line-height:1.3">${sub}</div>
<div style="position:absolute;left:80px;bottom:48px;font-size:30px;font-weight:900">grammarbay.com</div></body></html>`);
    await page.screenshot({ path: path.join(out, `${name}.png`) });
  }
  await browser.close();
  console.log(`Wrote ${Object.keys(SECTIONS).length} preview images to assets/og/.`);
})();
