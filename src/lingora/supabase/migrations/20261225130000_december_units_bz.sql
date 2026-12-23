-- A2 units (december-2026-bz.ts).
insert into private.learn_entries (id, course_id)
values ('ceb11', 'ceb'), ('ceb12', 'ceb'), ('ceb13', 'ceb'), ('ceb14', 'ceb'), ('ceb15', 'ceb'), ('ceb-exam-A2', 'ceb'), ('jv11', 'jv'), ('jv12', 'jv'), ('jv13', 'jv'), ('jv14', 'jv'), ('jv15', 'jv'), ('jv-exam-A2', 'jv'), ('ig11', 'ig'), ('ig12', 'ig'), ('ig13', 'ig'), ('ig14', 'ig'), ('ig15', 'ig'), ('ig-exam-A2', 'ig')
on conflict (id) do nothing;
