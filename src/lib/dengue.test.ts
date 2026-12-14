import { describe, expect, it } from 'vitest'
import { hidratacaoDengue, mlKgDiaDengue } from './dengue'

describe('dengue (MS 2024)', () => {
  it('adulto de 70 kg: 4,2 L/dia, 1/3 em SRO', () => {
    const h = hidratacaoDengue(70, false)!
    expect(h.totalDia).toBe(4200)
    expect(h.sro).toBe(1400)
    expect(h.grupoC1aHora).toBe(700)
    expect(h.grupoDBolus).toBe(1400)
  })
  it('faixas pediátricas', () => {
    expect(mlKgDiaDengue(8, true)).toBe(130)
    expect(mlKgDiaDengue(15, true)).toBe(100)
    expect(mlKgDiaDengue(25, true)).toBe(80)
  })
  it('peso inválido não calcula', () => expect(hidratacaoDengue(0, false)).toBeNull())
})
