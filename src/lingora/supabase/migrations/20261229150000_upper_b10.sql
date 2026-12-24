-- B2, C1 and C2 units (upper-sh.ts, upper-id.ts).
insert into private.learn_entries (id, course_id)
values ('sh-c1-1', 'sh'), ('sh-c1-2', 'sh'), ('sh-c1-3', 'sh'), ('sh-c1-4', 'sh'), ('sh-c1-5', 'sh'), ('sh-c2-1', 'sh'), ('sh-c2-2', 'sh'), ('sh-c2-3', 'sh'), ('sh-c2-4', 'sh'), ('sh-c2-5', 'sh'), ('id-c1-1', 'id'), ('id-c1-2', 'id'), ('id-c1-3', 'id'), ('id-c1-4', 'id'), ('id-c1-5', 'id'), ('id-c2-1', 'id'), ('id-c2-2', 'id'), ('id-c2-3', 'id'), ('id-c2-4', 'id'), ('id-c2-5', 'id'), ('id-exam-C1', 'id'), ('id-exam-C2', 'id'), ('sh-exam-C1', 'sh'), ('sh-exam-C2', 'sh')
on conflict (id) do nothing;
