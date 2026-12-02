// Daily learning reminders for the web app (Web Push).
//
// Called once an hour by pg_cron (job "send-learning-reminders") with the
// shared key from private.app_keys in the x-cron-key header. Sends one short
// reminder to every subscription whose chosen local hour has come and whose
// owner has not learned yet today, then marks it as sent. Subscriptions that
// the browser has given up (404/410) are removed.
//
// POST {"init": true} without a key only makes sure the VAPID key pair exists
// (created here, so the private key never leaves the server) and returns the
// public key for the app.
//
// Deploy with JWT verification OFF; the cron key is the protection.
import { createClient } from 'npm:@supabase/supabase-js@2.119.0';
import webpush from 'npm:web-push@3.6.7';

const texts = {
  en: {
    title: 'Ahoy! Time for a lesson ⛵',
    streak: (n: number) => `Keep your ${n}-day streak alive – one short lesson is enough.`,
    plain: 'Five minutes with GrammarBay keep your language afloat.',
  },
  de: {
    title: 'Ahoi! Zeit für eine Lektion ⛵',
    streak: (n: number) => `Halte deinen ${n}-Tage-Streak am Leben – eine kurze Lektion reicht.`,
    plain: 'Fünf Minuten mit GrammarBay halten deine Sprache über Wasser.',
  },
};

function equal(a: string, b: string) {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let index = 0; index < a.length; index++) difference |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return difference === 0;
}

Deno.serve(async (request) => {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const key = async (name: string) => {
    const { data, error } = await admin.rpc('app_key', { p_name: name });
    if (error) throw error;
    return (data as string | null) ?? null;
  };

  // The VAPID key pair is made once, here, and stored as one value so the two
  // halves always belong together (the first writer wins).
  let stored = await key('vapid');
  if (!stored) {
    await admin.rpc('set_app_key', { p_name: 'vapid', p_value: JSON.stringify(webpush.generateVAPIDKeys()) });
    stored = await key('vapid');
  }
  const { publicKey, privateKey } = JSON.parse(stored!) as { publicKey: string; privateKey: string };

  const body = await request.json().catch(() => ({}));
  if (body?.init) return Response.json({ publicKey });

  const cronKey = await key('cron_key');
  const given = request.headers.get('x-cron-key') ?? '';
  if (!cronKey || !equal(given, cronKey)) return new Response('Forbidden', { status: 403 });

  webpush.setVapidDetails('mailto:ahoi@grammarbay.com', publicKey, privateKey);
  const { data: due, error } = await admin.rpc('due_push_reminders');
  if (error) return Response.json({ error: error.message }, { status: 500 });

  const sent = new Map<string, string[]>();
  const gone: string[] = [];
  for (const row of (due ?? []) as { endpoint: string; p256dh: string; auth: string; language: 'en' | 'de'; streak: number; local_day: string }[]) {
    const text = texts[row.language] ?? texts.en;
    const payload = JSON.stringify({
      title: text.title,
      body: row.streak > 0 ? text.streak(row.streak) : text.plain,
      url: '/grammarfirst/lingora/learn',
      tag: 'grammarbay-daily',
    });
    try {
      await webpush.sendNotification({ endpoint: row.endpoint, keys: { p256dh: row.p256dh, auth: row.auth } }, payload, { TTL: 3 * 3600 });
      sent.set(row.local_day, [...(sent.get(row.local_day) ?? []), row.endpoint]);
    } catch (cause) {
      const status = (cause as { statusCode?: number }).statusCode;
      if (status === 404 || status === 410) gone.push(row.endpoint);
      else console.error('push failed', status);
    }
  }
  for (const [day, endpoints] of sent) await admin.rpc('mark_push_sent', { p_endpoints: endpoints, p_day: day });
  if (gone.length) await admin.rpc('drop_push_subscriptions', { p_endpoints: gone });
  return Response.json({ due: due?.length ?? 0, sent: [...sent.values()].flat().length, removed: gone.length });
});
