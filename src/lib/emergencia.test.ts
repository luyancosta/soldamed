import { describe, expect, it } from 'vitest'
import { DROGAS, doseBomba, usaPeso, vazaoBomba } from './bomba'
import { dosesIntubacao, tuboCrianca, volumeCorrente } from './intubacao'
import { cargaChoque, dosesParadaCrianca, lerParada, proximosPassos, relogio, type Parada, type TipoEvento } from './parada'
import referencias from '../data/referencias.json'

const S = 1000
const parada = (...ev: [number, TipoEvento][]): Parada => ({ inicio: 0, eventos: ev.map(([s, tipo]) => ({ t: s * S, tipo })) })

describe('parada cardíaca', () => {
  it('começa vendo o ritmo; não chocável pede adrenalina logo', () => {
    expect(proximosPassos(parada(), 10 * S)).toEqual(['ver-ritmo'])
    expect(proximosPassos(parada([20, 'nao-chocavel']), 25 * S)).toEqual(['comprimir', 'adrenalina', 'acesso'])
  })
  it('chocável: choque antes de tudo, adrenalina depois do 2º e antiarrítmico depois do 3º', () => {
    expect(proximosPassos(parada([20, 'chocavel']), 22 * S)[0]).toBe('chocar')
    const um = parada([1, 'acesso'], [20, 'chocavel'], [25, 'choque'])
    expect(proximosPassos(um, 60 * S)).toEqual(['comprimir'])
    const dois = parada([1, 'acesso'], [20, 'chocavel'], [25, 'choque'], [150, 'chocavel'], [155, 'choque'])
    expect(proximosPassos(dois, 160 * S)).toEqual(['comprimir', 'adrenalina'])
    const tres = parada([1, 'acesso'], [2, 'via-aerea'], [20, 'chocavel'], [25, 'choque'], [150, 'chocavel'], [155, 'choque'], [165, 'adrenalina'], [280, 'chocavel'], [285, 'choque'])
    expect(proximosPassos(tres, 290 * S)).toEqual(['comprimir', 'antiarritmico'])
  })
  it('2º antiarrítmico só depois do 4º choque e de 3 minutos; adulto recebe no máximo 2', () => {
    const base: [number, TipoEvento][] = [[1, 'acesso'], [2, 'via-aerea'], [20, 'choque'], [150, 'choque'], [280, 'choque'], [300, 'antiarritmico'], [400, 'chocavel'], [401, 'choque'], [402, 'adrenalina']]
    expect(proximosPassos(parada(...base), 410 * S)).toEqual(['comprimir'])
    expect(proximosPassos(parada(...base), 485 * S)).toEqual(['comprimir', 'antiarritmico'])
    const mais: [number, TipoEvento][] = [...base, [490, 'antiarritmico'], [530, 'chocavel'], [531, 'choque'], [690, 'choque'], [691, 'adrenalina']]
    expect(proximosPassos(parada(...mais), 700 * S)).toEqual(['comprimir'])
    expect(proximosPassos(parada(...mais), 700 * S, true)).toEqual(['comprimir', 'antiarritmico'])
  })
  it('ciclo de 2 minutos e adrenalina de 3 em 3 minutos', () => {
    const p = parada([1, 'acesso'], [2, 'via-aerea'], [20, 'nao-chocavel'], [30, 'adrenalina'])
    expect(proximosPassos(p, 128 * S)).toEqual(['comprimir', 'preparar'])
    expect(proximosPassos(p, 141 * S)).toEqual(['conferir'])
    expect(proximosPassos(p, 211 * S)).toEqual(['conferir', 'adrenalina'])
  })
  it('voltou o pulso para a guia; parou de novo recomeça pelo ritmo', () => {
    const p = parada([20, 'nao-chocavel'], [100, 'pulso'])
    expect(proximosPassos(p, 110 * S)).toEqual([])
    expect(lerParada(p, 110 * S).situacao).toBe('pulso')
    p.eventos.push({ t: 200 * S, tipo: 'parou-de-novo' })
    expect(proximosPassos(p, 205 * S)[0]).toBe('ver-ritmo')
  })
  it('carga e doses da criança', () => {
    expect(cargaChoque(0)).toEqual([200, 200])
    expect([0, 1, 2].map((n) => cargaChoque(n, 15))).toEqual([[30, 30], [60, 60], [60, 150]])
    expect(cargaChoque(2, 40)).toEqual([160, 200])
    expect(dosesParadaCrianca(15)).toEqual({ adrenalina: { mg: 0.15, ml: 1.5 }, amiodarona: { mg: 75, ml: 1.5 }, amiodaronaSeguinte: { mg: 75, ml: 1.5 }, lidocaina: { mg: 15, ml: 0.8 }, soro: [150, 300] })
    expect(dosesParadaCrianca(60)!.amiodarona.mg).toBe(300)
    expect(dosesParadaCrianca(60)!.amiodaronaSeguinte.mg).toBe(150)
    expect(dosesParadaCrianca(70)).toBeNull()
    expect(relogio(125)).toBe('02:05')
  })
})

