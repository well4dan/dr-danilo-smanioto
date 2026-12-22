import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Icon } from '@/components/ui/Icon';
import { renderSafeMarkdown } from '@/lib/blog/markdown';
import { CFMV_DISCLAIMER, getCrmvLabel, SITE_CONFIG, whatsappUrl } from '@/lib/site-config';
import { getPublicBlogPostBySlug, getRelatedBlogPosts } from '@/services/blog.service';

export const dynamic = 'force-dynamic';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

function formatDate(iso: string | null): string {
  if (!iso) return 'Artigo educativo';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(iso));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicBlogPostBySlug(slug);
  if (!post) {
    return { title: 'Artigo não encontrado', robots: { index: false, follow: false } };
  }

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      images: post.coverImageUrl
        ? [{ url: post.coverImageUrl, alt: post.coverImageAlt || post.title }]
        : ['/og-image.jpg'],
    },
  };
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPublicBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [{ html, toc, readingTimeMin }, relatedPosts] = await Promise.all([
    Promise.resolve(renderSafeMarkdown(post.contentMd)),
    getRelatedBlogPosts(post.slug, post.categorySlug),
  ]);

  const crmvLabel = post.authorCrmv || getCrmvLabel();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt ?? post.updatedAt,
        dateModified: post.updatedAt,
        inLanguage: 'pt-BR',
        mainEntityOfPage: `${SITE_CONFIG.siteUrl}/blog/${post.slug}`,
        ...(post.coverImageUrl
          ? {
              image: post.coverImageUrl.startsWith('http')
                ? post.coverImageUrl
                : `${SITE_CONFIG.siteUrl}${post.coverImageUrl}`,
            }
          : {}),
        author: {
          '@type': 'Person',
          name: SITE_CONFIG.fullName,
          jobTitle: SITE_CONFIG.roleTitle,
          ...(crmvLabel ? { identifier: crmvLabel } : {}),
        },
        publisher: {
          '@id': `${SITE_CONFIG.siteUrl}/#business`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_CONFIG.siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_CONFIG.siteUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main id="main">
        <article className="section page-hero">
          <div className="container">
            <Breadcrumb
              items={[
                { label: 'Início', href: '/' },
                { label: 'Blog', href: '/blog' },
                { label: post.title },
              ]}
            />

            <span className="pill" style={{ marginBottom: '0.85rem' }}>
              {post.categoryName}
            </span>
            <h1 style={{ fontSize: 'clamp(1.85rem, 4.2vw, 3.1rem)', maxWidth: '24ch' }}>
              {post.title}
            </h1>
            <p className="page-hero__lead">{post.excerpt}</p>

            <div className="article-meta">
              <span>Por {post.authorName}</span>
              <span>•</span>
              <span>{formatDate(post.publishedAt)}</span>
              <span>•</span>
              <span>{readingTimeMin} min de leitura</span>
            </div>

            {post.coverImageUrl ? (
              <figure className="article-cover shell">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.coverImageUrl}
                  width={1200}
                  height={675}
                  alt={post.coverImageAlt || post.title}
                />
              </figure>
            ) : null}

            <div className="article-layout">
              <div>
                {/* Conteúdo HTML foi previamente sanitizado por sanitize-html com allowlist estrita. */}
                <div
                  className="article-prose"
                  dangerouslySetInnerHTML={{ __html: html }}
                />

                <div className="notice notice--warn" style={{ marginTop: '2.5rem', maxWidth: '65ch' }}>
                  <strong>Aviso ético e de emergência (CFMV)</strong>
                  <span>{CFMV_DISCLAIMER}</span>
                </div>

                <div className="button-row" style={{ marginTop: '1.75rem' }}>
                  <a
                    className="button button--primary"
                    href={whatsappUrl(
                      `Olá, Dr. Danilo. Li o artigo "${post.title}" no site e gostaria de agendar uma avaliação para o meu pet.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Falar no WhatsApp
                    <span className="button__icon" aria-hidden="true">
                      <Icon name="whatsapp-logo" />
                    </span>
                  </a>
                  <Link className="button button--ghost" href="/blog">
                    Ver todos os artigos
                    <span className="button__icon" aria-hidden="true">
                      <Icon name="arrow-right" />
                    </span>
                  </Link>
                </div>
              </div>

              <aside className="article-aside" aria-label="Informações complementares do artigo">
                {toc.length > 0 ? (
                  <nav className="toc-box" aria-label="Sumário do artigo">
                    <h2>Neste artigo</h2>
                    <ul>
                      {toc.map((item) => (
                        <li key={item.id} data-level={item.level}>
                          <a href={`#${item.id}`}>{item.text}</a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ) : null}

                <div className="author-box">
                  <h2>Revisão técnica</h2>
                  <div className="author-box__row">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="author-box__avatar"
                      src="/img/danilo-sobre.webp"
                      width={52}
                      height={52}
                      alt="Dr. Danilo Smanioto"
                    />
                    <div>
                      <strong style={{ display: 'block', fontSize: 'var(--fs-sm)' }}>
                        {SITE_CONFIG.brandName}
                      </strong>
                      <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-400)' }}>
                        {SITE_CONFIG.roleTitle}
                        {crmvLabel ? ` · ${crmvLabel}` : ''}
                      </span>
                    </div>
                  </div>
                  <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--ink-600)' }}>
                    Mestre em Ciência Animal pela UEL, com ênfase em neurologia e biomecânica da
                    coluna vertebral. Membro da ABNV.
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </article>

        {relatedPosts.length > 0 ? (
          <section className="section section--tinted section--compact">
            <div className="container">
              <div className="section-head">
                <h2>Leia também</h2>
              </div>
              <div className="blog-grid">
                {relatedPosts.map((item) => (
                  <Link key={item.slug} className="post-card" href={`/blog/${item.slug}`}>
                    <div className="post-card__body">
                      <div className="post-card__meta">
                        <span className="pill">{item.categoryName}</span>
                        <span>{item.readingTimeMin} min</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.excerpt}</p>
                      <span className="post-card__cta">Ler artigo →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <Footer />
    </>
  );
}
