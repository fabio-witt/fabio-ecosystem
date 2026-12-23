-- B1 units (december-2026-dq.ts).
insert into private.learn_entries (id, course_id)
values ('sm16', 'sm'), ('sm17', 'sm'), ('sm18', 'sm'), ('sm19', 'sm'), ('sm20', 'sm'), ('sm-exam-B1', 'sm'), ('to16', 'to'), ('to17', 'to'), ('to18', 'to'), ('to19', 'to'), ('to20', 'to'), ('to-exam-B1', 'to'), ('fj16', 'fj'), ('fj17', 'fj'), ('fj18', 'fj'), ('fj19', 'fj'), ('fj20', 'fj'), ('fj-exam-B1', 'fj')
on conflict (id) do nothing;
