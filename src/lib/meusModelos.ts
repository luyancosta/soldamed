// "Meus modelos": modelos de texto que a pessoa grava no próprio aparelho (localStorage).
// Não são sincronizados com a conta. O app pede para não pôr dados de paciente aqui.
import { useSyncExternalStore } from 'react'

export type MeuModelo = { id: string; nome: string; texto: string; atualizadoEm: string }

const CHAVE = 'plantaofacil.meusModelos.v1'
const ouvintes = new Set<() => void>()
let cache: MeuModelo[] | null = null

function ler(): MeuModelo[] {
  if (cache) return cache
  try {
    const bruto = globalThis.localStorage?.getItem(CHAVE)
    const v = bruto ? JSON.parse(bruto) : []
    cache = Array.isArray(v) ? (v as MeuModelo[]) : []
  } catch {
    cache = []
  }
  return cache
}

function gravar(lista: MeuModelo[]) {
  cache = lista
  try {
    globalThis.localStorage?.setItem(CHAVE, JSON.stringify(lista))
  } catch {
    /* sem armazenamento: fica só nesta sessão */
  }
  ouvintes.forEach((f) => f())
}

const novoId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`

export const listarMeus = () => ler()
export const obterMeu = (id: string) => ler().find((m) => m.id === id)

export function salvarMeu(nome: string, texto: string, id?: string): MeuModelo {
  const item: MeuModelo = { id: id ?? novoId(), nome: nome.trim() || 'Modelo sem nome', texto, atualizadoEm: new Date().toISOString() }
  const resto = ler().filter((m) => m.id !== item.id)
  gravar([item, ...resto])
  return item
}

export function apagarMeu(id: string) {
  gravar(ler().filter((m) => m.id !== id))
}

export function _reiniciarMeus() {
  cache = null
  try {
    globalThis.localStorage?.removeItem(CHAVE)
  } catch {
    /* nada */
  }
}

const assinar = (f: () => void) => {
  ouvintes.add(f)
  return () => {
    ouvintes.delete(f)
  }
}

export const useMeusModelos = () => useSyncExternalStore(assinar, ler, ler)
