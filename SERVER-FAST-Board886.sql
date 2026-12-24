-- Board886 (2026-12-24): server slow jeno ar na hoy.
-- Shakib: Supabase Dashboard > SQL Editor-e puro file paste kore Run.
-- Coin/profile/room/gift/chat kichui muchbe na.
-- 1) Index: khonja fast hobe (cup/seller/seat/presence query).
create index if not exists idx_messages_room_name_id
  on public.messages(room_id, name, id desc);
create index if not exists idx_messages_name_id
  on public.messages(name, id desc);
create index if not exists idx_messages_profile_name_id
  on public.messages(profile_id, name, id desc);
create index if not exists idx_messages_name_created
  on public.messages(name, created_at desc);
create index if not exists idx_messages_room_id
  on public.messages(room_id, id desc);
create index if not exists idx_seats_room on public.seats(room_id);
create index if not exists idx_seats_updated on public.seats(updated_at desc);
create index if not exists idx_profiles_coins on public.profiles(coins desc);
-- 2) Protidin purono system-row porishkar (pg_cron thakle).
--    Sudhu 2 diner purono presence/enter/exit/emoji/visit/seat-event
--    ar 1 diner purono bet row muchbe. Gift/coin/chat/profile/room
--    ektao muchbe na.
create extension if not exists pg_cron;
select cron.unschedule('sh-group-cleanup-886')
  where exists (select 1 from cron.job
                where jobname='sh-group-cleanup-886');
select cron.schedule('sh-group-cleanup-886','17 3 * * *', $$
  delete from public.messages
   where name in ('__SH_PRESENCE750__','__SH_ENTER__','__SH_EXIT__',
                  '__SH_LEAVE__','__SH_EMOJI__','__SH_VISIT__','__SH_SEAT__')
     and created_at < now() - interval '2 days';
  delete from public.messages
   where name in ('__SH_CRAZY_BET__','__SH_GREEDY_BET__','__SH_CRASH_BET__')
     and created_at < now() - interval '1 day';
$$);
