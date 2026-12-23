import { describe, expect, it } from 'vitest'
import { alvoSaturacaoRn, condutaItuCrianca, dosesAsmaCrianca, dosesFalciforme, dosesItuCrianca, reanimacaoRn, avaliarIctericia, avaliarPneumonia, dosesConvulsao, dosesFebre, dosesPneumonia, febreSemFoco, LIMITES_BILIRRUBINA, planoHidratacao, volumesHidratacao, altoFluxo, ANTITERMICOS, avaliarBronquiolite, BVA_MODERADA, BVA_OUTROS, calcularAntitermico, dosesCrupe, limiteTaquipneia } from './pediatria'
import { classificarGad7 } from './rodizios'

const a = (id: string) => ANTITERMICOS.find((x) => x.id === id)!

describe('antitérmicos (SBP)', () => {
  it('paracetamol 10 kg: 100–150 mg; máx 750 mg/dia', () => {
    const r = calcularAntitermico(a('paracetamol'), 10, 365)!
    expect([r.mgMin, r.mgMax, r.maxDiaMg]).toEqual([100, 150, 750])
  })
  it('converte para mL pela concentração do rótulo', () => {
    const r = calcularAntitermico(a('paracetamol'), 10, 365, 200)!
    expect(r.mlMin).toBeCloseTo(0.5)
    expect(r.mlMax).toBeCloseTo(0.75)
  })
  it('sem concentração não mostra mL', () => expect(calcularAntitermico(a('dipirona'), 12, 400)!.mlMin).toBeUndefined())
  it('limites de idade e peso da SBP 2025', () => {
    expect(calcularAntitermico(a('dipirona'), 6, 60)!.bloqueado).toMatch(/3 meses/)
    expect(calcularAntitermico(a('ibuprofeno'), 7, 150)!.bloqueado).toMatch(/6 meses/)
    expect(calcularAntitermico(a('ibuprofeno'), 4.5, 200)!.bloqueado).toMatch(/5 kg/)
    const r = calcularAntitermico(a('dipirona'), 10, 365)!
    expect([r.mgMin, r.mgMax, r.maxDiaMg]).toEqual([100, 160, 640])
  })
  it('dipirona e ibuprofeno bloqueados em < 1 mês', () => {
    expect(calcularAntitermico(a('dipirona'), 3.5, 20)!.bloqueado).toBeTruthy()
    expect(calcularAntitermico(a('ibuprofeno'), 3.5, 20)!.bloqueado).toBeTruthy()
    expect(calcularAntitermico(a('paracetamol'), 3.5, 20)!.bloqueado).toBeUndefined()
  })
})

describe('GAD-7', () => {
  it('faixas', () => {
    expect(classificarGad7(4).faixa).toMatch(/Mínima/)
    expect(classificarGad7(10).faixa).toMatch(/Moderada/)
    expect(classificarGad7(15).faixa).toMatch(/Grave/)
  })
})

describe('bronquiolite (Ministério da Saúde, 2026)', () => {
  const v = new Set<number>()
  it('gravidade pela saturação', () => {
    expect(avaliarBronquiolite(6, 40, 93, 0, v, v)).toEqual({ gravidade: 'leve', taquipneia: false, internar: 'nao', oxigenio: false })
    expect(avaliarBronquiolite(6, 55, 92, 0, v, v)).toEqual({ gravidade: 'moderada', taquipneia: true, internar: 'avaliar', oxigenio: true })
    expect(avaliarBronquiolite(6, undefined, 91, 0, v, v)).toMatchObject({ gravidade: 'moderada', internar: 'sim' })
    expect(avaliarBronquiolite(6, undefined, 89, 0, v, v)).toMatchObject({ gravidade: 'grave', internar: 'sim' })
  })
  it('menor de 2 meses, desidratado ou mamando menos: internar', () => {
    expect(avaliarBronquiolite(1, 50, 97, 0, v, v)).toMatchObject({ gravidade: 'leve', internar: 'sim' })
    expect(BVA_MODERADA[2]).toMatch(/Mamando menos/)
    expect(avaliarBronquiolite(8, 40, 97, 0, new Set([2]), v)?.internar).toBe('sim')
    expect(BVA_OUTROS[0]).toMatch(/Desidratado/)
    expect(avaliarBronquiolite(8, 40, 97, 0, v, new Set([0]))?.internar).toBe('sim')
    expect(avaliarBronquiolite(8, 40, 97, 0, v, new Set([1]))?.internar).toBe('avaliar')
    expect(avaliarBronquiolite(24, 40, 97, 0, v, v)).toBeNull()
  })
  it('taquipneia por idade e alto fluxo por peso', () => {
    expect([1, 2, 11, 12].map(limiteTaquipneia)).toEqual([60, 50, 50, 40])
    expect(altoFluxo(5)).toEqual({ inicial: '10', desmame: '5' })
    expect(altoFluxo(6.5)).toEqual({ inicial: '13', desmame: '6,5' })
    expect(altoFluxo(14)).toEqual({ inicial: '25 a 30', desmame: '15' })
    expect(altoFluxo(0.5)).toBeNull()
  })
})

