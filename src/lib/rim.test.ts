import { describe, expect, it } from 'vitest'
import { medicamentos } from '../data/medicamentos'
import { ajusteRim, calcularRim, REGRAS_RIM, regraRim, type Rim } from './rim'
import { referencias } from './referencias'

const med = (id: string) => medicamentos.find((m) => m.id === id)!
/** Rim com o clearance e a TFG escolhidos à mão, para testar as faixas. */
const rim = (clcr: number, tfg = clcr, outros: Partial<Rim> = {}): Rim => ({ creatinina: 1, idade: 50, sexo: 'M', peso: 70, clcr, tfg, ...outros })
const aj = (id: string, r: Rim) => ajusteRim(med(id), r)

describe('regras do rim', () => {
  it('todo remédio citado existe, uma regra por remédio, e toda fonte existe', () => {
    const cat = new Set(medicamentos.map((m) => m.id))
    const ref = new Set(referencias.map((r) => r.id))
    const ids = REGRAS_RIM.flatMap((r) => r.ids)
    expect(new Set(ids).size).toBe(ids.length)
    for (const i of ids) expect(cat, i).toContain(i)
    for (const r of REGRAS_RIM) { expect(r.refs.length, r.ids[0]).toBeGreaterThan(0); for (const x of r.refs) expect(ref, r.ids[0]).toContain(x) }
  })
  it('faixas em ordem crescente', () => {
    for (const r of REGRAS_RIM) for (let i = 1; i < (r.bandas?.length ?? 0); i++) expect(r.bandas![i].ate, r.ids[0]).toBeGreaterThan(r.bandas![i - 1].ate)
  })
  it('com rim normal, nada muda', () => {
    for (const r of REGRAS_RIM) for (const id of r.ids) expect(aj(id, rim(110, 100)).nivel, id).toBe('ok')
  })
  it('variações do mesmo remédio seguem a mesma regra', () => {
    const fam = ['metformina', 'amoxicilina-500', 'amoxicilina-clavulanato', 'cefalexina', 'ciprofloxacino-500', 'nitrofurantoina', 'fosfomicina', 'aciclovir', 'rivaroxabana', 'espironolactona', 'azitromicina', 'doxiciclina', 'metronidazol']
    for (const f of fam) for (const m of medicamentos.filter((x) => x.id.startsWith(f))) expect(regraRim(m.id), m.id).toBeDefined()
  })
  it('remédio sem regra é avisado, nunca liberado', () => {
    expect(aj('carvedilol-3125', rim(20)).nivel).toBe('sem-dado')
  })
})

describe('contas', () => {
  it('Cockcroft-Gault e CKD-EPI do mesmo paciente', () => {
    // Mulher, 80 anos, 50 kg, creatinina 1,2: (140-80)×50/(72×1,2)×0,85 = 29,5
    const r = calcularRim({ creatinina: 1.2, idade: 80, peso: 50, sexo: 'F' })!
    expect(r.clcr).toBeCloseTo(29.5, 1)
    expect(r.tfg).toBeGreaterThan(40)
  })
  it('falta dado, criança ou número impossível: não calcula', () => {
    expect(calcularRim({ creatinina: 1, idade: 50 })).toBeNull()
    expect(calcularRim({ creatinina: 1, idade: 10, sexo: 'F', peso: 30 })).toBeNull()
    expect(calcularRim({ creatinina: 88, idade: 50, sexo: 'M', peso: 70 })).toBeNull()
    expect(calcularRim({ creatinina: NaN, idade: 50, sexo: 'M' })).toBeNull()
  })
  it('sem peso, usa só o que depende da TFG e pede o peso para o resto', () => {
    const r = calcularRim({ creatinina: 3, idade: 70, sexo: 'M' })!
    expect(aj('metformina-850', r).nivel).toBe('grave')
    expect(aj('ciprofloxacino-500', r).nivel).toBe('falta-peso')
  })
})

