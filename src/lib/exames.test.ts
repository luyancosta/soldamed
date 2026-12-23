import { describe, expect, it } from 'vitest'
import { contas, evolucao, lerExames, lerNumero, maisRecente, marca, textoPadronizado } from './exames'

const HOJE = new Date(2026, 11, 23)
const ler = (t: string) => lerExames(t, HOJE)
const linha = (t: string, setas = false) => textoPadronizado(ler(t), { hoje: HOJE, setas })

const LAUDO = `LABORATÓRIO CENTRAL
Paciente: Fulano de Tal da Silva    Idade: 54 anos   Sexo: Masculino
Data de Nascimento: 03/04/1972
Data da coleta: 20/12/2026 07:42     Emissão: 21/12/2026
HEMOGRAMA COMPLETO
Material: Sangue total com EDTA
ERITROGRAMA                          Valores de referência
Hemácias................: 3,85 milhões/mm³     4,30 a 5,70
Hemoglobina.............: 10,2 g/dL            13,0 a 17,0
Hematócrito.............: 31,4 %               39,0 a 50,0
V.C.M...................: 81,6 fL              80,0 a 100,0
H.C.M...................: 26,5 pg              27,0 a 32,0
C.H.C.M.................: 32,5 g/dL            31,0 a 36,0
R.D.W...................: 15,9 %               11,0 a 15,0
LEUCOGRAMA
Leucócitos..............: 14.300 /mm³          4.000 a 11.000
Bastonetes..............: 6,0 %    858 /mm³    0 a 700
Segmentados.............: 78,0 %   11.154 /mm³ 1.800 a 7.700
Linfócitos..............: 10,0 %   1.430 /mm³  1.000 a 4.800
Monócitos...............: 5,0 %    715 /mm³    0 a 800
Eosinófilos.............: 1,0 %    143 /mm³    0 a 500
PLAQUETAS...............: 412.000 /mm³         150.000 a 450.000

CREATININA
Material: Soro
Método: Cinético colorimétrico 2026
Resultado: 1,62 mg/dL
Valor de referência: 0,70 a 1,30 mg/dL

POTÁSSIO
Material: Soro
5,8 mEq/L
Valor de referência: 3,5 a 5,1 mEq/L

TROPONINA I ULTRASSENSÍVEL
Resultado: inferior a 0,012 ng/mL
Valor de referência: até 0,034 ng/mL`

describe('número à brasileira', () => {
  it.each([
    ['12,3', false, 12.3], ['1.2', false, 1.2], ['1.250', false, 1.25], ['1.250', true, 1250], ['8.900', true, 8900], ['4.500.000', false, 4500000], ['1.234,5', false, 1234.5], ['1,234.5', false, 1234.5], ['0.125', true, 0.125], ['8,900', true, 8900],
  ])('%s (milhar %s)', (t, m, n) => expect(lerNumero(t, m)).toBe(n))
})

describe('laudo de laboratório', () => {
  const l = ler(LAUDO)
  const v = (id: string) => l.coletas[0].valores.find((x) => x.id === id)
  it('uma coleta só, com a data da coleta (não a de nascimento nem a de emissão)', () => {
    expect(l.coletas).toHaveLength(1)
    expect(l.coletas[0].data).toBe('2026-12-20')
  })
  it('lê hemograma, resultado na linha de baixo e "inferior a"', () => {
    expect(v('hb')?.n).toBe(10.2)
    expect(v('hm')?.n).toBe(3.85)
    expect(v('leuco')?.n).toBe(14300)
    expect(v('plaq')?.n).toBe(412000)
    expect(v('cr')?.n).toBe(1.62)
    expect(v('k')?.n).toBe(5.8)
    expect(v('tropo')?.texto).toBe('<0,012 ng/mL')
  })
  it('usa a porcentagem do diferencial, não o valor absoluto', () => {
    expect(v('seg')?.texto).toBe('78%')
    expect(v('bast')?.texto).toBe('6%')
  })
  it('usa a faixa impressa no laudo para marcar', () => {
    expect(v('k')?.ref).toEqual({ min: 3.5, max: 5.1 })
    expect(marca(v('k')!)).toBe('alto') // 5,8
    expect(marca(v('hb')!)).toBe('baixo')
    expect(marca(v('plaq')!)).toBeNull() // 412 mil: normal para este laboratório
    expect(marca(v('tropo')!)).toBeNull()
  })
  it('sai numa linha padronizada, sem dado do paciente', () => {
    const t = textoPadronizado(l, { hoje: HOJE, setas: true })
    expect(t).toBe('20/12: Hb 10,2↓ | Ht 31,4↓ | Hm 3,85↓ | VCM 81,6 | CHCM 32,5 | HCM 26,5↓ | RDW 15,9↑ | Leuco 14.300↑ (bast 6%, seg 78%, linf 10%, mono 5%, eos 1%) | Plaq 412.000 | Cr 1,62↑ | K 5,8↑ | Tropo <0,012 ng/mL')
    expect(t).not.toMatch(/Fulano|1972|54/)
  })
  it('neutrófilos somados', () => expect(contas(l.coletas[0])).toContainEqual({ nome: 'Neutrófilos', texto: '12.012/mm³' }))
})

