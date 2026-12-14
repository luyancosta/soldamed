import { describe, expect, it } from 'vitest'
import { calcularCurb65, type CriterioCurb } from './curb65'

const s = (...x: CriterioCurb[]) => new Set<CriterioCurb>(x)

describe('CURB-65', () => {
  it('0 ou 1 ponto = baixo risco', () => {
    expect(calcularCurb65(s()).nivel).toBe('baixo')
    expect(calcularCurb65(s('65')).pontos).toBe(1)
  })
  it('2 pontos = intermediário', () => {
    expect(calcularCurb65(s('U', 'B')).nivel).toBe('intermediario')
  })
  it('3 pontos = internar; 4+ = avaliar UTI', () => {
    expect(calcularCurb65(s('C', 'U', 'R')).conduta).toBe('Internar')
    expect(calcularCurb65(s('C', 'U', 'R', 'B')).conduta).toMatch(/UTI/)
    expect(calcularCurb65(s('C', 'U', 'R', 'B', '65')).pontos).toBe(5)
  })
})
