import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
import { getPublicEnv, isSupabaseConfigured } from '@/lib/env';
import { InfraError } from '@/lib/errors';

export async function createSupabaseServerClient() {
  if (!isSupabaseConfigured()) {
    throw new InfraError('Banco de dados e autenticação ainda não foram configurados neste ambiente.');
  }

  const pub = getPublicEnv();
  const cookieStore = await cookies();

  return createServerClient(pub.NEXT_PUBLIC_SUPABASE_URL, pub.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: Array<{ name: string; value: string; options?: Record<string, unknown> }>) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, {
              ...options,
              httpOnly: true,
              sameSite: 'lax',
              secure: process.env.NODE_ENV === 'production',
            });
          });
        } catch {
          // Chamada oriunda de Server Component somente-leitura; refresh ocorre no middleware.
        }
      },
    },
  });
}
