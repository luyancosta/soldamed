// Receita editável: cada item nasce do catálogo (ou em branco) e o texto pode ser
// reescrito à vontade, como no Cuidado Para Todos. O texto editado é o que sai
// na impressão e no "Copiar texto". O verificador continua olhando o remédio de origem.

import type { Medicamento } from '../data/medicamentos'

export type ItemReceita = {
  uid: string
  /** Remédio do catálogo que deu origem ao item (null = item escrito à mão). */
  med: Medicamento | null
  /** Linha de cima: "Nome ------ quantidade". */
  titulo: string
  /** Como usar (posologia). */
  corpo: string
  /** Mostrar os pictogramas na impressão. */
  pictos: boolean
}

let contador = 0
const uid = () => `i${Date.now().toString(36)}${(contador++).toString(36)}`

export const tituloPadrao = (m: Medicamento) => `${m.nome} ------ ${m.quantidade}`

export function itemDoCatalogo(m: Medicamento): ItemReceita {
  return { uid: uid(), med: m, titulo: tituloPadrao(m), corpo: m.posologia, pictos: true }
}

export function itemLivre(): ItemReceita {
  return { uid: uid(), med: null, titulo: '', corpo: '', pictos: false }
}

/** O texto do item mudou em relação ao catálogo? (pictogramas podem não bater mais) */
export function foiEditado(it: ItemReceita): boolean {
  if (!it.med) return false
  return it.titulo.trim() !== tituloPadrao(it.med) || it.corpo.trim() !== it.med.posologia
}

/** Volta o item ao texto original do catálogo. */
export function restaurar(it: ItemReceita): ItemReceita {
  return it.med ? { ...it, titulo: tituloPadrao(it.med), corpo: it.med.posologia, pictos: true } : it
}

/** Texto corrido da receita, na ordem, com as orientações gerais no fim. */
export function textoReceita(itens: ItemReceita[], orientacoes = ''): string {
  const corpo = itens
    .filter((it) => it.titulo.trim() || it.corpo.trim())
    .map((it, i) => `${i + 1}) ${it.titulo.trim()}${it.corpo.trim() ? `\n${it.corpo.trim()}` : ''}`)
    .join('\n\n')
  const extra = orientacoes.trim()
  return extra ? `${corpo}${corpo ? '\n\n' : ''}Orientações:\n${extra}` : corpo
}

/** Remédios de catálogo presentes (para o verificador). */
export const medsDaReceita = (itens: ItemReceita[]) => itens.flatMap((it) => (it.med ? [it.med] : []))

/** Troca dois itens de lugar (subir/descer). */
export function mover(itens: ItemReceita[], i: number, delta: -1 | 1): ItemReceita[] {
  const j = i + delta
  if (j < 0 || j >= itens.length) return itens
  const n = [...itens]
  ;[n[i], n[j]] = [n[j], n[i]]
  return n
}

// Rascunho só na aba aberta (sessionStorage): some ao fechar o navegador.
const CHAVE = 'soldamed.receita.v1'
type Rascunho = { itens: { id: string | null; titulo: string; corpo: string; pictos: boolean }[]; orientacoes: string }

export function salvarRascunho(itens: ItemReceita[], orientacoes: string) {
  try {
    const r: Rascunho = { itens: itens.map((it) => ({ id: it.med?.id ?? null, titulo: it.titulo, corpo: it.corpo, pictos: it.pictos })), orientacoes }
    globalThis.sessionStorage?.setItem(CHAVE, JSON.stringify(r))
  } catch {
    /* armazenamento indisponível: segue só na memória */
  }
}

export function lerRascunho(catalogo: Medicamento[]): { itens: ItemReceita[]; orientacoes: string } | null {
  try {
    const bruto = globalThis.sessionStorage?.getItem(CHAVE)
    if (!bruto) return null
    const r = JSON.parse(bruto) as Rascunho
    const itens = r.itens.map((x) => ({ uid: uid(), med: catalogo.find((m) => m.id === x.id) ?? null, titulo: x.titulo, corpo: x.corpo, pictos: x.pictos }))
    return { itens, orientacoes: r.orientacoes ?? '' }
  } catch {
    return null
  }
}