describe('doses conferidas uma a uma com a fonte', () => {
  it.each([
    ['metformina-850', 29, 'grave', /Suspender/], ['metformina-850', 40, 'atencao', /1\.000 mg/], ['metformina-500', 50, 'atencao', /1\.000 mg/],
    ['nitrofurantoina-100', 59, 'grave', /60/], ['nitrofurantoina-100', 60, 'ok', /./],
    ['ciprofloxacino-500', 29, 'atencao', /500 mg, 1 vez/], ['ciprofloxacino-500', 45, 'ok', /1\.000 mg/],
    ['sulfametoxazol-trimetoprima-800', 14, 'grave', /15/], ['sulfametoxazol-trimetoprima-800', 30, 'atencao', /Metade/], ['sulfametoxazol-trimetoprima-800', 31, 'ok', /./],
    ['amoxicilina-500', 9, 'atencao', /1 vez/], ['amoxicilina-500', 20, 'atencao', /2 vezes/],
    ['amoxicilina-clavulanato-875', 20, 'atencao', /500\/125 mg, de 12 em 12/],
    ['cefuroxima-500', 9, 'atencao', /48 horas/], ['cefuroxima-500', 20, 'atencao', /24 horas/], ['cefuroxima-500', 30, 'ok', /./],
    ['aciclovir-800', 9, 'atencao', /12 em 12/], ['aciclovir-800', 25, 'atencao', /3 a 4 vezes/], ['aciclovir-200-herpes-genital', 9, 'atencao', /200 mg de 12 em 12/],
    ['oseltamivir-75', 30, 'atencao', /30 mg, 1 vez/], ['oseltamivir-75', 60, 'atencao', /30 mg de 12 em 12/], ['oseltamivir-75', 61, 'ok', /./],
    ['tenofovir-300-hbv', 40, 'atencao', /48 horas/], ['tenofovir-300-hbv', 20, 'atencao', /72 a 96/],
    ['gabapentina-300', 10, 'atencao', /150 a 300/], ['gabapentina-300', 20, 'atencao', /150 a 600/], ['gabapentina-300', 40, 'atencao', /300 a 900/], ['gabapentina-300', 70, 'atencao', /600 a 1\.800/],
    ['atenolol-50', 14, 'atencao', /25 mg/], ['atenolol-50', 35, 'atencao', /50 mg/], ['enalapril-10', 25, 'atencao', /2,5 a 5/],
    ['espironolactona-25', 29, 'grave', /potássio/], ['espironolactona-25', 45, 'atencao', /12,5/],
    ['rivaroxabana-20', 40, 'atencao', /15 mg/], ['rivaroxabana-20', 14, 'grave', /15/], ['rivaroxabana-15', 40, 'ok', /./],
    ['pramipexol-0125', 19, 'atencao', /1 vez/], ['pramipexol-0125', 50, 'atencao', /2 vezes/],
    ['memantina-10', 20, 'atencao', /10 mg/], ['memantina-10', 4, 'grave', /./], ['alendronato-70', 34, 'grave', /35/], ['alendronato-70', 35, 'ok', /./],
    ['colchicina-05', 25, 'grave', /Evitar/], ['colchicina-05', 45, 'atencao', /1 vez/], ['litio-300', 20, 'grave', /./], ['litio-300', 40, 'atencao', /50 a 75%/],
    ['metoclopramida-10', 15, 'atencao', /quarto/], ['metoclopramida-10', 50, 'atencao', /Metade/], ['trimetazidina-35', 29, 'grave', /./], ['trimetazidina-35', 60, 'atencao', /1 comprimido/],
    ['ibuprofeno-600', 20, 'grave', /./], ['tdf-3tc-300-300', 59, 'grave', /zidovudina/], ['duloxetina-30', 29, 'grave', /./], ['loratadina-10', 20, 'atencao', /alternados/],
  ] as const)('%s com %s: %s', (id, v, nivel, re) => {
    const x = aj(id, rim(v))
    expect(x.nivel).toBe(nivel)
    expect(x.texto).toMatch(re)
  })
  it('apixabana: 2 de 3 critérios', () => {
    expect(aj('apixabana-5', rim(40, 40, { idade: 82, peso: 58, creatinina: 1.1 })).texto).toMatch(/2,5 mg .*2 dos 3/)
    expect(aj('apixabana-5', rim(40, 40, { idade: 82, peso: 70, creatinina: 1.1 })).nivel).toBe('ok')
    expect(aj('apixabana-5', rim(20, 20, { idade: 60, peso: 70, creatinina: 1.4 })).texto).toMatch(/cautela/)
    expect(aj('apixabana-5', rim(14)).nivel).toBe('grave')
  })
  it('ácido tranexâmico e domperidona pela creatinina', () => {
    expect(aj('acido-tranexamico-250', rim(50, 50, { creatinina: 2 })).texto).toMatch(/2 vezes/)
    expect(aj('acido-tranexamico-250', rim(20, 20, { creatinina: 4 })).texto).toMatch(/1 vez/)
    expect(aj('acido-tranexamico-250', rim(8, 8, { creatinina: 6 })).texto).toMatch(/Metade/)
    expect(aj('domperidona-10', rim(8, 8, { creatinina: 6.5 })).nivel).toBe('atencao')
  })
  it('o número mostrado e a regra concordam na borda', () => {
    const x = aj('sulfametoxazol-trimetoprima-800', rim(29.96)) // mostra 30,0
    expect(x.conta).toBe('ClCr 30,0 mL/min')
    expect(x.nivel).toBe('atencao')
    expect(aj('alendronato-70', rim(34.97)).nivel).toBe('ok') // mostra 35,0
  })
})
