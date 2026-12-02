-- Occitan, Scottish Gaelic and Breton: six more language lessons each.
insert into private.learn_entries (id, course_id) values
  ('oc-g6', 'oc'),
  ('oc-g7', 'oc'),
  ('oc-g8', 'oc'),
  ('oc-g9', 'oc'),
  ('oc-g10', 'oc'),
  ('oc-g11', 'oc'),
  ('gd-g5', 'gd'),
  ('gd-g6', 'gd'),
  ('gd-g7', 'gd'),
  ('gd-g8', 'gd'),
  ('gd-g9', 'gd'),
  ('gd-g10', 'gd'),
  ('br-g5', 'br'),
  ('br-g6', 'br'),
  ('br-g7', 'br'),
  ('br-g8', 'br'),
  ('br-g9', 'br'),
  ('br-g10', 'br')
on conflict (id) do nothing;
