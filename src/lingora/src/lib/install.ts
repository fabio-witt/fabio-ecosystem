/**
 * “Add to Home Screen” for the web app. Chrome, Edge and Android fire
 * `beforeinstallprompt`, which we keep so a button can open the real install
 * dialog later. iPhone and iPad Safari have no such event: there we can only
 * explain the two taps (Share → Add to Home Screen).
 */
type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> };

let deferred: InstallEvent | null = null;
const listeners = new Set<() => void>();

export function watchInstallPrompt() {
  if (typeof window === 'undefined') return;
  // Caught by the inline script in index.html before this bundle loaded.
  const early = (window as Window & { __gbInstall?: InstallEvent }).__gbInstall;
  if (early) deferred = early;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferred = event as InstallEvent;
    listeners.forEach((listener) => listener());
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    listeners.forEach((listener) => listener());
  });
}

export function onInstallChange(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

/** Already running as an installed app (home screen, standalone window). */
export function isInstalled() {
  if (typeof window === 'undefined') return true;
  const standalone = (navigator as Navigator & { standalone?: boolean }).standalone === true;
  return standalone || !!window.matchMedia?.('(display-mode: standalone)').matches;
}

/** iPhone or iPad (also iPadOS, which reports itself as a Mac with touch). */
export function isAppleMobile() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && (navigator.maxTouchPoints ?? 0) > 1);
}

export function canPromptInstall() {
  return !!deferred;
}

export async function promptInstall() {
  if (!deferred) return false;
  const event = deferred;
  deferred = null;
  await event.prompt();
  const choice = await event.userChoice;
  listeners.forEach((listener) => listener());
  return choice.outcome === 'accepted';
}
