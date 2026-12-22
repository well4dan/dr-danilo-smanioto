# Dossiê de Entrega ao Cliente — Site Dr. Danilo Smanioto

**Cliente:** Dr. Danilo Smanioto — Médico-Veterinário (Neurologia e Neurocirurgia Veterinária, Londrina/PR)  
**Repositório:** `https://github.com/well4dan/dr-danilo-smanioto.git`  
**Versão Demo Preservada:** branch e tag `demo-v1`  
**Branch de Produção:** `feat/producao-v2`  
**Protocolos Aplicados:** `site-blindado` (Perfil **S3 + S2**) · `arquitetura-blindada` (Perfil **P1**, pronto para evoluir para **P2**) · `high-end-visual-design` (Soft Structuralism) · `redesign-existing-projects`  
**Regulação Profissional:** CFMV / CRMV-PR (Resoluções CFMV nº 1.138/2016 e nº 1.071/2014) · LGPD (Lei nº 13.709/2018)  
**Data de Fechamento da Entrega:** 22/12/2026  
**Status:** ✅ **Pronto para revisão do cliente e provisionamento de produção (7/7 etapas concluídas)**

---

## 1. Sumário Executivo & Evolução (Demo → Produção)

O projeto nasceu como uma demonstração estática em HTML/CSS/JS puro (`demo-v1`), preservada intacta em sua própria branch e tag. A partir de uma auditoria técnica realizada por dois agentes especializados (UX/UI/Código e Segurança/Arquitetura), o site foi reestruturado como uma plataforma real de produção em **Next.js 16.5.3 (App Router) + React 19 + TypeScript strict + Supabase (Postgres com RLS, Auth/MFA e Storage)**.

### O que o cliente passa a ter
- **Site institucional completo e ultra-rápido**, totalmente responsivo do celular (360 px) ao desktop widescreen (1920 px).
- **Blog educativo completo (`/blog`)** com categorias, busca, paginação, sumário automático (TOC), revisão técnica do Dr. Danilo, aviso ético CFMV, feed RSS (`/rss.xml`), sitemap dinâmico (`/sitemap.xml`) e `/llms.txt`.
- **Painel editorial protegido (`/admin`)** para o próprio Dr. Danilo criar, editar, visualizar, arquivar e publicar artigos em Markdown seguro com upload validado de capas.
- **Páginas clínicas e institucionais completas:**
  - `/areas-de-atuacao` (8 condições neurológicas detalhadas + 4 modalidades de exames diagnósticos).
  - `/encaminhamento` (área exclusiva para médicos-veterinários clínicos gerais parceiros).
  - `/politica-de-privacidade` (LGPD completa e transparente) e `/termos-de-uso`.
  - `/404` personalizada e amigável.
- **Base preparada para crescimento futuro:** seções e arquivos de dados organizados em `src/data/` para inserção rápida do conteúdo técnico revisado do Dr. Danilo, além de infraestrutura já pronta para futura evolução para agendamento online/área do tutor (Perfil P2).

---

## 2. Diagnóstico Inicial da Versão Demo (Auditoria de 2 Agentes)

Antes de qualquer refatoração, dois agentes auditaram integralmente o `demo-v1`:

### Bloqueadores críticos encontrados e corrigidos
1. **Menu mobile impossível de fechar pelo `X`:** `.header` estava em `z-index: 20` enquanto `.menu` estava em `z-index: 40`. **Corrigido:** `--z-header: 50` > `--z-overlay: 40`, botão `X` sempre visível e focus trap real (`Tab`/`Shift+Tab`, `Escape`, `inert`).
2. **Telefone quebrado no rodapé:** `tel:+554399346705` (faltava um dígito `9`). **Corrigido:** centralizado em `SITE_CONFIG.contact.mobileTel = '+5543999346705'` (testado automaticamente em `tests/site-config.test.ts` e confirmado zero ocorrências do número antigo).
3. **CRMV-PR oculto por JavaScript:** dependia de `<span data-crmv hidden>` preenchido via JS. **Corrigido:** renderizado diretamente no HTML estático a partir de `NEXT_PUBLIC_CRMV_PR` em todas as páginas, no JSON-LD, nos artigos do blog e no `llms.txt`.
4. **Exposição de arquivos internos (`SEC-7`):** `README.md` e `/.git/` sem bloqueio uniforme. **Corrigido:** arquitetura Next.js serve apenas `public/` e rotas compiladas, nunca `docs/`, `supabase/` ou `.git/`.
5. **Conflito de URLs canônicas (`SEO-7`):** `cleanUrls: true` contra links/sitemap `.html`. **Corrigido:** 100% URLs limpas + redirect HTTP 308 permanente de `/politica-de-privacidade.html` → `/politica-de-privacidade`.

