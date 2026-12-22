import { describe, expect, it } from 'vitest'
import { adjuvantesFibrinolise, alteplaseIam, BRADICARDIA, ccpVarfarina, ccpXa, CRISE_ADRENAL, doseTenecteplase, dosesAtropinaAteMaximo, escoreIch, faixaDopamina, furosemidaUsuario, glasgowBlatchford, hidratacaoDengue, hipernatremia, mascc, planoKcl, rifampicinaHib, rifampicinaMeningococo, terlipressina, vancomicinaNf, volumeAbc2, wfns, antibioticoFraturaExposta, cha2ds2va, criteriosHunter, dantroleno, dosesDoac, enoxaparinaScassst, esmolol, hnfScassst, riscoScassst, twist, profilaxiaRaiva, soroAntirrabico, profilaxiaTetano, ampolasOfidico, ANTIVENENO_ESCORPIAO, ESCORPIAO_MAX_AMPOLAS, doseParacetamolIngerida, linhaNomogramaParacetamol, acetilcisteinaIv, atropinaDobrando, atropinaManutencao, atropinaPediatrica, naloxonaPediatrica, naloxonaInfusaoMlH, flumazenilPediatrico, glicoseIvHipoglicemia, doseGlucagon, glicoseOralHipoglicemia, pressaoArterialMedia, nitroprussiatoFaixa, esmololCrise, avaliarEhh, planoEhh, prednisolonaCriseAsmaCrianca, antibioticoDpoc, calcioCorrigido, manutencaoGluconato, gravidadeHipercalcemia, doseZoledronato, magnesioMaxDiaG, basalBolus, insulinaCorrecao, nphCorticoide, BISAP_UREIA_MG_DL, bisap, hidratacaoPancreatite, grauTokyo, albuminaPbe, albuminaParacentese, oakland, alvarado, morfinaColica, amoxicilinaLeptoCrianca, grauPeDiabetico, prednisonaLoxosceles, tamanhoPneumotorax, doseHemocomponentes, amoxicilinaOma, alternativasOma, clorpromazinaEnxaqueca, gravidadeCadPediatrica, planoCadPediatrica, potassioCadPediatrica } from './urgencias'

describe('bradicardia (SBC 2019)', () => {
  it('atropina 0,5 mg até 3 mg = 6 doses', () => {
    expect(BRADICARDIA.atropina.doseMg).toBe(0.5)
    expect(dosesAtropinaAteMaximo()).toBe(6)
  })
  it('dopamina 2 a 20 mcg/kg/min vira mcg/min pelo peso', () => {
    expect(faixaDopamina(70)).toEqual({ min: 140, max: 1400 })
    expect(faixaDopamina(undefined)).toBeNull()
  })
})

describe('edema agudo de pulmão (SBC IC 2026)', () => {
  it('quem já usa furosemida: 1 a 2 vezes a dose oral', () => {
    expect(furosemidaUsuario(80)).toEqual({ min: 80, max: 160 })
    expect(furosemidaUsuario(0)).toBeNull()
  })
})

describe('crise adrenal', () => {
  it('hidrocortisona 100 mg em bolus e 100 a 200 mg/dia em 4 tomadas', () => {
    expect(CRISE_ADRENAL.hidrocortisonaBolusMg).toBe(100)
    expect(CRISE_ADRENAL.manutencaoMgDia / CRISE_ADRENAL.tomadasPorDia).toBe(50)
  })
})

describe('meningite: quimioprofilaxia (MS NT 154/2024)', () => {
  it('meningococo: 10 mg/kg (máx. 600) 12/12h por 2 dias; < 1 mês 5 mg/kg', () => {
    expect(rifampicinaMeningococo(70, 'adulto')).toEqual({ mgDose: 600, intervaloHoras: 12, dias: 2 })
    expect(rifampicinaMeningococo(20, 'ate17')?.mgDose).toBe(200)
    expect(rifampicinaMeningococo(3, 'menor1mes')?.mgDose).toBe(15)
  })
  it('Hib: adulto 600 mg/dia; 1 mês a 17 anos 20 mg/kg (máx. 600); < 1 mês 10 mg/kg; 4 dias', () => {
    expect(rifampicinaHib(undefined, 'adulto')).toEqual({ mgDose: 600, intervaloHoras: 24, dias: 4 })
    expect(rifampicinaHib(20, 'ate17')?.mgDose).toBe(400)
    expect(rifampicinaHib(40, 'ate17')?.mgDose).toBe(600)
    expect(rifampicinaHib(3, 'menor1mes')?.mgDose).toBe(30)
  })
})