describe('crupe', () => {
  it('10 kg: dexametasona 6 mg (1,5 mL), adrenalina 5 mL', () => {
    expect(dosesCrupe(10)).toEqual({ dexaMg: 6, dexaMl: 1.5, adrenalinaMl: 5, prednisolonaMg: [10, 20] })
  })
  it('tetos: 10 mg e 5 mL', () => {
    expect(dosesCrupe(25)).toMatchObject({ dexaMg: 10, dexaMl: 2.5, adrenalinaMl: 5 })
    expect(dosesCrupe(8)).toMatchObject({ dexaMg: 4.8, dexaMl: 1.2, adrenalinaMl: 4 })
    expect(dosesCrupe(40)?.prednisolonaMg).toEqual([40, 60])
    expect(dosesCrupe(2)).toBeNull()
  })
})

describe('diarreia: planos A, B e C', () => {
  it('conta os sinais como no cartaz do Ministério', () => {
    expect(planoHidratacao(0, 0)).toEqual({ plano: 'A', duvida: false })
    expect(planoHidratacao(0, 1).plano).toBe('A')
    expect(planoHidratacao(0, 2).plano).toBe('B')
    expect(planoHidratacao(1, 1)).toEqual({ plano: 'C', duvida: false })
    expect(planoHidratacao(1, 0)).toEqual({ plano: 'C', duvida: true })
  })
  it('volumes: 8 kg com 8 meses e 12 kg com 2 anos', () => {
    const a = volumesHidratacao(8, 8, false)!
    expect(a.planoB).toEqual([400, 800])
    expect(a.planoC).toEqual([{ ml: 240, tempo: 'em 1 hora' }, { ml: 560, tempo: 'em 5 horas' }])
    expect([a.manutencaoMl, a.reposicaoMl, a.kclMl, a.ondansetronaMg, a.zincoMg]).toEqual([800, 400, 16, 2, 20])
    const b = volumesHidratacao(12, 30, false)!
    expect(b.planoC).toEqual([{ ml: 360, tempo: 'em 30 minutos' }, { ml: 840, tempo: 'em 2 horas e 30 minutos' }])
    expect([b.manutencaoMl, b.ondansetronaMg]).toEqual([1100, 4])
    expect(volumesHidratacao(12, 12, false)!.planoC[0].tempo).toBe('em 30 minutos')
  })
  it('cardiopata ou recém-nascido: 10 mL/kg; manutenção no máximo 2.000 mL', () => {
    expect(volumesHidratacao(3, 0, true)!.planoC).toEqual([{ ml: 30, tempo: 'e reavaliar antes de repetir' }])
    expect(volumesHidratacao(3, 0, true)!.ondansetronaMg).toBeNull()
    expect(volumesHidratacao(60, 240, false)!.manutencaoMl).toBe(2000)
    expect(volumesHidratacao(1, 0, false)).toBeNull()
  })
})

