import { describe, expect, it } from 'vitest'
import referencias from '../data/referencias.json'
import { medicamentos, SISTEMAS } from '../data/medicamentos'
import { condicoes } from '../data/condicoes'
import { medidas, medidasDaDoenca, ordenarMedidas, textoMedida } from '../data/medidas'
import { choqueObstetrico, classificarCtg, criterioHpp, CTG_BASE, CTG_DESACELERACAO, CTG_VARIABILIDADE, limiarTransfusaoMacica, limiteExpulsivo, ocitocinaMui, partograma, REACOES, velocidadeTaco } from './obstetricia'

describe('hemorragia pós-parto', () => {
  it('grau do choque: vale o pior entre índice, pulso e pressão', () => {
    expect(choqueObstetrico(80, 120)).toEqual({ indice: 0.67, alterado: false, grau: 'compensado' })
    expect(choqueObstetrico(90, 100)).toEqual({ indice: 0.9, alterado: true, grau: 'compensado' })
    expect(choqueObstetrico(95, 110)?.grau).toBe('leve')
    expect(choqueObstetrico(85, 90)?.grau).toBe('leve')
    expect(choqueObstetrico(110, 100)?.grau).toBe('moderado')
    expect(choqueObstetrico(70, 79)?.grau).toBe('moderado')
    expect(choqueObstetrico(121, 110)?.grau).toBe('grave')
    expect(choqueObstetrico(80, 69)?.grau).toBe('grave')
    expect(choqueObstetrico(140, 80)).toEqual({ indice: 1.75, alterado: true, grau: 'grave' })
    expect(choqueObstetrico(undefined, 100)).toBeNull()
    expect(choqueObstetrico(100, 0)).toBeNull()
  })
  it('critério da OMS: 500 mL, ou 300 mL com sinal anormal', () => {
    expect(criterioHpp(299, true)).toBe(false)
    expect(criterioHpp(300, true)).toBe(true)
    expect(criterioHpp(499, false)).toBe(false)
    expect(criterioHpp(500, false)).toBe(true)
    expect(criterioHpp(undefined, true)).toBeNull()
  })
})

describe('cardiotocografia intraparto', () => {
  it('normal só com as três características normais; uma patológica basta', () => {
    expect(classificarCtg(0, 0, 0)).toBe('normal')
    expect(classificarCtg(1, 0, 0)).toBe('suspeita')
    expect(classificarCtg(0, 1, 1)).toBe('suspeita')
    expect(classificarCtg(null, 0, 0)).toBeNull()
    CTG_BASE.forEach((o, i) => o.peso === 2 && expect(classificarCtg(i, 0, 0)).toBe('patologica'))
    CTG_VARIABILIDADE.forEach((o, i) => o.peso === 2 && expect(classificarCtg(0, i, 0)).toBe('patologica'))
    CTG_DESACELERACAO.forEach((o, i) => o.peso === 2 && expect(classificarCtg(0, 0, i)).toBe('patologica'))
  })
})

describe('partograma', () => {
  it('posição em relação às linhas', () => {
    expect(partograma(5, 3, 7)?.zona).toBe('normal') // alerta em 7 cm na 3ª hora
    expect(partograma(5, 4, 7)?.zona).toBe('entre')
    expect(partograma(5, 3, 5)?.zona).toBe('entre') // parada curta ainda não é linha de ação
    expect(partograma(5, 5, 5)?.zona).toBe('acao')
    expect(partograma(5, 7, 7)?.zona).toBe('acao')
    expect(partograma(5, 6.5, 7)?.zona).toBe('entre')
  })
  it('lento: menos de 2 cm em 4 horas', () => {
    expect(partograma(5, 4, 6)).toMatchObject({ ritmo: 0.25, lento: true })
    expect(partograma(5, 4, 7)?.lento).toBe(false)
    expect(partograma(5, 2, 5)?.lento).toBe(false)
    expect(partograma(6, 9, 10)?.lento).toBe(false)
  })
  it('recusa valores impossíveis', () => {
    expect(partograma(5, 2, 4)).toBeNull()
    expect(partograma(3, 2, 5)).toBeNull()
    expect(partograma(5, undefined, 6)).toBeNull()
  })
  it('expulsivo e ocitocina', () => {
    expect([limiteExpulsivo(true, false), limiteExpulsivo(false, false), limiteExpulsivo(true, true), limiteExpulsivo(false, true)]).toEqual([3, 2, 4, 3])
    expect(ocitocinaMui(12, 5)).toEqual({ mui: 2, acimaDoTeto: false })
    expect(ocitocinaMui(240, 5)).toEqual({ mui: 40, acimaDoTeto: false })
    expect(ocitocinaMui(120, 10)).toEqual({ mui: 40, acimaDoTeto: false })
    expect(ocitocinaMui(6, 10)?.mui).toBe(2)
    expect(ocitocinaMui(252, 5)?.acimaDoTeto).toBe(true)
  })
})

