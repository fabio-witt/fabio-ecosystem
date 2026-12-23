-- B1 units (december-2026-bw.ts).
insert into private.learn_entries (id, course_id)
values ('tg16', 'tg'), ('tg17', 'tg'), ('tg18', 'tg'), ('tg19', 'tg'), ('tg20', 'tg'), ('tg-exam-B1', 'tg'), ('ky16', 'ky'), ('ky17', 'ky'), ('ky18', 'ky'), ('ky19', 'ky'), ('ky20', 'ky'), ('ky-exam-B1', 'ky'), ('mn16', 'mn'), ('mn17', 'mn'), ('mn18', 'mn'), ('mn19', 'mn'), ('mn20', 'mn'), ('mn-exam-B1', 'mn')
on conflict (id) do nothing;
