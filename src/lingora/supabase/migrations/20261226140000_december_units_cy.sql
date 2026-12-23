-- B1 units (december-2026-cy.ts).
insert into private.learn_entries (id, course_id)
values ('ig16', 'ig'), ('ig17', 'ig'), ('ig18', 'ig'), ('ig19', 'ig'), ('ig20', 'ig'), ('ig-exam-B1', 'ig'), ('rw16', 'rw'), ('rw17', 'rw'), ('rw18', 'rw'), ('rw19', 'rw'), ('rw20', 'rw'), ('rw-exam-B1', 'rw'), ('ln16', 'ln'), ('ln17', 'ln'), ('ln18', 'ln'), ('ln19', 'ln'), ('ln20', 'ln'), ('ln-exam-B1', 'ln')
on conflict (id) do nothing;
