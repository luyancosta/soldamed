import { describe, expect, it } from 'vitest'
import { medicamentos } from '../data/medicamentos'
import { marcasDe } from '../data/marcas'
import { buscar } from './busca'
import { ajusteFigado } from './figado'
import { avisosAlergia, interacoesDaReceita } from './interacoes'
import { buscarKits, buscarRemedios, viaDe } from './receitaDoenca'
import { ajusteRim } from './rim'

const med = (id: string) => { const m = medicamentos.find((x) => x.id === id); if (!m) throw new Error(id); return m }
const nomes = (q: string) => buscarRemedios(q).map((m) => m.id)
const AINES = ['nimesulida-100', 'cetoprofeno-50', 'cetoprofeno-200', 'meloxicam-15', 'piroxicam-20', 'acido-mefenamico-500', 'cetorolaco-10-sl', 'celecoxibe-200', 'etoricoxibe-90', 'ibuprofeno-400', 'naproxeno-sodico-550']
const rimRuim = { creatinina: 4, idade: 60, sexo: 'M' as const, peso: 70, clcr: 20, tfg: 20 }
const pares = (...ids: string[]) => interacoesDaReceita(ids.map(med)).map((x) => x.nome)

describe('anti-inflamatórios novos', () => {
  it('todos seguem as mesmas travas: rim, alergia, anticoagulante, dois juntos e dengue', () => {
    for (const id of AINES) {
      expect(ajusteRim(med(id), rimRuim).nivel, id).toBe('grave')
      expect(avisosAlergia(med(id), new Set(['aine']))[0]?.nivel, id).toBe('grave')
      expect(pares(id, 'varfarina-5'), id).toContain('Anticoagulante + anti-inflamatório')
      expect(pares(id, 'diclofenaco-50'), id).toContain('Dois anti-inflamatórios')
      expect(med(id).porque.atencao, id).toMatch(/dengue/)
      expect(med(id).dias, id).toBeLessThanOrEqual(8)
    }
  })
  it('nimesulida é barrada em qualquer doença do fígado', () => { for (const c of ['A', 'B', 'C'] as const) expect(ajusteFigado(med('nimesulida-100'), c).nivel).toBe('grave') })
  it('coxibe sai em receita especial; nimesulida e cetoprofeno de tomar não são isentos', () => {
    for (const id of ['celecoxibe-200', 'etoricoxibe-90']) expect(med(id).receita).toBe('controle-especial')
    for (const id of ['nimesulida-100', 'cetoprofeno-50', 'cetoprofeno-200', 'meloxicam-15', 'piroxicam-20', 'oximetazolina-nasal', 'nafazolina-nasal']) expect(med(id).semReceita, id).toBeUndefined()
    expect(med('nimesulida-gel').semReceita).toBe('lista'); expect(med('naproxeno-500').semReceita).toBe('lista')
  })
  it('celecoxibe é barrado na alergia a sulfa', () => expect(avisosAlergia(med('celecoxibe-200'), new Set(['sulfa']))[0]?.nivel).toBe('grave'))
})

describe('remédios que se somam escondidos', () => {
  it('paracetamol, dipirona e antialérgico repetidos', () => {
    expect(pares('paracetamol-750', 'paracetamol-fenilefrina-clorfeniramina')).toContain('Dois remédios com paracetamol')
    expect(pares('dipirona-1g', 'dipirona-orfenadrina-cafeina')).toContain('Dois remédios com dipirona')
    expect(pares('loratadina-10', 'paracetamol-fenilefrina-clorfeniramina')).toContain('Dois antialérgicos')
  })
  it('descongestionante com remédio de pressão ou amitriptilina', () => {
    expect(pares('oximetazolina-nasal', 'losartana-50')).toContain('Descongestionante + remédio de pressão')
    expect(pares('nafazolina-nasal', 'amitriptilina-25')).toContain('Descongestionante + antidepressivo tricíclico')
  })
  it('descongestionante nasal: no máximo 3 dias', () => { for (const id of ['oximetazolina-nasal', 'nafazolina-nasal']) { expect(med(id).dias).toBe(3); expect(med(id).posologia).toMatch(/no máximo 3 dias/) } })
})

describe('busca', () => {
  it('sem receita traz todos os isentos, e só eles', () => {
    const todos = medicamentos.filter((m) => m.semReceita).map((m) => m.id)
    for (const q of ['sem receita', 'venda livre', 'MIP', 'remédio sem receita']) expect(nomes(q), q).toEqual(todos)
    expect(todos.length).toBeGreaterThan(35)
  })
  it.each([['anti-inflamatório', 'nimesulida-100'], ['antiinflamatorio', 'cetoprofeno-50'], ['anti inflamatório', 'meloxicam-15'], ['descongestionante', 'oximetazolina-nasal'], ['antigripal', 'paracetamol-fenilefrina-clorfeniramina'], ['antiácido', 'carbonato-calcio-750-mastigavel'], ['laxante', 'bisacodil-5'], ['tosse', 'ambroxol-xarope'],
    ['Nisulid', 'nimesulida-100'], ['Profenid', 'cetoprofeno-50'], ['dorflex', 'dipirona-orfenadrina-cafeina'], ['neosaldina', 'dipirona-isometepteno-cafeina'], ['neosoro', 'nafazolina-nasal'], ['luftal', 'simeticona-125'], ['allegra', 'fexofenadina-180'], ['Resfenol', 'paracetamol-fenilefrina-clorfeniramina']])('%s → %s', (q, id) => expect(nomes(q)).toContain(id))
  it('anti-inflamatório de dor vem antes do de gota', () => { const l = nomes('anti-inflamatório'); expect(l.indexOf('nimesulida-100')).toBeLessThan(l.indexOf('colchicina-05')) })
  it('a busca geral abre o remédio certo', () => {
    expect(buscar('dorflex')[0].rota).toBe('/prescricao?remedio=dipirona-orfenadrina-cafeina')
    expect(buscar('nimesulida').some((r) => r.rota === '/prescricao?remedio=nimesulida-100')).toBe(true)
  })
  it('nariz entupido, gases e tosse abrem a receita por doença', () => {
    expect(buscarKits('nariz entupido')[0].nome).toBe('Nariz entupido'); expect(buscarKits('gases')[0].nome).toBe('Gases e má digestão'); expect(buscarKits('garganta').map((k) => k.nome)).toContain('Garganta irritada (alívio)')
  })
  it('marcas não vazam entre apresentações', () => { expect(marcasDe('dipirona-500')).not.toContain('Dorflex'); expect(marcasDe('carbonato-calcio-500')).not.toContain('Tums') })
  it('via certa', () => { expect(viaDe(med('glicerina-supositorio'))).toBe('retal'); expect(viaDe(med('benzidamina-pastilha'))).toBe('na boca (local)'); expect(viaDe(med('nimesulida-gel'))).toBe('na pele'); expect(viaDe(med('nafazolina-nasal'))).toBe('nasal'); expect(viaDe(med('cetorolaco-10-sl'))).toBe('SL') })
})
