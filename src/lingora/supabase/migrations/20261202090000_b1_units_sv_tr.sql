-- Swedish and Turkish: B1 grammar units (sv19–sv25, tr19–tr25) and B1 exams.
insert into private.learn_entries (id, course_id) values
  ('sv19', 'sv'),
  ('sv20', 'sv'),
  ('sv21', 'sv'),
  ('sv22', 'sv'),
  ('sv23', 'sv'),
  ('sv24', 'sv'),
  ('sv25', 'sv'),
  ('tr19', 'tr'),
  ('tr20', 'tr'),
  ('tr21', 'tr'),
  ('tr22', 'tr'),
  ('tr23', 'tr'),
  ('tr24', 'tr'),
  ('tr25', 'tr'),
  ('sv-exam-B1', 'sv'), ('tr-exam-B1', 'tr'), ('sv-exam-A2', 'sv'), ('tr-exam-A2', 'tr')
on conflict (id) do nothing;
