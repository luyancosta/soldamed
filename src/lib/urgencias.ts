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
