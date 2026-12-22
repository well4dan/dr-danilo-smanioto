import { describe, expect, it } from 'vitest';
import { formatLogEntry } from '@/lib/logger';

describe('structured logger (redação de PII e segredos)', () => {
  it('mascara senhas, tokens, e-mails e CPFs no JSON de saída', () => {
    const line = formatLogEntry('WARN', 'Falha para contato@exemplo.com CPF 123.456.789-00', {
      requestId: 'req-1',
      password: 'super-secret-password',
      token: 'jwt-token-value',
      email: 'tutor@exemplo.com',
      service_role: 'secret-key',
    });

    const parsed = JSON.parse(line) as Record<string, unknown>;
    expect(parsed.level).toBe('WARN');
    expect(parsed.requestId).toBe('req-1');
    expect(parsed.password).toBe('[REDACTED]');
    expect(parsed.token).toBe('[REDACTED]');
    expect(parsed.email).toBe('[REDACTED]');
    expect(parsed.service_role).toBe('[REDACTED]');
    expect(String(parsed.message)).not.toContain('contato@exemplo.com');
    expect(String(parsed.message)).not.toContain('123.456.789-00');
  });
});
