// Conta opcional e sincronização com o Supabase.
// Sem VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no .env, o app funciona só no aparelho.

import type { Session, SupabaseClient } from '@supabase/supabase-js'
import { assinar, mesclar, todos, type Registro } from './armazenamento'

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

export type EstadoSync = { sessao: Session | null; sincronizando: boolean; ultimaSync?: string; erro?: string }
let estado: EstadoSync = { sessao: null, sincronizando: false }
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

let timer: ReturnType<typeof setTimeout> | undefined
export async function iniciarSync() {
  const c = await sb()
  if (!c) return
  c.auth.getSession().then(({ data }) => {
    definir({ sessao: data.session })
    if (data.session) void sincronizar()
  })
  c.auth.onAuthStateChange((_evento, sessao) => {
    definir({ sessao })
    if (sessao) setTimeout(() => void sincronizar(), 0)
  })
  assinar(() => {
    if (!estado.sessao) return
    clearTimeout(timer)
    timer = setTimeout(() => void sincronizar(), 2000)
  })
}

export async function entrarComEmail(email: string): Promise<string | null> {
  const c = await sb()
  if (!c) return 'Conta não configurada neste servidor.'
  const { error } = await c.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: window.location.origin + window.location.pathname },
  })
  return error ? error.message : null
}

export async function sair() {
  await (await sb())?.auth.signOut()
}

/** Apaga a conta inteira (registros + usuário de login) pela função apagar_minha_conta do banco. */
export async function apagarConta(): Promise<string | null> {
  const c = await sb()
  if (!c || !estado.sessao) return null
  const { error } = await c.rpc('apagar_minha_conta')
  if (error) return error.message
  await c.auth.signOut()
  definir({ sessao: null, ultimaSync: undefined })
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
