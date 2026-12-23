-- B1 units (december-2026-di.ts).
insert into private.learn_entries (id, course_id)
values ('pap16', 'pap'), ('pap17', 'pap'), ('pap18', 'pap'), ('pap19', 'pap'), ('pap20', 'pap'), ('pap-exam-B1', 'pap'), ('hwc16', 'hwc'), ('hwc17', 'hwc'), ('hwc18', 'hwc'), ('hwc19', 'hwc'), ('hwc20', 'hwc'), ('hwc-exam-B1', 'hwc'), ('tok16', 'tok'), ('tok17', 'tok'), ('tok18', 'tok'), ('tok19', 'tok'), ('tok20', 'tok'), ('tok-exam-B1', 'tok')
on conflict (id) do nothing;
