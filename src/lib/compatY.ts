import { Y_INCOMPATIVEL, Y_NOMES, Y_SEM_DADO } from '../data/compatY'

export type RelacaoY = 'compativel' | 'incompativel' | 'sem-dado'
const tem = (t: Record<string, string>, a: string, b: string) => (t[a]?.split(' ').includes(b) ?? false) || (t[b]?.split(' ').includes(a) ?? false)

/** Dois remédios na mesma linha. Null quando algum não está no guia, ou é o mesmo. */
export function relacaoY(a: string, b: string): RelacaoY | null {
  if (a === b || !(a in Y_NOMES) || !(b in Y_NOMES)) return null
  return tem(Y_INCOMPATIVEL, a, b) ? 'incompativel' : tem(Y_SEM_DADO, a, b) ? 'sem-dado' : 'compativel'
}
/** Todos os pares de uma lista, do pior para o melhor. */
export function paresY(ids: string[]): { a: string; b: string; r: RelacaoY }[] {
  const o: Record<RelacaoY, number> = { incompativel: 0, 'sem-dado': 1, compativel: 2 }
  return ids.flatMap((a, i) => ids.slice(i + 1).map((b) => ({ a, b, r: relacaoY(a, b) })))
    .filter((p): p is { a: string; b: string; r: RelacaoY } => p.r !== null)
    .sort((x, y) => o[x.r] - o[y.r])
}
