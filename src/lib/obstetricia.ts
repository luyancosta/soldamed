// Hemorragia pós-parto, cardiotocografia e hemotransfusão.

export type GrauChoque = 'compensado' | 'leve' | 'moderado' | 'grave'
const ORDEM: GrauChoque[] = ['compensado', 'leve', 'moderado', 'grave']

/** Índice de choque obstétrico e grau (HC-UFMG, PRT.UMUL.380, tabela 1): vale o pior dos três (índice, pulso, PAS). */
export function choqueObstetrico(fc: number | undefined, pas: number | undefined) {
  if (!fc || !pas || !(fc >= 30 && fc <= 250) || !(pas >= 30 && pas <= 260)) return null
  const indice = Math.round((fc / pas) * 100) / 100
  const pelo = (n: number, cortes: [number, number, number]) => (n > cortes[2] ? 3 : n > cortes[1] ? 2 : n > cortes[0] ? 1 : 0)
  const pIndice = pelo(indice, [1, 1.3, 1.7])
  const pPulso = pelo(fc, [90, 100, 120])
  const pPas = pas < 70 ? 3 : pas < 80 ? 2 : pas <= 90 ? 1 : 0
  return { indice, alterado: indice >= 0.9, grau: ORDEM[Math.max(pIndice, pPulso, pPas)] }
}

/** Critério de tratamento da OMS (2025), citado pela Fiocruz: 500 mL, ou 300 mL com um sinal anormal. */
export function criterioHpp(perdaMl: number | undefined, sinalAnormal: boolean): boolean | null {
  if (perdaMl === undefined || !(perdaMl >= 0 && perdaMl <= 10000)) return null
  return perdaMl >= 500 || (perdaMl >= 300 && sinalAnormal)
}

export type ClasseCtg = 'normal' | 'suspeita' | 'patologica'
/** 0 = característica normal, 1 = fora do normal sem ser patológica, 2 = patológica (MEAC-UFC, 2026). */
export type Opcao = { texto: string; peso: 0 | 1 | 2 }
export const CTG_BASE: Opcao[] = [
  { texto: '110 a 160 bpm', peso: 0 },
  { texto: '100 a 109 bpm', peso: 1 },
  { texto: 'Acima de 160 bpm há até 80 minutos', peso: 1 },
  { texto: 'Abaixo de 100 bpm', peso: 2 },
  { texto: 'Acima de 160 bpm há mais de 80 minutos', peso: 2 },
]
export const CTG_VARIABILIDADE: Opcao[] = [
  { texto: '5 a 25 bpm (normal)', peso: 0 },
  { texto: 'Abaixo de 5 bpm há até 50 minutos', peso: 1 },
  { texto: 'Abaixo de 5 bpm há mais de 50 minutos, ou por mais de 3 minutos dentro da desaceleração', peso: 2 },
  { texto: 'Acima de 25 bpm por mais de 30 minutos (saltatória)', peso: 2 },
  { texto: 'Padrão sinusoidal por mais de 20 a 30 minutos', peso: 2 },
]
export const CTG_DESACELERACAO: Opcao[] = [
  { texto: 'Nenhuma, só precoces, ou variáveis isoladas', peso: 0 },
  { texto: 'Recorrentes (em mais da metade das contrações) há até 30 minutos', peso: 1 },
  { texto: 'Tardias ou prolongadas recorrentes há mais de 30 minutos (20 se a variabilidade está reduzida)', peso: 2 },
  { texto: 'Uma única desaceleração por mais de 5 minutos', peso: 2 },
]
export function classificarCtg(base: number | null, variabilidade: number | null, desaceleracao: number | null): ClasseCtg | null {
  if (base === null || variabilidade === null || desaceleracao === null) return null
  const pior = Math.max(CTG_BASE[base].peso, CTG_VARIABILIDADE[variabilidade].peso, CTG_DESACELERACAO[desaceleracao].peso)
  return pior === 2 ? 'patologica' : pior === 1 ? 'suspeita' : 'normal'
}

/** Perda que define transfusão maciça (HC-UFMG, PRT.UHO.161, 2026). */
export function limiarTransfusaoMacica(pesoKg: number | undefined, crianca: boolean) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= (crianca ? 100 : 300))) return null
  const ml = (k: number) => Math.round(pesoKg * k)
  return crianca
    ? { em24h: { min: ml(70), max: ml(80) }, em3h: { min: ml(35), max: ml(40) } }
    : { em24h: { min: ml(60), max: ml(60) }, em3h: { min: ml(30), max: ml(30) } }
}

