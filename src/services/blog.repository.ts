import { BLOG_CATEGORIES_SEED, type BlogCategory, type BlogPostDTO } from '@/data/blog-seed';
import { isSupabaseConfigured } from '@/lib/env';
import { ConflictError, NotFoundError } from '@/lib/errors';
import { logger } from '@/lib/logger';
import { estimateReadingTime } from '@/lib/blog/markdown';
import type { CreatePostInput, ListPostsQuery, UpdatePostInput } from '@/lib/blog/schemas';
import { getCrmvLabel, SITE_CONFIG } from '@/lib/site-config';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import {
  filterSeedPosts,
  findSeedPostBySlug,
  POST_COLUMNS,
  toPostDto,
  type DbPostRow,
  type PaginatedPosts,
} from '@/services/blog.mapper';

export type { PaginatedPosts } from '@/services/blog.mapper';

export async function listCategoriesRepo(): Promise<BlogCategory[]> {
  if (!isSupabaseConfigured()) {
    return [...BLOG_CATEGORIES_SEED];
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from('blog_categories')
      .select('slug, name, description')
      .is('deleted_at', null)
      .order('name', { ascending: true });

    if (error || !data || data.length === 0) {
      return [...BLOG_CATEGORIES_SEED];
    }

    return data as BlogCategory[];
  } catch {
    return [...BLOG_CATEGORIES_SEED];
  }
}

export async function listPublicPostsRepo(query: ListPostsQuery): Promise<PaginatedPosts> {
  if (!isSupabaseConfigured()) {
    return filterSeedPosts(query);
  }

  try {
    const supabase = await createSupabaseServerClient();
    const categories = await listCategoriesRepo();
    const from = (query.pagina - 1) * query.limite;
    const to = from + query.limite - 1;

    let dbQuery = supabase
      .from('blog_posts')
      .select(POST_COLUMNS, { count: 'exact' })
      .eq('status', 'published')
      .is('deleted_at', null)
      .order('published_at', { ascending: false })
      .range(from, to);

    if (query.categoria) {
      dbQuery = dbQuery.eq('category_slug', query.categoria);
    }

    if (query.q) {
      const safeTerm = query.q.replace(/[%_,()]/g, '').trim();
      if (safeTerm) {
        dbQuery = dbQuery.or(`title.ilike.%${safeTerm}%,excerpt.ilike.%${safeTerm}%`);
      }
    }

    const { data, error, count } = await dbQuery;
    if (error) {
      logger.warn('Falha ao consultar blog_posts no Supabase; usando fallback seed', {
        action: 'listPublicPostsRepo',
        code: error.code,
      });
      return filterSeedPosts(query);
    }

    const total = count ?? 0;
    return {
      items: (data as DbPostRow[]).map((row) => toPostDto(row, categories)),
      total,
      page: query.pagina,
      limit: query.limite,
      totalPages: Math.max(1, Math.ceil(total / query.limite)),
      source: 'database',
    };
  } catch {
    return filterSeedPosts(query);
  }
}

export async function getPublicPostBySlugRepo(slug: string): Promise<BlogPostDTO | null> {
  if (!isSupabaseConfigured()) {
    return findSeedPostBySlug(slug);
  }

  try {
    const supabase = await createSupabaseServerClient();
    const categories = await listCategoriesRepo();
    const { data, error } = await supabase
      .from('blog_posts')
      .select(POST_COLUMNS)
      .eq('slug', slug)
      .eq('status', 'published')
      .is('deleted_at', null)
      .maybeSingle();

    if (error || !data) {
      return findSeedPostBySlug(slug);
    }

    return toPostDto(data as DbPostRow, categories);
  } catch {
    return findSeedPostBySlug(slug);
  }
}

export async function listAdminPostsRepo(query: ListPostsQuery): Promise<PaginatedPosts> {
  const supabase = await createSupabaseServerClient();
  const categories = await listCategoriesRepo();
  const from = (query.pagina - 1) * query.limite;
  const to = from + query.limite - 1;

  let dbQuery = supabase
    .from('blog_posts')
    .select(POST_COLUMNS, { count: 'exact' })
    .is('deleted_at', null)
    .order('updated_at', { ascending: false })
    .range(from, to);

  if (query.status) dbQuery = dbQuery.eq('status', query.status);
  if (query.categoria) dbQuery = dbQuery.eq('category_slug', query.categoria);
  if (query.q) {
    const safeTerm = query.q.replace(/[%_,()]/g, '').trim();
    if (safeTerm) {
      dbQuery = dbQuery.or(`title.ilike.%${safeTerm}%,slug.ilike.%${safeTerm}%`);
    }
  }

  const { data, error, count } = await dbQuery;
  if (error) throw error;

  const total = count ?? 0;
  return {
    items: (data as DbPostRow[]).map((row) => toPostDto(row, categories)),
    total,
    page: query.pagina,
    limit: query.limite,
    totalPages: Math.max(1, Math.ceil(total / query.limite)),
    source: 'database',
  };
}

