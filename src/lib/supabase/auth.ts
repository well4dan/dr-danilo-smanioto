import { AuthError, ForbiddenError } from '@/lib/errors';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export interface VerifiedAdmin {
  userId: string;
  email: string | null;
  role: 'admin';
}

export interface AuthContext {
  getUser: () => Promise<{ id: string; email?: string | null } | null>;
  isAdminUser: (userId: string) => Promise<boolean>;
}

export async function verifyAdminWithContext(ctx: AuthContext): Promise<VerifiedAdmin> {
  const user = await ctx.getUser();
  if (!user) {
    throw new AuthError('Sessão inválida ou expirada. Faça login novamente.');
  }

  const hasAdminRole = await ctx.isAdminUser(user.id);
  if (!hasAdminRole) {
    throw new ForbiddenError('Sua conta não possui permissão de administrador para esta operação.');
  }

  return {
    userId: user.id,
    email: user.email ?? null,
    role: 'admin',
  };
}

/**
 * Verificação autoritativa de administrador no servidor (deny by default).
 * SEMPRE usa supabase.auth.getUser() (valida token no servidor) e checa a tabela user_roles.
 */
export async function requireAdmin(): Promise<VerifiedAdmin> {
  const supabase = await createSupabaseServerClient();

  return verifyAdminWithContext({
    async getUser() {
      const { data, error } = await supabase.auth.getUser();
      if (error || !data.user) return null;
      return { id: data.user.id, email: data.user.email ?? null };
    },
    async isAdminUser(userId: string) {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .eq('role', 'admin')
        .maybeSingle();
      if (error || !data) return false;
      return data.role === 'admin';
    },
  });
}
