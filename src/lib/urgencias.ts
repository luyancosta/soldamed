import { hollidaySegar } from './rodizios'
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

// ---------------------------------------------------------------------------
// HDA: escore de Glasgow-Blatchford (Blatchford, Lancet 2000; ESGE 2021: ≤1 = muito baixo risco)
// A tabela original usa ureia em mmol/L. O laboratório brasileiro dá ureia em mg/dL:
// 1 mmol/L de ureia = 6,006 mg/dL (não confundir com BUN: ureia mg/dL = BUN × 2,14).
export const UREIA_MG_POR_MMOL = 6.006
export type EntradaBlatchford = {
  ureiaMgDl: number; hb: number; mulher: boolean; pas: number
  fc100: boolean; melena: boolean; sincope: boolean; hepatopatia: boolean; ic: boolean
}
export function glasgowBlatchford(e: EntradaBlatchford): number | null {
  const ok = (v: number, min: number, max: number) => Number.isFinite(v) && v >= min && v <= max
  if (!ok(e.ureiaMgDl, 1, 1000) || !ok(e.hb, 1, 25) || !ok(e.pas, 30, 300)) return null
  const u = e.ureiaMgDl / UREIA_MG_POR_MMOL
  let p = u >= 25 ? 6 : u >= 10 ? 4 : u >= 8 ? 3 : u >= 6.5 ? 2 : 0
  if (e.mulher) p += e.hb < 10 ? 6 : e.hb < 12 ? 1 : 0
  else p += e.hb < 10 ? 6 : e.hb < 12 ? 3 : e.hb < 13 ? 1 : 0
  p += e.pas < 90 ? 3 : e.pas < 100 ? 2 : e.pas < 110 ? 1 : 0
  p += (e.fc100 ? 1 : 0) + (e.melena ? 1 : 0) + (e.sincope ? 2 : 0) + (e.hepatopatia ? 2 : 0) + (e.ic ? 2 : 0)
  return p
}

// ---------------------------------------------------------------------------
// HDA varicosa: terlipressina (bula Glypressin) e octreotida
/** Manutenção a cada 4 h pela bula: até 50 kg 1 mg; 50 a 70 kg 1,5 mg; acima de 70 kg 2 mg. */
export function terlipressina(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  const manutencaoMg = pesoKg <= 50 ? 1 : pesoKg <= 70 ? 1.5 : 2
  return {
    manutencaoMg,
    frascos: manutencaoMg, // frasco de 1 mg
    /** Teto diário padrão da bula: 120 a 150 mcg/kg/dia. */
    maxDiaMg: { min: Math.round(pesoKg * 0.12 * 10) / 10, max: Math.round(pesoKg * 0.15 * 10) / 10 },
    /** Soma de 6 doses de manutenção por dia (a cada 4 h). */
    totalDia4hMg: manutencaoMg * 6,
  }
}

// ---------------------------------------------------------------------------
// Neutropenia febril: escore MASCC (máx. 26; ≥ 21 = baixo risco)
export const MASCC_SINTOMAS = [5, 3, 0] as const // nenhum ou leves / moderados / graves
export const MASCC_ITENS = [
  { texto: 'Sem hipotensão (PAS > 90 mmHg)', pontos: 5 },
  { texto: 'Sem DPOC', pontos: 4 },
  { texto: 'Tumor sólido, ou neoplasia hematológica sem infecção fúngica prévia', pontos: 4 },
  { texto: 'Sem desidratação que exija hidratação venosa', pontos: 3 },
  { texto: 'Estava fora do hospital quando a febre começou', pontos: 3 },
  { texto: 'Idade abaixo de 60 anos', pontos: 2 },
] as const
export function mascc(sintomas: number | null, marcados: Set<number>): number | null {
  if (sintomas === null || sintomas < 0 || sintomas >= MASCC_SINTOMAS.length) return null
  let total: number = MASCC_SINTOMAS[sintomas]
  MASCC_ITENS.forEach((it, i) => { if (marcados.has(i)) total += it.pontos })
  return total
}

// ---------------------------------------------------------------------------
// Dengue grupos C e D (MS, Dengue: diagnóstico e manejo clínico, 6ª ed., 2024)
export function hidratacaoDengue(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  const r = (x: number) => Math.round(x)
  return {
    /** Grupo C: 10 mL/kg de SF 0,9% na 1ª hora (máx. 20 mL/kg em 2 h por fase; até 3 fases). */
    c1aHoraMl: r(10 * pesoKg),
    cFaseMaxMl: r(20 * pesoKg),
    /** Manutenção: 25 mL/kg em 6 h e depois 25 mL/kg em 8 h. */
    manut6hMl: r(25 * pesoKg),
    manut6hMlH: r((25 * pesoKg) / 6),
    manut8hMl: r(25 * pesoKg),
    manut8hMlH: r((25 * pesoKg) / 8),
    /** Grupo D: 20 mL/kg de SF 0,9% em até 20 min, até 3 vezes. */
    dBolusMl: r(20 * pesoKg),
    albuminaG: { min: Math.round(0.5 * pesoKg * 10) / 10, max: Math.round(pesoKg * 10) / 10 },
    hemaciasMl: { min: r(10 * pesoKg), max: r(15 * pesoKg) },
    plasmaMl: r(10 * pesoKg),
    crioUnidades: { min: Math.ceil(pesoKg / 10), max: Math.ceil(pesoKg / 5) },
  }
}

