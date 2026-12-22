# Dr. Danilo Smanioto — Neurologia Veterinária

Plataforma institucional, clínica e editorial em **Next.js (App Router) + TypeScript strict + Supabase (Postgres com RLS, Auth/MFA e Storage)** para o atendimento em neurologia e neurocirurgia de cães e gatos em Londrina/PR.

> A versão demo estática original foi preservada na branch e tag `demo-v1`.

## Comandos principais

```bash
cp .env.example .env.local   # Configure suas variáveis locais
npm install                  # Instala dependências
npm run dev                  # Servidor de desenvolvimento
npm run typecheck            # Verificação TypeScript strict
npm run lint                 # ESLint (--max-warnings=0)
npm run test                 # Suíte de testes de segurança e domínio (Vitest)
npm run build                # Build de produção
npm run start                # Executa o build localmente
```

## Estrutura

- `src/app/` — Rotas públicas (`/`, `/areas-de-atuacao`, `/encaminhamento`, `/blog`, `/blog/[slug]`, `/politica-de-privacidade`, `/termos-de-uso`, `/sitemap.xml`, `/robots.txt`, `/rss.xml`, `/llms.txt`), painel editorial protegido (`/admin`) e API versionada (`/api/v1/*`, `/api/health`, `/api/ready`).
- `src/components/` — Layout (`Header`, `Footer`, `EmailLink`), seções da Home, UI base e painel administrativo.
- `src/data/` — Conteúdo estruturado (sinais, serviços, condições, exames, FAQ, depoimentos reais e artigos-modelo do blog).
- `src/lib/` — Env validation (Zod), `site-config.ts`, logger estruturado com redação de PII, rate limiter, sanitização Markdown, validação de upload por magic bytes e clientes Supabase.
- `src/services/` — Camada `service → repository` do blog.
- `src/styles/` — Tokens e CSS modular compartilhados entre site público e `/admin`.
- `supabase/` — Migrações SQL versionadas com RLS habilitada em todas as tabelas e `seed.sql`.
- `tests/` — Testes unitários e de segurança (Vitest).
- `docs/` — Arquitetura, plano, scripts de mídia, auditoria e **`docs/DOSSIE-ENTREGA-CLIENTE.md`**.
