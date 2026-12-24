// Antitérmicos em pediatria — doses do Documento Científico da SBP (ref. "sbp-febre-2025").
// Calcula em mg e mL a partir da concentração do rótulo. Nunca em gotas: os gotejadores variam.

export type Antitermico = {
  id: 'paracetamol' | 'dipirona' | 'ibuprofeno'
  nome: string
  mgKgMin: number
  mgKgMax: number
  maxMgKgDia?: number
  menorDe1Mes: boolean
  /** Idade mínima (dias) e peso mínimo (kg) do Quadro 1 da SBP 2025. */
  idadeMinDias?: number
  pesoMinKg?: number
  intervalo: string
  observacao: string
}

export const ANTITERMICOS: Antitermico[] = [
  { id: 'paracetamol', nome: 'Paracetamol', mgKgMin: 10, mgKgMax: 15, maxMgKgDia: 75, menorDe1Mes: true, pesoMinKg: 3, intervalo: 'a cada 4 a 6 horas', observacao: 'Único recomendado em menores de 1 mês (dose ajustada pela idade gestacional: discutir com o pediatra). Dose tóxica: 120 mg/kg.' },
  { id: 'dipirona', nome: 'Dipirona', mgKgMin: 10, mgKgMax: 16, maxMgKgDia: 64, menorDe1Mes: false, idadeMinDias: 90, pesoMinKg: 5, intervalo: 'a cada 6 a 8 horas', observacao: 'A partir de 3 meses e 5 kg. Máximo de 40–64 mg/kg/dia: conferir o máximo por idade na bula. A "1 gota por kg" tradicional leva a superdosagem; pode causar hipotensão com dose errada.' },
  { id: 'ibuprofeno', nome: 'Ibuprofeno', mgKgMin: 5, mgKgMax: 10, maxMgKgDia: 40, menorDe1Mes: false, idadeMinDias: 180, pesoMinKg: 5, intervalo: 'a cada 6 a 8 horas', observacao: 'A partir de 6 meses e 5 kg. Evitar na doença renal crônica, na asma induzida por anti-inflamatório e na suspeita de dengue.' },
]

export type ResultadoDose = {
  bloqueado?: string
  mgMin: number
  mgMax: number
  mlMin?: number
  mlMax?: number
  maxDiaMg?: number
}

export function calcularAntitermico(a: Antitermico, pesoKg: number, idadeDias: number | undefined, concMgMl?: number): ResultadoDose | null {
  if (!(pesoKg > 0)) return null
  if (idadeDias !== undefined && idadeDias < 30 && !a.menorDe1Mes)
    return { bloqueado: `${a.nome}: não recomendado em menores de 1 mês. Use paracetamol.`, mgMin: 0, mgMax: 0 }
  if (idadeDias !== undefined && a.idadeMinDias && idadeDias < a.idadeMinDias)
    return { bloqueado: `${a.nome}: a SBP indica a partir de ${a.idadeMinDias === 90 ? '3' : '6'} meses.`, mgMin: 0, mgMax: 0 }
  if (a.pesoMinKg && pesoKg < a.pesoMinKg)
    return { bloqueado: `${a.nome}: a SBP indica acima de ${a.pesoMinKg} kg.`, mgMin: 0, mgMax: 0 }
  const mgMin = a.mgKgMin * pesoKg
  const mgMax = a.mgKgMax * pesoKg
  const temConc = concMgMl !== undefined && concMgMl > 0
  return {
    mgMin,
    mgMax,
    mlMin: temConc ? mgMin / concMgMl! : undefined,
    mlMax: temConc ? mgMax / concMgMl! : undefined,
    maxDiaMg: a.maxMgKgDia ? a.maxMgKgDia * pesoKg : undefined,
  }
}

// ---------- Bronquiolite viral aguda (Ministério da Saúde, 2026: "ms-bronquiolite-2026") ----------
export const BVA_GRAVE = [
  'Gemência, batimento de asa do nariz ou balanço da cabeça',
  'Letargia ou muito irritado',
  'Apneia ou cianose',
  'Não aceita o peito nem a mamadeira',
]
export const BVA_MODERADA = ['Tiragem moderada', 'Irritado, mas consolável', 'Mamando menos']
export const BVA_OUTROS = [
  'Desidratado',
  'Prematuro, cardiopata, doença pulmonar, imunodeficiência, Down ou doença neuromuscular',
  'Família sem condição de vigiar ou longe do hospital',
]

