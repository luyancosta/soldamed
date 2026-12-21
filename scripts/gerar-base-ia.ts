// Gera a base de conhecimento da busca com IA a partir do conteúdo do app:
// doenças (resumo e seções) e referências (resumo verificado de cada fonte), com as telas que citam cada uma.
// Uso: npm run base-ia  → grava public/base-ia.json (publicado junto com o site; a função perguntar lê de lá)
import { readFileSync, writeFileSync } from 'node:fs'
import { condicoes } from '../src/data/condicoes.ts'

type Ref = { id: string; titulo: string; orgao: string; ano: number; observacao: string; url: string }
type Onde = { n: string; r: string }
type Doc = { id: string; t: string; x: string; r?: string; u?: string; o?: Onde[] }

const refs = JSON.parse(readFileSync('src/data/referencias.json', 'utf8')) as Ref[]

/** Liga cada referência às abas que a citam, lendo os componentes de uma página. */
function citacoes(arquivo: string, base: string, padrao: string, abas: Map<string, string>) {
  const fonte = readFileSync(arquivo, 'utf8')
  const componenteDaAba = new Map<string, string>()
  for (const m of fonte.matchAll(/aba === '([^']+)' \? <(\w+) \/>/g)) componenteDaAba.set(m[2], m[1])
  const fim = fonte.match(/: <(\w+) \/>\}/)
  if (fim) componenteDaAba.set(fim[1], padrao)
  const mapa = new Map<string, Onde[]>()
  const partes = fonte.split(/\nfunction (\w+)\(/)
  for (let i = 1; i < partes.length; i += 2) {
    const aba = componenteDaAba.get(partes[i])
    if (!aba) continue
    for (const m of partes[i + 1].matchAll(/<Fonte id="([^"]+)"/g)) {
      const l = mapa.get(m[1]) ?? []
      if (!l.some((o) => o.r === `${base}/${aba}`)) l.push({ n: abas.get(aba) ?? aba, r: `${base}/${aba}` })
      mapa.set(m[1], l)
    }
  }
  return mapa
}

function nomesDasAbas(arquivo: string) {
  const fonte = readFileSync(arquivo, 'utf8')
  const bloco = fonte.slice(fonte.indexOf('const ABAS = ['), fonte.indexOf('\n]', fonte.indexOf('const ABAS = [')))
  return new Map([...bloco.matchAll(/\{ id: '([^']+)', nome: '([^']+)'/g)].map((m) => [m[1], m[2]] as [string, string]))
}

const onde = new Map<string, Onde[]>()
for (const [arq, base, padrao] of [['src/pages/Plantao.tsx', '/plantao', 'curb65'], ['src/pages/Calculadoras.tsx', '/calculadoras', 'renal']] as const) {
  for (const [id, l] of citacoes(arq, base, padrao, nomesDasAbas(arq))) onde.set(id, [...(onde.get(id) ?? []), ...l])
}
for (const c of condicoes)
  for (const id of c.referencias) onde.set(id, [...(onde.get(id) ?? []), { n: c.nome, r: `/doencas/${c.id}` }])

const docs: Doc[] = []
for (const c of condicoes) {
  const secoes = c.secoes.map((s) => `${s.titulo}: ${s.itens.join(' ')}`).join('\n')
  docs.push({ id: `d:${c.id}`, t: `${c.nome} (resumo do app)`, x: `${c.resumo}\n${secoes}`, r: `/doencas/${c.id}`, o: c.ferramenta ? [{ n: c.ferramenta.nome, r: c.ferramenta.rota }] : undefined })
}
for (const r of refs) {
  const o = onde.get(r.id)
  docs.push({ id: `r:${r.id}`, t: `${r.titulo} (${r.orgao}${r.ano ? `, ${r.ano}` : ''})`, x: r.observacao, u: r.url, o: o?.slice(0, 4) })
}
writeFileSync('public/base-ia.json', JSON.stringify(docs) + '\n')
console.log(`${docs.length} trechos (${condicoes.length} doenças, ${refs.length} referências)`)
