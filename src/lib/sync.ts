// Conta (entrada por código no e-mail), cadastro e sincronização com o Supabase.
// Sem VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no .env, o app funciona só no aparelho.

import type { Session, SupabaseClient } from '@supabase/supabase-js'
import { assinar, mesclar, todos, type Registro } from './armazenamento'
import { cadastroCompleto, limparCodigo, limparEmail, mensagemLogin, TERMOS_VERSAO, type EstadoPerfil, type Papel, type Perfil } from './acesso'

const URL = import.meta.env.VITE_SUPABASE_URL as string | undefined
const CHAVE = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const contaDisponivel = Boolean(URL && CHAVE)

let cliente: Promise<SupabaseClient> | null = null
/** O cliente só é baixado quando a conta está configurada (deixa o app leve para quem usa sem conta). */
function sb(): Promise<SupabaseClient> | null {
  if (!contaDisponivel) return null
  if (!cliente) cliente = import('@supabase/supabase-js').then(({ createClient }) =>
      // PKCE: o link do e-mail volta com ?code= (e não #access_token=), que não briga com o roteamento por # do app.
      createClient(URL!, CHAVE!, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } }),
    )
  return cliente
}

export type EstadoSync = {
  sessao: Session | null
  /** Já conferiu se há sessão guardada neste aparelho? */
  leu: boolean
  perfil: Perfil | null
  estadoPerfil: EstadoPerfil
  sincronizando: boolean
  ultimaSync?: string
  erro?: string
}
let estado: EstadoSync = { sessao: null, leu: !contaDisponivel, perfil: null, estadoPerfil: 'carregando', sincronizando: false }
const ouvintes = new Set<() => void>()
const definir = (p: Partial<EstadoSync>) => {
  estado = { ...estado, ...p }
  ouvintes.forEach((f) => f())
}
export const estadoSync = () => estado
export const assinarSync = (f: () => void) => {
  ouvintes.add(f)
  return () => {
    ouvintes.delete(f)
  }
}

type Linha = { colecao: string; id: string; dados: unknown; atualizado_em: string; apagado: boolean }

export async function sincronizar() {
  const c = await sb()
  const sessao = estado.sessao
  if (!c || !sessao) return
  definir({ sincronizando: true, erro: undefined })
  try {
    const { data, error } = await c.from('registros').select('colecao,id,dados,atualizado_em,apagado')
    if (error) throw error
    const remotos: Registro[] = (data as Linha[]).map((l) => ({
      colecao: l.colecao as Registro['colecao'],
      id: l.id,
      dados: l.dados,
      atualizadoEm: l.atualizado_em,
      apagado: l.apagado,
    }))
    const mapaRemoto = new Map(remotos.map((r) => [`${r.colecao}:${r.id}`, r.atualizadoEm]))
    const enviar = todos().filter((r) => {
      const remoto = mapaRemoto.get(`${r.colecao}:${r.id}`)
      return !remoto || r.atualizadoEm > remoto
    })
    if (enviar.length) {
      const { error: e2 } = await c.from('registros').upsert(
        enviar.map((r) => ({
          user_id: sessao.user.id,
          colecao: r.colecao,
          id: r.id,
          dados: r.dados,
          atualizado_em: r.atualizadoEm,
          apagado: Boolean(r.apagado),
        })),
      )
      if (e2) throw e2
    }
    mesclar(remotos)
    definir({ sincronizando: false, ultimaSync: new Date().toISOString() })
  } catch (e) {
    definir({ sincronizando: false, erro: e instanceof Error ? e.message : 'Falha ao sincronizar' })
  }
}

// Última vez que alguém entrou neste aparelho: libera o uso sem internet por um prazo (ver acesso.ts).
const CHAVE_ENTROU = 'plantaofacil.entrou'
export function entrouEm(): string | null {
  try { return localStorage.getItem(CHAVE_ENTROU) } catch { return null }
}
function marcarEntrou(sim: boolean) {
  try {
    if (sim) localStorage.setItem(CHAVE_ENTROU, new Date().toISOString())
    else localStorage.removeItem(CHAVE_ENTROU)
  } catch { /* sem armazenamento */ }
}

/** Lê o cadastro de quem entrou. */
export async function carregarPerfil() {
  const c = await sb()
  const id = estado.sessao?.user.id
  if (!c || !id) return
  const { data, error } = await c.from('perfis').select('nome,papel,termos_versao,termos_aceitos_em,criado_em').eq('user_id', id).maybeSingle()
  if (estado.sessao?.user.id !== id) return // saiu ou trocou de conta no meio do caminho
  if (error) return definir({ estadoPerfil: estado.perfil ? estado.estadoPerfil : 'erro' })
  const perfil = (data as Perfil | null) ?? null
  const completo = cadastroCompleto(perfil)
  if (completo) marcarEntrou(true)
  definir({ perfil, estadoPerfil: completo ? 'completo' : 'falta' })
}

