import { describe, expect, it } from 'vitest';
import { AuthError, ForbiddenError } from '@/lib/errors';
import { verifyAdminWithContext } from '@/lib/supabase/auth';

describe('auth guard (RBAC deny-by-default)', () => {
  it('retorna 401 (AuthError) para usuário anônimo', async () => {
    await expect(
      verifyAdminWithContext({
        getUser: async () => null,
        isAdminUser: async () => false,
      }),
    ).rejects.toThrow(AuthError);
  });

  it('retorna 403 (ForbiddenError) para usuário autenticado sem papel admin', async () => {
    await expect(
      verifyAdminWithContext({
        getUser: async () => ({ id: 'user-123', email: 'comum@exemplo.com' }),
        isAdminUser: async () => false,
      }),
    ).rejects.toThrow(ForbiddenError);
  });

  it('autoriza apenas administrador confirmado em user_roles', async () => {
    const admin = await verifyAdminWithContext({
      getUser: async () => ({ id: 'admin-1', email: 'danilo@exemplo.com' }),
      isAdminUser: async (id) => id === 'admin-1',
    });
    expect(admin.role).toBe('admin');
    expect(admin.userId).toBe('admin-1');
  });
});
