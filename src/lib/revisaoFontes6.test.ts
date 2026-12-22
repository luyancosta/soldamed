import { describe, expect, it } from 'vitest'
import { medicamentos } from '../data/medicamentos'
import { folhetos } from '../data/folhetos'
import referencias from '../data/referencias.json'

const atencao = (ref: string) => medicamentos.filter((m) => m.referencia === ref).map((m) => m.porque.atencao).join(' ')

describe('revisão de fontes, leva 6', () => {
  it('contraindicações que faltavam nas bulas', () => {
    expect(atencao('bula-dienogeste')).toContain('câncer dependente de hormônio')
    expect(atencao('bula-dienogeste')).toContain('tumor do fígado')
    expect(atencao('bula-betaistina')).toContain('feocromocitoma')
    expect(atencao('bula-diclofenaco')).toContain('insuficiência cardíaca')
    expect(atencao('bula-verapamil')).toContain('ivabradina')
  })
  it('loperamida é só para adultos', () => {
    expect(atencao('bula-loperamida')).toContain('só para adultos')
    expect(atencao('bula-loperamida')).not.toContain('menores de 2 anos')
  })
  it('folheto do espaçador usa a página do Ministério da Saúde', () => {
    const f = folhetos.find((x) => x.id === 'bombinha')!
    expect(f.referencia).toBe('ms-asma-tecnica-inalatoria')
    expect(referencias.some((r) => r.id === f.referencia)).toBe(true)
  })
  it('o desenho do relógio combina com o tempo escrito no passo', () => {
    const tempo: Record<string, string> = { relogio15: '15 minutos', relogio30s: '30 segundos', contar10: '10 segundos' }
    for (const f of folhetos) for (const p of f.passos) if (tempo[p.ilustracao]) expect(p.texto, `${f.id}: ${p.texto}`).toContain(tempo[p.ilustracao])
  })
})
