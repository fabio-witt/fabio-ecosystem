-- Community "People": everyone in the app, best matches first.
-- mode 'any'    : all learners, ranked by how well you fit
-- mode 'speaks' : people whose native language is p_language_id
-- mode 'learns' : people who learn p_language_id (practise together)
-- Learning the same language now also counts as a match (+15).
create or replace function public.find_people(
  p_language_id bigint default null,
  p_mode text default 'any',
  p_country text default null,
  p_query text default null,
  p_limit integer default 20,
  p_offset integer default 0
)
returns table(id uuid, full_name text, username text, avatar_url text, city text, country text, bio text,
  native_languages jsonb, learning_languages jsonb, match_score integer, review_average numeric,
  review_total integer, active_recently boolean)
language sql
stable
set search_path to ''
as $function$
  with me as (
    select
      coalesce(array_agg(language_id) filter (where language_type = 'native'), '{}') as native,
      coalesce(array_agg(language_id) filter (where language_type = 'learning'), '{}') as learning
    from public.user_languages where user_id = (select auth.uid())
  ),
  my_profile as (
    select coalesce(interests, '{}') as interests from public.profiles where id = (select auth.uid())
  ),
  candidates as (
    select p.*,
      coalesce(array_agg(ul.language_id) filter (where ul.language_type = 'native'), '{}') as native,
      coalesce(array_agg(ul.language_id) filter (where ul.language_type = 'learning'), '{}') as learning,
      coalesce(jsonb_agg(jsonb_build_object('id', l.id, 'name', l.name, 'flag', l.flag_emoji))
        filter (where ul.language_type = 'native'), '[]') as native_json,
      coalesce(jsonb_agg(jsonb_build_object('id', l.id, 'name', l.name, 'flag', l.flag_emoji, 'level', ul.proficiency_level))
        filter (where ul.language_type = 'learning'), '[]') as learning_json
    from public.profiles p
    left join public.user_languages ul on ul.user_id = p.id
    left join public.languages l on l.id = ul.language_id
    where p.id <> (select auth.uid())
      and (p_country is null or p.country ilike p_country)
      and (p_query is null or p.full_name ilike '%' || p_query || '%' or p.username ilike '%' || p_query || '%')
    group by p.id
  ),
  scored as (
    select c.*,
      (case when c.native && me.learning then 40 else 0 end)
      + (case when c.learning && me.native then 30 else 0 end)
      + (case when c.learning && me.learning then 15 else 0 end)
      + least(10, 5 * cardinality(array(
          select unnest(coalesce(c.interests, '{}')) intersect select unnest(mp.interests))))
      + (case when c.avatar_url is not null then 3 else 0 end)
      + (case when coalesce(c.bio, '') <> '' then 3 else 0 end)
      + (case when coalesce(c.learning_goal, '') <> '' then 2 else 0 end)
      + (case when s.last_learning_date >= current_date - 7 then 7 else 0 end)
      + (case when rs.average >= 4 then 5 else 0 end) as score,
      s.last_learning_date >= current_date - 7 as active,
      rs.average, rs.total
    from candidates c
    cross join me
    cross join my_profile mp
    left join public.user_statistics s on s.user_id = c.id
    cross join lateral private.review_summary(c.id) rs
    where p_language_id is null
      or (coalesce(p_mode, 'any') = 'speaks' and p_language_id = any(c.native))
      or (p_mode = 'learns' and p_language_id = any(c.learning))
      or (coalesce(p_mode, 'any') = 'any' and (p_language_id = any(c.native) or p_language_id = any(c.learning)))
  )
  select id, full_name, username, avatar_url, city, country, bio,
    native_json, learning_json, least(score, 100)::integer,
    average, total, coalesce(active, false)
  from scored
  order by score desc, active desc nulls last, created_at desc nulls last, id
  limit least(greatest(p_limit, 1), 50) offset greatest(p_offset, 0);
$function$;

revoke all on function public.find_people(bigint, text, text, text, integer, integer) from public, anon;
grant execute on function public.find_people(bigint, text, text, text, integer, integer) to authenticated;
