export type CriterioCurb = 'C' | 'U' | 'R' | 'B' | '65'

export const CRITERIOS_CURB65: { id: CriterioCurb; texto: string }[] = [
  { id: 'C', texto: 'Confusão mental nova' },
  { id: 'U', texto: 'Ureia > 50 mg/dL' },
  { id: 'R', texto: 'Freq. respiratória ≥ 30 irpm' },
  { id: 'B', texto: 'PAS < 90 ou PAD ≤ 60 mmHg' },
  { id: '65', texto: 'Idade ≥ 65 anos' },
]

export type ResultadoCurb = {
  pontos: number
  nivel: 'baixo' | 'intermediario' | 'alto'
  risco: string
  conduta: string
}

export function calcularCurb65(marcados: Set<CriterioCurb>): ResultadoCurb {
  const pontos = CRITERIOS_CURB65.filter((c) => marcados.has(c.id)).length
  if (pontos <= 1)
    return { pontos, nivel: 'baixo', risco: 'Baixo risco', conduta: 'Considerar tratamento ambulatorial' }
  if (pontos === 2)
    return { pontos, nivel: 'intermediario', risco: 'Risco intermediário', conduta: 'Considerar internação ou observação' }
  return {
    pontos,
    nivel: 'alto',
    risco: 'Alto risco',
    conduta: pontos >= 4 ? 'Internar; avaliar UTI' : 'Internar',
  }
}
