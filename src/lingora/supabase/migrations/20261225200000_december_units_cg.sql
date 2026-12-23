-- A2 units (december-2026-cg.ts).
insert into private.learn_entries (id, course_id)
values ('pcm11', 'pcm'), ('pcm12', 'pcm'), ('pcm13', 'pcm'), ('pcm14', 'pcm'), ('pcm15', 'pcm'), ('pcm-exam-A2', 'pcm'), ('kri11', 'kri'), ('kri12', 'kri'), ('kri13', 'kri'), ('kri14', 'kri'), ('kri15', 'kri'), ('kri-exam-A2', 'kri'), ('jam11', 'jam'), ('jam12', 'jam'), ('jam13', 'jam'), ('jam14', 'jam'), ('jam15', 'jam'), ('jam-exam-A2', 'jam')
on conflict (id) do nothing;
