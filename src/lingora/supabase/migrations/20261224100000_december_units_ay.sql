-- December 2026, round 51: A2 units for Tajik, Kyrgyz, Mongolian (src/features/learn/content/december-2026-ay.ts).
insert into private.learn_entries (id, course_id)
values ('tg11', 'tg'), ('tg12', 'tg'), ('tg13', 'tg'), ('tg14', 'tg'), ('tg15', 'tg'), ('tg-exam-A2', 'tg'), ('ky11', 'ky'), ('ky12', 'ky'), ('ky13', 'ky'), ('ky14', 'ky'), ('ky15', 'ky'), ('ky-exam-A2', 'ky'), ('mn11', 'mn'), ('mn12', 'mn'), ('mn13', 'mn'), ('mn14', 'mn'), ('mn15', 'mn'), ('mn-exam-A2', 'mn')
on conflict (id) do nothing;
