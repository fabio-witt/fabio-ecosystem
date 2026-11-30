-- Language for work in French, Spanish and Italian: <course>-b1 … b3.
-- Content: src/features/learn/content/business.ts
insert into private.learn_entries (id, course_id)
values ('fr-b1', 'fr'), ('fr-b2', 'fr'), ('fr-b3', 'fr'), ('es-b1', 'es'), ('es-b2', 'es'), ('es-b3', 'es'), ('it-b1', 'it'), ('it-b2', 'it'), ('it-b3', 'it')
on conflict (id) do nothing;
