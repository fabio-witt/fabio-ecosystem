-- B1 units (december-2026-ds.ts).
insert into private.learn_entries (id, course_id)
values ('ilo16', 'ilo'), ('ilo17', 'ilo'), ('ilo18', 'ilo'), ('ilo19', 'ilo'), ('ilo20', 'ilo'), ('ilo-exam-B1', 'ilo'), ('hil16', 'hil'), ('hil17', 'hil'), ('hil18', 'hil'), ('hil19', 'hil'), ('hil20', 'hil'), ('hil-exam-B1', 'hil'), ('su16', 'su'), ('su17', 'su'), ('su18', 'su'), ('su19', 'su'), ('su20', 'su'), ('su-exam-B1', 'su')
on conflict (id) do nothing;
