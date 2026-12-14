import { principioAtivo, type Medicamento } from '../data/medicamentos'

export type Alerta = { nivel: 'grave' | 'atencao'; texto: string }

const IECA = new Set(['enalapril-10'])
const BRA = new Set(['losartana-50'])
/** Classes em que dois itens juntos costumam ser duplicidade terapêutica. */
const CLASSES: { nome: string; ids: Set<string> }[] = [
  { nome: 'duas estatinas', ids: new Set(['sinvastatina-40', 'atorvastatina-40']) },
  { nome: 'duas sulfonilureias', ids: new Set(['gliclazida-mr-30', 'glibenclamida-5']) },
  { nome: 'dois antibióticos para cistite', ids: new Set(['fosfomicina-3g', 'nitrofurantoina-100']) },
]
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
  else {
    const mesmoAtivo = itens.find((m, i) => itens.findIndex((x) => principioAtivo(x) === principioAtivo(m)) !== i)
    if (mesmoAtivo)
      alertas.push({ nivel: 'grave', texto: `Mesmo princípio ativo em duas apresentações (${principioAtivo(mesmoAtivo)}): somar as doses ou deixar uma só.` })
  }
  for (const c of CLASSES)
    if (itens.filter((m) => c.ids.has(m.id)).length > 1)
      alertas.push({ nivel: 'grave', texto: `Duplicidade terapêutica: ${c.nome} na mesma receita.` })
  if (ids.has('paracetamol-750') || ids.has('paracetamol-500'))
    alertas.push({ nivel: 'atencao', texto: 'Paracetamol: orientar a não somar com antigripais que também têm paracetamol (máx. 4 g/dia).' })
  if ([...ids].some((id) => MEXEM_POTASSIO.has(id)))
    alertas.push({ nivel: 'atencao', texto: 'Pedir potássio e creatinina no seguimento.' })
  return alertas
}

export function textoDaReceita(itens: Medicamento[]): string {
  return itens.map((m, i) => `${i + 1}) ${m.nome} ------ ${m.quantidade}\n${m.posologia}`).join('\n\n')
}
