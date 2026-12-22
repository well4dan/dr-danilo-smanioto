import { z } from 'zod';

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default('https://danilosmaniotovet.com.br'),
  NEXT_PUBLIC_CRMV_PR: z.string().trim().max(24).default(''),
  NEXT_PUBLIC_SUPABASE_URL: z.string().trim().default(''),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().trim().default(''),
  NEXT_PUBLIC_LEGAL_DOC: z.string().trim().max(64).default(''),
  NEXT_PUBLIC_OPENING_HOURS: z.string().trim().max(120).default(''),
});

const serverEnvSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().trim().default(''),
  UPSTASH_REDIS_REST_URL: z.string().trim().default(''),
  UPSTASH_REDIS_REST_TOKEN: z.string().trim().default(''),
  SENTRY_DSN: z.string().trim().default(''),
  VERCEL_ENV: z.string().trim().default(''),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

export function getPublicEnv() {
  return publicEnvSchema.parse({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
    NEXT_PUBLIC_CRMV_PR: process.env.NEXT_PUBLIC_CRMV_PR ?? '',
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '',
    NEXT_PUBLIC_LEGAL_DOC: process.env.NEXT_PUBLIC_LEGAL_DOC ?? '',
    NEXT_PUBLIC_OPENING_HOURS: process.env.NEXT_PUBLIC_OPENING_HOURS ?? '',
  });
}

export function getServerEnv() {
  return serverEnvSchema.parse({
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY ?? '',
    UPSTASH_REDIS_REST_URL: process.env.UPSTASH_REDIS_REST_URL ?? '',
    UPSTASH_REDIS_REST_TOKEN: process.env.UPSTASH_REDIS_REST_TOKEN ?? '',
    SENTRY_DSN: process.env.SENTRY_DSN ?? '',
    VERCEL_ENV: process.env.VERCEL_ENV ?? '',
    NODE_ENV: process.env.NODE_ENV ?? 'development',
  });
}

export function isSupabaseConfigured(): boolean {
  const pub = getPublicEnv();
  if (!pub.NEXT_PUBLIC_SUPABASE_URL || !pub.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return false;
  }
  try {
    const parsed = new URL(pub.NEXT_PUBLIC_SUPABASE_URL);
    return parsed.protocol === 'https:' || parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
  } catch {
    return false;
  }
}

export function isUpstashConfigured(): boolean {
  const srv = getServerEnv();
  if (!srv.UPSTASH_REDIS_REST_URL || !srv.UPSTASH_REDIS_REST_TOKEN) {
    return false;
  }
  try {
    const parsed = new URL(srv.UPSTASH_REDIS_REST_URL);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function getSiteUrl(): string {
  const raw = getPublicEnv().NEXT_PUBLIC_SITE_URL;
  return raw.endsWith('/') ? raw.slice(0, -1) : raw;
}
