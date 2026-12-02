-- The VAPID key pair is stored as one JSON value ('vapid'), so both halves always match.
create or replace function public.push_public_key()
returns text
language sql stable security definer set search_path = ''
as $$ select value::jsonb ->> 'publicKey' from private.app_keys where name = 'vapid' $$;
