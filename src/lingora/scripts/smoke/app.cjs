// Opens the built app in Chromium with files served from disk and a fake, empty Supabase.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '../../../..');
// Which web export to test: the live folder (default) or a preview build (SMOKE_ROUTE=grammarfirst/lingora-next).
const appRoute = (process.env.SMOKE_ROUTE || 'grammarfirst/lingora').replace(/^\/|\/$/g, '');
const types = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.ttf': 'font/ttf', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const userId = '11111111-2222-3333-4444-555555555555';
const now = Math.floor(Date.now() / 1000);
const token = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: userId, role: 'authenticated', exp: now + 86400, aud: 'authenticated', is_anonymous: true })}.sig`;
const user = { id: userId, aud: 'authenticated', role: 'authenticated', email: '', is_anonymous: true, app_metadata: { provider: 'anonymous' }, user_metadata: {}, created_at: new Date().toISOString() };
// The same Content-Security-Policy as on Vercel, so a blocked script or request fails the test.
const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const csp = vercel.headers.find((entry) => entry.source.startsWith('/grammarfirst/lingora('))
  ?.headers.find((header) => header.key === 'Content-Security-Policy')?.value;
const session = { access_token: token, refresh_token: 'r', token_type: 'bearer', expires_in: 86400, expires_at: now + 86400, user };

async function open({ width = 420, height = 860 } = {}) {
  const browser = await chromium.launch(process.env.SMOKE_CHROMIUM_PATH ? { executablePath: process.env.SMOKE_CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width, height } });
  const log = [];
  page.on('pageerror', (e) => log.push('PAGEERROR ' + e.message.slice(0, 300)));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) log.push('CONSOLE ' + m.text().slice(0, 200)); });
  // Content-Security-Policy violations are reported as security policy events.
  await page.addInitScript(() => document.addEventListener('securitypolicyviolation', (event) => console.error(`CSP blocked ${event.violatedDirective}: ${event.blockedURI}`)));
  await page.route(/supabase\.co/, (route) => {
    const req = route.request(); const url = new URL(req.url());
    if (url.pathname.startsWith('/auth/v1/user')) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(user) });
    if (url.pathname.startsWith('/auth/v1/')) return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(session) });
    if (url.pathname === '/rest/v1/rpc/get_learn_summary') return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ streak: 1, longest_streak: 1, total_xp: 5, completed_lessons: 1, daily_xp: 5, daily_goal_xp: 20, streak_freezes: 0, goal_done_today: false }) });
    if (url.pathname.startsWith('/rest/v1/rpc/')) return route.fulfill({ status: 200, contentType: 'application/json', body: 'null' });
    // A small copy of the real language list, so onboarding and language pickers have something to show.
    if (url.pathname === '/rest/v1/languages' && req.method() === 'GET') return route.fulfill({ status: 200, contentType: 'application/json', body: fs.readFileSync(path.join(__dirname, 'languages.json'), 'utf8') });
    const single = /vnd\.pgrst\.object/.test(req.headers()['accept'] || '');
    if (single) return route.fulfill({ status: 406, contentType: 'application/json', body: JSON.stringify({ code: 'PGRST116', message: 'no rows', details: '', hint: null }) });
    return route.fulfill({ status: req.method() === 'GET' ? 200 : 201, contentType: 'application/json', body: '[]' });
  });
  await page.route(/^https:\/\/app\.test\//, (route) => {
    const url = new URL(route.request().url());
    let file = path.join(root, decodeURIComponent(url.pathname));
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(root, appRoute, 'index.html');
    const headers = csp && file.endsWith('.html') ? { 'content-security-policy': csp } : {};
    route.fulfill({ status: 200, headers, contentType: types[path.extname(file)] || 'application/octet-stream', body: fs.readFileSync(file) });
  });
  await page.route(/^https:\/\/(?!app\.test)(?!.*supabase\.co)/, (route) => route.abort());
  // SMOKE_MODE=work runs the test in GrammarBay Professional.
  if (process.env.SMOKE_MODE) await page.addInitScript((mode) => { try { localStorage.setItem('grammarbay.mode', mode); } catch {} }, process.env.SMOKE_MODE);
  // SMOKE_QUIET=1 runs the test in quiet mode (no audio, no microphone).
  if (process.env.SMOKE_QUIET) await page.addInitScript(() => { try { localStorage.setItem('grammarbay.quiet', '1'); } catch {} });
  const text = async () => (await page.locator('body').innerText().catch(() => '')).replace(/\s+/g, ' ');
  const go = async (p, wait = 2500) => { await page.goto(`https://app.test/${appRoute}/` + p).catch((e) => log.push('NAV ' + e.message)); await page.waitForTimeout(wait); };
  const shot = (name) => page.screenshot({ path: path.join(__dirname, 'shots', name + '.png') });
  return { browser, page, log, text, go, shot };
}
module.exports = { open };
