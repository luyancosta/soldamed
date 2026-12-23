import { describe, expect, it } from 'vitest'
import { trocarNome } from './nomeAntigo'

function caixaFalsa(inicial: Record<string, string>) {
  const m = new Map(Object.entries(inicial))
  return {
    m,
    caixa: {
      get length() { return m.size },
      key: (i: number) => [...m.keys()][i] ?? null,
      getItem: (k: string) => m.get(k) ?? null,
      setItem: (k: string, v: string) => void m.set(k, v),
      removeItem: (k: string) => void m.delete(k),
      clear: () => m.clear(),
    } as Storage,
  }
}

describe('troca do nome antigo', () => {
  it('leva os registros guardados para o nome novo, sem perder nada', () => {
    const { m, caixa } = caixaFalsa({ 'soldamed.dados.v1': '{"a":1}', 'soldamed.modo': 'rapido', outra: 'x' })
    trocarNome(caixa)
    expect(Object.fromEntries(m)).toEqual({ outra: 'x', 'plantaofacil.dados.v1': '{"a":1}', 'plantaofacil.modo': 'rapido' })
  })
  it('não passa por cima do que já está no nome novo', () => {
    const { m, caixa } = caixaFalsa({ 'soldamed.dados.v1': 'velho', 'plantaofacil.dados.v1': 'novo' })
    trocarNome(caixa)
    expect(m.get('plantaofacil.dados.v1')).toBe('novo')
    expect(m.get('soldamed.dados.v1')).toBe('velho')
  })
  it('o nome antigo não aparece mais em nenhum outro arquivo do app', () => {
    const arquivos = import.meta.glob(['/src/**/*.{ts,tsx,css}', '/index.html', '!/src/lib/nomeAntigo*'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>
    expect(Object.keys(arquivos).length).toBeGreaterThan(50)
    const achados = Object.entries(arquivos).filter(([, t]) => /soldamed/i.test(t)).map(([p]) => p)
    expect(achados).toEqual([])
  })
})
