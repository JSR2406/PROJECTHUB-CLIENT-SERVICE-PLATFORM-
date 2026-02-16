# Supabase Backend Setup Guide

Due to a system limitation preventing automated browser access, please follow these simple steps to activate your backend.

## Step 1: Create Project
1. Go to [https://supabase.com/dashboard](https://supabase.com/dashboard) and log in.
2. Click **"New Project"**.
3. Name it **"ProjectHub"**.
4. Set a database password (save it somewhere).
5. Choose a region close to you (e.g., Mumbai, Singapore).
6. Click **"Create new project"** and wait ~1 minute for it to set up.

## Step 2: Get Credentials
1. Once the project is ready, go to **Settings (gear icon) -> API**.
2. Find the **Project URL** and **anon public** key.
3. Open the file `.env.local` in this project folder.
4. Replace the placeholder values with your actual URL and Key:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

## Step 3: Run Database Schema
1. In Supabase Dashboard, go to **SQL Editor** (page icon in left sidebar).
2. Click **"New query"**.
3. Open the file `public/schema.sql` in your code editor.
4. Copy the entire content of `public/schema.sql`.
5. Paste it into the Supabase SQL Editor.
6. Click **"Run"** (bottom right).

## Step 4: Verify
1. Go to **Table Editor** (table icon).
2. You should see two tables: `profiles` and `messages`.
3. Go to **Storage** (bucket icon).
4. You should see a bucket named `attachments` (click "Create a new bucket" called `attachments` manually if it didn't auto-create, and toggle "Public" to ON).

The backend is now fully configured! Your app will automatically switch from Mock Data to Real Data once `.env.local` is saved and the dev server is restarted.
