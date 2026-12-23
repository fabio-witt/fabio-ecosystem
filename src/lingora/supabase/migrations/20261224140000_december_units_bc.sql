-- A2 units (december-2026-bc.ts).
insert into private.learn_entries (id, course_id)
values ('zu11', 'zu'), ('zu12', 'zu'), ('zu13', 'zu'), ('zu14', 'zu'), ('zu15', 'zu'), ('zu-exam-A2', 'zu'), ('xh11', 'xh'), ('xh12', 'xh'), ('xh13', 'xh'), ('xh14', 'xh'), ('xh15', 'xh'), ('xh-exam-A2', 'xh'), ('mg11', 'mg'), ('mg12', 'mg'), ('mg13', 'mg'), ('mg14', 'mg'), ('mg15', 'mg'), ('mg-exam-A2', 'mg')
on conflict (id) do nothing;