describe('hemotransfusão', () => {
  it('perda que define transfusão maciça', () => {
    expect(limiarTransfusaoMacica(70, false)).toEqual({ em24h: { min: 4200, max: 4200 }, em3h: { min: 2100, max: 2100 } })
    expect(limiarTransfusaoMacica(20, true)).toEqual({ em24h: { min: 1400, max: 1600 }, em3h: { min: 700, max: 800 } })
    expect(limiarTransfusaoMacica(0, false)).toBeNull()
  })
  it('velocidade no risco de sobrecarga respeita os tetos', () => {
    expect(velocidadeTaco(20)).toEqual({ inicioMlH: 20, depoisMlH: 100 })
    expect(velocidadeTaco(80)).toEqual({ inicioMlH: 50, depoisMlH: 150 })
    expect(velocidadeTaco(undefined)).toBeNull()
  })
  it('só a alérgica leve permite reiniciar a bolsa', () => {
    expect(REACOES.filter((r) => r.reiniciar).map((r) => r.nome)).toEqual(['Alérgica leve'])
  })
})

describe('medidas não farmacológicas', () => {
  const refs = new Set(referencias.map((r) => r.id))
  const cats = new Set(SISTEMAS.flatMap((s) => s.condicoes))
  it('toda medida tem fonte cadastrada, categoria que existe e texto', () => {
    expect(new Set(medidas.map((m) => m.id)).size).toBe(medidas.length)
    for (const m of medidas) {
      expect(m.itens.length, m.id).toBeGreaterThan(1)
      expect(m.referencias.length, m.id).toBeGreaterThan(0)
      m.referencias.forEach((r) => expect(refs.has(r), `${m.id}: ${r}`).toBe(true))
      m.categorias.forEach((c) => expect(cats.has(c), `${m.id}: ${c}`).toBe(true))
    }
  })
  it('sugere pela categoria do remédio e não repete nas outras', () => {
    const { sugeridas, outras } = ordenarMedidas(new Set(['Gota']))
    expect(sugeridas.map((m) => m.id)).toEqual(['gota'])
    expect(outras).toHaveLength(medidas.length - 1)
    expect(outras.some((m) => m.id === 'gota')).toBe(false)
  })
  it('a nota do médico nunca entra no texto da receita', () => {
    for (const m of medidas) if (m.nota) expect(textoMedida(m)).not.toContain(m.nota)
  })
  it('mel nunca é orientado sem o aviso para menores de 1 ano', () => {
    for (const m of medidas) if (/\bmel\b/i.test(textoMedida(m))) expect(textoMedida(m)).toContain('menores de 1 ano')
  })
})

describe('doenças simples', () => {
  const ids = new Set(condicoes.map((c) => c.id))
  it('todo bloco de medidas aponta para doença que existe', () => {
    for (const m of medidas) for (const d of m.doencas ?? []) expect(ids.has(d), `${m.id}: ${d}`).toBe(true)
  })
  it('id de doença não se repete', () => expect(ids.size).toBe(condicoes.length))
  it('resfriado, hipertensão e diabetes têm orientações próprias', () => {
    expect(medidasDaDoenca('resfriado-comum').map((m) => m.id)).toEqual(['gripe'])
    expect(medidasDaDoenca('hipertensao').map((m) => m.id)).toEqual(['hipertensao'])
    expect(medidasDaDoenca('diabetes-tipo-2').map((m) => m.id)).toEqual(['diabetes'])
  })
  it('descongestionante nasal é sempre no máximo 3 dias', () => {
    const t = JSON.stringify([medidas, medicamentos, condicoes])
    expect(t).not.toMatch(/[Dd]escongestionante[^"]{0,60}3 a 5 dias/)
  })
})

describe('fontes', () => {
  it('nenhuma fonte ficou pendente', () => {
    expect(referencias.filter((r) => 'pendente' in r).map((r) => r.id)).toEqual([])
  })
  it('AAS nunca é orientado na catapora', () => {
    expect(JSON.stringify(medidasDaDoenca('catapora'))).toContain('Nunca dê AAS')
  })
})

describe('venda sem receita', () => {
  it('nunca marca remédio que exige receita especial', () => {
    for (const m of medicamentos) if (m.semReceita) expect(m.receita, m.id).toBeUndefined()
  })
  it('ibuprofeno de 600 mg não é isento (a lista vai até 400 mg)', () => {
    for (const m of medicamentos) if (/ibuprofeno 600/i.test(m.nome)) expect(m.semReceita).toBeUndefined()
  })
})