describe('IAM com supra: fibrinólise (SOCESP 2024)', () => {
  it('tenecteplase por faixa de peso', () => {
    expect(doseTenecteplase(55, false)?.mg).toBe(30)
    expect(doseTenecteplase(65, false)?.mg).toBe(35)
    expect(doseTenecteplase(75, false)).toEqual({ base: 40, mg: 40, ml: 8 })
    expect(doseTenecteplase(85, false)?.mg).toBe(45)
    expect(doseTenecteplase(95, false)?.mg).toBe(50)
  })
  it('a partir de 75 anos, metade da dose', () => {
    expect(doseTenecteplase(75, true)).toEqual({ base: 40, mg: 20, ml: 4 })
  })
  it('adjuvantes: <75 anos com bolus EV e teto de 100 mg; ≥75 sem bolus e teto de 75 mg', () => {
    expect(adjuvantesFibrinolise(120, false)).toEqual({ aasMg: 200, clopidogrelMg: 300, enoxaparinaBolusEvMg: 30, enoxaparinaScMg: 100 })
    expect(adjuvantesFibrinolise(120, true)).toEqual({ aasMg: 200, clopidogrelMg: 75, enoxaparinaBolusEvMg: 0, enoxaparinaScMg: 75 })
    expect(adjuvantesFibrinolise(60, true)?.enoxaparinaScMg).toBe(45)
  })
  it('alteplase acelerada não passa de 100 mg', () => {
    expect(alteplaseIam(80)).toEqual({ bolus: 15, fase1: 50, fase2: 35, total: 100 })
    expect(alteplaseIam(50)).toEqual({ bolus: 15, fase1: 37.5, fase2: 25, total: 77.5 })
  })
})

describe('hipocalemia: KCl (Einstein 2024; HC-FMRP-USP)', () => {
  it('periférica: até 10 mEq/h e 50 mEq/L', () => {
    expect(planoKcl(20, 'periferica')).toEqual({ ampolas: 0.8, mlKcl: 8, horasMin: 2, volumeMinMl: 400 })
  })
  it('central: até 20 mEq/h e 100 mEq/L', () => {
    expect(planoKcl(40, 'central')).toEqual({ ampolas: 1.6, mlKcl: 16, horasMin: 2, volumeMinMl: 400 })
  })
})

describe('hipernatremia', () => {
  it('déficit de água livre e queda por litro de SG 5%', () => {
    const r = hipernatremia(160, 70, false, false)!
    expect(r.act).toBeCloseTo(42)
    expect(r.deficitL).toBeCloseTo(6)
    expect(r.quedaPorLitroSg5).toBeCloseTo(160 / 43)
    expect(r.meta24h).toBe(150)
  })
  it('fora da faixa: sem cálculo', () => {
    expect(hipernatremia(140, 70, false, false)).toBeNull()
  })
})

describe('Glasgow-Blatchford (ureia em mg/dL convertida para mmol/L)', () => {
  const base = { ureiaMgDl: 30, hb: 14, mulher: false, pas: 120, fc100: false, melena: false, sincope: false, hepatopatia: false, ic: false }
  it('tudo normal = 0', () => expect(glasgowBlatchford(base)).toBe(0))
  it('ureia: 39 mg/dL ≈ 6,5 mmol/L = 2; 48 = 3; 60 = 4; 150 = 6', () => {
    expect(glasgowBlatchford({ ...base, ureiaMgDl: 39.1 })).toBe(2)
    expect(glasgowBlatchford({ ...base, ureiaMgDl: 48.1 })).toBe(3)
    expect(glasgowBlatchford({ ...base, ureiaMgDl: 60.1 })).toBe(4)
    expect(glasgowBlatchford({ ...base, ureiaMgDl: 150.2 })).toBe(6)
  })
  it('hemoglobina por sexo e PAS', () => {
    expect(glasgowBlatchford({ ...base, hb: 12.5 })).toBe(1)
    expect(glasgowBlatchford({ ...base, hb: 11 })).toBe(3)
    expect(glasgowBlatchford({ ...base, hb: 11, mulher: true })).toBe(1)
    expect(glasgowBlatchford({ ...base, hb: 9, mulher: true })).toBe(6)
    expect(glasgowBlatchford({ ...base, pas: 105 })).toBe(1)
    expect(glasgowBlatchford({ ...base, pas: 95 })).toBe(2)
    expect(glasgowBlatchford({ ...base, pas: 85 })).toBe(3)
  })
  it('máximo = 23', () => {
    expect(glasgowBlatchford({ ureiaMgDl: 200, hb: 8, mulher: false, pas: 80, fc100: true, melena: true, sincope: true, hepatopatia: true, ic: true })).toBe(23)
  })
})

describe('terlipressina (bula)', () => {
  it('manutenção por peso', () => {
    expect(terlipressina(50)!.manutencaoMg).toBe(1)
    expect(terlipressina(70)!.manutencaoMg).toBe(1.5)
    expect(terlipressina(71)!.manutencaoMg).toBe(2)
    expect(terlipressina(70)!.maxDiaMg).toEqual({ min: 8.4, max: 10.5 })
    expect(terlipressina(80)!.totalDia4hMg).toBe(12)
  })
})

describe('MASCC', () => {
  it('máximo 26; sem sintomas escolhidos não calcula', () => {
    expect(mascc(0, new Set([0, 1, 2, 3, 4, 5]))).toBe(26)
    expect(mascc(2, new Set())).toBe(0)
    expect(mascc(null, new Set([0]))).toBeNull()
  })
})

