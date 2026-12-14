// Antibióticos orais em pediatria: dose por peso, calculada em mg e mL.
// Faixas e máximos do guia HC-FMUSP/Anvisa 2024 (ref. "hcfmusp-antimicrobianos-aps-2024").
// Nunca em gotas; a concentração vem do rótulo do frasco que a família tem.

export type AntibioticoPed = {
  id: string
  nome: string
  /** Nome curto para a aba. */
  curto: string
  mgKgDiaMin: number
  mgKgDiaMax: number
  dosesPorDia: number
  intervalo: string
  maxPorDoseMg?: number
  maxPorDiaMg?: number
  concentracoes: number[] // mg/mL comuns no Brasil, só como atalho
  uso: string
}

export const ANTIBIOTICOS_PED: AntibioticoPed[] = [
  {
    id: 'amoxicilina',
    nome: 'Amoxicilina',
    curto: 'Amoxi',
    mgKgDiaMin: 50,
    mgKgDiaMax: 90,
    dosesPorDia: 3,
    intervalo: '8/8h',
    maxPorDoseMg: 500,
    concentracoes: [50, 80],
    uso: 'Faringoamigdalite: 50 mg/kg/dia por 10 dias. Otite média aguda: 50–90 mg/kg/dia.',
  },
  {
    id: 'amoxicilina-clavulanato',
    nome: 'Amoxicilina + clavulanato',
    curto: 'Amoxi + clav',
    mgKgDiaMin: 50,
    mgKgDiaMax: 90,
    dosesPorDia: 3,
    intervalo: '8/8h',
    concentracoes: [50, 80],
    uso: 'Dose pela amoxicilina. OMA com falha ou uso recente de amoxicilina.',
  },
  {
    id: 'cefalexina',
    nome: 'Cefalexina',
    curto: 'Cefalexina',
    mgKgDiaMin: 25,
    mgKgDiaMax: 100,
    dosesPorDia: 4,
    intervalo: '6/6h',
    maxPorDoseMg: 1000,
    concentracoes: [50],
    uso: 'Infecções de pele e opção na alergia não anafilática à penicilina.',
  },
  {
    id: 'azitromicina',
    nome: 'Azitromicina',
    curto: 'Azitro',
    mgKgDiaMin: 12,
    mgKgDiaMax: 12,
    dosesPorDia: 1,
    intervalo: '1x/dia',
    maxPorDiaMg: 500,
    concentracoes: [40],
    uso: 'Alergia a betalactâmico na faringoamigdalite: 12 mg/kg/dia por 5 dias. Na diarreia com disenteria: 10 mg/kg no 1º dia e 5 mg/kg do 2º ao 5º.',
  },
]

export type DoseAntibiotico = {
  mgDoseMin: number
  mgDoseMax: number
  limitada: boolean
  mlDoseMin?: number
  mlDoseMax?: number
}

export function calcularAntibiotico(a: AntibioticoPed, pesoKg: number, concMgMl?: number): DoseAntibiotico | null {
  if (!(pesoKg > 0)) return null
  let min = (a.mgKgDiaMin * pesoKg) / a.dosesPorDia
  let max = (a.mgKgDiaMax * pesoKg) / a.dosesPorDia
  const teto = a.maxPorDoseMg ?? (a.maxPorDiaMg ? a.maxPorDiaMg / a.dosesPorDia : undefined)
  let limitada = false
  if (teto !== undefined) {
    if (max > teto) { max = teto; limitada = true }
    if (min > teto) { min = teto; limitada = true }
  }
  const temConc = concMgMl !== undefined && concMgMl > 0
  return {
    mgDoseMin: min,
    mgDoseMax: max,
    limitada,
    mlDoseMin: temConc ? min / concMgMl! : undefined,
    mlDoseMax: temConc ? max / concMgMl! : undefined,
  }
}
