// Motor dos escores da tela única: grupos (escolha uma), itens (marque) e números.
export type Cor = 'alto' | 'medio' | 'baixo'
export type Resultado = { valor: string; texto: string; cor: Cor; detalhe?: string[] }
export type Grupo = { titulo: string; dica?: string; opcoes: [string, number][] }
export type ItemEscore = { texto: string; pontos: number }
export type Numero = { id: string; nome: string; un: string; min: number; max: number; opcional?: boolean }
export type Entrada = {
  /** Pontos escolhidos em cada grupo (null: falta escolher). */
  g: (number | null)[]
  /** Itens marcados, pela posição. */
  i: Set<number>
  /** Números preenchidos e dentro do limite. */
  n: Record<string, number | undefined>
}
export type Faixa = { ate: number; texto: string; cor: Cor }
export type Escore = {
  id: string
  nome: string
  area: string
  apelidos: string
  paraQue: string
  grupos?: Grupo[]
  /** Começa no normal: primeira opção de cada grupo e todos os itens marcados. */
  normal?: boolean
  tituloItens?: string
  itens?: ItemEscore[]
  numeros?: Numero[]
  /** Soma simples: a primeira faixa que alcança o total. */
  faixas?: Faixa[]
  /** Conta própria, no lugar das faixas. */
  conta?: (e: Entrada) => Resultado | null
  /** Só consulta: lista de classes. */
  classes?: [string, string][]
  notas?: string[]
  veja?: { rota: string; nome: string }[]
  refs: string[]
}

export const vazia = (e: Escore): Entrada => ({ g: (e.grupos ?? []).map((g) => (e.normal ? g.opcoes[0][1] : null)), i: new Set(e.normal ? (e.itens ?? []).map((_, k) => k) : []), n: {} })
export const soma = (e: Escore, x: Entrada) => x.g.reduce<number>((a, b) => a + (b ?? 0), 0) + [...x.i].reduce((a, k) => a + (e.itens?.[k]?.pontos ?? 0), 0)
/** Quantos grupos e números obrigatórios ainda faltam. */
export const faltam = (e: Escore, x: Entrada) => x.g.filter((v) => v === null).length + (e.numeros ?? []).filter((n) => !n.opcional && x.n[n.id] === undefined).length

export function resultado(e: Escore, x: Entrada): Resultado | null {
  if (faltam(e, x)) return null
  if (e.conta) return e.conta(x)
  if (!e.faixas) return null
  const t = soma(e, x)
  const f = e.faixas.find((k) => t <= k.ate) ?? e.faixas[e.faixas.length - 1]
  return { valor: `${t.toLocaleString('pt-BR')} ${Math.abs(t) === 1 ? 'ponto' : 'pontos'}`, texto: f.texto, cor: f.cor }
}