// ---------------------------------------------------------------------------
// Hemorragia intraparenquimatosa: volume ABC/2 e escore ICH (Hemphill, Stroke 2001)
export function volumeAbc2(a: number | undefined, b: number | undefined, c: number | undefined): number | null {
  if (!a || !b || !c || !(a > 0 && b > 0 && c > 0) || a > 30 || b > 30 || c > 30) return null
  return (a * b * c) / 2
}
export type EntradaIch = { gcs: number; volumeMl: number; intraventricular: boolean; infratentorial: boolean; idade80: boolean }
export function escoreIch(e: EntradaIch): number | null {
  if (!Number.isInteger(e.gcs) || e.gcs < 3 || e.gcs > 15) return null
  if (!Number.isFinite(e.volumeMl) || e.volumeMl < 0) return null
  const g = e.gcs <= 4 ? 2 : e.gcs <= 12 ? 1 : 0
  return g + (e.volumeMl >= 30 ? 1 : 0) + (e.intraventricular ? 1 : 0) + (e.infratentorial ? 1 : 0) + (e.idade80 ? 1 : 0)
}
/** Mortalidade em 30 dias na coorte original. */
export const MORTALIDADE_ICH = ['0%', '13%', '26%', '72%', 'acima de 90%', '100%', '100%'] as const

// ---------------------------------------------------------------------------
// Reversão de anticoagulante em sangramento grave (HC-UFMG/Ebserh, protocolo 029, 2023)
export const CCP_MAX_UI = 5000
export function ccpVarfarina(pesoKg: number | undefined, inr: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300) || !inr || !(inr >= 2 && inr < 20)) return null
  const uiKg = inr < 4 ? 25 : inr < 6 ? 35 : 50
  return { uiKg, ui: Math.min(Math.round(uiKg * pesoKg), CCP_MAX_UI) }
}
export function ccpXa(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return { uiKg: 50, ui: Math.min(Math.round(50 * pesoKg), CCP_MAX_UI) }
}

/** Vancomicina na neutropenia febril (Einstein 2023): ataque 20–25 mg/kg (máx. 3 g); manutenção 15–20 mg/kg (máx. 2 g por dose). */
export function vancomicinaNf(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  const lim = (x: number, max: number) => Math.min(Math.round(x), max)
  return {
    ataqueMg: { min: lim(20 * pesoKg, 3000), max: lim(25 * pesoKg, 3000) },
    manutencaoMg: { min: lim(15 * pesoKg, 2000), max: lim(20 * pesoKg, 2000) },
  }
}

// ---------------------------------------------------------------------------
// HSA: escala WFNS (Glasgow + déficit motor)
export function wfns(gcs: number, deficitMotor: boolean): 1 | 2 | 3 | 4 | 5 | null {
  if (!Number.isInteger(gcs) || gcs < 3 || gcs > 15) return null
  if (gcs === 15) return deficitMotor ? null : 1 // a escala original não classifica Glasgow 15 com déficit
  if (gcs >= 13) return deficitMotor ? 3 : 2
  return gcs >= 7 ? 4 : 5
}

// ---------------------------------------------------------------------------
// IAM sem supra (SBC 2021; HC-FMRP-USP; SMS-SP 2025)
export type RiscoScassst = 'muito-alto' | 'alto' | 'intermediario' | 'baixo'
export const TEMPO_CATETERISMO: Record<RiscoScassst, string> = {
  'muito-alto': 'Cateterismo imediato, em até 2 horas',
  alto: 'Cateterismo precoce, em até 24 horas',
  intermediario: 'Cateterismo em até 72 horas',
  baixo: 'Sem estratégia invasiva de rotina: estratificar com teste não invasivo',
}
export function riscoScassst(muitoAlto: number, alto: number, intermediario: number): RiscoScassst {
  return muitoAlto > 0 ? 'muito-alto' : alto > 0 ? 'alto' : intermediario > 0 ? 'intermediario' : 'baixo'
}
/** Enoxaparina na SCA sem supra: 1 mg/kg 12/12h (máx. 150 mg); ≥ 75 anos 0,75 mg/kg 12/12h; ClCr 15–30: 1 mg/kg 24/24h; ClCr < 15: HNF. */
export function enoxaparinaScassst(pesoKg: number | undefined, idade75: boolean, clcr: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  if (clcr !== undefined && !(clcr >= 0 && clcr < 300)) return null
  if (clcr !== undefined && clcr < 15) return { usarHnf: true as const }
  const lim = (x: number) => Math.min(Math.round(x), 150)
  if (clcr !== undefined && clcr <= 30) return { usarHnf: false as const, mg: lim(pesoKg), intervalo: '24/24h' }
  return { usarHnf: false as const, mg: lim((idade75 ? 0.75 : 1) * pesoKg), intervalo: '12/12h' }
}
/** HNF (HC-FMRP-USP): bolus 60–70 UI/kg (máx. 4.000 UI) e 12 UI/kg/h (máx. 1.000 UI/h); TTPa 1,5 a 2,5. */
export function hnfScassst(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return {
    bolusUi: { min: Math.min(Math.round(60 * pesoKg), 4000), max: Math.min(Math.round(70 * pesoKg), 4000) },
    infusaoUiH: Math.min(Math.round(12 * pesoKg), 1000),
  }
}

// ---------------------------------------------------------------------------
// Fibrilação atrial (Diretriz Brasileira de FA 2025, SOBRAC/SBC)
/** CHA₂DS₂-VA: sexo feminino deixou de pontuar. idade: 0 (< 65), 1 (65–74), 2 (≥ 75). */
export function cha2ds2va(e: { ic: boolean; has: boolean; idade: 0 | 1 | 2; dm: boolean; avc: boolean; vascular: boolean }): number {
  return (e.ic ? 1 : 0) + (e.has ? 1 : 0) + e.idade + (e.dm ? 1 : 0) + (e.avc ? 2 : 0) + (e.vascular ? 1 : 0)
}
export type EntradaDoac = { idade?: number; pesoKg?: number; creatinina?: number; clcr?: number }
/** Dose de cada ACOD pelos critérios da Tabela 8 da diretriz. null = faltam dados para aquele fármaco. */
export function dosesDoac(e: EntradaDoac) {
  const tem = (v: number | undefined) => v !== undefined && Number.isFinite(v) && v > 0
  let apixabana: string | null = null
  if (tem(e.idade) && tem(e.pesoKg) && tem(e.creatinina)) {
    const n = (e.idade! >= 80 ? 1 : 0) + (e.pesoKg! <= 60 ? 1 : 0) + (e.creatinina! >= 1.5 ? 1 : 0)
    apixabana = n >= 2 ? '2,5 mg 12/12h' : '5 mg 12/12h'
  }
  let rivaroxabana: string | null = null
  let edoxabana: string | null = null
  if (tem(e.clcr)) {
    rivaroxabana = e.clcr! < 15 ? 'sem dose na diretriz (ClCr < 15)' : e.clcr! < 50 ? '15 mg 1x/dia' : '20 mg 1x/dia'
    if (tem(e.pesoKg)) edoxabana = e.clcr! < 15 ? 'sem dose na diretriz (ClCr < 15)' : e.clcr! <= 50 || e.pesoKg! <= 60 ? '30 mg 1x/dia' : '60 mg 1x/dia'
  }
  const dabigatrana = tem(e.idade) ? (e.idade! >= 80 ? '110 mg 12/12h' : '150 mg 12/12h') : null
  return { apixabana, rivaroxabana, edoxabana, dabigatrana }
}
/** Esmolol: bolus 500 mcg/kg em 1 min; manutenção 10–40 mcg/kg/min. */
export function esmolol(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return { bolusMg: Math.round(0.5 * pesoKg), infusaoMgH: { min: Math.round((10 * pesoKg * 60) / 1000), max: Math.round((40 * pesoKg * 60) / 1000) } }
}

