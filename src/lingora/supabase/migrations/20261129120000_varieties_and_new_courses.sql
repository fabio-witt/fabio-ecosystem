-- Dialect lessons for every course, new starter courses (Catalan, Basque, Welsh,
-- Low German, Neapolitan, Sardinian, Corsican, Cornish, Manx, Dutch, Arabic,
-- Chinese) and the dialect sub-courses (German dialects, Swiss German dialects).
-- Content: src/features/learn/content/{varieties,romance-regional,north-regional,world-starters,dialects}.ts
insert into public.languages (name, flag_emoji, language_code)
select 'Catalan', '🌐', 'ca'
where not exists (select 1 from public.languages where language_code = 'ca' or name = 'Catalan');
insert into public.languages (name, flag_emoji, language_code)
select 'Basque', '🌐', 'eu'
where not exists (select 1 from public.languages where language_code = 'eu' or name = 'Basque');
insert into public.languages (name, flag_emoji, language_code)
select 'Welsh', '🏴󠁧󠁢󠁷󠁬󠁳󠁿', 'cy'
where not exists (select 1 from public.languages where language_code = 'cy' or name = 'Welsh');
insert into public.languages (name, flag_emoji, language_code)
select 'Low German', '🇩🇪', 'nds'
where not exists (select 1 from public.languages where language_code = 'nds' or name = 'Low German');
insert into public.languages (name, flag_emoji, language_code)
select 'Neapolitan', '🇮🇹', 'nap'
where not exists (select 1 from public.languages where language_code = 'nap' or name = 'Neapolitan');
insert into public.languages (name, flag_emoji, language_code)
select 'Sardinian', '🌐', 'sc'
where not exists (select 1 from public.languages where language_code = 'sc' or name = 'Sardinian');
insert into public.languages (name, flag_emoji, language_code)
select 'Corsican', '🌐', 'co'
where not exists (select 1 from public.languages where language_code = 'co' or name = 'Corsican');
insert into public.languages (name, flag_emoji, language_code)
select 'Cornish', '🌐', 'kw'
where not exists (select 1 from public.languages where language_code = 'kw' or name = 'Cornish');
insert into public.languages (name, flag_emoji, language_code)
select 'Manx', '🇮🇲', 'gv'
where not exists (select 1 from public.languages where language_code = 'gv' or name = 'Manx');
insert into public.languages (name, flag_emoji, language_code)
select 'Dutch', '🇳🇱', 'nl'
where not exists (select 1 from public.languages where language_code = 'nl' or name = 'Dutch');
insert into public.languages (name, flag_emoji, language_code)
select 'Arabic', '🌍', 'ar'
where not exists (select 1 from public.languages where language_code = 'ar' or name = 'Arabic');
insert into public.languages (name, flag_emoji, language_code)
select 'Chinese', '🇨🇳', 'zh'
where not exists (select 1 from public.languages where language_code = 'zh' or name = 'Chinese');

insert into private.learn_entries (id, course_id)
values ('de-var1', 'de'), ('en-var1', 'en'), ('es-var1', 'es'), ('fr-var1', 'fr'), ('ru-var1', 'ru'), ('pl-var1', 'pl'), ('gsw-var1', 'gsw'), ('it-var1', 'it'), ('ga-var1', 'ga'), ('pt-var1', 'pt'), ('sh-var1', 'sh'), ('id-var1', 'id'), ('nl-intro1', 'nl'), ('nl-intro2', 'nl'), ('nl-intro3', 'nl'), ('nl-var1', 'nl'), ('nl-intro-r1', 'nl'), ('ar1', 'ar'), ('ar2', 'ar'), ('ar3', 'ar'), ('ar4', 'ar'), ('zh1', 'zh'), ('zh2', 'zh'), ('zh3', 'zh'), ('zh4', 'zh'), ('ca1', 'ca'), ('ca2', 'ca'), ('ca3', 'ca'), ('ca4', 'ca'), ('ca-r1', 'ca'), ('eu1', 'eu'), ('eu2', 'eu'), ('eu3', 'eu'), ('eu4', 'eu'), ('eu-r1', 'eu'), ('cy1', 'cy'), ('cy2', 'cy'), ('cy3', 'cy'), ('cy4', 'cy'), ('nds1', 'nds'), ('nds2', 'nds'), ('nds3', 'nds'), ('nds4', 'nds'), ('nds-r1', 'nds'), ('nap1', 'nap'), ('nap2', 'nap'), ('nap3', 'nap'), ('nap4', 'nap'), ('nap-r1', 'nap'), ('sc1', 'sc'), ('sc2', 'sc'), ('sc3', 'sc'), ('sc4', 'sc'), ('sc-r1', 'sc'), ('co1', 'co'), ('co2', 'co'), ('co3', 'co'), ('co4', 'co'), ('co-r1', 'co'), ('kw1', 'kw'), ('kw2', 'kw'), ('kw3', 'kw'), ('gv1', 'gv'), ('gv2', 'gv'), ('gv3', 'gv'), ('dedia1', 'de-dia'), ('dedia2', 'de-dia'), ('dedia3', 'de-dia'), ('dedia4', 'de-dia'), ('dedia5', 'de-dia'), ('dedia6', 'de-dia'), ('gswdia1', 'gsw-dia'), ('gswdia2', 'gsw-dia'), ('gswdia3', 'gsw-dia'), ('gswdia4', 'gsw-dia'), ('gswdia5', 'gsw-dia'), ('nl-exam-A1', 'nl'), ('ar-exam-A1', 'ar'), ('zh-exam-A1', 'zh'), ('ca-exam-A1', 'ca'), ('eu-exam-A1', 'eu'), ('cy-exam-A1', 'cy'), ('nds-exam-A1', 'nds'), ('nap-exam-A1', 'nap'), ('sc-exam-A1', 'sc'), ('co-exam-A1', 'co'), ('kw-exam-A1', 'kw'), ('gv-exam-A1', 'gv'), ('de-dia-exam-A2', 'de-dia'), ('gsw-dia-exam-A2', 'gsw-dia')
on conflict (id) do nothing;