export const limiteTaquipneia = (idadeMeses: number) => (idadeMeses < 2 ? 60 : idadeMeses < 12 ? 50 : 40)

export function avaliarBronquiolite(idadeMeses: number | undefined, fr: number | undefined, sat: number | undefined, graves: number, moderados: ReadonlySet<number>, outros: ReadonlySet<number>) {
  if (idadeMeses === undefined || sat === undefined || !(idadeMeses >= 0 && idadeMeses < 24) || !(sat >= 50 && sat <= 100)) return null
  if (fr !== undefined && !(fr >= 10 && fr <= 150)) return null
  const taquipneia = fr === undefined ? undefined : fr > limiteTaquipneia(idadeMeses)
  const gravidade = graves > 0 || sat < 90 ? ('grave' as const) : moderados.size > 0 || sat <= 92 ? ('moderada' as const) : ('leve' as const)
  const internar =
    gravidade === 'grave' || sat < 92 || idadeMeses < 2 || moderados.has(2) || outros.has(0)
      ? ('sim' as const)
      : gravidade === 'moderada' || outros.size > 0
        ? ('avaliar' as const)
        : ('nao' as const)
  return { gravidade, taquipneia, internar, oxigenio: sat <= 92 }
}

/** Cateter nasal de alto fluxo: fluxo inicial e de desmame (Apêndice A do guia), para menores de 2 anos. */
export function altoFluxo(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 2 && pesoKg <= 20)) return null
  if (pesoKg <= 12) return { inicial: `${Math.round(pesoKg * 20) / 10}`.replace('.', ','), desmame: `${Math.round(pesoKg * 10) / 10}`.replace('.', ',') }
  if (pesoKg < 16) return { inicial: '25 a 30', desmame: '15' }
  return { inicial: '35', desmame: '18' }
}

// ---------- Crupe (Einstein, 2022: "einstein-laringite-2022") ----------
export const CRUPE_NIVEIS = [
  { quadro: 'Tosse de cachorro, sem estridor em repouso', nome: 'Leve', nivel: 'baixo', adrenalina: false },
  { quadro: 'Estridor mesmo em repouso, criança calma ou pouco agitada', nome: 'Moderado', nivel: 'intermediario', adrenalina: false },
  { quadro: 'Estridor forte, agitação ou confusão', nome: 'Grave', nivel: 'alto', adrenalina: true },
  { quadro: 'Estridor quase some, sonolento, cianose', nome: 'Ameaça à vida', nivel: 'alto', adrenalina: true },
] as const

export function dosesCrupe(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 3 && pesoKg <= 60)) return null
  const r1 = (n: number) => Math.round(n * 10) / 10
  const dexaMg = r1(Math.min(0.6 * pesoKg, 10))
  return {
    dexaMg,
    /** Ampola de 4 mg/mL. */
    dexaMl: r1(dexaMg / 4),
    /** Adrenalina 1:1000 (1 mg/mL), sem diluir, na nebulização. */
    adrenalinaMl: r1(Math.min(0.5 * pesoKg, 5)),
    prednisolonaMg: [r1(Math.min(pesoKg, 60)), r1(Math.min(2 * pesoKg, 60))] as const,
  }
}

const arred = (n: number) => Math.round(n * 10) / 10

// ---------- Diarreia: planos A, B e C (Ministério da Saúde, 2023: "ms-diarreia-2023") ----------
export const DESIDRATACAO_GRAVES = ['Letárgico, mole ou inconsciente', 'Não consegue beber', 'Pulso fraco ou ausente']
export const DESIDRATACAO_SINAIS = ['Irritado, inquieto', 'Olhos fundos', 'Com sede, bebe com avidez', 'Chora sem lágrimas', 'Boca seca', 'Prega da barriga volta devagar']

/** Dois sinais ou mais: B. Dois ou mais, com um dos graves: C. Um grave sozinho: C por segurança (na dúvida, o pior cenário). */
export function planoHidratacao(graves: number, sinais: number): { plano: 'A' | 'B' | 'C'; duvida: boolean } {
  const total = graves + sinais
  if (graves > 0) return { plano: 'C', duvida: total < 2 }
  return { plano: total >= 2 ? 'B' : 'A', duvida: false }
}

