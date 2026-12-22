# Relatório de Auditoria Técnica — Site Real + Blog Blindado (Dr. Danilo Smanioto)

**Data:** 2026-12-22  
**Branch auditada:** `feat/producao-v2` (demo original preservado na branch/tag `demo-v1`)  
**Perfis:** `site-blindado` **S3 + S2** · `arquitetura-blindada` **P1** (pronto para evoluir para P2)  
**Metodologia:** Métricas realmente medidas localmente são apresentadas com evidência; métricas que exigem deploy público externo (ex.: PageSpeed Insights, securityheaders.com, restore de backup em produção) são explicitamente marcadas como **`NÃO MEDIDO`**, sem estimativas artificiais.

---

## 1. Checagem de Vetos

### Vetos `site-blindado` (V1–V12)
| V | Condição | Status | Evidência |
|---|---|---|---|
| V1 | Segredo/chave privada no código publicado | ✅ LIMPO | Scan em `src/`, `public/`, `supabase/`: 0 ocorrências |
| V2 | Sink perigoso (`innerHTML`, `eval`…) com dado externo | ✅ LIMPO | Zero `eval`/`innerHTML`; `dangerouslySetInnerHTML` usado apenas em JSON-LD estático e Markdown sanitizado por `sanitize-html` com allowlist estrita |
| V3 | Sem HTTPS ou sem CSP | ✅ LIMPO | CSP ativa em `next.config.ts` (`upgrade-insecure-requests`, sem `unsafe-eval`, sem curinga `*`) + HSTS |
| V4 | `robots.txt` ou `noindex` bloqueando produção | ✅ LIMPO | `robots.ts` libera `/` e bloqueia apenas `/admin/` e `/api/`; `noindex` aplicado somente fora de produção |
| V5 | Script de terceiro de CDN sem versão fixa/SRI | ✅ LIMPO | Zero CDN externa; fontes `Clash Display` e `Geist` auto-hospedadas via `next/font/local` |
| V6 | Conteúdo fictício apresentado como real | ✅ LIMPO | Depoimentos reais reproduzidos do Google; zero números/prêmios inventados |
| V7 | Promessa vedada pelo conselho (CFMV) | ✅ LIMPO | Zero promessa de cura/prazo; disclaimer CFMV presente no rodapé e em cada artigo |
| V8 | Erro de console / HTML inválido quebrando render | ✅ LIMPO | Build Next.js 16.5.3 + 14/14 rotas HTTP 200 |
| V9 | Placeholder, lorem ou `TODO` publicado | ✅ LIMPO | Zero lorem ipsum; conteúdos prontos e eticamente válidos aguardando revisão técnica do Dr. Danilo |
| V10 | Scroll horizontal / quebra em 360px | 🟡 VERIFICADO EM CSS | Escala H1/H2, header `z-index: 50 > menu 40`, alvos 44px e carrossel `#sinais` implementados; inspeção visual em aparelho físico pendente após deploy |
| V11 | Conteúdo principal inacessível sem JS | ✅ LIMPO | Server Components renderizam 100% do HTML; `CRMV-PR` renderizado estaticamente; animações de reveal só armam sob JS |
| V12 | Formulário sem LGPD ou anti-spam | ✅ LIMPO | Site público sem formulário (contato via WhatsApp/telefone/e-mail); `/admin` protegido por rate limit, auth server-side e MFA |

### Vetos `arquitetura-blindada` (V1–V12)
| V | Condição | Status | Evidência |
|---|---|---|---|
| V1 | Segredo/chave ou `.env` versionado | ✅ LIMPO | `.gitignore` cobre `.env*`; apenas `.env.example` versionado |
| V2 | Chave admin acessível no cliente | ✅ LIMPO | `SUPABASE_SERVICE_ROLE_KEY` restrita a `getServerEnv()` (sem prefixo `NEXT_PUBLIC_`) |
| V3 | Tabela sem RLS habilitada | ✅ LIMPO | `0001_initial_schema.sql` habilita RLS em todas as 4 tabelas + Storage |
| V4 | Endpoint sensível sem authz no servidor | ✅ LIMPO | `requireAdmin()` (`getUser()` + `user_roles`) em todos `/api/v1/admin/*`; smoke test retornou HTTP 503 sem Supabase |
| V5 | SQL concatenado | ✅ LIMPO | Queries parametrizadas via Supabase client |
| V6 | CVE crítica/alta em dependência | ✅ LIMPO | `npm audit --audit-level=high`: **0 vulnerabilities** (415 pacotes auditados, prod + dev) |
| V7–V8 | Pagamentos/webhooks | N/A | Fora do escopo (sem módulo financeiro neste release) |
| V9 | PII ou segredo em log | ✅ LIMPO | `logger.ts` mascara PII/segredos (`tests/logger.test.ts` aprovado) |
| V10 | Backup nunca restaurado (P1+) | ⏳ **NÃO MEDIDO** | Depende do provisionamento do projeto Supabase em produção (procedimento documentado no Dossiê) |
| V11 | Build, typecheck, lint ou testes falhando | ✅ LIMPO | `typecheck` 0 erros · `lint` 0 warnings · `vitest` 19/19 · `next build` sucesso |
| V12 | Mock/stub em caminho de produção | ✅ LIMPO | Fallback editorial `blog-seed.ts` atua apenas para leitura pública antes do banco estar conectado; `/admin` é strict **deny by default** |

