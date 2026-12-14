import type { Medicamento } from '../data/medicamentos'

export type Alerta = { nivel: 'grave' | 'atencao'; texto: string }

const IECA = new Set(['enalapril-10'])
const BRA = new Set(['losartana-50'])
const MEXEM_POTASSIO = new Set(['enalapril-10', 'losartana-50', 'hctz-25'])

/** Regras simples de checagem. Cada regra nova precisa de referência e revisão médica. */
export function verificarPrescricao(itens: Medicamento[]): Alerta[] {
  const ids = new Set(itens.map((m) => m.id))
  const alertas: Alerta[] = []
  const temIeca = [...ids].some((id) => IECA.has(id))
  const temBra = [...ids].some((id) => BRA.has(id))
  if (temIeca && temBra)
    alertas.push({ nivel: 'grave', texto: 'IECA + BRA juntos: associação não recomendada (risco de hipercalemia e lesão renal).' })
  const repetidos = itens.filter((m, i) => itens.findIndex((x) => x.id === m.id) !== i)
  if (repetidos.length) alertas.push({ nivel: 'grave', texto: `Medicamento repetido: ${repetidos[0].nome}.` })
  if ([...ids].some((id) => MEXEM_POTASSIO.has(id)))
    alertas.push({ nivel: 'atencao', texto: 'Pedir potássio e creatinina no seguimento.' })
  return alertas
}

export function textoDaReceita(itens: Medicamento[]): string {
  return itens.map((m, i) => `${i + 1}) ${m.nome} ------ ${m.quantidade}\n${m.posologia}`).join('\n\n')
}
