import { describe, expect, it } from 'vitest'
import { medicamentos } from '../data/medicamentos'
import { foiEditado, itemDoCatalogo, itemLivre, medsDaReceita, mover, moverNoGrupo, restaurar, separarPorReceita, textoReceita, validadeRetencao } from './receita'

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

describe('receitas especiais (Portaria 344)', () => {
  it('controlados do catálogo já nascem marcados', () => {
    expect(itemDoCatalogo(med('sertralina-50')).receita).toBe('controle-especial')
    expect(itemDoCatalogo(med('diazepam-10-saa')).receita).toBe('notificacao-b')
    expect(itemDoCatalogo(med('losartana-50')).receita).toBeUndefined()
  })
  it('separa receita comum, controle especial e notificação B', () => {
    const lista = [itemDoCatalogo(med('losartana-50')), itemDoCatalogo(med('fluoxetina-20')), itemDoCatalogo(med('zolpidem-10')), itemLivre()]
    const s = separarPorReceita(lista)
    expect(s.comum.map((x) => x.med?.id)).toEqual(['losartana-50'])
    expect(s.controleEspecial.map((x) => x.med?.id)).toEqual(['fluoxetina-20'])
    expect(s.notificacaoB.map((x) => x.med?.id)).toEqual(['zolpidem-10'])
  })
  it('texto copiado traz cada receituário numa seção, com numeração própria', () => {
    const t = textoReceita([itemDoCatalogo(med('losartana-50')), itemDoCatalogo(med('gabapentina-300'))])
    expect(t).toMatch(/^1\) Losartana/)
    expect(t).toContain('Receita de Controle Especial (2 vias):\n1) Gabapentina')
  })
  it('item escrito à mão pode ser marcado como controle especial', () => {
    const livre = { ...itemLivre(), titulo: 'Clonazepam 2 mg', corpo: 'Tomar 1 à noite.', receita: 'notificacao-b' as const }
    expect(separarPorReceita([livre]).notificacaoB).toHaveLength(1)
    expect(textoReceita([livre])).toContain('Notificação de Receita B')
  })
  it('subir e descer respeitam o grupo', () => {
    const a = itemDoCatalogo(med('losartana-50'))
    const b = itemDoCatalogo(med('fluoxetina-20'))
    const c = itemDoCatalogo(med('hctz-25'))
    expect(moverNoGrupo([a, b, c], c.uid, -1).map((x) => x.uid)).toEqual([c.uid, b.uid, a.uid])
    expect(moverNoGrupo([a, b, c], b.uid, -1)).toEqual([a, b, c])
  })
})

describe('receita com retenção (RDC 471/2021; IN 360/2025)', () => {
  it('antimicrobiano e GLP-1 vão para a receita com retenção', () => {
    const s = separarPorReceita([itemDoCatalogo(med('amoxicilina-500')), itemDoCatalogo(med('semaglutida-24')), itemDoCatalogo(med('losartana-50'))])
    expect(s.retencao.map((x) => x.med?.id)).toEqual(['amoxicilina-500', 'semaglutida-24'])
    expect(s.comum.map((x) => x.med?.id)).toEqual(['losartana-50'])
  })
  it('validade: 10 dias antimicrobiano, 90 dias GLP-1', () => {
    expect(validadeRetencao([itemDoCatalogo(med('azitromicina-500'))])).toContain('10 dias')
    expect(validadeRetencao([itemDoCatalogo(med('tirzepatida-25'))])).toContain('90 dias')
    expect(validadeRetencao([itemDoCatalogo(med('azitromicina-500')), itemDoCatalogo(med('tirzepatida-25'))])).toContain('10 dias; agonistas de GLP-1, 90 dias')
  })
  it('texto copiado traz a seção de retenção com a validade', () => {
    expect(textoReceita([itemDoCatalogo(med('cefalexina-500'))])).toMatch(/^Receita com retenção \(2 vias; validade: 10 dias/)
  })
})