### Outras falhas corrigidas do Demo
- Hero desktop espremia a foto em `23.5rem` (376px) e animava `opacity: 0` (prejudicando LCP) → **novo Hero split equilibrado (`1.08fr / 0.92fr`) sem `opacity: 0` na imagem LCP**.
- Mobile 360px tinha H1 (`32px`) ≈ H2 (`31,2px`) → **escala corrigida para H1 `~38px` e H2 `~26px`**.
- Seção `#sinais` exigia 7 telas verticais de scroll sticky no celular e sofria salto de barra → **carrossel horizontal com scroll-snap e botões 44px no mobile; pilha sticky elegante no desktop**.
- Alvos de toque mobile `.burger` e `.header__cta` em `40px` → **elevados para `44px × 44px`**.
- `politica-de-privacidade.html` não tinha menu mobile → **Header/Footer unificados em todas as páginas**.
- Contraste `--accent-500` sobre `--surface-2` em `4,42:1` → **ajustado para `#13665C` (≥ 5,1:1 WCAG AA)**.
- Recuo esquerdo órfão em `#consulta` no desktop e alinhamento mobile da página `404` → **corrigidos**.
- Os 7 arquivos `sinal-*-600.webp` estavam em `1200×900` → **redimensionados de verdade para `600×450` + variantes `.avif`**.
- `atend-reabilitacao.jpg` tinha `212,9 KB` → **recomprimido para `167,1 KB` (0 imagens ≥ 200 KB)**.
- 3 imagens órfãs (`danilo-retrato.webp`, `danilo-retrato.jpg`, `hero-desktop.webp`) → **removidas**.
- 2 ícones ausentes detectados na revisão (`arrow-left`, `shield-check`) → **corrigidos (18/18 ícones presentes no sprite)**.

---

## 3. Camadas de Segurança, Privacidade e Conformidade

### 3.1 Matriz das 13 Camadas (`arquitetura-blindada` — Perfil P1)
| # | Camada | Implementação Realizada | Status |
|---|---|---|---|
| 1 | Frontend | Next.js App Router (Server Components por padrão), error boundaries (`error.tsx`, `admin/error.tsx`), loading skeletons (`blog/loading.tsx`, `admin/loading.tsx`), CSS modular compartilhado | ✅ Verificado |
| 2 | API e Backend | Endpoints `/api/v1/*`, arquitetura `route → service → repository`, DTOs explícitos, validação **Zod `.strict()`** (rejeita mass assignment), erros tipados sem stack trace | ✅ Verificado |
| 3 | Dados e Storage | Migração versionada `supabase/migrations/0001_initial_schema.sql` (+ `.down.sql`), FKs, constraints `CHECK`, soft delete (`deleted_at`), `audit_logs` imutável, bucket `blog-media` limitado a 5 MB e allowlist MIME | ✅ Pronto p/ deploy |
| 4 | Auth e Permissões | Supabase Auth + cookies `HttpOnly; Secure; SameSite=Lax`, RBAC em tabela `user_roles`, suporte a **MFA (TOTP)**, `requireAdmin()` via `getUser()` no servidor (**deny by default**), erro de login genérico (anti-enumeração) | ✅ Verificado (401/403/503) |
| 5 | Hosting e Deploy | `vercel.json` + `next.config.ts`, `X-Robots-Tag: noindex, nofollow` automático em preview/staging (`VERCEL_ENV !== 'production'`) | ✅ Verificado |
| 6 | Cloud e Compute | Validação de variáveis em runtime (`src/lib/env.ts`), `.env.example` limpo, `SUPABASE_SERVICE_ROLE_KEY` estritamente server-side | ✅ Verificado |
| 7 | CI/CD | `.github/workflows/ci.yml`: `npm ci` → `lint` → `typecheck` → `test` → `npm audit` → secret scan → `build` | ✅ Configurado |
| 8 | Segurança e RLS | RLS ativa em **todas as 4 tabelas e Storage**; **7 cabeçalhos HTTP**; `sanitize-html` com allowlist estrita anti-XSS; validação de upload por **magic bytes** (bloqueia SVG/HTML/JS disfarçados); zero CVEs em 415 pacotes | ✅ Verificado |
| 9 | Rate Limiting | `src/lib/rate-limit.ts` com Upstash Redis REST (sliding window em memória como fallback local) + HTTP `429` com `Retry-After` | ✅ Verificado |
| 10 | Cache e CDN | `/fonts/*` com `immutable` 1 ano; `/admin/*` e `/api/v1/admin/*` com `no-store, max-age=0` | ✅ Verificado |
| 11 | Escalabilidade | Stateless, paginação obrigatória (`LIMIT/range`), endpoints `/api/health` e `/api/ready` | ✅ Verificado |
| 12 | Logs e Observabilidade | `src/lib/logger.ts` em JSON estruturado com `x-request-id` e redação automática de PII/segredos (`password`, `token`, `email`, `cpf`, `service_role`) | ✅ Verificado |
| 13 | Disponibilidade e DR | Migração reversível `.down.sql` + guia de backup/restore Supabase na Seção 7 deste dossiê | ⏳ Testar restore em prod |