describe('dengue C/D (MS 2024)', () => {
  it('70 kg', () => {
    const r = hidratacaoDengue(70)!
    expect(r.c1aHoraMl).toBe(700)
    expect(r.cFaseMaxMl).toBe(1400)
    expect(r.manut6hMl).toBe(1750)
    expect(r.manut6hMlH).toBe(292)
    expect(r.manut8hMlH).toBe(219)
    expect(r.dBolusMl).toBe(1400)
    expect(r.albuminaG).toEqual({ min: 35, max: 70 })
    expect(r.crioUnidades).toEqual({ min: 7, max: 14 })
  })
})

describe('hemorragia intraparenquimatosa', () => {
  it('ABC/2', () => expect(volumeAbc2(4, 3, 5)).toBe(30))
  it('escore ICH', () => {
    expect(escoreIch({ gcs: 15, volumeMl: 10, intraventricular: false, infratentorial: false, idade80: false })).toBe(0)
    expect(escoreIch({ gcs: 4, volumeMl: 30, intraventricular: true, infratentorial: true, idade80: true })).toBe(6)
    expect(escoreIch({ gcs: 12, volumeMl: 29.9, intraventricular: true, infratentorial: false, idade80: false })).toBe(2)
    expect(escoreIch({ gcs: 2, volumeMl: 10, intraventricular: false, infratentorial: false, idade80: false })).toBeNull()
  })
  it('CCP pelo INR (25/35/50 UI/kg; teto 5.000 UI)', () => {
    expect(ccpVarfarina(70, 2.5)).toEqual({ uiKg: 25, ui: 1750 })
    expect(ccpVarfarina(70, 4)).toEqual({ uiKg: 35, ui: 2450 })
    expect(ccpVarfarina(70, 6)).toEqual({ uiKg: 50, ui: 3500 })
    expect(ccpVarfarina(120, 8)).toEqual({ uiKg: 50, ui: 5000 })
    expect(ccpVarfarina(70, 1.5)).toBeNull()
    expect(ccpXa(80)).toEqual({ uiKg: 50, ui: 4000 })
  })
})

describe('vancomicina na NF e WFNS', () => {
  it('vancomicina 70 kg e teto', () => {
    expect(vancomicinaNf(70)).toEqual({ ataqueMg: { min: 1400, max: 1750 }, manutencaoMg: { min: 1050, max: 1400 } })
    expect(vancomicinaNf(150)).toEqual({ ataqueMg: { min: 3000, max: 3000 }, manutencaoMg: { min: 2000, max: 2000 } })
  })
  it('WFNS', () => {
    expect(wfns(15, false)).toBe(1)
    expect(wfns(15, true)).toBeNull()
    expect(wfns(14, false)).toBe(2)
    expect(wfns(13, true)).toBe(3)
    expect(wfns(7, false)).toBe(4)
    expect(wfns(6, true)).toBe(5)
  })
})

describe('IAM sem supra', () => {
  it('risco pelo critério mais grave', () => {
    expect(riscoScassst(1, 1, 1)).toBe('muito-alto')
    expect(riscoScassst(0, 2, 0)).toBe('alto')
    expect(riscoScassst(0, 0, 1)).toBe('intermediario')
    expect(riscoScassst(0, 0, 0)).toBe('baixo')
  })
  it('enoxaparina por idade, peso e ClCr', () => {
    expect(enoxaparinaScassst(80, false, 90)).toEqual({ usarHnf: false, mg: 80, intervalo: '12/12h' })
    expect(enoxaparinaScassst(80, true, 90)).toEqual({ usarHnf: false, mg: 60, intervalo: '12/12h' })
    expect(enoxaparinaScassst(80, true, 25)).toEqual({ usarHnf: false, mg: 80, intervalo: '24/24h' })
    expect(enoxaparinaScassst(80, false, 10)).toEqual({ usarHnf: true })
    expect(enoxaparinaScassst(170, false, undefined)).toEqual({ usarHnf: false, mg: 150, intervalo: '12/12h' })
  })
  it('HNF com tetos', () => {
    expect(hnfScassst(70)).toEqual({ bolusUi: { min: 4000, max: 4000 }, infusaoUiH: 840 })
    expect(hnfScassst(50)).toEqual({ bolusUi: { min: 3000, max: 3500 }, infusaoUiH: 600 })
  })
})

describe('fibrilação atrial (SBC/SOBRAC 2025)', () => {
  it('CHA2DS2-VA sem sexo; máximo 8', () => {
    expect(cha2ds2va({ ic: false, has: false, idade: 0, dm: false, avc: false, vascular: false })).toBe(0)
    expect(cha2ds2va({ ic: true, has: true, idade: 2, dm: true, avc: true, vascular: true })).toBe(8)
    expect(cha2ds2va({ ic: false, has: true, idade: 1, dm: false, avc: false, vascular: false })).toBe(2)
  })
  it('doses de ACOD', () => {
    expect(dosesDoac({ idade: 82, pesoKg: 58, creatinina: 1.0, clcr: 40 })).toEqual({ apixabana: '2,5 mg 12/12h', rivaroxabana: '15 mg 1x/dia', edoxabana: '30 mg 1x/dia', dabigatrana: '110 mg 12/12h' })
    expect(dosesDoac({ idade: 82, pesoKg: 70, creatinina: 1.0, clcr: 60 })).toEqual({ apixabana: '5 mg 12/12h', rivaroxabana: '20 mg 1x/dia', edoxabana: '60 mg 1x/dia', dabigatrana: '110 mg 12/12h' })
    expect(dosesDoac({ idade: 60, pesoKg: 70, creatinina: 1.0, clcr: 50 }).edoxabana).toBe('30 mg 1x/dia')
    expect(dosesDoac({ idade: 60 }).apixabana).toBeNull()
  })
  it('esmolol 70 kg', () => expect(esmolol(70)).toEqual({ bolusMg: 35, infusaoMgH: { min: 42, max: 168 } }))
})

