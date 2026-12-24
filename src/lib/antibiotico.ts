import { cockcroftGault } from './escores'
import { DROGAS, type Droga, type Esquema, type EsquemaPed, type IdDroga, type Infeccao, type ItemPed } from '../data/antibioticos'

export type Alergia = 'nao' | 'leve' | 'grave'
export const droga = (d: IdDroga): Droga => DROGAS[d]
const semPenicilina = (x: Esquema | EsquemaPed) => x.itens.every((y) => droga(y.d).classe !== 'penicilina')

/** Leve: tira a penicilina e, se não sobrar a mesma situação, entra o esquema da alergia grave. Grave: só o esquema próprio. */
function escolher<T extends Esquema | EsquemaPed>(base: T[], alergico: T[] | undefined, a: Alergia): T[] {
  if (a === 'nao') return base
  const alt = alergico ?? []
  if (a === 'grave') return alt
  const sobra = base.filter(semPenicilina)
  // Saiu só uma alternativa ("Ou"): o que ficou já resolve.
  if (sobra.length && base.every((x) => semPenicilina(x) || x.quando === 'Ou')) return sobra
  return [...sobra, ...alt.filter((x) => !sobra.some((y) => y.quando === x.quando))]
}
export const esquemasAdulto = (f: Infeccao, a: Alergia) => escolher(f.adulto, f.adultoAlergia, a)
export const esquemasCrianca = (f: Infeccao, a: Alergia) => escolher(f.crianca ?? [], f.criancaAlergia, a)

export function depuracao(creat?: number, idade?: number, peso?: number, sexo: 'F' | 'M' = 'M') {
  if (creat === undefined || idade === undefined || peso === undefined || !(creat >= 0.2 && creat <= 25) || !(idade >= 18 && idade <= 120) || !(peso >= 30 && peso <= 300)) return null
  return Math.round(cockcroftGault(creat, idade, peso, sexo))
}
export const ajusteRim = (d: IdDroga, clcr: number) => droga(d).rim?.find(([ate]) => clcr < ate)?.[1] ?? null

const arred = (n: number) => (n >= 100 ? Math.round(n / 5) * 5 : Math.round(n * 10) / 10)
/** Dose por tomada, em mg, com o teto. */
export function dosePed(x: ItemPed, pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 3 && pesoKg <= 60)) return null
  const f = x.dia.map((v) => arred(Math.min(x.maxDose, (v * pesoKg) / x.vezes))) as [number, number]
  return { mg: f, teto: (x.dia[1] * pesoKg) / x.vezes > x.maxDose }
}
export const intervalo = (vezes: number) => (vezes === 1 ? '1 vez ao dia' : `de ${24 / vezes} em ${24 / vezes} horas`)
