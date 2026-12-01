/**
 * Offline mode for the web build: registers the service worker that the
 * GrammarFirst build script writes next to the app (sw.js). Lessons are part
 * of the app bundle, so once loaded they keep working without internet;
 * results are queued and sent later (see game store "pending").
 */
export function registerOfflineMode() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
  const base = '/grammarfirst/lingora/';
  if (!window.location.pathname.startsWith(base)) return;
  window.addEventListener('load', () => {
    void navigator.serviceWorker.register(`${base}sw.js`, { scope: base }).catch(() => {
      // Without a service worker the app still works online.
    });
  });
}

/**
 * Installed home-screen apps and long-open tabs keep running an old build for
 * days. This checks the live index.html for a newer bundle whenever the app
 * comes back to the foreground (and every 15 minutes). When there is one, the
 * app reloads right away unless the learner is in a lesson or exam; there a
 * small banner offers the update instead, so no progress is lost.
 */
export function watchForUpdates() {
  if (typeof window === 'undefined' || typeof document === 'undefined' || typeof fetch === 'undefined') return;
  const base = '/grammarfirst/lingora/';
  if (!window.location.pathname.startsWith(base)) return;
  const bundles = (html: string) => (html.match(/_expo\/static\/js\/web\/(?:entry|__common)-[a-f0-9]+\.js/g) ?? []).sort().join(' ');
  const loaded = bundles(Array.from(document.scripts).map((script) => script.src).join(' '));
  if (!loaded) return;
  let checking = false;
  let banner: HTMLElement | null = null;
  const busy = () => /\/(lesson|exam|practice|review|duel)/.test(window.location.pathname);
  const showBanner = () => {
    if (banner) return;
    const german = (navigator.language || '').toLowerCase().startsWith('de');
    banner = document.createElement('button');
    banner.textContent = german ? '⛵ Neue Version da – tippen zum Aktualisieren' : '⛵ New version available – tap to update';
    banner.setAttribute('style', 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom));z-index:2147483646;'
      + 'background:#0B2B45;color:#fff;border:0;border-radius:999px;padding:10px 18px;font:700 14px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;'
      + 'box-shadow:0 6px 18px rgba(0,0,0,.3);cursor:pointer;max-width:calc(100vw - 32px)');
    banner.onclick = () => window.location.reload();
    document.body.appendChild(banner);
  };
  const check = async () => {
    if (checking || document.visibilityState === 'hidden') return;
    checking = true;
    try {
      const response = await fetch(`${base}?update=${Date.now()}`, { cache: 'no-store' });
      if (!response.ok) return;
      const live = bundles(await response.text());
      if (!live || live === loaded) return;
      // Reload by itself only once per new build, so a cache that still
      // serves the old page can never cause a reload loop.
      let tried = false;
      try {
        tried = window.sessionStorage.getItem('grammarbay.autoUpdate') === live;
        window.sessionStorage.setItem('grammarbay.autoUpdate', live);
      } catch {
        tried = true;
      }
      if (busy() || tried) showBanner();
      else window.location.reload();
    } catch {
      // Offline: try again later.
    } finally {
      checking = false;
    }
  };
  document.addEventListener('visibilitychange', () => { void check(); });
  window.addEventListener('focus', () => { void check(); });
  window.setInterval(() => { void check(); }, 15 * 60 * 1000);
  window.setTimeout(() => { void check(); }, 5000);
}
