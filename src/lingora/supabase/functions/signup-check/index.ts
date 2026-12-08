// Sign up now, confirm later. New accounts can learn right away; this
// function sends the welcome email with two links: confirm the address, or
// "that wasn't me" to delete an account someone created with your address.
//   { action: 'send' }                       – signed in, once per account
//   { action: 'status' | 'confirm' | 'delete', token } – from the email links
// Needs the secret RESEND_API_KEY. Deployed with verify_jwt off: the email
// links carry their own secret token.
import { createClient } from 'npm:@supabase/supabase-js@2.119.0';

import { welcomeHtml, welcomeSubject } from './welcome.ts';

const APP = 'https://grammarbay.com/grammarfirst/lingora';
const FROM = 'GrammarBay <no-reply@grammarbay.com>';

const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, apikey, x-client-info, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store',
};
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers });
const isUuid = (value: unknown): value is string =>
  typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);

/** a***@gmail.com – enough to recognise your own address, not more. */
function mask(email: string) {
  const [name, domain] = email.split('@');
  return `${name.slice(0, 1)}***@${domain ?? ''}`;
}

const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response(null, { headers });
  if (request.method !== 'POST') return reply({ error: 'method_not_allowed' }, 405);

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const body = await request.json().catch(() => null) as { action?: string; token?: string } | null;

  try {
    if (body?.action === 'send') {
      const jwt = request.headers.get('Authorization')?.match(/^Bearer (\S+)$/i)?.[1];
      const { data: { user } } = jwt ? await admin.auth.getUser(jwt) : { data: { user: null } };
      if (!user || user.is_anonymous || !user.email) return reply({ error: 'sign_in' }, 401);

      // Once per account: a second call (reload, retry) sends nothing.
      const { data: row, error: insertError } = await admin.from('signup_checks')
        .insert({ user_id: user.id, email: user.email }).select('token').maybeSingle();
      if (insertError?.code === '23505') return reply({ sent: false, already: true });
      if (insertError || !row) throw insertError ?? new Error('no row');

      const link = (action: string) => `${APP}/account-check?token=${row.token}&action=${action}`;
      const html = welcomeHtml
        .split('{{ .ConfirmURL }}').join(link('confirm'))
        .split('{{ .DeleteURL }}').join(link('delete'))
        .split('{{ .Email }}').join(escapeHtml(user.email));
      const sent = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${Deno.env.get('RESEND_API_KEY')}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: FROM, to: [user.email], subject: welcomeSubject, html }),
      });
      if (!sent.ok) {
        // Let a later call try again.
        await admin.from('signup_checks').delete().eq('user_id', user.id);
        console.error('Welcome email failed', sent.status, await sent.text());
        return reply({ error: 'email_failed' }, 502);
      }
      return reply({ sent: true });
    }

    if (!isUuid(body?.token)) return reply({ error: 'invalid_link' }, 400);
    const { data: check } = await admin.from('signup_checks')
      .select('user_id, email, confirmed_at').eq('token', body!.token).maybeSingle();
    if (!check) return reply({ error: 'invalid_link' }, 404);

    if (body!.action === 'status') return reply({ email: mask(check.email), confirmed: !!check.confirmed_at });

    if (body!.action === 'confirm') {
      if (!check.confirmed_at) {
        const { error } = await admin.from('signup_checks').update({ confirmed_at: new Date().toISOString() }).eq('token', body!.token);
        if (error) throw error;
      }
      return reply({ confirmed: true, email: mask(check.email) });
    }

    if (body!.action === 'delete') {
      // A confirmed address was claimed by its owner: the link no longer deletes.
      if (check.confirmed_at) return reply({ error: 'already_confirmed' }, 409);
      const args = { p_user_id: check.user_id };
      for (let page = 0; page < 10; page++) {
        const { data, error } = await admin.rpc('account_deletion_objects', args);
        if (error) throw error;
        if (!data.length) {
          const deletion = await admin.rpc('erase_lingora_account', args);
          if (deletion.error) throw deletion.error;
          return reply({ deleted: true });
        }
        const byBucket = new Map<string, string[]>();
        for (const { bucket_id, name } of data as { bucket_id: string; name: string }[]) {
          byBucket.set(bucket_id, [...(byBucket.get(bucket_id) ?? []), name]);
        }
        for (const [bucket, paths] of byBucket) {
          const { error: removalError } = await admin.storage.from(bucket).remove(paths);
          if (removalError) throw removalError;
        }
      }
      return reply({ error: 'retry' }, 503);
    }

    return reply({ error: 'bad_request' }, 400);
  } catch (error) {
    console.error('signup-check failed', error);
    return reply({ error: 'server' }, 500);
  }
});