// ---------------------------------------------------------------------------
// Fratura exposta (Einstein 2022; HC-UFTM 2025; SAMU-ES)
export function antibioticoFraturaExposta(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return { cefazolinaG: pesoKg > 120 ? 3 : 2, gentamicinaMg: Math.round(3 * pesoKg) }
}

// ---------------------------------------------------------------------------
// Torção testicular: escore TWIST (0–7)
export const TWIST_ITENS = [
  { texto: 'Aumento de volume do testículo', pontos: 2 },
  { texto: 'Testículo endurecido', pontos: 2 },
  { texto: 'Reflexo cremastérico ausente', pontos: 1 },
  { texto: 'Náusea ou vômito', pontos: 1 },
  { texto: 'Testículo alto', pontos: 1 },
] as const
export function twist(marcados: Set<number>) {
  const pontos = TWIST_ITENS.reduce((s, it, i) => s + (marcados.has(i) ? it.pontos : 0), 0)
  const risco = pontos >= 5 ? 'alto' : pontos >= 3 ? 'intermediario' : 'baixo'
  return { pontos, risco } as const
}

// ---------------------------------------------------------------------------
// Síndrome serotoninérgica: critérios de Hunter (com exposição a serotoninérgico)
export type AchadosHunter = {
  clonusEspontaneo: boolean; clonusInduzivel: boolean; clonusOcular: boolean
  agitacao: boolean; diaforese: boolean; tremor: boolean; hiperreflexia: boolean
  hipertonia: boolean; temperaturaAcima38: boolean
}
export function criteriosHunter(a: AchadosHunter): boolean {
  const agitOuSuor = a.agitacao || a.diaforese
  return a.clonusEspontaneo
    || (a.clonusInduzivel && agitOuSuor)
    || (a.clonusOcular && agitOuSuor)
    || (a.tremor && a.hiperreflexia)
    || (a.hipertonia && a.temperaturaAcima38 && (a.clonusOcular || a.clonusInduzivel))
}

// ---------------------------------------------------------------------------
// Síndrome neuroléptica maligna: dantroleno 1–2 mg/kg IV, pode repetir
export function dantroleno(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return { min: Math.round(pesoKg), max: Math.round(2 * pesoKg) }
}

// ---------------------------------------------------------------------------
// Raiva: profilaxia pós-exposição (NT 8/2022 e NT 134/2022-CGZV/DEIDT/SVS/MS)
export type AnimalRaiva = 'cao-gato-observavel' | 'cao-gato-risco' | 'silvestre' | 'producao' | 'roedor'
export type ExposicaoRaiva = 'indireto' | 'leve' | 'grave'
export type CondutaRaiva = {
  vacina: boolean
  soro: boolean
  observar: boolean
  avaliarVigilancia: boolean
  /** Para cão ou gato em observação: o que fazer se ele morrer, sumir ou adoecer. */
  seAnimalAdoecer: { vacina: boolean; soro: boolean } | null
}
export function profilaxiaRaiva(animal: AnimalRaiva, exposicao: ExposicaoRaiva): CondutaRaiva {
  const nada: CondutaRaiva = { vacina: false, soro: false, observar: false, avaliarVigilancia: false, seAnimalAdoecer: null }
  if (animal === 'roedor' || exposicao === 'indireto') return nada
  if (animal === 'silvestre') return { ...nada, vacina: true, soro: true }
  if (animal === 'producao') return { ...nada, avaliarVigilancia: true }
  if (animal === 'cao-gato-observavel') return { ...nada, observar: true, seAnimalAdoecer: { vacina: true, soro: exposicao === 'grave' } }
  return { ...nada, vacina: true, soro: exposicao === 'grave' }
}
/** SAR 40 UI/kg (200 UI/mL) e IGHAR 20 UI/kg (150 UI/mL). */
export const SORO_ANTIRRABICO = { sarUiKg: 40, sarUiMl: 200, igharUiKg: 20, igharUiMl: 150 } as const
export function soroAntirrabico(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  const sarUi = Math.round(SORO_ANTIRRABICO.sarUiKg * pesoKg)
  const igharUi = Math.round(SORO_ANTIRRABICO.igharUiKg * pesoKg)
  return {
    sarUi,
    sarMl: Math.round((sarUi / SORO_ANTIRRABICO.sarUiMl) * 10) / 10,
    igharUi,
    igharMl: Math.round((igharUi / SORO_ANTIRRABICO.igharUiMl) * 10) / 10,
  }
}

