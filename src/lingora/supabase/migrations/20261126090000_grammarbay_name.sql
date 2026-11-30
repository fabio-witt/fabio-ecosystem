-- Rename the app in texts the database shows to people: Lingora -> GrammarBay.
do $$
declare
  f record;
begin
  for f in
    select p.oid from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname in ('public', 'private')
      and p.proname in ('list_blocked_users', 'admin_list_reports', 'get_my_chats', 'require_own_avatar')
      and p.prosrc like '%Lingora%'
  loop
    execute replace(replace(pg_get_functiondef(f.oid), 'Lingora user', 'GrammarBay user'),
      'uploaded in Lingora', 'uploaded in GrammarBay');
  end loop;
end $$;
