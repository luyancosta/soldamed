import { beforeEach, describe, expect, it } from 'vitest'
import app from '../App.tsx?raw'
import inicio from '../pages/Inicio.tsx?raw'
import { buscar } from './busca'
import { anotarRecente, lerRecentes, limparRecentes } from './recentes'

describe('abertos por último', () => {
  beforeEach(() => {
    const m = new Map<string, string>()
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) } })
  })
  it('guarda as 6 mais novas, sem repetir', () => {
    for (const r of ['/plantao/sepse', '/plantao/avc', '/plantao/cad', '/crianca', '/escores/nihss', '/injetaveis/ceftriaxona', '/antibioticos/pneumonia', '/plantao/avc']) anotarRecente(r)
    expect(lerRecentes().map((r) => r.rota)).toEqual(['/plantao/avc', '/antibioticos/pneumonia', '/injetaveis/ceftriaxona', '/escores/nihss', '/crianca', '/plantao/cad'])
    limparRecentes()
    expect(lerRecentes()).toEqual([])
  })
  it('ignora listas, conta e endereço que não existe', () => {
    for (const r of ['/', '/plantao', '/conta', '/plantao/nao-existe', '/prescricao']) anotarRecente(r)
    expect(lerRecentes()).toEqual([])
  })
})
describe('busca', () => {
  it('tela do app vem antes de diretriz e cartão', () => {
    for (const q of ['infarto', 'sepse', 'pneumonia', 'asma', 'dengue']) {
      const t = buscar(q).map((r) => (/^(Diretriz|Cartão)/.test(r.tipo) ? 1 : 0))
      expect(t, q).toEqual([...t].sort())
      expect(t[0], q).toBe(0)
    }
  })
})
describe('menu e início', () => {
  const rotas = new Set([...app.matchAll(/<Route path="([^"]+)"/g)].map((m) => m[1]))
  const menu = [...app.matchAll(/\{ rota: '([^']+)', nome:/g)].map((m) => m[1])
  it('todo item do menu tem tela e não repete', () => {
    expect(new Set(menu).size).toBe(menu.length)
    for (const r of menu) expect(rotas.has(r), r).toBe(true)
  })
  it('toda ferramenta do menu também está no início', () => {
    for (const r of menu.filter((x) => !['/', '/conta', '/perguntar'].includes(x))) expect(inicio.includes(`'${r}'`) || inicio.includes(`"${r}"`), r).toBe(true)
  })
})
