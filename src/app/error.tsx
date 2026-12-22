'use client';

import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main" className="notfound">
      <div className="container" style={{ maxWidth: '40rem' }}>
        <p className="label" style={{ marginBottom: '0.75rem' }}>
          Erro inesperado
        </p>
        <h1>Algo não saiu como esperado.</h1>
        <p className="notfound__text">
          Não foi possível carregar esta página agora. Você pode tentar novamente ou voltar para o
          início.
        </p>
        <div className="button-row">
          <button type="button" className="button button--primary button--plain" onClick={reset}>
            Tentar novamente
          </button>
          <Link className="button button--ghost button--plain" href="/">
            Voltar para o início
          </Link>
        </div>
      </div>
    </main>
  );
}
