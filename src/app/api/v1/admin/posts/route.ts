import { RateLimitError } from '@/lib/errors';
import { getRequestId, handleApiError, jsonNoStore } from '@/lib/http';
import { checkRateLimit, extractClientIp } from '@/lib/rate-limit';
import { requireAdmin } from '@/lib/supabase/auth';
import { createBlogPost, getAdminBlogPosts } from '@/services/blog.service';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const requestId = getRequestId(request);
  try {
    const rate = await checkRateLimit({
      bucket: 'admin-posts-read',
      identifier: extractClientIp(request),
      maxRequests: 60,
      windowSeconds: 60,
    });
    if (!rate.allowed) throw new RateLimitError(rate.retryAfterSec);

    await requireAdmin();

    const { searchParams } = new URL(request.url);
    const result = await getAdminBlogPosts({
      categoria: searchParams.get('categoria') ?? undefined,
      q: searchParams.get('q') ?? undefined,
      status: searchParams.get('status') ?? undefined,
      pagina: searchParams.get('pagina') ?? '1',
      limite: searchParams.get('limite') ?? '12',
    });

    return jsonNoStore({ ...result, requestId }, 200);
  } catch (error) {
    return handleApiError(error, requestId, 'admin.posts.list');
  }
}

export async function POST(request: Request) {
  const requestId = getRequestId(request);
  try {
    const rate = await checkRateLimit({
      bucket: 'admin-posts-write',
      identifier: extractClientIp(request),
      maxRequests: 20,
      windowSeconds: 60,
    });
    if (!rate.allowed) throw new RateLimitError(rate.retryAfterSec);

    const admin = await requireAdmin();
    const rawBody = await request.json().catch(() => null);
    const created = await createBlogPost(rawBody, admin.userId, requestId);

    return jsonNoStore({ item: created, requestId }, 201);
  } catch (error) {
    return handleApiError(error, requestId, 'admin.posts.create');
  }
}