describe('texto de evolução', () => {
  it('siglas na mesma linha, em qualquer ordem', () => {
    expect(linha('Labs 20/12: Hb 9,8 Ht 30 leuco 8900 (seg 70% linf 20%) plaq 230 mil, Ur 45, Cr 1,2, Na 138 K 4,2 Mg 2,0 Ca 8,9 P 3,4 PCR 48 mg/L INR 1,1'))
      .toBe('20/12: Hb 9,8 | Ht 30 | Leuco 8.900 (seg 70%, linf 20%) | Plaq 230.000 | PCR 48 mg/L | Ur 45 | Cr 1,2 | Na 138 | K 4,2 | Mg 2,0 | Ca 8,9 | P 3,4 | INR 1,1')
  })
  it('pares com barra', () => {
    expect(linha('20/12 - Hb/Ht 12,3/37 | Ur/Cr 40/1,2 | TGO/TGP 30/41 | Na/K 138/4,2')).toBe('20/12: Hb 12,3 | Ht 37 | Ur 40 | Cr 1,2 | Na 138 | K 4,2 | TGO 30 | TGP 41')
  })
  it('várias datas viram várias linhas, em ordem', () => {
    expect(linha('22/12: Hb 8,9 Cr 2,1\n20/12: Hb 10,1 Cr 1,4\n21/12: Hb 9,5 Cr 1,8')).toBe('20/12: Hb 10,1 | Cr 1,4\n21/12: Hb 9,5 | Cr 1,8\n22/12: Hb 8,9 | Cr 2,1')
  })
  it('duas datas na mesma linha', () => {
    expect(linha('Labs 20/12: Hb 10,1 Cr 1,4; 21/12: Hb 9,5 Cr 1,8')).toBe('20/12: Hb 10,1 | Cr 1,4\n21/12: Hb 9,5 | Cr 1,8')
  })
  it('duas coletas no mesmo dia mostram a hora', () => {
    expect(linha('Coleta: 22/12/2026 06:00\nPotássio 6,2\nColeta: 22/12/2026 14:30\nPotássio 5,1')).toBe('22/12 06:00: K 6,2\n22/12 14:30: K 5,1')
  })
  it('data de dezembro lida em janeiro é do ano passado', () => {
    expect(lerExames('28/12: Hb 10', new Date(2027, 0, 3)).coletas[0].data).toBe('2026-12-28')
  })
})

describe('tabela com datas nas colunas', () => {
  it('separada por tabulação, com célula vazia', () => {
    const t = 'Exame\t20/12/2026\t21/12/2026\t22/12/2026\nHemoglobina\t10,1\t\t8,9\nCreatinina\t1,4\t1,8\t2,1\nPlaquetas\t230.000\t198.000\t150.000'
    expect(linha(t)).toBe('20/12: Hb 10,1 | Plaq 230.000 | Cr 1,4\n21/12: Plaq 198.000 | Cr 1,8\n22/12: Hb 8,9 | Plaq 150.000 | Cr 2,1')
  })
  it('separada por espaços, quando a conta fecha', () => {
    expect(linha('        20/12  21/12\nHb      10,1   9,5\nLeuco   12.300 9.800')).toBe('20/12: Hb 10,1 | Leuco 12.300\n21/12: Hb 9,5 | Leuco 9.800')
  })
  it('se faltar valor e não der para saber de qual dia, avisa em vez de chutar', () => {
    const l = ler('        20/12  21/12  22/12\nHb      10,1   9,5')
    expect(l.coletas).toHaveLength(0)
    expect(l.naoLidas).toEqual(['Hb      10,1   9,5'])
  })
  it('evolução só com o que se repete', () => {
    const l = ler('20/12: Hb 10,1 Cr 1,4 Na 138\n21/12: Hb 9,5 Cr 1,8')
    expect(evolucao(l).map((x) => x.id)).toEqual(['hb', 'cr'])
  })
})

