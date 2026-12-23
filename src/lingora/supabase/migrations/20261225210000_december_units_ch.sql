-- A2 units (december-2026-ch.ts).
insert into private.learn_entries (id, course_id)
values ('tpi11', 'tpi'), ('tpi12', 'tpi'), ('tpi13', 'tpi'), ('tpi14', 'tpi'), ('tpi15', 'tpi'), ('tpi-exam-A2', 'tpi'), ('bi11', 'bi'), ('bi12', 'bi'), ('bi13', 'bi'), ('bi14', 'bi'), ('bi15', 'bi'), ('bi-exam-A2', 'bi'), ('srn11', 'srn'), ('srn12', 'srn'), ('srn13', 'srn'), ('srn14', 'srn'), ('srn15', 'srn'), ('srn-exam-A2', 'srn')
on conflict (id) do nothing;