// ---------------------------------------------------------------------------
// Tétano após ferimento (Guia de Vigilância em Saúde, MS)
export type HistoriaTetano = 'incerta' | 'menos5' | '5a10' | 'mais10'
export const IMUNIZACAO_PASSIVA_TETANO = { satUi: 5000, ighatUi: 250 } as const
export function profilaxiaTetano(historia: HistoriaTetano, altoRisco: boolean, imunodeprimidoDesnutridoIdoso: boolean, cuidadoInadequado: boolean) {
  if (historia === 'incerta') return { vacina: 'esquema', passiva: altoRisco } as const
  if (historia === 'menos5') return { vacina: 'nenhuma', passiva: false } as const
  if (historia === '5a10') return { vacina: altoRisco ? 'reforco' : 'nenhuma', passiva: altoRisco && imunodeprimidoDesnutridoIdoso } as const
  return { vacina: 'reforco', passiva: altoRisco && (imunodeprimidoDesnutridoIdoso || cuidadoInadequado) } as const
}

// ---------------------------------------------------------------------------
// Acidente ofídico (PCDT Acidentes Ofídicos, Portaria SECTICS/MS nº 83/2025)
export type TipoOfidico = 'botropico' | 'laquetico' | 'crotalico' | 'elapidico'
export type GravidadeVeneno = 'leve' | 'moderado' | 'grave'
export const ANTIVENENO_OFIDICO: Record<TipoOfidico, { soro: string; ampolas: Partial<Record<GravidadeVeneno, number>> }> = {
  botropico: { soro: 'SAB, SABL ou SABC', ampolas: { leve: 3, moderado: 6, grave: 12 } },
  laquetico: { soro: 'SABL', ampolas: { moderado: 10, grave: 20 } },
  crotalico: { soro: 'SAC ou SABC', ampolas: { leve: 5, moderado: 10, grave: 20 } },
  elapidico: { soro: 'SAEla (antielapídico bivalente)', ampolas: { leve: 0, moderado: 5, grave: 10 } },
}
/** Frascos-ampola; null quando a classificação não existe para o tipo (laquético leve). */
export function ampolasOfidico(tipo: TipoOfidico, gravidade: GravidadeVeneno): number | null {
  return ANTIVENENO_OFIDICO[tipo].ampolas[gravidade] ?? null
}

// ---------------------------------------------------------------------------
// Escorpionismo (PCDT Acidentes Escorpiônicos, Portaria nº 59/2025)
export const ANTIVENENO_ESCORPIAO: Record<GravidadeVeneno, number> = { leve: 0, moderado: 3, grave: 6 }
export const ESCORPIAO_MAX_AMPOLAS = 6

// ---------------------------------------------------------------------------
// Intoxicação por paracetamol (MSD 2026; bula da acetilcisteína injetável, Anvisa 2025)
export function doseParacetamolIngerida(pesoKg: number | undefined, gramas: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300) || !gramas || !(gramas > 0 && gramas <= 200)) return null
  const mgKg = Math.round(((gramas * 1000) / pesoKg) * 10) / 10
  return { mgKg, toxica: mgKg >= 150 }
}
/** Linha de tratamento do nomograma de Rumack-Matthew: 150 mcg/mL às 4 h, caindo pela metade a cada 4 h, até 24 h. */
export function linhaNomogramaParacetamol(horas: number | undefined): number | null {
  if (horas === undefined || !(horas >= 4 && horas <= 24)) return null
  return Math.round(150 * Math.pow(2, -(horas - 4) / 4) * 10) / 10
}
/** Acetilcisteína IV em 3 bolsas (21 h), volumes de diluente conforme a faixa de peso da bula. Solução 100 mg/mL. */
export function acetilcisteinaIv(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  const etapas = [
    { mgKg: 150, tempo: '60 min', ml40: 200, ml20: 100, mlKg: 3 },
    { mgKg: 50, tempo: '4 h', ml40: 500, ml20: 250, mlKg: 7 },
    { mgKg: 100, tempo: '16 h', ml40: 1000, ml20: 500, mlKg: 14 },
  ]
  return etapas.map((e) => {
    const mg = Math.round(e.mgKg * pesoKg)
    const diluenteMl = pesoKg >= 40 ? e.ml40 : pesoKg >= 20 ? e.ml20 : Math.round(e.mlKg * pesoKg)
    return { mgKg: e.mgKg, mg, mlSolucao: Math.round((mg / 100) * 10) / 10, diluenteMl, tempo: e.tempo }
  })
}

const arred2 = (x: number) => Math.round(x * 100) / 100

// ---------------------------------------------------------------------------
// Inibidores de colinesterase: organofosforados e carbamatos (Conitec, Portaria nº 79/2018)
/** Atropina dobrando a dose a cada 5 min até atropinizar. */
export function atropinaDobrando(doseInicialMg: number | undefined, passos = 6) {
  if (!doseInicialMg || !(doseInicialMg > 0 && doseInicialMg <= 5)) return null
  let acumulado = 0
  return Array.from({ length: passos }, (_, i) => {
    const doseMg = arred2(doseInicialMg * Math.pow(2, i))
    acumulado = arred2(acumulado + doseMg)
    return { minuto: i * 5, doseMg, acumuladoMg: acumulado }
  })
}
/** Manutenção: 10–20% da dose total usada para atropinizar, por hora. */
export function atropinaManutencao(totalMg: number | undefined) {
  if (!totalMg || !(totalMg > 0 && totalMg <= 1000)) return null
  return { minMgH: arred2(totalMg * 0.1), maxMgH: arred2(totalMg * 0.2) }
}
/** Criança: 0,01–0,06 mg/kg/dose, a cada 5–15 min. */
export function atropinaPediatrica(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 150)) return null
  return { minMg: arred2(pesoKg * 0.01), maxMg: arred2(pesoKg * 0.06) }
}

// ---------------------------------------------------------------------------
// Opioides: naloxona (bula do Narcan, Cristália)
export const NALOXONA = { adultoMinMg: 0.4, adultoMaxMg: 2, reavaliarAposMg: 10, infusaoMgMl: 0.004 } as const
/** Criança até 20 kg: 0,1 mg/kg; acima de 20 kg: 2 mg. */
export function naloxonaPediatrica(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 150)) return null
  return pesoKg > 20 ? 2 : arred2(pesoKg * 0.1)
}
export function naloxonaInfusaoMlH(mgH: number | undefined) {
  if (!mgH || !(mgH > 0 && mgH <= 10)) return null
  return Math.round((mgH / NALOXONA.infusaoMgMl) * 10) / 10
}