describe('armadilhas', () => {
  it('EAS não se mistura com o hemograma', () => {
    expect(linha('20/12: Hb 12,1 Leuco 9.800 Cr 0,9 EAS: densidade 1.020, pH 6,0, leucócitos 25/campo, hemácias 3/campo, nitrito positivo'))
      .toBe('20/12: Hb 12,1 | Leuco 9.800 | Cr 0,9 | EAS: dens 1.020, pH 6,0, leuco 25/campo, hem 3/campo, nitrito positivo')
  })
  it('EAS em laudo de várias linhas, e depois volta para o sangue', () => {
    const t = 'URINA TIPO I\nDensidade: 1.015\nProteínas: Ausente\nLeucócitos: 8 por campo   até 5 por campo\nHemácias: 2 por campo\nBIOQUÍMICA\nCreatinina: 1,1 mg/dL\nSódio: 139 mEq/L'
    const l = ler(t)
    expect(l.coletas[0].urina).toEqual(['dens 1.015', 'prot Ausente', 'leuco 8 por campo', 'hem 2 por campo'])
    expect(l.coletas[0].valores.map((v) => v.id)).toEqual(['cr', 'na'])
  })
  it('hemoglobina glicada não é hemoglobina; clearance e albuminúria não são creatinina nem albumina', () => {
    const l = ler('Hemoglobina glicada (HbA1c): 8,2 %\nClearance de creatinina: 45 mL/min\nRelação albumina/creatinina: 320 mg/g\nCreatinina: 1,5')
    expect(l.coletas[0].valores.map((v) => [v.id, v.n])).toEqual([['a1c', 8.2], ['cr', 1.5]])
    expect(l.naoLidas).toHaveLength(2)
  })
  it('unidade "mg" não vira magnésio; "13 seg" não vira segmentados', () => {
    const l = ler('Glicose 110 mg/dL 70 a 99\nTAP 13,2 seg 85% INR 1,1\nDipirona 500 mg 6/6h')
    expect(l.coletas[0].valores.map((v) => v.id)).toEqual(['glic', 'tp', 'inr'])
  })
  it('CA 19-9 e CA 125 não viram cálcio', () => {
    expect(ler('CA 19-9: 35 U/mL\nCA 125: 12').coletas).toHaveLength(0)
  })
  it('valor impossível não entra: vai para conferir', () => {
    const l = ler('20/12: K 42 Na 138')
    expect(l.coletas[0].valores.map((v) => v.id)).toEqual(['na'])
    expect(l.conferir[0]).toContain('K')
  })
  it('a faixa de referência nunca é lida como resultado', () => {
    expect(ler('Creatinina\nValor de referência: 0,6 a 1,1 mg/dL').coletas).toHaveLength(0)
    expect(ler('Hemoglobina 12,0 - 16,0 g/dL 13,1').coletas[0].valores[0].n).toBe(13.1)
    expect(ler('LDL: Ótimo < 100').coletas).toHaveLength(0)
  })
  it('bilirrubinas com total, direta e indireta soltas', () => {
    expect(linha('BILIRRUBINAS\nTotal: 3,20 mg/dL\nDireta: 2,10 mg/dL\nIndireta: 1,10 mg/dL')).toBe('Sem data: BT 3,20 | BD 2,10 | BI 1,10')
  })
  it('TGO escrito por extenso, com sigla repetida', () => {
    expect(linha('TGO - Transaminase Glutâmico Oxalacética (AST): 35 U/L')).toBe('Sem data: TGO 35')
  })
  it('gasometria à parte, com excesso de base negativo e ânion gap', () => {
    const t = '20/12 Gasometria arterial: pH 7,21 pCO2 28 pO2 92 HCO3 11 BE -15,2 SatO2 96%\nNa 138 Cl 102'
    expect(linha(t)).toBe('20/12: Na 138 | Cl 102 | Gaso arterial: pH 7,21, pCO2 28, pO2 92, HCO3 11, BE -15,2, SatO2 96')
    expect(contas(ler(t).coletas[0])[0].texto).toContain('25')
  })
  it('sorologias e culturas', () => {
    expect(linha('VDRL: Reagente 1:16\nAnti-HIV 1 e 2: Não reagente\nHBsAg: NÃO REAGENTE\nUrocultura: E. coli > 100.000 UFC/mL'))
      .toBe('Sem data: HIV não reagente | VDRL 1/16 | HBsAg não reagente | Urocultura: E. coli > 100.000 UFC/mL')
  })
  it('plaquetas e leucócitos em mil', () => {
    expect(linha('WBC 8.9 10^3/uL PLT 45 10^3/uL HGB 9.1')).toBe('Sem data: Hb 9,1 | Leuco 8.900 | Plaq 45.000')
    expect(linha('Leuco 900 plaq 12')).toBe('Sem data: Leuco 900 | Plaq 12.000')
  })
  it('CK de mil para cima e BNP', () => {
    expect(linha('CPK 1.250 CK-MB 35 U/L NT-proBNP 4.500 pg/mL')).toBe('Sem data: CK-MB 35 U/L | CK 1.250 | NT-proBNP 4.500 pg/mL')
  })
  it('texto sem exame nenhum', () => {
    expect(ler('Paciente estável, sem queixas. PA 120x80, FC 80.').coletas).toHaveLength(0)
  })
})

