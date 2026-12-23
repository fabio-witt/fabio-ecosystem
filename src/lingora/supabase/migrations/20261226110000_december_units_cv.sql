-- A2 units (december-2026-cv.ts).
insert into private.learn_entries (id, course_id)
values ('hmn11', 'hmn'), ('hmn12', 'hmn'), ('hmn13', 'hmn'), ('hmn14', 'hmn'), ('hmn15', 'hmn'), ('hmn-exam-A2', 'hmn'), ('yue11', 'yue'), ('yue12', 'yue'), ('yue13', 'yue'), ('yue14', 'yue'), ('yue15', 'yue'), ('yue-exam-A2', 'yue'), ('nan11', 'nan'), ('nan12', 'nan'), ('nan13', 'nan'), ('nan14', 'nan'), ('nan15', 'nan'), ('nan-exam-A2', 'nan')
on conflict (id) do nothing;
