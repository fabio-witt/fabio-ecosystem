-- New courses: Hmong, Sranan Tongo, Mauritian Creole (src/features/learn/content/december-2026-bb.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Hmong', '', 'hmn'), ('Sranan Tongo', '🇸🇷', 'srn'), ('Mauritian Creole', '🇲🇺', 'mfe')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('hmn-start0', 'hmn'), ('hmn1', 'hmn'), ('hmn2', 'hmn'), ('hmn3', 'hmn'), ('hmn4', 'hmn'), ('hmn5', 'hmn'), ('hmn6', 'hmn'), ('hmn7', 'hmn'), ('hmn8', 'hmn'), ('hmn9', 'hmn'), ('hmn10', 'hmn'), ('hmn-exam-A1', 'hmn'), ('srn-start0', 'srn'), ('srn1', 'srn'), ('srn2', 'srn'), ('srn3', 'srn'), ('srn4', 'srn'), ('srn5', 'srn'), ('srn6', 'srn'), ('srn7', 'srn'), ('srn8', 'srn'), ('srn9', 'srn'), ('srn10', 'srn'), ('srn-exam-A1', 'srn'), ('mfe-start0', 'mfe'), ('mfe1', 'mfe'), ('mfe2', 'mfe'), ('mfe3', 'mfe'), ('mfe4', 'mfe'), ('mfe5', 'mfe'), ('mfe6', 'mfe'), ('mfe7', 'mfe'), ('mfe8', 'mfe'), ('mfe9', 'mfe'), ('mfe10', 'mfe'), ('mfe-exam-A1', 'mfe')
on conflict (id) do nothing;
