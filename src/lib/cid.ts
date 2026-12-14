// Busca na CID-10 (tabela DATASUS) por código ou por palavras.
// Os dados (~1 MB) só são carregados quando a busca de CID é aberta.

export type ItemCid = { codigo: string; descricao: string; categoria: boolean }
export type DadosCid10 = {
  versao: string
  capitulos: [string, string, string, string][]
  grupos: [string, string, string][]
  codigos: [string, string][]
  extras: string[]
}

type Indexado = ItemCid & { alvo: string; sem: string }

const tirarAcentos = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '')
export const normalizar = (s: string) => tirarAcentos(s.toLowerCase()).replace(/[^a-z0-9.\s]/g, ' ')
const semPonto = (c: string) => c.replace('.', '').toUpperCase()

let indice: Indexado[] | null = null
let comuns = new Set<string>()
/** Códigos usados nas doenças do app sobem na lista (são os mais usados no dia a dia). */
export function definirComuns(codigos: string[]) {
  comuns = new Set(codigos)
}
let dados: DadosCid10 | null = null

export function prepararCid(d: DadosCid10) {
  dados = d
  indice = d.codigos.map(([codigo, descricao]) => ({
    codigo,
    descricao,
    categoria: !codigo.includes('.'),
    alvo: normalizar(descricao),
    sem: semPonto(codigo),
  }))
}

export async function carregarCid(): Promise<void> {
  if (indice) return
  const m = await import('../data/cid10.json')
  prepararCid((m.default ?? m) as unknown as DadosCid10)
}

export const cidPronta = () => indice !== null

/** Parece um código? Ex.: J45, j45.9, J459, I10 */
export const pareceCodigo = (q: string) => /^[a-z]\d{1,2}(?:[.,]?\d{0,2})?$/i.test(q.trim())

export function buscarCid(consulta: string, limite = 40): ItemCid[] {
  if (!indice) return []
  const q = consulta.trim()
  if (!q) return []
  if (pareceCodigo(q)) {
    const alvo = semPonto(q.replace(',', '.'))
    return indice
      .filter((i) => i.sem.startsWith(alvo))
      .sort((a, b) => (a.sem === alvo ? -1 : b.sem === alvo ? 1 : a.sem.length - b.sem.length || a.sem.localeCompare(b.sem)))
      .slice(0, limite)
  }
  const palavras = normalizar(q).split(/\s+/).filter((p) => p.length > 1)
  if (!palavras.length) return []
  const achados: { i: Indexado; pontos: number }[] = []
  for (const i of indice) {
    const termos = i.alvo.split(/\s+/)
    let pontos = 0
    let todas = true
    for (const p of palavras) {
      if (termos.some((t) => t === p)) pontos += 3
      else if (termos.some((t) => t.startsWith(p))) pontos += 2
      else if (i.alvo.includes(p)) pontos += 1
      // variação de gênero/número: "urinaria" acha "urinário", "infeccoes" acha "infecção"
      else if (p.length >= 5 && termos.some((t) => t.startsWith(p.slice(0, -2)))) pontos += 1
      else { todas = false; break }
    }
    if (!todas) continue
    if (i.alvo.startsWith(palavras[0])) pontos += 2
    if (i.categoria) pontos += 1
    if (comuns.has(i.codigo)) pontos += 3
    achados.push({ i, pontos })
  }
  return achados
    .sort((a, b) => b.pontos - a.pontos || a.i.descricao.length - b.i.descricao.length || a.i.codigo.localeCompare(b.i.codigo))
    .slice(0, limite)
    .map((x) => x.i)
}

export function descricaoCid(codigo: string): string | undefined {
  return indice?.find((i) => i.codigo === codigo)?.descricao
}

export function capituloDe(codigo: string): string | undefined {
  if (!dados) return undefined
  const c3 = codigo.slice(0, 3).toUpperCase()
  const cap = dados.capitulos.find(([, de, ate]) => c3 >= de && c3 <= ate)
  const gr = dados.grupos.find(([de, ate]) => c3 >= de && c3 <= ate)
  return [cap ? `Cap. ${cap[0]} – ${cap[3]}` : '', gr ? gr[2] : ''].filter(Boolean).join(' · ')
}

export const ehExtra = (codigo: string) => dados?.extras.includes(codigo) ?? false
