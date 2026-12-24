import { describe, expect, it } from 'vitest'
import refs from '../data/referencias.json'
import { AREAS_ATB, DROGAS, getInfeccao, infeccoes, type IdDroga } from '../data/antibioticos'
import { getInjetavel } from '../data/injetaveis'
import { INDICE, buscar } from './busca'
import { ajusteRim, depuracao, dosePed, esquemasAdulto, esquemasCrianca } from './antibiotico'

const drogas = (l: { itens: { d: IdDroga }[] }[]) => l.flatMap((x) => x.itens.map((y) => DROGAS[y.d].classe))
describe('antibiótico por infecção', () => {
  it('ids, fontes, preparo e links existem', () => {
    const ids = new Set((refs as { id: string }[]).map((r) => r.id)), rotas = new Set(INDICE.map((r) => r.rota))
    expect(new Set(infeccoes.map((f) => f.id)).size).toBe(infeccoes.length)
    for (const f of infeccoes) {
      expect(AREAS_ATB as readonly string[]).toContain(f.area)
      for (const r of f.refs) expect(ids.has(r), `${f.id}: ${r}`).toBe(true)
      for (const v of f.veja ?? []) expect(rotas.has(v.rota), `${f.id}: ${v.rota}`).toBe(true)
      expect(Boolean(f.crianca) || Boolean(f.criancaNota) || f.id === 'pe-diabetico' || f.id === 'vesicula' || f.id === 'pbe' || f.id === 'dip' || f.id === 'mastite', f.id).toBe(true)
    }
    for (const d of Object.values(DROGAS)) if ('inj' in d) expect(getInjetavel(d.inj), d.inj).toBeTruthy()
  })
  it('alergia grave: nunca penicilina nem cefalosporina, e o adulto sempre tem saída', () => {
    for (const f of infeccoes) {
      expect(esquemasAdulto(f, 'grave').length, f.id).toBeGreaterThan(0)
      for (const c of [...drogas(esquemasAdulto(f, 'grave')), ...drogas(esquemasCrianca(f, 'grave'))]) expect(['outro', 'carbapenemico'], f.id).toContain(c)
    }
  })
  it('alergia leve: nunca penicilina, e o adulto sempre tem saída', () => {
    for (const f of infeccoes) {
      expect(esquemasAdulto(f, 'leve').length, f.id).toBeGreaterThan(0)
      for (const c of [...drogas(esquemasAdulto(f, 'leve')), ...drogas(esquemasCrianca(f, 'leve'))]) expect(c, f.id).not.toBe('penicilina')
    }
  })
  it('meropeném na alergia grave vem com o aviso', () => {
    for (const f of infeccoes) if (drogas([...f.adultoAlergia, ...(f.criancaAlergia ?? [])]).includes('carbapenemico')) expect(f.notas?.join(), f.id).toContain('reação cruzada')
  })
  it('alergia leve fica com a cefalosporina quando ela resolve', () => {
    expect(drogas(esquemasCrianca(getInfeccao('pielonefrite')!, 'leve'))).toEqual(['cefalosporina', 'cefalosporina'])
    expect(esquemasAdulto(getInfeccao('celulite')!, 'leve').map((x) => x.itens[0].d)).toEqual(['cefalexina', 'clindamicina'])
  })
  it('rim', () => {
    expect(depuracao(1, 40, 72, 'M')).toBe(100)
    expect(depuracao(1, 40, 72, 'F')).toBe(85)
    expect(depuracao(1, 10, 30)).toBeNull()
    expect(ajusteRim('ceftriaxona', 5)).toBeNull()
    expect(ajusteRim('meropenem', 40)).toContain('1 g de 12')
    expect(ajusteRim('meropenem', 50)).toBeNull()
    expect(ajusteRim('meropenem', 9)).toContain('500 mg, 1 vez')
    expect(ajusteRim('piptazo', 30)).toContain('2,25 g de 6')
    expect(ajusteRim('nitrofurantoina', 59)).toContain('Não usar')
    expect(ajusteRim('levofloxacino', 30)).toContain('48 horas')
    for (const d of Object.values(DROGAS)) if ('rim' in d) for (let k = 1; k < d.rim.length; k++) expect(d.rim[k][0]).toBeGreaterThan(d.rim[k - 1][0])
  })
  it('criança: contas à mão e tetos', () => {
    const c = (id: string, n = 0, m = 0) => getInfeccao(id)!.crianca![n].itens[m]
    expect(dosePed(c('pneumonia'), 12)!.mg).toEqual([200, 200]) // 50 x 12 / 3
    expect(dosePed(c('pneumonia', 1), 12)!.mg).toEqual([600, 600]) // 200 x 12 / 4
    expect(dosePed(c('meningite'), 20)!.mg).toEqual([1000, 1000]) // 100 x 20 / 2
    expect(dosePed(c('meningite'), 60)).toEqual({ mg: [2000, 2000], teto: true })
    expect(dosePed(c('garganta'), 40)).toEqual({ mg: [500, 500], teto: true })
    expect(dosePed(c('pielonefrite'), 10)!.mg).toEqual([150, 150]) // 30 x 10 / 2
    expect(dosePed(c('garganta'), 2)).toBeNull()
  })
  it('a busca acha', () => {
    expect(buscar('antibiotico pneumonia')[0].rota).toBe('/antibioticos/pneumonia')
    expect(buscar('pneumonia')[0].tipo).not.toBe('Antibiótico')
  })
})
