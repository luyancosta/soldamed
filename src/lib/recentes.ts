// "Abertos por último" no início. Guarda só o endereço da tela, no aparelho: nada do que foi digitado.
import { INDICE } from './busca'
import { nomeDaRota, type Favorito } from './favoritos'

const CHAVE = 'plantaofacil.recentes'
const LIMITE = 6
/** Só telas de conteúdo do índice (um protocolo, um escore, um remédio), nunca as listas nem a conta. */
const CONTA = new Set(INDICE.map((r) => r.rota).filter((r) => r.split('/').length > 2 || r === '/crianca'))

export function lerRecentes(): Favorito[] {
  try {
    const x: unknown = JSON.parse(globalThis.localStorage?.getItem(CHAVE) ?? '[]')
    return Array.isArray(x) ? x.filter((r): r is string => typeof r === 'string' && CONTA.has(r)).slice(0, LIMITE).map((rota) => ({ rota, nome: nomeDaRota(rota) })) : []
  } catch {
    return []
  }
}
export function anotarRecente(rota: string) {
  if (!CONTA.has(rota)) return
  try { globalThis.localStorage?.setItem(CHAVE, JSON.stringify([rota, ...lerRecentes().map((r) => r.rota).filter((r) => r !== rota)].slice(0, LIMITE))) } catch { /* sem armazenamento */ }
}
export function limparRecentes() {
  try { globalThis.localStorage?.removeItem(CHAVE) } catch { /* sem armazenamento */ }
}
