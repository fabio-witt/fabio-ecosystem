-- Second units for the Greek and Catalan starter courses: el5 … el12, ca5 … ca12.
-- Content: src/features/learn/content/more-starters.ts, romance-regional.ts
insert into private.learn_entries (id, course_id)
values ('el5', 'el'), ('el6', 'el'), ('el7', 'el'), ('el8', 'el'), ('el9', 'el'), ('el10', 'el'), ('el11', 'el'), ('el12', 'el'), ('ca5', 'ca'), ('ca6', 'ca'), ('ca7', 'ca'), ('ca8', 'ca'), ('ca9', 'ca'), ('ca10', 'ca'), ('ca11', 'ca'), ('ca12', 'ca')
on conflict (id) do nothing;
