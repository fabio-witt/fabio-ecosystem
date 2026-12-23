-- B1 units (december-2026-cx.ts).
insert into private.learn_entries (id, course_id)
values ('so16', 'so'), ('so17', 'so'), ('so18', 'so'), ('so19', 'so'), ('so20', 'so'), ('so-exam-B1', 'so'), ('jv16', 'jv'), ('jv17', 'jv'), ('jv18', 'jv'), ('jv19', 'jv'), ('jv20', 'jv'), ('jv-exam-B1', 'jv'), ('ceb16', 'ceb'), ('ceb17', 'ceb'), ('ceb18', 'ceb'), ('ceb19', 'ceb'), ('ceb20', 'ceb'), ('ceb-exam-B1', 'ceb')
on conflict (id) do nothing;
