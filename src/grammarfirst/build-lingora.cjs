const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const { parseEnv } = require("node:util");

const source = path.resolve(process.argv[2] || path.join(__dirname, "../lingora"));
const read = (file) => fs.readFileSync(file, "utf8");
const envFile = path.join(source, ".env");
const settings = { ...(fs.existsSync(envFile) ? parseEnv(read(envFile)) : {}), ...process.env };
if (!settings.EXPO_PUBLIC_SUPABASE_URL || !settings.EXPO_PUBLIC_SUPABASE_ANON_KEY) {
  throw new Error("Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY, or create src/lingora/.env using .env.example.");
}
const url = new URL(settings.EXPO_PUBLIC_SUPABASE_URL);
const key = settings.EXPO_PUBLIC_SUPABASE_ANON_KEY;
const role = () => {
  try { return JSON.parse(Buffer.from(key.split(".")[1], "base64url").toString()).role; }
  catch { return null; }
};
if (url.protocol !== "https:" || !url.hostname.endsWith(".supabase.co") || !(key?.startsWith("sb_publishable_") || role() === "anon")) {
  throw new Error("Use the GrammarBay project URL and a public Supabase key.");
}

const ts = require(path.join(source, "node_modules/typescript"));
require.extensions[".ts"] = (module, file) => module._compile(ts.transpileModule(read(file), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  fileName: file,
}).outputText, file);
// English explanations: the SEO pages are built from this file, whatever the build machine's language.
const { englishCourses: courses } = require(path.join(source, "src/features/learn/catalog.ts"));
// A preview build (LINGORA_ROUTE set to another path) leaves GrammarFirst's shared files alone.
const liveBuild = !process.env.LINGORA_ROUTE || process.env.LINGORA_ROUTE === "/grammarfirst/lingora";
if (liveBuild) fs.writeFileSync(path.join(__dirname, "lingora-courses.json"), JSON.stringify(courses));
if (liveBuild) fs.writeFileSync(path.join(__dirname, "lingora-config.js"), `// Generated from GrammarBay's public web configuration.
export const url = ${JSON.stringify(url.origin)};
export const key = ${JSON.stringify(key)};
`);

// LINGORA_ROUTE=/grammarfirst/lingora-next builds a preview next to the live app
// without touching it; the default is the live path.
const route = process.env.LINGORA_ROUTE || "/grammarfirst/lingora";
if (!/^\/grammarfirst\/lingora(-[a-z0-9]+)?$/.test(route)) throw new Error("LINGORA_ROUTE must be /grammarfirst/lingora or /grammarfirst/lingora-<name>.");
const iconVersion = createHash("sha256")
  .update(fs.readFileSync(path.join(source, "assets/images/pwa-512.png")))
  .digest("hex").slice(0, 12);