export function volumesHidratacao(pesoKg: number | undefined, idadeMeses: number | undefined, cautela: boolean) {
  if (pesoKg === undefined || idadeMeses === undefined || !(pesoKg >= 2 && pesoKg <= 120) || !(idadeMeses >= 0 && idadeMeses <= 1200)) return null
  const manutencao = Math.min(pesoKg <= 10 ? pesoKg * 100 : pesoKg <= 20 ? 1000 + (pesoKg - 10) * 50 : 1500 + (pesoKg - 20) * 20, 2000)
  const r = Math.round
  return {
    planoA: idadeMeses < 12 ? '50 a 100 mL' : idadeMeses <= 120 ? '100 a 200 mL' : 'quanto aceitar',
    zincoMg: idadeMeses <= 6 ? 10 : idadeMeses < 60 ? 20 : null,
    planoB: [r(pesoKg * 50), r(pesoKg * 100)] as const,
    ondansetronaMg: idadeMeses < 6 ? null : idadeMeses <= 24 ? 2 : idadeMeses <= 120 && pesoKg <= 30 ? 4 : 8,
    planoC: cautela
      ? [{ ml: r(pesoKg * 10), tempo: 'e reavaliar antes de repetir' }]
      : idadeMeses < 12
        ? [{ ml: r(pesoKg * 30), tempo: 'em 1 hora' }, { ml: r(pesoKg * 70), tempo: 'em 5 horas' }]
        : [{ ml: r(pesoKg * 30), tempo: 'em 30 minutos' }, { ml: r(pesoKg * 70), tempo: 'em 2 horas e 30 minutos' }],
    manutencaoMl: r(manutencao),
    reposicaoMl: r(pesoKg * 50),
    kclMl: arred(manutencao / 50),
  }
}

// ---------- Convulsão na criança (Einstein: "einstein-crise-epileptica-pediatria") ----------
export function dosesConvulsao(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 3 && pesoKg <= 60)) return null
  const mgMl = (mg: number) => ({ mg: arred(mg), ml: Math.round(mg * 20) / 100 }) // midazolam e diazepam a 5 mg/mL
  return {
    midazolamIvIm: mgMl(Math.min(0.2 * pesoKg, 10)),
    midazolamNasal: mgMl(Math.min(0.3 * pesoKg, 10)),
    diazepamIv: mgMl(Math.min(0.2 * pesoKg, 10)),
    diazepamRetal: [mgMl(Math.min(0.3 * pesoKg, 20)), mgMl(Math.min(0.5 * pesoKg, 20))] as const,
    fenitoinaMg: Math.round(Math.min(20 * pesoKg, 1500)),
    fenobarbitalMg: Math.round(Math.min(20 * pesoKg, 1000)),
  }
}

// ---------- Icterícia neonatal, 35 semanas ou mais (SBP, 2021, Tabela 9: "sbp-hiperbilirrubinemia-2021") ----------
/** [horas de vida, fototerapia 35-37 sem, fototerapia >=38, exsanguineo 35-37, exsanguineo >=38], em mg/dL. */
export const LIMITES_BILIRRUBINA = [
  [24, 8, 10, 15, 18],
  [36, 9.5, 11.5, 16, 20],
  [48, 11, 13, 17, 21],
  [72, 13, 15, 18, 22],
  [96, 14, 16, 20, 23],
  [120, 15, 17, 21, 24],
] as const

/** Entre duas idades da tabela, usa a linha anterior (limite mais baixo, mais seguro). */
export function avaliarIctericia(horas: number | undefined, bt: number | undefined, termo: boolean, risco: boolean) {
  if (horas === undefined || bt === undefined || !(horas >= 0 && horas <= 168) || !(bt >= 0 && bt <= 60)) return null
  const linha = [...LIMITES_BILIRRUBINA].reverse().find((l) => l[0] <= horas) ?? LIMITES_BILIRRUBINA[0]
  const foto = linha[termo ? 2 : 1] - (risco ? 2 : 0)
  const exsanguineo = linha[termo ? 4 : 3]
  const conduta = bt >= exsanguineo + 5 ? ('exsanguineo-ja' as const) : bt >= exsanguineo ? ('exsanguineo' as const) : bt >= foto ? ('fototerapia' as const) : ('observar' as const)
  return { foto, exsanguineo, conduta, precoce: horas < 24, investigar: horas < 36 || bt >= 12, redosar: bt > 25 ? '2 a 3' : bt >= 20 ? '3 a 4' : bt >= 17 ? '4 a 6' : null }
}

