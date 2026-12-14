import { describe, expect, it } from 'vitest'
import { condicoes } from '../data/condicoes'
import { daCondicao, medicamentos, SISTEMAS } from '../data/medicamentos'
import { ANTIBIOTICOS_PED, calcularAntibiotico } from './antibioticosPed'
import { buscar } from './busca'

const ab = (id: string) => ANTIBIOTICOS_PED.find((a) => a.id === id)!

describe('área 4: pediatria e GO clínica', () => {
  it('tem os resumos', () => {
    for (const id of ['otite-media-aguda', 'faringoamigdalite', 'diarreia-aguda', 'pre-eclampsia', 'diabetes-gestacional', 'itu-gestacao'])
      expect(condicoes.some((c) => c.id === id), id).toBe(true)
  })
  it('condições de gestação no catálogo têm remédio', () => {
    for (const c of SISTEMAS.find((s) => s.id === 'gestacao')!.condicoes)
      expect(medicamentos.some((m) => daCondicao(m, c)), c).toBe(true)
  })
  it('ferramentas apontam para rotas do app', () => {
    for (const c of condicoes.filter((x) => x.ferramenta))
      expect(c.ferramenta!.rota.startsWith('/'), c.id).toBe(true)
  })
  it('amoxicilina 50 mg/kg/dia em 10 kg = 167 mg 8/8h; com 50 mg/mL ≈ 3,3 mL', () => {
    const r = calcularAntibiotico(ab('amoxicilina'), 10, 50)!
    expect(r.mgDoseMin).toBeCloseTo(166.7, 1)
    expect(r.mlDoseMin).toBeCloseTo(3.33, 2)
    expect(r.limitada).toBe(false)
  })
  it('respeita o máximo de 500 mg/dose da amoxicilina', () => {
    const r = calcularAntibiotico(ab('amoxicilina'), 40)!
    expect(r.mgDoseMax).toBe(500)
    expect(r.limitada).toBe(true)
  })
  it('azitromicina 12 mg/kg/dia com teto de 500 mg', () => {
    expect(calcularAntibiotico(ab('azitromicina'), 20)!.mgDoseMin).toBe(240)
    expect(calcularAntibiotico(ab('azitromicina'), 50)!.mgDoseMax).toBe(500)
  })
  it('peso inválido não calcula', () => {
    expect(calcularAntibiotico(ab('cefalexina'), 0)).toBeNull()
  })
  it('busca acha sulfato de magnésio e diarreia', () => {
    expect(buscar('zuspan').some((r) => r.rota === '/plantao/pre-eclampsia')).toBe(true)
    expect(buscar('diarreia').some((r) => r.rota === '/doencas/diarreia-aguda')).toBe(true)
  })
})