describe('fratura exposta, TWIST, Hunter, dantroleno', () => {
  it('cefazolina 2 g até 120 kg; 3 g acima; gentamicina 3 mg/kg', () => {
    expect(antibioticoFraturaExposta(80)).toEqual({ cefazolinaG: 2, gentamicinaMg: 240 })
    expect(antibioticoFraturaExposta(130)).toEqual({ cefazolinaG: 3, gentamicinaMg: 390 })
  })
  it('TWIST', () => {
    expect(twist(new Set([2, 3]))).toEqual({ pontos: 2, risco: 'baixo' })
    expect(twist(new Set([0, 2]))).toEqual({ pontos: 3, risco: 'intermediario' })
    expect(twist(new Set([0, 1, 4]))).toEqual({ pontos: 5, risco: 'alto' })
    expect(twist(new Set([0, 1, 2, 3, 4])).pontos).toBe(7)
  })
  const nada = { clonusEspontaneo: false, clonusInduzivel: false, clonusOcular: false, agitacao: false, diaforese: false, tremor: false, hiperreflexia: false, hipertonia: false, temperaturaAcima38: false }
  it('Hunter', () => {
    expect(criteriosHunter(nada)).toBe(false)
    expect(criteriosHunter({ ...nada, clonusEspontaneo: true })).toBe(true)
    expect(criteriosHunter({ ...nada, clonusInduzivel: true })).toBe(false)
    expect(criteriosHunter({ ...nada, clonusInduzivel: true, diaforese: true })).toBe(true)
    expect(criteriosHunter({ ...nada, tremor: true, hiperreflexia: true })).toBe(true)
    expect(criteriosHunter({ ...nada, hipertonia: true, temperaturaAcima38: true })).toBe(false)
    expect(criteriosHunter({ ...nada, hipertonia: true, temperaturaAcima38: true, clonusOcular: true })).toBe(true)
  })
  it('dantroleno 1–2 mg/kg', () => expect(dantroleno(70)).toEqual({ min: 70, max: 140 }))
})

describe('raiva: profilaxia pós-exposição (NT 8/2022 e 134/2022)', () => {
  it('cão ou gato observável: observar 10 dias sem iniciar, mesmo no acidente grave', () => {
    const c = profilaxiaRaiva('cao-gato-observavel', 'grave')
    expect(c.vacina).toBe(false)
    expect(c.soro).toBe(false)
    expect(c.observar).toBe(true)
    expect(c.seAnimalAdoecer).toEqual({ vacina: true, soro: true })
    expect(profilaxiaRaiva('cao-gato-observavel', 'leve').seAnimalAdoecer).toEqual({ vacina: true, soro: false })
  })
  it('cão ou gato suspeito ou não observável: leve vacina, grave soro + vacina', () => {
    expect(profilaxiaRaiva('cao-gato-risco', 'leve')).toMatchObject({ vacina: true, soro: false })
    expect(profilaxiaRaiva('cao-gato-risco', 'grave')).toMatchObject({ vacina: true, soro: true })
  })
  it('morcego e silvestre: sempre soro + vacina; roedor e contato indireto: nada', () => {
    expect(profilaxiaRaiva('silvestre', 'leve')).toMatchObject({ vacina: true, soro: true })
    expect(profilaxiaRaiva('roedor', 'grave')).toMatchObject({ vacina: false, soro: false, observar: false })
    expect(profilaxiaRaiva('cao-gato-risco', 'indireto')).toMatchObject({ vacina: false, soro: false })
    expect(profilaxiaRaiva('producao', 'leve')).toMatchObject({ vacina: true, soro: false })
    expect(profilaxiaRaiva('producao', 'grave')).toMatchObject({ vacina: true, soro: true })
    expect(profilaxiaRaiva('producao', 'indireto')).toMatchObject({ vacina: false, soro: false })
  })
  it('SAR 40 UI/kg a 200 UI/mL e IGHAR 20 UI/kg a 150 UI/mL (exemplos da NT 8/2022)', () => {
    expect(soroAntirrabico(10)).toEqual({ sarUi: 400, sarMl: 2, igharUi: 200, igharMl: 1.3 })
    expect(soroAntirrabico(50)).toEqual({ sarUi: 2000, sarMl: 10, igharUi: 1000, igharMl: 6.7 })
    expect(soroAntirrabico(100)?.sarMl).toBe(20)
    expect(soroAntirrabico(0)).toBeNull()
  })
})

