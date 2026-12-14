import { describe, expect, it } from 'vitest'
import { getModelo } from './documentos'

describe('documentos', () => {
  const atestado = getModelo('atestado')!
  it('atestado não mostra CID sem autorização', () => {
    const t = atestado.montar({ paciente: 'Fulano', dias: '2', cid: 'J18.9' })
    expect(t).not.toContain('J18.9')
  })
  it('atestado mostra CID com autorização', () => {
    const t = atestado.montar({ paciente: 'Fulano', dias: '2', cid: 'J18.9', autorizaCid: 'sim' })
    expect(t).toContain('CID: J18.9')
  })
  it('SOAP omite blocos vazios', () => {
    const t = getModelo('soap')!.montar({ s: 'Sem queixas', p: 'Manter' })
    expect(t).toContain('S:\nSem queixas')
    expect(t).not.toContain('O:')
  })
})
