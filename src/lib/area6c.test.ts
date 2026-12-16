import { describe, expect, it } from 'vitest'
import { condicoes } from '../data/condicoes'
import { daCondicao, medicamentos, modelosEnfermaria, SISTEMAS } from '../data/medicamentos'
import { calcularAbcd2, classificarCiwa } from './urgencias'
import { verificarPrescricao } from './verificador'
import { buscar } from './busca'
import { flashcards } from '../data/flashcards'

const med = (id: string) => medicamentos.find((m) => m.id === id)!

describe('área 6C: neuro e psiquiatria 2', () => {
  it('tem os resumos', () => {
    for (const id of ['prevencao-secundaria-avc', 'doenca-alzheimer', 'doenca-parkinson', 'transtorno-bipolar', 'alcool', 'insonia'])
      expect(condicoes.some((c) => c.id === id), id).toBe(true)
  })
  it('cada condição nova do catálogo tem remédio', () => {
    const neuro = SISTEMAS.find((s) => s.id === 'neuro')!.condicoes
    const psiq = SISTEMAS.find((s) => s.id === 'psiquiatria')!.condicoes
    for (const c of ['AVC (prevenção)', 'Demência', 'Parkinson']) expect(neuro).toContain(c)
    for (const c of ['Bipolar', 'Álcool', 'Insônia']) expect(psiq).toContain(c)
    for (const c of [...neuro, ...psiq]) expect(medicamentos.filter((m) => daCondicao(m, c)).length, c).toBeGreaterThanOrEqual(1)
  })
  it('ABCD2 soma e estima o risco', () => {
    const max = calcularAbcd2({ idade60: true, pa140x90: true, clinica: 'fraqueza', duracao: '60mais', diabetes: true })
    expect(max.pontos).toBe(7)
    expect(max.risco7d).toBe('≈ 31%')
    const cinco = calcularAbcd2({ idade60: true, pa140x90: true, clinica: 'fala', duracao: '10a59', diabetes: true })
    expect(cinco.pontos).toBe(5)
    expect(cinco.risco7d).toBe('≈ 12%')
    const zero = calcularAbcd2({ idade60: false, pa140x90: false, clinica: 'outro', duracao: 'ate10', diabetes: false })
    expect(zero.pontos).toBe(0)
    expect(zero.altoRisco).toBe(false)
  })
  it('CIWA-Ar classifica pelas faixas do HC-UFMG', () => {
    expect(classificarCiwa([1, 1, 1, 1, 1, 1, 1, 1, 1, 0]).gravidade).toBe('leve')
    const mod = classificarCiwa([2, 2, 2, 2, 2, 2, 2, 1, 0, 0])
    expect(mod.total).toBe(15)
    expect(mod.gravidade).toBe('moderada')
    expect(mod.podeAmbulatorio).toBe(true)
    const grave = classificarCiwa([4, 4, 4, 4, 4, 0, 0, 0, 0, 0])
    expect(grave.gravidade).toBe('grave')
    expect(grave.podeAmbulatorio).toBe(false)
  })
  it('verificador avisa antiagregante + anticoagulante e lítio com IECA', () => {
    expect(verificarPrescricao([med('clopidogrel-75'), med('apixabana-5')]).some((a) => a.nivel === 'grave' && a.texto.includes('anticoagulante'))).toBe(true)
    expect(verificarPrescricao([med('litio-300'), med('enalapril-10')]).some((a) => a.nivel === 'grave' && a.texto.includes('Lítio'))).toBe(true)
    expect(verificarPrescricao([med('diazepam-10-saa'), med('zolpidem-10')]).some((a) => a.texto.includes('sedativos'))).toBe(true)
  })
  it('busca acha as ferramentas novas do Plantão', () => {
    expect(buscar('abcd2').some((r) => r.rota === '/plantao/ait')).toBe(true)
    expect(buscar('ciwa').some((r) => r.rota === '/plantao/abstinencia')).toBe(true)
  })
  it('enfermaria tem AVC e abstinência alcoólica', () => {
    for (const id of ['avc-isquemico', 'abstinencia-alcoolica']) expect(modelosEnfermaria.some((m) => m.id === id), id).toBe(true)
  })
  it('flashcards dos temas novos', () => {
    for (const t of ['AVC: prevenção secundária', 'Doença de Alzheimer', 'Doença de Parkinson', 'Transtorno bipolar', 'Álcool', 'Insônia'])
      expect(flashcards.filter((f) => f.tema === t).length, t).toBeGreaterThanOrEqual(2)
  })
})