export async function getAdminPostByIdRepo(id: string): Promise<BlogPostDTO> {
  const supabase = await createSupabaseServerClient();
  const categories = await listCategoriesRepo();
  const { data, error } = await supabase
    .from('blog_posts')
    .select(POST_COLUMNS)
    .eq('id', id)
    .is('deleted_at', null)
    .maybeSingle();

  if (error) throw error;
  if (!data) throw new NotFoundError('Artigo não encontrado.');
  return toPostDto(data as DbPostRow, categories);
}

export async function createPostRepo(
  input: CreatePostInput,
  actorId: string,
  requestId: string,
): Promise<BlogPostDTO> {
  const supabase = await createSupabaseServerClient();
  const categories = await listCategoriesRepo();
  const readingTimeMin = estimateReadingTime(input.contentMd);
  const publishedAt = input.status === 'published' ? new Date().toISOString() : null;

  const { data, error } = await supabase
    .from('blog_posts')
    .insert({
      title: input.title,
      slug: input.slug,
      excerpt: input.excerpt,
      content_md: input.contentMd,
      category_slug: input.categorySlug,
      cover_image_url: input.coverImageUrl,
      cover_image_alt: input.coverImageAlt,
      seo_title: input.seoTitle,
      seo_description: input.seoDescription,
      author_name: SITE_CONFIG.brandName,
      author_crmv: getCrmvLabel(),
      status: input.status,
      reading_time_min: readingTimeMin,
      published_at: publishedAt,
      created_by: actorId,
      updated_by: actorId,
    })
    .select(POST_COLUMNS)
    .single();

  if (error) {
    if (error.code === '23505') {
      throw new ConflictError('Já existe um artigo usando este slug. Escolha outro endereço.');
    }
    throw error;
  }

  const created = toPostDto(data as DbPostRow, categories);
  await supabase.from('audit_logs').insert({
    actor_id: actorId,
    action: 'blog_post.created',
    resource_type: 'blog_post',
    resource_id: created.id,
    request_id: requestId,
    metadata: { status: created.status, slug: created.slug },
  });

  return created;
}

export async function updatePostRepo(
  id: string,
  input: UpdatePostInput,
  actorId: string,
  requestId: string,
): Promise<BlogPostDTO> {
  const supabase = await createSupabaseServerClient();
  const categories = await listCategoriesRepo();
  const existing = await getAdminPostByIdRepo(id);

  /* Allowlist explícita para prevenir mass assignment. */
  const patch: Record<string, unknown> = { updated_by: actorId };
  if (input.title !== undefined) patch.title = input.title;
  if (input.slug !== undefined) patch.slug = input.slug;
  if (input.excerpt !== undefined) patch.excerpt = input.excerpt;
  if (input.contentMd !== undefined) {
    patch.content_md = input.contentMd;
    patch.reading_time_min = estimateReadingTime(input.contentMd);
  }
  if (input.categorySlug !== undefined) patch.category_slug = input.categorySlug;
  if (input.coverImageUrl !== undefined) patch.cover_image_url = input.coverImageUrl;
  if (input.coverImageAlt !== undefined) patch.cover_image_alt = input.coverImageAlt;
  if (input.seoTitle !== undefined) patch.seo_title = input.seoTitle;
  if (input.seoDescription !== undefined) patch.seo_description = input.seoDescription;
  if (input.status !== undefined) {
    patch.status = input.status;
    if (input.status === 'published' && !existing.publishedAt) {
      patch.published_at = new Date().toISOString();
    }
  }

  const { data, error } = await supabase
    .from('blog_posts')
    .update(patch)
    .eq('id', id)
    .is('deleted_at', null)
    .select(POST_COLUMNS)
    .single();

  if (error) {
    if (error.code === '23505') {
      throw new ConflictError('Já existe outro artigo usando este slug.');
    }
    throw error;
  }

  const updated = toPostDto(data as DbPostRow, categories);
  await supabase.from('audit_logs').insert({
    actor_id: actorId,
    action: 'blog_post.updated',
    resource_type: 'blog_post',
    resource_id: updated.id,
    request_id: requestId,
    metadata: { status: updated.status, fields: Object.keys(input) },
  });

  return updated;
}

export async function softDeletePostRepo(
  id: string,
  actorId: string,
  requestId: string,
): Promise<void> {
  const supabase = await createSupabaseServerClient();
  const existing = await getAdminPostByIdRepo(id);

  const { error } = await supabase
    .from('blog_posts')
    .update({
      deleted_at: new Date().toISOString(),
      status: 'archived',
      updated_by: actorId,
    })
    .eq('id', id)
    .is('deleted_at', null);

  if (error) throw error;

  await supabase.from('audit_logs').insert({
    actor_id: actorId,
    action: 'blog_post.deleted',
    resource_type: 'blog_post',
    resource_id: existing.id,
    request_id: requestId,
    metadata: { slug: existing.slug },
  });
}
