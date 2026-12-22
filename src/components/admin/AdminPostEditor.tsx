'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { BlogCategory, BlogPostDTO } from '@/data/blog-seed';
import { slugifyTitle } from '@/lib/blog/schemas';

interface AdminPostEditorProps {
  mode: 'create' | 'edit';
  categories: BlogCategory[];
  initialPost?: BlogPostDTO;
}

/**
 * Preview simples em React puro (sem innerHTML) para visualizar a estrutura
 * enquanto edita — o conteúdo real no servidor passa por marked + sanitize-html.
 */
function SafePreview({ markdown }: { markdown: string }) {
  const blocks = useMemo(() => markdown.split(/\n{2,}/).filter((b) => b.trim().length > 0), [markdown]);

  if (blocks.length === 0) {
    return (
      <p style={{ color: 'var(--ink-400)', fontSize: 'var(--fs-sm)' }}>
        Comece a escrever à esquerda para visualizar a estrutura do artigo aqui.
      </p>
    );
  }

  return (
    <div className="article-prose">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (trimmed.startsWith('## ')) return <h2 key={idx}>{trimmed.slice(3)}</h2>;
        if (trimmed.startsWith('### ')) return <h3 key={idx}>{trimmed.slice(4)}</h3>;
        if (trimmed.startsWith('> ')) return <blockquote key={idx}>{trimmed.slice(2)}</blockquote>;
        if (trimmed.startsWith('- ')) {
          const items = trimmed.split('\n').map((line) => line.replace(/^-\s+/, ''));
          return (
            <ul key={idx}>
              {items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          );
        }
        return <p key={idx}>{trimmed}</p>;
      })}
    </div>
  );
}

