import { describe, expect, it } from 'vitest'
import { lidocainaOmbro, manitolGlaucoma, OTTAWA, raioXOttawa } from './ortopedia'

describe('ortopedia e olhos', () => {
  it('Ottawa: um item basta; exceção tira a regra', () => {
    expect(OTTAWA.map((o) => o.itens.length)).toEqual([3, 3, 5])
    expect(raioXOttawa(0, 0)).toBe('nao')
    expect(raioXOttawa(1, 0)).toBe('sim')
    expect(raioXOttawa(0, 1)).toBe('fora')
  })
  it('lidocaína no ombro respeita o máximo por peso', () => {
    expect(lidocainaOmbro(70)).toEqual({ min: 10, max: 20 })
    expect(lidocainaOmbro(40)).toEqual({ min: 10, max: 18 })
    expect(lidocainaOmbro(20)).toBeNull()
    expect(lidocainaOmbro(undefined)).toBeNull()
  })
  it('manitol: 1 a 2 g/kg a 20%, até 500 mL', () => {
    expect(manitolGlaucoma(40)).toEqual([200, 400])
    expect(manitolGlaucoma(70)).toEqual([350, 500])
    expect(manitolGlaucoma(5)).toBeNull()
  })
})
