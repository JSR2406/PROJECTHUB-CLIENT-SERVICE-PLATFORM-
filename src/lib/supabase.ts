
import { createClient } from '@supabase/supabase-js';

// These should be set in .env.local
// We use a fallback so the build doesn't fail if env vars are missing
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    console.warn('Supabase URL is missing. Realtime features will not work until .env.local is configured.');
}

export const supabase = createClient(supabaseUrl, supabaseKey);
