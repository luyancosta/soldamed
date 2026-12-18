import { describe, expect, it } from 'vitest'
import { BRADICARDIA, dosesAtropinaAteMaximo, faixaDopamina, furosemidaUsuario, rifampicinaHib, rifampicinaMeningococo, CRISE_ADRENAL } from './urgencias'

describe('bradicardia (SBC 2019)', () => {
  it('atropina 0,5 mg até 3 mg = 6 doses', () => {
    expect(BRADICARDIA.atropina.doseMg).toBe(0.5)
    expect(dosesAtropinaAteMaximo()).toBe(6)
  })
  it('dopamina 2 a 20 mcg/kg/min vira mcg/min pelo peso', () => {
    expect(faixaDopamina(70)).toEqual({ min: 140, max: 1400 })
    expect(faixaDopamina(undefined)).toBeNull()
  })
})

describe('edema agudo de pulmão (SBC IC 2026)', () => {
  it('quem já usa furosemida: 1 a 2 vezes a dose oral', () => {
    expect(furosemidaUsuario(80)).toEqual({ min: 80, max: 160 })
    expect(furosemidaUsuario(0)).toBeNull()
  })
})

describe('crise adrenal', () => {
  it('hidrocortisona 100 mg em bolus e 100 a 200 mg/dia em 4 tomadas', () => {
    expect(CRISE_ADRENAL.hidrocortisonaBolusMg).toBe(100)
    expect(CRISE_ADRENAL.manutencaoMgDia).toEqual([100, 200])
  })
})

describe('meningite: quimioprofilaxia (MS NT 154/2024)', () => {
  it('meningococo: 10 mg/kg (máx. 600) 12/12h por 2 dias; < 1 mês 5 mg/kg', () => {
    expect(rifampicinaMeningococo(70, 'adulto')).toEqual({ mgDose: 600, intervaloHoras: 12, dias: 2 })
    expect(rifampicinaMeningococo(20, 'ate17')?.mgDose).toBe(200)
    expect(rifampicinaMeningococo(3, 'menor1mes')?.mgDose).toBe(15)
  })
  it('Hib: adulto 600 mg/dia; 1 mês a 17 anos 20 mg/kg (máx. 600); < 1 mês 10 mg/kg; 4 dias', () => {
    expect(rifampicinaHib(undefined, 'adulto')).toEqual({ mgDose: 600, intervaloHoras: 24, dias: 4 })
    expect(rifampicinaHib(20, 'ate17')?.mgDose).toBe(400)
    expect(rifampicinaHib(40, 'ate17')?.mgDose).toBe(600)
    expect(rifampicinaHib(3, 'menor1mes')?.mgDose).toBe(30)
  })
})
