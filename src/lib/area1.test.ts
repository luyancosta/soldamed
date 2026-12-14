import { describe, expect, it } from 'vitest'
import { condicoes } from '../data/condicoes'
import { daCondicao, medicamentos, SISTEMAS } from '../data/medicamentos'
import { referencias } from './referencias'
import { verificarPrescricao } from './verificador'
import { buscar } from './busca'
import { AREAS } from '../pages/Diretrizes'

const por = (id: string) => medicamentos.find((m) => m.id === id)!

describe('resumos de manejo', () => {
  it('ids únicos, sistema existente e ao menos uma fonte', () => {
    expect(new Set(condicoes.map((c) => c.id)).size).toBe(condicoes.length)
    const sistemas = new Set(SISTEMAS.map((s) => s.id))
    for (const c of condicoes) {
      expect(sistemas.has(c.sistema), c.id).toBe(true)
      expect(c.referencias.length, c.id).toBeGreaterThan(0)
      expect(c.secoes.every((s) => s.itens.length > 0), c.id).toBe(true)
    }
  })

  it('a condição do catálogo existe e tem remédio', () => {
    for (const c of condicoes.filter((x) => x.catalogo))
      expect(medicamentos.some((m) => daCondicao(m, c.catalogo!)), c.id).toBe(true)
  })

  it('cobre a área 1 (cardio, endócrino, nefro)', () => {
    for (const id of ['hipertensao', 'insuficiencia-cardiaca', 'fibrilacao-atrial', 'dislipidemia', 'diabetes-tipo-2', 'hipotireoidismo', 'hipertireoidismo', 'doenca-renal-cronica'])
      expect(condicoes.some((c) => c.id === id), id).toBe(true)
  })

  it('cobre a área 2 (pneumo e infecto)', () => {
    for (const id of ['asma', 'dpoc', 'pneumonia', 'sifilis', 'ist-corrimentos', 'tuberculose', 'dengue'])
      expect(condicoes.some((c) => c.id === id), id).toBe(true)
  })

  it('a busca acha doença pelo nome', () => {
    expect(buscar('fibrilacao')[0].rota).toBe('/doencas/fibrilacao-atrial')
  })
})

describe('aba Diretrizes', () => {
  it('toda diretriz com área usa uma área conhecida e tem link https', () => {
    for (const r of referencias.filter((x) => x.area)) {
      expect(AREAS, r.id).toContain(r.area)
      expect(r.url.startsWith('https://'), r.id).toBe(true)
    }
  })
})

describe('verificador da área 1', () => {
  it('INRA com IECA é grave', () => {
    expect(verificarPrescricao([por('sacubitril-valsartana-50'), por('enalapril-10')]).some((a) => a.nivel === 'grave' && a.texto.includes('36 horas'))).toBe(true)
  })
  it('dois anticoagulantes é grave', () => {
    expect(verificarPrescricao([por('apixabana-5'), por('rivaroxabana-20')]).some((a) => a.texto.includes('anticoagulantes'))).toBe(true)
  })
  it('espironolactona com BRA pede potássio', () => {
    expect(verificarPrescricao([por('espironolactona-25'), por('losartana-50')]).some((a) => a.texto.includes('hipercalemia'))).toBe(true)
  })
  it('quatro pilares da ICFEr sem alerta grave', () => {
    const a = verificarPrescricao([por('enalapril-10'), por('carvedilol-3125'), por('espironolactona-25'), por('dapagliflozina-10')])
    expect(a.filter((x) => x.nivel === 'grave')).toEqual([])
  })
})
