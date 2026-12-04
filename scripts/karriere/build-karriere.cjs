#!/usr/bin/env node
/*
 * Builds fabio/karriere-data.js: an encrypted snapshot of the job-search
 * tracker (page HTML plus its data collections) for /fabio/karriere.
 *
 *   KARRIERE_PASSWORD=… node scripts/karriere/build-karriere.cjs <tracker.html> <data-dir>
 *
 * <data-dir> holds one folder per collection with one JSON file per document
 * (file name = document id). Nothing is written in plain text; the repo is public.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const password = process.env.KARRIERE_PASSWORD;
const [htmlPath, dataDir] = process.argv.slice(2);
if (!password || !htmlPath || !dataDir) {
  console.error('Usage: KARRIERE_PASSWORD=… node build-karriere.cjs <tracker.html> <data-dir>');
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');
const data = {};
let total = 0;
for (const name of fs.readdirSync(dataDir).sort()) {
  const dir = path.join(dataDir, name);
  if (!fs.statSync(dir).isDirectory()) continue;
  data[name] = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort().map((f) => {
    const doc = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    const fields = doc && typeof doc === 'object' && doc.data && doc.id ? doc.data : doc;
    return { id: f.replace(/\.json$/, ''), f: fields };
  });
  total += data[name].length;
}

const json = JSON.stringify({ v: 1, built: new Date().toISOString().slice(0, 10), html, data });
const salt = crypto.randomBytes(16);
const iv = crypto.randomBytes(12);
const iterations = 600000;
const key = crypto.pbkdf2Sync(password, salt, iterations, 32, 'sha256');
const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
const encrypted = Buffer.concat([cipher.update(json, 'utf8'), cipher.final(), cipher.getAuthTag()]);

const out = path.join(__dirname, '..', '..', 'fabio', 'karriere-data.js');
fs.writeFileSync(out, `window.KARRIERE=${JSON.stringify({
  iter: iterations, salt: salt.toString('base64'), iv: iv.toString('base64'), data: encrypted.toString('base64'),
})};\n`);
console.log(`Karriere: ${Object.keys(data).length} Listen, ${total} Einträge.`);
for (const [k, v] of Object.entries(data)) console.log(`  ${k}: ${v.length}`);
console.log(`Geschrieben: ${path.relative(process.cwd(), out)} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
