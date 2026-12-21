import { describe, expect, it } from 'vitest'
import { blocosDaResposta, mensagemDeErro } from './ia'
import base from '../../public/base-ia.json'
import refs from '../data/referencias.json'
import { condicoes } from '../data/condicoes'

describe('busca com IA', () => {
  it('separa parágrafos e listas', () => {
    expect(blocosDaResposta('Use amoxicilina [1].\n- 40 a 50 mg/kg/dia\n- **10 dias**\nConfira.')).toEqual([
      { tipo: 'p', texto: 'Use amoxicilina [1].' },
      { tipo: 'lista', itens: ['40 a 50 mg/kg/dia', '10 dias'] },
      { tipo: 'p', texto: 'Confira.' },
    ])
  })
  it('traduz os erros do servidor', () => {
    expect(mensagemDeErro('limite_usuario')).toContain('20 perguntas')
    expect(mensagemDeErro(undefined, 401)).toContain('Entre')
    expect(mensagemDeErro('qualquer')).toContain('Tente de novo')
  })
  it('a base da IA está em dia com o conteúdo do app (rode npm run base-ia se falhar)', () => {
    const docs = base as { id: string; x: string }[]
    const porId = new Map(docs.map((d) => [d.id, d.x]))
    for (const r of refs as { id: string; observacao: string }[]) expect(porId.get(`r:${r.id}`), r.id).toBe(r.observacao)
    for (const c of condicoes) expect(porId.has(`d:${c.id}`), c.id).toBe(true)
    expect(docs.length).toBe((refs as unknown[]).length + condicoes.length)
  })
})
