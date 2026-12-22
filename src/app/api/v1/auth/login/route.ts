import { loginSchema } from '@/lib/blog/schemas';
import { isSupabaseConfigured } from '@/lib/env';
import { AuthError, InfraError, RateLimitError, ValidationError } from '@/lib/errors';
import { getRequestId, handleApiError, jsonNoStore } from '@/lib/http';
import { logger } from '@/lib/logger';
import { checkRateLimit, extractClientIp } from '@/lib/rate-limit';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  const requestId = getRequestId(request);
  const ip = extractClientIp(request);

  try {
    const rate = await checkRateLimit({
      bucket: 'auth-login',
      identifier: ip,
      maxRequests: 8,
      windowSeconds: 900, // 8 tentativas por 15 min por IP
    });
    if (!rate.allowed) {
      throw new RateLimitError(rate.retryAfterSec);
    }

    if (!isSupabaseConfigured()) {
      throw new InfraError(
        'Autenticação ainda não configurada. Defina NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY no ambiente.',
      );
    }

    const rawBody = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(rawBody);
    if (!parsed.success) {
      throw new ValidationError('Informe e-mail e senha válidos.');
    }

    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });

    if (error || !data.user) {
      /* Mensagem genérica proposital para evitar enumeração de e-mails. */
      throw new AuthError('Credenciais inválidas.');
    }

    // Verifica se a conta tem MFA TOTP ativo e exige código de verificação
    const { data: factors } = await supabase.auth.mfa.listFactors();
    const verifiedTotp = factors?.totp?.find((f) => f.status === 'verified');
    if (verifiedTotp) {
      if (!parsed.data.totpCode) {
        return jsonNoStore({ mfaRequired: true, message: 'Informe o código de verificação em duas etapas.' }, 200);
      }
      const { data: challenge, error: chError } = await supabase.auth.mfa.challenge({
        factorId: verifiedTotp.id,
      });
      if (chError || !challenge) {
        throw new AuthError('Não foi possível iniciar a verificação em duas etapas.');
      }
      const { error: verError } = await supabase.auth.mfa.verify({
        factorId: verifiedTotp.id,
        challengeId: challenge.id,
        code: parsed.data.totpCode,
      });
      if (verError) {
        throw new AuthError('Código de verificação inválido.');
      }
    }

    const { data: roleRow } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', data.user.id)
      .eq('role', 'admin')
      .maybeSingle();

    if (!roleRow || roleRow.role !== 'admin') {
      await supabase.auth.signOut({ scope: 'local' });
      throw new AuthError('Credenciais inválidas.');
    }

    logger.info('Login editorial realizado com sucesso', {
      requestId,
      userId: data.user.id,
      action: 'auth.login',
    });

    return jsonNoStore({ ok: true, requestId }, 200);
  } catch (error) {
    return handleApiError(error, requestId, 'auth.login');
  }
}
