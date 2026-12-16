import { describe, expect, it } from 'vitest'
import { condicoes } from '../data/condicoes'
import { daCondicao, medicamentos, modelosEnfermaria, SISTEMAS } from '../data/medicamentos'
import { calcularWellsTep } from './urgencias'
import { avaliarPeso } from './escores'
import { verificarPrescricao } from './verificador'
import { buscar } from './busca'
import { flashcards } from '../data/flashcards'

const med = (id: string) => medicamentos.find((m) => m.id === id)!

describe('área 6D: cardio e pulmão 2', () => {
  it('tem os resumos', () => {
    for (const id of ['doenca-coronariana-cronica', 'tromboembolismo-pulmonar', 'obesidade'])
      expect(condicoes.some((c) => c.id === id), id).toBe(true)
  })
  it('catálogo tem as condições novas com remédio', () => {
    const todas = SISTEMAS.flatMap((s) => s.condicoes)
    for (const c of ['Doença coronariana', 'Embolia pulmonar (TEP)', 'Obesidade']) {
      expect(todas).toContain(c)
      expect(medicamentos.filter((m) => daCondicao(m, c)).length, c).toBeGreaterThanOrEqual(1)
    }
  })
  it('Wells para TEP classifica e ajusta o D-dímero pela idade', () => {
    expect(calcularWellsTep(new Set([0, 1, 2])).probabilidade).toBe('alta')
    const inter = calcularWellsTep(new Set([2, 5]), 70)
    expect(inter.pontos).toBe(2.5)
    expect(inter.probabilidade).toBe('intermediária')
    expect(inter.corteDDimero).toBe(700)
    expect(calcularWellsTep(new Set([6]), 40)).toMatchObject({ probabilidade: 'baixa', corteDDimero: 500, usarDDimero: true })
  })
  it('IMC e cintura/altura', () => {
    const r = avaliarPeso(100, 170, 100)!
    expect(r.imc).toBeCloseTo(34.6, 1)
    expect(r.classe).toBe('Obesidade grau I')
    expect(r.rcaAlta).toBe(true)
    expect(avaliarPeso(70, 0)).toBeNull()
  })
  it('remédios semanais têm o pictograma semanal', () => {
    for (const id of ['semaglutida-24', 'tirzepatida-25', 'alendronato-70']) expect(med(id).semanal, id).toBe(true)
  })
  it('verificador: GLP-1 duplo e trimetazidina no Parkinson', () => {
    expect(verificarPrescricao([med('semaglutida-24'), med('tirzepatida-25')]).some((a) => a.texto.includes('GLP-1'))).toBe(true)
    expect(verificarPrescricao([med('trimetazidina-35'), med('levodopa-carbidopa-250-25')]).some((a) => a.nivel === 'grave')).toBe(true)
    expect(verificarPrescricao([med('aas-100-dac'), med('rivaroxabana-20')]).some((a) => a.nivel === 'grave' && a.texto.includes('anticoagulante'))).toBe(true)
  })
  it('busca e enfermaria', () => {
    expect(buscar('wells tep').some((r) => r.rota === '/plantao/tep')).toBe(true)
    expect(buscar('imc').some((r) => r.rota === '/calculadoras/peso')).toBe(true)
    expect(modelosEnfermaria.some((m) => m.id === 'tep-estavel')).toBe(true)
  })
  it('flashcards dos temas novos', () => {
    for (const t of ['Doença coronariana crônica', 'TEP', 'Obesidade']) expect(flashcards.filter((f) => f.tema === t).length, t).toBeGreaterThanOrEqual(3)
  })
})
