import { describe, expect, it } from 'vitest'
import { altoFluxo, ANTITERMICOS, avaliarBronquiolite, BVA_MODERADA, BVA_OUTROS, calcularAntitermico, dosesCrupe, limiteTaquipneia } from './pediatria'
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

describe('bronquiolite (Ministério da Saúde, 2026)', () => {
  const v = new Set<number>()
  it('gravidade pela saturação', () => {
    expect(avaliarBronquiolite(6, 40, 93, 0, v, v)).toEqual({ gravidade: 'leve', taquipneia: false, internar: 'nao', oxigenio: false })
    expect(avaliarBronquiolite(6, 55, 92, 0, v, v)).toEqual({ gravidade: 'moderada', taquipneia: true, internar: 'avaliar', oxigenio: true })
    expect(avaliarBronquiolite(6, undefined, 91, 0, v, v)).toMatchObject({ gravidade: 'moderada', internar: 'sim' })
    expect(avaliarBronquiolite(6, undefined, 89, 0, v, v)).toMatchObject({ gravidade: 'grave', internar: 'sim' })
  })
  it('menor de 2 meses, desidratado ou mamando menos: internar', () => {
    expect(avaliarBronquiolite(1, 50, 97, 0, v, v)).toMatchObject({ gravidade: 'leve', internar: 'sim' })
    expect(BVA_MODERADA[2]).toMatch(/Mamando menos/)
    expect(avaliarBronquiolite(8, 40, 97, 0, new Set([2]), v)?.internar).toBe('sim')
    expect(BVA_OUTROS[0]).toMatch(/Desidratado/)
    expect(avaliarBronquiolite(8, 40, 97, 0, v, new Set([0]))?.internar).toBe('sim')
    expect(avaliarBronquiolite(8, 40, 97, 0, v, new Set([1]))?.internar).toBe('avaliar')
    expect(avaliarBronquiolite(24, 40, 97, 0, v, v)).toBeNull()
  })
  it('taquipneia por idade e alto fluxo por peso', () => {
    expect([1, 2, 11, 12].map(limiteTaquipneia)).toEqual([60, 50, 50, 40])
    expect(altoFluxo(5)).toEqual({ inicial: '10', desmame: '5' })
    expect(altoFluxo(6.5)).toEqual({ inicial: '13', desmame: '6,5' })
    expect(altoFluxo(14)).toEqual({ inicial: '25 a 30', desmame: '15' })
    expect(altoFluxo(0.5)).toBeNull()
  })
})

describe('crupe', () => {
  it('10 kg: dexametasona 6 mg (1,5 mL), adrenalina 5 mL', () => {
    expect(dosesCrupe(10)).toEqual({ dexaMg: 6, dexaMl: 1.5, adrenalinaMl: 5, prednisolonaMg: [10, 20] })
  })
  it('tetos: 10 mg e 5 mL', () => {
    expect(dosesCrupe(25)).toMatchObject({ dexaMg: 10, dexaMl: 2.5, adrenalinaMl: 5 })
    expect(dosesCrupe(8)).toMatchObject({ dexaMg: 4.8, dexaMl: 1.2, adrenalinaMl: 4 })
    expect(dosesCrupe(40)?.prednisolonaMg).toEqual([40, 60])
    expect(dosesCrupe(2)).toBeNull()
  })
})
