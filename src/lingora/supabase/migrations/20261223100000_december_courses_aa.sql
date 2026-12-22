-- New courses: Chichewa, Luganda, Tetum (src/features/learn/content/december-2026-aa.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Chichewa', '🇲🇼', 'ny'), ('Luganda', '🇺🇬', 'lg'), ('Tetum', '🇹🇱', 'tet')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('ny-start0', 'ny'), ('ny1', 'ny'), ('ny2', 'ny'), ('ny3', 'ny'), ('ny4', 'ny'), ('ny5', 'ny'), ('ny6', 'ny'), ('ny7', 'ny'), ('ny8', 'ny'), ('ny9', 'ny'), ('ny10', 'ny'), ('ny-exam-A1', 'ny'), ('lg-start0', 'lg'), ('lg1', 'lg'), ('lg2', 'lg'), ('lg3', 'lg'), ('lg4', 'lg'), ('lg5', 'lg'), ('lg6', 'lg'), ('lg7', 'lg'), ('lg8', 'lg'), ('lg9', 'lg'), ('lg10', 'lg'), ('lg-exam-A1', 'lg'), ('tet-start0', 'tet'), ('tet1', 'tet'), ('tet2', 'tet'), ('tet3', 'tet'), ('tet4', 'tet'), ('tet5', 'tet'), ('tet6', 'tet'), ('tet7', 'tet'), ('tet8', 'tet'), ('tet9', 'tet'), ('tet10', 'tet'), ('tet-exam-A1', 'tet')
on conflict (id) do nothing;
