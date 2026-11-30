-- Listening lessons with short dialogues: <course>-l1 … l3 for de, en, es, fr, it, pt.
-- Content: src/features/learn/content/listening.ts
insert into private.learn_entries (id, course_id)
values ('de-l1', 'de'), ('de-l2', 'de'), ('de-l3', 'de'), ('en-l1', 'en'), ('en-l2', 'en'), ('en-l3', 'en'), ('es-l1', 'es'), ('es-l2', 'es'), ('es-l3', 'es'), ('fr-l1', 'fr'), ('fr-l2', 'fr'), ('fr-l3', 'fr'), ('it-l1', 'it'), ('it-l2', 'it'), ('it-l3', 'it'), ('pt-l1', 'pt'), ('pt-l2', 'pt'), ('pt-l3', 'pt')
on conflict (id) do nothing;
