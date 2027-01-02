/**
 * Browser smoke test of the built web app (grammarfirst/lingora), without a
 * server and without touching the real database: files come from disk and
 * Supabase is replaced by an empty fake (app.cjs). Starts as a guest, opens
 * the main screens and a few lessons, and plays one lesson to the end.
 * Fails when a page throws. Usage (after the web export is built):
 *   node scripts/smoke/run.cjs
 */
const path = require('node:path');
const fs = require('node:fs');
const { open } = require('./app.cjs');

const screens = ['', 'learn', 'shop', 'profile', 'lesson/de-var1', 'lesson/en-g1', 'lesson/ca4', 'lesson/de-w2', 'lesson/ja1', 'lesson/pt-g14', 'lesson/pt-wx9', 'lesson/sh-g10', 'lesson/sh-wx3', 'lesson/id-g8', 'lesson/gsw-g13', 'lesson/sh-g25', 'lesson/gsw-g29', 'lesson/el10', 'lesson/ca11', 'lesson/tr7', 'lesson/ja9', 'lesson/zh8', 'lesson/es-l1', 'lesson/de-l3', 'lesson/en-b2', 'lesson/de-b6', 'lesson/es-s2', 'lesson/ru-l1', 'lesson/ar7', 'lesson/la10', 'lesson/tr14', 'lesson/fr-b2', 'lesson/lld1', 'lesson/mi5', 'lesson/chr2', 'lesson/yi1', 'lesson/wae-g3', 'lesson/ja-st-a2-1', 'lesson/ar-st-b2-1', 'lesson/it-st-c2-1', 'lesson/ja-l2', 'lesson/ko-wx1', 'lesson/ar-wx5', 'lesson/es-l5', 'lesson/fa-st-b2-1', 'cheatsheet?course=fr', 'exam?course=nl&level=B2', 'sprint?course=it', 'word-station?course=de&unit=2', 'lesson-recall?lesson=es5'];

(async () => {
  fs.mkdirSync(path.join(__dirname, 'shots'), { recursive: true });
  const { browser, page, log, text, go, shot } = await open();
  // A known due word in the fake account, independent of the real database.
  await page.addInitScript(() => {
    localStorage.setItem('lingora.ux.11111111-2222-3333-4444-555555555555.practice-review', JSON.stringify({
      mistakes: {}, words: { '["es","dónde"]': { stage: 1, dueAt: 1 } },
    }));
  });
  await go('', 3000);
  await page.getByText(/Quick start|Start without an account/).first().click();
  await page.waitForTimeout(3000);
  await page.getByText('Skip').first().click().catch(() => {});
  const profileButton = page.getByRole('button', { name: 'Profile', exact: true });
  await profileButton.waitFor({ state: 'visible', timeout: 8000 });
  await page.getByText('5 / 20 XP', { exact: true }).waitFor({ state: 'visible', timeout: 8000 });
  await page.getByRole('progressbar').first().waitFor({ state: 'visible', timeout: 8000 });
  await page.getByRole('button', { name: '1 thing to review', exact: true }).click({ timeout: 8000 });
  await page.waitForURL(/\/daily-review(?:\?|$)/, { timeout: 8000 });
  await go('', 1000);
  if (await page.getByRole('tab', { name: 'Profile', exact: true }).count()) log.push('Profile still visible in bottom tabs');
  await profileButton.click();
  await page.waitForURL(/\/profile(?:\?|$)/, { timeout: 8000 });
  for (const screen of screens) {
    await go(screen, 3000);
    await shot(screen.replace(/\W+/g, '-') || 'home');
    const shown = await text();
    if (!shown.trim()) log.push(`EMPTY ${screen || 'home'}`);
    // The content of a course is downloaded when a lesson opens: it must arrive.
    if (/Setting sail|could not be loaded|Lesson not found/.test(shown)) log.push(`NOT LOADED ${screen || 'home'}`);
  }
  // The very first lesson: the alphabet with its quiz, up to the celebration.
  await go('lesson/es-start0', 3000);
  const tap = (name) => page.getByRole('button', { name }).first().click({ timeout: 5000 }).catch(() => log.push(`ALPHABET no button ${name}`));
  await tap(/^Start practice/);
  for (const answer of [/oo$/, /like b$/]) { await page.waitForTimeout(700); await tap(answer); await page.waitForTimeout(1400); }
  for (const name of ['uva', 'grape', 'cow', 'vaca', 'niño', 'child', 'casa', 'house']) await tap(new RegExp(`^${name}$`));
  await page.waitForTimeout(2100);
  await tap(/ny as in/);
  await page.waitForTimeout(2100);
  await tap(/cow$/);
  await page.getByText('5 of 5 correct').waitFor({ timeout: 6000 }).catch(() => log.push('ALPHABET quiz did not reach the results'));
  // Play one lesson: answer every question with the first option and continue.
  await go('lesson/es5', 3000); // exists in every version
  // Both lesson intros are supported: "Skip to practice" and "I know the rule – straight to the exercises".
  await page.getByText(/Skip to practice|straight to the exercises/).first().click({ timeout: 8000 }).catch(() => {});
  await page.getByRole('button', { name: /^Start (practice|the exercises)/ }).first().click({ timeout: 4000 }).catch(() => {});
  await page.waitForTimeout(1000);
  // Answers are checked as soon as one is tapped (no extra "Check answer" step).
  if (!/Look at the rule/.test(await text())) log.push('LESSON did not reach the first exercise');
  for (let step = 0; step < 25; step++) {
    const body = await text();
    if (!/Look at the rule|Understood, continue|See results/.test(body)) break;
    const option = page.getByRole('button', { name: /^1 / }).first();
    if (await option.count()) await option.click().catch(() => {});
    await page.waitForTimeout(300);
    // A wrong answer waits for "Understood, continue"; a right one moves on by itself.
    const next = page.getByRole('button', { name: /^(Understood, continue|Continue|See results)/ }).first();
    if (await next.count()) await next.click().catch(() => {});
    else await page.waitForTimeout(1500);
    await page.waitForTimeout(400);
  }
  await browser.close();
  if (log.length) { console.error(log.join('\n')); process.exit(1); }
  console.log(`Smoke test passed: ${screens.length} screens and two lessons without errors.`);
})();