/** Velocidade segura em quem tem risco de sobrecarga (HC-UFMG, PRT.UHO.094, 2026). */
export function velocidadeTaco(pesoKg: number | undefined) {
  if (!pesoKg || !(pesoKg > 0 && pesoKg <= 300)) return null
  return { inicioMlH: Math.min(50, Math.round(pesoKg)), depoisMlH: Math.min(150, Math.round(pesoKg * 5)) }
}

export type Reacao = { quadro: string; nome: string; grave: boolean; reiniciar: boolean; conduta: string[] }
export const REACOES: Reacao[] = [
  { quadro: 'Febre de 38 °C ou mais, com alta de 1 °C, ou calafrio, sem mais nada', nome: 'Febril não hemolítica', grave: false, reiniciar: false, conduta: ['É diagnóstico de exclusão: antes, afastar hemólise, contaminação da bolsa e TRALI.', 'Antitérmico. Tremor intenso: petidina IV lenta, na menor dose que resolver.', 'Próximas vezes: hemácias desleucocitadas (filtradas). Pré-medicar com antitérmico não é recomendado.'] },
  { quadro: 'Só urticária ou coceira', nome: 'Alérgica leve', grave: false, reiniciar: true, conduta: ['Anti-histamínico (difenidramina VO ou IV) se precisar.', 'É a única que permite reiniciar a mesma bolsa: só depois de sumir tudo, com vigilância, e sem passar de 4 horas desde a conexão do equipo.', 'Voltou: suspender de vez.'] },
  { quadro: 'Angioedema ou inchaço da língua, sem choque nem broncoespasmo', nome: 'Alérgica moderada', grave: true, reiniciar: false, conduta: ['Difenidramina IV. Adrenalina IM se houver comprometimento da via aérea ou progressão.', 'Discutir as próximas transfusões com o hemoterapeuta.'] },
  { quadro: 'Broncoespasmo, estridor, hipotensão ou choque, logo no começo', nome: 'Anafilática', grave: true, reiniciar: false, conduta: ['Adrenalina IM na hora. Dose e próximos passos na tela Anafilaxia.', 'Dosar IgA.'] },
  { quadro: 'Febre com dor lombar, hipotensão, urina escura ou sangramento', nome: 'Hemolítica aguda (incompatibilidade)', grave: true, reiniciar: false, conduta: ['Conferir a identificação do paciente e da bolsa e o ABO. Pode haver outra bolsa trocada com outro paciente.', 'Cristaloide para manter diurese de 100 mL/h ou mais por 18 a 24 horas; diurético se precisar.', 'Colher de outro acesso: Coombs direto, hemograma, LDH, bilirrubinas, haptoglobina, coagulação, função renal e urina. Mandar a bolsa à agência transfusional.', 'Tratar choque, insuficiência renal e coagulação intravascular. Evitar nova transfusão.'] },
  { quadro: 'Febre com alta de 2 °C ou mais, calafrio intenso ou choque', nome: 'Contaminação bacteriana da bolsa', grave: true, reiniciar: false, conduta: ['Hemocultura do paciente e da bolsa.', 'Antibiótico de amplo espectro já, cobrindo gram-negativos e gram-positivos; tratar como sepse.'] },
  { quadro: 'Falta de ar em até 6 horas, saturação abaixo de 90%, infiltrado nos dois pulmões, sem sobrecarga', nome: 'TRALI (lesão pulmonar aguda)', grave: true, reiniciar: false, conduta: ['Suporte ventilatório em UTI. Diurético não trata.', 'Gasometria e radiografia de tórax.', 'Avisar na hora a agência transfusional.'] },
  { quadro: 'Falta de ar em até 12 horas, com pressão alta, turgência jugular, balanço positivo ou BNP alto', nome: 'TACO (sobrecarga circulatória)', grave: true, reiniciar: false, conduta: ['Sentar o paciente, oxigênio, diurético e ventilação se precisar.', 'Risco: idoso, cardiopata, renal crônico, baixo peso. Próximas vezes: doses fracionadas e infusão lenta (calcule abaixo).'] },
  { quadro: 'Só queda de pressão: 30 mmHg ou mais, com PAS até 80', nome: 'Hipotensiva', grave: true, reiniciar: false, conduta: ['Suporte da pressão. Afastar as outras causas graves: hemólise, contaminação da bolsa e anafilaxia.', 'Perguntar por IECA.'] },
  { quadro: 'Dor aguda lombar, no peito ou nos braços, sem outra explicação', nome: 'Dor aguda relacionada à transfusão', grave: false, reiniciar: false, conduta: ['Afastar hemólise antes.', 'Analgésico comum; opioide se precisar.'] },
]

