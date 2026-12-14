import { describe, expect, it } from 'vitest'
import { medicamentos } from '../data/medicamentos'
import { textoDaReceita, verificarPrescricao } from './verificador'

const med = (id: string) => medicamentos.find((m) => m.id === id)!

describe('verificador', () => {
  it('alerta IECA + BRA', () => {
    const a = verificarPrescricao([med('losartana-50'), med('enalapril-10')])
    expect(a.some((x) => x.nivel === 'grave' && /IECA \+ BRA/.test(x.texto))).toBe(true)
  })
  it('alerta repetição', () => {
    const a = verificarPrescricao([med('anlodipino-5'), med('anlodipino-5')])
    expect(a.some((x) => /repetido/.test(x.texto))).toBe(true)
  })
  it('sem alerta grave para losartana + HCTZ', () => {
    expect(verificarPrescricao([med('losartana-50'), med('hctz-25')]).every((x) => x.nivel !== 'grave')).toBe(true)
  })
  it('gera texto numerado', () => {
    expect(textoDaReceita([med('losartana-50')])).toMatch(/^1\) Losartana 50 mg/)
  })
})
