-- 24 starter courses for small and endangered languages: five lessons each and an A1 exam.
-- Content: src/features/learn/content/endangered-europe.ts, endangered-world.ts
insert into public.languages (name, flag_emoji, language_code)
select 'Ladin', '🇮🇹', 'lld'
where not exists (select 1 from public.languages where language_code = 'lld' or name = 'Ladin');
insert into public.languages (name, flag_emoji, language_code)
select 'Friulian', '🇮🇹', 'fur'
where not exists (select 1 from public.languages where language_code = 'fur' or name = 'Friulian');
insert into public.languages (name, flag_emoji, language_code)
select 'Franco-Provençal', '🇨🇭', 'frp'
where not exists (select 1 from public.languages where language_code = 'frp' or name = 'Franco-Provençal');
insert into public.languages (name, flag_emoji, language_code)
select 'Alsatian', '🇫🇷', 'als'
where not exists (select 1 from public.languages where language_code = 'als' or name = 'Alsatian');
insert into public.languages (name, flag_emoji, language_code)
select 'Frisian', '🇩🇪', 'frr'
where not exists (select 1 from public.languages where language_code = 'frr' or name = 'Frisian');
insert into public.languages (name, flag_emoji, language_code)
select 'Sorbian', '🇩🇪', 'hsb'
where not exists (select 1 from public.languages where language_code = 'hsb' or name = 'Sorbian');
insert into public.languages (name, flag_emoji, language_code)
select 'Yiddish', '📜', 'yi'
where not exists (select 1 from public.languages where language_code = 'yi' or name = 'Yiddish');
insert into public.languages (name, flag_emoji, language_code)
select 'Kashubian', '🇵🇱', 'csb'
where not exists (select 1 from public.languages where language_code = 'csb' or name = 'Kashubian');
insert into public.languages (name, flag_emoji, language_code)
select 'Silesian', '🇵🇱', 'szl'
where not exists (select 1 from public.languages where language_code = 'szl' or name = 'Silesian');
insert into public.languages (name, flag_emoji, language_code)
select 'Breton', '🇫🇷', 'br'
where not exists (select 1 from public.languages where language_code = 'br' or name = 'Breton');
insert into public.languages (name, flag_emoji, language_code)
select 'Scottish Gaelic', '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'gd'
where not exists (select 1 from public.languages where language_code = 'gd' or name = 'Scottish Gaelic');
insert into public.languages (name, flag_emoji, language_code)
select 'Occitan', '🇫🇷', 'oc'
where not exists (select 1 from public.languages where language_code = 'oc' or name = 'Occitan');
insert into public.languages (name, flag_emoji, language_code)
select 'Asturian', '🇪🇸', 'ast'
where not exists (select 1 from public.languages where language_code = 'ast' or name = 'Asturian');
insert into public.languages (name, flag_emoji, language_code)
select 'Aragonese', '🇪🇸', 'an'
where not exists (select 1 from public.languages where language_code = 'an' or name = 'Aragonese');
insert into public.languages (name, flag_emoji, language_code)
select 'Northern Sami', '🇳🇴', 'se'
where not exists (select 1 from public.languages where language_code = 'se' or name = 'Northern Sami');
insert into public.languages (name, flag_emoji, language_code)
select 'Livonian', '🇱🇻', 'liv'
where not exists (select 1 from public.languages where language_code = 'liv' or name = 'Livonian');
insert into public.languages (name, flag_emoji, language_code)
select 'Māori', '🇳🇿', 'mi'
where not exists (select 1 from public.languages where language_code = 'mi' or name = 'Māori');
insert into public.languages (name, flag_emoji, language_code)
select 'Hawaiian', '🇺🇸', 'haw'
where not exists (select 1 from public.languages where language_code = 'haw' or name = 'Hawaiian');
insert into public.languages (name, flag_emoji, language_code)
select 'Quechua', '🇵🇪', 'qu'
where not exists (select 1 from public.languages where language_code = 'qu' or name = 'Quechua');
insert into public.languages (name, flag_emoji, language_code)
select 'Guarani', '🇵🇾', 'gn'
where not exists (select 1 from public.languages where language_code = 'gn' or name = 'Guarani');
insert into public.languages (name, flag_emoji, language_code)
select 'Nahuatl', '🇲🇽', 'nah'
where not exists (select 1 from public.languages where language_code = 'nah' or name = 'Nahuatl');
insert into public.languages (name, flag_emoji, language_code)
select 'Ainu', '🇯🇵', 'ain'
where not exists (select 1 from public.languages where language_code = 'ain' or name = 'Ainu');
insert into public.languages (name, flag_emoji, language_code)
select 'Cherokee', '🇺🇸', 'chr'
where not exists (select 1 from public.languages where language_code = 'chr' or name = 'Cherokee');

