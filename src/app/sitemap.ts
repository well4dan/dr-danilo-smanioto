import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/site-config';
import { getPublicBlogPosts } from '@/services/blog.service';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const { items: posts } = await getPublicBlogPosts({ pagina: 1, limite: 24 });

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_CONFIG.siteUrl}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    {
      url: `${SITE_CONFIG.siteUrl}/areas-de-atuacao`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.siteUrl}/encaminhamento`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    { url: `${SITE_CONFIG.siteUrl}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    {
      url: `${SITE_CONFIG.siteUrl}/politica-de-privacidade`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_CONFIG.siteUrl}/termos-de-uso`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_CONFIG.siteUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt ? new Date(post.updatedAt) : now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...postRoutes];
}
