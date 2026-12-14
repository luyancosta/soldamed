import { beforeAll, describe, expect, it } from 'vitest'
import dados from '../data/cid10.json'
import { buscarCid, capituloDe, definirComuns, pareceCodigo, prepararCid, type DadosCid10 } from './cid'
import { CID_CONDICOES, cid11PorCid10 } from '../data/cidCondicoes'
import { condicoes } from '../data/condicoes'

beforeAll(() => {
  prepararCid(dados as unknown as DadosCid10)
  definirComuns(Object.values(CID_CONDICOES).flatMap((c) => c.cid10))
})

describe('CID-10 (DATASUS)', () => {
  it('tem a tabela completa', () => {
    const d = dados as unknown as DadosCid10
    expect(d.codigos.length).toBeGreaterThan(14000)
    expect(d.capitulos).toHaveLength(22)
  })
  it('acha pelo código, com ou sem ponto', () => {
    expect(buscarCid('I10')[0]).toMatchObject({ codigo: 'I10', descricao: 'Hipertensão essencial (primária)' })
    expect(buscarCid('j189')[0].codigo).toBe('J18.9')
    expect(buscarCid('J45').map((i) => i.codigo)).toContain('J45.9')
  })
  it('acha por palavras, sem acento e em qualquer ordem', () => {
    expect(buscarCid('pneumonia').some((i) => i.codigo === 'J18.9')).toBe(true)
    expect(buscarCid('diarreia').some((i) => i.codigo === 'A09')).toBe(true)
    expect(buscarCid('refluxo esofagite').some((i) => i.codigo === 'K21.0')).toBe(true)
    expect(buscarCid('pre eclampsia grave')[0].codigo).toBe('O14.1')
    expect(buscarCid('infecção urinária gravidez').some((i) => i.codigo === 'O23.4')).toBe(true)
    expect(buscarCid('pneumonia').slice(0, 3).map((i) => i.codigo)).toContain('J18.9')
  })
  it('reconhece formato de código', () => {
    expect(pareceCodigo('J45.9')).toBe(true)
    expect(pareceCodigo('j45,9')).toBe(true)
    expect(pareceCodigo('asma')).toBe(false)
  })
  it('mostra capítulo e grupo', () => {
    expect(capituloDe('J45.9')).toContain('Cap. X')
  })
  it('traz os códigos de COVID-19 da OMS', () => {
    expect(buscarCid('U07.1')[0].codigo).toBe('U07.1')
  })
})

describe('CID das doenças do app', () => {
  const codigos = new Set((dados as unknown as DadosCid10).codigos.map(([c]) => c))
  it('toda doença com resumo tem CID', () => {
    for (const c of condicoes) expect(CID_CONDICOES[c.id], c.id).toBeDefined()
  })
  it('todo CID-10 citado existe na tabela do DATASUS', () => {
    for (const [id, c] of Object.entries(CID_CONDICOES)) for (const k of c.cid10) expect(codigos.has(k), `${id} ${k}`).toBe(true)
  })
  it('CID-11 tem formato válido', () => {
    for (const c of Object.values(CID_CONDICOES)) for (const x of c.cid11) expect(x.codigo).toMatch(/^[0-9A-Z]{4}(\.[0-9A-Z]{1,2})?$/)
  })
  it('liga CID-10 à CID-11', () => {
    expect(cid11PorCid10('I10')[0].codigo).toBe('BA00')
  })
})
