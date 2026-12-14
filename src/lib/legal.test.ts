import { describe, expect, it } from 'vitest'
import { LEGAL } from '../data/legal'
import privacidade from '../pages/Privacidade.tsx?raw'
import termos from '../pages/Termos.tsx?raw'
import estilos from '../index.css?raw'
import html from '../../index.html?raw'

// Todo o código do app (sem os testes, que usam CPFs fictícios de propósito).
const codigo = import.meta.glob(['/src/**/*.{ts,tsx,css}', '!/src/**/*.test.ts'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>

describe('conformidade legal', () => {
  it('responsável, cidade e contato definidos', () => {
    expect(LEGAL.responsavel).toBeTruthy()
    expect(LEGAL.email).toMatch(/@/)
    expect(LEGAL.cidade).toMatch(/\/CE$/)
  })

  it('a política cita controlador, transferência internacional e direitos', () => {
    const t = privacidade
    for (const trecho of ['controlador', 'art. 33', 'art. 18', 'ANPD', 'encarregado', 'não usa cookies']) expect(t).toContain(trecho)
  })

  it('os termos deixam claro que não substitui o médico e elegem foro', () => {
    const t = termos
    expect(t).toContain('Nada no app substitui')
    expect(t).toContain('foro')
    expect(t).toContain('maiores de 18 anos')
  })

  it('nenhum CPF no código do app (minimização)', () => {
    expect(Object.keys(codigo).length).toBeGreaterThan(20)
    for (const [f, t] of Object.entries(codigo)) expect(t, f).not.toMatch(/\d{3}\.\d{3}\.\d{3}-\d{2}/)
  })

  it('nenhuma chamada a Google Fonts ou rastreadores', () => {
    const css = estilos + html
    expect(css).not.toMatch(/fonts\.googleapis|googletagmanager|google-analytics|fbevents/)
  })
})
