import { describe, expect, it } from 'vitest'
import { errosGaso, lerGasometria } from './gasometria'

const t = (ph: number, pco2: number, hco3: number, x = {}) => lerGasometria({ ph, pco2, hco3, ...x })!
describe('gasometria', () => {
  it('exemplo do Manual MSD: pH normal que esconde dois distúrbios', () => {
    const r = t(7.4, 41, 22, { na: 137, cl: 90 })
    expect(r.linha).toMatch(/hiato aniônico 25/); expect(r.titulo).toMatch(/hiato aniônico alto/); expect(r.titulo).toMatch(/alcalose metabólica associada/)
  })
  it('acidose metabólica: Winter', () => {
    expect(t(7.29, 26, 12).titulo).toBe('Acidose metabólica')
    expect(t(7.12, 38, 12).titulo).toBe('Acidose metabólica (acidose respiratória associada)')
    expect(t(7.34, 20, 10.5).titulo).toMatch(/alcalose respiratória associada/)
  })
  it('hiato corrigido pela albumina', () => { const r = t(7.1, 30, 9, { na: 138, cl: 106, albumina: 2 }); expect(r.passos.find((p) => p.nome === 'Hiato aniônico')!.texto).toMatch(/^23, corrigido pela albumina 28/) })
  it('hiato normal: aponta diarreia e soro', () => { const r = t(7.3, 29, 14, { na: 138, cl: 113 }); expect(r.causas[0]).toMatch(/Hiato normal: diarreia/) })
  it('respiratória: aguda, crônica e mista', () => {
    expect(t(7.24, 60, 25).titulo).toBe('Acidose respiratória (aguda)'); expect(t(7.33, 60, 31).titulo).toBe('Acidose respiratória (crônica)')
    expect(t(7.12, 60, 19).titulo).toMatch(/^Acidose mista/); expect(t(7.55, 25, 21.5).titulo).toBe('Alcalose respiratória (aguda)')
  })
  it('alcalose metabólica', () => { expect(t(7.5, 47, 36).titulo).toBe('Alcalose metabólica') })
  it('normal', () => { expect(t(7.4, 40, 24, { na: 140, cl: 105 }).titulo).toBe('pH, PaCO₂ e HCO₃ normais') })
  it('números que não combinam são avisados', () => { expect(t(7.1, 40, 24).passos[0].texto).toMatch(/Confira a digitação/) })
  it('P/F', () => { expect(t(7.4, 40, 24, { pao2: 60, fio2: 40 }).linha).toMatch(/P\/F 150/) })
  it('fora do possível não calcula', () => { expect(lerGasometria({ ph: 74, pco2: 40, hco3: 24 })).toBeNull(); expect(errosGaso({ ph: 74 })).toHaveLength(1); expect(lerGasometria({ ph: 7.4, pco2: 40 })).toBeNull() })
})
