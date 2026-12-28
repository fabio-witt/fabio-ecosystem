-- Mistakes in lessons reported by learners: which exercise, what is wrong, how it should be.
create table if not exists public.lesson_reports (
  id bigint generated always as identity primary key,
  user_id uuid references public.profiles(id) on delete cascade default auth.uid(),
  course_id text not null check (char_length(course_id) between 1 and 20),
  entry_id text not null check (char_length(entry_id) between 1 and 60),
  kind text not null check (kind in ('answer', 'sentence', 'translation', 'explanation', 'other')),
  prompt text check (char_length(prompt) <= 500),
  expected text check (char_length(expected) <= 500),
  given text check (char_length(given) <= 500),
  suggestion text check (char_length(suggestion) <= 1000),
  native_speaker boolean not null default false,
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);
create index if not exists lesson_reports_open_idx on public.lesson_reports (created_at desc) where resolved_at is null;
create index if not exists lesson_reports_user_idx on public.lesson_reports (user_id, created_at);
alter table public.lesson_reports enable row level security;
revoke all on public.lesson_reports from anon, authenticated;
grant insert (user_id, course_id, entry_id, kind, prompt, expected, given, suggestion, native_speaker)
  on public.lesson_reports to authenticated;
drop policy if exists lesson_reports_insert_own on public.lesson_reports;
create policy lesson_reports_insert_own on public.lesson_reports for insert to authenticated
  with check (user_id = (select auth.uid()));
drop trigger if exists lesson_reports_limit on public.lesson_reports;
create trigger lesson_reports_limit before insert on public.lesson_reports
  for each row execute function private.limit_rows_per_hour('30');

-- Open reports for admins; the same exercise is shown once with the number of reports.
create or replace function public.admin_lesson_reports()
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
begin
  if not private.is_admin() then raise exception 'Only admins can see lesson reports.'; end if;
  return (select coalesce(jsonb_agg(g order by g.natives desc, g.count desc, g.last_at desc), '[]') from (
    select course_id, entry_id, coalesce(prompt, '') as prompt, max(expected) as expected,
      count(*) as count, count(*) filter (where native_speaker) as natives, max(created_at) as last_at,
      array_agg(distinct kind) as kinds,
      (array_agg(distinct given) filter (where given <> ''))[1:5] as given,
      (array_agg(distinct suggestion) filter (where suggestion <> ''))[1:5] as suggestions
    from public.lesson_reports where resolved_at is null
    group by course_id, entry_id, coalesce(prompt, '')
    order by max(created_at) desc limit 100) g);
end;
$$;
revoke all on function public.admin_lesson_reports() from public, anon;
grant execute on function public.admin_lesson_reports() to authenticated;

create or replace function public.admin_resolve_lesson_report(p_entry text, p_prompt text)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if not private.is_admin() then raise exception 'Only admins can resolve lesson reports.'; end if;
  update public.lesson_reports set resolved_at = now()
    where entry_id = p_entry and coalesce(prompt, '') = p_prompt and resolved_at is null;
end;
$$;
revoke all on function public.admin_resolve_lesson_report(text, text) from public, anon;
grant execute on function public.admin_resolve_lesson_report(text, text) to authenticated;
