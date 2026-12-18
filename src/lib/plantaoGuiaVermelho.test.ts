import { describe, expect, it } from 'vitest'
import { adjuvantesFibrinolise, alteplaseIam, BRADICARDIA, CRISE_ADRENAL, doseTenecteplase, dosesAtropinaAteMaximo, faixaDopamina, furosemidaUsuario, hipernatremia, planoKcl, rifampicinaHib, rifampicinaMeningococo } from './urgencias'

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


describe('IAM com supra: fibrinólise (SOCESP 2024)', () => {
  it('tenecteplase por faixa de peso', () => {
    expect(doseTenecteplase(55, false)?.mg).toBe(30)
    expect(doseTenecteplase(65, false)?.mg).toBe(35)
    expect(doseTenecteplase(75, false)).toEqual({ base: 40, mg: 40, ml: 8 })
    expect(doseTenecteplase(85, false)?.mg).toBe(45)
    expect(doseTenecteplase(95, false)?.mg).toBe(50)
  })
  it('a partir de 75 anos, metade da dose', () => {
    expect(doseTenecteplase(75, true)).toEqual({ base: 40, mg: 20, ml: 4 })
  })
  it('adjuvantes: <75 anos com bolus EV e teto de 100 mg; ≥75 sem bolus e teto de 75 mg', () => {
    expect(adjuvantesFibrinolise(120, false)).toEqual({ aasMg: 200, clopidogrelMg: 300, enoxaparinaBolusEvMg: 30, enoxaparinaScMg: 100 })
    expect(adjuvantesFibrinolise(120, true)).toEqual({ aasMg: 200, clopidogrelMg: 75, enoxaparinaBolusEvMg: 0, enoxaparinaScMg: 75 })
    expect(adjuvantesFibrinolise(60, true)?.enoxaparinaScMg).toBe(45)
  })
  it('alteplase acelerada não passa de 100 mg', () => {
    expect(alteplaseIam(80)).toEqual({ bolus: 15, fase1: 50, fase2: 35, total: 100 })
    expect(alteplaseIam(50)).toEqual({ bolus: 15, fase1: 37.5, fase2: 25, total: 77.5 })
  })
})

describe('hipocalemia: KCl (Einstein 2024; HC-FMRP-USP)', () => {
  it('periférica: até 10 mEq/h e 50 mEq/L', () => {
    expect(planoKcl(20, 'periferica')).toEqual({ ampolas: 0.8, mlKcl: 8, horasMin: 2, volumeMinMl: 400 })
  })
  it('central: até 20 mEq/h e 100 mEq/L', () => {
    expect(planoKcl(40, 'central')).toEqual({ ampolas: 1.6, mlKcl: 16, horasMin: 2, volumeMinMl: 400 })
  })
})

describe('hipernatremia', () => {
  it('déficit de água livre e queda por litro de SG 5%', () => {
    const r = hipernatremia(160, 70, false, false)!
    expect(r.act).toBeCloseTo(42)
    expect(r.deficitL).toBeCloseTo(6)
    expect(r.quedaPorLitroSg5).toBeCloseTo(160 / 43)
    expect(r.meta24h).toBe(150)
  })
  it('fora da faixa: sem cálculo', () => {
    expect(hipernatremia(140, 70, false, false)).toBeNull()
  })
})
