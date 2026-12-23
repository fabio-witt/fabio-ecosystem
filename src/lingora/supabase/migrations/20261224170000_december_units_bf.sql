-- B1 units (december-2026-bf.ts).
insert into private.learn_entries (id, course_id)
values ('cs16', 'cs'), ('cs17', 'cs'), ('cs18', 'cs'), ('cs19', 'cs'), ('cs20', 'cs'), ('cs-exam-B1', 'cs'), ('da16', 'da'), ('da17', 'da'), ('da18', 'da'), ('da19', 'da'), ('da20', 'da'), ('da-exam-B1', 'da'), ('vi16', 'vi'), ('vi17', 'vi'), ('vi18', 'vi'), ('vi19', 'vi'), ('vi20', 'vi'), ('vi-exam-B1', 'vi')
on conflict (id) do nothing;
