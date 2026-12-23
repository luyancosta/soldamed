import { describe, expect, it } from 'vitest'
import { cadastroCompleto, codigoCompleto, decidirPortao, destinoSeguro, emailValido, limparCodigo, limparEmail, mensagemLogin, TERMOS_VERSAO, type Perfil } from './acesso'
import privacidade from '../pages/Privacidade.tsx?raw'

const perfil: Perfil = { nome: 'Ana', papel: 'interno', termos_versao: TERMOS_VERSAO }
const base = { exigir: true, disponivel: true, rota: '/', leu: true, temSessao: false, perfil: 'carregando' as const, semRede: false, entrouEm: null, agora: new Date('2026-12-23T12:00:00Z') }

describe('campos', () => {
  it('e-mail', () => {
    expect(emailValido(' Ana@Exemplo.com ')).toBe(true)
    expect(limparEmail(' Ana@Exemplo.com ')).toBe('ana@exemplo.com')
    for (const x of ['', 'ana', 'ana@', 'ana@x', 'a na@x.com']) expect(emailValido(x), x).toBe(false)
  })
  it('código colado com espaço, traço ou texto junto', () => {
    expect(limparCodigo('123 456')).toBe('123456')
    expect(limparCodigo('Seu código: 123-456')).toBe('123456')
    expect(codigoCompleto('12345')).toBe(false)
    expect(codigoCompleto('123456')).toBe(true)
  })
})

describe('cadastro', () => {
  it('exige nome, papel e o aceite da versão atual dos termos', () => {
    expect(cadastroCompleto(perfil)).toBe(true)
    expect(cadastroCompleto(null)).toBe(false)
    expect(cadastroCompleto({ ...perfil, nome: ' ' })).toBe(false)
    expect(cadastroCompleto({ ...perfil, papel: 'paciente' as never })).toBe(false)
    expect(cadastroCompleto({ ...perfil, termos_versao: '2025-01-01' })).toBe(false)
  })
})

describe('porteiro', () => {
  it('desligado, ou sem servidor configurado, não barra ninguém', () => {
    expect(decidirPortao({ ...base, exigir: false })).toBe('livre')
    expect(decidirPortao({ ...base, disponivel: false })).toBe('livre')
  })
  it('sem sessão pede para entrar, menos nas telas abertas', () => {
    expect(decidirPortao(base)).toBe('entrar')
    for (const rota of ['/entrar', '/termos', '/privacidade']) expect(decidirPortao({ ...base, rota })).toBe('livre')
  })
  it('com sessão, só passa com o cadastro completo', () => {
    expect(decidirPortao({ ...base, temSessao: true, perfil: 'completo' })).toBe('livre')
    expect(decidirPortao({ ...base, temSessao: true, perfil: 'falta' })).toBe('cadastro')
    expect(decidirPortao({ ...base, temSessao: true })).toBe('esperar')
  })
  it('sem internet, quem já entrou continua por 30 dias; quem nunca entrou, não', () => {
    const semRede = { ...base, semRede: true }
    expect(decidirPortao({ ...semRede, entrouEm: '2026-12-01T12:00:00Z' })).toBe('livre')
    expect(decidirPortao({ ...semRede, entrouEm: '2026-12-01T12:00:00Z', leu: false })).toBe('livre')
    expect(decidirPortao({ ...semRede, entrouEm: '2026-11-01T12:00:00Z' })).toBe('entrar')
    expect(decidirPortao({ ...semRede, entrouEm: '2027-12-01T12:00:00Z' })).toBe('entrar') // relógio mexido
    expect(decidirPortao(semRede)).toBe('entrar')
    expect(decidirPortao({ ...base, entrouEm: '2026-12-01T12:00:00Z' })).toBe('entrar') // com internet, saiu da conta
  })
  it('servidor fora do ar não tranca quem tem sessão', () => {
    expect(decidirPortao({ ...base, temSessao: true, perfil: 'erro' })).toBe('livre')
  })
})

describe('mensagens e retorno', () => {
  it('traduz os erros e nunca mostra inglês', () => {
    expect(mensagemLogin(null)).toBeNull()
    expect(mensagemLogin({ code: 'otp_expired' })).toMatch(/errado ou vencido/)
    expect(mensagemLogin({ message: 'Token has expired or is invalid' })).toMatch(/errado ou vencido/)
    expect(mensagemLogin({ message: 'For security purposes, you can only request this after 42 seconds.', status: 429 })).toMatch(/Espere/)
    expect(mensagemLogin({ message: 'Email address not authorized' })).toMatch(/ainda não está liberado/)
    expect(mensagemLogin({ message: 'Failed to fetch' })).toMatch(/Sem conexão/)
    expect(mensagemLogin({ message: 'Something weird' })).not.toMatch(/weird/)
  })
  it('só volta para telas do próprio app', () => {
    expect(destinoSeguro('/plantao/sepse')).toBe('/plantao/sepse')
    for (const x of ['//mau.com', 'https://mau.com', '/entrar', 'javascript:alert(1)', '', null, '/\\mau.com']) expect(destinoSeguro(x), String(x)).toBe('/')
  })
  it('a política de privacidade cita o que o cadastro guarda', () => {
    for (const x of ['nome', 'estudante, interno, residente ou médico', 'aceite']) expect(privacidade).toContain(x)
  })
})
