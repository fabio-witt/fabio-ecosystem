-- Daily learning reminders for the web app (Web Push).
-- The browser's push subscription is stored per device; once an hour pg_cron
-- calls the edge function send-reminders, which sends one gentle reminder to
-- everyone whose chosen local hour has come and who has not learned yet today.
-- The VAPID keys are created by the edge function itself and live in
-- private.app_keys, which no client can read.
begin;

create extension if not exists pg_net with schema extensions;
create extension if not exists pg_cron;

create table if not exists private.app_keys (
  name text primary key,
  value text not null
);
alter table private.app_keys enable row level security;
revoke all on private.app_keys from public, anon, authenticated;

-- Shared secret so only our own cron job can trigger the sending.
insert into private.app_keys (name, value)
values ('cron_key', encode(extensions.gen_random_bytes(24), 'hex'))
on conflict (name) do nothing;

create table public.push_subscriptions (
  endpoint text primary key check (endpoint like 'https://%' and length(endpoint) <= 1000),
  user_id uuid not null references public.profiles(id) on delete cascade,
  p256dh text not null check (length(p256dh) <= 200),
  auth text not null check (length(auth) <= 100),
  reminder_hour smallint not null check (reminder_hour between 0 and 23),
  time_zone text not null default 'UTC' check (length(time_zone) <= 64),
  language text not null default 'en' check (language in ('en', 'de')),
  last_sent_day date,
  created_at timestamptz not null default now()
);
create index push_subscriptions_user on public.push_subscriptions(user_id);
alter table public.push_subscriptions enable row level security;
revoke all on public.push_subscriptions from anon;
grant select, insert, update, delete on public.push_subscriptions to authenticated;

create policy own_push_subscriptions on public.push_subscriptions for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- The public half of the VAPID key pair (null until the edge function made it).
create function public.push_public_key()
returns text
language sql stable security definer set search_path = ''
as $$ select value::jsonb ->> 'publicKey' from private.app_keys where name = 'vapid' $$;
grant execute on function public.push_public_key() to anon, authenticated;

-- Server-only helpers for the edge function (service role).
create function public.app_key(p_name text)
returns text
language sql stable security definer set search_path = ''
as $$ select value from private.app_keys where name = p_name $$;
revoke execute on function public.app_key(text) from public, anon, authenticated;
grant execute on function public.app_key(text) to service_role;

create function public.set_app_key(p_name text, p_value text)
returns void
language sql security definer set search_path = ''
as $$ insert into private.app_keys (name, value) values (p_name, p_value) on conflict (name) do nothing $$;
revoke execute on function public.set_app_key(text, text) from public, anon, authenticated;
grant execute on function public.set_app_key(text, text) to service_role;

-- Subscriptions whose local reminder hour is now, not reminded today and
-- without any learning today, with the current streak for the message.
create function public.due_push_reminders()
returns table (endpoint text, p256dh text, auth text, language text, streak integer, local_day date)
language sql stable security definer set search_path = ''
as $$
  select s.endpoint, s.p256dh, s.auth, s.language,
    coalesce(private.effective_streak(st, (now() at time zone tz.zone)::date), 0)::integer,
    (now() at time zone tz.zone)::date
  from public.push_subscriptions s
  cross join lateral (select coalesce(private.valid_time_zone(s.time_zone), 'UTC') as zone) tz
  left join public.user_statistics st on st.user_id = s.user_id
  where extract(hour from now() at time zone tz.zone) = s.reminder_hour
    and (s.last_sent_day is null or s.last_sent_day < (now() at time zone tz.zone)::date)
    and not exists (
      select 1 from public.daily_xp d
      where d.user_id = s.user_id and d.day = (now() at time zone tz.zone)::date and d.xp > 0
    );
$$;
revoke execute on function public.due_push_reminders() from public, anon, authenticated;
grant execute on function public.due_push_reminders() to service_role;

create function public.mark_push_sent(p_endpoints text[], p_day date)
returns void
language sql security definer set search_path = ''
as $$ update public.push_subscriptions set last_sent_day = p_day where endpoint = any(p_endpoints) $$;
revoke execute on function public.mark_push_sent(text[], date) from public, anon, authenticated;
grant execute on function public.mark_push_sent(text[], date) to service_role;

create function public.drop_push_subscriptions(p_endpoints text[])
returns void
language sql security definer set search_path = ''
as $$ delete from public.push_subscriptions where endpoint = any(p_endpoints) $$;
revoke execute on function public.drop_push_subscriptions(text[]) from public, anon, authenticated;
grant execute on function public.drop_push_subscriptions(text[]) to service_role;

-- Every hour, a few minutes past: send the reminders that are due.
select cron.schedule('send-learning-reminders', '3 * * * *', $cron$
  select net.http_post(
    url := 'https://lwulcoheyhqtgrsxtnpk.supabase.co/functions/v1/send-reminders',
    headers := jsonb_build_object('Content-Type', 'application/json',
      'x-cron-key', (select value from private.app_keys where name = 'cron_key')),
    body := '{}'::jsonb,
    timeout_milliseconds := 30000
  );
$cron$);

commit;
