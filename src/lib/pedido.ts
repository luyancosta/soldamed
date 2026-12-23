import { assinatura, quem } from '../data/documentos'
import { EXAMES, getExame, pedidos, type Exame, type GrupoExame, type IdExame, type Pedido } from '../data/pedidos'

const ORDEM: GrupoExame[] = ['Sangue', 'Urina e fezes', 'Sorologia e testes', 'Microbiologia', 'Imagem', 'Coração e outros']
const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export type OpcoesPedido = { codigos: boolean; preparo: boolean }
export type DadosPedido = { ids: IdExame[]; outros: string[]; campos: Record<string, string>; opcoes: OpcoesPedido }

/** Texto da solicitação, com o que a Res. CFM 2.381/2024 pede: exames, indicação clínica, paciente, médico e data. */
export function montarPedido({ ids, outros, campos, opcoes }: DadosPedido): string {
  const exames = [...new Set(ids)].map(getExame)
  let n = 0
  const blocos = ORDEM.map((g) => {
    const lista = exames.filter((e) => e.grupo === g)
    return lista.length ? `${g.toUpperCase()}\n${lista.map((e) => `${++n}. ${e.nome}${opcoes.codigos && e.sus ? ` [SUS ${e.sus}]` : ''}`).join('\n')}` : ''
  })
  const extras = outros.map((o) => o.trim()).filter(Boolean)
  if (extras.length) blocos.push(`OUTROS\n${extras.map((o) => `${++n}. ${o}`).join('\n')}`)
  const preparos = [...new Map(exames.filter((e): e is Exame & { preparo: string } => !!e.preparo).map((e) => [e.nome, e.preparo])).entries()]
  return [
    'SOLICITAÇÃO DE EXAMES',
    `Paciente: ${quem(campos)}.`,
    [`Indicação clínica: ${campos.indicacao?.trim() || '______________'}`, campos.autorizaCid === 'sim' && campos.cid?.trim() ? `CID: ${campos.cid.trim()} (com autorização do paciente)` : ''].filter(Boolean).join('\n'),
    ...blocos,
    opcoes.preparo && preparos.length ? `PREPARO\n${preparos.map(([nome, p]) => `- ${nome}: ${p}`).join('\n')}` : '',
    assinatura(campos),
  ].filter(Boolean).join('\n\n')
}

/** Exames para acrescentar, pelo nome. */
export function buscarExames(q: string, fora: Set<IdExame>, max = 8): IdExame[] {
  const f = normalizar(q.trim())
  if (f.length < 2) return []
  return (Object.keys(EXAMES) as IdExame[]).filter((id) => !fora.has(id) && normalizar(`${EXAMES[id].nome} ${id}`).includes(f)).slice(0, max)
}

export function buscarPedidos(q: string): Pedido[] {
  const f = normalizar(q.trim())
  return f ? pedidos.filter((p) => normalizar(`${p.nome} ${p.apelidos}`).includes(f)) : pedidos
}