// ---------------------------------------------------------------------------
// Benzodiazepínicos: flumazenil (bula)
export const FLUMAZENIL = { adultoInicialMg: 0.3, adultoTotalMaxMg: 2, infusaoMgH: { min: 0.1, max: 0.4 } } as const
/** Criança acima de 1 ano: 0,01 mg/kg (até 0,2 mg) por dose; total até 0,05 mg/kg ou 1 mg, o que for menor. */
export function flumazenilPediatrico(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 150)) return null
  return { doseMg: arred2(Math.min(pesoKg * 0.01, 0.2)), totalMaxMg: arred2(Math.min(pesoKg * 0.05, 1)) }
}

// ---------------------------------------------------------------------------
// Hipoglicemia (SBD, Diretriz ed. 2026, hiperglicemia hospitalar; MSD 2025)
/** Glicose IV: ((100 − glicemia) × 0,2) g, entre 10 e 30 g. Glicose 50% = 0,5 g/mL; 25% = 0,25 g/mL. */
export function glicoseIvHipoglicemia(glicemia: number | undefined) {
  if (glicemia === undefined || !(glicemia >= 0 && glicemia < 70)) return null
  const gramas = Math.min(30, Math.max(10, Math.round((100 - glicemia) * 0.2)))
  return { nivel: glicemia < 54 ? 2 : 1, gramas, mlGlicose50: gramas * 2, mlGlicose25: gramas * 4 }
}
/** Glucagon IM ou SC: 0,5 mg abaixo de 25 kg; 1 mg a partir de 25 kg. */
export function doseGlucagon(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return pesoKg < 25 ? 0.5 : 1
}
/** Via oral ou enteral: 15–30 g de glicose (0,3 g/kg). */
export function glicoseOralHipoglicemia(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return Math.min(30, Math.round(pesoKg * 0.3))
}

// ---------------------------------------------------------------------------
// Crise hipertensiva (Diretriz Brasileira de Hipertensão Arterial 2025, cap. 11)
export function pressaoArterialMedia(pas: number | undefined, pad: number | undefined) {
  if (!pas || !pad || !(pas > 40 && pas <= 320) || !(pad > 20 && pad < pas)) return null
  const pam = Math.round((pas + 2 * pad) / 3)
  return { pam, pamMinima1h: Math.round(pam * 0.75) }
}
/** Nitroprussiato 0,25–10 mcg/kg/min, em mcg/min pelo peso. */
export function nitroprussiatoFaixa(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return { minMcgMin: Math.round(pesoKg * 0.25), maxMcgMin: Math.round(pesoKg * 10) }
}
/** Esmolol: ataque 500 mcg/kg; infusão 25–50 mcg/kg/min, subindo 25 a cada 10–20 min, até 300 mcg/kg/min. */
export function esmololCrise(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  const mgH = (mcgKgMin: number) => Math.round((mcgKgMin * pesoKg * 60) / 1000)
  return { ataqueMg: Math.round(pesoKg * 0.5), inicioMgH: { min: mgH(25), max: mgH(50) }, maximoMgH: mgH(300) }
}

// ---------------------------------------------------------------------------
// Estado hiperglicêmico hiperosmolar (SBD, Diretriz ed. 2025/2026)
export function avaliarEhh(sodio: number | undefined, glicemia: number | undefined) {
  if (!sodio || !glicemia || !(sodio >= 100 && sodio <= 200) || !(glicemia > 0 && glicemia <= 3000)) return null
  const osmEfetiva = Math.round(2 * sodio + glicemia / 18)
  const fator = glicemia > 400 ? 2.4 : 1.6
  const naCorrigido = Math.round((sodio + (fator * (glicemia - 100)) / 100) * 10) / 10
  return { osmEfetiva, naCorrigido, fator, criterios: glicemia > 600 && osmEfetiva > 320 }
}
export function planoEhh(pesoKg: number | undefined, potassio: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  const temK = potassio !== undefined && potassio > 0 && potassio < 10
  return {
    soroPrimeiraHoraMl: { min: Math.round(pesoKg * 15), max: Math.round(pesoKg * 20) },
    soroDepoisMlH: { min: Math.round(pesoKg * 10), max: Math.round(pesoKg * 14) },
    insulinaUH: temK && potassio! > 3.3 ? Math.round(pesoKg * 0.05 * 10) / 10 : null,
    aguardarPotassio: !temK || potassio! <= 3.3,
    reporK: temK && potassio! < 5.2,
  }
}

// ---------------------------------------------------------------------------
// Crise de asma (PCDT Asma 2026): prednisolona na criança de 6 a 11 anos
export function prednisolonaCriseAsmaCrianca(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 100)) return null
  return { minMg: Math.min(40, Math.round(pesoKg)), maxMg: Math.min(40, Math.round(pesoKg * 2)) }
}

// ---------------------------------------------------------------------------
// Exacerbação de DPOC: antibiótico pelos sintomas cardinais
export function antibioticoDpoc(dispneia: boolean, volumeEscarro: boolean, purulencia: boolean, ventilacao: boolean) {
  const n = [dispneia, volumeEscarro, purulencia].filter(Boolean).length
  return ventilacao || n === 3 || (n === 2 && purulencia)
}

