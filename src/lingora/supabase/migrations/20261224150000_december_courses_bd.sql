-- New courses: Nigerian Pidgin, Krio, Cape Verdean Creole (src/features/learn/content/december-2026-bd.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Nigerian Pidgin', '🇳🇬', 'pcm'), ('Krio', '🇸🇱', 'kri'), ('Cape Verdean Creole', '🇨🇻', 'kea')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('pcm-start0', 'pcm'), ('pcm1', 'pcm'), ('pcm2', 'pcm'), ('pcm3', 'pcm'), ('pcm4', 'pcm'), ('pcm5', 'pcm'), ('pcm6', 'pcm'), ('pcm7', 'pcm'), ('pcm8', 'pcm'), ('pcm9', 'pcm'), ('pcm10', 'pcm'), ('pcm-exam-A1', 'pcm'), ('kri-start0', 'kri'), ('kri1', 'kri'), ('kri2', 'kri'), ('kri3', 'kri'), ('kri4', 'kri'), ('kri5', 'kri'), ('kri6', 'kri'), ('kri7', 'kri'), ('kri8', 'kri'), ('kri9', 'kri'), ('kri10', 'kri'), ('kri-exam-A1', 'kri'), ('kea-start0', 'kea'), ('kea1', 'kea'), ('kea2', 'kea'), ('kea3', 'kea'), ('kea4', 'kea'), ('kea5', 'kea'), ('kea6', 'kea'), ('kea7', 'kea'), ('kea8', 'kea'), ('kea9', 'kea'), ('kea10', 'kea'), ('kea-exam-A1', 'kea')
on conflict (id) do nothing;
