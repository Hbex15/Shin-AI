-- Run in a dedicated, company-approved Supabase project.
begin;
create table if not exists public.shin_rerun_store (
 owner_id uuid primary key references auth.users(id) on delete cascade,
 payload jsonb not null check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 20000000),
 revision bigint not null default 1 check (revision > 0),
 updated_at timestamptz not null default now()
);
alter table public.shin_rerun_store enable row level security;
alter table public.shin_rerun_store force row level security;
revoke all on public.shin_rerun_store from public, anon, authenticated;
grant select, insert, update on public.shin_rerun_store to authenticated;
drop policy if exists shin_read_own on public.shin_rerun_store;
drop policy if exists shin_insert_own on public.shin_rerun_store;
drop policy if exists shin_update_own on public.shin_rerun_store;
create policy shin_read_own on public.shin_rerun_store for select to authenticated using ((select auth.uid()) = owner_id);
create policy shin_insert_own on public.shin_rerun_store for insert to authenticated with check ((select auth.uid()) = owner_id and revision = 1);
create policy shin_update_own on public.shin_rerun_store for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
commit;
