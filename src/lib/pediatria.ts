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
