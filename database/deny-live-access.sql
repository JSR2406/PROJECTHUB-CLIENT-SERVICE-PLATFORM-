-- REVIEW ONLY: existing database containment; run only in an authorized migration window.
begin;
-- Containment proposal: no real client access until authenticated ownership
-- and payment reconciliation are independently verified. No data deleted.
alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.invoices enable row level security;
alter table public.messages enable row level security;
alter table public.activities enable row level security;
alter table public.notifications enable row level security;
alter table public.portfolio enable row level security;

revoke all privileges on table public.clients, public.projects, public.invoices,
  public.messages, public.activities, public.notifications, public.portfolio
  from public, anon, authenticated;

drop policy if exists "Open access" on public.clients;
drop policy if exists "Open access" on public.projects;
drop policy if exists "Open access" on public.invoices;
drop policy if exists "Open access" on public.messages;
drop policy if exists "Open access" on public.activities;
drop policy if exists "Open access" on public.notifications;
drop policy if exists "Open access" on public.portfolio;

update storage.buckets set public = false where id = 'attachments';
drop policy if exists "Allow uploads" on storage.objects;
drop policy if exists "Allow reads" on storage.objects;
drop policy if exists "ProjectHub attachments disabled" on storage.objects;
-- Restrictive policy prevents unrelated permissive rules from reopening this bucket.
create policy "ProjectHub attachments disabled" on storage.objects
  as restrictive for all to anon, authenticated
  using (bucket_id <> 'attachments')
  with check (bucket_id <> 'attachments');
commit;
