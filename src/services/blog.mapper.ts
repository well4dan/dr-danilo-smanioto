import { BLOG_POSTS_SEED, type BlogCategory, type BlogPostDTO } from '@/data/blog-seed';
import type { ListPostsQuery } from '@/lib/blog/schemas';
import { getCrmvLabel } from '@/lib/site-config';

export interface DbPostRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content_md: string;
  category_slug: string;
  cover_image_url: string;
  cover_image_alt: string;
  seo_title: string;
  seo_description: string;
  author_name: string;
  author_crmv: string;
  status: 'draft' | 'review' | 'published' | 'archived';
  reading_time_min: number;
  published_at: string | null;
  updated_at: string;
}

export interface PaginatedPosts {
  items: BlogPostDTO[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  source: 'database' | 'seed';
}

export const POST_COLUMNS =
  'id, slug, title, excerpt, content_md, category_slug, cover_image_url, cover_image_alt, seo_title, seo_description, author_name, author_crmv, status, reading_time_min, published_at, updated_at';

export function mapCategoryName(slug: string, categories: readonly BlogCategory[]): string {
  return categories.find((cat) => cat.slug === slug)?.name ?? slug;
}

export function toPostDto(row: DbPostRow, categories: readonly BlogCategory[]): BlogPostDTO {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    contentMd: row.content_md,
    categorySlug: row.category_slug,
    categoryName: mapCategoryName(row.category_slug, categories),
    coverImageUrl: row.cover_image_url,
    coverImageAlt: row.cover_image_alt,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    authorName: row.author_name,
    authorCrmv: row.author_crmv || getCrmvLabel(),
    status: row.status,
    readingTimeMin: row.reading_time_min,
    publishedAt: row.published_at,
    updatedAt: row.updated_at,
  };
}

export function findSeedPostBySlug(slug: string): BlogPostDTO | null {
  const seed = BLOG_POSTS_SEED.find((p) => p.slug === slug);
  return seed ? { ...seed, authorCrmv: seed.authorCrmv || getCrmvLabel() } : null;
}

export function filterSeedPosts(query: ListPostsQuery): PaginatedPosts {
  const term = query.q?.toLowerCase() ?? '';
  const filtered = BLOG_POSTS_SEED.filter((post) => {
    if (query.categoria && post.categorySlug !== query.categoria) return false;
    if (term) {
      const hay = `${post.title} ${post.excerpt} ${post.categoryName}`.toLowerCase();
      if (!hay.includes(term)) return false;
    }
    return true;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / query.limite));
  const page = Math.min(query.pagina, totalPages);
  const start = (page - 1) * query.limite;
  const crmv = getCrmvLabel();

  return {
    items: filtered.slice(start, start + query.limite).map((p) => ({
      ...p,
      authorCrmv: p.authorCrmv || crmv,
    })),
    total,
    page,
    limit: query.limite,
    totalPages,
    source: 'seed',
  };
}