describe('nada some em silêncio', () => {
  it('sigla desconhecida no meio da linha aparece em "não lidas"', () => {
    const l = ler('22/12: Hb 10 Cr 1,2 XYZ 45,2 Na 140')
    expect(l.naoLidas).toEqual(['XYZ 45,2'])
  })
  it('vários valores sem data: lê o primeiro e avisa', () => {
    const l = ler('Cr 1,2 > 1,4 > 1,8')
    expect(l.coletas[0].valores).toHaveLength(1)
    expect(l.conferir[0]).toContain('li só 1,2')
    expect(ler('Hb 10,2 9,8 9,1').conferir).toHaveLength(1)
  })
  it('seta mostra a sequência', () => {
    expect(linha('22/12: Troponina 14 ng/L -> 52 ng/L K 4,0 → 5,2')).toBe('22/12: K 4,0 → 5,2 | Tropo 14 ng/L → 52 ng/L')
  })
  it('tabela com barras verticais, siglas curtas', () => {
    expect(linha('| Exame | 19/12 | 20/12 |\n|---|---|---|\n| Hb | 9,1 | 8,8 |\n| K | 6,1 | 5,4 |\n| Leuco | 15.200 | 13.100 |'))
      .toBe('19/12: Hb 9,1 | Leuco 15.200 | K 6,1\n20/12: Hb 8,8 | Leuco 13.100 | K 5,4')
  })
  it('diferencial em letras', () => {
    expect(linha('LT 3.200 (S 60 / L 30 / B 2) PLQ 45.000')).toBe('Sem data: Leuco 3.200 (bast 2%, seg 60%, linf 30%) | Plaq 45.000')
  })
  it('"mm3" não é resultado', () => {
    const l = ler('Leucócitos /mm3 8.900\nPlaquetas 98.000 /mm3 (150.000 - 450.000)')
    expect(l.coletas[0].valores.map((v) => v.n)).toEqual([8900, 98000])
    expect(l.conferir).toEqual([])
  })
  it('data só no rótulo da linha do pedido, com liberação depois', () => {
    expect(ler('Pedido: 445566  Data: 22/12/2026 05:58  Liberado: 23/12/2026 08:10\nUREIA\nResultado : 98 mg/dL\nV.R.: 15 a 45 mg/dL').coletas[0]).toMatchObject({ data: '2026-12-22', hora: '05:58' })
  })
  it('faixa só com mínimo (HDL superior a 40)', () => {
    expect(marca(ler('HDL 38 mg/dL  Superior a 40').coletas[0].valores[0])).toBe('baixo')
  })
})

describe('faixas do adulto', () => {
  it('sem o sexo, só marca o que é alterado para os dois', () => {
    const v = ler('Hb 12,5').coletas[0].valores[0]
    expect(marca(v)).toBeNull()
    expect(marca(v, 'F')).toBeNull()
    expect(marca(v, 'M')).toBe('baixo')
  })
  it('creatinina mais recente, para levar à receita', () => {
    expect(maisRecente(ler('20/12: Cr 1,4\n22/12: Cr 2,1 Na 140\n23/12: Hb 10'), 'cr')?.valor.n).toBe(2.1)
  })
})
