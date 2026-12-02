-- Yiddish grows to 20 lessons (yi-g5 to yi-g16) with an A2 unit and an A2 exam.
insert into private.learn_entries (id, course_id) values
  ('yi-g5', 'yi'),
  ('yi-g6', 'yi'),
  ('yi-g7', 'yi'),
  ('yi-g8', 'yi'),
  ('yi-g9', 'yi'),
  ('yi-g10', 'yi'),
  ('yi-g11', 'yi'),
  ('yi-g12', 'yi'),
  ('yi-g13', 'yi'),
  ('yi-g14', 'yi'),
  ('yi-g15', 'yi'),
  ('yi-g16', 'yi'),
  ('yi-exam-A2', 'yi')
on conflict (id) do nothing;
