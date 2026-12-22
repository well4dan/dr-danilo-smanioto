import { redirect } from 'next/navigation';
import { isSupabaseConfigured } from '@/lib/env';
import { requireAdmin } from '@/lib/supabase/auth';
import { getBlogCategories } from '@/services/blog.service';
import { AdminTopbar } from '@/components/admin/AdminTopbar';
import { AdminPostEditor } from '@/components/admin/AdminPostEditor';

export const dynamic = 'force-dynamic';

export default async function AdminNewPostPage() {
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

  const categories = await getBlogCategories();

  return (
    <>
      <AdminTopbar email={adminEmail} />
      <main id="main" className="admin-main">
        <div className="admin-header">
          <div>
            <h1>Novo artigo</h1>
            <p style={{ color: 'var(--ink-600)', fontSize: 'var(--fs-sm)' }}>
              Redija em Markdown seguro. O HTML perigoso é automaticamente descartado na publicação.
            </p>
          </div>
        </div>
        <AdminPostEditor mode="create" categories={categories} />
      </main>
    </>
  );
}
