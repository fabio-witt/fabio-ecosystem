-- Plausibility check for lesson XP: no XP beyond six lessons a minute,
-- and at most 1500 lesson XP per day.
create or replace function public.complete_lesson(p_entry_id text, p_score integer, p_time_zone text default null)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  viewer uuid := auth.uid();
  s public.user_statistics;
  previous public.learn_progress;
  first_time boolean;
  today date;
  earned integer;
  new_stars smallint;
  day_total integer;
  goal_reached boolean := false;
  freeze_used boolean := false;
  freeze_earned boolean := false;
  zone text := private.valid_time_zone(p_time_zone);
  boosted boolean := false;
  new_boost timestamptz;
  recent integer;
  xp_today integer;
begin
  if viewer is null then raise exception 'Sign in to save your progress.'; end if;
  if p_score is null or p_score < 0 or p_score > 100 then raise exception 'Invalid score.'; end if;
  if not exists (select 1 from private.learn_entries where id = p_entry_id) then
    raise exception 'Unknown lesson.';
  end if;

  insert into public.user_statistics (user_id) values (viewer) on conflict (user_id) do nothing;
  select * into s from public.user_statistics where user_id = viewer for update;
  if zone is not null and zone is distinct from s.time_zone then
    s.time_zone := zone;
  end if;
  today := (now() at time zone s.time_zone)::date;

  select * into previous from public.learn_progress where user_id = viewer and entry_id = p_entry_id;
  first_time := not found;
  if not first_time and previous.last_completed_at > now() - interval '20 seconds' then
    raise exception 'Please wait a moment before finishing this lesson again.';
  end if;

  new_stars := case when p_score = 100 then 3 when p_score >= 80 then 2 else 1 end;
  -- 10 XP for a new lesson, 5 XP for practising it again (once per lesson per day),
  -- plus 5 XP for a perfect score.
  if first_time then
    earned := 10;
  elsif (previous.last_completed_at at time zone s.time_zone)::date = today then
    earned := 0;
  else
    earned := 5;
  end if;
  if earned > 0 and p_score = 100 then earned := earned + 5; end if;
  -- Plausibility: nobody really finishes more than six lessons a minute (a
  -- burst of offline results stays below that), and nobody earns more than
  -- 1500 lesson XP a day. Progress is still saved; only the XP (league,
  -- streak goal) is held back, so scripts cannot farm points.
  select count(*) into recent from public.learn_progress lp
    where lp.user_id = viewer and lp.last_completed_at > now() - interval '1 minute';
  select coalesce(dx.xp, 0) into xp_today from public.daily_xp dx where dx.user_id = viewer and dx.day = today;
  if recent >= 6 then earned := 0; end if;
  if coalesce(xp_today, 0) >= 1500 then earned := 0; end if;
  -- XP booster: a perfect lesson doubles XP for the next 15 minutes.
  if earned > 0 and s.boost_until is not null and s.boost_until > now() then
    earned := earned * 2;
    boosted := true;
  elsif earned > 0 and p_score = 100 then
    new_boost := now() + interval '15 minutes';
  end if;

  insert into public.learn_progress (user_id, entry_id, best_score, stars)
    values (viewer, p_entry_id, p_score, new_stars)
  on conflict (user_id, entry_id) do update set
    best_score = greatest(public.learn_progress.best_score, excluded.best_score),
    stars = greatest(public.learn_progress.stars, excluded.stars),
    completions = public.learn_progress.completions + 1,
    last_completed_at = now();

  insert into public.daily_xp (user_id, day, xp, lessons) values (viewer, today, earned, 1)
  on conflict (user_id, day) do update set
    xp = public.daily_xp.xp + excluded.xp,
    lessons = public.daily_xp.lessons + 1
  returning xp into day_total;

  if day_total >= s.daily_goal_xp and s.last_learning_date is distinct from today then
    goal_reached := true;
    if s.last_learning_date = today - 1 then
      s.current_streak := s.current_streak + 1;
    elsif s.last_learning_date = today - 2 and s.streak_freezes > 0 then
      s.streak_freezes := s.streak_freezes - 1;
      s.current_streak := s.current_streak + 1;
      freeze_used := true;
    else
      s.current_streak := 1;
    end if;
    if s.current_streak % 7 = 0 and s.streak_freezes < 2 then
      s.streak_freezes := s.streak_freezes + 1;
      freeze_earned := true;
    end if;
    s.last_learning_date := today;
    s.total_learning_days := s.total_learning_days + 1;
    s.longest_streak := greatest(s.longest_streak, s.current_streak);
  end if;

  update public.user_statistics set
    total_xp = s.total_xp + earned,
    completed_lessons = s.completed_lessons + case when first_time then 1 else 0 end,
    current_streak = s.current_streak,
    longest_streak = s.longest_streak,
    last_learning_date = s.last_learning_date,
    total_learning_days = s.total_learning_days,
    streak_freezes = s.streak_freezes,
    time_zone = s.time_zone,
    boost_until = coalesce(new_boost, s.boost_until),
    updated_at = now()
  where user_id = viewer;

  return jsonb_build_object(
    'earned_xp', earned,
    'stars', new_stars,
    'first_completion', first_time,
    'new_best', first_time or p_score > previous.best_score,
    'daily_xp', day_total,
    'daily_goal_xp', s.daily_goal_xp,
    'goal_reached', goal_reached,
    'streak', private.effective_streak(s, today),
    'freeze_used', freeze_used,
    'freeze_earned', freeze_earned,
    'total_xp', s.total_xp + earned,
    'boosted', boosted,
    'boost_until', coalesce(new_boost, case when s.boost_until > now() then s.boost_until end)
  );
end;
$$;
