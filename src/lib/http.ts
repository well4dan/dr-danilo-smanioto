import { NextResponse } from 'next/server';
import { RateLimitError, toSafeErrorBody } from '@/lib/errors';
import { logger } from '@/lib/logger';

export function getRequestId(request: Request): string {
  return request.headers.get('x-request-id') || crypto.randomUUID();
}

export function jsonNoStore(body: unknown, status = 200, extraHeaders?: Record<string, string>) {
  return NextResponse.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store, max-age=0',
      'X-Robots-Tag': 'noindex, nofollow',
      ...extraHeaders,
    },
  });
}

export function handleApiError(error: unknown, requestId: string, action: string) {
  const { status, body } = toSafeErrorBody(error, requestId);

  if (status >= 500) {
    logger.error('Erro inesperado em endpoint da API', {
      requestId,
      action,
      error,
    });
  } else if (status === 401 || status === 403 || status === 429) {
    logger.warn('Requisição bloqueada por política de segurança', {
      requestId,
      action,
      code: body.code,
      status,
    });
  }

  const extraHeaders: Record<string, string> = {};
  if (error instanceof RateLimitError) {
    extraHeaders['Retry-After'] = String(error.retryAfterSec);
  }

  return jsonNoStore(body, status, extraHeaders);
}
