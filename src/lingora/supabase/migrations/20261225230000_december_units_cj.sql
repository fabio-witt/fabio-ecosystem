-- A2 units (december-2026-cj.ts).
insert into private.learn_entries (id, course_id)
values ('pap11', 'pap'), ('pap12', 'pap'), ('pap13', 'pap'), ('pap14', 'pap'), ('pap15', 'pap'), ('pap-exam-A2', 'pap'), ('hwc11', 'hwc'), ('hwc12', 'hwc'), ('hwc13', 'hwc'), ('hwc14', 'hwc'), ('hwc15', 'hwc'), ('hwc-exam-A2', 'hwc'), ('tok11', 'tok'), ('tok12', 'tok'), ('tok13', 'tok'), ('tok14', 'tok'), ('tok15', 'tok'), ('tok-exam-A2', 'tok')
on conflict (id) do nothing;