// ---------- Pneumonia de 0 a 5 anos (SBP, 2022: "sbp-pneumonia-2022") ----------
export const PNEUMONIA_PERIGO = [
  'Tiragem embaixo das costelas',
  'Gemência, batimento de asa do nariz ou apneia',
  'Não bebe, vomita tudo ou está desidratado',
  'Sonolento ou com cara de doente',
  'Derrame, abscesso ou falha do tratamento em casa',
  'Doença de base: coração, pulmão, neurológica, desnutrição grave, imunodeficiência',
]
export function avaliarPneumonia(idadeMeses: number | undefined, fr: number | undefined, sat: number | undefined, perigos: number) {
  if (idadeMeses === undefined || fr === undefined || !(idadeMeses >= 0 && idadeMeses < 60) || !(fr >= 10 && fr <= 150)) return null
  if (sat !== undefined && !(sat >= 50 && sat <= 100)) return null
  const limite = limiteTaquipneia(idadeMeses)
  const rapida = fr >= limite
  const internar = perigos > 0 || (sat !== undefined && sat < 92) || fr > (idadeMeses < 12 ? 70 : 50) || (idadeMeses < 2 && rapida)
  return { limite, rapida, conduta: internar ? ('internar' as const) : rapida ? ('casa' as const) : ('sem-criterio' as const) }
}

export function dosesPneumonia(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 2 && pesoKg <= 40)) return null
  const dia = Math.min(50 * pesoKg, 4000)
  return {
    amoxicilinaDia: Math.round(dia),
    amoxicilina8h: Math.round(dia / 3),
    amoxicilina12h: Math.round(dia / 2),
    ampicilinaDose: Math.round(Math.min(50 * pesoKg, 2000)),
    penicilinaDoseUi: Math.round((150000 * pesoKg) / 4 / 1000) * 1000,
    gentamicinaDose: arred((7.5 * pesoKg) / 2),
  }
}

// ---------- Febre sem foco (Einstein, 2022: "einstein-fssl-2022") ----------
export const FEBRE_FAIXAS = ['Até 28 dias', '1 a 3 meses', '3 meses a 3 anos, vacina em dia', '3 meses a 3 anos, vacina atrasada ou sem cartão']
export function febreSemFoco(faixa: number, doente: boolean, alterado: boolean) {
  const exames = [
    ['Hemograma, hemocultura, proteína C reativa e procalcitonina', 'Urina e urocultura por sonda', 'Líquor sempre', 'Raio-X de tórax e vírus respiratórios'],
    ['Hemograma, hemocultura, proteína C reativa e procalcitonina', 'Urina e urocultura por sonda', 'Líquor: pesar, sobretudo abaixo de 2 meses', 'Vírus respiratórios; raio-X se tem sintoma respiratório'],
    ['Urina e urocultura por sonda', 'Vírus respiratórios, se houver'],
    ['Urina e urocultura por sonda', 'Hemograma e hemocultura', 'Vírus respiratórios, se houver'],
  ][faixa]
  if (!exames) return null
  const conduta = doente ? ('sepse' as const) : faixa === 0 ? ('internar' as const) : alterado ? (faixa === 1 ? ('internar' as const) : ('oral' as const)) : ('observar' as const)
  return { exames, conduta }
}
export function dosesFebre(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 2 && pesoKg <= 25)) return null
  const r = Math.round
  return { ceftriaxona: [r(50 * pesoKg), r(100 * pesoKg)] as const, cefotaxima: r(150 * pesoKg), ampicilina: r(200 * pesoKg), aciclovirDose: r(10 * pesoKg), cefuroxima: r(30 * pesoKg), amoxiClav: r(50 * pesoKg) }
}

// ---------- Reanimação neonatal, 34 semanas ou mais (SBP, 2026: "sbp-reanimacao-2026") ----------
/** Saturação pré-ductal alvo por minuto de vida (Quadro 2). */
export const ALVO_SATURACAO_RN = [
  [2, '65 a 70%'],
  [3, '70 a 75%'],
  [4, '75 a 80%'],
  [5, '80 a 85%'],
  [10, '85 a 95%'],
] as const
export function alvoSaturacaoRn(segundos: number): string {
  const min = segundos / 60
  if (min < 2) return 'ainda sem alvo: olhar a respiração e a frequência cardíaca'
  return [...ALVO_SATURACAO_RN].reverse().find((a) => a[0] <= min)![1]
}

