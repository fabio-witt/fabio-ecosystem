-- Second unit for the Chinese starter course: zh5 … zh12.
-- Content: src/features/learn/content/world-starters.ts
insert into private.learn_entries (id, course_id)
values ('zh5', 'zh'), ('zh6', 'zh'), ('zh7', 'zh'), ('zh8', 'zh'), ('zh9', 'zh'), ('zh10', 'zh'), ('zh11', 'zh'), ('zh12', 'zh')
on conflict (id) do nothing;
