  import { createClient } from '@supabase/supabase-js';

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Missing Supabase environment variables');
  }

  export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      storageKey: 'nafeesathul-misriya-auth',
      storage: window.localStorage,
    },
  });

  export interface UserProfile {
    id: string;
    role: 'admin' | 'teacher' | 'student';
    name: string | null;
    email: string;
    phone: string | null;
    avatar_url: string | null;
    created_at: string;
    updated_at: string;
  }