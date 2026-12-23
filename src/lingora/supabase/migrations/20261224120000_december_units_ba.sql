-- A2 units (december-2026-ba.ts).
insert into private.learn_entries (id, course_id)
values ('ka11', 'ka'), ('ka12', 'ka'), ('ka13', 'ka'), ('ka14', 'ka'), ('ka15', 'ka'), ('ka-exam-A2', 'ka'), ('hy11', 'hy'), ('hy12', 'hy'), ('hy13', 'hy'), ('hy14', 'hy'), ('hy15', 'hy'), ('hy-exam-A2', 'hy'), ('am11', 'am'), ('am12', 'am'), ('am13', 'am'), ('am14', 'am'), ('am15', 'am'), ('am-exam-A2', 'am')
on conflict (id) do nothing;
