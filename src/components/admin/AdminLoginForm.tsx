'use client';

import React, { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

export function AdminLoginForm({ supabaseReady }: { supabaseReady: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [mfaRequired, setMfaRequired] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const totpRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          ...(mfaRequired && totpCode ? { totpCode } : {}),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        mfaRequired?: boolean;
        message?: string;
      };

      if (!response.ok) {
        setError(data.message || 'Não foi possível entrar. Verifique suas credenciais.');
        emailRef.current?.focus();
        return;
      }

      if (data.mfaRequired) {
        setMfaRequired(true);
        setError(null);
        window.setTimeout(() => totpRef.current?.focus(), 50);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setError('Falha de conexão com o servidor. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-card">
      {!supabaseReady ? (
        <div className="notice notice--warn" role="alert" style={{ marginBottom: '1.25rem' }}>
          <strong>Ambiente aguardando provisionamento do Supabase</strong>
          <span>
            Por segurança (deny by default), o painel editorial permanece bloqueado até que{' '}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> e <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> sejam
            configurados e a migração SQL seja aplicada. Consulte o Dossiê de Entrega.
          </span>
        </div>
      ) : null}

      <form className="form-grid" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="admin-email">E-mail</label>
          <input
            ref={emailRef}
            id="admin-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={!supabaseReady || loading}
          />
        </div>

        <div className="field">
          <label htmlFor="admin-password">Senha</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={!supabaseReady || loading}
          />
        </div>

        {mfaRequired ? (
          <div className="field">
            <label htmlFor="admin-totp">Código de verificação (2FA)</label>
            <input
              ref={totpRef}
              id="admin-totp"
              type="text"
              inputMode="numeric"
              pattern="\d{6}"
              maxLength={6}
              required
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              disabled={loading}
            />
            <span className="field__hint">Digite os 6 dígitos do seu aplicativo autenticador.</span>
          </div>
        ) : null}

        {error ? (
          <div className="notice notice--warn" role="alert" aria-live="polite">
            <span>{error}</span>
          </div>
        ) : null}

        <button
          className="button button--primary button--plain"
          type="submit"
          disabled={!supabaseReady || loading}
        >
          {loading ? 'Verificando...' : mfaRequired ? 'Confirmar código e entrar' : 'Entrar no painel'}
        </button>
      </form>
    </div>
  );
}
