-- New courses: Javanese, Cebuano, Kinyarwanda (src/features/learn/content/december-2026-u.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Javanese', '🇮🇩', 'jv'), ('Cebuano', '🇵🇭', 'ceb'), ('Kinyarwanda', '🇷🇼', 'rw')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('jv-start0', 'jv'), ('jv1', 'jv'), ('jv2', 'jv'), ('jv3', 'jv'), ('jv4', 'jv'), ('jv5', 'jv'), ('jv6', 'jv'), ('jv7', 'jv'), ('jv8', 'jv'), ('jv9', 'jv'), ('jv10', 'jv'), ('jv-exam-A1', 'jv'), ('ceb-start0', 'ceb'), ('ceb1', 'ceb'), ('ceb2', 'ceb'), ('ceb3', 'ceb'), ('ceb4', 'ceb'), ('ceb5', 'ceb'), ('ceb6', 'ceb'), ('ceb7', 'ceb'), ('ceb8', 'ceb'), ('ceb9', 'ceb'), ('ceb10', 'ceb'), ('ceb-exam-A1', 'ceb'), ('rw-start0', 'rw'), ('rw1', 'rw'), ('rw2', 'rw'), ('rw3', 'rw'), ('rw4', 'rw'), ('rw5', 'rw'), ('rw6', 'rw'), ('rw7', 'rw'), ('rw8', 'rw'), ('rw9', 'rw'), ('rw10', 'rw'), ('rw-exam-A1', 'rw')
on conflict (id) do nothing;
