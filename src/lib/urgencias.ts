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

/** Adenosina IV em taquicardia supraventricular de QRS estreito: 6 mg, depois 12 mg, depois 12 mg. */
export const ADENOSINA_MG = [6, 12, 12] as const

/** Verapamil IV em taquicardia supraventricular: 2,5–5 mg lento; repetir 5–10 mg após 15–30 min; teto de 20 mg. */
export const VERAPAMIL_TETO_MG = 20

/** Amiodarona IV: ataque de 150 mg em 10 min, depois 1 mg/min por 6 h e 0,5 mg/min por 18 h. */
export const AMIODARONA_IV = { ataqueMg: 150, fase1: { mgPorMin: 1, horas: 6 }, fase2: { mgPorMin: 0.5, horas: 18 } } as const

export function totalAmiodaronaMg(): number {
  const { ataqueMg, fase1, fase2 } = AMIODARONA_IV
  return ataqueMg + fase1.mgPorMin * fase1.horas * 60 + fase2.mgPorMin * fase2.horas * 60
}

// ---------------------------------------------------------------------------
// Bradicardia com pulso (SBC, Atualização da Diretriz de RCP 2019)
export const BRADICARDIA = {
  atropina: { doseMg: 0.5, intervaloMin: '3 a 5', maxMg: 3 },
  /** mcg/kg/min */
  dopamina: { min: 2, max: 20 },
  /** mcg/min */
  adrenalina: { min: 2, max: 10 },
}
/** Número de doses de atropina até a dose máxima. */
export const dosesAtropinaAteMaximo = () => Math.round(BRADICARDIA.atropina.maxMg / BRADICARDIA.atropina.doseMg)
/** Faixa de dopamina em mcg/min para o peso informado. */
export function faixaDopamina(pesoKg?: number) {
  if (!pesoKg || !(pesoKg > 0)) return null
  return { min: BRADICARDIA.dopamina.min * pesoKg, max: BRADICARDIA.dopamina.max * pesoKg }
}

// ---------------------------------------------------------------------------
// Edema agudo de pulmão (SBC IC 2026; protocolo HC-FMRP-USP)
export const EAP = {
  furosemidaVirgemMg: [20, 40] as const,
  nitroglicerinaMcgMin: [5, 200] as const,
  nitroprussiatoMcgKgMin: [0.5, 10] as const,
  morfinaMg: [1, 3] as const,
}
/** Quem já usa furosemida: dose IV de 1 a 2 vezes a dose oral diária. */
export function furosemidaUsuario(doseOralDiariaMg?: number) {
  if (!doseOralDiariaMg || !(doseOralDiariaMg > 0)) return null
  return { min: doseOralDiariaMg, max: 2 * doseOralDiariaMg }
}

// ---------------------------------------------------------------------------
// Crise adrenal (protocolos HU Brasil/Ebserh e HC-FMRP-USP)
export const CRISE_ADRENAL = {
  hidrocortisonaBolusMg: 100,
  manutencaoMgDia: [100, 200] as const,
  tomadasPorDia: 4,
  soroPrimeiraHoraL: 1,
  soro24hL: [4, 6] as const,
}

// ---------------------------------------------------------------------------
// Meningite: quimioprofilaxia de contatos próximos (MS, Nota Técnica Conjunta 154/2024)
export type FaixaContato = 'menor1mes' | 'ate17' | 'adulto'
const RIFAMPICINA_MAX = 600
export function rifampicinaMeningococo(pesoKg: number | undefined, faixa: FaixaContato) {
  if (!pesoKg || !(pesoKg > 0)) return null
  const mg = faixa === 'menor1mes' ? 5 * pesoKg : Math.min(10 * pesoKg, RIFAMPICINA_MAX)
  return { mgDose: mg, intervaloHoras: 12, dias: 2 }
}
export function rifampicinaHib(pesoKg: number | undefined, faixa: FaixaContato) {
  if (faixa === 'adulto') return { mgDose: RIFAMPICINA_MAX, intervaloHoras: 24, dias: 4 }
  if (!pesoKg || !(pesoKg > 0)) return null
  const mg = faixa === 'menor1mes' ? 10 * pesoKg : Math.min(20 * pesoKg, RIFAMPICINA_MAX)
  return { mgDose: mg, intervaloHoras: 24, dias: 4 }
}

