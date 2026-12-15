import { Platform } from 'react-native';

import { supabase } from '@/lib/supabase';

/**
 * Privacy-friendly product insights: a handful of funnel events stored in our
 * own database (no third-party tracker, no cookies, no content). Only admins
 * can read them, through admin_insights().
 */
export type InsightEvent =
  | 'onboarding_started' | 'onboarding_completed' | 'guest_started' | 'account_created'
  | 'lesson_completed' | 'exam_started' | 'exam_passed' | 'daily_review_completed'
  | 'word_station_passed' | 'plus_viewed' | 'checkout_started' | 'donation_viewed'
  | 'partner_message_started' | 'feedback_sent' | 'save_progress_open' | 'save_progress_later'
  | 'onboarding_step' | 'lesson_opened' | 'lesson_started' | 'lesson_left' | 'update_reload'
  | 'path_viewed' | 'first_lesson_cta';

// Some events only count once per app session (e.g. opening the Plus page).
const oncePerSession = new Set<InsightEvent>(['plus_viewed', 'donation_viewed', 'onboarding_started', 'path_viewed']);
const sent = new Set<string>();

export function track(event: InsightEvent, props: Record<string, string | number | boolean> = {}) {
  if (oncePerSession.has(event)) {
    if (sent.has(event)) return;
    sent.add(event);
  }
  void send({ event, props });
}

// Events from before the guest session exists (e.g. the very first screen)
// wait here and go out as soon as someone is signed in, instead of being lost.
type Pending = { event: InsightEvent; props: Record<string, string | number | boolean> };
const waiting: Pending[] = [];
const MAX_WAITING = 30;
let flushing = false;

async function send(item: Pending) {
  try {
    const { data } = await supabase.auth.getSession();
    if (!data.session) {
      if (waiting.length < MAX_WAITING) waiting.push(item);
      return;
    }
    await supabase.from('app_events').insert(item);
  } catch {
    // Insights must never disturb learning.
  }
}

try {
  supabase.auth.onAuthStateChange((_event, session) => {
    if (!session || waiting.length === 0 || flushing) return;
    flushing = true;
    const batch = waiting.splice(0, waiting.length);
    void (async () => {
      try {
        await supabase.from('app_events').insert(batch);
      } catch {
        // Insights must never disturb learning.
      } finally {
        flushing = false;
      }
    })();
  });
} catch {
  // No auth listener (e.g. tests): events simply wait.
}

// ---- Error reports ------------------------------------------------------

let reported = 0;
const MAX_REPORTS_PER_SESSION = 5;

/** Sends a crash or unhandled error to the admin overview (at most 5 per session). */
export function reportError(error: unknown, path?: string) {
  if (reported >= MAX_REPORTS_PER_SESSION) return;
  const e = error instanceof Error ? error : new Error(String(error));
  const message = (e.message || 'Unknown error').slice(0, 500);
  // Network hiccups are not bugs.
  if (/network|fetch|load failed|aborted/i.test(message)) return;
  reported++;
  const currentPath = path ?? (Platform.OS === 'web' && typeof window !== 'undefined' ? window.location.pathname : undefined);
  void (async () => {
    try {
      const { data } = await supabase.auth.getSession();
      if (!data.session) return;
      await supabase.from('client_errors').insert({
        message,
        stack: e.stack?.slice(0, 4000) ?? null,
        path: currentPath?.slice(0, 200) ?? null,
        platform: `${Platform.OS}`.slice(0, 40),
      });
    } catch {
      // Never let error reporting cause another error.
    }
  })();
}

// ---- Updates on the web ---------------------------------------------------

/**
 * After an update the old app may ask for a screen file that no longer exists
 * ("Loading module … failed"). Reloading once fetches the new version.
 */
export function isUpdateError(error: unknown) {
  const e = error instanceof Error ? error : new Error(String(error ?? ''));
  return /Loading module .* failed|AsyncRequireError|ChunkLoadError|Failed to fetch dynamically imported module|Importing a module script failed/i
    .test(`${e.name} ${e.message}`);
}

/** Reloads the page once (at most every minute) when an old version asks for a removed file. */
export function reloadOnceForUpdate(error: unknown) {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || !isUpdateError(error)) return false;
  try {
    const last = Number(window.sessionStorage.getItem('grammarbay.updateReload') ?? 0);
    if (Date.now() - last < 60_000) return false;
    window.sessionStorage.setItem('grammarbay.updateReload', String(Date.now()));
  } catch { /* Private mode: still reload once. */ }
  track('update_reload');
  // Give the event a moment to leave before the page goes away.
  setTimeout(() => window.location.reload(), 150);
  return true;
}

/** Catches errors that no screen handled (web). An outdated app reloads itself instead. */
export function installGlobalErrorReporting() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return;
  window.addEventListener('error', (event) => {
    const error = event.error ?? event.message;
    if (!reloadOnceForUpdate(error)) reportError(error);
  });
  window.addEventListener('unhandledrejection', (event) => {
    if (!reloadOnceForUpdate(event.reason)) reportError(event.reason);
  });
}
