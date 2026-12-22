'use client';

import Link from 'next/link';

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main" className="admin-main">
      <div className="admin-card" style={{ maxWidth: '38rem', marginInline: 'auto', display: 'grid', gap: '1rem' }}>
        <h1>Não foi possível carregar o painel</h1>
        <p style={{ color: 'var(--ink-600)', fontSize: 'var(--fs-sm)' }}>
          Ocorreu uma falha temporária ao consultar os dados editoriais. Tente recarregar ou volte
          para a tela de acesso.
        </p>
        <div className="button-row">
          <button type="button" className="button button--primary button--plain" onClick={reset}>
            Tentar novamente
          </button>
          <Link className="button button--ghost button--plain" href="/admin/login">
            Ir para login
          </Link>
        </div>
      </div>
    </main>
  );
}
