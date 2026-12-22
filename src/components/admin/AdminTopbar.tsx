'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export function AdminTopbar({ email }: { email: string | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await fetch('/api/v1/auth/logout', { method: 'POST' });
    } finally {
      router.push('/admin/login');
      router.refresh();
    }
  };

  return (
    <header className="admin-topbar">
      <div className="admin-topbar__left">
        <Link className="brand" href="/admin">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brand__mark" src="/favicon.svg" width={30} height={30} alt="" aria-hidden="true" />
          <span className="brand__name">Painel Editorial</span>
        </Link>
        <nav className="admin-nav" aria-label="Navegação administrativa">
          <Link href="/admin" aria-current={pathname === '/admin' ? 'page' : undefined}>
            Artigos
          </Link>
          <Link
            href="/admin/artigos/novo"
            aria-current={pathname === '/admin/artigos/novo' ? 'page' : undefined}
          >
            Novo artigo
          </Link>
          <Link href="/blog" target="_blank" rel="noopener noreferrer">
            Ver blog ↗
          </Link>
        </nav>
      </div>

      <div className="admin-topbar__right">
        {email ? <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-400)' }}>{email}</span> : null}
        <button
          type="button"
          className="button button--ghost button--plain"
          onClick={handleLogout}
          disabled={signingOut}
        >
          {signingOut ? 'Saindo...' : 'Sair'}
        </button>
      </div>
    </header>
  );
}