/** Grava o cadastro com o aceite da versão atual dos termos. A data do aceite é posta pelo servidor. */
export async function salvarPerfil(p: { nome: string; papel: Papel }): Promise<string | null> {
  const c = await sb()
  const id = estado.sessao?.user.id
  if (!c || !id) return 'Entre na sua conta primeiro.'
  const linha = { nome: p.nome.trim().replace(/\s+/g, ' ').slice(0, 80), papel: p.papel, termos_versao: TERMOS_VERSAO }
  const { error } = estado.perfil
    ? await c.from('perfis').update(linha).eq('user_id', id)
    : await c.from('perfis').insert({ ...linha, user_id: id, maior_de_18: true })
  if (error) return error.code === '23505' ? (await carregarPerfil(), null) : 'Não foi possível salvar o cadastro. Tente de novo em instantes.'
  await carregarPerfil()
  return null
}

/** Reage à sessão que chegou (ou que acabou). */
function receberSessao(sessao: Session | null) {
  const mudou = sessao?.user.id !== estado.sessao?.user.id
  definir({ sessao, leu: true, ...(mudou ? { perfil: null, estadoPerfil: 'carregando' as const } : {}) })
  if (sessao && mudou) setTimeout(() => { void carregarPerfil(); void sincronizar() }, 0)
}

let timer: ReturnType<typeof setTimeout> | undefined
export async function iniciarSync() {
  const c = await sb()
  if (!c) return
  c.auth.getSession().then(({ data }) => receberSessao(data.session)).catch(() => definir({ leu: true }))
  c.auth.onAuthStateChange((_evento, sessao) => receberSessao(sessao))
  assinar(() => {
    if (!estado.sessao) return
    clearTimeout(timer)
    timer = setTimeout(() => void sincronizar(), 2000)
  })
}

/** Manda o código para o e-mail (a conta nasce na primeira vez). Devolve a mensagem de erro, ou null se foi. */
export async function enviarCodigo(email: string): Promise<string | null> {
  const c = await sb()
  if (!c) return 'A conta ainda não está ligada nesta versão do app.'
  try {
    const { error } = await c.auth.signInWithOtp({
      email: limparEmail(email),
      // Se o e-mail ainda trouxer um link em vez do código, ele volta para o app.
      options: { shouldCreateUser: true, emailRedirectTo: window.location.origin + window.location.pathname },
    })
    return mensagemLogin(error)
  } catch (e) {
    return mensagemLogin(e as Error)
  }
}

/** Troca o código pela sessão. */
export async function confirmarCodigo(email: string, codigo: string): Promise<string | null> {
  const c = await sb()
  if (!c) return 'A conta ainda não está ligada nesta versão do app.'
  try {
    const { data, error } = await c.auth.verifyOtp({ email: limparEmail(email), token: limparCodigo(codigo), type: 'email' })
    if (error) return mensagemLogin(error)
    if (!data.session) return mensagemLogin({ message: 'sem sessão' })
    receberSessao(data.session)
    return null
  } catch (e) {
    return mensagemLogin(e as Error)
  }
}

/** Sai só deste aparelho. */
export async function sair() {
  marcarEntrou(false)
  await (await sb())?.auth.signOut({ scope: 'local' })
}

/** Sai de todos os aparelhos (perdeu o celular, entrou num computador do hospital). */
export async function sairDeTodos(): Promise<string | null> {
  marcarEntrou(false)
  const { error } = (await (await sb())?.auth.signOut({ scope: 'global' })) ?? {}
  return error ? mensagemLogin(error) : null
}

/** Apaga a conta inteira (registros + usuário de login) pela função apagar_minha_conta do banco. */
export async function apagarConta(): Promise<string | null> {
  const c = await sb()
  if (!c || !estado.sessao) return null
  const { error } = await c.rpc('apagar_minha_conta')
  if (error) return error.message
  marcarEntrou(false)
  await c.auth.signOut({ scope: 'local' })
  definir({ sessao: null, perfil: null, estadoPerfil: 'carregando', ultimaSync: undefined })
  return null
}

/** Apaga só os registros da conta no servidor (a conta continua existindo). */
export async function apagarDadosNaNuvem(): Promise<string | null> {
  const c = await sb()
  if (!c || !estado.sessao) return null
  const { error } = await c.from('registros').delete().eq('user_id', estado.sessao.user.id)
  return error ? error.message : null
}

/** Chama uma Edge Function do Supabase com a sessão de quem está logado. */
export async function chamarFuncao<T>(nome: string, corpo: Record<string, unknown>): Promise<{ dados?: T; status?: number; erro?: string }> {
  const c = await sb()
  if (!c) return { erro: 'sem_servidor' }
  const { data, error } = await c.functions.invoke(nome, { body: corpo })
  if (!error) return { dados: data as T }
  const ctx = (error as { context?: unknown }).context
  if (ctx instanceof Response) {
    const j = (await ctx.json().catch(() => ({}))) as { erro?: string }
    return { status: ctx.status, erro: j.erro ?? error.message }
  }
  return { erro: error.message }
}
