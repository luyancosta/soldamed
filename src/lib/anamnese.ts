// Monta o texto da anamnese a partir das respostas. Tudo fica só na memória da tela.
import { QUEIXAS, UNIDADES_TEMPO, type Queixa } from '../data/anamnese'

/** sim = presente; nao = paciente nega; ausente da lista = não perguntado. */
export type Resposta = 'sim' | 'nao'
export type Respostas = Record<string, Resposta>
export type Unidade = (typeof UNIDADES_TEMPO)[number]

export type EstadoAnamnese = {
  idade?: number
  sexo?: 'M' | 'F'
  queixa?: string
  queixaLivre?: string
  inicio?: 'súbito' | 'gradual'
  duracao?: number
  unidade?: Unidade
  local: string[]
  carater: string[]
  irradiacao: string[]
  piora: string[]
  melhora: string[]
  intensidade?: number
  evolucao?: string
  episodiosPrevios?: Resposta
  sintomas: Respostas
  alertas: Respostas
  antecedentes: Respostas
  habitos: Respostas
  gestacao?: Resposta
  medicacoes?: string
  alergias?: string
  observacoes?: string
}

export const estadoInicial = (): EstadoAnamnese => ({
  local: [], carater: [], irradiacao: [], piora: [], melhora: [],
  sintomas: {}, alertas: {}, antecedentes: {}, habitos: {},
})

const SINGULAR: Record<Unidade, string> = { minutos: 'minuto', horas: 'hora', dias: 'dia', semanas: 'semana', meses: 'mês' }

export function tempo(n: number | undefined, u: Unidade | undefined) {
  if (n === undefined || !(n > 0) || !u) return ''
  const v = Number.isInteger(n) ? String(n) : String(n).replace('.', ',')
  return `${v} ${n === 1 ? SINGULAR[u] : u}`
}

/** "a", "a e b", "a, b e c" */
export function juntar(itens: string[], sep = ', ') {
  if (itens.length <= 1) return itens.join('')
  return itens.slice(0, -1).join(sep) + ' e ' + itens[itens.length - 1]
}

const cap = (t: string) => (t ? t[0].toUpperCase() + t.slice(1) : t)
const doTipo = (r: Respostas, tipo: Resposta) => Object.keys(r).filter((k) => r[k] === tipo)

export const queixaPorId = (id?: string): Queixa | undefined => QUEIXAS.find((q) => q.id === id)

export function gerarAnamnese(e: EstadoAnamnese): string {
  const linhas: string[] = []
  const q = queixaPorId(e.queixa)
  const nome = q && q.id !== 'outra' ? q.nome : (e.queixaLivre ?? '').trim()

  const id: string[] = []
  if (e.idade !== undefined && e.idade >= 0 && e.idade < 130) id.push(`${e.idade} ${e.idade === 1 ? 'ano' : 'anos'}`)
  if (e.sexo) id.push(e.sexo === 'M' ? 'sexo masculino' : 'sexo feminino')
  if (id.length) linhas.push(`ID: ${id.join(', ')}.`)

  const dur = tempo(e.duracao, e.unidade)
  if (nome) linhas.push(`QP: ${cap(nome)}${dur ? ` há ${dur}` : ''}.`)

  const hda: string[] = []
  if (nome) {
    let frase = cap(nome)
    if (e.inicio) frase += ` de início ${e.inicio}`
    if (dur) frase += ` há ${dur}`
    if (e.local.length) frase += `, localizada em ${juntar(e.local)}`
    if (e.carater.length) frase += `, ${juntar(e.carater)}`
    if (e.irradiacao.length) frase += `, com irradiação para ${juntar(e.irradiacao)}`
    if (e.intensidade !== undefined && e.intensidade >= 0 && e.intensidade <= 10) frase += `, intensidade ${e.intensidade}/10`
    hda.push(frase + '.')
  }
  if (e.piora.length) hda.push(`Piora com ${juntar(e.piora)}.`)
  if (e.melhora.length) hda.push(`Melhora com ${juntar(e.melhora)}.`)
  if (e.evolucao) hda.push(`Evolução: ${e.evolucao}.`)
  if (e.episodiosPrevios) hda.push(e.episodiosPrevios === 'sim' ? 'Refere episódios semelhantes anteriores.' : 'Primeiro episódio.')
  const refere = doTipo(e.sintomas, 'sim')
  const nega = doTipo(e.sintomas, 'nao')
  if (refere.length) hda.push(`Associa ${juntar(refere)}.`)
  if (nega.length) hda.push(`Nega ${juntar(nega)}.`)
  if (hda.length) linhas.push(`HDA: ${hda.join(' ')}`)

  const alertaSim = doTipo(e.alertas, 'sim')
  const alertaNao = doTipo(e.alertas, 'nao')
  if (alertaSim.length) linhas.push(`Sinais de alerta presentes: ${alertaSim.join('; ')}.`)
  if (alertaNao.length) linhas.push(`Sinais de alerta pesquisados e ausentes: ${alertaNao.join('; ')}.`)

  const ant: string[] = []
  const antSim = doTipo(e.antecedentes, 'sim')
  const antNao = doTipo(e.antecedentes, 'nao')
  if (antSim.length) ant.push(`${cap(juntar(antSim))}.`)
  if (antNao.length) ant.push(`Nega ${juntar(antNao)}.`)
  if (e.gestacao) ant.push(e.gestacao === 'sim' ? 'Gestante ou possibilidade de gestação.' : 'Nega possibilidade de gestação.')
  if (ant.length) linhas.push(`Antecedentes: ${ant.join(' ')}`)

  if (e.medicacoes?.trim()) linhas.push(`Medicações em uso: ${e.medicacoes.trim()}.`.replace(/\.\.$/, '.'))
  if (e.alergias?.trim()) linhas.push(`Alergias: ${e.alergias.trim()}.`.replace(/\.\.$/, '.'))

  const hab: string[] = []
  const habSim = doTipo(e.habitos, 'sim')
  const habNao = doTipo(e.habitos, 'nao')
  if (habSim.length) hab.push(`${cap(juntar(habSim))}.`)
  if (habNao.length) hab.push(`Nega ${juntar(habNao)}.`)
  if (hab.length) linhas.push(`Hábitos: ${hab.join(' ')}`)

  if (e.observacoes?.trim()) linhas.push(`Observações: ${e.observacoes.trim()}`)
  return linhas.join('\n')
}
