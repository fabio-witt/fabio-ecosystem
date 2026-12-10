#!/usr/bin/env node
/*
 * Baut /fabio/mettler-toledo: den passwortgeschützten persönlichen Überblick
 * (Rolle, Projekte, offene Fragen, Karriereplan). Der Klartext liegt NICHT im Repo.
 *
 *   UEBERBLICK_PASSWORD=… node scripts/lernpfad/build-ueberblick.cjs <ueberblick.html>
 *
 * <ueberblick.html> ist ein HTML-Fragment (nur <section>-Blöcke). Verschlüsselung wie
 * bei /fabio/karriere: PBKDF2 (SHA-256, 600'000 Runden) + AES-256-GCM.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const password = process.env.UEBERBLICK_PASSWORD;
const [src] = process.argv.slice(2);
if (!password || !src) {
  console.error('Usage: UEBERBLICK_PASSWORD=… node build-ueberblick.cjs <ueberblick.html>');
  process.exit(1);
}
const fragment = fs.readFileSync(src, 'utf8');
if (/[–—]/.test(fragment)) { console.error('Bitte keine Gedankenstriche im Text.'); process.exit(1); }

const json = JSON.stringify({ v: 1, built: new Date().toISOString().slice(0, 10), html: fragment });
const salt = crypto.randomBytes(16);
const iv = crypto.randomBytes(12);
const iter = 600000;
const key = crypto.pbkdf2Sync(password, salt, iter, 32, 'sha256');
const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
const data = Buffer.concat([cipher.update(json, 'utf8'), cipher.final(), cipher.getAuthTag()]);

const fabio = path.join(__dirname, '..', '..', 'fabio');
fs.writeFileSync(path.join(fabio, 'mettler-toledo-data.js'), `window.UEBERBLICK=${JSON.stringify({
  iter, salt: salt.toString('base64'), iv: iv.toString('base64'), data: data.toString('base64'),
})};\n`);

fs.writeFileSync(path.join(fabio, 'mettler-toledo.html'), `<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow,noarchive">
<title>Überblick Supply Chain Designer · Fabio Witt</title>
<link rel="icon" href="/assets/grammarbay-pirate.svg?v=pirate3" type="image/svg+xml">
<link rel="stylesheet" href="/fabio/lernpfad/lernpfad.css">
<style>
.lock{min-height:70vh;display:grid;place-items:center}
.lock form{width:100%;max-width:360px;background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:28px;text-align:center}
.lock h1{font-size:22px;margin:4px 0}
.lock p{color:var(--muted);font-size:14px;margin:0 0 16px}
.lock input{width:100%;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font-size:16px}
.lock button{margin-top:12px;width:100%;padding:12px;border:0;border-radius:10px;background:var(--accent);color:#fff;font-weight:600;font-size:15px;cursor:pointer}
.err{color:#c8102e;min-height:20px;margin-top:10px;font-size:14px}
.hidden{display:none!important}
.tag{display:inline-block;font-size:11.5px;font-weight:600;padding:1px 8px;border-radius:99px;vertical-align:middle;white-space:nowrap}
.tag.ok{background:#dcf5e7;color:#126b3a}.tag.am{background:#fff1cc;color:#7a5600}.tag.op{background:#fde2e4;color:#9b1c2c}
.module table th{width:auto}
.snap{color:var(--muted);font-size:13px}
</style>
</head><body>
<header class="top"><div class="in"><a class="brand" href="/fabio/lernpfad/">📘 Lernpfad <span>Supply Chain Designer</span></a>
<nav><a href="/fabio/lernpfad/">Kurs</a><a href="/fabio/lernpfad/glossar">Glossar</a><a href="/fabio/lernpfad/seiten">Alle Seiten</a></nav>
<button class="entoggle hidden" type="button" id="lockAgain">Sperren</button></div></header>
<main class="in">
<section class="lock" id="lock"><form id="f" autocomplete="off">
<div style="font-size:40px">🔒</div><h1>Persönlicher Überblick</h1><p>Rolle, Projekte, offene Fragen und Karriereplan. Bitte Passwort eingeben.</p>
<input id="pw" type="password" placeholder="Passwort" aria-label="Passwort" autofocus>
<button id="b" type="submit">Öffnen</button><div class="err" id="err"></div>
<p style="margin-top:14px"><a href="/fabio/lernpfad/">Ohne Passwort zum Kurs</a></p></form></section>
<div id="content" class="hidden"></div>
<p class="snap" id="snap"></p>
</main>
<script src="/fabio/mettler-toledo-data.js"></script>
<script>
(() => {
'use strict';
const $ = (s) => document.querySelector(s);
const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const KEY = 'ueberblick-pw';
async function decrypt(pw) {
  const box = window.UEBERBLICK;
  const m = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
  const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(box.salt), iterations: box.iter, hash: 'SHA-256' }, m, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(box.iv) }, k, b64(box.data))));
}
async function unlock(pw, remember) {
  let d; try { d = await decrypt(pw); } catch (e) { return false; }
  if (remember) try { sessionStorage.setItem(KEY, pw); } catch (e) {}
  $('#content').innerHTML = d.html;
  const [y, mo, da] = d.built.split('-');
  $('#snap').textContent = 'Stand ' + da + '.' + mo + '.' + y;
  $('#lock').classList.add('hidden'); $('#content').classList.remove('hidden'); $('#lockAgain').classList.remove('hidden');
  return true;
}
$('#f').addEventListener('submit', async (e) => {
  e.preventDefault(); $('#b').disabled = true; $('#b').textContent = 'Wird geöffnet …'; $('#err').textContent = '';
  if (!(await unlock($('#pw').value, true))) { $('#err').textContent = 'Das Passwort stimmt nicht.'; $('#b').disabled = false; $('#b').textContent = 'Öffnen'; $('#pw').select(); }
});
$('#lockAgain').addEventListener('click', () => { try { sessionStorage.removeItem(KEY); } catch (e) {} location.reload(); });
if (!window.UEBERBLICK || !window.crypto || !crypto.subtle) $('#err').textContent = 'Die Daten konnten nicht geladen werden.';
else { let s = null; try { s = sessionStorage.getItem(KEY); } catch (e) {} if (s) unlock(s, false); }
})();
</script>
</body></html>
`);
console.log('Überblick geschrieben: fabio/mettler-toledo.html + fabio/mettler-toledo-data.js');
