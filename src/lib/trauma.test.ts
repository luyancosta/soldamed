import { describe, expect, it } from 'vitest'
import { anestesicoLocal, choqueTrauma, dosesHerniacao, hidratacaoQueimado, REGRA_NOVE, tomografiaAdulto, tomografiaCrianca } from './trauma'
import { AR_ITENS, LUPUS_GRUPOS, pontosAr, pontosLupus } from './reumato'

describe('trauma', () => {
  it('escore ABC e índice de choque', () => {
    expect(choqueTrauma(120, 90, false, false)).toEqual({ indice: 1.33, choque: true, abc: 2, macica: true })
    expect(choqueTrauma(119, 91, false, false)).toMatchObject({ abc: 0, macica: false, choque: true })
    expect(choqueTrauma(80, 120, false, false)).toMatchObject({ choque: false, abc: 0 })
    expect(choqueTrauma(80, 120, true, true)).toMatchObject({ abc: 2, macica: true })
    expect(choqueTrauma(undefined, 120, false, false)).toBeNull()
  })
})

describe('trauma de crânio', () => {
  it('adulto', () => {
    expect(tomografiaAdulto(1, new Set())).toBe('1h')
    expect(tomografiaAdulto(0, new Set([0]))).toBe('8h') // anticoagulante, mesmo sem sintoma
    expect(tomografiaAdulto(0, new Set([1]))).toBe('nao') // só desmaio, sem fator de risco
    expect(tomografiaAdulto(0, new Set([1, 2]))).toBe('8h')
    expect(tomografiaAdulto(0, new Set([1, 4]))).toBe('8h')
    expect(tomografiaAdulto(0, new Set([3]))).toBe('8h')
    expect(tomografiaAdulto(0, new Set([2]))).toBe('idoso')
    expect(tomografiaAdulto(0, new Set([4]))).toBe('nao')
    expect(tomografiaAdulto(0, new Set())).toBe('nao')
  })
  it('criança (PECARN)', () => {
    expect(tomografiaCrianca(1, 0, 0)).toBe('fazer')
    expect(tomografiaCrianca(0, 0, 1)).toBe('fazer')
    expect(tomografiaCrianca(0, 1, 0)).toBe('observar')
    expect(tomografiaCrianca(0, 0, 0)).toBe('nao')
  })
  it('manitol a 20% e salina a 3%', () => {
    const d = dosesHerniacao(20)!
    expect(d.manitolMl).toEqual([50, 100])
    expect(d.manitolG).toEqual([10, 20])
    expect(d.manitolMl[1] * 0.2).toBeCloseTo(d.manitolG[1])
    expect(d.salina3Ml).toEqual([40, 100])
  })
})

describe('queimadura', () => {
  it('70 kg, 30%, na 2ª hora', () => {
    const r = hidratacaoQueimado(70, 30, 2, 'adulto', false)!
    expect(r.venoso).toBe(true)
    expect(r.baixo).toEqual({ total: 4200, metade: 2100, inicial: 350, partida: 263, depois: 131 })
    expect(r.alto).toEqual({ total: 8400, metade: 4200, inicial: 700, partida: 525, depois: 263 })
    expect(r.diurese).toEqual([35, 70])
    expect(r.morfinaMg).toEqual([3.5, 7])
  })
  it('limites por idade', () => {
    expect(hidratacaoQueimado(70, 20, 0, 'adulto', false)).toMatchObject({ venoso: false, centro: false })
    expect(hidratacaoQueimado(70, 15, 0, 'maior50', false)).toMatchObject({ venoso: false, centro: true })
    expect(hidratacaoQueimado(20, 11, 0, 'crianca', false)).toMatchObject({ venoso: true, centro: true, diurese: [20, 20], dipironaMg: [300, 500] })
  })
  it('elétrica pede mais diurese; atraso de 6 horas não mostra ritmo de recuperação', () => {
    expect(hidratacaoQueimado(70, 30, 7, 'adulto', true)).toMatchObject({ diurese: [105, 105], atrasado: true, baixo: { inicial: null } })
    expect(hidratacaoQueimado(70, 0, 0, 'adulto', false)).toBeNull()
    expect(hidratacaoQueimado(70, 30, 30, 'adulto', false)).toBeNull()
  })
  it('regra dos nove soma 100', () => {
    for (const col of [1, 2] as const)
      expect(REGRA_NOVE.reduce((s, l) => s + l[col] * (l[0].startsWith('Cada') ? 2 : 1), 0)).toBe(100)
  })
})

describe('anestésico local', () => {
  it('por peso, arredondando para baixo', () => {
    expect(anestesicoLocal(10)).toEqual({ lidoSem: { mg: 45, ml1: 4.5, ml2: 2.2 }, lidoCom: { mg: 70, ml1: 7, ml2: 3.5 }, bupi: { mg: 25, ml05: 5 } })
  })
  it('respeita o teto', () => {
    expect(anestesicoLocal(120)).toMatchObject({ lidoSem: { mg: 300, ml2: 15 }, lidoCom: { mg: 500, ml2: 25 }, bupi: { mg: 175, ml05: 35 } })
  })
})

describe('reumatologia', () => {
  it('artrite reumatoide: máximo 10, corte 6', () => {
    expect(AR_ITENS.reduce((s, i) => s + Math.max(...i.opcoes.map((o) => o[1])), 0)).toBe(10)
    expect(pontosAr([3, 1, 0, 1])).toBe(6)
    expect(pontosAr([null, null, null, null])).toBe(0)
  })
  it('lúpus: só o maior de cada grupo e precisa de achado clínico', () => {
    const k = (g: string, t: string) => {
      const i = LUPUS_GRUPOS.findIndex((x) => x.titulo === g)
      return `${i}-${LUPUS_GRUPOS[i].itens.findIndex((x) => x[0].startsWith(t))}`
    }
    expect(pontosLupus(new Set([k('Sangue', 'Leuc'), k('Sangue', 'Plaq')])).total).toBe(4)
    expect(pontosLupus(new Set([k('Rim', 'Biópsia classe III')]))).toEqual({ total: 10, clinico: true, classifica: true })
    // só exames: 2 + 4 + 6 = 12, sem achado clínico
    expect(pontosLupus(new Set([k('Antifosfolípides', 'Anti'), k('Complemento', 'C3 e'), k('Anticorpos do lúpus', 'Anti')]))).toEqual({ total: 12, clinico: false, classifica: false })
  })
})
