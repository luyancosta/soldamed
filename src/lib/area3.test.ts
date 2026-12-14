import { describe, expect, it } from 'vitest'
import { condicoes } from '../data/condicoes'
import { daCondicao, medicamentos, SISTEMAS } from '../data/medicamentos'
import { verificarPrescricao } from './verificador'
import { buscar } from './busca'

const por = (id: string) => medicamentos.find((m) => m.id === id)!

describe('área 3: gastro, neuro e psiquiatria', () => {
  it('tem os resumos', () => {
    for (const id of ['drge', 'helicobacter-pylori', 'enxaqueca', 'epilepsia', 'depressao', 'ansiedade'])
      expect(condicoes.some((c) => c.id === id), id).toBe(true)
  })
  it('sistemas novos no catálogo têm remédio', () => {
    for (const s of SISTEMAS.filter((x) => ['gastro', 'neuro', 'psiquiatria'].includes(x.id)))
      for (const c of s.condicoes) expect(medicamentos.some((m) => daCondicao(m, c)), c).toBe(true)
  })
  it('doses-limite batem com as fontes', () => {
    expect(por('sumatriptano-50').porque.doseUsual).toContain('200 mg/dia')
    expect(por('carbamazepina-200').porque.doseUsual).toContain('1.800')
    expect(por('valproato-250').porque.doseUsual).toContain('3.000')
    expect(por('sertralina-50').porque.doseUsual).toContain('50–200')
  })
  it('verificador: dois ISRS é duplicidade grave', () => {
    expect(verificarPrescricao([por('fluoxetina-20'), por('sertralina-50')]).some((a) => a.nivel === 'grave' && a.texto.includes('ISRS'))).toBe(true)
  })
  it('verificador: valproato alerta idade fértil', () => {
    expect(verificarPrescricao([por('valproato-250')]).some((a) => a.texto.includes('idade fértil'))).toBe(true)
  })
  it('busca acha enxaqueca e H. pylori', () => {
    expect(buscar('enxaqueca').some((r) => r.rota === '/doencas/enxaqueca')).toBe(true)
    expect(buscar('pylori').some((r) => r.rota === '/doencas/helicobacter-pylori')).toBe(true)
  })
})
