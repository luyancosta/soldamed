import { describe, expect, it } from 'vitest'
import { medicamentos } from '../data/medicamentos'
import { foiEditado, itemDoCatalogo, itemLivre, medsDaReceita, mover, restaurar, textoReceita } from './receita'

const med = (id: string) => medicamentos.find((m) => m.id === id)!

describe('receita editável', () => {
  it('item do catálogo nasce com o texto pronto', () => {
    const it = itemDoCatalogo(med('losartana-50'))
    expect(it.titulo).toBe('Losartana 50 mg ------ 30 comp/mês')
    expect(it.corpo).toContain('pela manhã')
    expect(foiEditado(it)).toBe(false)
  })
  it('mudar a dose marca como editado e o texto sai com a mudança', () => {
    const it = { ...itemDoCatalogo(med('losartana-50')), corpo: 'Tomar 1 comprimido de 12 em 12 horas.' }
    expect(foiEditado(it)).toBe(true)
    expect(textoReceita([it])).toBe('1) Losartana 50 mg ------ 30 comp/mês\nTomar 1 comprimido de 12 em 12 horas.')
    expect(foiEditado(restaurar(it))).toBe(false)
  })
  it('item livre entra no texto e não no verificador', () => {
    const livre = { ...itemLivre(), titulo: 'Soro fisiológico 0,9% nasal ------ 1 frasco', corpo: 'Lavar as narinas 3x/dia.' }
    const lista = [itemDoCatalogo(med('dipirona-1g')), livre]
    expect(medsDaReceita(lista).map((m) => m.id)).toEqual(['dipirona-1g'])
    expect(textoReceita(lista)).toContain('2) Soro fisiológico')
  })
  it('itens vazios não entram e orientações vão no fim', () => {
    const t = textoReceita([itemLivre(), itemDoCatalogo(med('dipirona-1g'))], 'Retorno em 7 dias.')
    expect(t.startsWith('1) Dipirona')).toBe(true)
    expect(t.endsWith('Orientações:\nRetorno em 7 dias.')).toBe(true)
  })
  it('move itens', () => {
    const a = itemDoCatalogo(med('losartana-50'))
    const b = itemDoCatalogo(med('hctz-25'))
    expect(mover([a, b], 0, 1).map((x) => x.uid)).toEqual([b.uid, a.uid])
    expect(mover([a, b], 0, -1)).toEqual([a, b])
  })
})
