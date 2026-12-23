-- B1 units (december-2026-dg.ts).
insert into private.learn_entries (id, course_id)
values ('tpi16', 'tpi'), ('tpi17', 'tpi'), ('tpi18', 'tpi'), ('tpi19', 'tpi'), ('tpi20', 'tpi'), ('tpi-exam-B1', 'tpi'), ('bi16', 'bi'), ('bi17', 'bi'), ('bi18', 'bi'), ('bi19', 'bi'), ('bi20', 'bi'), ('bi-exam-B1', 'bi'), ('srn16', 'srn'), ('srn17', 'srn'), ('srn18', 'srn'), ('srn19', 'srn'), ('srn20', 'srn'), ('srn-exam-B1', 'srn')
on conflict (id) do nothing;