// ---------------------------------------------------------------------------
// Cálcio e magnésio
/** Cálcio total corrigido pela albumina: Ca + 0,8 × (4 − albumina). */
export function calcioCorrigido(calcio: number | undefined, albumina: number | undefined) {
  if (!calcio || !(calcio > 0 && calcio <= 30)) return null
  if (albumina === undefined || !(albumina > 0 && albumina <= 8)) return Math.round(calcio * 10) / 10
  return Math.round((calcio + 0.8 * (4 - albumina)) * 10) / 10
}
/** Gluconato de cálcio 10% tem 9,4 mg de cálcio elementar por mL. Manutenção: 0,5–1,5 mg/kg/h. */
export const GLUCONATO_CA_MG_ELEMENTAR_ML = 9.4
export function manutencaoGluconato(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  const ml = (mg: number) => Math.round((mg / GLUCONATO_CA_MG_ELEMENTAR_ML) * 10) / 10
  return { minMgH: Math.round(pesoKg * 0.5), maxMgH: Math.round(pesoKg * 1.5), minMlH: ml(pesoKg * 0.5), maxMlH: ml(pesoKg * 1.5) }
}
export function gravidadeHipercalcemia(calcioCorr: number | undefined) {
  if (!calcioCorr || !(calcioCorr > 10.5)) return null
  return calcioCorr >= 14 ? 'grave' : calcioCorr >= 12 ? 'moderada' : 'leve'
}
/** Ácido zoledrônico pela depuração de creatinina; abaixo de 30 mL/min não recomendado. */
export function doseZoledronato(clcr: number | undefined) {
  if (clcr === undefined || !(clcr > 0 && clcr <= 250)) return null
  if (clcr < 30) return 0
  return clcr > 60 ? 4 : clcr >= 50 ? 3.5 : clcr >= 40 ? 3.3 : 3
}
/** Sulfato de magnésio: máximo de 6 g em 24 h; 3 g com ClCr abaixo de 30. */
export function magnesioMaxDiaG(clcr: number | undefined) {
  if (clcr === undefined || !(clcr > 0 && clcr <= 250)) return 6
  return clcr < 30 ? 3 : 6
}

// ---------------------------------------------------------------------------
// Insulina no paciente internado não crítico (SBD, Diretriz ed. 2026)
export function basalBolus(pesoKg: number | undefined, uKgDia: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300) || !uKgDia || !(uKgDia >= 0.2 && uKgDia <= 0.6)) return null
  const total = Math.round(pesoKg * uKgDia)
  const basal = Math.round(total / 2)
  return { total, basal, prandialPorRefeicao: Math.round((total - basal) / 3) }
}
export type PerfilCorrecao = 'sensivel' | 'usual' | 'resistente'
const ESCALA_CORRECAO: [number, Record<PerfilCorrecao, number>][] = [
  [140, { sensivel: 0, usual: 0, resistente: 0 }],
  [180, { sensivel: 0, usual: 1, resistente: 2 }],
  [220, { sensivel: 1, usual: 2, resistente: 4 }],
  [260, { sensivel: 1, usual: 3, resistente: 6 }],
  [300, { sensivel: 2, usual: 4, resistente: 8 }],
  [340, { sensivel: 2, usual: 5, resistente: 10 }],
  [380, { sensivel: 3, usual: 6, resistente: 12 }],
  [420, { sensivel: 3, usual: 7, resistente: 14 }],
]
/** Escala de correção (Tabela 3 da SBD), insulina rápida ou análogo, meta 100–140 mg/dL. */
export function insulinaCorrecao(glicemia: number | undefined, perfil: PerfilCorrecao) {
  if (glicemia === undefined || !(glicemia > 0 && glicemia <= 2000)) return null
  for (const [limite, u] of ESCALA_CORRECAO) if (glicemia <= limite) return u[perfil]
  return { sensivel: 4, usual: 8, resistente: 16 }[perfil]
}
/** NPH pela manhã na hiperglicemia por corticoide: 0,1 U/kg a cada 10 mg de prednisona, até 0,4 U/kg. */
export function nphCorticoide(pesoKg: number | undefined, prednisonaMg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300) || !prednisonaMg || !(prednisonaMg >= 10 && prednisonaMg <= 1000)) return null
  const uKg = Math.min(0.4, Math.floor(prednisonaMg / 10) * 0.1)
  return { uKg: Math.round(uKg * 10) / 10, unidades: Math.round(pesoKg * uKg) }
}

// ---------------------------------------------------------------------------
// Abdome
/** BISAP (Wu 2008): 1 ponto por item; 3 ou mais = maior mortalidade. Ureia > 53,5 mg/dL equivale a BUN > 25. */
export const BISAP_UREIA_MG_DL = Math.round(8.9 * UREIA_MG_POR_MMOL * 10) / 10
export function bisap(marcados: Set<number>) {
  const pontos = [0, 1, 2, 3, 4].filter((i) => marcados.has(i)).length
  return { pontos, alto: pontos >= 3 }
}
/** Hidratação moderada na pancreatite: bolus de 10 mL/kg se hipovolêmico e 1,5 mL/kg/h de Ringer lactato. */
export function hidratacaoPancreatite(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return { bolusMl: Math.round(pesoKg * 10), mlH: Math.round(pesoKg * 1.5) }
}
/** Tokyo 2018: grau III se disfunção orgânica; grau II na colecistite com 1 critério e na colangite com 2. */
export function grauTokyo(tipo: 'colecistite' | 'colangite', disfuncaoOrganica: boolean, criteriosGrauII: number) {
  if (disfuncaoOrganica) return 3
  if (tipo === 'colecistite' ? criteriosGrauII >= 1 : criteriosGrauII >= 2) return 2
  return 1
}
/** PBE: albumina 1,5 g/kg no 1º dia e 1 g/kg no 3º. Frasco de albumina 20% ou 25% com 50 mL = 10 ou 12,5 g. */
export function albuminaPbe(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return { dia1G: Math.round(pesoKg * 1.5), dia3G: Math.round(pesoKg) }
}
/** Paracentese de grande volume: acima de 5 L, 6 a 8 g de albumina por litro retirado. */
export function albuminaParacentese(litros: number | undefined) {
  if (!litros || !(litros > 0 && litros <= 30)) return null
  if (litros <= 5) return { indicada: false, minG: 0, maxG: 0 }
  return { indicada: true, minG: Math.round(litros * 6), maxG: Math.round(litros * 8) }
}
/** Escore de Oakland (hemorragia digestiva baixa); 8 ou menos = alta precoce segura provável. */
export type EntradaOakland = { idade: number; masculino: boolean; hdbPrevia: boolean; sangueToque: boolean; fc: number; pas: number; hb: number }
export function oakland(e: EntradaOakland) {
  const idade = e.idade >= 70 ? 2 : e.idade >= 40 ? 1 : 0
  const fc = e.fc >= 110 ? 3 : e.fc >= 90 ? 2 : e.fc >= 70 ? 1 : 0
  const pas = e.pas >= 160 ? 0 : e.pas >= 130 ? 2 : e.pas >= 120 ? 3 : e.pas >= 90 ? 4 : 5
  const hb = e.hb >= 16 ? 0 : e.hb >= 13 ? 4 : e.hb >= 11 ? 8 : e.hb >= 9 ? 13 : e.hb >= 7 ? 17 : 22
  const pontos = idade + (e.masculino ? 1 : 0) + (e.hdbPrevia ? 1 : 0) + (e.sangueToque ? 1 : 0) + fc + pas + hb
  return { pontos, altaPrecoce: pontos <= 8 }
}
/** Escore de Alvarado (0–10). */
export const ALVARADO_ITENS = [
  { texto: 'Dor migratória para a fossa ilíaca direita', pontos: 1 },
  { texto: 'Anorexia', pontos: 1 },
  { texto: 'Náusea ou vômito', pontos: 1 },
  { texto: 'Dor à palpação da fossa ilíaca direita', pontos: 2 },
  { texto: 'Descompressão brusca dolorosa', pontos: 1 },
  { texto: 'Febre (37,3 °C ou mais)', pontos: 1 },
  { texto: 'Leucocitose (acima de 10.000)', pontos: 2 },
  { texto: 'Desvio à esquerda (neutrófilos acima de 75%)', pontos: 1 },
] as const
export function alvarado(marcados: Set<number>) {
  const pontos = ALVARADO_ITENS.reduce((s, it, i) => s + (marcados.has(i) ? it.pontos : 0), 0)
  const faixa = pontos >= 9 ? 'muito-provavel' : pontos >= 7 ? 'provavel' : pontos >= 5 ? 'possivel' : 'improvavel'
  return { pontos, faixa } as const
}
/** Cólica nefrética: morfina 0,1 mg/kg IV (protocolo HC-UFMG). */
export function morfinaColica(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return Math.round(pesoKg * 0.1 * 10) / 10
}

