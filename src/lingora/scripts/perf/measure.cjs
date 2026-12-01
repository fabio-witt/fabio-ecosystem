/**
 * Lab measurement of the start of GrammarBay (web build in grammarfirst/lingora
 * and the static pages), like a mid-range phone on a 4G connection:
 * 4× CPU slowdown, 9 Mbit/s down, 170 ms latency, files served brotli-compressed
 * as on Vercel. Prints FCP, LCP, total blocking time and transferred JavaScript.
 * Usage: node scripts/perf/measure.cjs [path …]   (default: the app start page)
 */
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '../../../..');
const site = fs.existsSync(path.join(root, 'site')) ? path.join(root, 'site') : root;
const types = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.ttf': 'font/ttf' };

function resolve(pathname) {
  let file = path.join(site, decodeURIComponent(pathname));
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file) && fs.existsSync(file + '.html')) file += '.html';
  if (!fs.existsSync(file) && pathname.startsWith('/grammarfirst/lingora')) file = path.join(site, 'grammarfirst/lingora/index.html');
  return fs.existsSync(file) ? file : null;
}

const http = require('node:http');
let jsBytes = 0;
// Vercel serves pre-compressed files; compress once here so the server adds no delay.
const cache = new Map();
const compressed = (file, raw) => {
  if (!cache.has(file)) cache.set(file, zlib.brotliCompressSync(raw, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 } }));
  return cache.get(file);
};
const server = http.createServer((request, response) => {
  const file = resolve(new URL(request.url, 'http://x').pathname);
  if (!file) { response.writeHead(404); return response.end(); }
  const raw = fs.readFileSync(file);
  const compress = /\.(js|html|css|json|svg|webmanifest)$/.test(file) && /br/.test(request.headers['accept-encoding'] || '');
  const body = compress ? compressed(file, raw) : raw;
  if (file.endsWith('.js')) jsBytes += body.length;
  if (process.env.PERF_LIST) console.error('REQ', Math.round(body.length / 1024) + 'KB', request.url.slice(0, 90));
  response.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream', ...(compress ? { 'content-encoding': 'br' } : {}) });
  response.end(body);
});

async function measure(browser, pagePath, origin) {
  const context = await browser.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  jsBytes = 0;
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (route) => route.abort());
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 170, downloadThroughput: 9e6 / 8, uploadThroughput: 1.5e6 / 8 });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.addInitScript(() => {
    window.__vitals = { lcp: 0, tbt: 0 };
    new PerformanceObserver((list) => { for (const entry of list.getEntries()) window.__vitals.lcp = entry.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((list) => { for (const entry of list.getEntries()) window.__vitals.tbt += Math.max(0, entry.duration - 50); }).observe({ type: 'longtask', buffered: true });
  });
  await page.goto(`${origin}${pagePath}`, { waitUntil: 'load', timeout: 180000 });
  // "Interactive": the app has drawn its first real screen (the splash is gone).
  const interactive = await page.waitForFunction(() => !document.getElementById('gb-splash') && performance.now(), null, { timeout: 120000 })
    .then((handle) => handle.jsonValue()).catch(() => null);
  await page.waitForTimeout(3000);
  const result = await page.evaluate(() => ({
    fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0,
    lcp: window.__vitals.lcp, tbt: window.__vitals.tbt,
    load: performance.getEntriesByType('navigation')[0]?.loadEventEnd ?? 0,
  }));
  await context.close();
  return { page: pagePath, fcp: Math.round(result.fcp), lcp: Math.round(result.lcp), appReady: interactive && Math.round(interactive), tbt: Math.round(result.tbt), load: Math.round(result.load), jsKB: Math.round(jsBytes / 1024) };
}

(async () => {
  const paths = process.argv.slice(2);
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  // Warm-up run fills the compression cache; it is not reported.
  await measure(browser, (paths[0] ?? '/grammarfirst/lingora/'), origin);
  for (const pagePath of paths.length ? paths : ['/grammarfirst/lingora/']) {
    console.log(JSON.stringify(await measure(browser, pagePath, origin)));
  }
  await browser.close();
  server.close();
})();
