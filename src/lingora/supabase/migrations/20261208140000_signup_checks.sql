-- Sign-up without waiting for the email: accounts are usable right away
-- (Supabase "confirm email" is off), and a welcome email lets the owner of
-- the address confirm it later or delete an account they did not create.
-- Only the signup-check edge function (service role) reads or writes this.
create table if not exists public.signup_checks (
  user_id uuid primary key references auth.users (id) on delete cascade,
  token uuid not null unique default gen_random_uuid(),
  email text not null,
  sent_at timestamptz not null default now(),
  confirmed_at timestamptz
);

alter table public.signup_checks enable row level security;
-- No policies: clients cannot see or change tokens.
revoke all on public.signup_checks from anon, authenticated;
