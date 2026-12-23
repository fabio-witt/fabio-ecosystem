-- A2 units (december-2026-cl.ts).
insert into private.learn_entries (id, course_id)
values ('sco11', 'sco'), ('sco12', 'sco'), ('sco13', 'sco'), ('sco14', 'sco'), ('sco15', 'sco'), ('sco-exam-A2', 'sco'), ('scn11', 'scn'), ('scn12', 'scn'), ('scn13', 'scn'), ('scn14', 'scn'), ('scn15', 'scn'), ('scn-exam-A2', 'scn'), ('vec11', 'vec'), ('vec12', 'vec'), ('vec13', 'vec'), ('vec14', 'vec'), ('vec15', 'vec'), ('vec-exam-A2', 'vec')
on conflict (id) do nothing;
