-- B1 units (december-2026-be.ts).
insert into private.learn_entries (id, course_id)
values ('ko16', 'ko'), ('ko17', 'ko'), ('ko18', 'ko'), ('ko19', 'ko'), ('ko20', 'ko'), ('ko-exam-B1', 'ko'), ('uk16', 'uk'), ('uk17', 'uk'), ('uk18', 'uk'), ('uk19', 'uk'), ('uk20', 'uk'), ('uk-exam-B1', 'uk'), ('ro16', 'ro'), ('ro17', 'ro'), ('ro18', 'ro'), ('ro19', 'ro'), ('ro20', 'ro'), ('ro-exam-B1', 'ro')
on conflict (id) do nothing;
