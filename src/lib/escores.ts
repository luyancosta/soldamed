// Escores e cálculos da Fase 3. Cada função cita a referência usada no app.

// ---------- HEART (ref. "sbc-dor-toracica-2025") ----------
export type ItemHeart = { id: 'H' | 'E' | 'A' | 'R' | 'T'; nome: string; opcoes: string[] }

export const HEART: ItemHeart[] = [
  { id: 'H', nome: 'História', opcoes: ['Pouco suspeita', 'Moderadamente suspeita', 'Altamente suspeita'] },
  { id: 'E', nome: 'ECG', opcoes: ['Normal', 'Alteração inespecífica da repolarização', 'Infradesnível de ST significativo'] },
  { id: 'A', nome: 'Idade', opcoes: ['< 45 anos', '45–64 anos', '≥ 65 anos'] },
  { id: 'R', nome: 'Fatores de risco', opcoes: ['Nenhum', '1–2 fatores', '≥ 3 fatores ou doença aterosclerótica conhecida'] },
  { id: 'T', nome: 'Troponina', opcoes: ['≤ limite normal', '1–3× o limite', '> 3× o limite'] },
]

export function classificarHeart(total: number) {
  if (total <= 3) return { nivel: 'baixo' as const, risco: 'Baixo risco', texto: 'Baixo risco de eventos cardiovasculares maiores em 6 semanas.' }
  if (total <= 6) return { nivel: 'intermediario' as const, risco: 'Risco médio', texto: 'Risco médio: observação, troponina seriada e investigação.' }
  return { nivel: 'alto' as const, risco: 'Risco elevado', texto: 'Risco elevado: estratégia invasiva precoce deve ser considerada.' }
}

// ---------- Função renal (ref. "sbn-tfg-2024") ----------
/** CKD-EPI 2021 só com creatinina, sem raça. Retorna mL/min/1,73 m². */
export function ckdEpi2021(creatinina: number, idade: number, sexo: 'F' | 'M'): number {
  if (!(creatinina > 0) || !(idade >= 18)) return NaN
  const k = sexo === 'F' ? 0.7 : 0.9
  const a = sexo === 'F' ? -0.241 : -0.302
  const r = creatinina / k
  return 142 * Math.min(r, 1) ** a * Math.max(r, 1) ** -1.2 * 0.9938 ** idade * (sexo === 'F' ? 1.012 : 1)
}

/** Cockcroft-Gault (mL/min), usado para ajuste de dose de muitos fármacos. */
export function cockcroftGault(creatinina: number, idade: number, pesoKg: number, sexo: 'F' | 'M'): number {
  if (!(creatinina > 0) || !(idade > 0) || !(pesoKg > 0)) return NaN
  return (((140 - idade) * pesoKg) / (72 * creatinina)) * (sexo === 'F' ? 0.85 : 1)
}

export function categoriaTfg(tfg: number): string {
  if (!Number.isFinite(tfg)) return '—'
  if (tfg >= 90) return 'G1 (normal ou alta)'
  if (tfg >= 60) return 'G2 (levemente reduzida)'
  if (tfg >= 45) return 'G3a (leve a moderada)'
  if (tfg >= 30) return 'G3b (moderada a grave)'
  if (tfg >= 15) return 'G4 (gravemente reduzida)'
  return 'G5 (falência renal)'
}

// ---------- Glasgow (ref. "glasgow") ----------
export const GLASGOW = {
  ocular: ['Nenhuma (1)', 'À pressão (2)', 'Ao som (3)', 'Espontânea (4)'],
  verbal: ['Nenhuma (1)', 'Sons (2)', 'Palavras (3)', 'Confusa (4)', 'Orientada (5)'],
  motora: ['Nenhuma (1)', 'Extensão (2)', 'Flexão anormal (3)', 'Flexão normal (4)', 'Localiza (5)', 'Obedece comandos (6)'],
}

export function gravidadeGlasgow(total: number): string {
  if (total <= 8) return 'Grave (≤ 8): considerar proteção de via aérea'
  if (total <= 12) return 'Moderado (9–12)'
  return 'Leve (13–15)'
}

// ---------- AVC: alteplase (ref. "pcdt-avci-2023") ----------
export function doseAlteplase(pesoKg: number) {
  if (!(pesoKg > 0)) return null
  const total = Math.min(0.9 * pesoKg, 90)
  const bolus = total * 0.1
  return { total, bolus, infusao: total - bolus }
}

/** IMC (OMS) e relação cintura/altura; indicação de remédio pela ABESO 2026. */
export function avaliarPeso(pesoKg: number, alturaCm: number, cinturaCm?: number) {
  if (!(pesoKg > 0) || !(alturaCm > 50) || alturaCm > 250) return null
  const m = alturaCm / 100
  const imc = pesoKg / (m * m)
  const classe =
    imc < 18.5 ? 'Baixo peso' : imc < 25 ? 'Peso adequado' : imc < 30 ? 'Sobrepeso' : imc < 35 ? 'Obesidade grau I' : imc < 40 ? 'Obesidade grau II' : 'Obesidade grau III'
  const rca = cinturaCm && cinturaCm > 0 ? cinturaCm / alturaCm : undefined
  return { imc, classe, rca, rcaAlta: rca !== undefined && rca > 0.5 }
}
