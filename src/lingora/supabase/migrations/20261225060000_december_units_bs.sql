-- B1 units (december-2026-bs.ts).
insert into private.learn_entries (id, course_id)
values ('ka16', 'ka'), ('ka17', 'ka'), ('ka18', 'ka'), ('ka19', 'ka'), ('ka20', 'ka'), ('ka-exam-B1', 'ka'), ('hy16', 'hy'), ('hy17', 'hy'), ('hy18', 'hy'), ('hy19', 'hy'), ('hy20', 'hy'), ('hy-exam-B1', 'hy'), ('am16', 'am'), ('am17', 'am'), ('am18', 'am'), ('am19', 'am'), ('am20', 'am'), ('am-exam-B1', 'am')
on conflict (id) do nothing;
