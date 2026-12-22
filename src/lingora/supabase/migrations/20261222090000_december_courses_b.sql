-- December 2026, round 2: Danish and Romanian from A1, A2 unit for Czech and Ukrainian
-- (src/features/learn/content/december-2026-b.ts).
insert into public.languages (name, flag_emoji, language_code)
select v.name, v.flag, v.code from (values ('Danish', '🇩🇰', 'da'), ('Romanian', '🇷🇴', 'ro')) as v(name, flag, code)
where not exists (select 1 from public.languages l where l.language_code = v.code or l.name = v.name);

insert into private.learn_entries (id, course_id)
values ('cs11', 'cs'), ('cs12', 'cs'), ('cs13', 'cs'), ('cs14', 'cs'), ('cs15', 'cs'), ('cs-exam-A2', 'cs'), ('uk11', 'uk'), ('uk12', 'uk'), ('uk13', 'uk'), ('uk14', 'uk'), ('uk15', 'uk'), ('uk-exam-A2', 'uk'), ('da-start0', 'da'), ('da1', 'da'), ('da2', 'da'), ('da3', 'da'), ('da4', 'da'), ('da5', 'da'), ('da6', 'da'), ('da7', 'da'), ('da8', 'da'), ('da9', 'da'), ('da10', 'da'), ('da-exam-A1', 'da'), ('ro-start0', 'ro'), ('ro1', 'ro'), ('ro2', 'ro'), ('ro3', 'ro'), ('ro4', 'ro'), ('ro5', 'ro'), ('ro6', 'ro'), ('ro7', 'ro'), ('ro8', 'ro'), ('ro9', 'ro'), ('ro10', 'ro'), ('ro-exam-A1', 'ro')
on conflict (id) do nothing;
