# Plano de Implementação v2 — Site Real + Blog Blindado (Dr. Danilo Smanioto)

**Perfis:** S3 + S2 (`site-blindado`) · P1 (`arquitetura-blindada`)  
**Branch:** `feat/producao-v2` (demo original preservado em `demo-v1`)

| # | Etapa | Status | Evidência / Critério Cumprido |
|---|---|---|---|
| 1 | Preservação Git, Base Next.js + Supabase, Segurança Web, CI/CD e Dossiê Inicial | ✅ Concluída | Tag/branch `demo-v1`, branch `feat/producao-v2`, migrações SQL/RLS, headers, CI e dossiê criados |
| 2 | Sistema de Design, Fontes Locais, Header/Footer Blindados e Correções Mobile | ✅ Concluída | Tokens WCAG AA, `z-index` (header 50 > menu 40), focus trap, 44px, `tel:` corrigido, CRMV estático e disclaimer CFMV |
| 3 | Otimização Real de Imagens (WebP/AVIF/JPG) e Scripts de Mídia | ✅ Concluída | 7 `sinal-*-600.webp` em `600×450`, AVIF gerado, 0 imagens ≥ 200 KB, 3 órfãos removidos, `docs/script-imagens.md` atualizado |
| 4 | Redesign da Home e Correção das Seções Existentes | ✅ Concluída | Hero split sem penalizar LCP, Sinais carrossel mobile + sticky desktop, seções modulares (`< 400` linhas) |
| 5 | Novas Páginas Clínicas, Legais e SEO S3 | ✅ Concluída | `/areas-de-atuacao`, `/encaminhamento`, `/politica-de-privacidade` (LGPD), `/termos-de-uso`, `/404`, sitemap/robots/RSS/llms |
| 6 | Blog Público + Painel Editorial Seguro (`/blog` e `/admin`) | ✅ Concluída | API v1 blindada, Zod `.strict()`, `sanitize-html`, upload por magic bytes, RBAC + MFA, `/admin` deny-by-default |
| 7 | Testes, Revisão Adversarial, Auditoria Numérica e Dossiê Final | ✅ Concluída | `typecheck` 0, `lint` 0, `vitest` 19/19, `npm audit` 0, `build` ok, smoke test HTTP ok, `docs/03-auditoria.md` e dossiê consolidados |

O acompanhamento completo para entrega ao cliente está em **`docs/DOSSIE-ENTREGA-CLIENTE.md`**.
