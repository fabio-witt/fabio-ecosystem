-- New courses: Cantonese, Romani, Seychellois Creole (src/features/learn/content/december-2026-bh.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Cantonese', '', 'yue'), ('Romani', '', 'rom'), ('Seychellois Creole', '🇸🇨', 'crs')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('yue-start0', 'yue'), ('yue1', 'yue'), ('yue2', 'yue'), ('yue3', 'yue'), ('yue4', 'yue'), ('yue5', 'yue'), ('yue6', 'yue'), ('yue7', 'yue'), ('yue8', 'yue'), ('yue9', 'yue'), ('yue10', 'yue'), ('yue-exam-A1', 'yue'), ('rom-start0', 'rom'), ('rom1', 'rom'), ('rom2', 'rom'), ('rom3', 'rom'), ('rom4', 'rom'), ('rom5', 'rom'), ('rom6', 'rom'), ('rom7', 'rom'), ('rom8', 'rom'), ('rom9', 'rom'), ('rom10', 'rom'), ('rom-exam-A1', 'rom'), ('crs-start0', 'crs'), ('crs1', 'crs'), ('crs2', 'crs'), ('crs3', 'crs'), ('crs4', 'crs'), ('crs5', 'crs'), ('crs6', 'crs'), ('crs7', 'crs'), ('crs8', 'crs'), ('crs9', 'crs'), ('crs10', 'crs'), ('crs-exam-A1', 'crs')
on conflict (id) do nothing;
