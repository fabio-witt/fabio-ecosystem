-- Listening lessons for ru, pl, sh, id, gsw: <course>-l1 … l3.
-- Content: src/features/learn/content/listening.ts
insert into private.learn_entries (id, course_id)
values ('ru-l1', 'ru'), ('ru-l2', 'ru'), ('ru-l3', 'ru'), ('pl-l1', 'pl'), ('pl-l2', 'pl'), ('pl-l3', 'pl'), ('sh-l1', 'sh'), ('sh-l2', 'sh'), ('sh-l3', 'sh'), ('id-l1', 'id'), ('id-l2', 'id'), ('id-l3', 'id'), ('gsw-l1', 'gsw'), ('gsw-l2', 'gsw'), ('gsw-l3', 'gsw')
on conflict (id) do nothing;
