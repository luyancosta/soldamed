// Trauma, queimadura e sutura. Fontes: cartilha do Ministério da Saúde (2012) e SBQ (2026) para queimadura;
// ATLS 11 (resumos Afya e Medway); regra canadense e PECARN (BJIHS, 2026; HINSG, 2026; Fiocruz, 2026);
// Manual MSD e WikEM para anestésico local.
const arred = (n: number, casas = 1) => Math.round(n * 10 ** casas) / 10 ** casas
/** Volume máximo: arredonda sempre para baixo. */
const chao = (n: number) => Math.floor(n * 10 + 1e-9) / 10

// ---------- Trauma ----------
export function choqueTrauma(fc: number | undefined, pas: number | undefined, fast: boolean, penetrante: boolean) {
  if (fc === undefined || pas === undefined || !(fc >= 30 && fc <= 250) || !(pas >= 30 && pas <= 260)) return null
  const abc = Number(pas <= 90) + Number(fc >= 120) + Number(fast) + Number(penetrante)
  const indice = arred(fc / pas, 2)
  return { indice, choque: indice >= 0.8, abc, macica: abc >= 2 }
}

// ---------- Trauma de crânio ----------
export const TCE_1H = [
  'Glasgow abaixo de 13 na chegada',
  'Glasgow ainda abaixo de 15 depois de 2 horas',
  'Suspeita de fratura aberta ou afundada',
  'Sinal de fratura da base: olho de guaxinim, roxo atrás da orelha, sangue ou líquido claro no ouvido ou nariz',
  'Convulsão depois da batida',
  'Fraqueza, fala enrolada ou outro déficit',
  'Vomitou 2 vezes ou mais',
]
export const TCE_8H = [
  'Usa anticoagulante ou antiagregante (fora AAS sozinho), ou sangra fácil',
  'Desmaiou, esqueceu ou ficou confuso',
  '65 anos ou mais',
  'Não lembra dos 30 minutos antes da batida, ou mais',
  'Mecanismo perigoso: atropelado, jogado para fora do carro, queda de mais de 1 metro ou de 5 degraus',
]
export function tomografiaAdulto(urgentes: number, outros: Set<number>) {
  if (urgentes > 0) return '1h' as const
  if (outros.has(0)) return '8h' as const
  const risco = outros.has(2) || outros.has(3) || outros.has(4)
  // Não lembrar dos 30 minutos anteriores já é amnésia.
  if ((outros.has(1) || outros.has(3)) && risco) return '8h' as const
  if (outros.has(2)) return 'idoso' as const
  return 'nao' as const
}

const MECANISMO = (altura: string) => `Queda de mais de ${altura}, atropelamento, capotamento, jogada do carro ou pancada muito forte`
export const TCE_CRIANCA = {
  menor2: {
    alto: ['Glasgow 14 ou menos', 'Agitada, sonolenta ou lenta para responder', 'Fratura que se sente ao palpar'],
    medio: ['Galo atrás, do lado ou em cima da cabeça (na testa não conta)', 'Desmaiou por 5 segundos ou mais', MECANISMO('90 cm'), 'Os pais acham que não está normal'],
  },
  maior2: {
    alto: ['Glasgow 14 ou menos', 'Agitada, sonolenta, lenta ou repetindo perguntas', 'Sinal de fratura da base: olho de guaxinim, roxo atrás da orelha, líquido ou sangue no ouvido ou nariz'],
    medio: ['Desmaiou', 'Vomitou', MECANISMO('1,5 metro'), 'Dor de cabeça forte'],
  },
}
export const TCE_CRIANCA_SEMPRE = ['Hemofilia ou outro problema de coagulação', 'Suspeita de violência']
export function tomografiaCrianca(alto: number, medio: number, sempre: number) {
  if (alto > 0 || sempre > 0) return 'fazer' as const
  return medio > 0 ? ('observar' as const) : ('nao' as const)
}
export function dosesHerniacao(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 3 && pesoKg <= 200)) return null
  return {
    /** Manitol a 20%: 0,5 a 1 g/kg = 2,5 a 5 mL/kg. */
    manitolMl: [Math.round(2.5 * pesoKg), Math.round(5 * pesoKg)] as const,
    manitolG: [arred(0.5 * pesoKg), arred(pesoKg)] as const,
    /** Salina a 3% na criança: 2 a 5 mL/kg em 10 a 20 minutos. */
    salina3Ml: [Math.round(2 * pesoKg), Math.round(5 * pesoKg)] as const,
  }
}

