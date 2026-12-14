// Hidratação na dengue — Ministério da Saúde, Dengue: diagnóstico e manejo clínico, 6ª ed. (ref. "ms-dengue-2024").

export type HidratacaoDengue = {
  mlKgDia: number
  totalDia: number
  sro: number
  caseiros: number
  primeiras6h: number
  grupoC1aHora: number
  grupoCFaseMax: number
  manutencao6h: number
  manutencao8h: number
  grupoDBolus: number
}

/** Volume diário de hidratação oral: adulto 60 mL/kg/dia; criança <13 anos por faixa de peso. */
export function mlKgDiaDengue(pesoKg: number, crianca: boolean) {
  if (!crianca) return 60
  if (pesoKg <= 10) return 130
  if (pesoKg <= 20) return 100
  return 80
}

export function hidratacaoDengue(pesoKg: number, crianca: boolean): HidratacaoDengue | null {
  if (!(pesoKg > 0) || pesoKg > 250) return null
  const mlKgDia = mlKgDiaDengue(pesoKg, crianca)
  const totalDia = mlKgDia * pesoKg
  return {
    mlKgDia,
    totalDia,
    sro: totalDia / 3,
    caseiros: (totalDia * 2) / 3,
    primeiras6h: totalDia / 3,
    grupoC1aHora: 10 * pesoKg,
    grupoCFaseMax: 20 * pesoKg,
    manutencao6h: 25 * pesoKg,
    manutencao8h: 25 * pesoKg,
    grupoDBolus: 20 * pesoKg,
  }
}