### 3.2 Cabeçalhos HTTP de Segurança Confirmados em Execução Local
- `Content-Security-Policy`: `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; media-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests` *(adiciona a origem do Supabase automaticamente quando configurada)*
- `Strict-Transport-Security: max-age=63072000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`
- `X-Frame-Options: DENY`
- `Cross-Origin-Opener-Policy: same-origin`
- `X-Powered-By`: **removido** (`poweredByHeader: false`)
- `x-request-id`: UUID único propagado por requisição.

### 3.3 Conformidade CFMV/CRMV-PR e LGPD
- **CFMV / CRMV-PR:** Dr. Danilo é médico-veterinário (regulado pelo **CFMV/CRMV-PR**, não CRM/CFM). Todo o site e os 3 artigos-modelo evitam promessa de cura, prazo garantido, antes/depois e "melhor/único". Disclaimer ético obrigatório presente no rodapé de todas as páginas e em destaque em cada artigo do blog.
- **LGPD (Lei nº 13.709/2018):** `/politica-de-privacidade` atualizada com: identificação do controlador, canal de direitos (Res. CD/ANPD nº 2/2022), esclarecimento transparente sobre logs técnicos de IP/conexão, bases legais (art. 7º), explicação dos cookies estritamente necessários `HttpOnly` apenas para o administrador em `/admin` (zero cookies de rastreio para visitantes) e direito de remoção imediata de avaliações públicas do Google.

---

## 4. Camadas de Design, Responsividade e Acessibilidade

- **Direção Visual:** `high-end-visual-design` — arquétipo **Soft Structuralism** (tema claro travado com rodapé escuro de fechamento).
- **Paleta travada (1 acento):**
  - Superfícies: Bone Frio `#F2F3F2` · Branco `#FFFFFF` · Cinza-prata `#E6E9E7` · Trilhos `#DBE0DD`
  - Tipografia: Grafite `#10161A` (16:1) · Corpo `#414B49` (8,1:1) · Legendas `#55605C` (≥ 5,5:1)
  - Acento único: Teal Profundo `#11574F` (8,4:1 com branco) · Hover `#13665C` (corrigido ≥ 5,1:1 sobre `#E6E9E7`) · Claro `#6FC2B4` (sobre `#0B1013`)
