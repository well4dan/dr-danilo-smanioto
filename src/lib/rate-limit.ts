import { getServerEnv, isUpstashConfigured } from '@/lib/env';

export interface RateLimitConfig {
  bucket: string;
  identifier: string;
  maxRequests: number;
  windowSeconds: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

interface MemoryEntry {
  timestamps: number[];
}

const memoryStore = new Map<string, MemoryEntry>();
const MAX_STORE_SIZE = 5000;

function cleanupExpired(nowMs: number, windowMs: number): void {
  if (memoryStore.size <= MAX_STORE_SIZE) return;
  for (const [key, entry] of memoryStore.entries()) {
    const valid = entry.timestamps.filter((ts) => nowMs - ts < windowMs);
    if (valid.length === 0) {
      memoryStore.delete(key);
    } else {
      entry.timestamps = valid;
    }
  }
}

function checkMemoryRateLimit(config: RateLimitConfig, nowMs: number = Date.now()): RateLimitResult {
  const windowMs = config.windowSeconds * 1000;
  cleanupExpired(nowMs, windowMs);

  const key = `${config.bucket}:${config.identifier}`;
  const existing = memoryStore.get(key)?.timestamps ?? [];
  const active = existing.filter((ts) => nowMs - ts < windowMs);

  if (active.length >= config.maxRequests) {
    const oldest = active[0] ?? nowMs;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - nowMs) / 1000));
    memoryStore.set(key, { timestamps: active });
    return { allowed: false, remaining: 0, retryAfterSec };
  }

  active.push(nowMs);
  memoryStore.set(key, { timestamps: active });
  return {
    allowed: true,
    remaining: Math.max(0, config.maxRequests - active.length),
    retryAfterSec: 0,
  };
}

async function checkUpstashRateLimit(config: RateLimitConfig): Promise<RateLimitResult | null> {
  const env = getServerEnv();
  const key = `rl:${config.bucket}:${config.identifier}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 1500);

  try {
    const response = await fetch(`${env.UPSTASH_REDIS_REST_URL}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['INCR', key],
        ['EXPIRE', key, String(config.windowSeconds), 'NX'],
        ['TTL', key],
      ]),
      signal: controller.signal,
      cache: 'no-store',
    });

    if (!response.ok) return null;
    const data = (await response.json()) as Array<{ result?: number }>;
    const count = Number(data[0]?.result ?? 1);
    const ttl = Math.max(1, Number(data[2]?.result ?? config.windowSeconds));

    if (count > config.maxRequests) {
      return { allowed: false, remaining: 0, retryAfterSec: ttl };
    }
    return {
      allowed: true,
      remaining: Math.max(0, config.maxRequests - count),
      retryAfterSec: 0,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function checkRateLimit(config: RateLimitConfig): Promise<RateLimitResult> {
  if (isUpstashConfigured()) {
    const distributed = await checkUpstashRateLimit(config);
    if (distributed) return distributed;
  }
  return checkMemoryRateLimit(config);
}

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp.slice(0, 64);
  return 'unknown';
}

export function resetMemoryRateLimitStore(): void {
  memoryStore.clear();
}
