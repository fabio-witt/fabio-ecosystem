-- New courses: Latvian, Albanian, Urdu (src/features/learn/content/december-2026-i.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Latvian', '🇱🇻', 'lv'), ('Albanian', '🇦🇱', 'sq'), ('Urdu', '🇵🇰', 'ur')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('lv-start0', 'lv'), ('lv1', 'lv'), ('lv2', 'lv'), ('lv3', 'lv'), ('lv4', 'lv'), ('lv5', 'lv'), ('lv6', 'lv'), ('lv7', 'lv'), ('lv8', 'lv'), ('lv9', 'lv'), ('lv10', 'lv'), ('lv-exam-A1', 'lv'), ('sq-start0', 'sq'), ('sq1', 'sq'), ('sq2', 'sq'), ('sq3', 'sq'), ('sq4', 'sq'), ('sq5', 'sq'), ('sq6', 'sq'), ('sq7', 'sq'), ('sq8', 'sq'), ('sq9', 'sq'), ('sq10', 'sq'), ('sq-exam-A1', 'sq'), ('ur-start0', 'ur'), ('ur1', 'ur'), ('ur2', 'ur'), ('ur3', 'ur'), ('ur4', 'ur'), ('ur5', 'ur'), ('ur6', 'ur'), ('ur7', 'ur'), ('ur8', 'ur'), ('ur9', 'ur'), ('ur10', 'ur'), ('ur-exam-A1', 'ur')
on conflict (id) do nothing;
