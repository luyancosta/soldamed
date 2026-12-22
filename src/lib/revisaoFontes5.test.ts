import { describe, expect, it } from 'vitest'
import { condicoes } from '../data/condicoes'
import referencias from '../data/referencias.json'
import plantao from '../pages/Plantao.tsx?raw'

const texto = (id: string) => JSON.stringify(condicoes.find((c) => c.id === id))

describe('revisão de fontes, leva 5', () => {
  it('hipercalemia: salbutamol 10 a 20 mg, não a dose de asma', () => {
    expect(texto('hipercalemia')).toContain('Salbutamol 10 a 20 mg')
    expect(texto('hipercalemia')).not.toContain('fenoterol 10 gotas')
    expect(plantao).not.toContain('salbutamol ou fenoterol 10 gotas')
  })
  it('ascite: albumina por litro retirado', () => {
    expect(texto('cirrose-ascite')).toContain('6 a 8 g por litro')
  })
  it('arritmias: cargas de cardioversão e ressalvas da adenosina', () => {
    expect(plantao).toContain('QRS estreito e regular: 50 a 100 J')
    expect(plantao).toContain('Asma: não usar adenosina')
  })
  it('toda fonte citada nas telas do plantão existe', () => {
    const ids = new Set(referencias.map((r) => r.id))
    for (const m of plantao.matchAll(/<Fonte id="([^"]+)"/g)) expect(ids.has(m[1]), m[1]).toBe(true)
  })
})
