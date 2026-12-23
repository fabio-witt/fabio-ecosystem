-- B1 units (december-2026-bq.ts).
insert into private.learn_entries (id, course_id)
values ('ur16', 'ur'), ('ur17', 'ur'), ('ur18', 'ur'), ('ur19', 'ur'), ('ur20', 'ur'), ('ur-exam-B1', 'ur'), ('bn16', 'bn'), ('bn17', 'bn'), ('bn18', 'bn'), ('bn19', 'bn'), ('bn20', 'bn'), ('bn-exam-B1', 'bn'), ('ne16', 'ne'), ('ne17', 'ne'), ('ne18', 'ne'), ('ne19', 'ne'), ('ne20', 'ne'), ('ne-exam-B1', 'ne')
on conflict (id) do nothing;
