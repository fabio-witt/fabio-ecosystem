-- December 2026, round 47: A2 units for Lithuanian, Latvian, Belarusian (src/features/learn/content/december-2026-au.ts).
insert into private.learn_entries (id, course_id)
values ('lt11', 'lt'), ('lt12', 'lt'), ('lt13', 'lt'), ('lt14', 'lt'), ('lt15', 'lt'), ('lt-exam-A2', 'lt'), ('lv11', 'lv'), ('lv12', 'lv'), ('lv13', 'lv'), ('lv14', 'lv'), ('lv15', 'lv'), ('lv-exam-A2', 'lv'), ('be11', 'be'), ('be12', 'be'), ('be13', 'be'), ('be14', 'be'), ('be15', 'be'), ('be-exam-A2', 'be')
on conflict (id) do nothing;
