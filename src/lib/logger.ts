export type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'CRITICAL';

export interface LogContext {
  requestId?: string;
  userId?: string;
  action?: string;
  [key: string]: unknown;
}

const REDACTED_KEYS = new Set([
  'password',
  'senha',
  'token',
  'accesstoken',
  'refreshtoken',
  'authorization',
  'cookie',
  'set-cookie',
  'secret',
  'service_role',
  'servicerole',
  'apikey',
  'api_key',
  'cpf',
  'cnpj',
  'email',
  'phone',
  'telefone',
  'whatsapp',
  'healthdata',
  'prontuario',
]);

const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const CPF_PATTERN = /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/g;

function sanitizeString(value: string): string {
  return value.replace(EMAIL_PATTERN, '[REDACTED_EMAIL]').replace(CPF_PATTERN, '[REDACTED_CPF]');
}

export function redactValue(value: unknown, depth = 0): unknown {
  if (depth > 5) return '[MAX_DEPTH]';
  if (value === null || value === undefined) return value;
  if (typeof value === 'string') return sanitizeString(value);
  if (typeof value === 'number' || typeof value === 'boolean') return value;
  if (value instanceof Error) {
    return {
      name: value.name,
      message: sanitizeString(value.message),
    };
  }
  if (Array.isArray(value)) {
    return value.map((item) => redactValue(item, depth + 1));
  }
  if (typeof value === 'object') {
    const output: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      const normalized = key.toLowerCase().replace(/[^a-z0-9_-]/g, '');
      if (REDACTED_KEYS.has(normalized)) {
        output[key] = '[REDACTED]';
      } else {
        output[key] = redactValue(entry, depth + 1);
      }
    }
    return output;
  }
  return '[UNSERIALIZABLE]';
}

export function formatLogEntry(level: LogLevel, message: string, context: LogContext = {}): string {
  const safeContext = redactValue(context) as Record<string, unknown>;
  return JSON.stringify({
    timestamp: new Date().toISOString(),
    level,
    message: sanitizeString(message),
    ...safeContext,
  });
}

function writeLog(level: LogLevel, message: string, context?: LogContext): void {
  const line = formatLogEntry(level, message, context);
  if (level === 'ERROR' || level === 'CRITICAL') {
    console.error(line);
  } else {
    console.warn(line);
  }
}

export const logger = {
  info: (message: string, context?: LogContext) => writeLog('INFO', message, context),
  warn: (message: string, context?: LogContext) => writeLog('WARN', message, context),
  error: (message: string, context?: LogContext) => writeLog('ERROR', message, context),
  critical: (message: string, context?: LogContext) => writeLog('CRITICAL', message, context),
};
