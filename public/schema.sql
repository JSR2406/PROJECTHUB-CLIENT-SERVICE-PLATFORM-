
-- ================================================================
-- ProjectHub Complete Database Schema
-- Fresh schema only. Live client access disabled deliberately. Review before applying.
-- ================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ================================================================
-- 1. CLIENTS TABLE
-- ================================================================
create table public.clients (
  id text primary key,
  name text not null,
  email text,
  phone text,
  company text,
  avatar text,
  project_count integer default 0,
  total_spent numeric default 0,
  joined_at text,
  last_active text
);

-- ================================================================
-- 2. PROJECTS TABLE
-- ================================================================
create table public.projects (
  id text primary key,
  project_number text,
  title text not null,
  description text,
  client_id text references public.clients(id),
  client_name text,
  client_avatar text,
  service text,
  package text,
  status text default 'lead',
  priority text default 'medium',
  budget numeric default 0,
  paid_amount numeric default 0,
  start_date text,
  deadline text,
  progress integer default 0,
  last_activity text,
  created_at text,
  updated_at text
);

-- ================================================================
-- 3. INVOICES TABLE
-- ================================================================
create table public.invoices (
  id text primary key,
  invoice_number text,
  project_id text,
  project_title text,
  client_id text,
  client_name text,
  amount numeric default 0,
  gst numeric default 0,
  total_amount numeric default 0,
  status text default 'draft',
  due_date text,
  paid_at text,
  created_at text,
  items jsonb default '[]'::jsonb
);

-- ================================================================
-- 4. MESSAGES TABLE
-- ================================================================
create table public.messages (
  id uuid default uuid_generate_v4() primary key,
  content text,
  sender_id text,
  sender_name text,
  sender_role text,
  project_id text,
  type text default 'text',
  file_url text,
  file_name text,
  read boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- ================================================================
-- 5. ACTIVITIES TABLE
-- ================================================================
create table public.activities (
  id text primary key,
  project_id text,
  project_title text,
  user_id text,
  user_name text,
  action text,
  description text,
  type text,
  timestamp text
);

-- ================================================================
-- 6. NOTIFICATIONS TABLE
-- ================================================================
create table public.notifications (
  id text primary key,
  user_id text,
  title text,
  message text,
  type text default 'info',
  read boolean default false,
  action_url text,
  timestamp text
);

-- ================================================================
-- 7. PORTFOLIO TABLE
-- ================================================================
create table public.portfolio (
  id text primary key,
  title text not null,
  description text,
  image text,
  live_url text,
  tags text[] default '{}',
  client text,
  date text,
  views text default '0',
  likes integer default 0
);

-- ================================================================
-- 8. STORAGE BUCKET
-- ================================================================
insert into storage.buckets (id, name, public) 
values ('attachments', 'attachments', false)
on conflict (id) do nothing;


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

-- No seed client or payment rows. Demo fixtures live only in frontend source.
