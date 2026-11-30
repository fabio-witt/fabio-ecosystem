-- Second unit for the Japanese starter course: ja5 … ja12.
-- Content: src/features/learn/content/more-starters.ts
insert into private.learn_entries (id, course_id)
values ('ja5', 'ja'), ('ja6', 'ja'), ('ja7', 'ja'), ('ja8', 'ja'), ('ja9', 'ja'), ('ja10', 'ja'), ('ja11', 'ja'), ('ja12', 'ja')
on conflict (id) do nothing;