describe('tétano após ferimento (Guia de Vigilância em Saúde)', () => {
  it('incerta ou menos de 3 doses: esquema; soro só no alto risco', () => {
    expect(profilaxiaTetano('incerta', false, false, false)).toEqual({ vacina: 'esquema', passiva: false })
    expect(profilaxiaTetano('incerta', true, false, false)).toEqual({ vacina: 'esquema', passiva: true })
  })
  it('última dose há menos de 5 anos: nada', () => {
    expect(profilaxiaTetano('menos5', true, true, true)).toEqual({ vacina: 'nenhuma', passiva: false })
  })
  it('5 a 10 anos: reforço só no alto risco; soro se imunodeprimido, desnutrido grave ou idoso', () => {
    expect(profilaxiaTetano('5a10', false, true, true)).toEqual({ vacina: 'nenhuma', passiva: false })
    expect(profilaxiaTetano('5a10', true, false, true)).toEqual({ vacina: 'reforco', passiva: false })
    expect(profilaxiaTetano('5a10', true, true, false)).toEqual({ vacina: 'reforco', passiva: true })
  })
  it('10 anos ou mais: reforço; soro no alto risco com situação especial', () => {
    expect(profilaxiaTetano('mais10', false, true, true)).toEqual({ vacina: 'reforco', passiva: false })
    expect(profilaxiaTetano('mais10', true, false, false)).toEqual({ vacina: 'reforco', passiva: false })
    expect(profilaxiaTetano('mais10', true, false, true)).toEqual({ vacina: 'reforco', passiva: true })
  })
})

describe('acidentes por animais peçonhentos (PCDT 2025)', () => {
  it('frascos de antiveneno ofídico por tipo e gravidade', () => {
    expect(ampolasOfidico('botropico', 'leve')).toBe(3)
    expect(ampolasOfidico('botropico', 'grave')).toBe(12)
    expect(ampolasOfidico('laquetico', 'leve')).toBeNull()
    expect(ampolasOfidico('laquetico', 'grave')).toBe(20)
    expect(ampolasOfidico('crotalico', 'moderado')).toBe(10)
    expect(ampolasOfidico('elapidico', 'leve')).toBe(0)
    expect(ampolasOfidico('elapidico', 'grave')).toBe(10)
  })
  it('escorpião: leve sem soro, moderado 3, grave 6, máximo 6', () => {
    expect(ANTIVENENO_ESCORPIAO).toEqual({ leve: 0, moderado: 3, grave: 6 })
    expect(ESCORPIAO_MAX_AMPOLAS).toBe(6)
  })
})

describe('intoxicação por paracetamol', () => {
  it('dose ingerida: tóxica a partir de 150 mg/kg', () => {
    expect(doseParacetamolIngerida(70, 10)).toEqual({ mgKg: 142.9, toxica: false })
    expect(doseParacetamolIngerida(60, 10)).toEqual({ mgKg: 166.7, toxica: true })
    expect(doseParacetamolIngerida(undefined, 10)).toBeNull()
  })
  it('linha do nomograma: 150 às 4 h, 75 às 8 h, 4,7 às 24 h', () => {
    expect(linhaNomogramaParacetamol(4)).toBe(150)
    expect(linhaNomogramaParacetamol(8)).toBe(75)
    expect(linhaNomogramaParacetamol(24)).toBe(4.7)
    expect(linhaNomogramaParacetamol(3)).toBeNull()
  })
  it('acetilcisteína IV 150/50/100 mg/kg com diluente pela faixa de peso da bula', () => {
    const a = acetilcisteinaIv(70)!
    expect(a.map((e) => e.mg)).toEqual([10500, 3500, 7000])
    expect(a.map((e) => e.diluenteMl)).toEqual([200, 500, 1000])
    expect(a[0].mlSolucao).toBe(105)
    expect(acetilcisteinaIv(30)!.map((e) => e.diluenteMl)).toEqual([100, 250, 500])
    expect(acetilcisteinaIv(15)!.map((e) => e.diluenteMl)).toEqual([45, 105, 210])
    expect(acetilcisteinaIv(40)![0].diluenteMl).toBe(200)
  })
})

describe('organofosforados e carbamatos (Conitec 2018)', () => {
  it('atropina dobrando a cada 5 minutos', () => {
    const a = atropinaDobrando(2, 4)!
    expect(a.map((x) => x.doseMg)).toEqual([2, 4, 8, 16])
    expect(a.map((x) => x.minuto)).toEqual([0, 5, 10, 15])
    expect(a[3].acumuladoMg).toBe(30)
    expect(atropinaDobrando(0)).toBeNull()
  })
  it('manutenção de 10 a 20% do total por hora e dose pediátrica 0,01–0,06 mg/kg', () => {
    expect(atropinaManutencao(30)).toEqual({ minMgH: 3, maxMgH: 6 })
    expect(atropinaPediatrica(20)).toEqual({ minMg: 0.2, maxMg: 1.2 })
  })
})

