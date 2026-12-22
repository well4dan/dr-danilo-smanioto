import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { getBlogCategories, getPublicBlogPosts } from '@/services/blog.service';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blog e artigos de neurologia veterinária',
  description:
    'Artigos informativos sobre hérnia de disco, convulsões, sinais de alerta e cuidados neurológicos para cães e gatos.',
  alternates: { canonical: '/blog' },
};

function formatDate(iso: string | null): string {
  if (!iso) return 'Artigo educativo';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso));
}

interface BlogPageProps {
  searchParams: Promise<{ categoria?: string; q?: string; pagina?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const activeCategory = params.categoria?.trim() || '';
  const activeQuery = params.q?.trim() || '';
  const currentPage = Number(params.pagina ?? '1') || 1;

  const [categories, result] = await Promise.all([
    getBlogCategories(),
    getPublicBlogPosts({
      categoria: activeCategory || undefined,
      q: activeQuery || undefined,
      pagina: currentPage,
      limite: 9,
    }),
  ]);

  const buildHref = (overrides: { categoria?: string; q?: string; pagina?: number }) => {
    const sp = new URLSearchParams();
    const cat = overrides.categoria !== undefined ? overrides.categoria : activeCategory;
    const q = overrides.q !== undefined ? overrides.q : activeQuery;
    const page = overrides.pagina ?? 1;
    if (cat) sp.set('categoria', cat);
    if (q) sp.set('q', q);
    if (page > 1) sp.set('pagina', String(page));
    const qs = sp.toString();
    return qs ? `/blog?${qs}` : '/blog';
  };

  return (
    <>
      <Header />
      <main id="main">
        <section className="page-hero">
          <div className="container">
            <Breadcrumb
              items={[
                { label: 'Início', href: '/' },
                { label: 'Blog' },
              ]}
            />
            <h1>Blog e orientações</h1>
            <p className="page-hero__lead">
              Conteúdos informativos escritos em linguagem direta para ajudar tutores a reconhecer
              sinais de alerta e preparar a consulta.
            </p>
          </div>
        </section>

        <section className="section section--tinted">
          <div className="container">
            <div className="blog-filters">
              <nav className="blog-categories" aria-label="Filtrar por categoria">
                <Link
                  href={buildHref({ categoria: '', pagina: 1 })}
                  aria-current={!activeCategory ? 'true' : undefined}
                >
                  Todos
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={buildHref({ categoria: cat.slug, pagina: 1 })}
                    aria-current={activeCategory === cat.slug ? 'true' : undefined}
                  >
                    {cat.name}
                  </Link>
                ))}
              </nav>

              <form className="blog-search" action="/blog" method="get" role="search">
                {activeCategory ? (
                  <input type="hidden" name="categoria" value={activeCategory} />
                ) : null}
                <label className="visually-hidden" htmlFor="blog-search-input">
                  Buscar artigos
                </label>
                <input
                  id="blog-search-input"
                  name="q"
                  type="search"
                  defaultValue={activeQuery}
                  placeholder="Buscar por tema ou sintoma..."
                  maxLength={120}
                />
                <button className="button button--primary button--plain" type="submit">
                  Buscar
                </button>
              </form>
            </div>

            {result.items.length === 0 ? (
              <div className="empty-state">
                <h2>Nenhum artigo encontrado</h2>
                <p>Tente remover o filtro ou buscar por outra palavra-chave.</p>
                <Link className="button button--ghost button--plain" href="/blog">
                  Limpar filtros
                </Link>
              </div>
            ) : (
              <>
                <div className="blog-grid">
                  {result.items.map((post) => (
                    <Link key={post.slug} className="post-card" href={`/blog/${post.slug}`}>
                      {post.coverImageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          className="post-card__media"
                          src={post.coverImageUrl}
                          width={1200}
                          height={750}
                          loading="lazy"
                          decoding="async"
                          alt={post.coverImageAlt || post.title}
                        />
                      ) : null}
                      <div className="post-card__body">
                        <div className="post-card__meta">
                          <span className="pill">{post.categoryName}</span>
                          <span>{post.readingTimeMin} min de leitura</span>
                          <span>{formatDate(post.publishedAt)}</span>
                        </div>
                        <h2>{post.title}</h2>
                        <p>{post.excerpt}</p>
                        <span className="post-card__cta">Ler artigo →</span>
                      </div>
                    </Link>
                  ))}
                </div>

                {result.totalPages > 1 ? (
                  <nav className="pagination" aria-label="Paginação do blog">
                    {result.page > 1 ? (
                      <Link
                        className="button button--ghost button--plain"
                        href={buildHref({ pagina: result.page - 1 })}
                      >
                        ← Anterior
                      </Link>
                    ) : null}
                    <span className="pill pill--neutral">
                      Página {result.page} de {result.totalPages}
                    </span>
                    {result.page < result.totalPages ? (
                      <Link
                        className="button button--ghost button--plain"
                        href={buildHref({ pagina: result.page + 1 })}
                      >
                        Próxima →
                      </Link>
                    ) : null}
                  </nav>
                ) : null}
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
