import { describe, expect, it } from 'vitest'
import { CONSENTIMENTOS } from '../data/consentimentos'
import { getModelo, modelos } from '../data/documentos'
import { ehFim, fluxos } from '../data/fluxos'
import { EXAMES, pedidos, type IdExame } from '../data/pedidos'
import { procedimentos } from '../data/procedimentos'
import { condicoes } from '../data/condicoes'
import { GRUPOS_PLANTAO } from './temasPlantao'
import { referencias } from './referencias'
import { textos } from '../data/textos'
import { noAtual, numerar, textoDoCaminho } from './fluxo'
import { buscarExames, montarPedido } from './pedido'
import { buscar } from './busca'
import { lembrarMedico, lerMedico } from './cabecalho'

const REFS = new Set(referencias.map((r) => r.id))
const PLANTAO = new Set(GRUPOS_PLANTAO.flatMap(([, ids]) => ids))
/** A rota existe? Evita link que cai no início. */
function rotaExiste(rota: string): boolean {
  const [, secao, a, b] = rota.split('/')
  if (secao === 'plantao') return PLANTAO.has(a)
  if (secao === 'doencas') return condicoes.some((c) => c.id === a)
  if (secao === 'fluxos') return fluxos.some((f) => f.id === a)
  if (secao === 'pedidos') return pedidos.some((p) => p.id === a)
  if (secao === 'procedimentos') return procedimentos.some((p) => p.id === a)
  if (secao === 'documentos') return a === 'texto' ? textos.some((t) => t.id === b) : modelos.some((m) => m.id === a)
  return ['calculadoras', 'guias'].includes(secao)
}
/** Dígito verificador dos códigos do SIGTAP (módulo 11). */
function digitoSigtap(c: string): boolean {
  const soma = [...c.slice(0, 9)].reduce((s, n, i) => s + Number(n) * (10 - i), 0)
  return ((11 - (soma % 11)) % 11) % 10 === Number(c[9])
}

describe('fluxogramas', () => {
  it('ids sem repetição e fontes existentes', () => {
    expect(new Set(fluxos.map((f) => f.id)).size).toBe(fluxos.length)
    for (const f of fluxos) { expect(f.referencias.length).toBeGreaterThan(0); for (const r of f.referencias) expect(REFS.has(r), `${f.id}: ${r}`).toBe(true) }
  })
  it('todo caminho termina numa conduta, sem volta em círculo nem nó solto', () => {
    for (const f of fluxos) {
      const andar = (id: string, trilha: string[]) => {
        expect(trilha, `${f.id}: volta em ${id}`).not.toContain(id)
        const n = f.nos[id]
        expect(n, `${f.id}: falta ${id}`).toBeDefined()
        if (ehFim(n)) { expect(n.itens.length).toBeGreaterThan(0); return }
        expect(n.opcoes.length).toBeGreaterThan(1)
        n.opcoes.forEach(([, d]) => andar(d, [...trilha, id]))
      }
      andar('inicio', [])
      expect(numerar(f).length, f.id).toBe(Object.keys(f.nos).length)
    }
  })
  it('links levam a telas que existem', () => {
    for (const f of fluxos) for (const n of Object.values(f.nos)) if (ehFim(n) && n.veja) expect(rotaExiste(n.veja.rota), `${f.id}: ${n.veja.rota}`).toBe(true)
  })
  it('raiva e tétano seguem as regras do Plantão', () => {
    const raiva = fluxos.find((f) => f.id === 'mordida')!
    const seguir = (f: typeof raiva, ops: number[]) => { let c: { no: string; opcao: number }[] = []; for (const o of ops) c = [...c, { no: noAtual(f, c), opcao: o }]; return noAtual(f, c) }
    expect(seguir(raiva, [0, 1, 0])).toBe('observar')
    expect(seguir(raiva, [0, 1, 1, 0])).toBe('soro')
    expect(seguir(raiva, [0, 1, 1, 1])).toBe('vacina')
    expect(seguir(raiva, [1, 1])).toBe('silvestre')
    expect(seguir(raiva, [3])).toBe('nada')
    const tet = fluxos.find((f) => f.id === 'tetano')!
    expect(seguir(tet, [0, 0])).toBe('esquema-soro')
    expect(seguir(tet, [1])).toBe('nada')
    expect(seguir(tet, [2, 0, 1])).toBe('reforco')
    expect(seguir(tet, [3, 1])).toBe('reforco')
    expect(seguir(tet, [3, 0, 0])).toBe('reforco-soro')
  })
  it('o caminho vira texto com pergunta, resposta e conduta', () => {
    const f = fluxos.find((x) => x.id === 'sepse')!
    const t = textoDoCaminho(f, [{ no: 'inicio', opcao: 0 }, { no: 'choque', opcao: 0 }])
    expect(t).toContain('? Sim')
    expect(t).toContain('CONDUTA: Sepse com má perfusão')
  })
})