const iconUrl = (name) => `${route}/${name}?v=${iconVersion}`;
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "grammarfirst-expo-"));
try {
  for (const name of ["src", "assets", "package.json", "tsconfig.json"]) {
    fs.cpSync(path.join(source, name), path.join(temp, name), { recursive: true });
  }
  // The content of every course as its own file (catalog.web.ts downloads it when the course opens).
  const data = spawnSync(process.execPath, [path.join(source, "scripts/build-course-data.cjs"), temp], { stdio: "inherit", env: process.env });
  if (data.status !== 0) throw new Error("Course data could not be written.");
  fs.symlinkSync(path.join(source, "node_modules"), path.join(temp, "node_modules"), "dir");
  const app = JSON.parse(read(path.join(source, "app.json")));
  app.expo.web = { ...app.expo.web, output: "single" };
  app.expo.experiments = { ...app.expo.experiments, baseUrl: route };
  fs.writeFileSync(path.join(temp, "app.json"), JSON.stringify(app));
  const themeFile = path.join(temp, "src/constants/theme.ts");
  const palette = {
    "#5145B5": "#107C5C", "#403593": "#086348", "#EFEDF9": "#DDF4EA",
    "#F7F7F8": "#F6F7FB", "#1E2029": "#1D2433", "#E3E4EB": "#E4E7EC",
    "#BDB4FF": "#8AD9B7", "#6554C4": "#137B5D", "#5242AD": "#086348",
    "#302A48": "#223C34", "#15161B": "#0F1420", "#1E2027": "#182031",
    "#292B35": "#202B3F", "#F1F1F5": "#E7EBF3", "#353844": "#2A3447",
  };
  fs.writeFileSync(themeFile, read(themeFile).replace(/#[0-9A-F]{6}/g, (color) => palette[color] || color));
  // Email confirmation links must come back to /grammarfirst/lingora/auth/callback.
  const redirectFile = path.join(temp, "src/lib/auth-redirect.ts");
  const redirectCall = "Linking.createURL('auth/callback')";
  if (!read(redirectFile).includes(redirectCall)) throw new Error("auth-redirect.ts changed: update the callback patch.");
  fs.writeFileSync(redirectFile, read(redirectFile).replace(
    redirectCall,
    `typeof window !== 'undefined' ? new URL('${route}/auth/callback', window.location.origin).href : ${redirectCall}`
  ));
  const dist = path.join(temp, "dist");
  const result = spawnSync(process.execPath, [
    path.join(temp, "node_modules/expo/bin/cli"), "export", "--platform", "web", "--output-dir", dist, "--clear",
  ], {
    cwd: temp, stdio: "inherit",
    env: { ...process.env, CI: "1", EXPO_PUBLIC_SUPABASE_URL: url.origin, EXPO_PUBLIC_SUPABASE_ANON_KEY: key },
  });
  if (result.error || result.status !== 0) throw result.error || new Error("GrammarBay web export failed.");
  const output = path.resolve(__dirname, "../.." + route);
  // Keep the JavaScript chunks of the last few builds for two days: someone who
  // has the app open during an update still loads the old screens instead of
  // failing with "Loading module … failed" (old-chunks.json lists them). The
  // app reloads itself on a new version, so a short window is enough, and it
  // keeps every Vercel deployment small (the free plan has 10 GB in total).
  const chunkDir = path.join(output, "_expo/static/js/web");
  const keptFile = path.join(output, "old-chunks.json");
  const now = Date.now();
  const maxAge = 2 * 24 * 60 * 60 * 1000;
  const maxBuilds = 3;
  let kept = {};
  try { kept = JSON.parse(fs.readFileSync(keptFile, "utf8")); } catch { kept = {}; }
  const previous = new Map();
  if (fs.existsSync(chunkDir)) {
    for (const name of fs.readdirSync(chunkDir)) {
      const since = kept[name] ?? now;
      if (now - since < maxAge) previous.set(name, { since, data: fs.readFileSync(path.join(chunkDir, name)) });
    }
    // Only the chunks of the most recent builds (grouped by when they first appeared).
    const recent = new Set([...new Set([...previous.values()].map(({ since }) => since))].sort((a, b) => b - a).slice(0, maxBuilds));
    for (const [name, { since }] of previous) if (!recent.has(since)) previous.delete(name);
  }
  fs.rmSync(output, { recursive: true, force: true });
  fs.cpSync(dist, output, { recursive: true });
  // Faster start: the browser fetches the root layouts, the interface language and
  // the login screen while the main bundle still downloads, instead of one after the other.
  {
    const webDir = path.join(output, "_expo/static/js/web");
    const files = fs.readdirSync(webDir).filter((name) => name.endsWith(".js"));
    const chunk = (prefix) => files.filter((name) => name.startsWith(prefix + "-") && /^[a-z_]+-[0-9a-f]{32}\.js$/.test(name));
    const href = (name) => `${route}/_expo/static/js/web/${name}`;
    const languages = Object.fromEntries(["de", "es", "ru", "uk", "ar"].map((code) => [code, chunk(code).map(href)]));
    const hints = [
      `<link rel="preconnect" href="${url.origin}" crossorigin>`,
      ...chunk("_layout").map((name) => `<link rel="preload" as="script" href="${href(name)}">`),
      `<script>(function(){try{var d=document,h=d.head,p=function(u){var l=d.createElement("link");l.rel="preload";l.as="script";l.href=u;h.appendChild(l)},`
        + `L=${JSON.stringify(languages)},g=null;try{g=localStorage.getItem("lingora.ui.language")}catch(e){}`
        + `if(!g){var n=navigator.languages||[navigator.language||""];for(var i=0;i<n.length;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(c==="en"||L[c]){g=c;break}}}`
        + `(L[g]||[]).forEach(p);var s=false;try{for(var k=0;k<localStorage.length;k++)if(/^sb-.*-auth-token$/.test(localStorage.key(k)))s=true}catch(e){}`
        + `if(!s)${JSON.stringify(chunk("login").map(href))}.forEach(p)}catch(e){}})();</script>`,
    ].join("\n");
    const indexFile = path.join(output, "index.html");
    const page = read(indexFile);
    const at = page.indexOf("<script src=");
    if (at < 0) throw new Error("index.html changed: no bundle <script src=> found for the preload hints.");
    fs.writeFileSync(indexFile, page.slice(0, at) + hints + "\n" + page.slice(at));
  }
  const fresh = new Set(fs.existsSync(chunkDir) ? fs.readdirSync(chunkDir) : []);
  const nextKept = {};
  for (const [name, { since, data }] of previous) {
    if (fresh.has(name)) continue;
    fs.mkdirSync(chunkDir, { recursive: true });
    fs.writeFileSync(path.join(chunkDir, name), data);
    nextKept[name] = since;
  }
  for (const name of fresh) nextKept[name] = now;
  fs.writeFileSync(keptFile, JSON.stringify(nextKept, null, 0));
  fs.copyFileSync(path.join(source, "assets/images/apple-touch-icon.png"), path.join(output, "apple-touch-icon.png"));
  for (const size of [192, 512]) {
    fs.copyFileSync(path.join(source, `assets/images/pwa-${size}.png`), path.join(output, `pwa-${size}.png`));
  }
  // Offline mode: the app shell and every loaded lesson bundle stay available without internet.
  const version = Date.now().toString(36);
  fs.writeFileSync(path.join(output, "sw.js"), `const CACHE = "lingora-${version}";
const SCOPE = "${route}/";
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([SCOPE, SCOPE + "manifest.webmanifest"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("lingora-") && key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE)) return;
  if (request.mode === "navigate") {
    // Network first, so updates arrive at once; the cached shell works offline.
    event.respondWith(fetch(request).then((response) => {
      if (response.ok && response.headers.get("content-type")?.includes("text/html")) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE).then((cache) => cache.put(SCOPE, copy)));
      }
      return response;
    }).catch(() => caches.match(SCOPE)));
    return;
  }
  // Bundles and images have content hashes in their names: cache first.
  event.respondWith(caches.match(request).then((hit) => hit || fetch(request).then((response) => {
    if (response.ok && (url.pathname.includes("/_expo/") || url.pathname.includes("/assets/"))) {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(request, copy));
    }
    return response;
  })));
});
// Daily learning reminders (Web Push from the edge function send-reminders).
self.addEventListener("push", (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (error) { data = { body: event.data ? event.data.text() : "" }; }
  event.waitUntil(self.registration.showNotification(data.title || "GrammarBay", {
    body: data.body || "",
    icon: SCOPE + "pwa-192.png",
    badge: SCOPE + "pwa-192.png",
    tag: data.tag || "grammarbay",
    data: { url: data.url || SCOPE },
  }));
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || SCOPE;
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((windows) => {
    for (const client of windows) {
      if (client.url.includes(SCOPE) && "focus" in client) { client.navigate(url).catch(() => {}); return client.focus(); }
    }
    return self.clients.openWindow(url);
  }));
});
`);
  // Lets people install GrammarBay from the browser like an app.
  fs.writeFileSync(path.join(output, "manifest.webmanifest"), JSON.stringify({
    name: "GrammarBay – Learn languages. Connect cultures.",
    short_name: "GrammarBay",
    description: "Learn languages with short lessons, a vocabulary trainer and real language partners.",
    start_url: `${route}/`,
    scope: `${route}/`,
    display: "standalone",
    background_color: "#0B0B0D",
    theme_color: "#0B0B0D",
    icons: [192, 512].map((size) => ({ src: iconUrl(`pwa-${size}.png`), sizes: `${size}x${size}`, type: "image/png", purpose: "any" })),
  }, null, 2));
  patchMobileShell(path.join(output, "index.html"));
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}

// iPhone Safari: size the app to the visible viewport (dvh) so the browser
// toolbar never covers the tab bar, respect the home indicator, and stop the
// automatic zoom when a text field gets focus.
function patchMobileShell(file) {
  const viewport = '<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />';
  const reset = "</style>";
  let html = read(file);
  if (!html.includes(viewport) || !html.includes(reset)) throw new Error("Expo index.html changed: update the mobile shell patch.");
  html = html.replace(`href="${route}/favicon.ico"`, `href="${iconUrl("favicon.ico")}"`);
  html = html.replace(viewport, [
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />',
    '<meta name="theme-color" content="#0B0B0D" />',
    '<meta name="apple-mobile-web-app-capable" content="yes" />',
    '<meta name="mobile-web-app-capable" content="yes" />',
    '<meta name="apple-mobile-web-app-status-bar-style" content="default" />',
    '<meta name="apple-mobile-web-app-title" content="GrammarBay" />',
    `<link rel="apple-touch-icon" href="${iconUrl("apple-touch-icon.png")}" />`,
    `<link rel="manifest" href="${iconUrl("manifest.webmanifest")}" />`,
    // Chrome/Android may fire beforeinstallprompt before the app bundle has
    // loaded: keep it here so the one-tap install button still works.
    '<script>window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__gbInstall=e;});</script>',
    '<meta name="description" content="GrammarBay: learn German, English, Spanish, French and more with short lessons, a vocabulary trainer, stories and real language partners. Free to start, no account needed." />',
    '<meta property="og:title" content="GrammarBay – Learn languages. Connect cultures." />',
    '<meta property="og:description" content="Short lessons, vocabulary trainer, stories and real language partners. Free to start." />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:image" content="https://grammarbay.com/assets/grammarbay-og.png" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:url" content="https://grammarbay.com/" />\n    <link rel="canonical" href="https://grammarbay.com/grammarfirst/lingora/" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:image" content="https://grammarbay.com/assets/grammarbay-og.png" />',
  ].join("\n    "));
  html = html.replace(reset, `
      html, body { height: 100%; height: 100dvh; overscroll-behavior: none; -webkit-text-size-adjust: 100%; }
      #root { height: 100%; height: 100dvh; }
      * { -webkit-tap-highlight-color: transparent; }
      @media (max-width: 680px) { input, textarea, select { font-size: 16px !important; } }
    </style>`);
  // Instant first screen: a plain HTML pirate bay with the logo is shown while
  // the app's JavaScript loads, then fades out as soon as the app has drawn.
  // It sits next to #root (never inside it), so React's hydration is untouched.
  const bodyTag = "<body>";
  if (!html.includes(bodyTag)) throw new Error("Expo index.html changed: update the splash patch.");
  html = html.replace(bodyTag, `<body>
    <div id="gb-splash" aria-hidden="true">
      <style>
        #gb-splash{position:fixed;inset:0;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:12vh;
          background:linear-gradient(#0B2B45 0%,#1B76AD 30%,#7CC7E8 41%,#1E88C2 41.5%,#0A3352 100%);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;transition:opacity .35s ease}
        #gb-splash.gb-out{opacity:0;pointer-events:none}
        #gb-splash .gb-row{display:flex;align-items:center;gap:12px}
        #gb-splash img{width:68px;height:68px;border-radius:18px;box-shadow:0 6px 18px rgba(0,0,0,.3)}
        #gb-splash .gb-name{color:#fff;font-size:42px;font-weight:900;letter-spacing:-1.5px;text-shadow:0 3px 8px rgba(0,0,0,.35)}
        #gb-splash .gb-tag{color:#F7D35E;font-size:21px;font-weight:900;margin-top:14px;text-align:center;padding:0 20px}
        #gb-splash .gb-ship{margin-top:28vh;font-size:44px;animation:gb-bob 1.6s ease-in-out infinite}
        #gb-splash .gb-load{color:#E6F2FA;font-size:14px;font-weight:700;margin-top:8px;opacity:.85}
        @keyframes gb-bob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-8px) rotate(3deg)}}
        #gb-splash.gb-work{background:#000}
        #gb-splash.gb-work .gb-tag{color:#D2D2D7;font-weight:500}
        #gb-splash.gb-work .gb-ship{display:none}
        #gb-splash .gb-retry{display:none;margin-top:18px;padding:12px 22px;border:0;border-radius:14px;background:#F7D35E;color:#0B2B45;font-size:16px;font-weight:900;cursor:pointer}
        #gb-splash .gb-retry.gb-show{display:block}
        @media (prefers-reduced-motion:reduce){#gb-splash .gb-ship{animation:none}}
      </style>
      <div class="gb-row"><img src="/assets/grammarbay-pirate.svg" alt=""><span class="gb-name">GrammarBay</span></div>
      <div class="gb-tag" id="gb-splash-tag">Learn languages like a pirate.</div>
      <div class="gb-ship">⛵</div>
      <div class="gb-load" id="gb-splash-load">Setting sail…</div>
      <button type="button" class="gb-retry" id="gb-splash-retry">Reload</button>
    </div>
    <script>
      (function(){
        var s=document.getElementById('gb-splash');if(!s)return;
        try{
          if(localStorage.getItem('grammarbay.mode')==='work'){s.className='gb-work';document.getElementById('gb-splash-tag').textContent='Languages for work. Focused, calm and free.';}
          else if((localStorage.getItem('lingora.ui.language')||navigator.language||'').slice(0,2)==='de'){document.getElementById('gb-splash-tag').textContent='Sprachen lernen wie ein Pirat.';document.getElementById('gb-splash-load').textContent='Leinen los…';}
        }catch(e){}
        function done(){if(!s)return;s.className+=' gb-out';var x=s;s=null;setTimeout(function(){x.remove();},400);}
        function check(){var r=document.getElementById('root');return r&&r.children.length>0&&r.innerText.trim().length>0;}
        var t=setInterval(function(){if(check()){clearInterval(t);setTimeout(done,150);}},100);
        // Still not drawn after 10 s (bad connection or a stale offline copy): offer a clean reload
        // that drops the service worker and its caches, instead of leaving the ship sailing forever.
        var de=(function(){try{return (localStorage.getItem('lingora.ui.language')||navigator.language||'').slice(0,2)==='de';}catch(e){return false;}})();
        setTimeout(function(){
          if(!s||check())return;
          var b=document.getElementById('gb-splash-retry');if(!b)return;
          document.getElementById('gb-splash-load').textContent=de?'Das dauert ungewöhnlich lange.':'This is taking unusually long.';
          b.textContent=de?'Neu laden':'Reload';b.className+=' gb-show';s.removeAttribute('aria-hidden');
          b.onclick=function(){
            var jobs=[];
            try{if(navigator.serviceWorker)jobs.push(navigator.serviceWorker.getRegistrations().then(function(r){return Promise.all(r.map(function(x){return x.unregister();}));}));}catch(e){}
            try{if(window.caches)jobs.push(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('lingora-')===0;}).map(function(n){return caches.delete(n);}));}));}catch(e){}
            Promise.all(jobs).catch(function(){}).then(function(){location.reload();});
          };
        },10000);
      })();
    </script>`);
  const title = "<title>GrammarBay</title>";
  if (!html.includes(title)) throw new Error("Expo index.html changed: update the title patch.");
  html = html.replace(title, "<title>GrammarBay – Learn languages. Connect cultures.</title>");
  fs.writeFileSync(file, html);
}
