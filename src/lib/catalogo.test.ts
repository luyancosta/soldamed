import { describe, expect, it } from 'vitest'
import { daCondicao, medicamentos, SISTEMAS, principioAtivo } from '../data/medicamentos'
import { verificarPrescricao } from './verificador'
import referencias from '../data/referencias.json'

const por = (id: string) => medicamentos.find((m) => m.id === id)!

describe('catálogo por sistema', () => {
  it('todo medicamento aparece em alguma condição de algum sistema', () => {
    const condicoes = new Set(SISTEMAS.flatMap((s) => s.condicoes))
    for (const m of medicamentos) for (const c of [m.categoria, ...(m.outras ?? [])]) expect(condicoes.has(c), `${m.id}: ${c}`).toBe(true)
  })

  it('toda condição listada tem pelo menos um medicamento', () => {
    for (const s of SISTEMAS)
      for (const c of s.condicoes) expect(medicamentos.some((m) => daCondicao(m, c)), c).toBe(true)
  })

  it('ids únicos e referência existente', () => {
    const ids = new Set(referencias.map((r) => r.id))
    expect(new Set(medicamentos.map((m) => m.id)).size).toBe(medicamentos.length)
    for (const m of medicamentos) expect(ids.has(m.referencia), m.id).toBe(true)
  })

  it('uso "se precisar" não é contínuo nem amarrado a período', () => {
    for (const m of medicamentos.filter((x) => x.seNecessario)) {
      expect(m.continuo, m.id).toBe(false)
      expect(m.periodos, m.id).toEqual([])
    }
  })

  it('princípio ativo ignora a dose e o "MR"', () => {
    expect(principioAtivo(por('paracetamol-750'))).toBe('paracetamol')
    expect(principioAtivo(por('gliclazida-mr-30'))).toBe('gliclazida')
    expect(principioAtivo(por('metformina-850'))).toBe('metformina')
  })
})

describe('verificador com o catálogo novo', () => {
  it('acusa o mesmo princípio ativo em duas apresentações', () => {
    const a = verificarPrescricao([por('paracetamol-750'), por('paracetamol-500')])
    expect(a.some((x) => x.nivel === 'grave' && x.texto.includes('paracetamol'))).toBe(true)
  })

  it('acusa duas estatinas e duas sulfonilureias', () => {
    expect(verificarPrescricao([por('sinvastatina-40'), por('atorvastatina-40')]).some((x) => x.texto.includes('estatinas'))).toBe(true)
    expect(verificarPrescricao([por('gliclazida-mr-30'), por('glibenclamida-5')]).some((x) => x.texto.includes('sulfonilureias'))).toBe(true)
  })

  it('não acusa duplicidade em combinação habitual', () => {
    const a = verificarPrescricao([por('metformina-850'), por('gliclazida-mr-30'), por('atorvastatina-40')])
    expect(a.filter((x) => x.nivel === 'grave')).toEqual([])
  })
})

describe('receituários especiais', () => {
  const tipo = (id: string) => medicamentos.find((m) => m.id === id)?.receita
  it('Lista C1, fenobarbital (B1, adendo 2) e tramadol (A2, adendo 3) saem em Receita de Controle Especial', () => {
    for (const id of ['amitriptilina-25', 'carbamazepina-200', 'valproato-250', 'fluoxetina-20', 'sertralina-50', 'escitalopram-10', 'litio-300', 'trazodona-50', 'naltrexona-50', 'donepezila-5', 'memantina-10', 'pramipexol-0125', 'gabapentina-300', 'fenitoina-100', 'fenobarbital-100', 'tramadol-50'])
      expect(tipo(id), id).toBe('controle-especial')
  })
  it('Lista B1 (diazepam, zolpidem) exige Notificação de Receita B', () => {
    expect(tipo('diazepam-10-saa')).toBe('notificacao-b')
    expect(tipo('zolpidem-10')).toBe('notificacao-b')
  })
  it('o texto de atenção não contradiz o tipo de receita marcado', () => {
    for (const m of medicamentos) {
      if (/Receita de Controle Especial/.test(m.porque.atencao)) expect(m.receita, m.id).toBe('controle-especial')
      if (/Notificação de Receita B/.test(m.porque.atencao)) expect(m.receita, m.id).toBe('notificacao-b')
    }
  })
})

