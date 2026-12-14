-- Soldamed — banco da conta opcional (Supabase / Postgres).
-- Já aplicado no projeto "soldamed" (migrações "criar_registros" e "permissoes_registros"). Para outro projeto, rode no SQL Editor.
-- Uma tabela genérica guarda logbook, cartões, revisões e respostas de cada usuário.
-- Nunca guarde dados que identifiquem pacientes: o app avisa e bloqueia padrões comuns.

create table if not exists public.registros (
  user_id       uuid        not null references auth.users (id) on delete cascade,
  colecao       text        not null check (colecao in ('logbook', 'cartoes', 'revisoes', 'respostas')),
  id            text        not null,
  dados         jsonb       not null,
  atualizado_em timestamptz not null,
  apagado       boolean     not null default false,
  primary key (user_id, colecao, id)
);

-- Segurança: cada pessoa só enxerga e altera os próprios registros.
alter table public.registros enable row level security;

create policy "ler os proprios registros" on public.registros
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "inserir os proprios registros" on public.registros
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "atualizar os proprios registros" on public.registros
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "apagar os proprios registros" on public.registros
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Permissões: só usuários logados acessam a tabela (sempre filtrados pelas regras acima).
-- Projetos novos do Supabase não concedem isso automaticamente.
revoke all on table public.registros from anon;
revoke all on table public.registros from authenticated;
grant select, insert, update, delete on table public.registros to authenticated;