describe('pedidos de exame', () => {
  it('nenhum exame repetido, fontes e links existem', () => {
    for (const p of pedidos) {
      const ids = [...p.base, ...p.casos.map((c) => c.id)]
      expect(new Set(ids).size, p.id).toBe(ids.length)
      for (const r of p.referencias) expect(REFS.has(r), `${p.id}: ${r}`).toBe(true)
      if (p.veja) expect(rotaExiste(p.veja.rota), p.veja.rota).toBe(true)
      expect(p.indicacao.length).toBeGreaterThan(5)
    }
  })
  it('código do SUS com dígito verificador certo', () => {
    const ruins = Object.values(EXAMES).filter((e) => 'sus' in e && e.sus && !digitoSigtap(e.sus)).map((e) => e.nome)
    expect(ruins).toEqual([])
    expect(digitoSigtap('0202010318')).toBe(false)
  })
  it('monta com indicação, sem CID sem autorização', () => {
    const base = { ids: ['hemograma', 'urina', 'totg'] as IdExame[], outros: ['Exame raro'], opcoes: { codigos: true, preparo: true } }
    const t = montarPedido({ ...base, campos: { indicacao: 'Anemia', cid: 'D64.9', medico: 'Dra. X', crm: '1/CE' } })
    expect(t).toContain('Indicação clínica: Anemia')
    expect(t).not.toContain('D64.9')
    expect(t).toContain('1. Hemograma completo [SUS 0202020380]')
    expect(t).toContain('4. Exame raro')
    expect(t).toContain('PREPARO')
    expect(t).toContain('CRM 1/CE')
    expect(montarPedido({ ...base, campos: { cid: 'D64.9', autorizaCid: 'sim' } })).toContain('CID: D64.9')
  })
  it('acha exame pelo nome sem acento', () => expect(buscarExames('acido', new Set())).toContain('acidoUrico'))
})

describe('procedimentos e termos', () => {
  it('campos completos, fontes e links existem', () => {
    expect(new Set(procedimentos.map((p) => p.id)).size).toBe(procedimentos.length)
    for (const p of procedimentos) {
      for (const lista of [p.quando, p.nao, p.material, p.passos, p.depois, p.cuidado]) expect(lista.length, p.id).toBeGreaterThan(0)
      for (const r of p.referencias) expect(REFS.has(r), `${p.id}: ${r}`).toBe(true)
      for (const v of p.veja ?? []) expect(rotaExiste(v.rota), `${p.id}: ${v.rota}`).toBe(true)
    }
  })
  it('termo de consentimento tem tudo o que a Recomendação CFM 1/2016 pede', () => {
    const m = getModelo('consentimento')!
    for (const c of CONSENTIMENTOS) {
      const t = m.montar({ ...m.aoEscolher!('modelo', c.id), paciente: 'Fulano' })
      for (const x of ['COMO É FEITO', 'O QUE SE ESPERA', 'RISCOS', 'OUTRAS OPÇÕES', 'SE NÃO FOR FEITO', 'CUIDADOS DEPOIS', 'mudar de ideia a qualquer momento', 'DECLARAÇÃO DO MÉDICO']) expect(t, c.id).toContain(x)
    }
    expect(m.vias).toBe(2)
  })
})

describe('documentos', () => {
  it('todo documento assinado traz o que a Res. CFM 2.381/2024 exige', () => {
    for (const m of modelos.filter((x) => x.vias && x.id !== 'parecer')) {
      const t = m.montar({ paciente: 'Fulano', cpf: '000', medico: 'Dra. X', crm: '1/CE', rqe: '9', contato: 'x@y', endereco: 'Rua A', local: 'Juazeiro' })
      for (const x of ['Fulano', 'CPF 000', 'Dra. X', 'CRM 1/CE', 'RQE 9', 'x@y', 'Rua A', new Date().toLocaleDateString('pt-BR')]) expect(t, `${m.id}: ${x}`).toContain(x)
      for (const r of [m.referencia, ...(m.outrasReferencias ?? [])]) if (r) expect(REFS.has(r), r).toBe(true)
    }
  })
  it('CID e diagnóstico só com autorização', () => {
    for (const id of ['atestado', 'relatorio']) {
      const m = getModelo(id)!
      expect(m.montar({ cid: 'F32' }), id).not.toContain('F32')
      expect(m.montar({ cid: 'F32', autorizaCid: 'sim' }), id).toContain('F32')
    }
  })
  it('comparecimento não recomenda afastamento', () => expect(getModelo('comparecimento')!.montar({ paciente: 'X' })).not.toMatch(/afastamento|repouso/i))
  it('lembra só os dados do médico, nunca os do paciente', () => {
    lembrarMedico({ medico: 'Dra. X', paciente: 'Fulano', cpf: '000' })
    expect(lerMedico()).toEqual({ medico: 'Dra. X' })
  })
})

describe('busca', () => {
  it('acha as telas novas', () => {
    const rotas = (q: string) => buscar(q, 12).map((r) => r.rota)
    expect(rotas('dreno tórax')).toContain('/procedimentos/drenagem-torax')
    expect(rotas('sonda')).toContain('/procedimentos/sonda-vesical-homem')
    expect(rotas('mordida')).toContain('/fluxos/mordida')
    expect(rotas('pedido anemia')).toContain('/pedidos/anemia')
    expect(rotas('comparecimento')).toContain('/documentos/comparecimento')
  })
})
