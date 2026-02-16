
-- ================================================================
-- ProjectHub Complete Database Schema
-- Run this ONCE in Supabase SQL Editor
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
values ('attachments', 'attachments', true)
on conflict (id) do nothing;

-- ================================================================
-- 9. ENABLE REALTIME ON KEY TABLES
-- ================================================================
alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.projects;
alter publication supabase_realtime add table public.notifications;

-- ================================================================
-- 10. ROW LEVEL SECURITY (Open for MVP)
-- ================================================================
alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.invoices enable row level security;
alter table public.messages enable row level security;
alter table public.activities enable row level security;
alter table public.notifications enable row level security;
alter table public.portfolio enable row level security;

-- Open policies (tighten in production with auth)
create policy "Open access" on public.clients for all using (true) with check (true);
create policy "Open access" on public.projects for all using (true) with check (true);
create policy "Open access" on public.invoices for all using (true) with check (true);
create policy "Open access" on public.messages for all using (true) with check (true);
create policy "Open access" on public.activities for all using (true) with check (true);
create policy "Open access" on public.notifications for all using (true) with check (true);
create policy "Open access" on public.portfolio for all using (true) with check (true);

-- Storage policies
create policy "Allow uploads" on storage.objects for insert with check (bucket_id = 'attachments');
create policy "Allow reads" on storage.objects for select using (bucket_id = 'attachments');

-- ================================================================
-- 11. SEED DATA (Your existing mock data as real records)
-- ================================================================

-- Seed Clients
INSERT INTO public.clients VALUES
('client-001', 'Rajesh Sharma', 'rajesh@sharmaelectronics.com', '+91 98765 43210', 'Sharma Electronics', null, 1, 12500, '2026-01-18', '2026-02-14'),
('client-002', 'Dr. Priya Patel', 'drpriya@dentalcare.in', '+91 87654 32109', 'Patel Dental Clinic', null, 1, 14000, '2026-01-24', '2026-02-13'),
('client-003', 'Vikram Gupta', 'vikram@guptaconstruction.com', '+91 76543 21098', 'Gupta & Sons Construction', null, 1, 10000, '2026-01-08', '2026-01-20'),
('client-004', 'Anita Desai', 'anita@anitaphotography.com', '+91 65432 10987', null, null, 1, 6000, '2026-01-30', '2026-02-14'),
('client-005', 'Arjun Mehta', 'arjun@mindspace.co.in', '+91 54321 09876', 'MindSpace Coworking', null, 1, 25000, '2026-02-08', '2026-02-13'),
('client-006', 'Neha Singh', 'neha@freshbakes.in', '+91 43210 98765', 'Fresh Bakes', null, 1, 0, '2026-02-12', '2026-02-12');

