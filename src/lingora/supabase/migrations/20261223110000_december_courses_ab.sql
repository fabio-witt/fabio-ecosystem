-- New courses: Sundanese, Kirundi, Ewe (src/features/learn/content/december-2026-ab.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Sundanese', '🇮🇩', 'su'), ('Kirundi', '🇧🇮', 'rn'), ('Ewe', '🇹🇬', 'ee')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('su-start0', 'su'), ('su1', 'su'), ('su2', 'su'), ('su3', 'su'), ('su4', 'su'), ('su5', 'su'), ('su6', 'su'), ('su7', 'su'), ('su8', 'su'), ('su9', 'su'), ('su10', 'su'), ('su-exam-A1', 'su'), ('rn-start0', 'rn'), ('rn1', 'rn'), ('rn2', 'rn'), ('rn3', 'rn'), ('rn4', 'rn'), ('rn5', 'rn'), ('rn6', 'rn'), ('rn7', 'rn'), ('rn8', 'rn'), ('rn9', 'rn'), ('rn10', 'rn'), ('rn-exam-A1', 'rn'), ('ee-start0', 'ee'), ('ee1', 'ee'), ('ee2', 'ee'), ('ee3', 'ee'), ('ee4', 'ee'), ('ee5', 'ee'), ('ee6', 'ee'), ('ee7', 'ee'), ('ee8', 'ee'), ('ee9', 'ee'), ('ee10', 'ee'), ('ee-exam-A1', 'ee')
on conflict (id) do nothing;