export function AdminPostEditor({ mode, categories, initialPost }: AdminPostEditorProps) {
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const [title, setTitle] = useState(initialPost?.title ?? '');
  const [slug, setSlug] = useState(initialPost?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(mode === 'edit');
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt ?? '');
  const [categorySlug, setCategorySlug] = useState(
    initialPost?.categorySlug ?? categories[0]?.slug ?? 'sinais-de-alerta',
  );
  const [status, setStatus] = useState<BlogPostDTO['status']>(initialPost?.status ?? 'draft');
  const [coverImageUrl, setCoverImageUrl] = useState(initialPost?.coverImageUrl ?? '');
  const [coverImageAlt, setCoverImageAlt] = useState(initialPost?.coverImageAlt ?? '');
  const [seoTitle, setSeoTitle] = useState(initialPost?.seoTitle ?? '');
  const [seoDescription, setSeoDescription] = useState(initialPost?.seoDescription ?? '');
  const [contentMd, setContentMd] = useState(initialPost?.contentMd ?? '');

  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!slugTouched) {
      setSlug(slugifyTitle(value));
    }
  };

  const insertSnippet = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      setContentMd((prev) => `${prev}\n\n${snippet}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = `${contentMd.slice(0, start)}${snippet}${contentMd.slice(end)}`;
    setContentMd(next);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    });
  };

  const handleUploadCover = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/v1/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const data = (await res.json()) as { url?: string; message?: string };
      if (!res.ok || !data.url) {
        setMessage({ kind: 'err', text: data.message || 'Falha ao enviar imagem.' });
        return;
      }
      setCoverImageUrl(data.url);
      setMessage({ kind: 'ok', text: 'Imagem de capa validada e enviada com sucesso.' });
    } catch {
      setMessage({ kind: 'err', text: 'Erro de conexão durante o envio da imagem.' });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    setFieldErrors({});

    const payload = {
      title,
      slug,
      excerpt,
      contentMd,
      categorySlug,
      coverImageUrl,
      coverImageAlt,
      seoTitle,
      seoDescription,
      status,
    };

    try {
      const endpoint =
        mode === 'create' ? '/api/v1/admin/posts' : `/api/v1/admin/posts/${initialPost?.id}`;
      const method = mode === 'create' ? 'POST' : 'PATCH';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        item?: BlogPostDTO;
        message?: string;
        details?: Record<string, string[]>;
      };

      if (!res.ok) {
        if (data.details) setFieldErrors(data.details);
        setMessage({
          kind: 'err',
          text: data.message || 'Não foi possível salvar o artigo. Nenhum texto foi perdido.',
        });
        return;
      }

      setMessage({ kind: 'ok', text: 'Artigo salvo com sucesso.' });
      if (mode === 'create' && data.item) {
        router.push(`/admin/artigos/${data.item.id}`);
      } else {
        router.refresh();
      }
    } catch {
      setMessage({
        kind: 'err',
        text: 'Erro de conexão. Seus dados continuam preenchidos na tela para tentar novamente.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit} noValidate>
      {message ? (
        <div
          className={message.kind === 'ok' ? 'notice notice--info' : 'notice notice--warn'}
          role="status"
          aria-live="polite"
        >
          <span>{message.text}</span>
        </div>
      ) : null}

      <div className="admin-card form-grid">
        <div className="form-row-2">
          <div className="field">
            <label htmlFor="post-title">Título do artigo</label>
            <input
              id="post-title"
              type="text"
              required
              maxLength={160}
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
            />
            {fieldErrors.title ? <span className="field__error">{fieldErrors.title[0]}</span> : null}
          </div>

          <div className="field">
            <label htmlFor="post-slug">Endereço (slug)</label>
            <input
              id="post-slug"
              type="text"
              required
              maxLength={120}
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
            />
            <span className="field__hint">URL final: /blog/{slug || 'seu-artigo'}</span>
            {fieldErrors.slug ? <span className="field__error">{fieldErrors.slug[0]}</span> : null}
          </div>
        </div>

        <div className="form-row-2">
          <div className="field">
            <label htmlFor="post-category">Categoria</label>
            <select
              id="post-category"
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="post-status">Status de publicação</label>
            <select
              id="post-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as BlogPostDTO['status'])}
            >
              <option value="draft">Rascunho (privado)</option>
              <option value="review">Em revisão técnica</option>
              <option value="published">Publicado (visível no blog)</option>
              <option value="archived">Arquivado</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="post-excerpt">Resumo (aparece nos cards e no compartilhamento)</label>
          <input
            id="post-excerpt"
            type="text"
            required
            maxLength={320}
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
          />
          {fieldErrors.excerpt ? <span className="field__error">{fieldErrors.excerpt[0]}</span> : null}
        </div>

        <div className="form-row-2">
          <div className="field">
            <label htmlFor="post-cover-file">Imagem de capa (JPEG, PNG, WebP ou AVIF, máx. 5 MB)</label>
            <input
              id="post-cover-file"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleUploadCover}
              disabled={uploading}
            />
            <span className="field__hint">
              {uploading ? 'Validando e enviando imagem...' : coverImageUrl ? `URL: ${coverImageUrl}` : 'Opcional.'}
            </span>
          </div>

          <div className="field">
            <label htmlFor="post-cover-alt">Descrição da imagem (alt text acessível)</label>
            <input
              id="post-cover-alt"
              type="text"
              maxLength={200}
              value={coverImageAlt}
              onChange={(e) => setCoverImageAlt(e.target.value)}
            />
            {fieldErrors.coverImageAlt ? (
              <span className="field__error">{fieldErrors.coverImageAlt[0]}</span>
            ) : null}
          </div>
        </div>

        <div className="form-row-2">
          <div className="field">
            <label htmlFor="post-seo-title">Título SEO (opcional, até 70 caracteres)</label>
            <input
              id="post-seo-title"
              type="text"
              maxLength={70}
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="post-seo-desc">Meta description (opcional, até 170 caracteres)</label>
            <input
              id="post-seo-desc"
              type="text"
              maxLength={170}
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="editor-layout">
        <div className="admin-card field">
          <label htmlFor="post-content">Conteúdo (Markdown seguro — HTML bruto é bloqueado)</label>
          <div className="editor-toolbar" role="toolbar" aria-label="Formatação rápida">
            <button type="button" onClick={() => insertSnippet('\n\n## Subtítulo\n')}>
              Título H2
            </button>
            <button type="button" onClick={() => insertSnippet('\n\n### Tópico\n')}>
              Título H3
            </button>
            <button type="button" onClick={() => insertSnippet('**texto em destaque**')}>
              Negrito
            </button>
            <button type="button" onClick={() => insertSnippet('\n- Item 1\n- Item 2\n')}>
              Lista
            </button>
            <button type="button" onClick={() => insertSnippet('\n> Nota importante\n')}>
              Destaque
            </button>
          </div>
          <textarea
            ref={textareaRef}
            id="post-content"
            required
            value={contentMd}
            onChange={(e) => setContentMd(e.target.value)}
          />
          {fieldErrors.contentMd ? (
            <span className="field__error">{fieldErrors.contentMd[0]}</span>
          ) : null}
        </div>

        <div className="admin-card">
          <h2 style={{ fontSize: 'var(--fs-sm)', marginBottom: '1rem', color: 'var(--ink-400)' }}>
            PRÉ-VISUALIZAÇÃO DA ESTRUTURA
          </h2>
          <div className="editor-preview">
            <SafePreview markdown={contentMd} />
          </div>
        </div>
      </div>

      <div className="button-row">
        <button className="button button--primary button--plain" type="submit" disabled={saving}>
          {saving ? 'Salvando...' : mode === 'create' ? 'Criar artigo' : 'Salvar alterações'}
        </button>
        <Link className="button button--ghost button--plain" href="/admin">
          Voltar para lista
        </Link>
      </div>
    </form>
  );
}
