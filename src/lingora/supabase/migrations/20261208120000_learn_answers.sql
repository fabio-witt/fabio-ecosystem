-- Item-level answer log: one row per answered exercise (right or wrong, how
-- long it took, lesson or review). No answer text, no device data.
-- Basis for Grammar DNA v2 (error patterns per rule) and for measuring how
-- well GrammarBay teaches. People write and read only their own rows.
create table if not exists public.learn_answers (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade default auth.uid(),
  entry_id text not null check (char_length(entry_id) <= 80),
  exercise_index smallint not null check (exercise_index between 0 and 500),
  exercise_type text not null check (char_length(exercise_type) <= 32),
  correct boolean not null,
  ms integer check (ms between 0 and 3600000),
  source text not null default 'lesson' check (source in ('lesson', 'review', 'retry')),
  created_at timestamptz not null default now()
);
create index if not exists learn_answers_user_time_idx on public.learn_answers (user_id, created_at desc);
create index if not exists learn_answers_entry_idx on public.learn_answers (entry_id, exercise_index);
alter table public.learn_answers enable row level security;
revoke all on public.learn_answers from anon;
grant select, insert on public.learn_answers to authenticated;
drop policy if exists learn_answers_insert_own on public.learn_answers;
create policy learn_answers_insert_own on public.learn_answers for insert to authenticated
  with check (user_id = (select auth.uid()));
drop policy if exists learn_answers_select_own on public.learn_answers;
create policy learn_answers_select_own on public.learn_answers for select to authenticated
  using (user_id = (select auth.uid()));
