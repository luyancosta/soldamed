import { describe, expect, it } from 'vitest'
import refs from '../data/referencias.json'
import { emergenciaCrianca, folhaDoLeito, limitesIdade, pesoEstranho, pesoPelaIdade } from './criancaPeso'
import { dosesConvulsao } from './pediatria'
import { buscar } from './busca'

const v = (p: number, meses: number | undefined, s: string, nome: string) => emergenciaCrianca(p, meses)!.find((x) => x.id === s)!.linhas.find((l) => l.nome.startsWith(nome))!.valor

describe('criança pelo peso', () => {
  it('10 kg, 1 ano: contas feitas à mão', () => {
    const c = (s: string, l: string) => v(10, 12, s, l)
    expect(c('parada', 'Adrenalina')).toBe('0,1 mg = 1 mL')
    expect(c('parada', 'Choque')).toBe('20 J, depois 40 J, depois 40 a 100 J')
    expect(c('parada', 'Amiodarona')).toBe('50 mg = 1 mL')
    expect(c('convulsao', 'Midazolam')).toBe('2 mg = 0,4 mL')
    expect(c('convulsao', 'Depois de 2 doses')).toBe('200 mg = 4 mL')
    expect(c('convulsao', 'Ou fenobarbital')).toBe('200 mg = 2 mL')
    expect(c('intubacao', 'Rocurônio')).toBe('12 mg = 1,2 mL')
    expect(c('intubacao', 'Succinilcolina')).toBe('15 mg = 1,5 mL')
    expect(c('choque', 'Ringer')).toBe('100 mL')
    expect(c('choque', 'Limite')).toBe('400 mL')
    expect(c('choque', 'Adrenalina')).toBe('1,9 a 3,8 mL/h')
    expect(c('choque', 'Ou noradrenalina')).toBe('3,8 a 7,5 mL/h')
    expect(c('choque', 'Ceftriaxona')).toBe('500 mg')
    expect(c('anafilaxia', 'Adrenalina')).toBe('0,1 mg = 0,1 mL')
    expect(c('taquicardia', 'Adenosina, 1ª')).toBe('1 mg = 0,33 mL')
    expect(c('taquicardia', 'Adenosina, 2ª')).toBe('2 mg = 0,67 mL')
    expect(c('taquicardia', 'Em choque')).toBe('5 a 10 J; depois 20 J')
    expect(c('bradicardia', 'Atropina')).toBe('0,2 mg = 0,8 mL')
    expect(c('hipoglicemia', 'Glicose a 10%')).toBe('50 mL')
    expect(c('hipoglicemia', 'Ou glicose a 25%')).toBe('20 mL')
    expect(c('crupe', 'Dexametasona')).toBe('6 mg = 1,5 mL')
    expect(c('potassio', 'Gluconato')).toBe('5 a 10 mL')
    expect(c('potassio', 'Insulina')).toBe('1 UI + 50 mL')
    expect(c('opioide', 'Naloxona')).toBe('1 mg = 2,5 mL')
  })
  it('tetos no peso de adulto', () => {
    const c = (s: string, l: string) => v(60, 180, s, l)
    expect(c('convulsao', 'Midazolam')).toBe('10 mg = 2 mL')
    expect(c('convulsao', 'Ou fenobarbital')).toBe('1.000 mg = 10 mL')
    expect(dosesConvulsao(60)!.fenobarbitalMg).toBe(1000)
    expect(c('choque', 'Ringer')).toBe('500 mL')
    expect(c('choque', 'Limite')).toBe('1.800 mL')
    expect(c('choque', 'Ceftriaxona')).toBe('2.000 mg')
    expect(c('anafilaxia', 'Adrenalina')).toBe('0,5 mg = 0,5 mL')
    expect(v(60, 132, 'anafilaxia', 'Adrenalina')).toBe('0,3 mg = 0,3 mL')
    expect(c('taquicardia', 'Adenosina, 1ª')).toBe('6 mg = 2 mL')
    expect(c('taquicardia', 'Adenosina, 2ª')).toBe('12 mg = 4 mL')
    expect(c('bradicardia', 'Atropina')).toBe('0,5 mg = 2 mL')
    expect(c('hipoglicemia', 'Glicose a 10%')).toBe('250 mL')
    expect(v(3, 2, 'bradicardia', 'Atropina')).toBe('0,1 mg = 0,4 mL')
  })
  it('bebê: succinilcolina de 2 mg/kg; sem idade, não aparece; menos de 2 meses sem ceftriaxona', () => {
    expect(v(5, 4, 'intubacao', 'Succinilcolina')).toBe('10 mg = 1 mL')
    expect(emergenciaCrianca(5)!.find((s) => s.id === 'intubacao')!.linhas.some((l) => l.nome === 'Succinilcolina')).toBe(false)
    expect(emergenciaCrianca(4, 1)!.find((s) => s.id === 'choque')!.linhas.find((l) => l.nome === 'Ceftriaxona')!.como).toContain('não')
  })
  it('limites', () => {
    expect(emergenciaCrianca(2.9)).toBeNull()
    expect(emergenciaCrianca(61)).toBeNull()
    expect(limitesIdade(60)).toEqual({ fc: 140, fr: 34, pas: 80 })
    expect(limitesIdade(6)).toEqual({ fc: 190, fr: 60, pas: 70 })
    expect(limitesIdade(144)).toEqual({ fc: 100, fr: 30, pas: 90 })
    expect([pesoPelaIdade(11), pesoPelaIdade(12), pesoPelaIdade(30), pesoPelaIdade(191)]).toEqual([null, 10, 12, 55])
    expect(pesoEstranho(20, 6)).toBe(true)
    expect(pesoEstranho(20, 72)).toBe(false)
  })
  it('nenhum número quebrado, em todos os pesos; fontes existem', () => {
    const ids = new Set((refs as { id: string }[]).map((r) => r.id))
    for (let p = 3; p <= 60; p += 0.5) for (const m of [undefined, 2, 8, 30, 100, 170]) for (const s of emergenciaCrianca(p, m)!) {
      for (const l of s.linhas) expect(l.valor + (l.como ?? '')).not.toMatch(/NaN|undefined|Infinity|(^|\s)0 (mg|mL|J)/)
      for (const r of s.refs) expect(ids.has(r), r).toBe(true)
    }
    expect(folhaDoLeito(emergenciaCrianca(10, 12)!, 10, '1 ano')).toContain('10 kg, 1 ano')
    expect(buscar('crianca peso')[0].rota).toBe('/crianca')
  })
})
