-- B1 units (december-2026-df.ts).
insert into private.learn_entries (id, course_id)
values ('pcm16', 'pcm'), ('pcm17', 'pcm'), ('pcm18', 'pcm'), ('pcm19', 'pcm'), ('pcm20', 'pcm'), ('pcm-exam-B1', 'pcm'), ('kri16', 'kri'), ('kri17', 'kri'), ('kri18', 'kri'), ('kri19', 'kri'), ('kri20', 'kri'), ('kri-exam-B1', 'kri'), ('jam16', 'jam'), ('jam17', 'jam'), ('jam18', 'jam'), ('jam19', 'jam'), ('jam20', 'jam'), ('jam-exam-B1', 'jam')
on conflict (id) do nothing;
