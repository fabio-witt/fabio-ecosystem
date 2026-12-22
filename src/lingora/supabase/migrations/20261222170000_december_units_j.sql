-- December 2026, round 10: A2 units for Korean, Danish, Romanian, Thai (src/features/learn/content/december-2026-j.ts).
insert into private.learn_entries (id, course_id)
values ('ko11', 'ko'), ('ko12', 'ko'), ('ko13', 'ko'), ('ko14', 'ko'), ('ko15', 'ko'), ('ko-exam-A2', 'ko'), ('da11', 'da'), ('da12', 'da'), ('da13', 'da'), ('da14', 'da'), ('da15', 'da'), ('da-exam-A2', 'da'), ('ro11', 'ro'), ('ro12', 'ro'), ('ro13', 'ro'), ('ro14', 'ro'), ('ro15', 'ro'), ('ro-exam-A2', 'ro'), ('th11', 'th'), ('th12', 'th'), ('th13', 'th'), ('th14', 'th'), ('th15', 'th'), ('th-exam-A2', 'th')
on conflict (id) do nothing;
