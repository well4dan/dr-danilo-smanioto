'use client';

import { useSyncExternalStore } from 'react';

interface EmailLinkProps {
  user: string;
  domain: string;
  mode?: 'full' | 'label';
  fallbackLabel?: string;
}

const subscribe = () => () => {};

/** Monta o link mailto apenas no cliente para dificultar coleta simples por bots. */
export function EmailLink({
  user,
  domain,
  mode = 'label',
  fallbackLabel = 'E-mail de contato',
}: EmailLinkProps) {
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (!isClient) {
    return <span>{fallbackLabel}</span>;
  }

  const address = `${user}@${domain}`;
  return <a href={`mailto:${address}`}>{mode === 'full' ? address : fallbackLabel}</a>;
}
