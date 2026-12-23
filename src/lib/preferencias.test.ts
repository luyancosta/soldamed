import { beforeEach, describe, expect, it } from 'vitest'
import { alternarFavorito, esquecerMemoria, lerFavoritos, nomeDaRota } from './favoritos'
import { resolver } from './tema'

describe('favoritos', () => {
  const loja = new Map<string, string>()
  beforeEach(() => {
    loja.clear(); esquecerMemoria()
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: (k: string) => loja.get(k) ?? null, setItem: (k: string, v: string) => void loja.set(k, v) } })
  })
  it('fixa, guarda e solta', () => {
    alternarFavorito('/plantao/sepse'); expect(lerFavoritos()[0]).toEqual({ rota: '/plantao/sepse', nome: 'Sepse: triagem e pacote de 1 hora' })
    esquecerMemoria(); expect(lerFavoritos()).toHaveLength(1); alternarFavorito('/plantao/sepse'); expect(lerFavoritos()).toHaveLength(0)
  })
  it('registro estragado não quebra', () => { loja.set('plantaofacil.favoritos', '{"x":1}'); expect(lerFavoritos()).toEqual([]); esquecerMemoria(); loja.set('plantaofacil.favoritos', '[{"rota":"javascript:x","nome":"a"}]'); expect(lerFavoritos()).toEqual([]) })
  it('tem limite', () => { for (let i = 0; i < 24; i++) alternarFavorito(`/x/${i}`, 'x'); expect(alternarFavorito('/x/99')).toBe(false); expect(lerFavoritos()).toHaveLength(24) })
  it('nome da tela', () => { expect(nomeDaRota('/prescricao')).toBe('Prescrição'); expect(nomeDaRota('/doencas/pneumonia')).toMatch(/Pneumonia/) })
})
describe('tema', () => { it('automático segue o aparelho', () => { expect([resolver('auto', true), resolver('auto', false), resolver('claro', true), resolver('escuro', false)]).toEqual(['escuro', 'claro', 'claro', 'escuro']) }) })
