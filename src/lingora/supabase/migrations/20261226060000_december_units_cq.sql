-- A2 units (december-2026-cq.ts).
insert into private.learn_entries (id, course_id)
values ('ilo11', 'ilo'), ('ilo12', 'ilo'), ('ilo13', 'ilo'), ('ilo14', 'ilo'), ('ilo15', 'ilo'), ('ilo-exam-A2', 'ilo'), ('hil11', 'hil'), ('hil12', 'hil'), ('hil13', 'hil'), ('hil14', 'hil'), ('hil15', 'hil'), ('hil-exam-A2', 'hil'), ('su11', 'su'), ('su12', 'su'), ('su13', 'su'), ('su14', 'su'), ('su15', 'su'), ('su-exam-A2', 'su')
on conflict (id) do nothing;
