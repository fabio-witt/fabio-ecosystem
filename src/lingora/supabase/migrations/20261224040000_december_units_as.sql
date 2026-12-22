-- December 2026, round 45: A2 units for Azerbaijani, Kazakh, Uzbek (src/features/learn/content/december-2026-as.ts).
insert into private.learn_entries (id, course_id)
values ('az11', 'az'), ('az12', 'az'), ('az13', 'az'), ('az14', 'az'), ('az15', 'az'), ('az-exam-A2', 'az'), ('kk11', 'kk'), ('kk12', 'kk'), ('kk13', 'kk'), ('kk14', 'kk'), ('kk15', 'kk'), ('kk-exam-A2', 'kk'), ('uz11', 'uz'), ('uz12', 'uz'), ('uz13', 'uz'), ('uz14', 'uz'), ('uz15', 'uz'), ('uz-exam-A2', 'uz')
on conflict (id) do nothing;
