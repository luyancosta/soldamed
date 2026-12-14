import { beforeEach, describe, expect, it } from 'vitest'
import { _reiniciar, apagar, listar, mesclar, salvar, todos } from './armazenamento'
import { estadoInicial, estaPendente, responder, somarDiasISO } from './srs'
import { detectarIdentificadores } from './privacidade'

describe('armazenamento local', () => {
  beforeEach(() => _reiniciar())
  it('salva, lista e apaga com marca', () => {
    salvar('logbook', 'a', { t: 1 })
    expect(listar('logbook')).toHaveLength(1)
    apagar('logbook', 'a')
    expect(listar('logbook')).toHaveLength(0)
    expect(todos()[0].apagado).toBe(true)
  })
  it('mescla: vence o mais recente', () => {
    salvar('logbook', 'a', { v: 'local' }, '2026-12-10T10:00:00.000Z')
    mesclar([{ colecao: 'logbook', id: 'a', dados: { v: 'velho' }, atualizadoEm: '2026-12-09T10:00:00.000Z' }])
    expect((listar<{ v: string }>('logbook')[0].dados).v).toBe('local')
    mesclar([{ colecao: 'logbook', id: 'a', dados: { v: 'novo' }, atualizadoEm: '2026-12-11T10:00:00.000Z' }])
    expect((listar<{ v: string }>('logbook')[0].dados).v).toBe('novo')
  })
})

describe('revisão espaçada', () => {
  const hoje = '2026-12-14'
  it('cartão novo está pendente', () => expect(estaPendente(undefined, hoje)).toBe(true))
  it('Bom: 1 dia, depois 3, depois cresce', () => {
    let e = responder(estadoInicial(hoje), 2, hoje)
    expect(e.intervalo).toBe(1)
    e = responder(e, 2, hoje)
    expect(e.intervalo).toBe(3)
    e = responder(e, 2, hoje)
    expect(e.intervalo).toBeGreaterThan(3)
    expect(e.proxima).toBe(somarDiasISO(hoje, e.intervalo))
  })
  it('Errei volta para hoje e reduz a facilidade', () => {
    const e = responder({ repeticoes: 3, intervalo: 10, facilidade: 2.5, proxima: hoje }, 0, hoje)
    expect(e.intervalo).toBe(0)
    expect(e.proxima).toBe(hoje)
    expect(e.facilidade).toBeLessThan(2.5)
  })
  it('virada de mês', () => expect(somarDiasISO('2026-12-30', 3)).toBe('2027-01-02'))
})

describe('detector de identificação', () => {
  it('acha CPF, telefone, data e prontuário', () => {
    const t = (s: string) => detectarIdentificadores(s).map((a) => a.tipo)
    expect(t('cpf 123.456.789-09')).toContain('CPF')
    expect(t('ligar (88) 99999-1234')).toContain('telefone')
    expect(t('nasc. 03/04/1980')).toContain('data completa (pode ser nascimento)')
    expect(t('prontuário 4521')).toContain('menção a prontuário ou leito com número')
    expect(t('Paciente Maria, 45 anos')).toContain('nome após "paciente", "sr." ou "sra."')
  })
  it('texto clínico anônimo passa', () => {
    expect(detectarIdentificadores('Mulher, 45 anos, CAD por omissão de insulina. Glicemia 480, pH 7,1. Aprendi a repor K antes da insulina.')).toEqual([])
  })
})
