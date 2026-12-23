-- B1 units (december-2026-dj.ts).
insert into private.learn_entries (id, course_id)
values ('io16', 'io'), ('io17', 'io'), ('io18', 'io'), ('io19', 'io'), ('io20', 'io'), ('io-exam-B1', 'io'), ('ia16', 'ia'), ('ia17', 'ia'), ('ia18', 'ia'), ('ia19', 'ia'), ('ia20', 'ia'), ('ia-exam-B1', 'ia'), ('isv16', 'isv'), ('isv17', 'isv'), ('isv18', 'isv'), ('isv19', 'isv'), ('isv20', 'isv'), ('isv-exam-B1', 'isv')
on conflict (id) do nothing;
