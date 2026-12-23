// Ouvido, nariz, garganta e reação de pele a remédio no plantão. Fontes: Manual MSD (2024 e 2025), HC-UFMG (surdez súbita, 2020),
// diretriz GRACE-3 (vertigem, pelo resumo da Sanarmed, 2026), WikEM e Cleveland Clinic J Med 2023 (farmacodermias).

/** Prednisona na paralisia de Bell e na surdez súbita: 1 mg/kg por dia, até 60 mg, arredondada para 5 mg. */
export function prednisonaDia(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 10 && pesoKg <= 250)) return null
  return Math.min(60, Math.round(pesoKg / 5) * 5)
}

/** Epiglotite: ceftriaxona 50 a 75 mg/kg, 1 vez ao dia, até 2 g. */
export function ceftriaxonaEpiglotite(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 3 && pesoKg <= 250)) return null
  return [Math.min(2000, Math.round(50 * pesoKg)), Math.min(2000, Math.round(75 * pesoKg))] as const
}

/** Amoxicilina com clavulanato na criança: 45 mg/kg por dia de amoxicilina em 2 doses, suspensão de 400 mg/5 mL, até 875 mg por dose. */
export function amoxClavCrianca(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 5 && pesoKg < 40)) return null
  const mg = Math.min(875, 22.5 * pesoKg)
  return { mg: Math.round(mg), ml: Math.round((mg / 80) * 10) / 10 }
}

export const GARGANTA_ALERTA = ['Barulho ao puxar o ar (estridor) ou falta de ar', 'Baba: não engole nem a saliva', 'Só fica sentado, inclinado para a frente', 'Pescoço inchado, duro ou que não vira', 'Assoalho da boca duro e língua empurrada para cima', 'Agitado, sonolento ou roxo']

export const VERTIGEM_ALERTA = ['Não consegue ficar em pé nem sentar sem apoio', 'Visão dupla, fala enrolada ou engasgo', 'Fraqueza, dormência ou descoordenação', 'Dor de cabeça ou no pescoço, súbita e forte', 'Perdeu a audição de um lado agora']
export const HINTS_IMPULSO = ['Alterado: o olho sai do alvo e volta com um pulinho', 'Normal: o olho fica no alvo dos dois lados', 'Não sei fazer ou não deu']
export const HINTS_NISTAGMO = ['Horizontal, sempre para o mesmo lado', 'Muda de lado com o olhar, vertical ou só de torção', 'Não tem nistagmo']
export const HINTS_DESVIO = ['Os olhos não se mexem', 'Um olho sobe ou desce para se ajeitar', 'Não sei fazer ou não deu']

/** HINTS: só vale com vertigem contínua e nistagmo. Um único sinal central já define. */
export function lerHints(impulso: number | null, nistagmo: number | null, desvio: number | null, alertas: number) {
  if (alertas > 0 || nistagmo === 1 || desvio === 1) return 'central' as const
  if (nistagmo === 2) return 'nao-serve' as const
  if (nistagmo === 0 && impulso === 1) return 'central' as const
  if (impulso === null || nistagmo === null || desvio === null) return null
  if (impulso === 2 || desvio === 2) return 'duvida' as const
  return 'periferico' as const
}

export const REACAO_SINAIS = [
  'Urticária ou inchaço com falta de ar, vômito ou pressão baixa',
  'A pele dói ou queima',
  'Bolhas, ou pele que solta ao esfregar',
  'Feridas na boca, nos olhos ou nos genitais',
  'Manchas escuras no centro, em alvo',
  'Rosto inchado',
  'Gânglios inchados',
  'Febre de 38 °C ou mais',
  'Muitas bolinhas de pus na pele vermelha',
]
export function tipoReacao(m: Set<number>) {
  if (m.has(0)) return 'anafilaxia' as const
  if ([1, 2, 3, 4].some((i) => m.has(i))) return 'ssj' as const
  if (m.has(8)) return 'pega' as const
  if (m.has(5) || m.has(6) || m.has(7)) return 'dress' as const
  return 'leve' as const
}

/** Pele descolada (ou que descola), em % do corpo: menos de 10 SSJ, 10 a 30 sobreposição, mais de 30 NET. */
export function classificarSsj(pct: number | undefined) {
  if (pct === undefined || !(pct > 0 && pct <= 100)) return null
  return pct < 10 ? 'Stevens-Johnson' : pct <= 30 ? 'Sobreposição Stevens-Johnson e NET' : 'Necrólise epidérmica tóxica (NET)'
}
/** SCORTEN: o 7º ponto (mais de 10% de pele descolada) entra pela área digitada. */
export const SCORTEN = ['40 anos ou mais', 'Câncer', 'Coração acima de 120 por minuto', 'Ureia acima de 60 mg/dL', 'Glicose acima de 252 mg/dL', 'Bicarbonato abaixo de 20 mEq/L']
export const pontosScorten = (itens: number, pct: number | undefined) => itens + (pct !== undefined && pct > 10 && pct <= 100 ? 1 : 0)
export const mortalidadeScorten = (p: number) => (p <= 1 ? 3 : p === 2 ? 12 : p === 3 ? 35 : p === 4 ? 58 : 90)
