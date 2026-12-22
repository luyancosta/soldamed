// Ferramentas por rodízio (Fase 4). Cada bloco indica a referência usada.

// ---------- Datas (sem fuso: trabalha só com dia/mês/ano) ----------
export function parseData(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!m) return null
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]))
  return Number.isNaN(d.getTime()) ? null : d
}
const DIA = 86_400_000
export const diasEntre = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DIA)
export const somarDias = (d: Date, n: number) => new Date(d.getTime() + n * DIA)
export const formatarDataBR = (d: Date) =>
  `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`
export const hojeUTC = () => {
  const h = new Date()
  return new Date(Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()))
}

// ---------- Gestação (ref. "datacao-ig") ----------
export const formatarIG = (dias: number) => `${Math.floor(dias / 7)} semanas e ${dias % 7} dia(s)`

/** Diferença DUM × USG que justifica corrigir a IG, conforme a IG na data da USG. */
export function limiteCorrecaoDias(igNaUsgDias: number): number {
  if (igNaUsgDias <= 8 * 7 + 6) return 5
  if (igNaUsgDias <= 15 * 7 + 6) return 7
  if (igNaUsgDias <= 21 * 7 + 6) return 10
  if (igNaUsgDias <= 27 * 7 + 6) return 14
  return 21
}

export type ResultadoGestacao = {
  igDum?: number
  igUsg?: number
  usarUsg: boolean
  igFinal: number
  dpp: Date
  diferenca?: number
  limite?: number
  trimestre: string
}

export function calcularGestacao(
  hoje: Date,
  dum: Date | null,
  usg?: { data: Date; semanas: number; dias: number } | null,
): ResultadoGestacao | null {
  const igDum = dum ? diasEntre(dum, hoje) : undefined
  let igUsg: number | undefined
  let diferenca: number | undefined
  let limite: number | undefined
  let usarUsg = false
  if (usg) {
    const igNaUsg = usg.semanas * 7 + usg.dias
    igUsg = igNaUsg + diasEntre(usg.data, hoje)
    if (dum) {
      const igDumNaUsg = diasEntre(dum, usg.data)
      diferenca = Math.abs(igDumNaUsg - igNaUsg)
      limite = limiteCorrecaoDias(igNaUsg)
      usarUsg = diferenca > limite
    } else usarUsg = true
  }
  const igFinal = usarUsg ? igUsg : igDum
  if (igFinal === undefined || igFinal < 0) return null
  const dpp = somarDias(hoje, 280 - igFinal)
  const trimestre = igFinal <= 13 * 7 + 6 ? '1º trimestre' : igFinal <= 27 * 7 + 6 ? '2º trimestre' : '3º trimestre'
  return { igDum, igUsg, usarUsg, igFinal, dpp, diferenca, limite, trimestre }
}

// ---------- Pediatria: Holliday-Segar (ref. "sbp-hidratacao-2025") ----------
export function hollidaySegar(pesoKg: number): { mlDia: number; mlHora: number } | null {
  if (!(pesoKg > 0)) return null
  let ml = 0
  ml += Math.min(pesoKg, 10) * 100
  if (pesoKg > 10) ml += Math.min(pesoKg - 10, 10) * 50
  if (pesoKg > 20) ml += (pesoKg - 20) * 20
  return { mlDia: ml, mlHora: ml / 24 }
}

// ---------- Saúde mental: PHQ-9 (ref. "phq9-br") ----------
export const PHQ9_ITENS = [
  'Pouco interesse ou pouco prazer em fazer as coisas',
  'Se sentir "para baixo", deprimido(a) ou sem perspectiva',
  'Dificuldade para pegar no sono ou permanecer dormindo, ou dormir mais do que de costume',
  'Se sentir cansado(a) ou com pouca energia',
  'Falta de apetite ou comendo demais',
  'Se sentir mal consigo mesmo(a), ou achar que é um fracasso ou que decepcionou sua família ou a si mesmo(a)',
  'Dificuldade para se concentrar nas coisas, como ler o jornal ou ver televisão',
  'Lentidão para se movimentar ou falar, a ponto de outras pessoas perceberem; ou o oposto, estar tão agitado(a) que fica andando de um lado para o outro mais do que de costume',
  'Pensar em se ferir de alguma maneira ou que seria melhor estar morto(a)',
]
export const PHQ9_OPCOES = ['Nenhuma vez', 'Vários dias', 'Mais da metade dos dias', 'Quase todos os dias']

export function classificarPhq9(total: number) {
  if (total <= 4) return { nivel: 'baixo' as const, faixa: 'Mínimo (0–4)' }
  if (total <= 9) return { nivel: 'baixo' as const, faixa: 'Leve (5–9)' }
  if (total <= 14) return { nivel: 'intermediario' as const, faixa: 'Moderado (10–14)' }
  if (total <= 19) return { nivel: 'alto' as const, faixa: 'Moderadamente grave (15–19)' }
  return { nivel: 'alto' as const, faixa: 'Grave (20–27)' }
}

// ---------- Saúde mental: GAD-7 (ref. "gad7") ----------
export const GAD7_ITENS = [
  'Sentir-se nervoso(a), ansioso(a) ou muito tenso(a)',
  'Não ser capaz de impedir ou de controlar as preocupações',
  'Preocupar-se muito com diversas coisas',
  'Dificuldade para relaxar',
  'Ficar tão agitado(a) que se torna difícil permanecer sentado(a)',
  'Ficar facilmente aborrecido(a) ou irritado(a)',
  'Sentir medo como se algo horrível fosse acontecer',
]

export function classificarGad7(total: number) {
  if (total <= 4) return { nivel: 'baixo' as const, faixa: 'Mínima (0–4)' }
  if (total <= 9) return { nivel: 'baixo' as const, faixa: 'Leve (5–9)' }
  if (total <= 14) return { nivel: 'intermediario' as const, faixa: 'Moderada (10–14)' }
  return { nivel: 'alto' as const, faixa: 'Grave (15–21)' }
}
