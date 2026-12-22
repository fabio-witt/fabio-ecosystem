-- December 2026, round 50: A2 units for Punjabi, Gujarati, Marathi (src/features/learn/content/december-2026-ax.ts).
insert into private.learn_entries (id, course_id)
values ('pa11', 'pa'), ('pa12', 'pa'), ('pa13', 'pa'), ('pa14', 'pa'), ('pa15', 'pa'), ('pa-exam-A2', 'pa'), ('gu11', 'gu'), ('gu12', 'gu'), ('gu13', 'gu'), ('gu14', 'gu'), ('gu15', 'gu'), ('gu-exam-A2', 'gu'), ('mr11', 'mr'), ('mr12', 'mr'), ('mr13', 'mr'), ('mr14', 'mr'), ('mr15', 'mr'), ('mr-exam-A2', 'mr')
on conflict (id) do nothing;
