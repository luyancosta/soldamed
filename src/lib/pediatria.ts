// Antitérmicos em pediatria — doses do Documento Científico da SBP (ref. "sbp-febre-2021").
// Calcula em mg e mL a partir da concentração do rótulo. Nunca em gotas: os gotejadores variam.

export type Antitermico = {
  id: 'paracetamol' | 'dipirona' | 'ibuprofeno'
  nome: string
  mgKgMin: number
  mgKgMax: number
  maxMgKgDia?: number
  menorDe1Mes: boolean
  observacao: string
}

export const ANTITERMICOS: Antitermico[] = [
  { id: 'paracetamol', nome: 'Paracetamol', mgKgMin: 10, mgKgMax: 15, maxMgKgDia: 75, menorDe1Mes: true, observacao: 'Único recomendado em menores de 1 mês (dose ajustada pela idade gestacional: discutir com o pediatra). Dose tóxica: 120 mg/kg.' },
  { id: 'dipirona', nome: 'Dipirona', mgKgMin: 10, mgKgMax: 12, menorDe1Mes: false, observacao: 'A "1 gota por kg" tradicional leva a superdosagem. Pode causar hipotensão, sobretudo com dose errada.' },
  { id: 'ibuprofeno', nome: 'Ibuprofeno', mgKgMin: 5, mgKgMax: 10, menorDe1Mes: false, observacao: 'Evitar na asma induzida por anti-inflamatório. Conferir na bula a idade mínima e a dose máxima diária.' },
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
