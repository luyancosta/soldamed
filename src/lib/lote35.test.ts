import { describe, expect, it } from 'vitest'
import { injetaveis, REFS_INJETAVEIS } from '../data/injetaveis'
import { Y_NOMES } from '../data/compatY'
import { AREAS_ESCORE, ESCORES_LIGADOS, duke, escoresCentral, estagioLra, getEscore, jones, light, meld3, pontosMeows, pontosNews2 } from '../data/escoresCentral'
import { condicoes } from '../data/condicoes'
import { fluxos } from '../data/fluxos'
import { pedidos } from '../data/pedidos'
import { procedimentos } from '../data/procedimentos'
import refs from '../data/referencias.json'
import { relacaoY, paresY } from './compatY'
import { resultado, vazia, type Entrada, type Escore } from './escoresTipos'
import { buscar } from './busca'

const idsRef = new Set((refs as { id: string }[]).map((r) => r.id))
const telas = import.meta.glob('../pages/{Plantao,Calculadoras}.tsx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const abas = (arq: string) => new Set([...telas[arq].matchAll(/\{ id: '([^']+)', nome: '/g)].map((m) => m[1]))
const plantao = abas('../pages/Plantao.tsx')
const calc = abas('../pages/Calculadoras.tsx')
function rotaExiste(r: string) {
  const [, a, b] = r.split('/')
  if (a === 'plantao') return plantao.has(b)
  if (a === 'calculadoras') return calc.has(b)
  if (a === 'doencas') return condicoes.some((c) => c.id === b)
  if (a === 'fluxos') return fluxos.some((c) => c.id === b)
  if (a === 'pedidos') return pedidos.some((c) => c.id === b)
  if (a === 'procedimentos') return procedimentos.some((c) => c.id === b)
  return false
}
/** Responde o escore: posição da opção em cada grupo, itens marcados e números. */
function faz(id: string, g: number[] = [], i: number[] = [], n: Record<string, number> = {}) {
  const e = getEscore(id) as Escore
  const x: Entrada = { g: (e.grupos ?? []).map((k, j) => k.opcoes[g[j] ?? 0][1]), i: new Set(i), n }
  return resultado(e, x)
}

describe('injetáveis', () => {
  it('fontes, links e chaves existem; ids não repetem', () => {
    expect(new Set(injetaveis.map((i) => i.id)).size).toBe(injetaveis.length)
    for (const i of injetaveis) {
      for (const r of [...REFS_INJETAVEIS, ...(i.refs ?? [])]) expect(idsRef.has(r), r).toBe(true)
      if (i.y) expect(Y_NOMES[i.y], i.id).toBeTruthy()
      if (i.veja) expect(rotaExiste(i.veja.rota), i.veja.rota).toBe(true)
      if (i.conc) expect(i.conc.valor).toBeGreaterThan(0)
      expect(i.cuidado.length, i.id).toBeGreaterThan(0)
    }
  })
  it('o que mata na veia está proibido', () => {
    const p = (id: string) => injetaveis.find((i) => i.id === id)!
    for (const id of ['penicilina-benzatina', 'penicilina-procaina', 'cloreto-potassio', 'fosfato-potassio', 'cloreto-sodio-20', 'prometazina', 'diclofenaco', 'clindamicina', 'vancomicina', 'metronidazol', 'polimixina-b', 'aciclovir', 'azitromicina', 'claritromicina', 'sulfametoxazol-trimetoprima', 'anfotericina-b', 'terbutalina', 'ocitocina'])
      expect(p(id).direto, id).toMatch(/^(não|nunca)/i)
    for (const id of ['penicilina-benzatina', 'penicilina-procaina', 'prometazina', 'diclofenaco']) expect(p(id).infusao, id).toMatch(/^não/i)
  })
  it('soro proibido aparece no preparo', () => {
    const p = (id: string) => JSON.stringify(injetaveis.find((i) => i.id === id))
    expect(p('amiodarona')).toContain('Só soro glicosado')
    expect(p('anfotericina-b')).toContain('Só soro glicosado')
    expect(p('fenitoina')).toContain('Nunca com glicose')
    expect(p('ceftriaxona')).toMatch(/Nunca com cálcio nem Ringer/)
    expect(p('ferro')).toContain('Nunca com glicose')
    expect(p('claritromicina')).toContain('Nunca soro fisiológico')
  })
  it('doses e volumes batem: conta de concentração', () => {
    const c = (id: string) => injetaveis.find((i) => i.id === id)!.conc!.valor
    expect(5_000_000 / 12).toBeCloseTo(c('penicilina-cristalina'), -1)
    expect(4000 / 23).toBeCloseTo(c('piperacilina-tazobactam'), 0)
    expect(500 / 8).toBe(c('metilprednisolona'))
    expect(125 / 2).toBe(c('metilprednisolona'))
    expect(1000 / 20).toBe(c('meropenem'))
    expect(1_200_000 / 4).toBe(c('penicilina-benzatina'))
    expect((850 * 0 + 150 * 0.2) / 1000).toBeCloseTo(0.03)
    expect((8 * 500) / 20).toBe(200) // sulfato: 4 g em 20 mL = 20%
    expect(25000 / 250).toBe(100)
    expect(2 / 500).toBe(0.004)
  })
})

describe('compatibilidade em Y', () => {
  it('tabela igual à do guia (2.211 pares)', () => {
    const ids = Object.keys(Y_NOMES)
    expect(ids.length).toBe(67)
    const pares = ids.flatMap((a, i) => ids.slice(i + 1).map((b) => relacaoY(a, b)))
    expect(pares.length).toBe(2211)
    expect(pares.every(Boolean)).toBe(true)
    expect(pares.filter((r) => r === 'incompativel').length).toBe(524)
  })
  it('pares conhecidos, na ida e na volta', () => {
    for (const [a, b] of [['ceftriaxona', 'gluconato-calcio'], ['bicarbonato', 'gluconato-calcio'], ['bicarbonato', 'adrenalina'], ['piperacilina-tazobactam', 'vancomicina'], ['fenitoina', 'heparina'], ['diazepam', 'heparina']]) {
      expect(relacaoY(a, b), `${a}+${b}`).toBe('incompativel')
      expect(relacaoY(b, a)).toBe('incompativel')
    }
    expect(relacaoY('morfina', 'morfina')).toBeNull()
    expect(relacaoY('morfina', 'xyz')).toBeNull()
    expect(paresY(['morfina', 'ceftriaxona', 'gluconato-calcio'])[0].r).toBe('incompativel')
  })
})

describe('escores', () => {
  it('ids, áreas, fontes e links', () => {
    expect(new Set(escoresCentral.map((e) => e.id)).size).toBe(escoresCentral.length)
    for (const e of escoresCentral) {
      expect(AREAS_ESCORE as readonly string[], e.id).toContain(e.area)
      expect(e.refs.length, e.id).toBeGreaterThan(0)
      for (const r of e.refs) expect(idsRef.has(r), `${e.id}: ${r}`).toBe(true)
      for (const v of e.veja ?? []) expect(rotaExiste(v.rota), `${e.id}: ${v.rota}`).toBe(true)
      expect(Boolean(e.classes) || Boolean(e.faixas) || Boolean(e.conta), e.id).toBe(true)
      for (const g of e.grupos ?? []) expect(new Set(g.opcoes.map((o) => o[0])).size, `${e.id}: ${g.titulo}`).toBe(g.opcoes.length)
      if (e.faixas) for (let k = 1; k < e.faixas.length; k++) expect(e.faixas[k].ate, e.id).toBeGreaterThan(e.faixas[k - 1].ate)
    }
    for (const e of ESCORES_LIGADOS) { expect(rotaExiste(e.rota), e.rota).toBe(true); expect(AREAS_ESCORE).toContain(e.area) }
  })
  it('a última faixa é o máximo possível', () => {
    const max: Record<string, number> = { nihss: 42, sofa: 24, bishop: 13, apgar: 10, silverman: 10, westley: 17, audit: 40, fagerstrom: 10, 'child-pugh': 15, 'glasgow-bebe': 15, '4ts': 8, centor: 5, padua: 20, gds15: 15, katz: 6, lawton: 8, 'wells-tvp': 9, 'has-bled': 9, rcri: 6 }
    for (const [id, m] of Object.entries(max)) {
      const e = getEscore(id)!
      const total = (e.grupos ?? []).reduce((a, g) => a + Math.max(...g.opcoes.map((o) => o[1])), 0) + (e.itens ?? []).reduce((a, i) => a + Math.max(0, i.pontos), 0)
      expect(total, id).toBe(m)
      expect(e.faixas!.at(-1)!.ate, id).toBe(m)
    }
  })
  it('sem resposta, não calcula', () => {
    for (const e of escoresCentral) if ((e.grupos?.length && !e.normal) || e.numeros?.length) expect(resultado(e, vazia(e)), e.id).toBeNull()
    expect(resultado(getEscore('nihss')!, vazia(getEscore('nihss')!))!.valor).toBe('0 pontos')
  })
  it('NEWS2 pelo quadro original', () => {
    const ok = { fr: 16, sat: 97, pas: 120, fc: 80, temp: 36.8 }
    expect(pontosNews2(ok, false, false, true)).toEqual({ total: 0, algumTres: false })
    expect(pontosNews2({ ...ok, fc: 105 }, false, false, true).total).toBe(1)
    expect(pontosNews2({ ...ok, pas: 220 }, false, false, true)).toEqual({ total: 3, algumTres: true })
    expect(pontosNews2({ fr: 25, sat: 91, pas: 90, fc: 131, temp: 39.1 }, false, true, false).total).toBe(3 + 3 + 2 + 3 + 3 + 3 + 2)
    expect(pontosNews2({ ...ok, sat: 90 }, true, false, true).total).toBe(0)
    expect(pontosNews2({ ...ok, sat: 97 }, true, true, true).total).toBe(5)
    expect(pontosNews2({ ...ok, sat: 97 }, true, false, true).total).toBe(0)
    expect(pontosNews2({ ...ok, temp: 35 }, false, false, true).total).toBe(3)
    expect(pontosNews2({ ...ok, temp: 36 }, false, false, true).total).toBe(1)
  })
  it('MEOWS', () => {
    const ok = { fr: 14, fc: 90, temp: 36.5, pas: 120, pad: 80 }
    expect(pontosMeows(ok, true).total).toBe(0)
    expect(pontosMeows({ ...ok, pas: 160, pad: 110 }, true)).toEqual({ total: 6, algumTres: true })
    expect(pontosMeows({ ...ok, fr: 18 }, true).total).toBe(1)
    expect(pontosMeows({ ...ok, temp: 38 }, true).total).toBe(2)
    expect(pontosMeows({ ...ok, diurese: 25 }, true).total).toBe(2)
  })
  it('MELD 3.0: limites e sexo', () => {
    const b = { bili: 1, inr: 1, cr: 1, na: 137, alb: 3.5, mulher: false, dialise: false }
    expect(meld3(b)).toBe(6)
    expect(meld3({ ...b, bili: 0.3, inr: 0.8, cr: 0.5, na: 150, alb: 5 })).toBe(6)
    expect(meld3({ ...b, mulher: true })).toBe(7)
    // bili 5, INR 2, Cr 2, Na 130, alb 2,5
    const e = 4.56 * Math.log(5) + 0.82 * 7 - 0.24 * 7 * Math.log(5) + 9.09 * Math.log(2) + 11.14 * Math.log(2) + 1.85 - 1.83 * Math.log(2) + 6
    expect(meld3({ bili: 5, inr: 2, cr: 2, na: 130, alb: 2.5, mulher: false, dialise: false })).toBe(Math.round(e))
    expect(meld3({ ...b, cr: 9 })).toBe(meld3({ ...b, dialise: true }))
    expect(meld3({ bili: 50, inr: 10, cr: 9, na: 110, alb: 1, mulher: true, dialise: true })).toBe(40)
  })
  it('lesão renal aguda', () => {
    expect(estagioLra(1, 1.2, false, 0, false)).toBe(0)
    expect(estagioLra(1, 1.3, true, 0, false)).toBe(1)
    expect(estagioLra(1, 1.3, false, 0, false)).toBe(0)
    expect(estagioLra(1, 1.5, false, 0, false)).toBe(1)
    expect(estagioLra(1, 2, false, 0, false)).toBe(2)
    expect(estagioLra(1, 3, false, 0, false)).toBe(3)
    expect(estagioLra(3.8, 4.2, true, 0, false)).toBe(3)
    expect(estagioLra(4.1, 4.1, false, 0, false)).toBe(0)
    expect(estagioLra(1, 1, false, 2, false)).toBe(2)
    expect(estagioLra(1, 1, false, 0, true)).toBe(3)
  })
  it('Duke, Jones e Light', () => {
    expect([duke(2, 0), duke(1, 3), duke(0, 5)]).toEqual(['definitiva', 'definitiva', 'definitiva'])
    expect([duke(1, 1), duke(0, 3)]).toEqual(['possível', 'possível'])
    expect([duke(1, 0), duke(0, 2)]).toEqual(['não preenche', 'não preenche'])
    const n = { cardite: false, artrite: false, coreia: false, eritema: false, nodulos: false, monoartralgia: false, febre: false, inflamacao: false, pr: false, estrepto: true }
    expect(jones({ ...n, artrite: true, febre: true, inflamacao: true }).confirma).toBe(true)
    expect(jones({ ...n, artrite: true, monoartralgia: true, febre: true }).confirma).toBe(false)
    expect(jones({ ...n, cardite: true, pr: true, febre: true }).confirma).toBe(false)
    expect(jones({ ...n, cardite: true, artrite: true, estrepto: false })).toMatchObject({ preenche: true, confirma: false })
    expect(jones({ ...n, coreia: true }).coreiaSo).toBe(true)
    expect(light({ ptLiq: 4, ptSoro: 7, dhlLiq: 100, dhlSoro: 200, dhlLim: 250 }).exsudato).toBe(true)
    expect(light({ ptLiq: 2, ptSoro: 7, dhlLiq: 80, dhlSoro: 200, dhlLim: 250 }).exsudato).toBe(false)
  })
  it('contas pela tela', () => {
    expect(faz('fib4', [], [], { idade: 60, ast: 80, alt: 64, plaq: 150 })!.valor).toBe('4')
    expect(faz('apri', [], [], { ast: 80, lsn: 40, plaq: 100 })!.valor).toBe('2')
    expect(faz('maddrey', [], [], { tp: 20, ctrl: 12, bili: 10 })!.valor).toBe('47')
    expect(faz('fena', [], [], { nau: 20, nas: 140, cru: 100, crs: 2 })!.valor).toBe('FENa 0,29%')
    expect(faz('fena', [], [], { nau: 20, nas: 140, cru: 100, crs: 2, uu: 600, us: 60 })!.detalhe![0]).toContain('20%')
    expect(faz('osmolalidade', [], [], { na: 140, gli: 90, ur: 30 })!.valor).toBe('290 mOsm/kg')
    expect(faz('osmolalidade', [], [], { na: 140, gli: 90, ur: 30, med: 320 })!.detalhe!.join()).toContain('Gap 30')
    expect(faz('qtc', [0], [], { qt: 400, fc: 60 })!.valor).toBe('400 ms (Bazett)')
    expect(faz('qtc', [1], [], { qt: 400, fc: 85 })!.texto).toContain('Alongado')
    expect(faz('qtc', [0], [], { qt: 340, fc: 120 })!.valor).toBe('428 ms (Fridericia)')
  })
  it('PSI: classes', () => {
    expect(faz('psi', [0], [], { idade: 40 })!.valor).toContain('Classe I ')
    expect(faz('psi', [1], [], { idade: 75 })!.valor).toBe('Classe II (65 pontos)')
    expect(faz('psi', [0], [6, 12], { idade: 80 })!.valor).toBe('Classe IV (120 pontos)')
    expect(faz('psi', [0], [1, 6, 7], { idade: 70 })!.valor).toBe('Classe V (140 pontos)')
  })
  it('IVCF-20: teto de 4 nas compras, dinheiro e casa, e máximo de 40', () => {
    expect(faz('ivcf20', [0, 0], [0, 1, 2])!.valor).toBe('4 pontos')
    const todos = getEscore('ivcf20')!.itens!.map((_, k) => k)
    expect(faz('ivcf20', [2, 1], todos)!.valor).toBe('40 pontos')
  })
  it('TIMI, CAM, NEXUS, PERC e Wells', () => {
    expect(faz('timi', [], [0, 1, 2])!.texto).toContain('13%')
    expect(faz('cam', [], [0, 1, 3])!.valor).toBe('Delirium')
    expect(faz('cam', [], [0, 2, 3])!.valor).toBe('Não preenche')
    expect(faz('nexus')!.texto).toContain('tirar o colar')
    expect(faz('nexus', [], [0])!.texto).toContain('Manter')
    expect(faz('perc', [], [1])!.texto).toContain('Não dá')
    expect(faz('wells-tvp', [], [0, 4, 9])!.valor).toBe('0 pontos')
    expect(faz('padua', [], [2, 5])!.cor).toBe('alto')
  })
  it('a busca acha', () => {
    expect(buscar('nihss').some((r) => r.rota === '/escores/nihss')).toBe(true)
    expect(buscar('ceftriaxona').some((r) => r.rota === '/injetaveis/ceftriaxona')).toBe(true)
    expect(buscar('compatibilidade').some((r) => r.rota === '/injetaveis/junto')).toBe(true)
  })
})
