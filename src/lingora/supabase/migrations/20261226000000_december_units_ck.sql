-- A2 units (december-2026-ck.ts).
insert into private.learn_entries (id, course_id)
values ('io11', 'io'), ('io12', 'io'), ('io13', 'io'), ('io14', 'io'), ('io15', 'io'), ('io-exam-A2', 'io'), ('ia11', 'ia'), ('ia12', 'ia'), ('ia13', 'ia'), ('ia14', 'ia'), ('ia15', 'ia'), ('ia-exam-A2', 'ia'), ('isv11', 'isv'), ('isv12', 'isv'), ('isv13', 'isv'), ('isv14', 'isv'), ('isv15', 'isv'), ('isv-exam-A2', 'isv')
on conflict (id) do nothing;
