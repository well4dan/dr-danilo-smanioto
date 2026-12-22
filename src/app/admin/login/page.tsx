import Link from 'next/link';
import { isSupabaseConfigured } from '@/lib/env';
import { AdminLoginForm } from '@/components/admin/AdminLoginForm';

export const dynamic = 'force-dynamic';

export default function AdminLoginPage() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <main id="main" className="admin-main">
      <div className="admin-login-wrap">
        <div style={{ textAlign: 'center', display: 'grid', gap: '0.5rem' }}>
          <Link href="/" style={{ display: 'inline-block', marginInline: 'auto' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/favicon.svg" width={42} height={42} alt="Dr. Danilo Smanioto" />
          </Link>
          <h1 style={{ fontSize: '1.75rem' }}>Painel Editorial</h1>
          <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--ink-600)' }}>
            Área restrita para criação e publicação de artigos do blog.
          </p>
        </div>

        <AdminLoginForm supabaseReady={supabaseReady} />

        <p style={{ textAlign: 'center', fontSize: 'var(--fs-xs)' }}>
          <Link href="/">← Voltar para o site</Link>
        </p>
      </div>
    </main>
  );
}