describe('antídotos: naloxona e flumazenil (bulas)', () => {
  it('naloxona pediátrica 0,1 mg/kg até 20 kg; 2 mg acima', () => {
    expect(naloxonaPediatrica(12)).toBe(1.2)
    expect(naloxonaPediatrica(20)).toBe(2)
    expect(naloxonaPediatrica(30)).toBe(2)
  })
  it('naloxona em infusão a 0,004 mg/mL', () => {
    expect(naloxonaInfusaoMlH(0.4)).toBe(100)
    expect(naloxonaInfusaoMlH(0)).toBeNull()
  })
  it('flumazenil pediátrico: 0,01 mg/kg até 0,2 mg; total até 0,05 mg/kg ou 1 mg', () => {
    expect(flumazenilPediatrico(10)).toEqual({ doseMg: 0.1, totalMaxMg: 0.5 })
    expect(flumazenilPediatrico(40)).toEqual({ doseMg: 0.2, totalMaxMg: 1 })
  })
})

describe('hipoglicemia (SBD 2026)', () => {
  it('glicose IV = (100 − glicemia) × 0,2 g, mínimo 10 g', () => {
    expect(glicoseIvHipoglicemia(40)).toEqual({ nivel: 2, gramas: 12, mlGlicose50: 24, mlGlicose25: 48 })
    expect(glicoseIvHipoglicemia(60)).toEqual({ nivel: 1, gramas: 10, mlGlicose50: 20, mlGlicose25: 40 })
    expect(glicoseIvHipoglicemia(0)?.gramas).toBe(20)
    expect(glicoseIvHipoglicemia(70)).toBeNull()
  })
  it('glucagon 0,5 mg abaixo de 25 kg e 1 mg a partir de 25 kg; oral 0,3 g/kg até 30 g', () => {
    expect(doseGlucagon(20)).toBe(0.5)
    expect(doseGlucagon(25)).toBe(1)
    expect(glicoseOralHipoglicemia(20)).toBe(6)
    expect(glicoseOralHipoglicemia(70)).toBe(21)
    expect(glicoseOralHipoglicemia(120)).toBe(30)
  })
})

describe('crise hipertensiva (Diretriz HA 2025)', () => {
  it('PAM e queda máxima de 25% na 1ª hora', () => {
    expect(pressaoArterialMedia(220, 130)).toEqual({ pam: 160, pamMinima1h: 120 })
    expect(pressaoArterialMedia(120, 130)).toBeNull()
  })
  it('nitroprussiato 0,25–10 mcg/kg/min e esmolol pelo peso', () => {
    expect(nitroprussiatoFaixa(80)).toEqual({ minMcgMin: 20, maxMcgMin: 800 })
    expect(esmololCrise(80)).toEqual({ ataqueMg: 40, inicioMgH: { min: 120, max: 240 }, maximoMgH: 1440 })
  })
})

describe('estado hiperglicêmico hiperosmolar (SBD)', () => {
  it('osmolalidade efetiva, sódio corrigido e critérios', () => {
    expect(avaliarEhh(140, 900)).toEqual({ osmEfetiva: 330, naCorrigido: 159.2, fator: 2.4, criterios: true })
    expect(avaliarEhh(135, 300)).toEqual({ osmEfetiva: 287, naCorrigido: 138.2, fator: 1.6, criterios: false })
  })
  it('soro 15–20 mL/kg na 1ª hora; insulina 0,05 U/kg/h só com K acima de 3,3', () => {
    const p = planoEhh(70, 4)!
    expect(p.soroPrimeiraHoraMl).toEqual({ min: 1050, max: 1400 })
    expect(p.soroDepoisMlH).toEqual({ min: 700, max: 980 })
    expect(p.insulinaUH).toBe(3.5)
    expect(p.reporK).toBe(true)
    expect(planoEhh(70, 3.3)!.insulinaUH).toBeNull()
    expect(planoEhh(70, 5.5)!.reporK).toBe(false)
  })
})

describe('asma e DPOC', () => {
  it('prednisolona na criança: 1–2 mg/kg, máximo 40 mg', () => {
    expect(prednisolonaCriseAsmaCrianca(15)).toEqual({ minMg: 15, maxMg: 30 })
    expect(prednisolonaCriseAsmaCrianca(30)).toEqual({ minMg: 30, maxMg: 40 })
  })
  it('antibiótico na DPOC: 3 sintomas cardinais, 2 com purulência ou ventilação', () => {
    expect(antibioticoDpoc(true, true, true, false)).toBe(true)
    expect(antibioticoDpoc(true, false, true, false)).toBe(true)
    expect(antibioticoDpoc(true, true, false, false)).toBe(false)
    expect(antibioticoDpoc(false, false, false, true)).toBe(true)
  })
})

