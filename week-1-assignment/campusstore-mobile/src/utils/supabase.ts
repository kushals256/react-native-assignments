import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL?.trim();
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_KEY?.trim();

export const supabaseConfigError =
  !supabaseUrl || !supabaseKey
    ? 'Supabase is not configured. Copy .env.example to .env and add your project URL and publishable key.'
    : null;

export const supabase =
  supabaseConfigError === null ? createClient(supabaseUrl!, supabaseKey!) : null;
