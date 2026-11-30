-- Language for work: en-b1 … en-b6, de-b1 … de-b6 (emails, meetings, calls, presentations, small talk, negotiating).
-- Content: src/features/learn/content/business.ts
insert into private.learn_entries (id, course_id)
values ('en-b1', 'en'), ('en-b2', 'en'), ('en-b3', 'en'), ('en-b4', 'en'), ('en-b5', 'en'), ('en-b6', 'en'), ('de-b1', 'de'), ('de-b2', 'de'), ('de-b3', 'de'), ('de-b4', 'de'), ('de-b5', 'de'), ('de-b6', 'de')
on conflict (id) do nothing;
