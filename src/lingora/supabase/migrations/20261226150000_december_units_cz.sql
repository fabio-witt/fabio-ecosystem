-- B1 units (december-2026-cz.ts).
insert into private.learn_entries (id, course_id)
values ('ml16', 'ml'), ('ml17', 'ml'), ('ml18', 'ml'), ('ml19', 'ml'), ('ml20', 'ml'), ('ml-exam-B1', 'ml'), ('km16', 'km'), ('km17', 'km'), ('km18', 'km'), ('km19', 'km'), ('km20', 'km'), ('km-exam-B1', 'km'), ('my16', 'my'), ('my17', 'my'), ('my18', 'my'), ('my19', 'my'), ('my20', 'my'), ('my-exam-B1', 'my')
on conflict (id) do nothing;