// ---------------------------------------------------------------------------
// Infecções e trauma
/** Leptospirose: amoxicilina na criança 50 mg/kg/dia de 8/8h, sem passar da dose do adulto (500 mg). */
export function amoxicilinaLeptoCrianca(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 150)) return null
  return Math.min(500, Math.round((pesoKg * 50) / 3))
}
/** Pé diabético (IWGDF/IDSA): 1 não infectado, 2 leve, 3 moderada, 4 grave. */
export function grauPeDiabetico(sinaisLocais: number, eritemaMaisDe2cm: boolean, estruturasProfundas: boolean, criteriosSris: number) {
  if (sinaisLocais < 2 && !estruturasProfundas) return 1
  if (criteriosSris >= 2) return 4
  if (eritemaMaisDe2cm || estruturasProfundas) return 3
  return 2
}
/** Loxoscelismo: prednisona 40 mg/dia no adulto ou 1 mg/kg/dia na criança, por 5 dias. */
export function prednisonaLoxosceles(pesoKg: number | undefined, crianca: boolean) {
  if (!crianca) return 40
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 100)) return null
  return Math.min(40, Math.round(pesoKg))
}
export const ANTIVENENO_ARANHA = {
  loxosceles: { leve: 0, moderado: 5, grave: 10 },
  phoneutria: { leve: '0', moderado: '2 a 4', grave: '5 a 10' },
} as const
/** Tamanho do pneumotórax: 1 − (pulmão³ ÷ hemitórax³), em %. */
export function tamanhoPneumotorax(pulmaoCm: number | undefined, hemitoraxCm: number | undefined) {
  if (!pulmaoCm || !hemitoraxCm || !(hemitoraxCm > 0 && hemitoraxCm <= 40) || !(pulmaoCm > 0 && pulmaoCm < hemitoraxCm)) return null
  return Math.round((1 - Math.pow(pulmaoCm, 3) / Math.pow(hemitoraxCm, 3)) * 1000) / 10
}
/** Hemocomponentes por peso. Adulto: plasma 15–20 mL/kg; crioprecipitado 1–2 U a cada 10 kg.
 *  Criança: hemácias 10–15 mL/kg (máx. 1 U); plaquetas 5–10 mL/kg (máx. ½ U abaixo de 22 kg, 1 U a partir de 22 kg);
 *  plasma 10–15 mL/kg, 20 mL/kg se sangramento (máx. 1.000 mL); crioprecipitado 1–2 U/10 kg a partir de 5 kg, 5–10 mL/kg abaixo de 5 kg. */
export function doseHemocomponentes(pesoKg: number | undefined, crianca: boolean) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= (crianca ? 100 : 300))) return null
  const crio = pesoKg >= 5
    ? { unidades: { min: Math.max(1, Math.round(pesoKg / 10)), max: Math.max(1, Math.round(pesoKg / 5)) }, ml: null }
    : { unidades: null, ml: { min: Math.round(pesoKg * 5), max: Math.round(pesoKg * 10) } }
  if (!crianca) return { crianca: false as const, plasmaMl: { min: Math.round(pesoKg * 15), max: Math.round(pesoKg * 20) }, crio }
  return {
    crianca: true as const,
    hemaciasMl: { min: Math.round(pesoKg * 10), max: Math.round(pesoKg * 15) },
    plaquetasMl: { min: Math.round(pesoKg * 5), max: Math.round(pesoKg * 10) },
    plaquetasMaxUnidade: pesoKg < 22 ? 0.5 : 1,
    plasmaMl: { min: Math.min(1000, Math.round(pesoKg * 10)), max: Math.min(1000, Math.round(pesoKg * 15)) },
    plasmaSangramentoMl: Math.min(1000, Math.round(pesoKg * 20)),
    crio,
  }
}

// ---------------------------------------------------------------------------
// Consultório e pronto atendimento
const r1 = (x: number) => Math.round(x * 10) / 10