- **Tipografia local (`next/font/local`):** **Clash Display 600** (títulos) + **Geist variável** (interface e leitura). Zero dependência de Google Fonts externo.
- **Responsividade:** Mobile-first real testado em tokens/CSS para `360px`, `768px`, `1280px` e `1920px`; `min-height: 100dvh`; alvos de toque `≥ 44px`; carrossel horizontal em `#sinais` no mobile.
- **Acessibilidade:** `skip-link`, HTML semântico (`<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`), foco visível, focus trap real no menu mobile com `inert` no fundo, `alt` descritivo em todas as imagens, `prefers-reduced-motion` respeitado integralmente e conteúdo 100% legível sem JavaScript.

---

## 5. Inventário de Mídia Otimizada & Guia de Fotos Reais

Todas as imagens em `public/img/` foram auditadas e otimizadas com `sharp`. **Zero arquivos ≥ 200 KB.**

| Grupo | Arquivos Principais | Dimensões Reais | Pesos Finais |
|---|---|---|---|
| **Hero Desktop** | `hero-desktop-1280/1920.{avif,webp}`, `hero-desktop.jpg` | 1280×720 · 1920×1080 · 2400×1350 | AVIF **23,9–41,8 KB** · WebP 30,2–52,6 KB · JPG 194,0 KB |
| **Hero Mobile** | `hero-mobile-720.{avif,webp}`, `hero-mobile.{avif,webp,jpg}` | 720×900 · 1080×1350 | AVIF **14,8–28,1 KB** · WebP 16,5–35,7 KB · JPG 86,4 KB |
| **Sinais de Alerta (7 temas)** | `sinal-*-600.{avif,webp}` + `sinal-*.{avif,webp,jpg}` | **600×450 (corrigido!)** · 1200×900 | AVIF 600w **8,3–15,1 KB** · WebP 600w **12,9–25,7 KB** · JPG 97,2–130,7 KB |
| **Atendimento (5 temas)** | `atend-*-{800,900}.{avif,webp}` + `atend-*.{avif,webp,jpg}` | 800×600 / 900×600 · 1600/1800×1200 | AVIF pequeno **17,3–34,6 KB** · `atend-reabilitacao.jpg` reduzido **212,9 → 167,1 KB** |
| **Sobre (Retrato)** | `danilo-sobre.{avif,webp,jpg}` | 880×1100 | AVIF **38,9 KB** · WebP 52,7 KB · JPG 94,1 KB |
| **Consultório** | `consultorio-900.{avif,webp}`, `consultorio.{avif,webp,jpg}` | 900×600 · 1800×1200 | AVIF **14,2–41,4 KB** · WebP 15,1–40,7 KB · JPG 133,3 KB |
| **Mapa & 404** | `mapa-londrina.{webp,jpg}`, `404.{webp,jpg}` | 1200×800 · 1200×1200 | Mapa 106,3 / 158,2 KB · 404 40,7 / 108,1 KB |

> **Ação recomendada para o Dr. Danilo (IMG-05):** Enviar uma fotografia oficial real em alta resolução (≥ 2000 px, jaleco limpo, fundo claro neutro) para substituir `public/img/danilo-sobre.*`. Os prompts para novas capas editoriais do blog estão documentados em `docs/script-imagens.md` (Aditivo v2).

---

## 6. Mapa de Seções, Páginas e Conteúdo Técnico Preparado

| Rota | Objetivo | Arquivo de Dados Editável |
|---|---|---|
| `/` | Home completa: Hero split, Credibilidade, Sinais de Alerta, Atendimento, Condições + Exames, Sobre (com slot p/ Lattes), Como é a Consulta + Checklist do que levar, Banner Veterinários Parceiros, Depoimentos Reais, Prévia do Blog, FAQ (8 perguntas), Contato + Aviso de Emergência | `src/data/{signs,services,conditions,exams,consultation,testimonials,faq}.ts` |
| `/areas-de-atuacao` | Guia detalhado de 8 condições (Hérnia de disco/DDIV, Epilepsia, Síndrome vestibular, Traumas, Meningoencefalites, Neoplasias, Neurologia felina, Pós-operatório) + Exames | `src/data/conditions.ts`, `src/data/exams.ts` |
| `/encaminhamento` | Fluxo ético em 3 passos para médicos-veterinários clínicos gerais + checklist de envio + canal direto | `src/app/encaminhamento/page.tsx` |
| `/blog` e `/blog/[slug]` | Listagem com filtro por categoria, busca, paginação, TOC automático, caixa de autoria/CRMV, aviso CFMV, JSON-LD `BlogPosting` | Supabase (`blog_posts`) ou `src/data/blog-seed.ts` |
| `/politica-de-privacidade` e `/termos-de-uso` | Documentação legal LGPD completa e condições informativas | `src/app/politica-de-privacidade/page.tsx`, `src/app/termos-de-uso/page.tsx` |
| `/sitemap.xml`, `/robots.txt`, `/rss.xml`, `/llms.txt` | Pacote completo de descoberta SEO S3 e IAs | Rotas dinâmicas em `src/app/` |
| `/admin` e `/admin/login` | Painel editorial seguro (RBAC + MFA + Markdown seguro + upload validado) | `src/app/admin/` + `/api/v1/admin/*` |

