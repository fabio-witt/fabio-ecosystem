-- New courses: Jamaican Patois, Hawaiian Pidgin, Taiwanese Hokkien (src/features/learn/content/december-2026-bl.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Jamaican Patois', '🇯🇲', 'jam'), ('Hawaiian Pidgin', '', 'hwc'), ('Taiwanese Hokkien', '', 'nan')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('jam-start0', 'jam'), ('jam1', 'jam'), ('jam2', 'jam'), ('jam3', 'jam'), ('jam4', 'jam'), ('jam5', 'jam'), ('jam6', 'jam'), ('jam7', 'jam'), ('jam8', 'jam'), ('jam9', 'jam'), ('jam10', 'jam'), ('jam-exam-A1', 'jam'), ('hwc-start0', 'hwc'), ('hwc1', 'hwc'), ('hwc2', 'hwc'), ('hwc3', 'hwc'), ('hwc4', 'hwc'), ('hwc5', 'hwc'), ('hwc6', 'hwc'), ('hwc7', 'hwc'), ('hwc8', 'hwc'), ('hwc9', 'hwc'), ('hwc10', 'hwc'), ('hwc-exam-A1', 'hwc'), ('nan-start0', 'nan'), ('nan1', 'nan'), ('nan2', 'nan'), ('nan3', 'nan'), ('nan4', 'nan'), ('nan5', 'nan'), ('nan6', 'nan'), ('nan7', 'nan'), ('nan8', 'nan'), ('nan9', 'nan'), ('nan10', 'nan'), ('nan-exam-A1', 'nan')
on conflict (id) do nothing;
