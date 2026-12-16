import { describe, expect, it } from 'vitest'
import { condicoes } from '../data/condicoes'
import { daCondicao, medicamentos, SISTEMAS } from '../data/medicamentos'
import { classificarHipercalemia, doseAdrenalina, volumeAnafilaxia } from './urgencias'
import { buscar } from './busca'

describe('área 5: hemato, reumato, pele e urgências', () => {
  it('tem os resumos', () => {
    for (const id of ['anemia-ferropriva', 'trombose-venosa-profunda', 'gota', 'osteoporose', 'escabiose', 'erisipela-celulite', 'anafilaxia', 'hipercalemia'])
      expect(condicoes.some((c) => c.id === id), id).toBe(true)
  })
  it('todo resumo aponta para um sistema existente', () => {
    const ids = SISTEMAS.map((s) => s.id)
    for (const c of condicoes) expect(ids, c.id).toContain(c.sistema)
  })
  it('condições novas do catálogo têm remédio', () => {
    for (const s of ['hemato', 'reumato', 'pele'])
      for (const c of SISTEMAS.find((x) => x.id === s)!.condicoes) expect(medicamentos.some((m) => daCondicao(m, c)), c).toBe(true)
  })
  it('resumos com catálogo apontam para uma condição que existe', () => {
    const todas = SISTEMAS.flatMap((s) => s.condicoes)
    for (const c of condicoes.filter((x) => x.catalogo)) expect(todas, c.id).toContain(c.catalogo)
  })
  it('adrenalina 0,01 mg/kg com teto', () => {
    expect(doseAdrenalina(20, true)!.mg).toBe(0.2)
    expect(doseAdrenalina(40, true)!.mg).toBe(0.3)
    expect(doseAdrenalina(40, true)!.limitada).toBe(true)
    expect(doseAdrenalina(70, false)!.mg).toBe(0.5)
    expect(doseAdrenalina(45, false)!.mg).toBe(0.45)
    expect(doseAdrenalina(0, false)).toBeNull()
  })
  it('volume pediátrico na anafilaxia', () => {
    expect(volumeAnafilaxia(10, true)!.texto).toContain('50–100 mL')
    expect(volumeAnafilaxia(10, true)!.texto).toContain('300 mL')
  })
  it('classifica a hipercalemia', () => {
    expect(classificarHipercalemia(6.8, false, false)).toBe('urgencia')
    expect(classificarHipercalemia(5.2, true, false)).toBe('urgencia')
    expect(classificarHipercalemia(5.8, false, true)).toBe('urgencia')
    expect(classificarHipercalemia(5.8, false, false)).toBe('atencao')
    expect(classificarHipercalemia(4.5, false, false)).toBe('normal')
    expect(classificarHipercalemia(NaN, false, false)).toBeNull()
  })
  it('busca acha os protocolos novos', () => {
    expect(buscar('adrenalina').some((r) => r.rota === '/plantao/anafilaxia')).toBe(true)
    expect(buscar('gota').some((r) => r.rota === '/doencas/gota')).toBe(true)
  })
})
