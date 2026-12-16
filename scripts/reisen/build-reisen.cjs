#!/usr/bin/env node
/*
 * Baut /fabio/reisen: die passwortgeschützte Reisekarte (animierte Route des Jahres).
 * Die Seite und die Stopps liegen NICHT im Klartext im Repo.
 *
 *   REISEN_PASSWORD=… node scripts/reisen/build-reisen.cjs <reisen.html> <stops.json>
 *
 * <reisen.html> ist die eigenständige Kartenseite, <stops.json> die Liste der Stopps.
 * Die Stopps werden in die Seite eingesetzt, alles zusammen verschlüsselt
 * (PBKDF2 SHA-256 mit 600'000 Runden, AES-256-GCM) und in fabio/reisen-data.js geschrieben.
 * Die Weltkarte (/fabio/reisen-world.json) ist öffentliches Kartenmaterial ohne Privatdaten.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const password = process.env.REISEN_PASSWORD;
const [htmlPath, stopsPath] = process.argv.slice(2);
if (!password || !htmlPath || !stopsPath) {
  console.error('Usage: REISEN_PASSWORD=… node build-reisen.cjs <reisen.html> <stops.json>');
  process.exit(1);
}
let html = fs.readFileSync(htmlPath, 'utf8');
const stops = JSON.parse(fs.readFileSync(stopsPath, 'utf8'));
if (/[–—]/.test(html)) { console.error('Bitte keine Gedankenstriche im Text.'); process.exit(1); }

const inline = JSON.stringify(stops).replace(/</g, '\\u003c');
const before = html;
html = html.replace("fetch('stops.json').then(r=>r.json())", 'Promise.resolve(' + inline + ')')
  .replace("fetch('world.json')", "fetch('/fabio/reisen-world.json')");
if (html === before || html.includes("fetch('stops.json')")) { console.error('Ladestellen in der Seite nicht gefunden.'); process.exit(1); }

const json = JSON.stringify({ v: 1, built: new Date().toISOString().slice(0, 10), html });
const salt = crypto.randomBytes(16);
const iv = crypto.randomBytes(12);
const iter = 600000;
const key = crypto.pbkdf2Sync(password, salt, iter, 32, 'sha256');
const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
const data = Buffer.concat([cipher.update(json, 'utf8'), cipher.final(), cipher.getAuthTag()]);

const fabio = path.join(__dirname, '..', '..', 'fabio');
fs.writeFileSync(path.join(fabio, 'reisen-data.js'), `window.REISEN=${JSON.stringify({
  iter, salt: salt.toString('base64'), iv: iv.toString('base64'), data: data.toString('base64'),
})};\n`);

fs.writeFileSync(path.join(fabio, 'reisen.html'), `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>Reisekarte · Fabio Witt</title>
<link rel="icon" href="/assets/grammarbay-pirate.svg?v=pirate3" type="image/svg+xml">
<style>
:root{--bg:#f7f4ec;--panel:#fff;--ink:#0b2230;--muted:#4c6470;--line:#dfe6e8;--accent:#e2432c;--accent-ink:#fff}
@media (prefers-color-scheme:dark){:root{--bg:#081a25;--panel:#0f2a39;--ink:#eef4f2;--muted:#9fb6bd;--line:#1d3a4a;--accent:#ff6a4d;--accent-ink:#1a0500}}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
button,input{font:inherit;color:inherit}
a{color:var(--accent)}
.hidden{display:none!important}
.lock{min-height:100vh;display:grid;place-items:center;padding:24px}
.lock form{width:100%;max-width:360px;background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:28px;text-align:center}
.lock .ico{width:56px;height:56px;margin:0 auto 10px;color:var(--accent)}
.lock h1{font-size:22px;margin:0 0 4px}
.lock p{color:var(--muted);margin:0 0 18px;font-size:14px}
.lock input{width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--bg);font-size:16px}
.lock input:focus{outline:2px solid var(--accent);outline-offset:1px}
.lock button{margin-top:12px;width:100%;padding:12px;border:0;border-radius:10px;background:var(--accent);color:var(--accent-ink);font-weight:600;cursor:pointer}
.lock button:disabled{opacity:.6;cursor:wait}
.lock .err{color:var(--accent);min-height:20px;margin-top:10px;font-size:14px}
.lock .back{display:inline-block;margin-top:14px;font-size:13px;color:var(--muted)}
.app{display:flex;flex-direction:column;height:100vh;height:100dvh}
.bar{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;padding:10px max(16px,env(safe-area-inset-left)) 10px max(16px,env(safe-area-inset-right));background:var(--panel);border-bottom:1px solid var(--line);font-size:13.5px}
.bar a.home{font-weight:600;text-decoration:none;color:var(--ink)}
.bar .snap{color:var(--muted);flex:1 1 200px}
.bar button{border:1px solid var(--line);background:var(--bg);border-radius:8px;padding:5px 10px;cursor:pointer;font-size:13px}
iframe{flex:1;width:100%;border:0;display:block;background:var(--bg)}
</style>
</head>
<body>
<section class="lock" id="lock">
  <form id="lockForm" autocomplete="off">
    <svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3"/></g></svg>
    <h1>Reisekarte</h1>
    <p>Alle meine Reisen seit 2016 auf einer Karte. Diese Seite ist privat, bitte das Passwort eingeben.</p>
    <input type="password" id="pw" placeholder="Passwort" aria-label="Passwort" autofocus>
    <button type="submit" id="unlockBtn">Öffnen</button>
    <div class="err" id="err" role="alert"></div>
    <a class="back" href="/fabio/">Zurück zu Fabio Witt</a>
  </form>
</section>
<div class="app hidden" id="app">
  <div class="bar">
    <a class="home" href="/fabio/">Fabio Witt</a>
    <span class="snap" id="snap"></span>
    <button type="button" id="lockAgain">Sperren</button>
  </div>
  <iframe id="frame" title="Reisekarte"></iframe>
</div>
<script src="/fabio/reisen-data.js"></script>
<script>
(() => {
'use strict';
const $ = (s) => document.querySelector(s);
const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const KEY = 'reisen-pw';
async function decrypt(password) {
  const box = window.REISEN;
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(box.salt), iterations: box.iter, hash: 'SHA-256' },
    material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(box.iv) }, key, b64(box.data))));
}
function start(payload) {
  $('#frame').srcdoc = payload.html;
  const [y, m, d] = (payload.built || '').split('-');
  $('#snap').textContent = 'Stand ' + d + '.' + m + '.' + y;
  $('#lock').classList.add('hidden');
  $('#app').classList.remove('hidden');
}
async function tryUnlock(password, remember) {
  let data;
  try { data = await decrypt(password); } catch (e) { return false; }
  if (remember) try { sessionStorage.setItem(KEY, password); } catch (e) { /* privater Modus */ }
  start(data);
  return true;
}
$('#lockForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = $('#unlockBtn');
  button.disabled = true; button.textContent = 'Wird geöffnet …'; $('#err').textContent = '';
  if (!(await tryUnlock($('#pw').value, true))) { $('#err').textContent = 'Das Passwort stimmt nicht.'; button.disabled = false; button.textContent = 'Öffnen'; $('#pw').select(); }
});
$('#lockAgain').addEventListener('click', () => { try { sessionStorage.removeItem(KEY); } catch (e) {} location.reload(); });
if (!window.REISEN || !window.crypto || !crypto.subtle) $('#err').textContent = 'Die Daten konnten nicht geladen werden.';
else { let saved = null; try { saved = sessionStorage.getItem(KEY); } catch (e) {} if (saved) tryUnlock(saved, false); }
})();
</script>
</body>
</html>
`);
console.log('fabio/reisen.html und fabio/reisen-data.js gebaut (' + stops.length + ' Stopps).');
