import Link from 'next/link';
import { redirect } from 'next/navigation';
import { isSupabaseConfigured } from '@/lib/env';
import { requireAdmin } from '@/lib/supabase/auth';
import { getAdminBlogPosts } from '@/services/blog.service';
import { AdminTopbar } from '@/components/admin/AdminTopbar';
import { AdminPostsTable } from '@/components/admin/AdminPostsTable';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  if (!isSupabaseConfigured()) {
    redirect('/admin/login');
  }

  let adminEmail: string | null = null;
  try {
    const admin = await requireAdmin();
    adminEmail = admin.email;
  } catch {
    redirect('/admin/login');
  }

  const result = await getAdminBlogPosts({ pagina: 1, limite: 24 });
  const counts = result.items.reduce(
    (acc, post) => {
      acc[post.status] += 1;
      return acc;
    },
    { published: 0, review: 0, draft: 0, archived: 0 },
  );

  return (
    <>
      <AdminTopbar email={adminEmail} />
      <main id="main" className="admin-main">
        <div className="admin-header">
          <div>
            <h1>Artigos do Blog</h1>
            <p style={{ color: 'var(--ink-600)', fontSize: 'var(--fs-sm)' }}>
              Crie, revise e publique conteúdos educativos com validação automática de segurança.
            </p>
          </div>
          <Link className="button button--primary button--plain" href="/admin/artigos/novo">
            + Novo artigo
          </Link>
        </div>

        <div className="admin-stats">
          <div className="stat-card">
            <span className="stat-card__label">Publicados</span>
            <span className="stat-card__value">{counts.published}</span>
          </div>
          <div className="stat-card">
            <span className="stat-card__label">Em revisão</span>
            <span className="stat-card__value">{counts.review}</span>
          </div>
          <div className="stat-card">
            <span className="stat-card__label">Rascunhos</span>
            <span className="stat-card__value">{counts.draft}</span>
          </div>
          <div className="stat-card">
            <span className="stat-card__label">Total visível</span>
            <span className="stat-card__value">{result.total}</span>
          </div>
        </div>

        <AdminPostsTable initialItems={result.items} />
      </main>
    </>
  );
}
