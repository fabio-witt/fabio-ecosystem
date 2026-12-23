-- A2 units (december-2026-co.ts).
insert into private.learn_entries (id, course_id)
values ('sm11', 'sm'), ('sm12', 'sm'), ('sm13', 'sm'), ('sm14', 'sm'), ('sm15', 'sm'), ('sm-exam-A2', 'sm'), ('to11', 'to'), ('to12', 'to'), ('to13', 'to'), ('to14', 'to'), ('to15', 'to'), ('to-exam-A2', 'to'), ('fj11', 'fj'), ('fj12', 'fj'), ('fj13', 'fj'), ('fj14', 'fj'), ('fj15', 'fj'), ('fj-exam-A2', 'fj')
on conflict (id) do nothing;
