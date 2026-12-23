// Receita editável: cada item nasce do catálogo (ou em branco) e o texto pode ser
// reescrito à vontade, como no Cuidado Para Todos. O texto editado é o que sai
// na impressão e no "Copiar texto". O verificador continua olhando o remédio de origem.

import { GLP1, type Medicamento, type TipoReceita } from '../data/medicamentos'
import { viaDe } from './receitaDoenca'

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
  /** Receituário especial (vem do catálogo; no item escrito à mão, quem prescreve marca). */
  receita?: TipoReceita
}

let contador = 0
const uid = () => `i${Date.now().toString(36)}${(contador++).toString(36)}`

export const tituloPadrao = (m: Medicamento) => `${m.nome} ------ ${m.quantidade}`

export function itemDoCatalogo(m: Medicamento): ItemReceita {
  return { uid: uid(), med: m, titulo: tituloPadrao(m), corpo: m.posologia, pictos: true, receita: m.receita }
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

/** Grupo do item na tela e na impressão. */
export type Grupo = 'comum' | TipoReceita
export const grupoDe = (it: ItemReceita): Grupo => it.receita ?? 'comum'

const preenchido = (it: ItemReceita) => Boolean(it.titulo.trim() || it.corpo.trim())

/** Separa os itens preenchidos pelo receituário em que precisam sair. */
export function separarPorReceita(itens: ItemReceita[]) {
  const ok = itens.filter(preenchido)
  return {
    comum: ok.filter((it) => grupoDe(it) === 'comum'),
    controleEspecial: ok.filter((it) => grupoDe(it) === 'controle-especial'),
    notificacaoB: ok.filter((it) => grupoDe(it) === 'notificacao-b'),
    retencao: ok.filter((it) => grupoDe(it) === 'retencao'),
  }
}

/** Validade da receita com retenção (RDC 471/2021; IN 360/2025): 10 dias antimicrobiano, 90 dias GLP-1. */
export function validadeRetencao(itens: ItemReceita[]): string {
  const glp1 = itens.filter((it) => it.med && GLP1.has(it.med.id)).length
  const antimicrobiano = itens.filter((it) => it.med && !GLP1.has(it.med.id)).length
  const livres = itens.filter((it) => !it.med).length
  if (!livres && glp1 && !antimicrobiano) return '90 dias a contar da emissão (agonista de GLP-1)'
  if (!livres && antimicrobiano && !glp1) return '10 dias a contar da emissão (antimicrobiano)'
  return 'antimicrobianos, 10 dias; agonistas de GLP-1, 90 dias (a contar da emissão)'
}

const numerar = (lista: ItemReceita[]) =>
  lista.map((it, i) => `${i + 1}) ${it.titulo.trim()}${it.corpo.trim() ? `\n${it.corpo.trim()}` : ''}`).join('\n\n')

/** Texto corrido: receita comum, depois retenção, controle especial e notificação B à parte; orientações no fim. */
export function textoReceita(itens: ItemReceita[], orientacoes = ''): string {
  const { comum, controleEspecial, notificacaoB, retencao } = separarPorReceita(itens)
  const partes: string[] = []
  if (comum.length) partes.push(numerar(comum))
  if (retencao.length) partes.push(`Receita com retenção (2 vias; validade: ${validadeRetencao(retencao)}):\n${numerar(retencao)}`)
  if (controleEspecial.length) partes.push(`Receita de Controle Especial (2 vias):\n${numerar(controleEspecial)}`)
  if (notificacaoB.length) partes.push(`Emitir à parte, em Notificação de Receita B (azul):\n${numerar(notificacaoB)}`)
  const extra = orientacoes.trim()
  if (extra) partes.push(`Orientações:\n${extra}`)
  return partes.join('\n\n')
}

/** Uma linha por remédio, com via, modo de usar e quantidade, para colar no prontuário. */
export function textoProntuario(itens: ItemReceita[], orientacoes = ''): string {
  const { comum, controleEspecial, notificacaoB, retencao } = separarPorReceita(itens)
  let n = 0
  const linha = (it: ItemReceita) => {
    const [nome, quantidade] = it.titulo.split(/\s*-{3,}\s*/)
    const uso = it.corpo.replace(/\s*\n+\s*/g, ' ').trim().replace(/\.$/, '')
    return `${++n}. ${[nome.trim(), it.med ? viaDe(it.med) : '', uso].filter(Boolean).join(', ')}${quantidade?.trim() ? ` (${quantidade.trim()})` : ''}.`
  }
  const partes: string[] = []
  const bloco = (titulo: string, lista: ItemReceita[]) => { if (lista.length) partes.push(`${titulo}:\n${lista.map(linha).join('\n')}`) }
  bloco('Prescrição', comum)
  bloco('Com retenção de receita (antimicrobiano ou GLP-1)', retencao)
  bloco('Controle especial', controleEspecial)
  bloco('Notificação de Receita B', notificacaoB)
  if (orientacoes.trim()) partes.push(`Orientações dadas:\n${orientacoes.trim()}`)
  return partes.join('\n\n')
}

/** Remédios de catálogo presentes (para o verificador). */
export const medsDaReceita = (itens: ItemReceita[]) => itens.flatMap((it) => (it.med ? [it.med] : []))

/** Sobe ou desce o item dentro do próprio grupo (comum, retenção, controle especial, notificação B). */
export function moverNoGrupo(itens: ItemReceita[], uidItem: string, delta: -1 | 1): ItemReceita[] {
  const i = itens.findIndex((x) => x.uid === uidItem)
  if (i < 0) return itens
  const g = grupoDe(itens[i])
  let j = i + delta
  while (j >= 0 && j < itens.length && grupoDe(itens[j]) !== g) j += delta
  if (j < 0 || j >= itens.length) return itens
  const n = [...itens]
  ;[n[i], n[j]] = [n[j], n[i]]
  return n
}

/** Troca dois itens de lugar (subir/descer). */
export function mover(itens: ItemReceita[], i: number, delta: -1 | 1): ItemReceita[] {
  const j = i + delta
  if (j < 0 || j >= itens.length) return itens
  const n = [...itens]
  ;[n[i], n[j]] = [n[j], n[i]]
  return n
}

// Rascunho só na aba aberta (sessionStorage): some ao fechar o navegador.
const CHAVE = 'plantaofacil.receita.v1'
type Rascunho = { itens: { id: string | null; titulo: string; corpo: string; pictos: boolean; receita?: TipoReceita }[]; orientacoes: string }

export function salvarRascunho(itens: ItemReceita[], orientacoes: string) {
  try {
    const r: Rascunho = { itens: itens.map((it) => ({ id: it.med?.id ?? null, titulo: it.titulo, corpo: it.corpo, pictos: it.pictos, receita: it.receita })), orientacoes }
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
    const itens = r.itens.map((x) => {
      const med = catalogo.find((m) => m.id === x.id) ?? null
      // Do catálogo, vale sempre a regra atual; no item escrito à mão, vale o que foi marcado.
      return { uid: uid(), med, titulo: x.titulo, corpo: x.corpo, pictos: x.pictos, receita: med ? med.receita : x.receita }
    })
    return { itens, orientacoes: r.orientacoes ?? '' }
  } catch {
    return null
  }
}
