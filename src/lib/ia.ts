// Cliente da busca com IA. A pergunta vai para a função "perguntar" no servidor;
// a chave da IA nunca passa pelo app.
import { chamarFuncao } from './sync'

export type OndeIa = { n: string; r: string }
export type FonteIa = { n: number; titulo: string; rota?: string; url?: string; onde?: OndeIa[] }
export type RespostaIa = { resposta: string; fontes: FonteIa[]; restantes?: number }

export const LIMITE_PERGUNTA = 500

const MENSAGENS: Record<string, string> = {
  limite_usuario: 'Você usou as 20 perguntas de hoje. A cota renova amanhã.',
  limite_global: 'A busca com IA chegou ao limite de hoje. Tente amanhã.',
  ia_nao_configurada: 'A busca com IA ainda não foi ativada no servidor.',
  entrar: 'Entre na sua conta para usar a busca com IA.',
  tamanho: `Escreva entre 3 e ${LIMITE_PERGUNTA} caracteres.`,
  sem_servidor: 'A conta não está configurada neste servidor.',
}

export function mensagemDeErro(erro?: string, status?: number) {
  if (erro && MENSAGENS[erro]) return MENSAGENS[erro]
  if (status === 401) return MENSAGENS.entrar
  return 'Não foi possível responder agora. Tente de novo em instantes.'
}

export async function perguntarIa(pergunta: string): Promise<{ ok: true; dados: RespostaIa } | { ok: false; erro: string }> {
  const r = await chamarFuncao<RespostaIa>('perguntar', { pergunta: pergunta.trim() })
  if (r.dados && typeof r.dados.resposta === 'string') return { ok: true, dados: r.dados }
  return { ok: false, erro: mensagemDeErro(r.erro, r.status) }
}

/** Separa a resposta em blocos: parágrafos e listas com "- ". */
export function blocosDaResposta(texto: string): ({ tipo: 'p'; texto: string } | { tipo: 'lista'; itens: string[] })[] {
  const blocos: ({ tipo: 'p'; texto: string } | { tipo: 'lista'; itens: string[] })[] = []
  for (const linha of texto.replace(/\*\*/g, '').split('\n').map((l) => l.trim()).filter(Boolean)) {
    const item = linha.match(/^[-•]\s+(.*)$/)
    const ultimo = blocos[blocos.length - 1]
    if (item) {
      if (ultimo?.tipo === 'lista') ultimo.itens.push(item[1])
      else blocos.push({ tipo: 'lista', itens: [item[1]] })
    } else blocos.push({ tipo: 'p', texto: linha })
  }
  return blocos
}
