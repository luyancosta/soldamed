// Cálculos do Plantão para anafilaxia e hipercalemia.
// Doses: Consenso Brasileiro de Alergia Alimentar 2018 (SBP/ASBAI) e protocolo de
// distúrbios do potássio (HGEC 2020). Conferir sempre com o protocolo do serviço.

export type DoseAdrenalina = { mg: number; ml: number; limitada: boolean; teto: number }

/** Adrenalina IM 1 mg/mL: 0,01 mg/kg, teto 0,3 mg (criança) ou 0,5 mg (adolescente/adulto). */
export function doseAdrenalina(pesoKg: number, crianca: boolean): DoseAdrenalina | null {
  if (!Number.isFinite(pesoKg) || pesoKg <= 0 || pesoKg > 300) return null
  const teto = crianca ? 0.3 : 0.5
  const bruta = Math.round(pesoKg * 0.01 * 100) / 100
  const mg = Math.min(bruta, teto)
  return { mg, ml: mg, limitada: bruta > teto, teto }
}

/** Volume inicial na anafilaxia. Criança: 5–10 mL/kg em 5 min e 30 mL/kg na 1ª hora. */
export function volumeAnafilaxia(pesoKg: number, crianca: boolean) {
  if (!Number.isFinite(pesoKg) || pesoKg <= 0 || pesoKg > 300) return null
  if (!crianca) return { texto: '1 a 2 L de SF 0,9% ou Ringer, em infusão rápida, guiada por pulso e PA.' }
  const a = Math.round(pesoKg * 5)
  const b = Math.round(pesoKg * 10)
  const h = Math.round(pesoKg * 30)
  return { texto: `${a}–${b} mL nos primeiros 5 min e até ${h} mL na 1ª hora (SF 0,9% ou Ringer).` }
}

export type NivelK = 'urgencia' | 'atencao' | 'normal'

/** Classifica a hipercalemia pelo potássio, ECG e situação de risco. */
export function classificarHipercalemia(k: number, ecgAlterado: boolean, risco: boolean): NivelK | null {
  if (!Number.isFinite(k) || k <= 0 || k > 15) return null
  if (ecgAlterado || k > 6.5) return 'urgencia'
  if (k > 5.5 && risco) return 'urgencia'
  if (k > 5.0) return 'atencao'
  return 'normal'
}

export type CorrecaoNa = {
  /** Sódio máximo aceitável em 24 h. */
  teto24h: number
  /** Subida máxima em 24 h (mEq/L). */
  limite: number
  /** Água corporal total estimada (L). */
  act: number
  /** mEq de Na para subir 1 mEq/L e o volume de NaCl 3% correspondente (estimativa grosseira). */
  meqPorPonto: number
  mlNaCl3PorPonto: number
  /** Bolus de NaCl 3% para sintomas graves. */
  bolusMl: number
}

/**
 * Hiponatremia: teto de correção e estimativa de volume de NaCl 3%.
 * Fonte: Curra et al. (Acta Médica, 2018): limite 10–12 mEq/L em 24 h (8 no alto risco);
 * mEq = fração de água × peso × ΔNa (0,6 homem, 0,5 mulher, −10% em idoso); NaCl 3% = 513 mEq/L.
 */
export function correcaoHiponatremia(na: number, pesoKg: number, mulher: boolean, idoso: boolean, altoRisco: boolean, cronica: boolean): CorrecaoNa | null {
  if (!Number.isFinite(na) || na < 90 || na >= 135) return null
  if (!Number.isFinite(pesoKg) || pesoKg <= 0 || pesoKg > 300) return null
  const fracao = (mulher ? 0.5 : 0.6) - (idoso ? 0.1 : 0)
  const act = Math.round(fracao * pesoKg * 10) / 10
  const limite = altoRisco ? 8 : 10
  const meqPorPonto = Math.round(act * 10) / 10
  return {
    teto24h: na + limite,
    limite,
    act,
    meqPorPonto,
    mlNaCl3PorPonto: Math.round((act / 513) * 1000),
    bolusMl: cronica ? 100 : 150,
  }
}
