-- Vocabulary lessons generated from the Dutch and Norwegian themes
-- (src/features/learn/content/vocabulary-lessons.ts).
insert into private.learn_entries (id, course_id)
values ('nl-wx1', 'nl'), ('nl-wx2', 'nl'), ('nl-wx3', 'nl'), ('nl-wx4', 'nl'), ('nl-wx5', 'nl'),
       ('no-wx1', 'no'), ('no-wx2', 'no'), ('no-wx3', 'no'), ('no-wx4', 'no'), ('no-wx5', 'no')
on conflict (id) do nothing;