describe('convulsão', () => {
  it('10 kg e tetos', () => {
    expect(dosesConvulsao(10)).toEqual({ midazolamIvIm: { mg: 2, ml: 0.4 }, midazolamNasal: { mg: 3, ml: 0.6 }, diazepamIv: { mg: 2, ml: 0.4 }, diazepamRetal: [{ mg: 3, ml: 0.6 }, { mg: 5, ml: 1 }], fenitoinaMg: 200, fenobarbitalMg: 200 })
    expect(dosesConvulsao(60)).toMatchObject({ midazolamIvIm: { mg: 10, ml: 2 }, midazolamNasal: { mg: 10, ml: 2 }, diazepamRetal: [{ mg: 18, ml: 3.6 }, { mg: 20, ml: 4 }], fenitoinaMg: 1200 })
    expect(dosesConvulsao(3)?.midazolamIvIm).toEqual({ mg: 0.6, ml: 0.12 })
    expect(dosesConvulsao(2)).toBeNull()
  })
})

describe('icterícia neonatal (SBP, Tabela 9)', () => {
  it('limites da tabela e idade intermediária usa a linha anterior', () => {
    expect(LIMITES_BILIRRUBINA.map((l) => l[2])).toEqual([10, 11.5, 13, 15, 16, 17])
    expect(avaliarIctericia(48, 13, true, false)).toMatchObject({ foto: 13, exsanguineo: 21, conduta: 'fototerapia' })
    expect(avaliarIctericia(48, 12.9, true, false)?.conduta).toBe('observar')
    expect(avaliarIctericia(60, 13, true, false)?.foto).toBe(13)
    expect(avaliarIctericia(72, 13, false, false)).toMatchObject({ foto: 13, exsanguineo: 18, conduta: 'fototerapia' })
  })
  it('fator de risco baixa 2; exsanguíneo e imediata', () => {
    expect(avaliarIctericia(48, 11, true, true)).toMatchObject({ foto: 11, conduta: 'fototerapia' })
    expect(avaliarIctericia(48, 21, true, false)).toMatchObject({ conduta: 'exsanguineo', redosar: '3 a 4' })
    expect(avaliarIctericia(48, 26, true, false)).toMatchObject({ conduta: 'exsanguineo-ja', redosar: '2 a 3' })
    expect(avaliarIctericia(12, 7, true, false)).toMatchObject({ precoce: true, investigar: true, conduta: 'observar' })
    expect(avaliarIctericia(200, 10, true, false)).toBeNull()
  })
})

describe('pneumonia na criança', () => {
  it('respiração rápida por idade e internação', () => {
    expect(avaliarPneumonia(6, 50, 97, 0)).toMatchObject({ rapida: true, conduta: 'casa' })
    expect(avaliarPneumonia(6, 49, 97, 0)?.conduta).toBe('sem-criterio')
    expect(avaliarPneumonia(6, 55, 91, 0)?.conduta).toBe('internar')
    expect(avaliarPneumonia(6, 71, 97, 0)?.conduta).toBe('internar')
    expect(avaliarPneumonia(24, 51, 97, 0)?.conduta).toBe('internar')
    expect(avaliarPneumonia(24, 45, undefined, 0)?.conduta).toBe('casa')
    expect(avaliarPneumonia(1, 60, 98, 0)?.conduta).toBe('internar')
    expect(avaliarPneumonia(24, 30, 98, 1)?.conduta).toBe('internar')
    expect(avaliarPneumonia(60, 45, 98, 0)).toBeNull()
  })
  it('doses de 10 kg', () => {
    expect(dosesPneumonia(10)).toEqual({ amoxicilinaDia: 500, amoxicilina8h: 167, amoxicilina12h: 250, ampicilinaDose: 500, penicilinaDoseUi: 375000, gentamicinaDose: 37.5 })
  })
})

describe('febre sem foco', () => {
  it('conduta por idade', () => {
    expect(febreSemFoco(0, false, false)?.conduta).toBe('internar')
    expect(febreSemFoco(1, false, false)?.conduta).toBe('observar')
    expect(febreSemFoco(1, false, true)?.conduta).toBe('internar')
    expect(febreSemFoco(2, false, true)?.conduta).toBe('oral')
    expect(febreSemFoco(3, true, false)?.conduta).toBe('sepse')
    expect(febreSemFoco(2, false, false)?.exames).toHaveLength(2)
    expect(dosesFebre(5)).toMatchObject({ ceftriaxona: [250, 500], cefotaxima: 750, ampicilina: 1000, aciclovirDose: 50 })
  })
})