**Como o Dr. Danilo enviará o conteúdo técnico:** todos os textos clínicos estão isolados em `src/data/*.ts` com metadado interno `statusRevisao: 'aguardando-revisao-tecnica'`. Assim que o médico revisar ou enviar ajustes, basta atualizar os textos e alterar o status interno para `'validado'` — sem mexer no layout!

---

## 7. Manual do Blog (`/admin`) & Guia de Provisionamento Supabase

### Matriz de Autorização
| Papel | Posts Publicados | Rascunhos / Revisão | Criar / Editar / Arquivar | Upload `blog-media` | `audit_logs` |
|---|---|---|---|---|---|
| Visitante (anônimo) | Ler (`SELECT`) | ❌ Negado | ❌ Negado | Ler | ❌ Negado |
| Usuário comum autenticado | Ler (`SELECT`) | ❌ Negado | ❌ Negado | Ler | ❌ Negado |
| **Admin (`user_roles.role = 'admin'`)** | Ler (`SELECT`) | Ler (`SELECT`) | ✅ Permitido | ✅ Upload / Delete | Ler / Inserir (sem editar/apagar) |

### Passo a passo de Provisionamento (para Produção)
1. **Criar projeto no Supabase** (região São Paulo `sa-east-1` recomendada).
2. **Aplicar migração e seed** no SQL Editor (ou Supabase CLI):
   - Executar `supabase/migrations/0001_initial_schema.sql`.
   - Executar `supabase/seed.sql`.
3. **Criar conta do Dr. Danilo** em *Authentication → Users → Add User* (e-mail institucional + senha forte) e **ativar MFA (TOTP)**.
4. **Conceder papel `admin`:**
   ```sql
   insert into public.user_roles (user_id, role)
   values ('<UUID_DO_USUARIO_CRIADO>', 'admin')
   on conflict do nothing;
   ```
5. **Configurar variáveis na Vercel** (Environment Variables — Production & Preview separados):
   - `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CRMV_PR`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_OPENING_HOURS`, `NEXT_PUBLIC_LEGAL_DOC`
   - Server-only (nunca `NEXT_PUBLIC_`): `SUPABASE_SERVICE_ROLE_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `SENTRY_DSN`
6. **Testar Backup & Restore (Camada 13):** ativar backups automáticos no Supabase e registrar um teste real de restauração antes de anunciar o blog.

### Como o Dr. Danilo publica um novo artigo
1. Acessar `https://<dominio>/admin/login`, informar e-mail, senha e código 2FA (6 dígitos).
2. Clicar em **+ Novo artigo**.
3. Preencher título (o slug é gerado automaticamente), categoria, resumo e enviar a capa (JPEG, PNG, WebP ou AVIF até 5 MB) com **alt text** descritivo.
4. Redigir o texto usando a barra rápida de Markdown e conferir a pré-visualização estrutural à direita.
5. Salvar como **Rascunho**, **Em revisão técnica** ou **Publicado** (aparece imediatamente em `/blog`, Home, `/sitemap.xml` e `/rss.xml`).

---

## 8. Diário Completo das Etapas Executadas (1 a 7)

