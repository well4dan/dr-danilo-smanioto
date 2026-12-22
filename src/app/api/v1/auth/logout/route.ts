import { isSupabaseConfigured } from '@/lib/env';
import { getRequestId, handleApiError, jsonNoStore } from '@/lib/http';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const requestId = getRequestId(request);
  try {
    if (isSupabaseConfigured()) {
      const supabase = await createSupabaseServerClient();
      await supabase.auth.signOut({ scope: 'global' });
    }
    return jsonNoStore({ ok: true, requestId }, 200);
  } catch (error) {
    return handleApiError(error, requestId, 'auth.logout');
  }
}