/** OMA: amoxicilina. Usual 40–50 mg/kg/dia de 8/8h (máx. 1,5 g/dia); alta 80–90 mg/kg/dia de 12/12h (máx. 4 g/dia). */
export function amoxicilinaOma(pesoKg: number | undefined, alta: boolean) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 100)) return null
  const [a, b, max, doses] = alta ? [80, 90, 4000, 2] : [40, 50, 1500, 3]
  const diaMin = Math.min(max, pesoKg * a)
  const diaMax = Math.min(max, pesoKg * b)
  const doseMin = Math.round(diaMin / doses)
  const doseMax = Math.round(diaMax / doses)
  return {
    diaMin: Math.round(diaMin), diaMax: Math.round(diaMax), doseMin, doseMax,
    intervaloH: alta ? 12 : 8,
    /** suspensão 250 mg/5 mL = 50 mg/mL */
    mlMin: r1(doseMin / 50), mlMax: r1(doseMax / 50),
    noTeto: pesoKg * b > max,
  }
}
/** OMA, alternativas: axetilcefuroxima 30 mg/kg/dia de 12/12h (máx. 1 g/dia); ceftriaxona 50 mg/kg/dia por 3 dias (máx. 1 g);
 *  azitromicina 10 mg/kg no D1 (máx. 500 mg) e 5 mg/kg do D2 ao D5 (máx. 250 mg). */
export function alternativasOma(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 100)) return null
  return {
    cefuroximaDose: Math.round(Math.min(1000, pesoKg * 30) / 2),
    ceftriaxona: Math.round(Math.min(1000, pesoKg * 50)),
    azitroD1: Math.round(Math.min(500, pesoKg * 10)),
    azitroD2a5: Math.round(Math.min(250, pesoKg * 5)),
  }
}

/** Crise de enxaqueca/estado migranoso: clorpromazina 0,1 a 0,25 mg/kg IM (ampola 25 mg/5 mL), até 3 doses. */
export function clorpromazinaEnxaqueca(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg >= 30 && pesoKg <= 200)) return null
  const min = r1(pesoKg * 0.1)
  const max = r1(pesoKg * 0.25)
  return { mgMin: min, mgMax: max, mlMin: r1(min / 5), mlMax: r1(max / 5) }
}

export type GravidadeCadPed = 'leve' | 'moderada' | 'grave'
/** CAD na criança (HC-UFTM 2024): grave pH < 7,1 ou HCO3 < 5; moderada pH < 7,2 ou HCO3 < 10; leve pH < 7,3 ou HCO3 < 18. */
export function gravidadeCadPediatrica(ph: number | undefined, hco3: number | undefined): GravidadeCadPed | null {
  const p = ph !== undefined && ph >= 6.5 && ph <= 7.8 ? ph : undefined
  const b = hco3 !== undefined && hco3 >= 0 && hco3 <= 40 ? hco3 : undefined
  if (p === undefined && b === undefined) return null
  const abaixo = (lp: number, lb: number) => (p !== undefined && p < lp) || (b !== undefined && b < lb)
  if (abaixo(7.1, 5)) return 'grave'
  if (abaixo(7.2, 10)) return 'moderada'
  if (abaixo(7.3, 18)) return 'leve'
  return null
}
export const DEFICIT_CAD_PED: Record<GravidadeCadPed, [number, number]> = { leve: [5, 5], moderada: [5, 7], grave: [7, 10] }
/** Plano de hidratação e insulina da CAD na criança: déficit (% × 10 × peso) + manutenção de Holliday-Segar em 24 h,
 *  descontando o bolus; o restante corre em 23 h. Insulina 0,05–0,1 U/kg/h a 0,1 U/mL. */
export function planoCadPediatrica(pesoKg: number | undefined, gravidade: GravidadeCadPed, bolusMl?: number) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 100)) return null
  const hs = hollidaySegar(pesoKg)!
  const [pMin, pMax] = DEFICIT_CAD_PED[gravidade]
  const bolus = bolusMl !== undefined && bolusMl >= 0 && bolusMl <= 60 * pesoKg ? bolusMl : 10 * pesoKg
  const deficitMin = pMin * 10 * pesoKg
  const deficitMax = pMax * 10 * pesoKg
  const fase2 = (d: number) => Math.max(0, Math.round((d + hs.mlDia - bolus) / 23))
  return {
    bolusMin: Math.round(10 * pesoKg), bolusMax: Math.round(20 * pesoKg), bolusUsado: Math.round(bolus),
    deficitMin: Math.round(deficitMin), deficitMax: Math.round(deficitMax), manutencao24h: Math.round(hs.mlDia),
    fase2MlHMin: fase2(deficitMin), fase2MlHMax: fase2(deficitMax),
    insulinaUhMin: r1(pesoKg * 0.05), insulinaUhMax: r1(pesoKg * 0.1),
    /** solução de 25 U em 250 mL = 0,1 U/mL */
    insulinaMlhMin: r1(pesoKg * 0.5), insulinaMlhMax: r1(pesoKg * 1),
    kMaxMeqH: r1(pesoKg * 0.5),
    manitolGMin: r1(pesoKg * 0.5), manitolGMax: r1(pesoKg * 1),
    /** manitol 20% = 0,2 g/mL */
    manitolMlMin: r1(pesoKg * 2.5), manitolMlMax: r1(pesoKg * 5),
    salina3MlMin: r1(pesoKg * 2.5), salina3MlMax: r1(pesoKg * 5),
  }
}
/** Potássio no soro da CAD pediátrica, pelo K sérico. */
export function potassioCadPediatrica(k: number | undefined) {
  if (k === undefined || !(k > 1 && k < 10)) return null
  if (k > 5.5) return { conduta: 'aguardar' as const, meqL: null, adiarInsulina: false }
  if (k >= 3.5) return { conduta: 'repor' as const, meqL: '40', adiarInsulina: false }
  return { conduta: 'repor' as const, meqL: '50 a 60', adiarInsulina: k < 3 }
}