export function reanimacaoRn(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 1.5 && pesoKg <= 6)) return null
  return {
    adrenalinaIvMl: Math.round(pesoKg * 20) / 100, // 0,2 mL/kg da solução a 0,1 mg/mL (0,02 mg/kg)
    adrenalinaTraquealMl: arred(pesoKg), // 1 mL/kg (0,1 mg/kg), dose única
    soroMl: Math.round(pesoKg * 10),
    canula: pesoKg < 2 ? '3,0' : pesoKg <= 3 ? '3,5' : '3,5 ou 4,0',
    profundidadeCm: pesoKg < 1.9 ? '7,5' : pesoKg < 2.5 ? '8,0' : pesoKg < 3.2 ? '8,5' : '9,0',
    mascaraLaringea: pesoKg >= 2,
  }
}

// ---------- Crise de asma na criança (Sorocaba, 2024; PCDT, 2026) ----------
export function dosesAsmaCrianca(pesoKg: number | undefined, idadeAnos: number | undefined) {
  if (pesoKg === undefined || idadeAnos === undefined || !(pesoKg >= 5 && pesoKg <= 80) || !(idadeAnos >= 0 && idadeAnos < 18)) return null
  const teto = idadeAnos < 2 ? 20 : idadeAnos < 6 ? 30 : idadeAnos < 12 ? 40 : 60
  const pred = [Math.min(pesoKg, teto), Math.min(2 * pesoKg, teto)].map(arred) as [number, number]
  const mag = [Math.min(25 * pesoKg, 2000), Math.min(75 * pesoKg, 2000)].map(Math.round) as [number, number]
  return {
    salbutamol: idadeAnos < 6 ? '2 jatos' : '4 a 10 jatos',
    salbutamolGrave: idadeAnos < 6 ? '6 a 10 jatos' : '10 jatos',
    ipratropioMcg: pesoKg < 20 ? 250 : 500,
    prednisolonaMg: pred,
    /** Solução de 3 mg/mL. */
    prednisolonaMl: pred.map((m) => arred(m / 3)) as [number, number],
    magnesioMg: mag,
    /** Sulfato de magnésio 50% (500 mg/mL). */
    magnesioMl: mag.map((m) => arred(m / 500)) as [number, number],
    hidrocortisonaMg: [Math.round(Math.min(2 * pesoKg, 250)), Math.round(Math.min(4 * pesoKg, 250))] as const,
  }
}

// ---------- Infecção urinária na criança (Einstein: "einstein-itu-crianca") ----------
export const ITU_VENOSO = ['Vomita tudo', 'Toxemia ou sepse', 'Imunodeprimido ou lesão renal aguda', 'Falhou o tratamento em casa ou germe resistente']
export function condutaItuCrianca(idadeMeses: number | undefined, febre: boolean, graves: number) {
  if (idadeMeses === undefined || !(idadeMeses >= 0 && idadeMeses < 216)) return null
  const via = idadeMeses < 3 || graves > 0 ? ('venoso' as const) : febre ? ('oral-febril' as const) : ('oral-afebril' as const)
  return { via, dias: febre || idadeMeses < 3 ? '7 a 10 dias' : '5 a 7 dias', ultrassom: febre && idadeMeses < 24 }
}
export function dosesItuCrianca(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 2 && pesoKg <= 80)) return null
  const r = Math.round
  return {
    cefuroxima12h: r(Math.min(30 * pesoKg, 1000) / 2),
    amoxiClav8h: r(Math.min(50 * pesoKg, 1500) / 3),
    cefalexina6h: [r(Math.min((50 * pesoKg) / 4, 500)), r(Math.min((100 * pesoKg) / 4, 500))] as const,
    trimetoprima12h: [r(Math.min(4 * pesoKg, 160)), r(Math.min(6 * pesoKg, 160))] as const,
    ceftriaxonaDia: r(Math.min(50 * pesoKg, 2000)),
    cefotaxima8h: r(Math.min(50 * pesoKg, 2000)),
  }
}

// ---------- Doença falciforme na emergência (PCDT, 2024; RBPS) ----------
export function dosesFalciforme(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 4 && pesoKg <= 120)) return null
  const r = Math.round
  return {
    dipirona: [r(Math.min(15 * pesoKg, 1000)), r(Math.min(25 * pesoKg, 2000))] as const,
    ibuprofeno: r(Math.min(10 * pesoKg, 400)),
    morfina: [arred(Math.min(0.05 * pesoKg, 10)), arred(Math.min(0.1 * pesoKg, 10))] as const,
    ceftriaxonaDia: [r(Math.min(50 * pesoKg, 4000)), r(Math.min(75 * pesoKg, 4000))] as const,
    expansor: [r(10 * pesoKg), r(15 * pesoKg)] as const,
    hemacias: r(10 * pesoKg),
  }
}
