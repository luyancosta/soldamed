import lista from '../data/referencias.json'

export type Referencia = {
  id: string
  titulo: string
  orgao: string
  ano: number
  citacao: string
  doi: string
  url: string
  /** Data (AAAA-MM-DD) em que alguém conferiu que esta ainda é a versão mais recente. */
  verificadoEm: string
  observacao?: string
  /** Preenchido quando a referência ainda precisa ser confirmada por alguém. */
  pendente?: string
  /** Área da aba Diretrizes (só para diretrizes e protocolos). */
  area?: string
}

/** Depois deste prazo, a referência aparece com aviso "rever" no app e falha o teste. */
export const PRAZO_REVISAO_DIAS = 180

export const referencias: Referencia[] = lista

export function getReferencia(id: string): Referencia {
  const r = referencias.find((x) => x.id === id)
  if (!r) throw new Error(`Referência desconhecida: ${id}`)
  return r
}

export function diasDesdeVerificacao(r: Referencia, hoje: Date = new Date()): number {
  const v = new Date(r.verificadoEm + 'T00:00:00')
  return Math.floor((hoje.getTime() - v.getTime()) / 86_400_000)
}

export function precisaRevisar(r: Referencia, hoje: Date = new Date()): boolean {
  return !!r.pendente || diasDesdeVerificacao(r, hoje) > PRAZO_REVISAO_DIAS
}

export function formatarData(iso: string): string {
  const [a, m, d] = iso.split('-')
  return `${d}/${m}/${a}`
}
