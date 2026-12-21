import { describe, expect, it } from 'vitest'
import { estadoInicial, gerarAnamnese, juntar, tempo } from './anamnese'
import { QUEIXAS } from '../data/anamnese'
import refs from '../data/referencias.json'

describe('anamnese guiada', () => {
  it('junta listas em português', () => {
    expect(juntar(['a'])).toBe('a')
    expect(juntar(['a', 'b'])).toBe('a e b')
    expect(juntar(['a', 'b', 'c'])).toBe('a, b e c')
  })
  it('singular e plural do tempo', () => {
    expect(tempo(1, 'horas')).toBe('1 hora')
    expect(tempo(3, 'meses')).toBe('3 meses')
    expect(tempo(1, 'meses')).toBe('1 mês')
    expect(tempo(1.5, 'dias')).toBe('1,5 dias')
    expect(tempo(undefined, 'dias')).toBe('')
  })
  it('monta o texto de uma dor torácica', () => {
    const e = { ...estadoInicial(), idade: 58, sexo: 'M' as const, queixa: 'dor-toracica', inicio: 'súbito' as const, duracao: 2, unidade: 'horas' as const,
      local: ['região retroesternal'], carater: ['em aperto'], irradiacao: ['membro superior esquerdo', 'mandíbula'], intensidade: 8,
      piora: ['esforço'], melhora: ['repouso'], evolucao: 'piorando', episodiosPrevios: 'nao' as const,
      sintomas: { sudorese: 'sim' as const, 'náuseas ou vômitos': 'sim' as const, febre: 'nao' as const },
      antecedentes: { hipertensão: 'sim' as const, diabetes: 'nao' as const }, habitos: { tabagismo: 'sim' as const }, alergias: 'nega' }
    expect(gerarAnamnese(e)).toBe([
      'ID: 58 anos, sexo masculino.',
      'QP: Dor torácica há 2 horas.',
      'HDA: Dor torácica de início súbito há 2 horas, localizada em região retroesternal, em aperto, com irradiação para membro superior esquerdo e mandíbula, intensidade 8/10. Piora com esforço. Melhora com repouso. Evolução: piorando. Primeiro episódio. Associa sudorese e náuseas ou vômitos. Nega febre.',
      'Antecedentes: Hipertensão. Nega diabetes.',
      'Alergias: nega.',
      'Hábitos: Tabagismo.',
    ].join('\n'))
  })
  it('sinais de alerta saem separados', () => {
    const e = { ...estadoInicial(), queixa: 'cefaleia', alertas: { 'início depois dos 50 anos': 'sim' as const, 'sinais neurológicos: déficit focal, edema de papila ou convulsão': 'nao' as const } }
    const t = gerarAnamnese(e)
    expect(t).toContain('Sinais de alerta presentes: início depois dos 50 anos.')
    expect(t).toContain('Sinais de alerta pesquisados e ausentes: sinais neurológicos: déficit focal, edema de papila ou convulsão.')
  })
  it('queixa livre e texto vazio', () => {
    expect(gerarAnamnese(estadoInicial())).toBe('')
    expect(gerarAnamnese({ ...estadoInicial(), queixa: 'outra', queixaLivre: 'prurido', duracao: 3, unidade: 'dias' })).toBe('QP: Prurido há 3 dias.\nHDA: Prurido há 3 dias.')
  })
  it('toda fonte dos sinais de alerta existe nas referências', () => {
    const ids = new Set((refs as { id: string }[]).map((r) => r.id))
    for (const q of QUEIXAS) for (const f of q.alertas?.fontes ?? []) expect(ids.has(f), f).toBe(true)
  })
})
