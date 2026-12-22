'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { BlogPostDTO } from '@/data/blog-seed';

const STATUS_LABELS: Record<BlogPostDTO['status'], { label: string; className: string }> = {
  published: { label: 'Publicado', className: 'pill' },
  review: { label: 'Em revisão', className: 'pill pill--info' },
  draft: { label: 'Rascunho', className: 'pill pill--neutral' },
  archived: { label: 'Arquivado', className: 'pill pill--warn' },
};

export function AdminPostsTable({ initialItems }: { initialItems: BlogPostDTO[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const handleDelete = async (post: BlogPostDTO) => {
    setBusyId(post.id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/v1/admin/posts/${post.id}`, { method: 'DELETE' });
      const data = (await res.json()) as { message?: string };
      if (!res.ok) {
        setFeedback({ kind: 'err', text: data.message || 'Não foi possível arquivar o artigo.' });
        return;
      }
      setItems((prev) => prev.filter((item) => item.id !== post.id));
      setConfirmId(null);
      setFeedback({ kind: 'ok', text: `Artigo "${post.title}" arquivado com segurança.` });
      router.refresh();
    } catch {
      setFeedback({ kind: 'err', text: 'Falha de conexão ao arquivar artigo.' });
    } finally {
      setBusyId(null);
    }
  };

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h2>Nenhum artigo encontrado</h2>
        <p>Comece criando o primeiro artigo educativo para o blog do Dr. Danilo.</p>
        <Link className="button button--primary button--plain" href="/admin/artigos/novo">
          + Novo artigo
        </Link>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {feedback ? (
        <div
          className={feedback.kind === 'ok' ? 'notice notice--info' : 'notice notice--warn'}
          role="status"
          aria-live="polite"
        >
          <span>{feedback.text}</span>
        </div>
      ) : null}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Título</th>
              <th>Categoria</th>
              <th>Status</th>
              <th>Atualizado</th>
              <th style={{ textAlign: 'right' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {items.map((post) => {
              const badge = STATUS_LABELS[post.status];
              const updated = new Intl.DateTimeFormat('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
              }).format(new Date(post.updatedAt));

              return (
                <tr key={post.id}>
                  <td>
                    <strong style={{ display: 'block' }}>{post.title}</strong>
                    <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-400)' }}>
                      /blog/{post.slug}
                    </span>
                  </td>
                  <td>{post.categoryName}</td>
                  <td>
                    <span className={badge.className}>{badge.label}</span>
                  </td>
                  <td style={{ fontVariantNumeric: 'tabular-nums' }}>{updated}</td>
                  <td className="admin-table__actions">
                    {confirmId === post.id ? (
                      <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                        <button
                          type="button"
                          className="button button--danger button--plain"
                          disabled={busyId === post.id}
                          onClick={() => handleDelete(post)}
                        >
                          {busyId === post.id ? 'Arquivando...' : 'Confirmar'}
                        </button>
                        <button
                          type="button"
                          className="button button--ghost button--plain"
                          onClick={() => setConfirmId(null)}
                        >
                          Cancelar
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                        <Link
                          className="button button--ghost button--plain"
                          href={`/admin/artigos/${post.id}`}
                        >
                          Editar
                        </Link>
                        <button
                          type="button"
                          className="button button--ghost button--plain"
                          onClick={() => setConfirmId(post.id)}
                        >
                          Arquivar
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
