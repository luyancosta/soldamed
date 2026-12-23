import { ehFim, fluxos, type Fim, type Fluxo, type Passo } from '../data/fluxos'

const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export type Resposta = { no: string; opcao: number }
export type NoNumerado = { id: string; numero: number; no: Passo | Fim }

/** Segue as respostas a partir do início e devolve o nó em que o usuário está. */
export function noAtual(f: Fluxo, caminho: Resposta[]): string {
  const ultima = caminho[caminho.length - 1]
  if (!ultima) return 'inicio'
  const n = f.nos[ultima.no]
  return ehFim(n) ? ultima.no : n.opcoes[ultima.opcao][1]
}

/** Todos os nós, numerados na ordem em que aparecem: serve para ver e imprimir o fluxo inteiro. */
export function numerar(f: Fluxo): NoNumerado[] {
  const ordem: string[] = []
  const visitar = (id: string) => {
    if (ordem.includes(id)) return
    ordem.push(id)
    const n = f.nos[id]
    if (!ehFim(n)) n.opcoes.forEach(([, d]) => visitar(d))
  }
  visitar('inicio')
  return ordem.map((id, i) => ({ id, numero: i + 1, no: f.nos[id] }))
}

/** Caminho em texto, para colar no prontuário. */
export function textoDoCaminho(f: Fluxo, caminho: Resposta[]): string {
  const linhas = caminho.map(({ no, opcao }) => {
    const n = f.nos[no] as Passo
    return `- ${n.pergunta} ${n.opcoes[opcao][0]}`
  })
  const fim = f.nos[noAtual(f, caminho)]
  return [f.nome.toUpperCase(), ...linhas, ...(ehFim(fim) ? [`CONDUTA: ${fim.titulo}`, ...fim.itens.map((i) => `- ${i}`)] : [])].join('\n')
}

export function buscarFluxos(q: string): Fluxo[] {
  const x = normalizar(q.trim())
  return x ? fluxos.filter((f) => normalizar(`${f.nome} ${f.apelidos}`).includes(x)) : fluxos
}
