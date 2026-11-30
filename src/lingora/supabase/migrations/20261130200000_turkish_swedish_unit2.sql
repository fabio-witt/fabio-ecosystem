-- Second units for the Turkish and Swedish starter courses: tr5 … tr12, sv5 … sv12.
-- Content: src/features/learn/content/more-starters.ts
insert into private.learn_entries (id, course_id)
values ('tr5', 'tr'), ('tr6', 'tr'), ('tr7', 'tr'), ('tr8', 'tr'), ('tr9', 'tr'), ('tr10', 'tr'), ('tr11', 'tr'), ('tr12', 'tr'), ('sv5', 'sv'), ('sv6', 'sv'), ('sv7', 'sv'), ('sv8', 'sv'), ('sv9', 'sv'), ('sv10', 'sv'), ('sv11', 'sv'), ('sv12', 'sv')
on conflict (id) do nothing;
