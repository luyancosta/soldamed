// Critérios de classificação: ACR/EULAR 2010 (PCDT da artrite reumatoide, 2026) e EULAR/ACR 2019 (PCDT do lúpus, 2022).
export const AR_ITENS: { titulo: string; opcoes: [string, number][] }[] = [
  {
    titulo: 'Articulações inchadas ou dolorosas',
    opcoes: [
      ['1 grande (ombro, cotovelo, quadril, joelho, tornozelo)', 0],
      ['2 a 10 grandes', 1],
      ['1 a 3 pequenas (dedos, punhos, dedos do pé)', 2],
      ['4 a 10 pequenas', 3],
      ['Mais de 10, com pelo menos 1 pequena', 5],
    ],
  },
  { titulo: 'Fator reumatoide e anti-CCP', opcoes: [['Os dois negativos', 0], ['Um positivo baixo (até 3 vezes o limite)', 2], ['Um positivo alto (mais de 3 vezes o limite)', 3]] },
  { titulo: 'VHS e PCR', opcoes: [['Os dois normais', 0], ['Um alterado', 1]] },
  { titulo: 'Há quanto tempo', opcoes: [['Menos de 6 semanas', 0], ['6 semanas ou mais', 1]] },
]
export const pontosAr = (r: (number | null)[]) => AR_ITENS.reduce((s, it, i) => s + (r[i] === null || r[i] === undefined ? 0 : it.opcoes[r[i]!][1]), 0)

/** Em cada grupo só conta o item que vale mais. */
export const LUPUS_GRUPOS: { titulo: string; clinico: boolean; itens: [string, number][] }[] = [
  { titulo: 'Geral', clinico: true, itens: [['Febre sem outra causa', 2]] },
  { titulo: 'Sangue', clinico: true, itens: [['Leucócitos baixos', 3], ['Plaquetas baixas', 4], ['Anemia hemolítica autoimune', 4]] },
  { titulo: 'Cérebro', clinico: true, itens: [['Delirium', 2], ['Psicose', 3], ['Convulsão', 5]] },
  { titulo: 'Pele e boca', clinico: true, itens: [['Queda de cabelo sem cicatriz', 2], ['Feridas na boca', 2], ['Lúpus subagudo ou discoide', 4], ['Lúpus agudo (asa de borboleta)', 6]] },
  { titulo: 'Pleura e coração', clinico: true, itens: [['Derrame pleural ou pericárdico', 5], ['Pericardite aguda', 6]] },
  { titulo: 'Articulações', clinico: true, itens: [['Inchaço, ou dor com 30 minutos de rigidez, em 2 ou mais', 6]] },
  { titulo: 'Rim', clinico: true, itens: [['Proteína na urina de 0,5 g por dia ou mais', 4], ['Biópsia classe II ou V', 8], ['Biópsia classe III ou IV', 10]] },
  { titulo: 'Antifosfolípides', clinico: false, itens: [['Anticardiolipina, anti-beta-2 ou anticoagulante lúpico', 2]] },
  { titulo: 'Complemento', clinico: false, itens: [['C3 ou C4 baixo', 3], ['C3 e C4 baixos', 4]] },
  { titulo: 'Anticorpos do lúpus', clinico: false, itens: [['Anti-DNA ou anti-Sm', 6]] },
]
export function pontosLupus(marcados: Set<string>) {
  let total = 0
  let clinico = false
  LUPUS_GRUPOS.forEach((g, i) => {
    const m = Math.max(0, ...g.itens.map(([, p], j) => (marcados.has(`${i}-${j}`) ? p : 0)))
    total += m
    if (m > 0 && g.clinico) clinico = true
  })
  return { total, clinico, classifica: total >= 10 && clinico }
}
