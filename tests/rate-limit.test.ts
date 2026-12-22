import { beforeEach, describe, expect, it } from 'vitest';
import { checkRateLimit, resetMemoryRateLimitStore } from '@/lib/rate-limit';

describe('rate limit', () => {
  beforeEach(() => {
    resetMemoryRateLimitStore();
  });

  it('permite até o limite e bloqueia requisições excedentes', async () => {
    for (let i = 0; i < 3; i += 1) {
      const res = await checkRateLimit({
        bucket: 'auth-test',
        identifier: '127.0.0.1',
        maxRequests: 3,
        windowSeconds: 60,
      });
      expect(res.allowed).toBe(true);
    }

    const blocked = await checkRateLimit({
      bucket: 'auth-test',
      identifier: '127.0.0.1',
      maxRequests: 3,
      windowSeconds: 60,
    });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSec).toBeGreaterThan(0);
  });
});
