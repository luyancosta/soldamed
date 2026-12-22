import { describe, expect, it } from 'vitest'
import { medicamentos } from '../data/medicamentos'
import { flashcards } from '../data/flashcards'
import { antibioticoFraturaExposta, correcaoHiponatremia } from './urgencias'

const med = (id: string) => medicamentos.find((m) => m.id === id)!

describe('revisão de fontes, leva 4', () => {
  it('cefuroxima na sinusite segue a bula: 250 mg de 12/12h', () => {
    const m = med('cefuroxima-500')
    expect(m.nome).toContain('250 mg')
    expect(m.posologia).toContain('250 mg de 12 em 12 horas')
    expect(m.posologia).not.toContain('500 mg')
  })
  it('dimenidrinato avisa que o Dramin comum tem 100 mg', () => {
    expect(med('dimenidrinato-50').porque.atencao).toContain('100 mg: tomar meio comprimido')
  })
  it('sódio: no máximo 10 em 24 h, 8 no alto risco', () => {
    expect(correcaoHiponatremia(118, 70, false, false, false, false)!.limite).toBe(10)
    expect(correcaoHiponatremia(118, 70, false, false, true, true)!.limite).toBe(8)
    expect(flashcards.find((f) => f.id === 'na-limite')!.resposta).toMatch(/^10 mEq\/L/)
  })
  it('fratura exposta tipo III: gentamicina 5 mg/kg', () => {
    expect(antibioticoFraturaExposta(70)).toEqual({ cefazolinaG: 2, gentamicinaMg: 350 })
  })
})