-- Seed Projects
INSERT INTO public.projects VALUES
('prj-001', 'PRJ-2026-0045', 'Sharma Electronics Online Store', 'E-commerce website for electronics retailer with product catalog and Razorpay integration', 'client-001', 'Rajesh Sharma', '', 'ecommerce', 'standard', 'development', 'high', 25000, 12500, '2026-01-20', '2026-02-15', 65, '2026-02-14T08:30:00Z', '2026-01-18T10:00:00Z', '2026-02-14T08:30:00Z'),
('prj-002', 'PRJ-2026-0046', 'Dr. Patel Dental Clinic', 'Appointment booking system with calendar, automated reminders and patient management', 'client-002', 'Dr. Priya Patel', null, 'appointment-system', 'standard', 'review', 'medium', 14000, 14000, '2026-01-25', '2026-02-10', 90, '2026-02-13T15:00:00Z', '2026-01-24T09:00:00Z', '2026-02-13T15:00:00Z'),
('prj-003', 'PRJ-2026-0047', 'Gupta & Sons Construction', 'Professional business website showcasing services, projects portfolio and contact', 'client-003', 'Vikram Gupta', null, 'basic-website', 'standard', 'completed', 'low', 10000, 10000, '2026-01-10', '2026-01-20', 100, '2026-01-20T12:00:00Z', '2026-01-08T11:00:00Z', '2026-01-20T12:00:00Z'),
('prj-004', 'PRJ-2026-0048', 'Anita''s Photography Portfolio', 'Creative portfolio website with interactive gallery and client booking form', 'client-004', 'Anita Desai', null, 'portfolio', 'premium', 'development', 'medium', 12000, 6000, '2026-02-01', '2026-02-18', 40, '2026-02-14T06:00:00Z', '2026-01-30T14:00:00Z', '2026-02-14T06:00:00Z'),
('prj-005', 'PRJ-2026-0049', 'MindSpace Coworking App', 'Custom web application for coworking space management with booking and billing', 'client-005', 'Arjun Mehta', null, 'custom-webapp', 'standard', 'requirements', 'high', 50000, 25000, '2026-02-10', '2026-03-15', 15, '2026-02-13T10:00:00Z', '2026-02-08T16:00:00Z', '2026-02-13T10:00:00Z'),
('prj-006', 'PRJ-2026-0050', 'Fresh Bakes Online Order', 'E-commerce platform for bakery with menu, customization, and delivery management', 'client-006', 'Neha Singh', null, 'ecommerce', 'starter', 'lead', 'low', 15000, 0, '2026-02-20', '2026-03-10', 0, '2026-02-12T09:00:00Z', '2026-02-12T09:00:00Z', '2026-02-12T09:00:00Z');

-- Seed Invoices
INSERT INTO public.invoices VALUES
('inv-001', 'INV-2026-0078', 'prj-001', 'Sharma Electronics Online Store', 'client-001', 'Rajesh Sharma', 12500, 2250, 14750, 'paid', '2026-01-25', '2026-01-24', '2026-01-18', '[{"id":"item-1","description":"E-Commerce Development - 50% Advance","quantity":1,"rate":12500,"amount":12500}]'),
('inv-002', 'INV-2026-0079', 'prj-001', 'Sharma Electronics Online Store', 'client-001', 'Rajesh Sharma', 12500, 2250, 14750, 'sent', '2026-02-20', null, '2026-02-10', '[{"id":"item-2","description":"E-Commerce Development - Final Payment","quantity":1,"rate":12500,"amount":12500}]'),
('inv-003', 'INV-2026-0080', 'prj-002', 'Dr. Patel Dental Clinic', 'client-002', 'Dr. Priya Patel', 14000, 2520, 16520, 'paid', '2026-02-01', '2026-01-30', '2026-01-25', '[{"id":"item-3","description":"Appointment System - Full Payment","quantity":1,"rate":14000,"amount":14000}]'),
('inv-004', 'INV-2026-0081', 'prj-004', 'Anita''s Photography Portfolio', 'client-004', 'Anita Desai', 6000, 1080, 7080, 'paid', '2026-02-05', '2026-02-03', '2026-02-01', '[{"id":"item-4","description":"Portfolio Website - 50% Advance","quantity":1,"rate":6000,"amount":6000}]'),
('inv-005', 'INV-2026-0082', 'prj-005', 'MindSpace Coworking App', 'client-005', 'Arjun Mehta', 25000, 4500, 29500, 'overdue', '2026-02-12', null, '2026-02-08', '[{"id":"item-5","description":"Custom Web App - 50% Advance","quantity":1,"rate":25000,"amount":25000}]');

