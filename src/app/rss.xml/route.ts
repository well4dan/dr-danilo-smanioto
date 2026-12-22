import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';
import { getPublicBlogPosts } from '@/services/blog.service';

export const dynamic = 'force-dynamic';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const { items: posts } = await getPublicBlogPosts({ pagina: 1, limite: 24 });

  const itemsXml = posts
    .map((post) => {
      const link = `${SITE_CONFIG.siteUrl}/blog/${post.slug}`;
      const pubDate = post.publishedAt
        ? new Date(post.publishedAt).toUTCString()
        : new Date(post.updatedAt).toUTCString();

      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(post.excerpt)}</description>
      <category>${escapeXml(post.categoryName)}</category>
      <pubDate>${escapeXml(pubDate)}</pubDate>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE_CONFIG.brandName} — Blog de Neurologia Veterinária`)}</title>
    <link>${escapeXml(`${SITE_CONFIG.siteUrl}/blog`)}</link>
    <description>Artigos informativos sobre neurologia e neurocirurgia de cães e gatos.</description>
    <language>pt-BR</language>
    <atom:link href="${escapeXml(`${SITE_CONFIG.siteUrl}/rss.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