describe('receita com retenção', () => {
  const tipo = (id: string) => medicamentos.find((m) => m.id === id)?.receita
  it('antimicrobianos da IN 360/2025 e agonistas de GLP-1 exigem retenção', () => {
    for (const id of ['fosfomicina-3g', 'nitrofurantoina-100', 'amoxicilina-500', 'amoxicilina-clavulanato-875', 'amoxicilina-clavulanato-500', 'azitromicina-500', 'penicilina-benzatina-1200000', 'doxiciclina-100', 'metronidazol-250', 'ceftriaxona-500-im', 'rhze-150-75-400-275', 'cefalexina-500', 'cefalexina-500-pele', 'pqt-u-adulto', 'ciprofloxacino-500', 'sulfametoxazol-trimetoprima-800', 'cefuroxima-500', 'mupirocina-2', 'tobramicina-colirio', 'ciprofloxacino-hidrocortisona-otologico', 'azitromicina-500-ist', 'doxiciclina-100-clamidia', 'doxiciclina-100-dip', 'metronidazol-250-dip', 'doxiciclina-100-lgv', 'amoxicilina-clavulanato-500-mordedura', 'ciprofloxacino-500-diverticulite', 'metronidazol-250-diverticulite', 'semaglutida-24', 'tirzepatida-25'])
      expect(tipo(id), id).toBe('retencao')
  })
  it('fora da lista da IN 360/2025: receita comum', () => {
    for (const id of ['secnidazol-1000', 'fluconazol-150', 'ivermectina-6', 'albendazol-400', 'aciclovir-800', 'oseltamivir-75', 'terbinafina-250', 'clotrimazol-creme-vaginal', 'olopatadina-colirio', 'mometasona-nasal', 'triancinolona-orabase', 'dienogeste-2', 'propafenona-300', 'varfarina-5', 'aciclovir-200-herpes-genital', 'diltiazem-2-pomada', 'sumatriptano-6-sc', 'verapamil-80'])
      expect(tipo(id), id).toBeUndefined()
  })
})

describe('lote 11 (olhos, ouvido, boca, ginecologia, FA)', () => {
  const por = (id: string) => medicamentos.find((m) => m.id === id)!
  it('novas condições têm remédio', () => {
    for (const c of ['Conjuntivite', 'Otite externa', 'Afta', 'Doença hemorroidária', 'Sangramento menstrual aumentado', 'Endometriose'])
      expect(medicamentos.some((m) => daCondicao(m, c)), c).toBe(true)
  })
  it('propafenona na crise: dose única, sem horário fixo', () => {
    expect(por('propafenona-300').seNecessario).toBe(true)
    expect(por('propafenona-300').comprimidos).toBe(2)
  })
  it('mometasona: 2 jatos em cada narina = 4 jatos', () => {
    expect(por('mometasona-nasal').comprimidos).toBe(4)
    expect(por('mometasona-nasal').unidade).toBe('jato')
  })
})

describe('lote 12 (IST, DIP, mordedura, diverticulite, fissura, salvas)', () => {
  const por = (id: string) => medicamentos.find((m) => m.id === id)!
  it('novas condições têm remédio', () => {
    for (const c of ['Úlceras genitais', 'Doença inflamatória pélvica', 'Mordeduras', 'Diverticulite', 'Fissura anal', 'Cefaleia em salvas'])
      expect(medicamentos.some((m) => daCondicao(m, c)), c).toBe(true)
  })
  it('em IST, só aparecem apresentações com a posologia do PCDT', () => {
    expect(por('azitromicina-500').outras ?? []).not.toContain('IST (corrimentos)')
    expect(por('doxiciclina-100').outras ?? []).not.toContain('IST (corrimentos)')
    expect(por('azitromicina-500-ist').comprimidos).toBe(2)
    expect(por('azitromicina-500-ist').dias).toBe(1)
    expect(por('doxiciclina-100-clamidia').dias).toBe(7)
    expect(por('doxiciclina-100-dip').dias).toBe(14)
    expect(por('doxiciclina-100-lgv').dias).toBe(21)
  })
  it('esquema da DIP completo no catálogo', () => {
    const dip = medicamentos.filter((m) => daCondicao(m, 'Doença inflamatória pélvica')).map((m) => m.id).sort()
    expect(dip).toEqual(['ceftriaxona-500-im', 'doxiciclina-100-dip', 'metronidazol-250-dip'])
  })
})