| Etapa | Resumo do Executado |
|---|---|
| **Etapa 1** | Branch/tag `demo-v1` preservadas; branch `feat/producao-v2` criada; assets movidos para `public/`; Next.js + TypeScript strict + Supabase SQL/RLS + headers + middleware + CI/CD + `DOSSIE-ENTREGA-CLIENTE.md` inicial. |
| **Etapa 2** | Tokens CSS corrigidos (WCAG AA + hierarquia 360px + `z-index` header 50 > menu 40); fontes locais via `next/font/local`; `Header.tsx` com focus trap real e 44px; `Footer.tsx` com `tel:+5543999346705`, CRMV estático e disclaimer CFMV; error boundaries e skeletons. |
| **Etapa 3** | Otimização real com `sharp`: 7 `sinal-*-600.webp` redimensionados para `600×450`, variantes `.avif` geradas para todo o site, `atend-reabilitacao.jpg` reduzido para `167,1 KB` (0 imagens ≥ 200 KB), 3 órfãos removidos e `docs/script-imagens.md` atualizado (Aditivo v2). |
| **Etapa 4** | Redesign da Home em componentes modulares (`< 400` linhas): `HeroSection`, `SignsSection` (carrossel horizontal mobile + sticky desktop), `ServicesAndConditionsSection`, `AboutAndConsultationSection`, `ContactSection` (com aviso de emergência), depoimentos reais, prévia do blog e FAQ ampliado + JSON-LD `@graph`. |
| **Etapa 5** | Criação de `/areas-de-atuacao`, `/encaminhamento`, `/politica-de-privacidade` (LGPD), `/termos-de-uso`, `/404`, `robots.ts`, `sitemap.ts`, `manifest.ts`, `/llms.txt` e `/rss.xml`. |
| **Etapa 6** | Blog público `/blog` + `/blog/[slug]` (TOC, autoria, CFMV, `BlogPosting`) e painel `/admin` + API `/api/v1/*` com Zod `.strict()`, `sanitize-html`, validação por magic bytes, RBAC/MFA, rate limit e audit logs imutáveis. |
| **Etapa 7** | Upgrade de segurança (`next 16.5.3`, `zod 4`, `vitest 5.1.2`, `sharp` atual); 19/19 testes aprovados; `typecheck` 0 erros; `lint` 0 warnings; `npm audit` 0 vulnerabilidades; `next build` ok (24 rotas); smoke test HTTP (14/14 rotas 200, 7/7 headers, `/api/v1/admin/posts` 503 sem auth, redirect 308, 404); `docs/03-auditoria.md` gerado; dossiê fechado. |

---

## 9. Resumo da Auditoria Numérica & Checklist Final de Go-Live

Ver relatório completo em **`docs/03-auditoria.md`**.

- ✅ `typecheck`: **0 erros** · `lint`: **0 erros, 0 warnings** · `vitest`: **19/19 aprovados**
- ✅ `npm audit --audit-level=high`: **0 vulnerabilidades** (produção e desenvolvimento)
- ✅ `next build`: **24 rotas compiladas com sucesso** · Smoke test HTTP: **14/14 rotas HTTP 200** · **7/7 cabeçalhos ativos**
- ✅ Scan de segredos: **0 ocorrências** · Arquivos > 400 linhas: **0** · Ícones ausentes: **0/18** · Imagens ≥ 200 KB: **0**

### Checklist Final antes de Apontar o Domínio em Produção
- [ ] Preencher `NEXT_PUBLIC_CRMV_PR` (exigido pela Resolução CFMV 1071/2014).
- [ ] Confirmar domínio definitivo (`NEXT_PUBLIC_SITE_URL`), horários (`NEXT_PUBLIC_OPENING_HOURS`) e CPF/CNPJ (`NEXT_PUBLIC_LEGAL_DOC`).
- [ ] Substituir `public/img/danilo-sobre.*` pela foto oficial em alta resolução do Dr. Danilo.
- [ ] Revisar os textos clínicos (`src/data/conditions.ts`) e os 3 artigos iniciais (`src/data/blog-seed.ts`) com o Dr. Danilo.
- [ ] Provisionar Supabase (migração + seed + usuário admin + MFA), Upstash Redis e Sentry na hospedagem.
- [ ] Após deploy público: rodar **PageSpeed Insights**, **securityheaders.com**, **Rich Results Test**, **W3C Validator** e executar o **primeiro teste real de restore de backup** do Supabase.
