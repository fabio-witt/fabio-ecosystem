/**
 * Daily learning reminders in the web app, sent as Web Push by the server
 * (edge function send-reminders, run hourly). The browser's push subscription
 * is saved with the chosen hour, the time zone and the interface language; the
 * server skips days on which you have already learned.
 *
 * Works in Chrome, Edge, Firefox and Android, and on iPhone/iPad once
 * GrammarBay is added to the home screen (iOS 16.4+).
 */
import { getUiLanguage, t } from '@/lib/i18n';
import { isAppleMobile, isInstalled } from '@/lib/install';
import { supabase } from '@/lib/supabase';

import type { ReminderProgress } from './reminder-plan';

const supported = typeof window !== 'undefined' && typeof navigator !== 'undefined'
  && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

export const remindersAvailable = supported && (!isAppleMobile() || isInstalled());

function keyBytes(base64: string) {
  const padded = (base64 + '='.repeat((4 - (base64.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(padded);
  return Uint8Array.from(raw, (char) => char.charCodeAt(0));
}

async function publicKey() {
  const { data } = await supabase.rpc('push_public_key');
  if (data) return data as string;
  const { data: created, error } = await supabase.functions.invoke('send-reminders', { body: { init: true } });
  if (error || !created?.publicKey) throw new Error(t('Could not update the reminder.'));
  return created.publicKey as string;
}

const timeZone = () => {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch { return 'UTC'; }
};

async function save(userId: string, subscription: PushSubscription, hour: number) {
  const json = subscription.toJSON();
  const { error } = await supabase.from('push_subscriptions').upsert({
    endpoint: subscription.endpoint, user_id: userId,
    p256dh: json.keys?.p256dh ?? '', auth: json.keys?.auth ?? '',
    reminder_hour: hour, time_zone: timeZone(), language: getUiLanguage() === 'de' ? 'de' : 'en',
  });
  if (error) throw new Error(t('Could not update the reminder.'));
}

export async function scheduleLearningReminder(userId: string, hour: number, _progress?: ReminderProgress) {
  if (!remindersAvailable) throw new Error(t('Add GrammarBay to your home screen to get reminders.'));
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') throw new Error(t('Please allow notifications for GrammarBay in your browser settings.'));
  const registration = await navigator.serviceWorker.ready;
  const subscription = await registration.pushManager.getSubscription()
    ?? await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(await publicKey()) });
  await save(userId, subscription, hour);
}

export async function cancelLearningReminder(_userId: string) {
  if (!supported) return;
  const registration = await navigator.serviceWorker.getRegistration();
  const subscription = await registration?.pushManager.getSubscription();
  if (!subscription) return;
  await supabase.from('push_subscriptions').delete().eq('endpoint', subscription.endpoint);
  await subscription.unsubscribe().catch(() => {});
}

/** Keeps hour, time zone and language of this device's subscription up to date. */
export async function syncLearningReminders(userId: string | undefined, hour: number | null, _progress?: ReminderProgress) {
  if (!remindersAvailable || !userId || hour === null || Notification.permission !== 'granted') return;
  const registration = await navigator.serviceWorker.getRegistration();
  const subscription = await registration?.pushManager.getSubscription();
  if (subscription) await save(userId, subscription, hour);
}

export function watchLearningReminder(_userId: string, _onOpen: () => void) { return () => {}; }