/**
 * Partograma (HUAB-UFRN, PRT.DM.021): a linha de alerta sai da dilatação de abertura 1 hora depois do 1º toque e
 * sobe 1 cm por hora; a de ação corre 4 horas à direita. O atraso é a distância, em horas, até a linha de alerta.
 */
export function partograma(inicial: number | undefined, horas: number | undefined, atual: number | undefined) {
  if (inicial === undefined || horas === undefined || atual === undefined) return null
  if (!(inicial >= 4 && inicial <= 10) || !(horas > 0 && horas <= 24) || !(atual >= inicial && atual <= 10)) return null
  const atraso = horas - (1 + (atual - inicial))
  const ritmo = Math.round(((atual - inicial) / horas) * 100) / 100
  return {
    zona: atraso <= 0 ? ('normal' as const) : atraso < 4 ? ('entre' as const) : ('acao' as const),
    ritmo,
    // Menos de 2 cm em 4 horas (HC-UFTM, 2026).
    lento: horas >= 4 && atual < 10 && ritmo < 0.5,
  }
}

/** Limite do período expulsivo em horas (HC-UFTM, 2026). */
export const limiteExpulsivo = (primeiroParto: boolean, analgesia: boolean) => (primeiroParto ? 3 : 2) + (analgesia ? 1 : 0)

/** Ocitocina na indução ou condução: vazão da bomba (mL/h) em mUI/min. */
export function ocitocinaMui(mlH: number | undefined, uiEm500: 5 | 10) {
  if (!mlH || !(mlH > 0 && mlH <= 1000)) return null
  const mui = Math.round(((mlH * uiEm500 * 1000) / 500 / 60) * 10) / 10
  return { mui, acimaDoTeto: mui > 40 }
}

export type Indicacao = 'sim' | 'individualizar' | 'nao'
/** Trabalho de parto prematuro (HUAB-UFRN, PRT.DM.025): o que cabe em cada idade gestacional. */
export function condutaPrematuro(semanas: number | undefined, dias: number | undefined, o: { iminente: boolean; infeccao: boolean; contraTocolise: boolean; culturaNegativa: boolean; cicloPrevio: boolean }) {
  const d = dias ?? 0
  if (semanas === undefined || !Number.isInteger(semanas) || !(d >= 0 && d <= 6)) return null
  const ig = semanas * 7 + d
  if (ig < 22 * 7 || ig >= 37 * 7) return null
  const ind = (x: Indicacao) => x
  return {
    corticoide: ind(o.infeccao ? 'nao' : ig < 24 * 7 ? 'individualizar' : ig < 34 * 7 ? 'sim' : o.cicloPrevio ? 'nao' : 'individualizar'),
    tocolise: ind(o.infeccao || o.contraTocolise || o.iminente || ig >= 34 * 7 ? 'nao' : ig < 24 * 7 ? 'individualizar' : 'sim'),
    magnesio: ind(!o.iminente || ig >= 32 * 7 ? 'nao' : ig < 24 * 7 ? 'individualizar' : 'sim'),
    estreptococo: ind(o.culturaNegativa ? 'nao' : 'sim'),
  }
}

/** Queda do beta-hCG entre o dia 4 e o dia 7 do metotrexato (HC-UFMG, PR 319): espera-se 15% ou mais. */
export function quedaBeta(dia4: number | undefined, dia7: number | undefined) {
  if (!dia4 || dia7 === undefined || !(dia4 > 0) || !(dia7 >= 0) || dia4 > 1e6 || dia7 > 1e6) return null
  const queda = Math.round(((dia4 - dia7) / dia4) * 1000) / 10
  return { queda, adequada: queda >= 15 }
}

/** Metotrexato 50 mg/m² IM, com a superfície corporal de Mosteller. */
export function metotrexatoEctopica(pesoKg: number | undefined, alturaCm: number | undefined) {
  if (!pesoKg || !alturaCm || !(pesoKg >= 30 && pesoKg <= 250) || !(alturaCm >= 120 && alturaCm <= 220)) return null
  const m2 = Math.sqrt((pesoKg * alturaCm) / 3600)
  return { m2: Math.round(m2 * 100) / 100, mg: Math.round(m2 * 50) }
}

