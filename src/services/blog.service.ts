import type { BlogCategory, BlogPostDTO } from '@/data/blog-seed';
import {
  createPostSchema,
  listPostsQuerySchema,
  updatePostSchema,
  type CreatePostInput,
  type ListPostsQuery,
  type UpdatePostInput,
} from '@/lib/blog/schemas';
import { ValidationError } from '@/lib/errors';
import {
  createPostRepo,
  getAdminPostByIdRepo,
  getPublicPostBySlugRepo,
  listAdminPostsRepo,
  listCategoriesRepo,
  listPublicPostsRepo,
  softDeletePostRepo,
  updatePostRepo,
  type PaginatedPosts,
} from '@/services/blog.repository';

function flattenZodErrors(error: { flatten: () => { fieldErrors: Record<string, string[] | undefined> } }) {
  const raw = error.flatten().fieldErrors;
  const out: Record<string, string[]> = {};
  for (const [key, list] of Object.entries(raw)) {
    if (list && list.length > 0) {
      out[key] = list;
    }
  }
  return out;
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  return listCategoriesRepo();
}

export async function getPublicBlogPosts(rawQuery: Record<string, unknown> = {}): Promise<PaginatedPosts> {
  const parsed = listPostsQuerySchema.safeParse(rawQuery);
  if (!parsed.success) {
    return listPublicPostsRepo({ pagina: 1, limite: 9 });
  }
  return listPublicPostsRepo(parsed.data);
}

export async function getPublicBlogPostBySlug(slug: string): Promise<BlogPostDTO | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 120) {
    return null;
  }
  return getPublicPostBySlugRepo(slug);
}

export async function getRelatedBlogPosts(currentSlug: string, categorySlug: string): Promise<BlogPostDTO[]> {
  const sameCategory = await listPublicPostsRepo({ categoria: categorySlug, pagina: 1, limite: 4 });
  const related = sameCategory.items.filter((post) => post.slug !== currentSlug);
  if (related.length >= 2) {
    return related.slice(0, 2);
  }
  const latest = await listPublicPostsRepo({ pagina: 1, limite: 4 });
  for (const item of latest.items) {
    if (item.slug !== currentSlug && !related.some((r) => r.slug === item.slug)) {
      related.push(item);
    }
    if (related.length >= 2) break;
  }
  return related;
}

export async function getAdminBlogPosts(rawQuery: Record<string, unknown>): Promise<PaginatedPosts> {
  const parsed = listPostsQuerySchema.safeParse(rawQuery);
  if (!parsed.success) {
    throw new ValidationError('Parâmetros de filtro inválidos.', flattenZodErrors(parsed.error));
  }
  const query: ListPostsQuery = parsed.data;
  return listAdminPostsRepo(query);
}

export async function getAdminBlogPostById(id: string): Promise<BlogPostDTO> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    throw new ValidationError('Identificador de artigo inválido.');
  }
  return getAdminPostByIdRepo(id);
}

export async function createBlogPost(
  rawBody: unknown,
  actorId: string,
  requestId: string,
): Promise<BlogPostDTO> {
  const parsed = createPostSchema.safeParse(rawBody);
  if (!parsed.success) {
    throw new ValidationError('Verifique os campos destacados do artigo.', flattenZodErrors(parsed.error));
  }
  const input: CreatePostInput = parsed.data;
  return createPostRepo(input, actorId, requestId);
}

export async function updateBlogPost(
  id: string,
  rawBody: unknown,
  actorId: string,
  requestId: string,
): Promise<BlogPostDTO> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    throw new ValidationError('Identificador de artigo inválido.');
  }
  const parsed = updatePostSchema.safeParse(rawBody);
  if (!parsed.success) {
    throw new ValidationError('Verifique os campos alterados do artigo.', flattenZodErrors(parsed.error));
  }
  const input: UpdatePostInput = parsed.data;
  return updatePostRepo(id, input, actorId, requestId);
}

export async function deleteBlogPost(id: string, actorId: string, requestId: string): Promise<void> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    throw new ValidationError('Identificador de artigo inválido.');
  }
  await softDeletePostRepo(id, actorId, requestId);
}
