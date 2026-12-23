// Armazenamento "local primeiro": tudo funciona sem conta, salvo no aparelho.
// Quando há conta (Supabase configurado), sync.ts envia e recebe os mesmos registros.

export type Colecao = 'logbook' | 'cartoes' | 'revisoes' | 'respostas'

export type Registro<T = unknown> = {
  id: string
  colecao: Colecao
  dados: T
  atualizadoEm: string // ISO
  apagado?: boolean
}

const CHAVE = 'plantaofacil.dados.v1'
type Banco = Record<string, Registro> // chave: `${colecao}:${id}`

let memoria: Banco | null = null
const ouvintes = new Set<() => void>()
let versao = 0

function carregar(): Banco {
  if (memoria) return memoria
  try {
    const bruto = globalThis.localStorage?.getItem(CHAVE)
    memoria = bruto ? (JSON.parse(bruto) as Banco) : {}
  } catch {
    memoria = {}
  }
  return memoria
}

function persistir() {
  try {
    globalThis.localStorage?.setItem(CHAVE, JSON.stringify(memoria ?? {}))
  } catch {
    /* sem armazenamento: segue em memória nesta sessão */
  }
  versao++
  ouvintes.forEach((f) => f())
}

export const assinar = (f: () => void) => {
  ouvintes.add(f)
  return () => {
    ouvintes.delete(f)
  }
}
export const versaoAtual = () => versao

export function novoId(): string {
  const c = globalThis.crypto
  if (c && 'randomUUID' in c) return c.randomUUID()
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

export function listar<T>(colecao: Colecao): Registro<T>[] {
  return Object.values(carregar()).filter((r) => r.colecao === colecao && !r.apagado) as Registro<T>[]
}

export function obter<T>(colecao: Colecao, id: string): Registro<T> | undefined {
  const r = carregar()[`${colecao}:${id}`]
  return r && !r.apagado ? (r as Registro<T>) : undefined
}

export function salvar<T>(colecao: Colecao, id: string, dados: T, quando = new Date().toISOString()): Registro<T> {
  const r: Registro<T> = { id, colecao, dados, atualizadoEm: quando }
  carregar()[`${colecao}:${id}`] = r
  persistir()
  return r
}

/** Apagar deixa uma marca (apagado) para a exclusão também chegar aos outros aparelhos. */
export function apagar(colecao: Colecao, id: string) {
  const b = carregar()
  const atual = b[`${colecao}:${id}`]
  if (!atual) return
  b[`${colecao}:${id}`] = { ...atual, apagado: true, atualizadoEm: new Date().toISOString() }
  persistir()
}

/** Todos os registros, inclusive marcas de exclusão (para sincronizar). */
export const todos = (): Registro[] => Object.values(carregar())

/** Mescla registros vindos do servidor: vence o mais recente. */
export function mesclar(remotos: Registro[]): number {
  const b = carregar()
  let mudou = 0
  for (const r of remotos) {
    const k = `${r.colecao}:${r.id}`
    const local = b[k]
    if (!local || r.atualizadoEm > local.atualizadoEm) {
      b[k] = r
      mudou++
    }
  }
  if (mudou) persistir()
  return mudou
}

export function exportarJSON(cadastro?: Record<string, unknown>): string {
  return JSON.stringify({ app: 'Plantão + Fácil', exportadoEm: new Date().toISOString(), ...(cadastro ? { cadastro } : {}), registros: todos().filter((r) => !r.apagado) }, null, 2)
}

export function apagarTudoLocal() {
  memoria = {}
  persistir()
}

/** Só para testes. */
export function _reiniciar() {
  memoria = {}
  versao = 0
}
