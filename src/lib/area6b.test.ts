import { describe, expect, it } from 'vitest'
import { condicoes } from '../data/condicoes'
import { daCondicao, medicamentos, modelosEnfermaria, SISTEMAS } from '../data/medicamentos'
import { correcaoHiponatremia } from './urgencias'
import { usosDaReferencia } from '../pages/Diretrizes'
import { buscar } from './busca'

describe('área 6B: fígado, rins e sódio', () => {
  it('tem os resumos', () => {
    for (const id of ['cirrose-ascite', 'encefalopatia-hepatica', 'hemorragia-varicosa', 'injuria-renal-aguda', 'hiponatremia'])
      expect(condicoes.some((c) => c.id === id), id).toBe(true)
  })
  it('cirrose no catálogo tem remédio', () => {
    expect(SISTEMAS.find((s) => s.id === 'gastro')!.condicoes).toContain('Cirrose')
    expect(medicamentos.filter((m) => daCondicao(m, 'Cirrose')).length).toBeGreaterThanOrEqual(3)
  })
  it('hiponatremia: teto de correção e bolus', () => {
    const r = correcaoHiponatremia(118, 70, false, false, false, false)!
    expect(r.teto24h).toBe(128)
    expect(r.bolusMl).toBe(150)
    expect(r.act).toBe(42)
    const alto = correcaoHiponatremia(110, 60, true, true, true, true)!
    expect(alto.limite).toBe(8)
    expect(alto.act).toBe(24)
    expect(alto.bolusMl).toBe(100)
    expect(correcaoHiponatremia(140, 70, false, false, false, false)).toBeNull()
  })
  it('busca acha hiponatremia no Plantão', () => {
    expect(buscar('hiponatremia').some((r) => r.rota === '/plantao/hiponatremia')).toBe(true)
  })
})

describe('prescrição de enfermaria', () => {
  it('tem modelos clínicos e pós-operatórios, todos com itens', () => {
    expect(modelosEnfermaria.length).toBeGreaterThanOrEqual(10)
    expect(modelosEnfermaria.filter((m) => m.id.startsWith('pos-op')).length).toBeGreaterThanOrEqual(2)
    for (const m of modelosEnfermaria) expect(m.itens.length, m.id).toBeGreaterThanOrEqual(5)
    expect(new Set(modelosEnfermaria.map((m) => m.id)).size).toBe(modelosEnfermaria.length)
  })
})

describe('aba Diretrizes', () => {
  it('liga cada diretriz às doenças que a citam', () => {
    expect(usosDaReferencia('sbc-ha-2025').some((c) => c.id === 'hipertensao')).toBe(true)
  })
})
