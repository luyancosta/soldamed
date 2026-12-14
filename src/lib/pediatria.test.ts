import { describe, expect, it } from 'vitest'
import { ANTITERMICOS, calcularAntitermico } from './pediatria'
import { classificarGad7 } from './rodizios'

const a = (id: string) => ANTITERMICOS.find((x) => x.id === id)!

describe('antitérmicos (SBP)', () => {
  it('paracetamol 10 kg: 100–150 mg; máx 750 mg/dia', () => {
    const r = calcularAntitermico(a('paracetamol'), 10, 365)!
    expect([r.mgMin, r.mgMax, r.maxDiaMg]).toEqual([100, 150, 750])
  })
  it('converte para mL pela concentração do rótulo', () => {
    const r = calcularAntitermico(a('paracetamol'), 10, 365, 200)!
    expect(r.mlMin).toBeCloseTo(0.5)
    expect(r.mlMax).toBeCloseTo(0.75)
  })
  it('sem concentração não mostra mL', () => expect(calcularAntitermico(a('dipirona'), 12, 400)!.mlMin).toBeUndefined())
  it('limites de idade e peso da SBP 2025', () => {
    expect(calcularAntitermico(a('dipirona'), 6, 60)!.bloqueado).toMatch(/3 meses/)
    expect(calcularAntitermico(a('ibuprofeno'), 7, 150)!.bloqueado).toMatch(/6 meses/)
    expect(calcularAntitermico(a('ibuprofeno'), 4.5, 200)!.bloqueado).toMatch(/5 kg/)
    const r = calcularAntitermico(a('dipirona'), 10, 365)!
    expect([r.mgMin, r.mgMax, r.maxDiaMg]).toEqual([100, 160, 640])
  })
  it('dipirona e ibuprofeno bloqueados em < 1 mês', () => {
    expect(calcularAntitermico(a('dipirona'), 3.5, 20)!.bloqueado).toBeTruthy()
    expect(calcularAntitermico(a('ibuprofeno'), 3.5, 20)!.bloqueado).toBeTruthy()
    expect(calcularAntitermico(a('paracetamol'), 3.5, 20)!.bloqueado).toBeUndefined()
  })
})

describe('GAD-7', () => {
  it('faixas', () => {
    expect(classificarGad7(4).faixa).toMatch(/Mínima/)
    expect(classificarGad7(10).faixa).toMatch(/Moderada/)
    expect(classificarGad7(15).faixa).toMatch(/Grave/)
  })
})
