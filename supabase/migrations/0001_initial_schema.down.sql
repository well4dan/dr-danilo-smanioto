-- =============================================================================
-- 0001_initial_schema.down.sql
-- Reversão segura da migração inicial (executar apenas com backup verificado!)
-- =============================================================================

drop policy if exists "blog_media_admin_delete" on storage.objects;
drop policy if exists "blog_media_admin_update" on storage.objects;
drop policy if exists "blog_media_admin_upload" on storage.objects;
drop policy if exists "blog_media_public_read" on storage.objects;

drop table if exists public.audit_logs;
drop table if exists public.blog_posts;
drop table if exists public.blog_categories;
drop function if exists public.is_admin();
drop table if exists public.user_roles;
drop function if exists public.handle_updated_at();
drop type if exists public.post_status;
drop type if exists public.app_role;
