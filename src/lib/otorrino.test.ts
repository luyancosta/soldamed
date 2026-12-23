import { describe, expect, it } from 'vitest'
import { amoxClavCrianca, ceftriaxonaEpiglotite, classificarSsj, lerHints, mortalidadeScorten, pontosScorten, prednisonaDia, SCORTEN, tipoReacao } from './otorrino'

describe('ouvido, garganta e reação a remédio', () => {
  it('prednisona: 1 mg/kg, no máximo 60 mg', () => {
    expect(prednisonaDia(70)).toBe(60)
    expect(prednisonaDia(48)).toBe(50)
    expect(prednisonaDia(20)).toBe(20)
    expect(prednisonaDia(5)).toBeNull()
    expect(prednisonaDia(undefined)).toBeNull()
  })
  it('ceftriaxona na epiglotite: 50 a 75 mg/kg até 2 g', () => {
    expect(ceftriaxonaEpiglotite(12)).toEqual([600, 900])
    expect(ceftriaxonaEpiglotite(30)).toEqual([1500, 2000])
    expect(ceftriaxonaEpiglotite(80)).toEqual([2000, 2000])
  })
  it('amoxicilina com clavulanato na criança', () => {
    expect(amoxClavCrianca(20)).toEqual({ mg: 450, ml: 5.6 })
    expect(amoxClavCrianca(39)).toEqual({ mg: 875, ml: 10.9 })
    expect(amoxClavCrianca(40)).toBeNull()
  })
  it('HINTS: um sinal central basta; sem nistagmo não vale', () => {
    expect(lerHints(0, 0, 0, 0)).toBe('periferico')
    expect(lerHints(1, 0, 0, 0)).toBe('central')
    expect(lerHints(0, 1, 0, 0)).toBe('central')
    expect(lerHints(0, 0, 1, 0)).toBe('central')
    expect(lerHints(0, 0, 0, 1)).toBe('central')
    expect(lerHints(1, 2, 0, 0)).toBe('nao-serve')
    expect(lerHints(2, 0, 0, 0)).toBe('duvida')
    expect(lerHints(0, 0, null, 0)).toBeNull()
  })
  it('tipo de reação: o mais grave manda', () => {
    expect(tipoReacao(new Set())).toBe('leve')
    expect(tipoReacao(new Set([5, 7]))).toBe('dress')
    expect(tipoReacao(new Set([3, 5, 7]))).toBe('ssj')
    expect(tipoReacao(new Set([7, 8]))).toBe('pega')
    expect(tipoReacao(new Set([0, 3]))).toBe('anafilaxia')
  })
  it('SSJ e NET pela área, e SCORTEN de 0 a 7', () => {
    expect(classificarSsj(9)).toBe('Stevens-Johnson')
    expect(classificarSsj(10)).toContain('Sobreposição')
    expect(classificarSsj(30)).toContain('Sobreposição')
    expect(classificarSsj(31)).toContain('NET')
    expect(classificarSsj(0)).toBeNull()
    expect(pontosScorten(SCORTEN.length, 40)).toBe(7)
    expect(pontosScorten(0, 10)).toBe(0)
    expect([0, 1, 2, 3, 4, 5, 7].map(mortalidadeScorten)).toEqual([3, 3, 12, 35, 58, 90, 90])
  })
})