describe('cálcio e magnésio', () => {
  it('cálcio corrigido pela albumina', () => {
    expect(calcioCorrigido(7, 2)).toBe(8.6)
    expect(calcioCorrigido(13, 4)).toBe(13)
    expect(calcioCorrigido(9, undefined)).toBe(9)
  })
  it('gluconato de manutenção 0,5–1,5 mg/kg/h a 9,4 mg/mL', () => {
    expect(manutencaoGluconato(70)).toEqual({ minMgH: 35, maxMgH: 105, minMlH: 3.7, maxMlH: 11.2 })
  })
  it('gravidade da hipercalcemia e zoledronato pela função renal', () => {
    expect(gravidadeHipercalcemia(11)).toBe('leve')
    expect(gravidadeHipercalcemia(12.5)).toBe('moderada')
    expect(gravidadeHipercalcemia(14)).toBe('grave')
    expect(gravidadeHipercalcemia(10)).toBeNull()
    expect(doseZoledronato(80)).toBe(4)
    expect(doseZoledronato(55)).toBe(3.5)
    expect(doseZoledronato(45)).toBe(3.3)
    expect(doseZoledronato(35)).toBe(3)
    expect(doseZoledronato(20)).toBe(0)
  })
  it('magnésio: máximo de 6 g/dia, 3 g com ClCr abaixo de 30', () => {
    expect(magnesioMaxDiaG(80)).toBe(6)
    expect(magnesioMaxDiaG(25)).toBe(3)
  })
})

describe('insulina no internado (SBD 2026)', () => {
  it('basal-bolus: 50% basal e 50% dividido nas 3 refeições', () => {
    expect(basalBolus(80, 0.4)).toEqual({ total: 32, basal: 16, prandialPorRefeicao: 5 })
    expect(basalBolus(80, 0.8)).toBeNull()
  })
  it('escala de correção por perfil', () => {
    expect(insulinaCorrecao(130, 'usual')).toBe(0)
    expect(insulinaCorrecao(200, 'sensivel')).toBe(1)
    expect(insulinaCorrecao(250, 'usual')).toBe(3)
    expect(insulinaCorrecao(350, 'resistente')).toBe(12)
    expect(insulinaCorrecao(500, 'usual')).toBe(8)
  })
  it('NPH no corticoide: 0,1 U/kg por 10 mg de prednisona, até 0,4', () => {
    expect(nphCorticoide(70, 20)).toEqual({ uKg: 0.2, unidades: 14 })
    expect(nphCorticoide(70, 60)).toEqual({ uKg: 0.4, unidades: 28 })
    expect(nphCorticoide(70, 5)).toBeNull()
  })
})

describe('abdome', () => {
  it('BISAP: ureia equivalente a BUN 25 e corte de 3 pontos', () => {
    expect(BISAP_UREIA_MG_DL).toBe(53.5)
    expect(bisap(new Set([0, 1]))).toEqual({ pontos: 2, alto: false })
    expect(bisap(new Set([0, 2, 4]))).toEqual({ pontos: 3, alto: true })
  })
  it('hidratação na pancreatite: 10 mL/kg e 1,5 mL/kg/h', () => {
    expect(hidratacaoPancreatite(70)).toEqual({ bolusMl: 700, mlH: 105 })
  })
  it('Tokyo 2018: colecistite grau II com 1 critério, colangite com 2', () => {
    expect(grauTokyo('colecistite', false, 1)).toBe(2)
    expect(grauTokyo('colangite', false, 1)).toBe(1)
    expect(grauTokyo('colangite', false, 2)).toBe(2)
    expect(grauTokyo('colecistite', true, 0)).toBe(3)
  })
  it('albumina na PBE e na paracentese', () => {
    expect(albuminaPbe(70)).toEqual({ dia1G: 105, dia3G: 70 })
    expect(albuminaParacentese(4)).toEqual({ indicada: false, minG: 0, maxG: 0 })
    expect(albuminaParacentese(8)).toEqual({ indicada: true, minG: 48, maxG: 64 })
  })
  it('Oakland: exemplo de baixo e alto risco', () => {
    expect(oakland({ idade: 30, masculino: false, hdbPrevia: false, sangueToque: false, fc: 65, pas: 165, hb: 16.5 })).toEqual({ pontos: 0, altaPrecoce: true })
    expect(oakland({ idade: 75, masculino: true, hdbPrevia: true, sangueToque: true, fc: 115, pas: 85, hb: 6.5 })).toEqual({ pontos: 35, altaPrecoce: false })
    expect(oakland({ idade: 50, masculino: true, hdbPrevia: false, sangueToque: true, fc: 80, pas: 135, hb: 13.5 }).pontos).toBe(10)
  })
  it('Alvarado', () => {
    expect(alvarado(new Set([0, 1, 2, 3, 4, 5, 6, 7]))).toEqual({ pontos: 10, faixa: 'muito-provavel' })
    expect(alvarado(new Set([3, 6, 7]))).toEqual({ pontos: 5, faixa: 'possivel' })
    expect(alvarado(new Set([1]))).toEqual({ pontos: 1, faixa: 'improvavel' })
  })
  it('morfina 0,1 mg/kg', () => {
    expect(morfinaColica(70)).toBe(7)
  })
})