insert into private.learn_entries (id, course_id)
values ('lld1', 'lld'), ('lld2', 'lld'), ('lld3', 'lld'), ('lld4', 'lld'), ('lld5', 'lld'), ('lld-exam-A1', 'lld'), ('fur1', 'fur'), ('fur2', 'fur'), ('fur3', 'fur'), ('fur4', 'fur'), ('fur5', 'fur'), ('fur-exam-A1', 'fur'), ('wae1', 'wae'), ('wae2', 'wae'), ('wae3', 'wae'), ('wae4', 'wae'), ('wae5', 'wae'), ('wae-exam-A1', 'wae'), ('frp1', 'frp'), ('frp2', 'frp'), ('frp3', 'frp'), ('frp4', 'frp'), ('frp5', 'frp'), ('frp-exam-A1', 'frp'), ('als1', 'als'), ('als2', 'als'), ('als3', 'als'), ('als4', 'als'), ('als5', 'als'), ('als-exam-A1', 'als'), ('frr1', 'frr'), ('frr2', 'frr'), ('frr3', 'frr'), ('frr4', 'frr'), ('frr5', 'frr'), ('frr-exam-A1', 'frr'), ('hsb1', 'hsb'), ('hsb2', 'hsb'), ('hsb3', 'hsb'), ('hsb4', 'hsb'), ('hsb5', 'hsb'), ('hsb-exam-A1', 'hsb'), ('yi1', 'yi'), ('yi2', 'yi'), ('yi3', 'yi'), ('yi4', 'yi'), ('yi5', 'yi'), ('yi-exam-A1', 'yi'), ('csb1', 'csb'), ('csb2', 'csb'), ('csb3', 'csb'), ('csb4', 'csb'), ('csb5', 'csb'), ('csb-exam-A1', 'csb'), ('szl1', 'szl'), ('szl2', 'szl'), ('szl3', 'szl'), ('szl4', 'szl'), ('szl5', 'szl'), ('szl-exam-A1', 'szl'), ('br1', 'br'), ('br2', 'br'), ('br3', 'br'), ('br4', 'br'), ('br5', 'br'), ('br-exam-A1', 'br'), ('gd1', 'gd'), ('gd2', 'gd'), ('gd3', 'gd'), ('gd4', 'gd'), ('gd5', 'gd'), ('gd-exam-A1', 'gd'), ('oc1', 'oc'), ('oc2', 'oc'), ('oc3', 'oc'), ('oc4', 'oc'), ('oc5', 'oc'), ('oc-exam-A1', 'oc'), ('ast1', 'ast'), ('ast2', 'ast'), ('ast3', 'ast'), ('ast4', 'ast'), ('ast5', 'ast'), ('ast-exam-A1', 'ast'), ('an1', 'an'), ('an2', 'an'), ('an3', 'an'), ('an4', 'an'), ('an5', 'an'), ('an-exam-A1', 'an'), ('se1', 'se'), ('se2', 'se'), ('se3', 'se'), ('se4', 'se'), ('se5', 'se'), ('se-exam-A1', 'se'), ('liv1', 'liv'), ('liv2', 'liv'), ('liv3', 'liv'), ('liv4', 'liv'), ('liv5', 'liv'), ('liv-exam-A1', 'liv'), ('mi1', 'mi'), ('mi2', 'mi'), ('mi3', 'mi'), ('mi4', 'mi'), ('mi5', 'mi'), ('mi-exam-A1', 'mi'), ('haw1', 'haw'), ('haw2', 'haw'), ('haw3', 'haw'), ('haw4', 'haw'), ('haw5', 'haw'), ('haw-exam-A1', 'haw'), ('qu1', 'qu'), ('qu2', 'qu'), ('qu3', 'qu'), ('qu4', 'qu'), ('qu5', 'qu'), ('qu-exam-A1', 'qu'), ('gn1', 'gn'), ('gn2', 'gn'), ('gn3', 'gn'), ('gn4', 'gn'), ('gn5', 'gn'), ('gn-exam-A1', 'gn'), ('nah1', 'nah'), ('nah2', 'nah'), ('nah3', 'nah'), ('nah4', 'nah'), ('nah5', 'nah'), ('nah-exam-A1', 'nah'), ('ain1', 'ain'), ('ain2', 'ain'), ('ain3', 'ain'), ('ain4', 'ain'), ('ain5', 'ain'), ('ain-exam-A1', 'ain'), ('chr1', 'chr'), ('chr2', 'chr'), ('chr3', 'chr'), ('chr4', 'chr'), ('chr5', 'chr'), ('chr-exam-A1', 'chr')
on conflict (id) do nothing;
