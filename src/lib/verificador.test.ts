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

describe('verificador: receituários especiais', () => {
  it('avisa controle especial e notificação B', () => {
    const a = verificarPrescricao([med('sertralina-50'), med('zolpidem-10')])
    expect(a.some((x) => /Receita de Controle Especial em 2 vias: Sertralina/.test(x.texto))).toBe(true)
    expect(a.some((x) => /Notificação de Receita B \(azul\): Zolpidem/.test(x.texto))).toBe(true)
  })
  it('receita comum não ganha aviso de receituário', () => {
    expect(verificarPrescricao([med('losartana-50')]).some((x) => /Controle Especial|Notificação/.test(x.texto))).toBe(false)
  })
})

describe('verificador: retenção de receita', () => {
  it('avisa antimicrobiano com retenção', () => {
    expect(verificarPrescricao([med('amoxicilina-500')]).some((x) => /Receita com retenção em 2 vias: Amoxicilina 500 mg/.test(x.texto))).toBe(true)
  })
})
