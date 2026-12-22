-- =============================================================================
-- 0001_initial_schema.sql
-- Arquitetura Blindada (Perfil P1+) — Schema inicial do Blog Editorial
-- Dr. Danilo Smanioto — Neurologia Veterinária
-- =============================================================================

create extension if not exists pgcrypto;

-- Enum de papéis de acesso (RBAC)
do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum ('admin', 'editor');
  end if;
  if not exists (select 1 from pg_type where typname = 'post_status') then
    create type public.post_status as enum ('draft', 'review', 'published', 'archived');
  end if;
end $$;

-- -----------------------------------------------------------------------------
-- Função utilitária de updated_at
-- -----------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- Tabela: user_roles (controle de autorização fora do payload do usuário)
-- -----------------------------------------------------------------------------
create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, role)
);

alter table public.user_roles enable row level security;

create index if not exists idx_user_roles_user_id on public.user_roles(user_id);

-- Helper seguro de checagem de admin (SECURITY DEFINER com search_path fixo)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles ur
    where ur.user_id = auth.uid()
      and ur.role = 'admin'
  );
$$;

-- Políticas RLS: user_roles
-- Usuário autenticado lê apenas seu próprio papel; mutação somente via admin/service_role.
drop policy if exists "user_roles_select_own" on public.user_roles;
create policy "user_roles_select_own"
  on public.user_roles
  for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "user_roles_admin_insert" on public.user_roles;
create policy "user_roles_admin_insert"
  on public.user_roles
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "user_roles_admin_update" on public.user_roles;
create policy "user_roles_admin_update"
  on public.user_roles
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "user_roles_admin_delete" on public.user_roles;
create policy "user_roles_admin_delete"
  on public.user_roles
  for delete
  to authenticated
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- Tabela: blog_categories
-- -----------------------------------------------------------------------------
create table if not exists public.blog_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' and char_length(slug) <= 80),
  name text not null check (char_length(name) between 2 and 80),
  description text not null default '' check (char_length(description) <= 240),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  deleted_at timestamptz
);

alter table public.blog_categories enable row level security;

drop trigger if exists trg_blog_categories_updated_at on public.blog_categories;
create trigger trg_blog_categories_updated_at
  before update on public.blog_categories
  for each row execute function public.handle_updated_at();

create index if not exists idx_blog_categories_active_slug
  on public.blog_categories(slug)
  where deleted_at is null;

drop policy if exists "blog_categories_public_read" on public.blog_categories;
create policy "blog_categories_public_read"
  on public.blog_categories
  for select
  to anon, authenticated
  using (deleted_at is null or public.is_admin());

drop policy if exists "blog_categories_admin_insert" on public.blog_categories;
create policy "blog_categories_admin_insert"
  on public.blog_categories
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "blog_categories_admin_update" on public.blog_categories;
create policy "blog_categories_admin_update"
  on public.blog_categories
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "blog_categories_admin_delete" on public.blog_categories;
create policy "blog_categories_admin_delete"
  on public.blog_categories
  for delete
  to authenticated
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- Tabela: blog_posts
-- -----------------------------------------------------------------------------
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' and char_length(slug) <= 120),
  title text not null check (char_length(title) between 5 and 160),
  excerpt text not null check (char_length(excerpt) between 20 and 320),
  content_md text not null check (char_length(content_md) >= 50 and char_length(content_md) <= 80000),
  category_slug text not null references public.blog_categories(slug) on update cascade on delete restrict,
  cover_image_url text not null default '' check (
    cover_image_url = ''
    or cover_image_url ~ '^/[a-zA-Z0-9/_.-]+$'
    or cover_image_url ~ '^https://[a-zA-Z0-9.-]+/.+$'
  ),
  cover_image_alt text not null default '' check (char_length(cover_image_alt) <= 200),
  seo_title text not null default '' check (char_length(seo_title) <= 70),
  seo_description text not null default '' check (char_length(seo_description) <= 170),
  author_name text not null default 'Dr. Danilo Smanioto' check (char_length(author_name) between 3 and 100),
  author_crmv text not null default '' check (char_length(author_crmv) <= 30),
  status public.post_status not null default 'draft',
  reading_time_min integer not null default 3 check (reading_time_min between 1 and 60),
  published_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  created_by uuid references auth.users(id) on delete set null,
  updated_by uuid references auth.users(id) on delete set null,
  deleted_at timestamptz
);

alter table public.blog_posts enable row level security;

drop trigger if exists trg_blog_posts_updated_at on public.blog_posts;
create trigger trg_blog_posts_updated_at
  before update on public.blog_posts
  for each row execute function public.handle_updated_at();

create index if not exists idx_blog_posts_public_listing
  on public.blog_posts(status, published_at desc)
  where deleted_at is null;

create index if not exists idx_blog_posts_category_status
  on public.blog_posts(category_slug, status, published_at desc)
  where deleted_at is null;

drop policy if exists "blog_posts_public_read_published" on public.blog_posts;
create policy "blog_posts_public_read_published"
  on public.blog_posts
  for select
  to anon, authenticated
  using (
    (status = 'published' and deleted_at is null and (published_at is null or published_at <= timezone('utc', now())))
    or public.is_admin()
  );

drop policy if exists "blog_posts_admin_insert" on public.blog_posts;
create policy "blog_posts_admin_insert"
  on public.blog_posts
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "blog_posts_admin_update" on public.blog_posts;
create policy "blog_posts_admin_update"
  on public.blog_posts
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "blog_posts_admin_delete" on public.blog_posts;
create policy "blog_posts_admin_delete"
  on public.blog_posts
  for delete
  to authenticated
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- Tabela: audit_logs (trilha de auditoria imutável para ações editoriais)
-- -----------------------------------------------------------------------------
create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null check (char_length(action) between 3 and 80),
  resource_type text not null check (char_length(resource_type) between 3 and 60),
  resource_id text not null check (char_length(resource_id) between 1 and 120),
  request_id text not null default '',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

alter table public.audit_logs enable row level security;

create index if not exists idx_audit_logs_created_at on public.audit_logs(created_at desc);
create index if not exists idx_audit_logs_resource on public.audit_logs(resource_type, resource_id);

drop policy if exists "audit_logs_admin_select" on public.audit_logs;
create policy "audit_logs_admin_select"
  on public.audit_logs
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "audit_logs_admin_insert" on public.audit_logs;
create policy "audit_logs_admin_insert"
  on public.audit_logs
  for insert
  to authenticated
  with check (public.is_admin());

-- Imutabilidade: nenhuma política de UPDATE ou DELETE é concedida para audit_logs.

-- -----------------------------------------------------------------------------
-- Storage: bucket público somente para capas de artigos já validadas pelo backend
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'blog-media',
  'blog-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "blog_media_public_read" on storage.objects;
create policy "blog_media_public_read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'blog-media');

drop policy if exists "blog_media_admin_upload" on storage.objects;
create policy "blog_media_admin_upload"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'blog-media' and public.is_admin());

drop policy if exists "blog_media_admin_update" on storage.objects;
create policy "blog_media_admin_update"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'blog-media' and public.is_admin())
  with check (bucket_id = 'blog-media' and public.is_admin());

drop policy if exists "blog_media_admin_delete" on storage.objects;
create policy "blog_media_admin_delete"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'blog-media' and public.is_admin());
