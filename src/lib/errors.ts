export type ErrorCode =
  | 'VALIDATION_ERROR'
  | 'UNAUTHORIZED'
  | 'FORBIDDEN'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'RATE_LIMITED'
  | 'SERVICE_UNAVAILABLE'
  | 'INTERNAL_ERROR';

export interface SafeErrorBody {
  code: ErrorCode;
  message: string;
  details?: Record<string, string[]>;
  requestId: string;
}

export class AppError extends Error {
  public readonly code: ErrorCode;
  public readonly status: number;
  public readonly details?: Record<string, string[]>;

  constructor(code: ErrorCode, status: number, message: string, details?: Record<string, string[]>) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.status = status;
    this.details = details;
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Dados inválidos.', details?: Record<string, string[]>) {
    super('VALIDATION_ERROR', 422, message, details);
  }
}

export class AuthError extends AppError {
  constructor(message = 'Autenticação necessária.') {
    super('UNAUTHORIZED', 401, message);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Você não tem permissão para realizar esta ação.') {
    super('FORBIDDEN', 403, message);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Recurso não encontrado.') {
    super('NOT_FOUND', 404, message);
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Já existe um registro com esses dados.') {
    super('CONFLICT', 409, message);
  }
}

export class RateLimitError extends AppError {
  public readonly retryAfterSec: number;

  constructor(retryAfterSec: number, message = 'Muitas tentativas. Aguarde antes de tentar novamente.') {
    super('RATE_LIMITED', 429, message);
    this.retryAfterSec = Math.max(1, Math.ceil(retryAfterSec));
  }
}

export class InfraError extends AppError {
  constructor(message = 'Serviço temporariamente indisponível.') {
    super('SERVICE_UNAVAILABLE', 503, message);
  }
}

export function toSafeErrorBody(error: unknown, requestId: string): { status: number; body: SafeErrorBody } {
  if (error instanceof AppError) {
    return {
      status: error.status,
      body: {
        code: error.code,
        message: error.message,
        ...(error.details ? { details: error.details } : {}),
        requestId,
      },
    };
  }

  return {
    status: 500,
    body: {
      code: 'INTERNAL_ERROR',
      message: 'Não foi possível concluir a solicitação. Tente novamente em instantes.',
      requestId,
    },
  };
}
