// Regras do login: quem entra, o que falta no cadastro e o que mostrar quando dá errado.
// Só lógica, sem rede e sem tela (testado em acesso.test.ts).

/**
 * Exigir login para usar o app?
 * Só ligar depois que o envio de e-mail estiver pronto no Supabase (SMTP próprio, ver supabase/emails/COMO-CONFIGURAR.md).
 * Ligado antes disso, ninguém recebe o código e todo mundo fica do lado de fora.
 */
export const EXIGIR_LOGIN = false

/** Data da versão dos Termos e da Política que a pessoa aceita. Mudou o texto de forma relevante? Mudar aqui: o app pede o aceite de novo. */
export const TERMOS_VERSAO = '2026-12-23'

export const PAPEIS = [
  { id: 'estudante', nome: 'Estudante de medicina' },
  { id: 'interno', nome: 'Interno' },
  { id: 'residente', nome: 'Residente' },
  { id: 'medico', nome: 'Médico' },
] as const
export type Papel = (typeof PAPEIS)[number]['id']
export type Perfil = { nome: string; papel: Papel; termos_versao: string; termos_aceitos_em?: string; criado_em?: string }

export const limparEmail = (s: string) => s.trim().toLowerCase()
export const emailValido = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(limparEmail(s))
/** O código tem 6 números (o Supabase permite configurar até 10). Aceita colado com espaço ou traço. */
export const limparCodigo = (s: string) => s.replace(/\D/g, '').slice(0, 10)
export const codigoCompleto = (s: string) => limparCodigo(s).length >= 6

export const cadastroCompleto = (p: Perfil | null | undefined): p is Perfil => Boolean(p && p.nome.trim().length >= 2 && PAPEIS.some((x) => x.id === p.papel) && p.termos_versao >= TERMOS_VERSAO)

/** Segundos até poder pedir outro código (o Supabase aceita um por minuto por pessoa). */
export const ESPERA_REENVIO_S = 60

const ERROS: Record<string, string> = {
  otp_expired: 'Código errado ou vencido. Confira os números ou peça outro.',
  over_email_send_rate_limit: 'Foram pedidos códigos demais. Espere alguns minutos e tente de novo.',
  over_request_rate_limit: 'Tentativas demais em pouco tempo. Espere alguns minutos.',
  email_address_invalid: 'Este e-mail não foi aceito. Confira se está escrito certo.',
  email_address_not_authorized: 'O envio de e-mails do app ainda não está liberado para todos. Tente mais tarde.',
  signup_disabled: 'A criação de contas está fechada no momento.',
  otp_disabled: 'A entrada por código está desligada no momento.',
  email_provider_disabled: 'A entrada por e-mail está desligada no momento.',
  user_banned: 'Esta conta está suspensa. Escreva para o suporte.',
  validation_failed: 'Confira o e-mail e o código.',
}

/** Mensagem em português para o erro que o servidor devolveu. */
export function mensagemLogin(e: { code?: string; status?: number; message?: string } | null | undefined): string | null {
  if (!e) return null
  if (e.code && ERROS[e.code]) return ERROS[e.code]
  const m = e.message ?? ''
  if (/expired|invalid.*(token|otp)|(token|otp).*invalid/i.test(m)) return ERROS.otp_expired
  if (/only request this after|rate limit/i.test(m) || e.status === 429) return ERROS.over_email_send_rate_limit
  if (/not authorized/i.test(m)) return ERROS.email_address_not_authorized
  if (/fetch|network|failed to|timeout|load failed/i.test(m) || e.status === 0) return 'Sem conexão com o servidor. Confira a internet e tente de novo.'
  return 'Não deu certo agora. Tente de novo em instantes.'
}

// ---------- Porteiro ----------
export type EstadoPerfil = 'carregando' | 'completo' | 'falta' | 'erro'
export type Decisao = 'livre' | 'esperar' | 'entrar' | 'cadastro'
/** Telas abertas a todos: a pessoa precisa poder ler os termos antes de aceitar. */
export const ROTAS_ABERTAS = ['/entrar', '/termos', '/privacidade']
/** Quem já entrou neste aparelho segue usando sem internet por este prazo. */
export const DIAS_SEM_REDE = 30

export function decidirPortao(e: { exigir: boolean; disponivel: boolean; rota: string; leu: boolean; temSessao: boolean; perfil: EstadoPerfil; semRede: boolean; entrouEm: string | null; agora: Date }): Decisao {
  if (!e.exigir || !e.disponivel || ROTAS_ABERTAS.includes(e.rota)) return 'livre'
  const dias = e.entrouEm ? (e.agora.getTime() - new Date(e.entrouEm).getTime()) / 86_400_000 : Infinity
  const conhecido = dias >= 0 && dias <= DIAS_SEM_REDE
  if (!e.leu) return conhecido && e.semRede ? 'livre' : 'esperar'
  if (!e.temSessao) return conhecido && e.semRede ? 'livre' : 'entrar'
  if (e.perfil === 'completo') return 'livre'
  if (e.perfil === 'falta') return 'cadastro'
  // Servidor fora do ar não tranca quem já tem conta: no plantão, o app precisa abrir.
  if (e.perfil === 'erro') return 'livre'
  return conhecido ? 'livre' : 'esperar'
}

/** Só aceita voltar para dentro do próprio app ("/plantao/sepse"), nunca para outro endereço. */
export const destinoSeguro = (d: string | null | undefined) => (d && /^\/(?!\/)[\w\-/]*$/.test(d) && !d.startsWith('/entrar') ? d : '/')
