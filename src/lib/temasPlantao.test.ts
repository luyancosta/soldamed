import { describe, expect, it } from 'vitest'
import { GRUPOS_PLANTAO, itensAgrupados } from './temasPlantao'
import fonte from '../pages/Plantao.tsx?raw'

const bloco = fonte.slice(fonte.indexOf('const ABAS = ['), fonte.indexOf('\n]', fonte.indexOf('const ABAS = [')))
const ids = [...bloco.matchAll(/\{ id: '([^']+)'/g)].map((m) => m[1])

describe('grupos do Modo plantão', () => {
  it('lê os protocolos do arquivo', () => expect(ids.length).toBeGreaterThan(70))
  it('todo protocolo está em exatamente um grupo', () => {
    const agrupados = GRUPOS_PLANTAO.flatMap(([, l]) => l)
    expect(new Set(agrupados).size).toBe(agrupados.length)
    for (const id of ids) expect(agrupados, id).toContain(id)
    for (const id of agrupados) expect(ids, id).toContain(id)
  })
  it('ninguém cai em "Outros"', () => {
    expect(itensAgrupados(ids.map((id) => ({ id }))).filter((i) => i.grupo === 'Outros')).toEqual([])
  })
})
