// Lê a gasometria em etapas: qual é o distúrbio, se a compensação é a esperada e o hiato aniônico.
// Fórmulas e faixas: Manual MSD, "Distúrbios ácido-base" e tabela de compensações (msd-acido-base).
export type EntradaGaso = { ph?: number; pco2?: number; hco3?: number; na?: number; cl?: number; albumina?: number; pao2?: number; fio2?: number }
export type LeituraGaso = {
  titulo: string
  passos: { nome: string; texto: string; alerta?: boolean }[]
  causas: string[]
  /** Linha pronta para o prontuário. */
  linha: string
}

const f = (v: number, casas = 0) => v.toFixed(casas).replace('.', ',')
const entre = (v: number | undefined, a: number, b: number): v is number => v !== undefined && Number.isFinite(v) && v >= a && v <= b

export function errosGaso(e: EntradaGaso): string[] {
  const x: string[] = []
  const olha = (v: number | undefined, a: number, b: number, nome: string) => { if (v !== undefined && !entre(v, a, b)) x.push(`${nome} fora do possível (${String(a).replace('.', ',')} a ${b}): confira.`) }
  olha(e.ph, 6.5, 7.9, 'pH'); olha(e.pco2, 5, 150, 'PaCO₂'); olha(e.hco3, 1, 60, 'HCO₃'); olha(e.na, 90, 200, 'Sódio'); olha(e.cl, 50, 160, 'Cloro')
  olha(e.albumina, 0.5, 6.5, 'Albumina (g/dL)'); olha(e.pao2, 15, 700, 'PaO₂'); olha(e.fio2, 21, 100, 'FiO₂ (%)')
  return x
}

const CAUSAS = {
  hiato: 'Hiato alto: cetoacidose (diabetes, álcool, jejum), lactato, doença renal, intoxicação por metanol, etilenoglicol ou salicilato.',
  semHiato: 'Hiato normal: diarreia, muito soro fisiológico, acidose tubular renal, acetazolamida.',
  alcMet: 'Vômitos ou sonda gástrica aberta, diurético, potássio baixo, excesso de corticoide ou aldosterona.',
  aciResp: 'DPOC, asma grave, sedação ou opioide, fraqueza muscular, obstrução de via aérea.',
  alcResp: 'Dor, ansiedade, febre, sepse, embolia pulmonar, pneumonia, gravidez, salicilato, ventilador rápido demais.',
}

