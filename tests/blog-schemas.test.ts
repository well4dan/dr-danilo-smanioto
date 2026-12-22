import { describe, expect, it } from 'vitest';
import { createPostSchema, listPostsQuerySchema, slugifyTitle, updatePostSchema } from '@/lib/blog/schemas';

describe('blog schemas (Zod strict)', () => {
  it('aceita criação válida de artigo', () => {
    const result = createPostSchema.safeParse({
      title: 'Hérnia de disco em cães',
      slug: 'hernia-de-disco-em-caes',
      excerpt: 'Entenda os sinais iniciais e quando procurar avaliação neurológica.',
      contentMd: 'Texto informativo com mais de cinquenta caracteres para validar corretamente o conteúdo do artigo.',
      categorySlug: 'coluna-e-hernia-de-disco',
      coverImageUrl: '/img/sinal-andar.webp',
      coverImageAlt: 'Cão dachshund apoiado nas patas dianteiras',
      status: 'draft',
    });
    expect(result.success).toBe(true);
  });

  it('bloqueia mass assignment (campos desconhecidos rejeitados)', () => {
    const result = createPostSchema.safeParse({
      title: 'Artigo de teste seguro',
      slug: 'artigo-de-teste-seguro',
      excerpt: 'Resumo com comprimento suficiente para validação.',
      contentMd: 'Conteúdo com tamanho suficiente para passar pela validação mínima do schema Zod.',
      categorySlug: 'sinais-de-alerta',
      isAdmin: true,
      created_by: 'forged-user',
    });
    expect(result.success).toBe(false);
  });

  it('exige alt text quando há imagem de capa', () => {
    const result = createPostSchema.safeParse({
      title: 'Artigo com imagem sem alt',
      slug: 'artigo-com-imagem-sem-alt',
      excerpt: 'Resumo válido com mais de vinte caracteres aqui.',
      contentMd: 'Conteúdo com tamanho suficiente para passar pela validação mínima do schema Zod.',
      categorySlug: 'sinais-de-alerta',
      coverImageUrl: '/img/sinal-andar.webp',
      coverImageAlt: '',
    });
    expect(result.success).toBe(false);
  });

  it('rejeita URLs perigosas na capa', () => {
    const result = updatePostSchema.safeParse({
      coverImageUrl: 'javascript:alert(1)',
    });
    expect(result.success).toBe(false);
  });

  it('normaliza slug removendo acentos e símbolos', () => {
    expect(slugifyTitle('Convulsão em Cães: O que Fazer?')).toBe('convulsao-em-caes-o-que-fazer');
  });

  it('aplica paginação segura no query schema', () => {
    const parsed = listPostsQuerySchema.parse({ pagina: '2', limite: '12' });
    expect(parsed.pagina).toBe(2);
    expect(parsed.limite).toBe(12);

    const overflow = listPostsQuerySchema.safeParse({ limite: '999' });
    expect(overflow.success).toBe(false);
  });
});
