-- Stories with Captain Fabio: <course>-s1 … s3 for de, en, es, fr, it, pt.
-- Content: src/features/learn/content/stories.ts
insert into private.learn_entries (id, course_id)
values ('de-s1', 'de'), ('de-s2', 'de'), ('de-s3', 'de'), ('en-s1', 'en'), ('en-s2', 'en'), ('en-s3', 'en'), ('es-s1', 'es'), ('es-s2', 'es'), ('es-s3', 'es'), ('fr-s1', 'fr'), ('fr-s2', 'fr'), ('fr-s3', 'fr'), ('it-s1', 'it'), ('it-s2', 'it'), ('it-s3', 'it'), ('pt-s1', 'pt'), ('pt-s2', 'pt'), ('pt-s3', 'pt')
on conflict (id) do nothing;
