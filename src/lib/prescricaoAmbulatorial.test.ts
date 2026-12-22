import { describe, expect, it } from 'vitest'
import { modelosAmbulatoriais } from '../data/medicamentos'
import referencias from '../data/referencias.json'

const ids = new Set(referencias.map((r) => r.id))

describe('prescrição ambulatorial (antibiótico VO)', () => {
  it('tem os modelos das infecções simples', () => {
    const esperados = ['amb-pielo-leve', 'amb-cistite', 'amb-faringoamigdalite', 'amb-pneumonia-leve', 'amb-erisipela-leve', 'amb-mordedura', 'amb-itu-gestacao']
    for (const id of esperados) expect(modelosAmbulatoriais.some((m) => m.id === id), id).toBe(true)
  })
  it('cada modelo tem itens, com antibiótico e referência existente', () => {
    for (const m of modelosAmbulatoriais) {
      expect(m.itens.length, m.id).toBeGreaterThanOrEqual(5)
      expect(m.itens.some((i) => i.grupo === 'Antibiótico'), m.id).toBe(true)
      for (const it of m.itens) if (it.referencia) expect(ids.has(it.referencia), `${m.id}: ${it.referencia}`).toBe(true)
    }
  })
  it('ids únicos e prefixo amb-', () => {
    expect(new Set(modelosAmbulatoriais.map((m) => m.id)).size).toBe(modelosAmbulatoriais.length)
    for (const m of modelosAmbulatoriais) expect(m.id.startsWith('amb-')).toBe(true)
  })
  it('mordedura: dose certa de soro (SAT 5.000 UI) e de imunoglobulina (IGHAT 250 UI)', () => {
    const t = modelosAmbulatoriais.find((m) => m.id === 'amb-mordedura')!.itens.map((i) => i.item).join(' ')
    expect(t).toContain('SAT 5.000 UI')
    expect(t).toContain('IGHAT 250 UI')
    expect(t).not.toMatch(/soro antitetânico 250/)
  })
})
