-- B1 units (december-2026-bo.ts).
insert into private.learn_entries (id, course_id)
values ('az16', 'az'), ('az17', 'az'), ('az18', 'az'), ('az19', 'az'), ('az20', 'az'), ('az-exam-B1', 'az'), ('kk16', 'kk'), ('kk17', 'kk'), ('kk18', 'kk'), ('kk19', 'kk'), ('kk20', 'kk'), ('kk-exam-B1', 'kk'), ('uz16', 'uz'), ('uz17', 'uz'), ('uz18', 'uz'), ('uz19', 'uz'), ('uz20', 'uz'), ('uz-exam-B1', 'uz')
on conflict (id) do nothing;
