-- B1 units (december-2026-bv.ts).
insert into private.learn_entries (id, course_id)
values ('zu16', 'zu'), ('zu17', 'zu'), ('zu18', 'zu'), ('zu19', 'zu'), ('zu20', 'zu'), ('zu-exam-B1', 'zu'), ('xh16', 'xh'), ('xh17', 'xh'), ('xh18', 'xh'), ('xh19', 'xh'), ('xh20', 'xh'), ('xh-exam-B1', 'xh'), ('mg16', 'mg'), ('mg17', 'mg'), ('mg18', 'mg'), ('mg19', 'mg'), ('mg20', 'mg'), ('mg-exam-B1', 'mg')
on conflict (id) do nothing;
