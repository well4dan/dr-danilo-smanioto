import { NextResponse } from 'next/server';
import { isSupabaseConfigured, isUpstashConfigured } from '@/lib/env';

export const dynamic = 'force-dynamic';

export async function GET() {
  const supabaseConfigured = isSupabaseConfigured();
  const upstashConfigured = isUpstashConfigured();

  return NextResponse.json(
    {
      status: 'ready',
      mode: supabaseConfigured ? 'database' : 'seed-fallback',
      checks: {
        supabase: supabaseConfigured ? 'configured' : 'not-configured',
        rateLimit: upstashConfigured ? 'redis' : 'memory-fallback',
      },
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    },
  );
}
