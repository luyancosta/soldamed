import { describe, expect, it } from 'vitest'
import { casasEstranhas, conferirFoto, contasQueNaoFecham, limparOcr, separarIlegiveis } from './conferenciaFoto'
import { lerExames } from './exames'
import { clarear, linhasDoPdf } from './lerArquivo'

const hoje = new Date(2026, 11, 23)
const ler = (t: string) => { const s = separarIlegiveis(limparOcr(t)); const l = lerExames(s.texto, hoje); return { l, s, c: conferirFoto(s.texto, l, [], s.ilegiveis) } }

describe('exame lido de foto', () => {
  it('arruma unidade e espaço sem mudar número', () => {
    expect(limparOcr('Hemoglobina 10,2 9/dL 12,0a 15,5')).toBe('Hemoglobina 10,2 g/dL 12,0 a 15,5')
    expect(limparOcr('Leucócitos 14.380 /mMm 4.000 a 11.000')).toBe('Leucócitos 14.380 /mm³ 4.000 a 11.000')
    expect(limparOcr('Â Paciente: X')).toBe('Paciente: X')
    const t = 'Creatinina 1,62 mg/dL 0,50 a 1,10\nPotássio 5,6 mEq/L 3,5a5,1'
    expect(limparOcr(t).match(/[\d.,]+/g)).toEqual(['1,62', '0,50', '1,10', '5,6', '3,5', '5,1'])
  })
  it('número embolado não vira resultado: vai para a lista', () => {
    const { l, c } = ler('TGO (AST) 64 U/L até 32\nTGP (ALT) 7I1UL até 33')
    expect(l.coletas[0].valores.map((v) => v.id)).toEqual(['tgo']); expect(c.ilegiveis[0]).toMatch(/^TGP/)
  })
  it('não confunde unidade e nome com número embolado', () => {
    for (const t of ['Leucócitos 14.380 /mm3', 'Vitamina B12 320 pg/mL', 'Plaquetas 230 x10^3', 'Coleta 21/12/2026 06h40', 'pCO2 38 mmHg', 'Hemácias 3a5 por campo', 'T4 livre 1,2']) expect(separarIlegiveis(t).ilegiveis, t).toEqual([])
  })
  it('casa decimal a mais ou a menos em relação à referência', () => {
    expect(casasEstranhas('Proteína C reativa 148,38 mg/L inferior a 5,0')).toEqual(['148,38'])
    expect(casasEstranhas('Bilirrubina total 1,385 mg/dL até 1,20')).toEqual(['1,385'])
    expect(casasEstranhas('VCM 84,61 fL 82,0 a 98,0')).toEqual(['84,61'])
    expect(casasEstranhas('Hemoglobina 102 g/dL 12,0 a 15,5')).toEqual(['102'])
    expect(casasEstranhas('Leucócitos 14.380 /mm³ 4.000 a 11.000\nSódio 133 mEq/L 136 a 145\nCreatinina 1,62 mg/dL 0,50 a 1,10\nBastonetes 6 % 863 /mm³ 0 a 5')).toEqual([])
  })
  it('contas do hemograma', () => {
    const bom = 'Hemácias 3,71\nHemoglobina 10,2\nHematócrito 31,4\nVCM 84,6\nHCM 27,5\nLeucócitos 14.380\nBastonetes 6%\nSegmentados 78%\nEosinófilos 1%\nLinfócitos 11%\nMonócitos 4%'
    expect(contasQueNaoFecham(lerExames(bom, hoje).coletas[0])).toEqual([])
    expect(contasQueNaoFecham(lerExames(bom.replace('31,4', '37,4'), hoje).coletas[0]).join()).toMatch(/VCM/)
    expect(contasQueNaoFecham(lerExames(bom.replace('10,2', '16,2'), hoje).coletas[0]).join()).toMatch(/HCM/)
    expect(contasQueNaoFecham(lerExames(bom.replace('Linfócitos 11%\n', ''), hoje).coletas[0]).join()).toMatch(/89%/)
  })
  it('número lido com dúvida aponta o exame certo', () => {
    const l = lerExames('Ureia 88 mg/dL\nPotássio 5,6 mEq/L', hoje)
    expect(conferirFoto('', l, ['5,6', '40a70'], []).valores).toEqual(['K 5,6'])
  })
})

describe('PDF com texto', () => {
  it('junta pedaços da mesma linha, separa colunas e ordena de cima para baixo', () => {
    const p = (texto: string, x: number, y: number, largura = texto.length * 5) => ({ texto, x, y, largura, altura: 10 })
    expect(linhasDoPdf([p('12,0 a 15,5', 420, 700), p('Hemoglobina', 50, 700.4), p('10', 250, 700), p(',2', 260, 700), p('g/dL', 275, 700), p('Hematócrito', 50, 681)])).toBe('Hemoglobina   10,2 g/dL   12,0 a 15,5\nHematócrito')
  })
})
describe('foto com sombra', () => {
  it('papel escuro e papel claro ficam iguais; a letra continua escura', () => {
    const w = 80, h = 40, g = new Uint8ClampedArray(w * h)
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) g[y * w + x] = x < 40 ? 110 : 230
    g[20 * w + 10] = 30; g[20 * w + 70] = 60
    const r = clarear(g, w, h, 16)
    expect(r[5 * w + 5]).toBeGreaterThan(235); expect(r[5 * w + 75]).toBeGreaterThan(235); expect(r[20 * w + 10]).toBeLessThan(90); expect(r[20 * w + 70]).toBeLessThan(90)
  })
})
