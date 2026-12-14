import { describe, expect, it } from 'vitest'
import { categoriaTfg, ckdEpi2021, classificarHeart, cockcroftGault, doseAlteplase, gravidadeGlasgow } from './escores'

describe('HEART', () => {
  it('faixas 0–3 / 4–6 / 7–10', () => {
    expect(classificarHeart(3).nivel).toBe('baixo')
    expect(classificarHeart(4).nivel).toBe('intermediario')
    expect(classificarHeart(7).nivel).toBe('alto')
  })
})

describe('função renal', () => {
  // Valores esperados calculados à mão pela fórmula publicada (CKD-EPI 2021, com a errata).
  it('CKD-EPI 2021: homem 50 a, Cr 1,0 → ~91', () => expect(ckdEpi2021(1.0, 50, 'M')).toBeCloseTo(91.7, 0))
  it('CKD-EPI 2021: mulher 60 a, Cr 1,2 → ~51', () => expect(ckdEpi2021(1.2, 60, 'F')).toBeCloseTo(51.6, 0))
  it('Cockcroft-Gault: homem 60 a, 70 kg, Cr 1,0 → ~77,8', () => expect(cockcroftGault(1.0, 60, 70, 'M')).toBeCloseTo(77.8, 1))
  it('categorias KDIGO', () => {
    expect(categoriaTfg(95)).toMatch(/^G1/)
    expect(categoriaTfg(50)).toMatch(/^G3a/)
    expect(categoriaTfg(10)).toMatch(/^G5/)
  })
  it('menor de 18 anos não calcula', () => expect(Number.isNaN(ckdEpi2021(1, 16, 'M'))).toBe(true))
})

describe('Glasgow', () => {
  it('≤ 8 é grave', () => expect(gravidadeGlasgow(8)).toMatch(/Grave/))
  it('13 é leve', () => expect(gravidadeGlasgow(13)).toMatch(/Leve/))
})

describe('alteplase', () => {
  it('70 kg: 63 mg, bolus 6,3 mg', () => {
    const d = doseAlteplase(70)!
    expect(d.total).toBeCloseTo(63)
    expect(d.bolus).toBeCloseTo(6.3)
  })
  it('limite de 90 mg', () => expect(doseAlteplase(120)!.total).toBe(90))
})
