import { validateImageUpload } from '@/lib/blog/upload-validator';
import { RateLimitError, ValidationError } from '@/lib/errors';
import { getRequestId, handleApiError, jsonNoStore } from '@/lib/http';
import { checkRateLimit, extractClientIp } from '@/lib/rate-limit';
import { requireAdmin } from '@/lib/supabase/auth';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const requestId = getRequestId(request);
  try {
    const rate = await checkRateLimit({
      bucket: 'admin-upload',
      identifier: extractClientIp(request),
      maxRequests: 15,
      windowSeconds: 300,
    });
    if (!rate.allowed) throw new RateLimitError(rate.retryAfterSec);

    const admin = await requireAdmin();
    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      throw new ValidationError('Selecione uma imagem válida para enviar.');
    }

    const buffer = new Uint8Array(await file.arrayBuffer());
    const validated = validateImageUpload(buffer, file.name);
    const objectPath = `covers/${validated.safeFilename}`;

    const supabase = await createSupabaseServerClient();
    const { error: uploadError } = await supabase.storage
      .from('blog-media')
      .upload(objectPath, buffer, {
        contentType: validated.mime,
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }

    const { data: publicData } = supabase.storage.from('blog-media').getPublicUrl(objectPath);

    await supabase.from('audit_logs').insert({
      actor_id: admin.userId,
      action: 'blog_media.uploaded',
      resource_type: 'storage_object',
      resource_id: objectPath,
      request_id: requestId,
      metadata: { mime: validated.mime, sizeBytes: buffer.byteLength },
    });

    return jsonNoStore({ url: publicData.publicUrl, requestId }, 201);
  } catch (error) {
    return handleApiError(error, requestId, 'admin.upload');
  }
}
