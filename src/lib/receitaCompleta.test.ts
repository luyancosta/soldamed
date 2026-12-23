import { describe, expect, it } from 'vitest'
import { MARCAS, marcasDe } from '../data/marcas'
import { medicamentos } from '../data/medicamentos'
import { buscar, buscarPergunta } from './busca'
import { ajusteFigado, childPugh, REGRAS_FIGADO, type Classe } from './figado'
import { ALERGIAS, avisosAlergia, INTERACOES, interacoesDaReceita } from './interacoes'
import { itemDoCatalogo, itemLivre, textoProntuario } from './receita'
import { buscarKits, buscarRemedios, KITS, viaDe } from './receitaDoenca'
import { referencias } from './referencias'

const med = (id: string) => { const m = medicamentos.find((x) => x.id === id); if (!m) throw new Error(id); return m }
const refs = new Set(referencias.map((r) => r.id))
const ids = medicamentos.map((m) => m.id)

describe('nomes comerciais', () => {
  it('toda marca aponta para um remédio que existe', () => { for (const k of Object.keys(MARCAS)) expect(ids.some((i) => i === k || i.startsWith(`${k}-`)), k).toBe(true) })
  it('não confunde apresentações diferentes', () => {
    expect(marcasDe('finasterida-1')).toEqual(['Propecia']); expect(marcasDe('finasterida-5')).toEqual(['Proscar'])
    expect(marcasDe('diclofenaco-gel')).toEqual(['Cataflam Emulgel']); expect(marcasDe('diclofenaco-50')).toEqual(['Voltaren'])
    expect(marcasDe('amoxicilina-clavulanato-500-mordedura')).toEqual(['Clavulin']); expect(marcasDe('amoxicilina-500-garganta')).toContain('Amoxil')
    expect(marcasDe('ciprofloxacino-hidrocortisona-otologico')).toEqual([]); expect(marcasDe('levonorgestrel-1500')).toContain('Diad')
  })
  it('a busca acha pela marca', () => {
    expect(buscarRemedios('novalgina')[0].nome).toMatch(/Dipirona/); expect(buscarRemedios('Glifage')[0].nome).toMatch(/Metformina/)
    expect(buscar('marevan').some((r) => /Varfarina/.test(r.titulo))).toBe(true)
  })
})

describe('fígado', () => {
  it('ids e fontes existem, e cada remédio tem uma regra só', () => {
    const x = REGRAS_FIGADO.flatMap((r) => r.ids)
    expect(new Set(x).size).toBe(x.length)
    for (const i of x) expect(ids, i).toContain(i)
    for (const r of REGRAS_FIGADO) for (const f of r.refs) expect(refs.has(f), f).toBe(true)
  })
  it('toda regra responde nas três classes, e a grave nunca é mais branda que a leve', () => {
    const peso = { ok: 0, atencao: 1, grave: 2 } as Record<string, number>
    for (const r of REGRAS_FIGADO) for (const id of r.ids) {
      const [a, b, c] = (['A', 'B', 'C'] as Classe[]).map((k) => ajusteFigado(med(id), k).nivel)
      expect([a, b, c], id).not.toContain('sem-dado')
      expect(peso[a] <= peso[b] && peso[b] <= peso[c], `${id}: ${a} ${b} ${c}`).toBe(true)
    }
  })
  it('sem regra é avisado, nunca liberado', () => { expect(ajusteFigado(med('mupirocina-2'), 'C').nivel).toBe('sem-dado') })
  it.each([['metformina-850', 'A', 'grave'], ['rivaroxabana-20', 'A', 'atencao'], ['rivaroxabana-20', 'B', 'grave'], ['domperidona-10', 'A', 'ok'], ['domperidona-10', 'B', 'grave'], ['losartana-50', 'C', 'grave'], ['valproato-250', 'A', 'grave'], ['duloxetina-30', 'A', 'grave'], ['sacubitril-valsartana-50', 'C', 'grave'], ['fosfomicina-3g', 'C', 'ok'], ['paracetamol-750', 'C', 'grave']] as const)('%s em Child %s: %s', (id, c, n) => { expect(ajusteFigado(med(id), c).nivel).toBe(n) })
  it('Child-Pugh: soma e corte', () => {
    expect(childPugh([0, 0, 0, 0, 0])).toEqual({ pontos: 5, classe: 'A' })
    expect(childPugh([1, 0, 0, 0, 0])?.classe).toBe('A'); expect(childPugh([1, 1, 0, 0, 0])?.classe).toBe('B')
    expect(childPugh([1, 1, 1, 1, 0])).toEqual({ pontos: 9, classe: 'B' }); expect(childPugh([2, 2, 2, 2, 2])).toEqual({ pontos: 15, classe: 'C' })
    expect(childPugh([0, 0, null, 0, 0])).toBeNull()
  })
})

