import { describe, expect, it } from 'vitest'
import { ADENOSINA_MG, AMIODARONA_IV, totalAmiodaronaMg, VERAPAMIL_TETO_MG } from './urgencias'

describe('arritmias no Plantão', () => {
  it('adenosina: 6 mg, depois 12 mg e 12 mg', () => {
    expect([...ADENOSINA_MG]).toEqual([6, 12, 12])
  })
  it('verapamil: teto de 20 mg', () => {
    expect(VERAPAMIL_TETO_MG).toBe(20)
  })
  it('amiodarona: 150 mg em 10 min, 1 mg/min por 6 h e 0,5 mg/min por 18 h, total de 1.050 mg', () => {
    expect(AMIODARONA_IV.ataqueMg).toBe(150)
    expect(totalAmiodaronaMg()).toBe(1050)
  })
})
