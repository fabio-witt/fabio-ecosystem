-- New courses: Malayalam, Hiligaynon, Siswati (src/features/learn/content/december-2026-ah.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Malayalam', '🇮🇳', 'ml'), ('Hiligaynon', '🇵🇭', 'hil'), ('Siswati', '🇸🇿', 'ss')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('ml-start0', 'ml'), ('ml1', 'ml'), ('ml2', 'ml'), ('ml3', 'ml'), ('ml4', 'ml'), ('ml5', 'ml'), ('ml6', 'ml'), ('ml7', 'ml'), ('ml8', 'ml'), ('ml9', 'ml'), ('ml10', 'ml'), ('ml-exam-A1', 'ml'), ('hil-start0', 'hil'), ('hil1', 'hil'), ('hil2', 'hil'), ('hil3', 'hil'), ('hil4', 'hil'), ('hil5', 'hil'), ('hil6', 'hil'), ('hil7', 'hil'), ('hil8', 'hil'), ('hil9', 'hil'), ('hil10', 'hil'), ('hil-exam-A1', 'hil'), ('ss-start0', 'ss'), ('ss1', 'ss'), ('ss2', 'ss'), ('ss3', 'ss'), ('ss4', 'ss'), ('ss5', 'ss'), ('ss6', 'ss'), ('ss7', 'ss'), ('ss8', 'ss'), ('ss9', 'ss'), ('ss10', 'ss'), ('ss-exam-A1', 'ss')
on conflict (id) do nothing;
