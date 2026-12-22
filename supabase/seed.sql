-- =============================================================================
-- seed.sql — Categorias iniciais do blog (idempotente)
-- Após criar a conta do Dr. Danilo no Supabase Auth, conceda o papel admin:
--   insert into public.user_roles (user_id, role)
--   values ('<UUID_DO_USUARIO_AUTH>', 'admin')
--   on conflict do nothing;
-- =============================================================================

insert into public.blog_categories (slug, name, description)
values
  ('coluna-e-hernia-de-disco', 'Coluna e Hérnia de Disco', 'Orientações sobre dor na coluna, dificuldade para andar e cuidados com a medula.'),
  ('convulsoes-e-epilepsia', 'Convulsões e Epilepsia', 'Como reconhecer crises, o que observar em casa e como funciona a investigação.'),
  ('neurologia-felina', 'Neurologia Felina', 'Sinais sutis de dor e alterações neurológicas em gatos.'),
  ('pos-operatorio-e-cuidados', 'Pós-operatório e Cuidados', 'Rotina de repouso, acompanhamento e manejo da dor após procedimentos.'),
  ('sinais-de-alerta', 'Sinais de Alerta', 'Quando procurar avaliação neurológica e o que observar antes da consulta.')
on conflict (slug) do nothing;
