-- B1 units (december-2026-dp.ts).
insert into private.learn_entries (id, course_id)
values ('nan16', 'nan'), ('nan17', 'nan'), ('nan18', 'nan'), ('nan19', 'nan'), ('nan20', 'nan'), ('nan-exam-B1', 'nan'), ('lad16', 'lad'), ('lad17', 'lad'), ('lad18', 'lad'), ('lad19', 'lad'), ('lad20', 'lad'), ('lad-exam-B1', 'lad'), ('rom16', 'rom'), ('rom17', 'rom'), ('rom18', 'rom'), ('rom19', 'rom'), ('rom20', 'rom'), ('rom-exam-B1', 'rom')
on conflict (id) do nothing;