describe('interações', () => {
  const nomes = (...x: string[]) => interacoesDaReceita(x.map(med)).map((i) => i.nome)
  it('todo grupo acha remédio e toda fonte existe', () => {
    for (const r of INTERACOES) {
      for (const p of [...r.a, ...r.b]) expect(ids.some((i) => i.startsWith(p)), `${r.nome}: ${p}`).toBe(true)
      expect(r.refs.length, r.nome).toBeGreaterThan(0)
      for (const f of r.refs) expect(refs.has(f), `${r.nome}: ${f}`).toBe(true)
    }
    expect(new Set(INTERACOES.map((i) => i.nome)).size).toBe(INTERACOES.length)
  })
  it.each([
    [['varfarina-5', 'sulfametoxazol-trimetoprima-800'], /Varfarina \+ sulfa/], [['clopidogrel-75', 'omeprazol-20'], /Clopidogrel \+ omeprazol/], [['tramadol-50', 'sertralina-50'], /Tramadol \+ antidepressivo/],
    [['metoclopramida-10', 'levodopa-carbidopa-250-25'], /Parkinson/], [['litio-300', 'ibuprofeno-600'], /Lítio \+ anti/], [['verapamil-80', 'propranolol-40'], /Verapamil \+ beta/], [['rhze-150-75-400-275', 'levonorgestrel-etinilestradiol'], /Anticoncepcional/],
    [['colchicina-05', 'verapamil-80'], /Colchicina \+ verapamil/], [['enalapril-10', 'sulfametoxazol-trimetoprima-800'], /Sulfametoxazol/], [['dolutegravir-50', 'metformina-850'], /Dolutegravir \+ metformina/], [['naproxeno-500', 'diclofenaco-50'], /Dois anti-inflamatórios/],
  ] as [string[], RegExp][])('%j', (x, re) => { expect(nomes(...x).some((n) => re.test(n))).toBe(true); expect(nomes(...[...x].reverse()).some((n) => re.test(n))).toBe(true) })
  it('não inventa: pantoprazol com clopidogrel, creme com varfarina, gota de ouvido com cálcio', () => {
    expect(nomes('clopidogrel-75', 'pantoprazol-40')).toEqual([]); expect(nomes('varfarina-5', 'miconazol-creme')).toEqual([])
    expect(nomes('ciprofloxacino-hidrocortisona-otologico', 'carbonato-calcio-500')).toEqual([]); expect(nomes('losartana-50', 'anlodipino-5')).toEqual([])
    expect(nomes('varfarina-5')).toEqual([]); expect(nomes('ibuprofeno-600', 'ibuprofeno-600')).toEqual([])
  })
  it('mostra a bula do que está na receita', () => { expect(interacoesDaReceita([med('varfarina-5'), med('ibuprofeno-600')])[0].refs).toEqual(['rim-varfarina-sodica']) })
})

describe('alergias', () => {
  const av = (id: string, a: string) => avisosAlergia(med(id), new Set([a])).map((x) => x.nivel)
  it('grupos e fontes existem', () => { for (const a of ALERGIAS) { for (const p of [...a.proibidos, ...(a.cuidado ?? [])]) expect(ids.some((i) => i.startsWith(p)), p).toBe(true); for (const f of a.refs) expect(refs.has(f), f).toBe(true) } })
  it('penicilina barra toda amoxicilina e avisa na cefalosporina', () => {
    for (const m of medicamentos.filter((x) => /^(amoxicilina|penicilina)/.test(x.id))) expect(av(m.id, 'penicilina'), m.id).toEqual(['grave'])
    expect(av('cefalexina-500', 'penicilina')).toEqual(['atencao']); expect(av('azitromicina-500', 'penicilina')).toEqual([])
  })
  it('anti-inflamatório, sulfa e dipirona', () => {
    expect(av('aas-100', 'aine')).toEqual(['grave']); expect(av('dipirona-500', 'aine')).toEqual(['atencao']); expect(av('paracetamol-750', 'aine')).toEqual([])
    expect(av('sulfadiazina-prata-1', 'sulfa')).toEqual(['grave']); expect(av('furosemida-40', 'sulfa')).toEqual(['atencao']); expect(av('dipirona-1g', 'dipirona')).toEqual(['grave'])
  })
  it('sem alergia marcada, sem aviso', () => { for (const m of medicamentos) expect(avisosAlergia(m, new Set())).toEqual([]) })
})

