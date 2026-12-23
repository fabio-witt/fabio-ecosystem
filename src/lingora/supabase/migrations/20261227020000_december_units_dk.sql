-- B1 units (december-2026-dk.ts).
insert into private.learn_entries (id, course_id)
values ('sco16', 'sco'), ('sco17', 'sco'), ('sco18', 'sco'), ('sco19', 'sco'), ('sco20', 'sco'), ('sco-exam-B1', 'sco'), ('scn16', 'scn'), ('scn17', 'scn'), ('scn18', 'scn'), ('scn19', 'scn'), ('scn20', 'scn'), ('scn-exam-B1', 'scn'), ('vec16', 'vec'), ('vec17', 'vec'), ('vec18', 'vec'), ('vec19', 'vec'), ('vec20', 'vec'), ('vec-exam-B1', 'vec')
on conflict (id) do nothing;
