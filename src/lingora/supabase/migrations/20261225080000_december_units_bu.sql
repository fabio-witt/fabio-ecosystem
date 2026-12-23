-- B1 units (december-2026-bu.ts).
insert into private.learn_entries (id, course_id)
values ('pa16', 'pa'), ('pa17', 'pa'), ('pa18', 'pa'), ('pa19', 'pa'), ('pa20', 'pa'), ('pa-exam-B1', 'pa'), ('gu16', 'gu'), ('gu17', 'gu'), ('gu18', 'gu'), ('gu19', 'gu'), ('gu20', 'gu'), ('gu-exam-B1', 'gu'), ('mr16', 'mr'), ('mr17', 'mr'), ('mr18', 'mr'), ('mr19', 'mr'), ('mr20', 'mr'), ('mr-exam-B1', 'mr')
on conflict (id) do nothing;