describe('receita por doença', () => {
  it('toda doença tem remédio, orientação e sinal de alarme', () => {
    expect(KITS.length).toBeGreaterThan(110)
    for (const k of KITS) { expect(k.meds.length, k.nome).toBeGreaterThan(0); expect(k.medidas.length, `${k.nome}: sem orientação`).toBeGreaterThan(0); expect(k.medidas.some((m) => m.alerta), `${k.nome}: sem alarme`).toBe(true); expect(k.apoio.some((m) => k.meds.includes(m)), k.nome).toBe(false) }
  })
  it('dengue não oferece anti-inflamatório', () => { const k = KITS.find((x) => x.nome === 'Dengue')!; expect([...k.meds, ...k.apoio].some((m) => /^(ibuprofeno|naproxeno|diclofenaco|aas)/.test(m.id))).toBe(false) })
  it.each([['pressão alta', 'Hipertensão'], ['J02.9', 'Faringite e sinusite'], ['j029', 'Faringite e sinusite'], ['I10', 'Hipertensão'], ['dor de garganta', 'Faringite e sinusite'], ['labirintite', 'Vertigem'], ['tosse', 'Gripe e resfriado'], ['cobreiro', 'Herpes-zóster'], ['xyzw', undefined]])('%s → %s', (q, nome) => { expect(buscarKits(q)[0]?.nome).toBe(nome) })
  it('primeira escolha vem na frente', () => { expect(KITS.find((k) => k.nome === 'Faringite e sinusite')!.meds[0].id).toBe('amoxicilina-500-garganta'); expect(KITS.find((k) => k.nome === 'Gota')!.meds[0].id).toBe('colchicina-05') })
  it('via certa', () => {
    expect([viaDe(med('losartana-50')), viaDe(med('insulina-nph-10')), viaDe(med('penicilina-benzatina-1200000')), viaDe(med('isossorbida-5-sl')), viaDe(med('salbutamol-100')), viaDe(med('miconazol-creme-vaginal')), viaDe(med('timolol-colirio')), viaDe(med('semaglutida-24'))]).toEqual(['VO', 'SC', 'IM', 'SL', 'inalatória', 'vaginal', 'ocular', 'SC'])
  })
  it('copia para o prontuário com via, quantidade e antimicrobiano à parte', () => {
    const t = textoProntuario([itemDoCatalogo(med('dipirona-500')), itemDoCatalogo(med('amoxicilina-500')), { ...itemLivre(), titulo: 'Repouso', corpo: '3 dias' }], 'Volte se piorar.')
    expect(t).toMatch(/^Prescrição:\n1\. Dipirona 500 mg, VO, /); expect(t).toMatch(/2\. Repouso, 3 dias\./); expect(t).toMatch(/Com retenção de receita[^\n]*:\n3\. Amoxicilina 500 mg, VO, .*\(\d+ /); expect(t).toMatch(/Orientações dadas:\nVolte se piorar\.$/)
  })
})

describe('pergunta em linguagem comum', () => {
  it.each([['quando internar por pneumonia?', /neumonia/], ['o que fazer na hipercalemia', /Hipercalemia/i], ['qual a dose de amoxicilina na otite da criança?', /otite|antibi|amoxicilina/i], ['paciente com gasometria com acidose', /Gasometria/]])('%s', (q, re) => { expect(buscarPergunta(q).slice(0, 3).some((r) => re.test(r.titulo))).toBe(true) })
  it('só palavras vazias não traz nada', () => { expect(buscarPergunta('o que eu faço?')).toEqual([]) })
})
