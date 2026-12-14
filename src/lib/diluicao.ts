// Calculadora de infusão contínua em mcg/kg/min. Aritmética pura: a diluição e a dose
// devem vir do protocolo do serviço. Não há valores padrão de propósito.

export type EntradaDiluicao = {
  massaMg: number // total de fármaco na solução (mg)
  volumeMl: number // volume final da solução (mL)
  pesoKg: number
}

export function concentracaoMcgPorMl({ massaMg, volumeMl }: Pick<EntradaDiluicao, 'massaMg' | 'volumeMl'>): number {
  if (!(massaMg > 0) || !(volumeMl > 0)) return NaN
  return (massaMg * 1000) / volumeMl
}

/** Dose (mcg/kg/min) → vazão (mL/h). */
export function vazaoMlH(e: EntradaDiluicao, doseMcgKgMin: number): number {
  const c = concentracaoMcgPorMl(e)
  if (!(e.pesoKg > 0) || !(doseMcgKgMin >= 0) || Number.isNaN(c)) return NaN
  return (doseMcgKgMin * e.pesoKg * 60) / c
}

/** Vazão (mL/h) → dose (mcg/kg/min). */
export function doseMcgKgMin(e: EntradaDiluicao, mlH: number): number {
  const c = concentracaoMcgPorMl(e)
  if (!(e.pesoKg > 0) || !(mlH >= 0) || Number.isNaN(c)) return NaN
  return (mlH * c) / (e.pesoKg * 60)
}
