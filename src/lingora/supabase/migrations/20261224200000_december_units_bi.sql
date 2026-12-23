-- B1 units (december-2026-bi.ts).
insert into private.learn_entries (id, course_id)
values ('he16', 'he'), ('he17', 'he'), ('he18', 'he'), ('he19', 'he'), ('he20', 'he'), ('he-exam-B1', 'he'), ('fi16', 'fi'), ('fi17', 'fi'), ('fi18', 'fi'), ('fi19', 'fi'), ('fi20', 'fi'), ('fi-exam-B1', 'fi'), ('hu16', 'hu'), ('hu17', 'hu'), ('hu18', 'hu'), ('hu19', 'hu'), ('hu20', 'hu'), ('hu-exam-B1', 'hu')
on conflict (id) do nothing;