/** Critérios da OMS para métodos com estrogênio (Einstein, 2024; Medway). */
export const ESTROGENIO_NAO = [
  'Enxaqueca com aura, em qualquer idade',
  'Trombose ou embolia, agora ou no passado, ou trombofilia conhecida',
  'Infarto, AVC ou doença de válvula com complicação',
  'Pressão de 160/100 ou mais',
  '35 anos ou mais e fuma 15 cigarros ou mais por dia',
  'Amamentando, com menos de 6 semanas do parto',
  'Não amamenta, com menos de 21 dias do parto (até 42 se tem risco de trombose)',
  'Câncer de mama, agora ou nos últimos 5 anos',
  'Hepatite aguda, cirrose descompensada ou tumor no fígado',
  'Cirurgia grande com imobilização prolongada',
]
export const ESTROGENIO_EVITAR = [
  'Enxaqueca sem aura, com 35 anos ou mais',
  '35 anos ou mais e fuma menos de 15 cigarros por dia',
  'Pressão de 140 a 159 por 90 a 99, ou hipertensão controlada',
  'Amamentando, de 6 semanas a 6 meses do parto',
  'Câncer de mama há mais de 5 anos, sem doença',
  'Vários fatores de risco cardiovascular (diabetes, colesterol, fumo, idade)',
  'Usa rifampicina, carbamazepina, fenitoína, fenobarbital, topiramato ou oxcarbazepina',
  'Doença da vesícula com sintomas',
]
export const elegibilidadeEstrogenio = (nao: number, evitar: number) => (nao > 0 ? ('nao' as const) : evitar > 0 ? ('evitar' as const) : ('pode' as const))

/** Escore internacional de sintomas prostáticos (IPSS): 7 perguntas de 0 a 5. Texto das perguntas escrito para o app. */
export const IPSS_ITENS = [
  'Sentiu que a bexiga não esvaziou por completo',
  'Precisou urinar de novo em menos de 2 horas',
  'O jato parou e recomeçou várias vezes',
  'Achou difícil segurar a urina',
  'O jato estava fraco',
  'Precisou fazer força para começar',
]
export const IPSS_OPCOES = ['Nunca', 'Menos de 1 vez em 5', 'Menos da metade das vezes', 'Metade das vezes', 'Mais da metade das vezes', 'Quase sempre']
export function classificarIpss(total: number) {
  if (total <= 7) return { nivel: 'baixo' as const, faixa: 'Leve (0–7)', conduta: 'Medidas de hábito e acompanhamento.' }
  if (total <= 19) return { nivel: 'intermediario' as const, faixa: 'Moderado (8–19)', conduta: 'Medidas e alfabloqueador, se incomoda. Próstata grande: somar finasterida.' }
  return { nivel: 'alto' as const, faixa: 'Grave (20–35)', conduta: 'Começar o alfabloqueador e encaminhar ao urologista com prioridade.' }
}

/** Bolsa rota antes do parto (HC-UFTM, PRT.HC-UFTM-UMUL.012, 2026). */
export function condutaBolsaRota(semanas: number | undefined, dias: number | undefined, o: { infeccao: boolean; sofrimento: boolean; iminente: boolean; cicloPrevio: boolean }) {
  const d = dias ?? 0
  if (semanas === undefined || !Number.isInteger(semanas) || !Number.isInteger(d) || d < 0 || d > 6) return null
  const ig = semanas * 7 + d
  if (ig < 16 * 7 || ig > 42 * 7) return null
  const resolver: Indicacao = o.infeccao || o.sofrimento || ig >= 34 * 7 ? 'sim' : ig < 24 * 7 ? 'individualizar' : 'nao'
  const nascendo = o.iminente || o.infeccao || o.sofrimento
  const ind = (x: Indicacao) => x
  return {
    resolver,
    latencia: ind(resolver === 'sim' || o.iminente || ig < 20 * 7 ? 'nao' : ig < 24 * 7 ? 'individualizar' : 'sim'),
    corticoide: ind(o.infeccao || ig < 23 * 7 || ig >= 37 * 7 ? 'nao' : ig < 24 * 7 ? 'individualizar' : ig < 34 * 7 ? 'sim' : o.cicloPrevio ? 'nao' : 'individualizar'),
    magnesio: ind(!nascendo || ig < 23 * 7 || ig >= 32 * 7 ? 'nao' : ig < 24 * 7 ? 'individualizar' : 'sim'),
  }
}

/** Corioamnionite (HC-UFTM, 2026): febre de 37,8 °C ou mais, ou dois outros critérios. O 1º item é a febre. */
export const CORIO_ITENS = [
  'Febre de 37,8 °C ou mais',
  'Coração da mãe acima de 100 por minuto',
  'Coração do bebê acima de 160 por minuto',
  'Útero irritado, com contrações irregulares',
  'Secreção com pus ou mau cheiro saindo do colo',
  'Leucócitos acima de 15.000, ou subiram 20%',
  'Proteína C reativa subiu 20%',
  'Bebê sem movimentos respiratórios no ultrassom',
]
export const corioamnionite = (marcados: ReadonlySet<number>) => marcados.has(0) || marcados.size >= 2