describe('intubação', () => {
  it('adulto de 70 kg com pressão boa', () => {
    const d = dosesIntubacao(70, 0, 'adulto')!
    expect(d.sedativos[0]).toMatchObject({ nome: 'Etomidato', mg: [21, 21], ml: [10.5, 10.5] })
    expect(d.sedativos[1]).toMatchObject({ nome: 'Cetamina', mg: [70, 140], ml: [1.4, 2.8] })
    expect(d.bloqueadores[0]).toMatchObject({ nome: 'Rocurônio', mg: [84, 84], ml: [8.4, 8.4] })
    expect(d.bloqueadores[1]).toMatchObject({ mg: [105, 105], ml: [10.5, 10.5] })
    expect(d.pre).toMatchObject({ dose: '1 a 3 mcg/kg', mg: [70, 210], ml: [1.4, 4.2] })
  })
  it('choque: metade do sedativo, sem fentanil, propofol nem midazolam', () => {
    const d = dosesIntubacao(70, 1, 'adulto')!
    expect(d.pre).toBeNull()
    expect(d.sedativos.map((s) => s.nome)).toEqual(['Cetamina', 'Etomidato'])
    expect(d.sedativos[1].mg).toEqual([10.5, 10.5])
  })
  it('bebê usa 2 mg/kg de succinilcolina', () => {
    expect(dosesIntubacao(6, 0, 'bebe')!.bloqueadores[1]).toMatchObject({ mg: [12, 12], ml: [1.2, 1.2] })
    expect(dosesIntubacao(1, 0, 'bebe')).toBeNull()
  })
  it('tubo por idade e volume corrente pela altura', () => {
    expect(tuboCrianca(0)).toEqual({ tubo: '3,0 a 3,5', cm: '9 a 10' })
    expect(tuboCrianca(5)).toEqual({ tubo: '5,0 a 5,5', cm: '14 a 16' })
    expect(tuboCrianca(16)).toEqual({ tubo: '7,0 a 7,5', cm: '20 a 22' })
    expect(volumeCorrente(170, 'M')).toEqual({ peso: 66, ml: [396, 528] })
    expect(volumeCorrente(160, 'F')).toEqual({ peso: 52, ml: [314, 419] })
  })
})

describe('drogas em bomba', () => {
  const v = (id: string, dose: number, peso = 70, i = 0) => {
    const d = DROGAS.find((x) => x.id === id)!
    return Math.round(vazaoBomba(d.unidade, d.preparos[i].conc, dose, peso)! * 100) / 100
  }
  it('vazão conferida à mão, 70 kg', () => {
    expect(v('noradrenalina', 0.1)).toBe(6.56)
    expect(v('noradrenalina', 0.1, 70, 1)).toBe(3.28)
    expect(v('adrenalina', 0.05)).toBe(13.13)
    expect(v('vasopressina', 0.03)).toBe(9)
    expect(v('dopamina', 5)).toBe(21)
    expect(v('dobutamina', 5)).toBe(21)
    expect(v('dobutamina', 5, 70, 1)).toBe(8.4)
    expect(v('milrinona', 0.5)).toBe(10.5)
    expect(v('nitroglicerina', 10)).toBe(3)
    expect(v('nitroprussiato', 0.5)).toBe(10.5)
    expect(v('fentanil', 1)).toBe(7)
    expect(v('midazolam', 0.05)).toBe(3.5)
    expect(v('propofol', 20)).toBe(8.4)
    expect(v('cetamina', 0.2)).toBe(7)
    expect(v('dexmedetomidina', 0.4)).toBe(7)
  })
  it('concentração bate com o preparo escrito', () => {
    // [mcg ou UI no frasco, volume final em mL]
    const conta: Record<string, [number, number][]> = {
      noradrenalina: [[16000, 250], [32000, 250]], adrenalina: [[4000, 250]], vasopressina: [[20, 100]], dopamina: [[250000, 250]],
      dobutamina: [[250000, 250], [250000, 100]], milrinona: [[20000, 100]], nitroglicerina: [[50000, 250]], nitroprussiato: [[50000, 250]],
      fentanil: [[2500, 250], [50, 1]], midazolam: [[150000, 150]], propofol: [[10000, 1]], cetamina: [[500000, 250]], dexmedetomidina: [[200, 50]],
    }
    for (const d of DROGAS) expect(d.preparos.map((p) => p.conc), d.id).toEqual(conta[d.id].map(([m, ml]) => m / ml))
  })
  it('ida e volta, limites e fontes', () => {
    const ids = new Set(referencias.map((r) => r.id))
    for (const d of DROGAS) {
      const ml = vazaoBomba(d.unidade, d.preparos[0].conc, d.inicio, 70)!
      expect(doseBomba(d.unidade, d.preparos[0].conc, ml, 70)).toBeCloseTo(d.inicio, 6)
      expect(d.inicio >= d.min && d.inicio <= d.max, d.id).toBe(true)
      expect(d.passos.every((x) => x >= d.min && x <= d.max), d.id).toBe(true)
      expect(ids.has(d.ref), d.ref).toBe(true)
      if (usaPeso(d.unidade)) expect(vazaoBomba(d.unidade, 1, 1, undefined)).toBeNull()
    }
  })
})
