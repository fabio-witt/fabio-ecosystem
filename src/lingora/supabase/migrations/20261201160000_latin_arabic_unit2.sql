-- Second units for the Latin and Arabic starter courses: la5 … la10, ar5 … ar10.
-- Content: src/features/learn/content/more-starters.ts, world-starters.ts
insert into private.learn_entries (id, course_id)
values ('la5', 'la'), ('la6', 'la'), ('la7', 'la'), ('la8', 'la'), ('la9', 'la'), ('la10', 'la'), ('ar5', 'ar'), ('ar6', 'ar'), ('ar7', 'ar'), ('ar8', 'ar'), ('ar9', 'ar'), ('ar10', 'ar')
on conflict (id) do nothing;