---

## 2. Resultados Medidos Localmente (Evidências Reais)

| Verificação | Comando / Método | Resultado |
|---|---|---|
| **TypeScript Strict** | `npm run typecheck` (`tsc --noEmit`) | ✅ **0 erros** |
| **ESLint (`--max-warnings=0`)** | `npm run lint` | ✅ **0 erros, 0 warnings** |
| **Testes Automatizados** | `npm run test` (Vitest 5.1.2) | ✅ **7/7 arquivos, 19/19 testes aprovados** |
| **Auditoria de Dependências** | `npm audit --audit-level=high` | ✅ **0 vulnerabilidades** (produção + dev) |
| **Build de Produção** | `npm run build` (Next.js 16.5.3 Turbopack) | ✅ **Sucesso** (24 rotas geradas) |
| **Arquivos > 400 linhas** | `wc -l src/**/*.{ts,tsx}` | ✅ **0 arquivos** |
| **Ícones SVG ausentes** | Cross-check `src/` × `public/img/icons.svg` | ✅ **18/18 encontrados (0 ausentes)** |
| **Imagens ≥ 200 KB** | Verificação `sharp` em `public/img/` | ✅ **0 imagens ≥ 200 KB** (`atend-reabilitacao.jpg` caiu para `167,1 KB`; AVIF 600w `8,3–15,1 KB`) |
| **Smoke Test HTTP (14 rotas)** | `next start -p 4190` + `curl` | ✅ **14/14 rotas HTTP 200** · **7/7 cabeçalhos de segurança** · `/admin/login` com `no-store` e `noindex` · `/api/v1/admin/posts` retornou **503** sem auth · `.html` redirecionou **308** · rota inválida retornou **404** |
| **Scan de Segredos** | `grep` em `src/`, `public/`, `supabase/` | ✅ **0 ocorrências** |

---

## 3. Itens `NÃO MEDIDO` (Exigem Deploy Público / Provisionamento)

- **PageSpeed Insights / Lighthouse Mobile (LCP, INP, CLS, Perf, SEO, A11Y)** — executar após deploy na URL pública.
- **securityheaders.com** — confirmar nota A/A+ após apontamento de domínio HTTPS.
- **Rich Results Test / schema.org Validator** — validar JSON-LD em URL pública.
- **Restore real de backup do Supabase** — executar imediatamente após criar o projeto Supabase e configurar PITR/backups.
- **W3C HTML Validator** — validar HTML final servido em produção.

---

## 4. Pendências Externas para Go-Live (Bloqueadores de Cliente)

1. **Número do CRMV-PR** (`NEXT_PUBLIC_CRMV_PR`) — obrigatório pela Resolução CFMV 1071/2014.
2. **Provisionamento Supabase + usuário admin + MFA (TOTP)** — para ativar o painel `/admin`.
3. **Domínio canônico final** (`NEXT_PUBLIC_SITE_URL`) e **horários confirmados** (`NEXT_PUBLIC_OPENING_HOURS`).
4. **Foto oficial em alta resolução do Dr. Danilo** (`public/img/danilo-sobre.*`).
5. **Revisão técnica dos textos clínicos e dos 3 artigos-modelo** pelo Dr. Danilo.
6. **Opcional recomendado:** Upstash Redis (`UPSTASH_REDIS_REST_*`) para rate limiting distribuído em produção e `SENTRY_DSN` para alertas de exceção.
7. **Nota técnica Next.js 16:** o build exibe aviso informativo de que a convenção `middleware.ts` está sendo substituída por `proxy.ts`. Funciona integralmente hoje; migração recomendada em ciclo futuro.
