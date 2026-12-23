-- B1 units (december-2026-cw.ts).
insert into private.learn_entries (id, course_id)
values ('be16', 'be'), ('be17', 'be'), ('be18', 'be'), ('be19', 'be'), ('be20', 'be'), ('be-exam-B1', 'be'), ('yo16', 'yo'), ('yo17', 'yo'), ('yo18', 'yo'), ('yo19', 'yo'), ('yo20', 'yo'), ('yo-exam-B1', 'yo'), ('ha16', 'ha'), ('ha17', 'ha'), ('ha18', 'ha'), ('ha19', 'ha'), ('ha20', 'ha'), ('ha-exam-B1', 'ha')
on conflict (id) do nothing;
