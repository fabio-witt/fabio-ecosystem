-- December 2026, round 3: Korean, Finnish and Hungarian from A1
-- (src/features/learn/content/december-2026-c.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Finnish', '🇫🇮', 'fi'), ('Hungarian', '🇭🇺', 'hu')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('ko-start0', 'ko'), ('ko1', 'ko'), ('ko2', 'ko'), ('ko3', 'ko'), ('ko4', 'ko'), ('ko5', 'ko'), ('ko6', 'ko'), ('ko7', 'ko'), ('ko8', 'ko'), ('ko9', 'ko'), ('ko10', 'ko'), ('ko-exam-A1', 'ko'), ('fi-start0', 'fi'), ('fi1', 'fi'), ('fi2', 'fi'), ('fi3', 'fi'), ('fi4', 'fi'), ('fi5', 'fi'), ('fi6', 'fi'), ('fi7', 'fi'), ('fi8', 'fi'), ('fi9', 'fi'), ('fi10', 'fi'), ('fi-exam-A1', 'fi'), ('hu-start0', 'hu'), ('hu1', 'hu'), ('hu2', 'hu'), ('hu3', 'hu'), ('hu4', 'hu'), ('hu5', 'hu'), ('hu6', 'hu'), ('hu7', 'hu'), ('hu8', 'hu'), ('hu9', 'hu'), ('hu10', 'hu'), ('hu-exam-A1', 'hu')
on conflict (id) do nothing;
