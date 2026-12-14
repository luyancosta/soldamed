import { describe, expect, it } from 'vitest'
import { calcularGestacao, classificarPhq9, formatarDataBR, hollidaySegar, limiteCorrecaoDias, parseData } from './rodizios'

const d = (s: string) => parseData(s)!

describe('gestação', () => {
  it('DUM 10/01/2026 → DPP 17/10/2026 (Naegele)', () => {
    const r = calcularGestacao(d('2026-01-10'), d('2026-01-10'))!
    expect(formatarDataBR(r.dpp)).toBe('17/10/2026')
  })
  it('IG por DUM: 70 dias = 10 semanas', () => {
    expect(calcularGestacao(d('2026-03-21'), d('2026-01-10'))!.igFinal).toBe(70)
  })
  it('limites de correção pela USG', () => {
    expect(limiteCorrecaoDias(8 * 7 + 6)).toBe(5)
    expect(limiteCorrecaoDias(12 * 7)).toBe(7)
    expect(limiteCorrecaoDias(18 * 7)).toBe(10)
    expect(limiteCorrecaoDias(25 * 7)).toBe(14)
    expect(limiteCorrecaoDias(30 * 7)).toBe(21)
  })
  it('USG de 1º tri com diferença > 7 dias corrige a IG', () => {
    // DUM dá 12s0d na data da USG; USG mostra 10s5d (diferença 9 dias, limite 7)
    const r = calcularGestacao(d('2026-04-04'), d('2026-01-10'), { data: d('2026-04-04'), semanas: 10, dias: 5 })!
    expect(r.diferenca).toBe(9)
    expect(r.usarUsg).toBe(true)
    expect(r.igFinal).toBe(75)
  })
  it('diferença dentro do limite mantém a DUM', () => {
    const r = calcularGestacao(d('2026-04-04'), d('2026-01-10'), { data: d('2026-04-04'), semanas: 11, dias: 3 })!
    expect(r.usarUsg).toBe(false)
  })
})

describe('Holliday-Segar', () => {
  it('8 kg → 800 mL/dia', () => expect(hollidaySegar(8)!.mlDia).toBe(800))
  it('15 kg → 1250 mL/dia', () => expect(hollidaySegar(15)!.mlDia).toBe(1250))
  it('30 kg → 1700 mL/dia', () => expect(hollidaySegar(30)!.mlDia).toBe(1700))
})

describe('PHQ-9', () => {
  it('faixas', () => {
    expect(classificarPhq9(4).faixa).toMatch(/Mínimo/)
    expect(classificarPhq9(10).faixa).toMatch(/Moderado/)
    expect(classificarPhq9(20).faixa).toMatch(/Grave/)
  })
})
