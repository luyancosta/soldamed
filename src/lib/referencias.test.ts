import { describe, expect, it } from 'vitest'
import { diasDesdeVerificacao, PRAZO_REVISAO_DIAS, precisaRevisar, referencias } from './referencias'
import { medicamentos, modelosEnfermaria } from '../data/medicamentos'
import { condicoes } from '../data/condicoes'
import { flashcards } from '../data/flashcards'
import { modelos } from '../data/documentos'
import { folhetos } from '../data/folhetos'
import { ilustracoes } from '../components/Ilustracoes'
import { questoes } from '../data/questoes'

describe('referências', () => {
  it('todo conteúdo clínico aponta para uma referência existente', () => {
    const ids = new Set(referencias.map((r) => r.id))
    for (const m of medicamentos) expect(ids, m.id).toContain(m.referencia)
    for (const f of flashcards) expect(ids, f.id).toContain(f.referencia)
    for (const q of questoes) expect(ids, q.id).toContain(q.referencia)
    for (const f of folhetos) expect(ids, f.id).toContain(f.referencia)
    for (const d of modelos) if (d.referencia) expect(ids, d.id).toContain(d.referencia)
    for (const mod of modelosEnfermaria) for (const it of mod.itens) if (it.referencia) expect(ids, it.item).toContain(it.referencia)
    for (const c of condicoes) for (const r of c.referencias) expect(ids, c.id).toContain(r)
  })

  it('questões bem formadas', () => {
    for (const q of questoes) {
      expect(q.alternativas.length, q.id).toBe(4)
      expect(q.correta, q.id).toBeGreaterThanOrEqual(0)
      expect(q.correta, q.id).toBeLessThan(4)
    }
  })

  it('toda ilustração usada nos folhetos existe', () => {
    for (const f of folhetos) for (const p of f.passos) expect(Object.keys(ilustracoes), f.id).toContain(p.ilustracao)
  })

  it('marca para revisão depois do prazo', () => {
    const r = { ...referencias[0], verificadoEm: '2020-01-01', pendente: undefined }
    expect(precisaRevisar(r, new Date('2026-12-13'))).toBe(true)
  })

  // Este teste é o "alarme": quando uma fonte passa do prazo sem ser conferida, o teste falha
  // e lembra a equipe de checar se saiu diretriz brasileira nova antes de publicar.
  it(`nenhuma fonte passou de ${PRAZO_REVISAO_DIAS} dias sem conferência`, () => {
    const vencidas = referencias.filter((r) => diasDesdeVerificacao(r) > PRAZO_REVISAO_DIAS).map((r) => r.id)
    expect(vencidas, `Conferir e atualizar verificadoEm: ${vencidas.join(', ')}`).toEqual([])
  })
})
