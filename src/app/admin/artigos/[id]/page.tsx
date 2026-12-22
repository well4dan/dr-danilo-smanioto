import { notFound, redirect } from 'next/navigation';
import { isSupabaseConfigured } from '@/lib/env';
import { requireAdmin } from '@/lib/supabase/auth';
import { getAdminBlogPostById, getBlogCategories } from '@/services/blog.service';
import { AdminTopbar } from '@/components/admin/AdminTopbar';
import { AdminPostEditor } from '@/components/admin/AdminPostEditor';

export const dynamic = 'force-dynamic';

export default async function AdminEditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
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

  const { id } = await params;
  const [categories, post] = await Promise.all([
    getBlogCategories(),
    getAdminBlogPostById(id).catch(() => null),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <>
      <AdminTopbar email={adminEmail} />
      <main id="main" className="admin-main">
        <div className="admin-header">
          <div>
            <h1>Editar artigo</h1>
            <p style={{ color: 'var(--ink-600)', fontSize: 'var(--fs-sm)' }}>
              /blog/{post.slug}
            </p>
          </div>
        </div>
        <AdminPostEditor mode="edit" categories={categories} initialPost={post} />
      </main>
    </>
  );
}
