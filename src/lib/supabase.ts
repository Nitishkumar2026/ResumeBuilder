// This file is intentionally left with null values.
// When you connect your Supabase project, the environment variables
// will be automatically populated, and this client will be initialized.

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// The client will be null if the environment variables are not set.
// The application is designed to fall back to localStorage in this case.
export const supabase =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;
