// Páginas fixadas no início. Só guarda o endereço da tela e o nome, no aparelho.
import { INDICE } from './busca'

export type Favorito = { rota: string; nome: string }
const CHAVE = 'plantaofacil.favoritos'
const LIMITE = 24
/** Telas com nome próprio (o índice tem mais de uma entrada para elas). */
const NOMES: Record<string, string> = {
  '/prescricao': 'Prescrição', '/plantao': 'Modo plantão', '/calculadoras': 'Calculadoras', '/doencas': 'Doenças', '/estudo': 'Estudo', '/paciente': 'Paciente',
  '/documentos': 'Modelos e documentos', '/anamnese': 'Anamnese guiada', '/exames': 'Ler exames', '/pedidos': 'Pedidos de exame', '/fluxos': 'Fluxogramas', '/procedimentos': 'Procedimentos', '/crianca': 'Criança pelo peso', '/antibioticos': 'Antibiótico por infecção', '/injetaveis': 'Injetáveis', '/injetaveis/junto': 'Pode correr junto?', '/escores': 'Escores e calculadoras', '/texto': 'Escrever prontuário', '/perguntar': 'Pergunte à IA', '/guias': 'Vacinas e pré-natal', '/diretrizes': 'Diretrizes', '/cid': 'CID-10 e CID-11',
}
/** Telas que não faz sentido fixar. */
export const SEM_FAVORITO = ['/', '/conta', '/entrar', '/termos', '/privacidade']

let memoria: Favorito[] | null = null
const ouvintes = new Set<() => void>()

export function lerFavoritos(): Favorito[] {
  if (memoria) return memoria
  try {
    const x: unknown = JSON.parse(globalThis.localStorage?.getItem(CHAVE) ?? '[]')
    memoria = Array.isArray(x) ? x.filter((f): f is Favorito => typeof f?.rota === 'string' && f.rota.startsWith('/') && typeof f?.nome === 'string').slice(0, LIMITE) : []
  } catch {
    memoria = []
  }
  return memoria
}
export const assinarFavoritos = (f: () => void) => { ouvintes.add(f); return () => { ouvintes.delete(f) } }

export const nomeDaRota = (rota: string, titulo = ''): string => NOMES[rota] ?? INDICE.find((r) => r.rota === rota)?.titulo ?? (titulo.trim() || rota.slice(1))

/** Fixa ou solta. Devolve false quando já chegou ao limite. */
export function alternarFavorito(rota: string, titulo = ''): boolean {
  const atual = lerFavoritos()
  const tem = atual.some((f) => f.rota === rota)
  if (!tem && atual.length >= LIMITE) return false
  memoria = tem ? atual.filter((f) => f.rota !== rota) : [...atual, { rota, nome: nomeDaRota(rota, titulo) }]
  try { globalThis.localStorage?.setItem(CHAVE, JSON.stringify(memoria)) } catch { /* segue em memória */ }
  ouvintes.forEach((f) => f())
  return true
}
/** Só para os testes. */
export const esquecerMemoria = () => { memoria = null }
