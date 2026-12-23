-- A2 units (december-2026-by.ts).
insert into private.learn_entries (id, course_id)
values ('yo11', 'yo'), ('yo12', 'yo'), ('yo13', 'yo'), ('yo14', 'yo'), ('yo15', 'yo'), ('yo-exam-A2', 'yo'), ('ha11', 'ha'), ('ha12', 'ha'), ('ha13', 'ha'), ('ha14', 'ha'), ('ha15', 'ha'), ('ha-exam-A2', 'ha'), ('so11', 'so'), ('so12', 'so'), ('so13', 'so'), ('so14', 'so'), ('so15', 'so'), ('so-exam-A2', 'so')
on conflict (id) do nothing;
