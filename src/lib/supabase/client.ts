import { createBrowserClient } from '@supabase/ssr';
import { getPublicEnv, isSupabaseConfigured } from '@/lib/env';

export function createSupabaseBrowserClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }
  const pub = getPublicEnv();
  return createBrowserClient(pub.NEXT_PUBLIC_SUPABASE_URL, pub.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}
