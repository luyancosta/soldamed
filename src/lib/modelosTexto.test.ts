import { beforeEach, describe, expect, it } from 'vitest'
import { AREAS_TEXTO, preencherData, proximoCampo, textos } from '../data/textos'
import { referencias } from './referencias'
import { _reiniciarMeus, apagarMeu, listarMeus, obterMeu, salvarMeu } from './meusModelos'
import { detectarIdentificadores } from './privacidade'

describe('modelos de texto', () => {
  it('ids únicos e todas as áreas têm modelos', () => {
    expect(new Set(textos.map((t) => t.id)).size).toBe(textos.length)
    for (const a of AREAS_TEXTO) expect(textos.some((t) => t.area === a), a).toBe(true)
  })
  it('referências citadas existem', () => {
    const ids = referencias.map((r) => r.id)
    for (const t of textos) if (t.referencia) expect(ids, t.id).toContain(t.referencia)
  })
  it('nenhum modelo traz identificador de paciente', () => {
    for (const t of textos) expect(detectarIdentificadores(t.texto.split('{{DATA}}').join('')), t.id).toEqual([])
  })
  it('parto vaginal usa ocitocina 10 UI IM (MS 2017)', () => {
    expect(textos.find((t) => t.id === 'descricao-parto-vaginal')!.texto).toContain('OCITOCINA 10 UI IM')
  })
  it('troca a data e acha o próximo ___', () => {
    expect(preencherData('A {{DATA}} B {{DATA}}', '14/12/2026')).toBe('A 14/12/2026 B 14/12/2026')
    const s = 'X ___ Y _____ Z'
    expect(proximoCampo(s, 0)).toEqual({ inicio: 2, fim: 5 })
    expect(proximoCampo(s, 5)).toEqual({ inicio: 8, fim: 13 })
    expect(proximoCampo(s, 13)).toEqual({ inicio: 2, fim: 5 })
    expect(proximoCampo('nada', 0)).toBeNull()
  })
})

describe('meus modelos', () => {
  beforeEach(() => _reiniciarMeus())
  it('salva, edita e apaga', () => {
    const a = salvarMeu('Evolução UTI', 'texto 1')
    expect(listarMeus()).toHaveLength(1)
    salvarMeu('Evolução UTI 2', 'texto 2', a.id)
    expect(listarMeus()).toHaveLength(1)
    expect(obterMeu(a.id)!.texto).toBe('texto 2')
    apagarMeu(a.id)
    expect(listarMeus()).toHaveLength(0)
  })
})
