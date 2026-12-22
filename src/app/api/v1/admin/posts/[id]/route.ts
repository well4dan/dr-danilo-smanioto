import { RateLimitError } from '@/lib/errors';
import { getRequestId, handleApiError, jsonNoStore } from '@/lib/http';
import { checkRateLimit, extractClientIp } from '@/lib/rate-limit';
import { requireAdmin } from '@/lib/supabase/auth';
import { deleteBlogPost, getAdminBlogPostById, updateBlogPost } from '@/services/blog.service';

export const dynamic = 'force-dynamic';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, context: RouteContext) {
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
    const { id } = await context.params;
    const item = await getAdminBlogPostById(id);
    return jsonNoStore({ item, requestId }, 200);
  } catch (error) {
    return handleApiError(error, requestId, 'admin.posts.get');
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  const requestId = getRequestId(request);
  try {
    const rate = await checkRateLimit({
      bucket: 'admin-posts-write',
      identifier: extractClientIp(request),
      maxRequests: 30,
      windowSeconds: 60,
    });
    if (!rate.allowed) throw new RateLimitError(rate.retryAfterSec);

    const admin = await requireAdmin();
    const { id } = await context.params;
    const rawBody = await request.json().catch(() => null);
    const updated = await updateBlogPost(id, rawBody, admin.userId, requestId);

    return jsonNoStore({ item: updated, requestId }, 200);
  } catch (error) {
    return handleApiError(error, requestId, 'admin.posts.update');
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const requestId = getRequestId(request);
  try {
    const rate = await checkRateLimit({
      bucket: 'admin-posts-write',
      identifier: extractClientIp(request),
      maxRequests: 15,
      windowSeconds: 60,
    });
    if (!rate.allowed) throw new RateLimitError(rate.retryAfterSec);

    const admin = await requireAdmin();
    const { id } = await context.params;
    await deleteBlogPost(id, admin.userId, requestId);

    return jsonNoStore({ ok: true, requestId }, 200);
  } catch (error) {
    return handleApiError(error, requestId, 'admin.posts.delete');
  }
}
