-- B1 units (december-2026-bt.ts).
insert into private.learn_entries (id, course_id)
values ('ht16', 'ht'), ('ht17', 'ht'), ('ht18', 'ht'), ('ht19', 'ht'), ('ht20', 'ht'), ('ht-exam-B1', 'ht'), ('fy16', 'fy'), ('fy17', 'fy'), ('fy18', 'fy'), ('fy19', 'fy'), ('fy20', 'fy'), ('fy-exam-B1', 'fy'), ('mt16', 'mt'), ('mt17', 'mt'), ('mt18', 'mt'), ('mt19', 'mt'), ('mt20', 'mt'), ('mt-exam-B1', 'mt')
on conflict (id) do nothing;
