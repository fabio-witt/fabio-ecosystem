-- B1 units (december-2026-bn.ts).
insert into private.learn_entries (id, course_id)
values ('mk16', 'mk'), ('mk17', 'mk'), ('mk18', 'mk'), ('mk19', 'mk'), ('mk20', 'mk'), ('mk-exam-B1', 'mk'), ('lt16', 'lt'), ('lt17', 'lt'), ('lt18', 'lt'), ('lt19', 'lt'), ('lt20', 'lt'), ('lt-exam-B1', 'lt'), ('lv16', 'lv'), ('lv17', 'lv'), ('lv18', 'lv'), ('lv19', 'lv'), ('lv20', 'lv'), ('lv-exam-B1', 'lv')
on conflict (id) do nothing;