describe('infecções e trauma', () => {
  it('amoxicilina na leptospirose da criança: 50 mg/kg/dia de 8/8h, até 500 mg', () => {
    expect(amoxicilinaLeptoCrianca(15)).toBe(250)
    expect(amoxicilinaLeptoCrianca(40)).toBe(500)
  })
  it('pé diabético IWGDF', () => {
    expect(grauPeDiabetico(1, false, false, 0)).toBe(1)
    expect(grauPeDiabetico(2, false, false, 0)).toBe(2)
    expect(grauPeDiabetico(2, true, false, 1)).toBe(3)
    expect(grauPeDiabetico(0, false, true, 0)).toBe(3)
    expect(grauPeDiabetico(3, false, false, 2)).toBe(4)
  })
  it('prednisona no loxoscelismo', () => {
    expect(prednisonaLoxosceles(undefined, false)).toBe(40)
    expect(prednisonaLoxosceles(20, true)).toBe(20)
    expect(prednisonaLoxosceles(55, true)).toBe(40)
  })
  it('tamanho do pneumotórax pelo exemplo do Manual MSD (10 e 5 cm = 87,5%)', () => {
    expect(tamanhoPneumotorax(5, 10)).toBe(87.5)
    expect(tamanhoPneumotorax(10, 10)).toBeNull()
  })
  it('doses de hemocomponentes no adulto', () => {
    expect(doseHemocomponentes(70, false)).toEqual({ crianca: false, plasmaMl: { min: 1050, max: 1400 }, crio: { unidades: { min: 7, max: 14 }, ml: null } })
  })
  it('doses de hemocomponentes na criança', () => {
    const d = doseHemocomponentes(20, true)
    expect(d).toMatchObject({ hemaciasMl: { min: 200, max: 300 }, plaquetasMl: { min: 100, max: 200 }, plaquetasMaxUnidade: 0.5, plasmaMl: { min: 200, max: 300 }, plasmaSangramentoMl: 400, crio: { unidades: { min: 2, max: 4 } } })
    expect(doseHemocomponentes(60, true)).toMatchObject({ plaquetasMaxUnidade: 1, plasmaSangramentoMl: 1000 })
    expect(doseHemocomponentes(4, true)).toMatchObject({ crio: { unidades: null, ml: { min: 20, max: 40 } } })
  })
})

describe('consultório e pronto atendimento', () => {
  it('amoxicilina na OMA: usual 40–50 mg/kg/dia de 8/8h', () => {
    expect(amoxicilinaOma(15, false)).toMatchObject({ diaMin: 600, diaMax: 750, doseMin: 200, doseMax: 250, intervaloH: 8, mlMin: 4, mlMax: 5, noTeto: false })
  })
  it('amoxicilina na OMA: dose alta 80–90 mg/kg/dia de 12/12h, teto de 4 g', () => {
    expect(amoxicilinaOma(12, true)).toMatchObject({ diaMin: 960, diaMax: 1080, doseMin: 480, doseMax: 540, intervaloH: 12 })
    expect(amoxicilinaOma(50, true)).toMatchObject({ diaMin: 4000, diaMax: 4000, doseMin: 2000, noTeto: true })
    expect(amoxicilinaOma(40, false)).toMatchObject({ diaMax: 1500, doseMax: 500, noTeto: true })
  })
  it('alternativas na OMA', () => {
    expect(alternativasOma(14)).toEqual({ cefuroximaDose: 210, ceftriaxona: 700, azitroD1: 140, azitroD2a5: 70 })
    expect(alternativasOma(60)).toEqual({ cefuroximaDose: 500, ceftriaxona: 1000, azitroD1: 500, azitroD2a5: 250 })
  })
  it('clorpromazina na enxaqueca: 0,1–0,25 mg/kg', () => {
    expect(clorpromazinaEnxaqueca(80)).toEqual({ mgMin: 8, mgMax: 20, mlMin: 1.6, mlMax: 4 })
  })
  it('gravidade da CAD pediátrica', () => {
    expect(gravidadeCadPediatrica(7.25, 15)).toBe('leve')
    expect(gravidadeCadPediatrica(7.15, 12)).toBe('moderada')
    expect(gravidadeCadPediatrica(7.22, 8)).toBe('moderada')
    expect(gravidadeCadPediatrica(7.05, undefined)).toBe('grave')
    expect(gravidadeCadPediatrica(7.35, 20)).toBeNull()
  })
  it('plano da CAD pediátrica: 20 kg, moderada', () => {
    const pl = planoCadPediatrica(20, 'moderada')!
    expect(pl).toMatchObject({ bolusMin: 200, bolusMax: 400, bolusUsado: 200, deficitMin: 1000, deficitMax: 1400, manutencao24h: 1500 })
    expect(pl.fase2MlHMin).toBe(100) // (1000 + 1500 − 200) / 23
    expect(pl.fase2MlHMax).toBe(117) // (1400 + 1500 − 200) / 23
    expect(pl).toMatchObject({ insulinaUhMin: 1, insulinaUhMax: 2, insulinaMlhMin: 10, insulinaMlhMax: 20, kMaxMeqH: 10, manitolMlMin: 50, manitolMlMax: 100 })
  })
  it('potássio na CAD pediátrica', () => {
    expect(potassioCadPediatrica(6)).toMatchObject({ conduta: 'aguardar' })
    expect(potassioCadPediatrica(4.2)).toMatchObject({ meqL: '40', adiarInsulina: false })
    expect(potassioCadPediatrica(3.2)).toMatchObject({ meqL: '50 a 60', adiarInsulina: false })
    expect(potassioCadPediatrica(2.8)).toMatchObject({ adiarInsulina: true })
  })
})
