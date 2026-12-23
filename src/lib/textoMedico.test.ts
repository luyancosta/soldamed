import { describe, expect, it } from 'vitest'
import { organizarTexto } from './textoMedico'

const parte = (t: string, s: string) => organizarTexto(t).partes.find((x) => x.secao === s)?.texto ?? ''

describe('texto livre em termos médicos', () => {
  const dor = 'homem 45a com dor no peito ha 2h, irradiando pro braço esquerdo, suor frio, sem falta de ar. hipertenso, fumante, toma losartana 50mg, anlodipino 5mg. nega alergias. pa 15x9 fc 98 sat 97% aa. mv+ s/ra, brnf 2t s/s. ecg sem supra. solicito troponina, aas 300mg, observação'
  it('separa cada coisa no seu lugar', () => {
    expect(organizarTexto(dor).texto.split('\n').map((l) => l.split(':')[0])).toEqual(['ID', 'HDA', 'Antecedentes', 'Medicações em uso', 'Alergias', 'Exame físico', 'Exames', 'Conduta'])
    expect(parte(dor, 'id')).toBe('Paciente do sexo masculino, 45 anos.')
    expect(parte(dor, 'hda')).toBe('Dor torácica há 2h, irradiando para o braço esquerdo, sudorese fria, sem dispneia.')
    expect(parte(dor, 'antecedentes')).toBe('Hipertenso, tabagista.'); expect(parte(dor, 'medicacoes')).toBe('Losartana 50mg, anlodipino 5mg.'); expect(parte(dor, 'alergias')).toBe('Nega.')
    expect(parte(dor, 'exame')).toMatch(/PA 150 × 90 mmHg; FC 98 bpm; SpO₂ 97% em ar ambiente\. Murmúrio vesicular presente sem ruídos adventícios/)
    expect(parte(dor, 'conduta')).toBe('Solicito troponina, AAS 300mg, observação.')
  })
  it('a negação nunca some nem se inverte', () => {
    expect(parte('dor na barriga há 1 dia, não tem febre nem vômitos', 'hda')).toBe('Dor abdominal há 1 dia, nega febre e vômitos.')
    expect(parte('tosse há 2 dias, sem falta de ar', 'hda')).toMatch(/sem dispneia/)
    expect(parte('não teve desmaio, nega vista embaçada', 'hda')).toBe('Nega síncope, nega turvação visual.')
    expect(parte('EF: não tem edema', 'exame')).toBe('Sem edema.')
    expect(parte('caiu e não sente a perna', 'hda')).toMatch(/não sente a perna/)
  })
  it('respeita os rótulos de quem escreve', () => {
    const t = 'QP: falta de ar\nHDA: falta de ar há 1 semana\nAP: HAS, DM2\nMUC: furosemida 40mg\nAlergias: dipirona\nEF: REG, PA 160x100, FC 110, T 36.5\nAR: MV+ com estertores em bases\nCD: furosemida EV, VNI'
    expect(parte(t, 'qp')).toBe('Dispneia.'); expect(parte(t, 'antecedentes')).toBe('Hipertensão arterial sistêmica, diabetes mellitus tipo 2.'); expect(parte(t, 'alergias')).toBe('Dipirona.')
    expect(parte(t, 'exame')).toMatch(/PA 160 × 100 mmHg; FC 110 bpm; temperatura 36,5 °C/); expect(parte(t, 'exame')).toMatch(/murmúrio vesicular presente com estertores/i); expect(parte(t, 'conduta')).toBe('Furosemida EV, VNI.')
  })
  it('siglas: por extenso só quando a pessoa quer', () => {
    expect(organizarTexto('AP: HAS, DM2', { porExtenso: false }).texto).toBe('Antecedentes: HAS, DM2.')
  })
  it('"chegou com pressão alta" não vira hipertenso', () => { expect(organizarTexto('dor de cabeça, chegou com pressão alta').texto).not.toMatch(/hipertens/i) })
  it('derrame pleural não vira AVC, e dor de barriga fica como está', () => { const t = organizarTexto('derrame pleural antigo, dor de barriga hoje').texto; expect(t).toMatch(/derrame pleural/i); expect(t).toMatch(/dor de barriga/) })
  it('tempo não vira idade', () => { expect(parte('3 dias de febre', 'id')).toBe(''); expect(parte('criança 3 anos, febre', 'id')).toBe('Paciente, 3 anos.'); expect(parte('mulher de 60 anos com tosse', 'id')).toBe('Paciente do sexo feminino, 60 anos.') })
  it('número impossível fica no texto, não vira sinal vital', () => { const t = organizarTexto('EF: PA 300x500, FC 88').texto; expect(t).toMatch(/300x500/); expect(t).toMatch(/FC 88 bpm/) })
  it('diz o que faltou e não preenche', () => {
    const r = organizarTexto('dor de cabeça há 2 dias')
    expect(r.faltou).toEqual(expect.arrayContaining(['idade e sexo', 'alergias', 'pressão arterial', 'exame físico', 'conduta'])); expect(r.texto).toBe('HDA: Cefaleia há 2 dias.'); expect(r.faltou).not.toContain('há quanto tempo começou')
  })
  it('nenhum número do texto some', () => {
    for (const t of [dor, 'mulher 32a, dor há 3 dias, PA 12x8, FC 80, FR 18, sat 98%, T 37,8, HGT 110, glasgow 15. Hb 10,2, leuco 12.500. dipirona 1g, retorno em 48h']) {
      const s = organizarTexto(t).texto.replace(/ × /g, 'x')
      for (const n of t.match(/\d+(?:[.,]\d+)?/g)!) if (!['12', '8', '15', '9'].includes(n)) expect(s, n).toContain(n)
    }
  })
  it('vazio não quebra', () => { expect(organizarTexto('  \n ').texto).toBe('') })
})
