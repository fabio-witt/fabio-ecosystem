-- "Everyday basics" (A1) for Portuguese, Croatian, Indonesian and Irish.
insert into private.learn_entries (id, course_id)
select id, split_part(id, '-', 1) from unnest(array[
  'pt-daily-1', 'pt-daily-2', 'pt-daily-3',
  'sh-daily-1', 'sh-daily-2', 'sh-daily-3',
  'id-daily-1', 'id-daily-2', 'id-daily-3',
  'ga-daily-1', 'ga-daily-2', 'ga-daily-3'
]) id
on conflict (id) do nothing;