export function lerGasometria(e: EntradaGaso): LeituraGaso | null {
  const { ph, pco2, hco3 } = e
  if (!entre(ph, 6.5, 7.9) || !entre(pco2, 5, 150) || !entre(hco3, 1, 60) || errosGaso(e).length) return null
  const passos: LeituraGaso['passos'] = []
  const causas: string[] = []
  const phCalc = 6.1 + Math.log10(hco3 / (0.0307 * pco2))
  if (Math.abs(phCalc - ph) > 0.08)
    passos.push({ nome: 'Os números combinam?', texto: `Não: com esse HCO₃ e essa PaCO₂, o pH seria perto de ${f(phCalc, 2)}. Confira a digitação ou repita a coleta antes de usar.`, alerta: true })

  const acid = ph < 7.35, alc = ph > 7.45
  const hBaixo = hco3 < 22, hAlto = hco3 > 26, cBaixo = pco2 < 35, cAlto = pco2 > 45
  let titulo = ''
  const extras: string[] = []
  let acidoseMetab = false

  if (acid && hBaixo && cAlto) { titulo = 'Acidose mista: metabólica e respiratória'; acidoseMetab = true; causas.push(CAUSAS.aciResp) }
  else if (alc && hAlto && cBaixo) { titulo = 'Alcalose mista: metabólica e respiratória'; causas.push(CAUSAS.alcMet, CAUSAS.alcResp) }
  else if (acid && hBaixo) { titulo = 'Acidose metabólica'; acidoseMetab = true }
  else if (acid && cAlto) { titulo = 'Acidose respiratória'; causas.push(CAUSAS.aciResp) }
  else if (alc && hAlto) { titulo = 'Alcalose metabólica'; causas.push(CAUSAS.alcMet) }
  else if (alc && cBaixo) { titulo = 'Alcalose respiratória'; causas.push(CAUSAS.alcResp) }
  else if (!acid && !alc && hBaixo && cBaixo) { titulo = 'Distúrbio misto: acidose metabólica e alcalose respiratória'; acidoseMetab = true; causas.push('Pensar em sepse e em intoxicação por salicilato.') }
  else if (!acid && !alc && hAlto && cAlto) { titulo = 'Distúrbio misto: acidose respiratória e alcalose metabólica'; causas.push('Comum no DPOC em uso de diurético ou com vômitos.') }
  else if (!acid && !alc && !hBaixo && !hAlto && !cBaixo && !cAlto) titulo = 'pH, PaCO₂ e HCO₃ normais'
  else titulo = acid ? 'Acidemia sem distúrbio claro' : alc ? 'Alcalemia sem distúrbio claro' : 'Alteração leve, com pH normal'

  passos.push({ nome: 'pH', texto: `${f(ph, 2)}: ${acid ? 'baixo (acidemia)' : alc ? 'alto (alcalemia)' : 'normal'}. PaCO₂ ${cBaixo ? 'baixa' : cAlto ? 'alta' : 'normal'}, HCO₃ ${hBaixo ? 'baixo' : hAlto ? 'alto' : 'normal'}.`, alerta: ph < 7.2 || ph > 7.6 })
  if (titulo.startsWith('Distúrbio misto')) passos.push({ nome: 'Por que misto', texto: 'A compensação não leva o pH de volta ao normal. pH normal com os dois alterados quer dizer dois problemas ao mesmo tempo.', alerta: true })

  // Compensação
  if (titulo === 'Acidose metabólica') {
    const alvo = 1.5 * hco3 + 8
    const faixa = `${f(alvo - 2)} a ${f(alvo + 2)}`
    if (pco2 > alvo + 2) { extras.push('acidose respiratória associada'); passos.push({ nome: 'Compensação (Winter)', texto: `PaCO₂ esperada: ${faixa}. Está em ${f(pco2)}, acima: há também acidose respiratória. O paciente pode estar cansando.`, alerta: true }) }
    else if (pco2 < alvo - 2) { extras.push('alcalose respiratória associada'); passos.push({ nome: 'Compensação (Winter)', texto: `PaCO₂ esperada: ${faixa}. Está em ${f(pco2)}, abaixo: há também alcalose respiratória.`, alerta: true }) }
    else passos.push({ nome: 'Compensação (Winter)', texto: `PaCO₂ esperada: ${faixa}. Está em ${f(pco2)}: compensação adequada.` })
  } else if (titulo === 'Alcalose metabólica') {
    const d = hco3 - 24
    const lo = Math.min(55, 40 + 0.6 * d) - 2, hi = Math.min(55, 40 + 0.75 * d) + 2
    const faixa = `${f(lo)} a ${f(hi)}`
    if (pco2 > hi) { extras.push('acidose respiratória associada'); passos.push({ nome: 'Compensação', texto: `PaCO₂ esperada: ${faixa}. Está em ${f(pco2)}, acima: há também acidose respiratória.`, alerta: true }) }
    else if (pco2 < lo) { extras.push('alcalose respiratória associada'); passos.push({ nome: 'Compensação', texto: `PaCO₂ esperada: ${faixa}. Está em ${f(pco2)}, abaixo: há também alcalose respiratória.`, alerta: true }) }
    else passos.push({ nome: 'Compensação', texto: `PaCO₂ esperada: ${faixa}. Está em ${f(pco2)}: compensação adequada.` })
  } else if (titulo === 'Acidose respiratória' || titulo === 'Alcalose respiratória') {
    const acidose = titulo === 'Acidose respiratória'
    const d = Math.abs(pco2 - 40) / 10
    const s = acidose ? 1 : -1
    // [menor mudança, maior mudança] do HCO3 para cada 10 mmHg
    const aguda = [1, 2], cronica = acidose ? [3, 4] : [4, 5]
    const mudou = (hco3 - 24) * s // quanto o HCO3 andou no sentido da compensação
    const faixa = (p: number[]) => { const v = [24 + s * p[0] * d, 24 + s * p[1] * d].sort((x, y) => x - y); return `${f(v[0])} a ${f(v[1])}` }
    const base = `HCO₃ esperado: ${faixa(aguda)} se aguda, ${faixa(cronica)} se crônica. Está em ${f(hco3)}: `
    if (mudou < aguda[0] * d - 2) { extras.push(acidose ? 'acidose metabólica associada' : 'alcalose metabólica associada'); passos.push({ nome: 'Compensação', texto: `${base}não compensou, há também ${acidose ? 'acidose' : 'alcalose'} metabólica.`, alerta: true }) }
    else if (mudou > cronica[1] * d + 2) { extras.push(acidose ? 'alcalose metabólica associada' : 'acidose metabólica associada'); passos.push({ nome: 'Compensação', texto: `${base}passou do esperado, há também ${acidose ? 'alcalose' : 'acidose'} metabólica.`, alerta: true }) }
    else if (mudou <= aguda[1] * d + 0.5) { extras.push('aguda'); passos.push({ nome: 'Compensação', texto: `${base}combina com quadro agudo.` }) }
    else if (mudou >= cronica[0] * d - 0.5) { extras.push('crônica'); passos.push({ nome: 'Compensação', texto: `${base}combina com quadro crônico.` }) }
    else { extras.push('entre aguda e crônica'); passos.push({ nome: 'Compensação', texto: `${base}entre os dois. Pode ser crônico que agudizou.` }) }
  }

  // Hiato aniônico
  let ag: number | undefined
  if (entre(e.na, 90, 200) && entre(e.cl, 50, 160)) {
    const bruto = e.na - (e.cl + hco3)
    ag = entre(e.albumina, 0.5, 6.5) ? bruto + 2.5 * (4 - e.albumina) : bruto
    const nome = e.albumina !== undefined ? `${f(bruto)}, corrigido pela albumina ${f(ag)}` : f(ag)
    const alto = ag > 12
    passos.push({ nome: 'Hiato aniônico', texto: `${nome} (normal até 12)${alto ? ': alto, há acidose metabólica mesmo que o pH não mostre' : ''}.${e.albumina === undefined ? ' Com albumina baixa o hiato verdadeiro é maior: informe a albumina.' : ''}`, alerta: alto })
    if (alto) {
      causas.unshift(CAUSAS.hiato)
      const previo = hco3 + (ag - 12)
      if (previo > 29) { extras.push('alcalose metabólica associada'); passos.push({ nome: 'Diferença delta', texto: `HCO₃ sem o ácido extra seria ${f(previo)}, acima do normal: há também alcalose metabólica (vômitos, diurético).`, alerta: true }) }
      else if (previo < 22) { extras.push('acidose de hiato normal associada'); passos.push({ nome: 'Diferença delta', texto: `HCO₃ sem o ácido extra seria ${f(previo)}, ainda baixo: há também acidose com hiato normal (diarreia, soro fisiológico).`, alerta: true }) }
      else passos.push({ nome: 'Diferença delta', texto: `HCO₃ sem o ácido extra seria ${f(previo)}, normal: só a acidose de hiato alto.` })
      if (!acidoseMetab && !titulo.includes('metabólica')) extras.push('hiato aniônico alto')
    } else if (acidoseMetab) causas.unshift(CAUSAS.semHiato)
  } else if (acidoseMetab) {
    passos.push({ nome: 'Hiato aniônico', texto: 'Falta sódio e cloro: sem eles não dá para separar as causas.' })
    causas.unshift(CAUSAS.hiato, CAUSAS.semHiato)
  }

  let pf: number | undefined
  if (entre(e.pao2, 15, 700) && entre(e.fio2, 21, 100)) {
    pf = e.pao2 / (e.fio2 / 100)
    passos.push({ nome: 'Relação PaO₂/FiO₂', texto: `${f(pf)}.${pf < 300 ? ' Abaixo de 300: a troca de oxigênio está ruim.' : ''}`, alerta: pf < 300 })
  }

  const unicos = [...new Set(extras)]
  const comExtras = unicos.length ? `${titulo} (${unicos.join('; ')})` : titulo
  const linha = [
    `Gasometria: pH ${f(ph, 2)}, PaCO2 ${f(pco2)}, HCO3 ${f(hco3, 1)}`,
    e.pao2 !== undefined ? `PaO2 ${f(e.pao2)}${e.fio2 !== undefined ? ` com FiO2 ${f(e.fio2)}%` : ''}` : '',
    pf !== undefined ? `P/F ${f(pf)}` : '',
    ag !== undefined ? `hiato aniônico ${f(ag)}` : '',
  ].filter(Boolean).join(', ') + `. ${comExtras}.`
  return { titulo: comExtras, passos, causas: [...new Set(causas)], linha }
}
