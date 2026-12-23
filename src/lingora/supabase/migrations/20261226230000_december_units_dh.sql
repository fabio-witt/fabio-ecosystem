-- B1 units (december-2026-dh.ts).
insert into private.learn_entries (id, course_id)
values ('mfe16', 'mfe'), ('mfe17', 'mfe'), ('mfe18', 'mfe'), ('mfe19', 'mfe'), ('mfe20', 'mfe'), ('mfe-exam-B1', 'mfe'), ('crs16', 'crs'), ('crs17', 'crs'), ('crs18', 'crs'), ('crs19', 'crs'), ('crs20', 'crs'), ('crs-exam-B1', 'crs'), ('kea16', 'kea'), ('kea17', 'kea'), ('kea18', 'kea'), ('kea19', 'kea'), ('kea20', 'kea'), ('kea-exam-B1', 'kea')
on conflict (id) do nothing;
