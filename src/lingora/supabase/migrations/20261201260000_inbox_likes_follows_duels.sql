-- The bell becomes a real activity inbox: likes on your posts, new followers
-- and duel challenges join messages, replies and forum answers.
alter table public.activity_inbox drop constraint activity_inbox_kind_check;
alter table public.activity_inbox add constraint activity_inbox_kind_check
  check (kind in ('message', 'reply', 'forum', 'like', 'follow', 'duel'));

drop policy inbox_owner_read on public.activity_inbox;
create policy inbox_owner_read on public.activity_inbox for select to authenticated
  using (user_id = (select auth.uid()) and private.can_see_user(actor_id)
    and (case kind
      when 'message' then exists (select 1 from public.conversations c where c.id = target_id)
      when 'reply' then exists (select 1 from public.posts p where p.id = target_id)
      when 'like' then exists (select 1 from public.posts p where p.id = target_id)
      when 'forum' then exists (select 1 from public.forum_threads t where t.id = target_id)
      when 'follow' then exists (select 1 from public.follows f where f.follower_id = target_id and f.following_id = user_id)
      when 'duel' then exists (select 1 from public.duels d where d.id = target_id)
    end));

create function private.inbox_like()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.activity_inbox (user_id, actor_id, kind, target_id)
  select p.user_id, new.user_id, 'like', p.id
  from public.posts p where p.id = new.post_id and p.user_id <> new.user_id
    and not private.has_block(p.user_id, new.user_id)
  on conflict (user_id, kind, target_id) do update
    set actor_id = excluded.actor_id, updated_at = now(), read_at = null;
  return new;
end;
$$;

-- target_id is the follower, so a repeated follow does not create a second row.
create function private.inbox_follow()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if new.following_id <> new.follower_id and not private.has_block(new.following_id, new.follower_id) then
    insert into public.activity_inbox (user_id, actor_id, kind, target_id)
    values (new.following_id, new.follower_id, 'follow', new.follower_id)
    on conflict (user_id, kind, target_id) do update
      set updated_at = now(), read_at = null;
  end if;
  return new;
end;
$$;

create function private.inbox_duel()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if new.opponent_id <> new.challenger_id and not private.has_block(new.opponent_id, new.challenger_id) then
    insert into public.activity_inbox (user_id, actor_id, kind, target_id)
    values (new.opponent_id, new.challenger_id, 'duel', new.id)
    on conflict (user_id, kind, target_id) do nothing;
  end if;
  return new;
end;
$$;

revoke all on function private.inbox_like(), private.inbox_follow(), private.inbox_duel() from public, anon, authenticated;
create trigger activity_inbox_like after insert on public.post_likes for each row execute function private.inbox_like();
create trigger activity_inbox_follow after insert on public.follows for each row execute function private.inbox_follow();
create trigger activity_inbox_duel after insert on public.duels for each row execute function private.inbox_duel();
