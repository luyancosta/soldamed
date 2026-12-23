// Antitérmicos em pediatria — doses do Documento Científico da SBP (ref. "sbp-febre-2025").
// Calcula em mg e mL a partir da concentração do rótulo. Nunca em gotas: os gotejadores variam.

export type Antitermico = {
  id: 'paracetamol' | 'dipirona' | 'ibuprofeno'
  nome: string
  mgKgMin: number
  mgKgMax: number
  maxMgKgDia?: number
  menorDe1Mes: boolean
  /** Idade mínima (dias) e peso mínimo (kg) do Quadro 1 da SBP 2025. */
  idadeMinDias?: number
  pesoMinKg?: number
  intervalo: string
  observacao: string
}

export const ANTITERMICOS: Antitermico[] = [
  { id: 'paracetamol', nome: 'Paracetamol', mgKgMin: 10, mgKgMax: 15, maxMgKgDia: 75, menorDe1Mes: true, pesoMinKg: 3, intervalo: 'a cada 4 a 6 horas', observacao: 'Único recomendado em menores de 1 mês (dose ajustada pela idade gestacional: discutir com o pediatra). Dose tóxica: 120 mg/kg.' },
  { id: 'dipirona', nome: 'Dipirona', mgKgMin: 10, mgKgMax: 16, maxMgKgDia: 64, menorDe1Mes: false, idadeMinDias: 90, pesoMinKg: 5, intervalo: 'a cada 6 a 8 horas', observacao: 'A partir de 3 meses e 5 kg. Máximo de 40–64 mg/kg/dia: conferir o máximo por idade na bula. A "1 gota por kg" tradicional leva a superdosagem; pode causar hipotensão com dose errada.' },
  { id: 'ibuprofeno', nome: 'Ibuprofeno', mgKgMin: 5, mgKgMax: 10, maxMgKgDia: 40, menorDe1Mes: false, idadeMinDias: 180, pesoMinKg: 5, intervalo: 'a cada 6 a 8 horas', observacao: 'A partir de 6 meses e 5 kg. Evitar na doença renal crônica, na asma induzida por anti-inflamatório e na suspeita de dengue.' },
]

export type ResultadoDose = {
  bloqueado?: string
  mgMin: number
  mgMax: number
  mlMin?: number
  mlMax?: number
  maxDiaMg?: number
}

export function calcularAntitermico(a: Antitermico, pesoKg: number, idadeDias: number | undefined, concMgMl?: number): ResultadoDose | null {
  if (!(pesoKg > 0)) return null
  if (idadeDias !== undefined && idadeDias < 30 && !a.menorDe1Mes)
    return { bloqueado: `${a.nome}: não recomendado em menores de 1 mês. Use paracetamol.`, mgMin: 0, mgMax: 0 }
  if (idadeDias !== undefined && a.idadeMinDias && idadeDias < a.idadeMinDias)
    return { bloqueado: `${a.nome}: a SBP indica a partir de ${a.idadeMinDias === 90 ? '3' : '6'} meses.`, mgMin: 0, mgMax: 0 }
  if (a.pesoMinKg && pesoKg < a.pesoMinKg)
    return { bloqueado: `${a.nome}: a SBP indica acima de ${a.pesoMinKg} kg.`, mgMin: 0, mgMax: 0 }
  const mgMin = a.mgKgMin * pesoKg
  const mgMax = a.mgKgMax * pesoKg
  const temConc = concMgMl !== undefined && concMgMl > 0
  return {
    mgMin,
    mgMax,
    mlMin: temConc ? mgMin / concMgMl! : undefined,
    mlMax: temConc ? mgMax / concMgMl! : undefined,
    maxDiaMg: a.maxMgKgDia ? a.maxMgKgDia * pesoKg : undefined,
  }
}

// ---------- Bronquiolite viral aguda (Ministério da Saúde, 2026: "ms-bronquiolite-2026") ----------
export const BVA_GRAVE = [
  'Gemência, batimento de asa do nariz ou balanço da cabeça',
  'Letargia ou muito irritado',
  'Apneia ou cianose',
  'Não aceita o peito nem a mamadeira',
]
export const BVA_MODERADA = ['Tiragem moderada', 'Irritado, mas consolável', 'Mamando menos']
export const BVA_OUTROS = [
  'Desidratado',
  'Prematuro, cardiopata, doença pulmonar, imunodeficiência, Down ou doença neuromuscular',
  'Família sem condição de vigiar ou longe do hospital',
]

export const limiteTaquipneia = (idadeMeses: number) => (idadeMeses < 2 ? 60 : idadeMeses < 12 ? 50 : 40)

export function avaliarBronquiolite(idadeMeses: number | undefined, fr: number | undefined, sat: number | undefined, graves: number, moderados: ReadonlySet<number>, outros: ReadonlySet<number>) {
  if (idadeMeses === undefined || sat === undefined || !(idadeMeses >= 0 && idadeMeses < 24) || !(sat >= 50 && sat <= 100)) return null
  if (fr !== undefined && !(fr >= 10 && fr <= 150)) return null
  const taquipneia = fr === undefined ? undefined : fr > limiteTaquipneia(idadeMeses)
  const gravidade = graves > 0 || sat < 90 ? ('grave' as const) : moderados.size > 0 || sat <= 92 ? ('moderada' as const) : ('leve' as const)
  const internar =
    gravidade === 'grave' || sat < 92 || idadeMeses < 2 || moderados.has(2) || outros.has(0)
      ? ('sim' as const)
      : gravidade === 'moderada' || outros.size > 0
        ? ('avaliar' as const)
        : ('nao' as const)
  return { gravidade, taquipneia, internar, oxigenio: sat <= 92 }
}

/** Cateter nasal de alto fluxo: fluxo inicial e de desmame (Apêndice A do guia), para menores de 2 anos. */
export function altoFluxo(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 2 && pesoKg <= 20)) return null
  if (pesoKg <= 12) return { inicial: `${Math.round(pesoKg * 20) / 10}`.replace('.', ','), desmame: `${Math.round(pesoKg * 10) / 10}`.replace('.', ',') }
  if (pesoKg < 16) return { inicial: '25 a 30', desmame: '15' }
  return { inicial: '35', desmame: '18' }
}

// ---------- Crupe (Einstein, 2022: "einstein-laringite-2022") ----------
export const CRUPE_NIVEIS = [
  { quadro: 'Tosse de cachorro, sem estridor em repouso', nome: 'Leve', nivel: 'baixo', adrenalina: false },
  { quadro: 'Estridor mesmo em repouso, criança calma ou pouco agitada', nome: 'Moderado', nivel: 'intermediario', adrenalina: false },
  { quadro: 'Estridor forte, agitação ou confusão', nome: 'Grave', nivel: 'alto', adrenalina: true },
  { quadro: 'Estridor quase some, sonolento, cianose', nome: 'Ameaça à vida', nivel: 'alto', adrenalina: true },
] as const

export function dosesCrupe(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 3 && pesoKg <= 60)) return null
  const r1 = (n: number) => Math.round(n * 10) / 10
  const dexaMg = r1(Math.min(0.6 * pesoKg, 10))
  return {
    dexaMg,
    /** Ampola de 4 mg/mL. */
    dexaMl: r1(dexaMg / 4),
    /** Adrenalina 1:1000 (1 mg/mL), sem diluir, na nebulização. */
    adrenalinaMl: r1(Math.min(0.5 * pesoKg, 5)),
    prednisolonaMg: [r1(Math.min(pesoKg, 60)), r1(Math.min(2 * pesoKg, 60))] as const,
  }
}
