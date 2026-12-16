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

/** ABCD2 do AIT. Risco de AVC em 7 dias pelo resumo do TelessaúdeRS (2016). */
export type EntradaAbcd2 = {
  idade60: boolean
  pa140x90: boolean
  clinica: 'fraqueza' | 'fala' | 'outro'
  duracao: 'ate10' | '10a59' | '60mais'
  diabetes: boolean
}
export function calcularAbcd2(e: EntradaAbcd2) {
  const pontos =
    (e.idade60 ? 1 : 0) +
    (e.pa140x90 ? 1 : 0) +
    (e.clinica === 'fraqueza' ? 2 : e.clinica === 'fala' ? 1 : 0) +
    (e.duracao === '60mais' ? 2 : e.duracao === '10a59' ? 1 : 0) +
    (e.diabetes ? 1 : 0)
  const risco7d = pontos >= 6 ? '≈ 31%' : pontos === 5 ? '≈ 12%' : '≈ 0,4%'
  return { pontos, risco7d, altoRisco: pontos >= 4 }
}

/** CIWA-Ar: 9 itens de 0 a 7 e orientação de 0 a 4 (máx. 67). Faixas do HC-UFMG (2023). */
export function classificarCiwa(itens: number[]) {
  const total = itens.reduce((a, b) => a + b, 0)
  const gravidade = total >= 20 ? 'grave' : total >= 10 ? 'moderada' : 'leve'
  return { total, gravidade, podeAmbulatorio: total <= 15, medicarSeSintomas: total > 8 } as const
}

/** Wells para TEP (critérios do protocolo HUWC-UFC, 2017). */
export const WELLS_TEP: { texto: string; pontos: number }[] = [
  { texto: 'Sinais clínicos de TVP', pontos: 3 },
  { texto: 'TEP é a hipótese mais provável', pontos: 3 },
  { texto: 'FC acima de 100 bpm', pontos: 1.5 },
  { texto: 'Cirurgia nas últimas 4 semanas ou imobilização ≥3 dias', pontos: 1.5 },
  { texto: 'TVP ou TEP prévios', pontos: 1.5 },
  { texto: 'Hemoptise', pontos: 1 },
  { texto: 'Câncer ativo', pontos: 1 },
]
export function calcularWellsTep(marcados: Set<number>, idade?: number) {
  const pontos = [...marcados].reduce((a, i) => a + (WELLS_TEP[i]?.pontos ?? 0), 0)
  const probabilidade = pontos >= 7 ? 'alta' : pontos >= 2 ? 'intermediária' : 'baixa'
  const corteDDimero = idade !== undefined && Number.isFinite(idade) && idade > 50 ? Math.round(idade * 10) : 500
  return { pontos, probabilidade, usarDDimero: pontos < 7, corteDDimero } as const
}
