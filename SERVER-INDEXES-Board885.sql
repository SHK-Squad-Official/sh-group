-- Board885 (2026-12-24): cup coin 0 / seller faka dekhanor karon
-- server query timeout. Messages table-e index na thakay protita
-- cup/gift/seller query puro table scan kore slow hoye jeto.
-- Shakib: Supabase Dashboard > SQL Editor-e puro file paste kore Run.
-- Data muche jabe na, sudhu khonja fast hobe.
create index if not exists idx_messages_room_name_id
  on public.messages(room_id, name, id desc);
create index if not exists idx_messages_name_id
  on public.messages(name, id desc);
create index if not exists idx_messages_profile_name_id
  on public.messages(profile_id, name, id desc);
create index if not exists idx_seats_room on public.seats(room_id);
create index if not exists idx_seats_updated on public.seats(updated_at desc);
