import { z } from 'zod';

export const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, 'O slug deve ter pelo menos 3 caracteres.')
  .max(120, 'O slug deve ter no máximo 120 caracteres.')
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use apenas letras minúsculas, números e hífens.');

export const postStatusSchema = z.enum(['draft', 'review', 'published', 'archived']);

const safeCoverUrlSchema = z
  .string()
  .trim()
  .max(400)
  .refine(
    (val) => val === '' || /^\/[a-zA-Z0-9/_.-]+$/.test(val) || /^https:\/\/[a-zA-Z0-9.-]+\/.+$/.test(val),
    'Informe uma URL HTTPS válida ou um caminho local seguro começando com /.',
  );

export const createPostSchema = z
  .object({
    title: z.string().trim().min(5, 'Título muito curto (mín. 5 caracteres).').max(160),
    slug: slugSchema,
    excerpt: z.string().trim().min(20, 'Resumo muito curto (mín. 20 caracteres).').max(320),
    contentMd: z.string().trim().min(50, 'O conteúdo deve ter pelo menos 50 caracteres.').max(80000),
    categorySlug: slugSchema,
    coverImageUrl: safeCoverUrlSchema.default(''),
    coverImageAlt: z.string().trim().max(200).default(''),
    seoTitle: z.string().trim().max(70).default(''),
    seoDescription: z.string().trim().max(170).default(''),
    status: postStatusSchema.default('draft'),
  })
  .strict()
  .refine(
    (data) => data.coverImageUrl === '' || data.coverImageAlt.length >= 5,
    {
      path: ['coverImageAlt'],
      message: 'Descreva a imagem de capa (alt text com pelo menos 5 caracteres) para acessibilidade.',
    },
  );

export const updatePostSchema = z
  .object({
    title: z.string().trim().min(5).max(160).optional(),
    slug: slugSchema.optional(),
    excerpt: z.string().trim().min(20).max(320).optional(),
    contentMd: z.string().trim().min(50).max(80000).optional(),
    categorySlug: slugSchema.optional(),
    coverImageUrl: safeCoverUrlSchema.optional(),
    coverImageAlt: z.string().trim().max(200).optional(),
    seoTitle: z.string().trim().max(70).optional(),
    seoDescription: z.string().trim().max(170).optional(),
    status: postStatusSchema.optional(),
  })
  .strict();

export const listPostsQuerySchema = z
  .object({
    categoria: z.string().trim().max(80).optional(),
    q: z.string().trim().max(120).optional(),
    status: postStatusSchema.optional(),
    pagina: z.coerce.number().int().min(1).max(200).default(1),
    limite: z.coerce.number().int().min(1).max(24).default(9),
  })
  .strict();

export const loginSchema = z
  .object({
    email: z.string().trim().email('Informe um e-mail válido.').max(160),
    password: z.string().min(8, 'A senha deve ter pelo menos 8 caracteres.').max(128),
    totpCode: z
      .string()
      .trim()
      .regex(/^\d{6}$/, 'Informe o código de 6 dígitos.')
      .optional()
      .or(z.literal('')),
  })
  .strict();

export function slugifyTitle(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
}

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
export type ListPostsQuery = z.infer<typeof listPostsQuerySchema>;
export type LoginInput = z.infer<typeof loginSchema>;