// ---------- Queimadura ----------
export const QUEIMADO_CENTRO = [
  '3º grau, de qualquer tamanho',
  'Rosto, olhos, mãos, pés, genitais, períneo ou grande articulação',
  'Elétrica',
  'Química',
  'Fumaça em lugar fechado, rouquidão, fuligem na boca ou no nariz',
  'Dá a volta no membro, no pescoço ou no tórax',
  'Outro trauma, doença importante, maus-tratos ou tentativa de suicídio',
]
export type Queimado = 'adulto' | 'maior50' | 'crianca'
export function hidratacaoQueimado(pesoKg: number | undefined, scq: number | undefined, horas: number | undefined, quem: Queimado, eletrica: boolean) {
  if (pesoKg === undefined || scq === undefined || !(pesoKg >= 3 && pesoKg <= 250) || !(scq > 0 && scq <= 100)) return null
  const h = horas ?? 0
  if (!(h >= 0 && h <= 24)) return null
  const conta = (mlKg: number) => {
    const total = mlKg * pesoKg * scq
    return {
      total: Math.round(total),
      metade: Math.round(total / 2),
      /** Ritmo para completar a metade na 8ª hora. Depois de 6 horas o ritmo fica perigoso: não mostrar. */
      inicial: h < 6 ? Math.round(total / 2 / (8 - h)) : null,
      /** Ritmo de quem chega na hora: referência para quem chegou tarde. */
      partida: Math.round(total / 2 / 8),
      depois: Math.round(total / 2 / 16),
    }
  }
  const alvo = eletrica ? ([1.5, 1.5] as const) : quem === 'crianca' ? ([1, 1] as const) : ([0.5, 1] as const)
  return {
    venoso: scq > (quem === 'crianca' ? 10 : 20),
    centro: scq > (quem === 'adulto' ? 20 : 10),
    baixo: conta(2),
    alto: conta(4),
    atrasado: h >= 4,
    diurese: [Math.round(alvo[0] * pesoKg), Math.round(alvo[1] * pesoKg)] as const,
    morfinaMg: [arred(0.05 * pesoKg), arred(0.1 * pesoKg)] as const,
    dipironaMg: quem === 'crianca' ? ([Math.round(Math.min(15 * pesoKg, 1000)), Math.round(Math.min(25 * pesoKg, 1000))] as const) : ([500, 1000] as const),
  }
}
/** Regra dos nove (figura 1 da cartilha). Tronco: frente e costas contam separado. */
export const REGRA_NOVE = [
  ['Cabeça', 9, 21],
  ['Cada braço', 9, 9],
  ['Tronco, frente', 18, 18],
  ['Tronco, costas', 18, 18],
  ['Cada perna', 18, 12],
  ['Genitais', 1, 1],
] as const

// ---------- Sutura ----------
export function anestesicoLocal(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 3 && pesoKg <= 250)) return null
  const sem = Math.min(4.5 * pesoKg, 300)
  const com = Math.min(7 * pesoKg, 500)
  const bupi = Math.min(2.5 * pesoKg, 175)
  return {
    lidoSem: { mg: Math.floor(sem), ml1: chao(sem / 10), ml2: chao(sem / 20) },
    lidoCom: { mg: Math.floor(com), ml1: chao(com / 10), ml2: chao(com / 20) },
    bupi: { mg: Math.floor(bupi), ml05: chao(bupi / 5) },
  }
}
export const FIOS = [
  ['Rosto', '5-0 ou 6-0', '3 a 5 dias'],
  ['Couro cabeludo', '3-0 ou 4-0 (ou grampo)', '7 dias'],
  ['Tronco e braço', '4-0 ou 5-0', '7 a 10 dias'],
  ['Mão e dedos', '5-0', '10 a 12 dias'],
  ['Cotovelo e joelho', '3-0 ou 4-0', '10 a 12 dias'],
  ['Abaixo do joelho', '4-0 ou 5-0', '10 a 12 dias'],
] as const

// ---------- Obstrução intestinal ----------
export const OBSTRUCAO_GRAVE = [
  'Dor forte e contínua, que não alivia',
  'Barriga dura ou dor ao soltar a mão',
  'Febre, pulso rápido, pressão baixa ou pouca urina',
  'Hérnia dura, dolorida, que não volta',
  'Lactato, acidose ou leucócitos altos',
  'Tomografia com gás na parede, alça sem contraste ou alça fechada',
]