describe('reanimação neonatal (SBP, 2026)', () => {
  it('doses do Quadro 8: 2, 3 e 4 kg', () => {
    expect([2, 3, 4].map((p) => reanimacaoRn(p)!.adrenalinaIvMl)).toEqual([0.4, 0.6, 0.8])
    expect([2, 3, 4].map((p) => reanimacaoRn(p)!.adrenalinaTraquealMl)).toEqual([2, 3, 4])
    expect(reanimacaoRn(3)).toMatchObject({ soroMl: 30, canula: '3,5', profundidadeCm: '8,5', mascaraLaringea: true })
    expect(reanimacaoRn(1.8)).toMatchObject({ canula: '3,0', profundidadeCm: '7,5', mascaraLaringea: false })
    expect(reanimacaoRn(3200)).toBeNull()
  })
  it('saturação alvo por minuto', () => {
    expect(alvoSaturacaoRn(60)).toMatch(/sem alvo/)
    expect(alvoSaturacaoRn(120)).toBe('65 a 70%')
    expect(alvoSaturacaoRn(310)).toBe('80 a 85%')
    expect(alvoSaturacaoRn(620)).toBe('85 a 95%')
  })
})

describe('asma na criança', () => {
  it('tetos da prednisolona por idade', () => {
    expect(dosesAsmaCrianca(12, 1)?.prednisolonaMg).toEqual([12, 20])
    expect(dosesAsmaCrianca(18, 4)?.prednisolonaMg).toEqual([18, 30])
    expect(dosesAsmaCrianca(30, 9)?.prednisolonaMg).toEqual([30, 40])
    expect(dosesAsmaCrianca(18, 4)?.prednisolonaMl).toEqual([6, 10])
  })
  it('ipratrópio, magnésio e jatos', () => {
    expect(dosesAsmaCrianca(19.9, 5)?.ipratropioMcg).toBe(250)
    expect(dosesAsmaCrianca(20, 6)).toMatchObject({ ipratropioMcg: 500, magnesioMg: [500, 1500], magnesioMl: [1, 3], salbutamol: '4 a 10 jatos' })
    expect(dosesAsmaCrianca(50, 13)?.magnesioMg).toEqual([1250, 2000])
    expect(dosesAsmaCrianca(70, 20)).toBeNull()
  })
})

describe('infecção urinária na criança', () => {
  it('via e duração', () => {
    expect(condutaItuCrianca(2, false, 0)).toMatchObject({ via: 'venoso', dias: '7 a 10 dias' })
    expect(condutaItuCrianca(10, true, 0)).toEqual({ via: 'oral-febril', dias: '7 a 10 dias', ultrassom: true })
    expect(condutaItuCrianca(60, false, 0)).toEqual({ via: 'oral-afebril', dias: '5 a 7 dias', ultrassom: false })
    expect(condutaItuCrianca(60, true, 1)?.via).toBe('venoso')
  })
  it('doses de 10 kg e tetos', () => {
    expect(dosesItuCrianca(10)).toEqual({ cefuroxima12h: 150, amoxiClav8h: 167, cefalexina6h: [125, 250], trimetoprima12h: [40, 60], ceftriaxonaDia: 500, cefotaxima8h: 500 })
    expect(dosesItuCrianca(60)).toMatchObject({ cefuroxima12h: 500, amoxiClav8h: 500, cefalexina6h: [500, 500], trimetoprima12h: [160, 160], ceftriaxonaDia: 2000 })
  })
})

describe('doença falciforme', () => {
  it('doses de 20 kg e tetos de 80 kg', () => {
    expect(dosesFalciforme(20)).toEqual({ dipirona: [300, 500], ibuprofeno: 200, morfina: [1, 2], ceftriaxonaDia: [1000, 1500], expansor: [200, 300], hemacias: 200 })
    expect(dosesFalciforme(80)).toMatchObject({ dipirona: [1000, 2000], ibuprofeno: 400, morfina: [4, 8], ceftriaxonaDia: [4000, 4000] })
  })
})
