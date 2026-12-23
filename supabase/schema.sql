-- Plantão + Fácil — banco da conta opcional (Supabase / Postgres).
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

-- Exclusão da própria conta (LGPD, art. 18, VI). Aplicada como migration "apagar_minha_conta".
-- O aviso do linter (SECURITY DEFINER executável por authenticated) é intencional:
-- a função não recebe parâmetros e só apaga o usuário que a chamou.
create or replace function public.apagar_minha_conta()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
begin
  if uid is null then
    raise exception 'Sem sessão';
  end if;
  delete from public.registros where user_id = uid;
  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.apagar_minha_conta() from public;
revoke all on function public.apagar_minha_conta() from anon;
grant execute on function public.apagar_minha_conta() to authenticated;

-- Busca com IA (migration "cota_busca_ia"). Só conta perguntas por dia; o texto da pergunta não é guardado.
create table if not exists public.ia_uso (
  user_id   uuid not null references auth.users (id) on delete cascade,
  dia       date not null,
  perguntas integer not null default 0,
  primary key (user_id, dia)
);
alter table public.ia_uso enable row level security;
create policy "ler o proprio uso de ia" on public.ia_uso
  for select to authenticated using ((select auth.uid()) = user_id);
revoke all on table public.ia_uso from anon;
revoke all on table public.ia_uso from authenticated;
grant select on table public.ia_uso to authenticated;

-- Limites: 20 perguntas por pessoa e 300 no total por dia (fuso de São Paulo).
-- Aviso do linter (SECURITY DEFINER executável por authenticated) é intencional: sem parâmetros,
-- só incrementa a linha de quem chamou. A função perguntar (Edge Function) chama com a sessão do usuário.
create or replace function public.consumir_pergunta_ia()
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  hoje date := (now() at time zone 'America/Sao_Paulo')::date;
  total integer;
  usadas integer;
begin
  if uid is null then
    raise exception 'sem_sessao' using errcode = '28000';
  end if;
  select coalesce(sum(perguntas), 0) into total from public.ia_uso where dia = hoje;
  if total >= 300 then
    raise exception 'limite_global';
  end if;
  insert into public.ia_uso (user_id, dia, perguntas) values (uid, hoje, 1)
    on conflict (user_id, dia) do update set perguntas = public.ia_uso.perguntas + 1
    returning perguntas into usadas;
  if usadas > 20 then
    raise exception 'limite_usuario';
  end if;
  return 20 - usadas;
end;
$$;
revoke all on function public.consumir_pergunta_ia() from public;
revoke all on function public.consumir_pergunta_ia() from anon;
grant execute on function public.consumir_pergunta_ia() to authenticated;
-- apagar_minha_conta também passou a apagar public.ia_uso do usuário.
