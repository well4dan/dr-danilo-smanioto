# Arquitetura v2 — Site Dr. Danilo Smanioto

**Perfis:** `site-blindado` **S3 + S2** · `arquitetura-blindada` **P1** (pronto para evoluir para P2)  
**Data:** 2026-12-22 · **Branch:** `feat/producao-v2` (demo original preservado em `demo-v1`)

---

## 1. Visão Geral e Stack

| Camada | Escolha | Motivo |
|---|---|---|
| Framework | Next.js 15 (App Router) + React 19 | SSR/SSG híbrido, SEO S3, rotas de API, Server Actions e base pronta para agendamento futuro |
| Linguagem | TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`) | Segurança de tipos em toda fronteira |
| Estilo | CSS Modular com tokens compartilhados (`src/styles/`) | Mesma direção `high-end-visual-design` (Soft Structuralism) no site e no `/admin`, zero runtime JS |
| Tipografia | `next/font/local` (`Clash Display` + `Geist`) | Auto-hospedada, zero CDN externa, `font-display: swap` |
| Banco/Auth/Storage | Supabase (Postgres + RLS + Auth/MFA + Storage) | Isolamento garantido por RLS no banco, sessões `HttpOnly` e backup gerenciado |
| Validação & Sanitização | Zod `.strict()` + `marked` + `sanitize-html` | Rejeição de mass assignment e proteção contra XSS em artigos |
| Rate Limit | Upstash Redis REST (com fallback em memória local) | Proteção contra brute force em login, upload e mutações |
| Testes | Vitest | Testes unitários e de segurança automatizados |
| CI/CD | GitHub Actions (`.github/workflows/ci.yml`) | Lint + typecheck + testes + `npm audit` + scan de segredos + build |

---

## 2. Fluxo de Dados e Segurança

```text
Visitante / Crawler
  └── Next.js App Router (CDN / SSR)
        ├── Site Público (/, /areas-de-atuacao, /encaminhamento, /blog, /politica-de-privacidade, /termos-de-uso)
        │     └── BlogService → BlogRepository → Supabase (somente published & deleted_at IS NULL via RLS)
        │                                       └── Fallback seed tipado (se Supabase ainda não estiver provisionado)
        └── Painel Editorial (/admin) & API (/api/v1/admin/*)
              ├── Middleware (requestId, noindex, no-store, refresh SSR)
              ├── Rate Limit (Upstash Redis / memória)
              ├── requireAdmin() → supabase.auth.getUser() + user_roles (role = 'admin')
              ├── Zod .strict() + sanitize-html / validação magic bytes
              └── Audit Log imutável (audit_logs)
```

---

## 3. Decisões Arquiteturais (ADRs)

- **ADR-01 (CFMV/CRMV-PR):** Dr. Danilo é médico-veterinário; todo texto respeita o Código de Ética do CFMV (sem promessa de cura, sem prazo garantido, sem antes/depois e sem uso de CRM/RQE).
- **ADR-02 (Deny by Default em `/admin`):** Sem variáveis Supabase configuradas, o site público e o blog exibem conteúdo editorial seed seguro, mas `/admin` **nunca** libera acesso sem autenticação real.
- **ADR-03 (Sem HTML cru no Blog):** Conteúdo armazenado em Markdown estrito e renderizado com `marked` + `sanitize-html` (allowlist restrita, `rel="noopener noreferrer"` automático, sem `script`/`iframe`/`svg`/`javascript:`).
- **ADR-04 (Soft Delete + Audit Logs):** Posts nunca são apagados fisicamente pela API; `audit_logs` não possui política de `UPDATE` nem `DELETE`.
- **ADR-05 (Preservação do Demo):** A versão estática original permanece intacta na branch e tag `demo-v1`.