// ---------------------------------------------------------------------------
// IAM com supra de ST: fibrinólise (Projeto Infarto SOCESP 2024; Linha de cuidado SMS-SP 2024)
/** Tenecteplase em bolus por faixa de peso; a partir de 75 anos, metade da dose. Frasco de 50 mg em 10 mL (5 mg/mL). */
export function doseTenecteplase(pesoKg: number | undefined, idade75: boolean) {
  if (!pesoKg || !(pesoKg > 0)) return null
  const base = pesoKg < 60 ? 30 : pesoKg < 70 ? 35 : pesoKg < 80 ? 40 : pesoKg < 90 ? 45 : 50
  const mg = idade75 ? base / 2 : base
  return { base, mg, ml: mg / 5 }
}
/** AAS, clopidogrel e enoxaparina junto com o fibrinolítico. */
export function adjuvantesFibrinolise(pesoKg: number | undefined, idade75: boolean) {
  if (!pesoKg || !(pesoKg > 0)) return null
  return {
    aasMg: 200,
    clopidogrelMg: idade75 ? 75 : 300,
    enoxaparinaBolusEvMg: idade75 ? 0 : 30,
    enoxaparinaScMg: idade75 ? Math.min(0.75 * pesoKg, 75) : Math.min(pesoKg, 100),
  }
}
/** Alteplase acelerada no IAM: 15 mg em bolus + 0,75 mg/kg em 30 min (máx. 50) + 0,5 mg/kg em 60 min (máx. 35). */
export function alteplaseIam(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0)) return null
  const fase1 = Math.min(0.75 * pesoKg, 50)
  const fase2 = Math.min(0.5 * pesoKg, 35)
  return { bolus: 15, fase1, fase2, total: 15 + fase1 + fase2 }
}

// ---------------------------------------------------------------------------
// Hipocalemia: reposição de KCl (Einstein 2024; HC-FMRP-USP)
export const KCL = {
  /** KCl 19,1%: 1 mL = 2,5 mEq; ampola de 10 mL = 25 mEq. */
  meqPorMl: 2.5,
  meqPorAmpola: 25,
  periferica: { maxMeqH: 10, maxMeqL: 50 },
  central: { maxMeqH: 20, maxMeqHUti: 40, maxMeqL: 100 },
}
export function planoKcl(meq: number | undefined, via: 'periferica' | 'central') {
  if (!meq || !(meq > 0)) return null
  const lim = KCL[via]
  return {
    ampolas: meq / KCL.meqPorAmpola,
    mlKcl: meq / KCL.meqPorMl,
    horasMin: meq / lim.maxMeqH,
    volumeMinMl: Math.ceil((meq / lim.maxMeqL) * 1000),
  }
}

// ---------------------------------------------------------------------------
// Hipernatremia: déficit de água livre e queda esperada com SG 5% (Adrogué-Madias)
export function hipernatremia(na: number | undefined, pesoKg: number | undefined, mulher: boolean, idoso: boolean) {
  if (na === undefined || !(na > 145 && na < 200)) return null
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  const fracao = (mulher ? 0.5 : 0.6) - (idoso ? 0.1 : 0)
  const act = fracao * pesoKg
  const quedaPorLitroSg5 = na / (act + 1)
  return {
    act,
    deficitL: act * (na / 140 - 1),
    quedaPorLitroSg5,
    /** Litros de SG 5% que baixam ~10 mEq/L (teto em 24 h), sem contar as perdas que continuam. */
    litrosAte10: 10 / quedaPorLitroSg5,
    meta24h: na - 10,
  }
}
