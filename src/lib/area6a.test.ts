import { describe, expect, it } from 'vitest'
import { condicoes } from '../data/condicoes'
import { daCondicao, medicamentos, SISTEMAS } from '../data/medicamentos'
import { verificarPrescricao } from './verificador'
import { buscar } from './busca'

const med = (id: string) => medicamentos.find((m) => m.id === id)!

describe('área 6A: infectologia no Brasil', () => {
  it('tem os resumos', () => {
    for (const id of ['hiv-profilaxias', 'hiv-tratamento', 'hepatite-b', 'hepatite-c', 'hanseniase', 'leishmaniose-visceral', 'pielonefrite'])
      expect(condicoes.some((c) => c.id === id), id).toBe(true)
  })
  it('toda condição de infecções no catálogo tem remédio', () => {
    for (const c of SISTEMAS.find((s) => s.id === 'infeccoes')!.condicoes) expect(medicamentos.some((m) => daCondicao(m, c)), c).toBe(true)
  })
  it('PEP dura 28 dias', () => {
    expect(med('tdf-3tc-300-300').dias).toBe(28)
    expect(med('dolutegravir-50').dias).toBe(28)
  })
  it('hepatite C sem cirrose: 12 semanas', () => {
    expect(med('sofosbuvir-400').dias).toBe(84)
  })
  it('alerta rifampicina + dolutegravir e tenofovir duplicado', () => {
    const a = verificarPrescricao([med('rhze-150-75-400-275'), med('dolutegravir-50')]).map((x) => x.texto).join(' ')
    expect(a).toContain('12/12h')
    const b = verificarPrescricao([med('tdf-3tc-300-300'), med('tenofovir-300-hbv')]).map((x) => x.texto).join(' ')
    expect(b).toContain('tenofovir')
  })
  it('busca acha PEP e hanseníase', () => {
    expect(buscar('hanseniase').some((r) => r.rota === '/doencas/hanseniase')).toBe(true)
    expect(buscar('PEP').some((r) => r.rota === '/doencas/hiv-profilaxias')).toBe(true)
  })
})
