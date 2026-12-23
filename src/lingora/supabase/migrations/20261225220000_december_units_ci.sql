-- A2 units (december-2026-ci.ts).
insert into private.learn_entries (id, course_id)
values ('mfe11', 'mfe'), ('mfe12', 'mfe'), ('mfe13', 'mfe'), ('mfe14', 'mfe'), ('mfe15', 'mfe'), ('mfe-exam-A2', 'mfe'), ('crs11', 'crs'), ('crs12', 'crs'), ('crs13', 'crs'), ('crs14', 'crs'), ('crs15', 'crs'), ('crs-exam-A2', 'crs'), ('kea11', 'kea'), ('kea12', 'kea'), ('kea13', 'kea'), ('kea14', 'kea'), ('kea15', 'kea'), ('kea-exam-A2', 'kea')
on conflict (id) do nothing;
