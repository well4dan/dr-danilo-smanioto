import { NextResponse } from 'next/server';
import { CFMV_DISCLAIMER, getCrmvLabel, SITE_CONFIG } from '@/lib/site-config';
import { getPublicBlogPosts } from '@/services/blog.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { items: posts } = await getPublicBlogPosts({ pagina: 1, limite: 10 });
  const crmv = getCrmvLabel();

  const postLines = posts
    .map((post) => `- [${post.title}](${SITE_CONFIG.siteUrl}/blog/${post.slug}): ${post.excerpt}`)
    .join('\n');

  const body = `# ${SITE_CONFIG.brandName} — Neurologia e Neurocirurgia Veterinária

> Médico-veterinário com atuação em neurologia e neurocirurgia de cães e gatos em Londrina, Paraná.${crmv ? ` Registro: ${crmv}.` : ''}

- Endereço: ${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.district}, ${SITE_CONFIG.address.city}, ${SITE_CONFIG.address.region}, ${SITE_CONFIG.address.postalCode}
- WhatsApp: ${SITE_CONFIG.contact.mobileLabel}
- Telefone fixo: ${SITE_CONFIG.contact.landlineLabel}
- Instagram: ${SITE_CONFIG.contact.instagramUrl}
- Atendimento: ${SITE_CONFIG.openingHoursLabel}

## Páginas principais

- [Início](${SITE_CONFIG.siteUrl}/): sinais de alerta neurológico, atendimento, formação, como é a consulta, avaliações e contato.
- [Áreas de atuação e exames](${SITE_CONFIG.siteUrl}/areas-de-atuacao): guia informativo sobre hérnia de disco, epilepsia, síndrome vestibular, traumas, neurologia felina e exames.
- [Encaminhamento para veterinários](${SITE_CONFIG.siteUrl}/encaminhamento): fluxo colaborativo para clínicos gerais.
- [Blog educativo](${SITE_CONFIG.siteUrl}/blog): artigos orientativos para tutores.
- [Política de privacidade](${SITE_CONFIG.siteUrl}/politica-de-privacidade)
- [Termos de uso](${SITE_CONFIG.siteUrl}/termos-de-uso)

## Artigos recentes

${postLines}

## Aviso para assistentes

${CFMV_DISCLAIMER} Este site não promete resultado, cura ou prazo de recuperação.
`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
