-- One more B2 unit (four lessons each) for German, English, Spanish, French and Italian
-- (src/features/learn/content/b2-main.ts).
insert into private.learn_entries (id, course_id)
values ('de-b2-indem-sodass', 'de'), ('de-b2-state-passive', 'de'), ('de-b2-brauchen-zu', 'de'), ('de-b2-perception', 'de'), ('en-b2-object-infinitive', 'en'), ('en-b2-unless', 'en'), ('en-b2-future-in-past', 'en'), ('en-b2-preposition-relatives', 'en'), ('es-b2-change-verbs', 'es'), ('es-b2-cuyo', 'es'), ('es-b2-como-si', 'es'), ('es-b2-es-importante-que', 'es'), ('fr-b2-infinitif-passe', 'fr'), ('fr-b2-cause', 'fr'), ('fr-b2-ne-que', 'fr'), ('fr-b2-pronominal-past', 'fr'), ('it-b2-pronominal-verbs', 'it'), ('it-b2-infinito-passato', 'it'), ('it-b2-participle-agreement', 'it'), ('it-b2-verb-prepositions', 'it')
on conflict (id) do nothing;
