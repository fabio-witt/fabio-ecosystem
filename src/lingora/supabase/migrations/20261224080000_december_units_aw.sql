-- December 2026, round 49: A2 units for Haitian Creole, West Frisian, Maltese (src/features/learn/content/december-2026-aw.ts).
insert into private.learn_entries (id, course_id)
values ('ht11', 'ht'), ('ht12', 'ht'), ('ht13', 'ht'), ('ht14', 'ht'), ('ht15', 'ht'), ('ht-exam-A2', 'ht'), ('fy11', 'fy'), ('fy12', 'fy'), ('fy13', 'fy'), ('fy14', 'fy'), ('fy15', 'fy'), ('fy-exam-A2', 'fy'), ('mt11', 'mt'), ('mt12', 'mt'), ('mt13', 'mt'), ('mt14', 'mt'), ('mt15', 'mt'), ('mt-exam-A2', 'mt')
on conflict (id) do nothing;