-- Seed Messages
INSERT INTO public.messages (id, project_id, sender_id, sender_name, sender_role, content, type, read, created_at) VALUES
(uuid_generate_v4(), 'prj-001', 'client-001', 'Rajesh Sharma', 'client', 'Hi, I wanted to check the progress on the product catalog page. When can I see a preview?', 'text', true, '2026-02-14T08:15:00Z'),
(uuid_generate_v4(), 'prj-001', 'admin-001', 'ProjectHub Team', 'admin', 'Hi Rajesh! The product catalog is 80% complete. I''ll share a preview link by tomorrow evening. The payment gateway integration is also underway.', 'text', true, '2026-02-14T08:30:00Z'),
(uuid_generate_v4(), 'prj-002', 'client-002', 'Dr. Priya Patel', 'client', 'The booking system looks great! Can we add WhatsApp notification for confirmations?', 'text', false, '2026-02-13T15:00:00Z'),
(uuid_generate_v4(), 'prj-004', 'client-004', 'Anita Desai', 'client', 'I''ve uploaded some new photos for the gallery section. Please use the edited versions.', 'text', false, '2026-02-14T06:00:00Z');

-- Seed Activities
INSERT INTO public.activities VALUES
('act-001', 'prj-001', 'Sharma Electronics Online Store', 'admin-001', 'You', 'Updated project status', 'Status changed to Development', 'status', '2026-02-14T08:30:00Z'),
('act-002', 'prj-002', 'Dr. Patel Dental Clinic', 'admin-001', 'You', 'Completed review', 'Project sent for client review', 'project', '2026-02-13T15:00:00Z'),
('act-003', 'prj-004', 'Anita''s Photography Portfolio', 'client-004', 'Anita Desai', 'Uploaded files', '12 new photos uploaded to gallery', 'file', '2026-02-14T06:00:00Z'),
('act-004', 'prj-003', 'Gupta & Sons Construction', 'client-003', 'Vikram Gupta', 'Payment received', '₹10,000 final payment received', 'payment', '2026-01-20T12:00:00Z'),
('act-005', 'prj-005', 'MindSpace Coworking App', 'client-005', 'Arjun Mehta', 'New message', 'Sent requirements document', 'message', '2026-02-13T10:00:00Z'),
('act-006', 'prj-006', 'Fresh Bakes Online Order', 'client-006', 'Neha Singh', 'New lead', 'E-commerce inquiry submitted', 'project', '2026-02-12T09:00:00Z');

-- Seed Notifications
INSERT INTO public.notifications VALUES
('notif-001', 'admin-001', 'New Message', 'Rajesh Sharma sent a message about product catalog', 'info', false, '/portal/projects/prj-001', '2026-02-14T08:15:00Z'),
('notif-002', 'admin-001', 'Payment Overdue', 'Invoice INV-2026-0082 for MindSpace Coworking is overdue', 'warning', false, '/portal/invoices', '2026-02-13T00:00:00Z'),
('notif-003', 'admin-001', 'Files Uploaded', 'Anita Desai uploaded 12 new photos', 'success', false, '/portal/projects/prj-004', '2026-02-14T06:00:00Z'),
('notif-004', 'admin-001', 'New Lead', 'Neha Singh submitted an e-commerce inquiry', 'info', true, '/portal/projects/prj-006', '2026-02-12T09:00:00Z');

-- Seed Portfolio
INSERT INTO public.portfolio VALUES
('port-1', 'Dr. Anshita Singh Rathore - Homeopathic Clinic PWA', 'Production-ready PWA with AI chatbot, real-time booking, patient portal, and admin dashboard. Features glassmorphism UI and 60+ animations.', 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800', 'https://clinic-pwa-ten.vercel.app/', ARRAY['Next.js','PWA','AI Chatbot','Medical'], 'Dr. Anshita Singh Rathore', '2026-02-15', '345', 28),
('port-2', 'Janmejay Singh Rathore - Portfolio', 'Modern, responsive portfolio showcasing expertise in Data & Marketing Analytics and Full Stack Development with Agentic AI specialization.', 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800', 'https://janmejaysinghrathore-portfolio-one-pi.vercel.app/', ARRAY['Next.js','Portfolio','React','Agentic AI'], 'Janmejay Singh Rathore', '2026-02-15', '210', 18);
