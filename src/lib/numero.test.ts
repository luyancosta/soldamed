import { describe, expect, it } from 'vitest'
import { num, numMilhar } from './numero'

describe('leitura de números digitados', () => {
  it('ponto de milhar vale mil nos campos grandes', () => {
    expect(numMilhar('2.000')).toBe(2000)
    expect(numMilhar('12.500')).toBe(12500)
    expect(numMilhar('1.000,5')).toBe(1000.5)
    expect(numMilhar('1720')).toBe(1720)
  })
  it('decimais continuam decimais', () => {
    expect(numMilhar('0.125')).toBe(0.125)
    expect(numMilhar('2.5')).toBe(2.5)
    expect(numMilhar('0,6')).toBe(0.6)
    expect(num('1.250')).toBe(1.25)
    expect(numMilhar('')).toBeUndefined()
  })
})
