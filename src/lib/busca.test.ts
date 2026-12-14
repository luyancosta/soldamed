import { describe, expect, it } from 'vitest'
import { buscar } from './busca'

describe('busca global', () => {
  it('ignora acentos e caixa', () => expect(buscar('CETOACIDOSE')[0].rota).toBe('/plantao/cad'))
  it('acha por sinônimo', () => expect(buscar('infarto')[0].rota).toBe('/plantao/dor-toracica'))
  it('acha medicamento', () => expect(buscar('losartana').some((r) => r.tipo === 'Medicamento')).toBe(true))
  it('acha documento', () => expect(buscar('atestado')[0].rota).toBe('/documentos/atestado'))
  it('vazio retorna nada', () => expect(buscar('   ')).toEqual([]))
})
