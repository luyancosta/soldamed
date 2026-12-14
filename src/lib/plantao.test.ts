import { describe, expect, it } from 'vitest'
import { calcularCad } from './cad'
import { concentracaoMcgPorMl, doseMcgKgMin, vazaoMlH } from './diluicao'
import { avaliarSepse } from './sepse'

describe('CAD (SBD)', () => {
  it('70 kg: SF 1.050–1.400 mL e insulina 7 U/h com K normal', () => {
    const p = calcularCad({ pesoKg: 70, potassio: 4.5 })
    expect(p[0].texto).toContain('1.050–1.400 mL')
    expect(p.find((x) => x.titulo === 'Insulina')!.texto).toContain('7 U/h')
  })
  it('K < 3,3 bloqueia insulina', () => {
    const p = calcularCad({ pesoKg: 70, potassio: 3.0 })
    expect(p.some((x) => x.nivel === 'bloqueio')).toBe(true)
    expect(p.some((x) => x.titulo === 'Insulina')).toBe(false)
  })
  it('sem K pede dosagem antes da insulina', () => {
    expect(calcularCad({ pesoKg: 70 }).some((x) => /ANTES/.test(x.texto))).toBe(true)
  })
  it('glicemia ≤ 250 reduz insulina e inicia SG 5%', () => {
    const p = calcularCad({ pesoKg: 80, potassio: 4.2, glicemia: 240 })
    expect(p.find((x) => /250/.test(x.titulo))!.texto).toContain('1,6–4 U/h')
  })
  it('bicarbonato só se pH < 6,9', () => {
    expect(calcularCad({ pesoKg: 70, potassio: 4, ph: 6.85 }).some((x) => x.titulo === 'pH < 6,9')).toBe(true)
    expect(calcularCad({ pesoKg: 70, potassio: 4, ph: 7.1 }).some((x) => x.titulo === 'pH < 6,9')).toBe(false)
  })
})

describe('diluição', () => {
  const e = { massaMg: 16, volumeMl: 250, pesoKg: 70 }
  it('concentração', () => expect(concentracaoMcgPorMl(e)).toBe(64))
  it('dose → vazão e volta', () => {
    const v = vazaoMlH(e, 0.1)
    expect(v).toBeCloseTo(6.5625, 4)
    expect(doseMcgKgMin(e, v)).toBeCloseTo(0.1, 6)
  })
  it('entrada inválida dá NaN', () => expect(Number.isNaN(vazaoMlH({ ...e, volumeMl: 0 }, 0.1))).toBe(true))
})

describe('sepse (ILAS)', () => {
  it('disfunção + infecção = sepse provável', () => expect(avaliarSepse(0, 1, true).nivel).toBe('alto'))
  it('2 SRIS sem disfunção = triagem positiva', () => expect(avaliarSepse(2, 0, true).nivel).toBe('intermediario'))
  it('sem suspeita de infecção não abre', () => expect(avaliarSepse(3, 2, false).nivel).toBe('baixo'))
})
