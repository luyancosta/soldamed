// Gera a base de conhecimento da busca com IA a partir do conteúdo do app:
// doenças (resumo e seções) e referências (resumo verificado de cada fonte), com as telas que citam cada uma.
// Uso: npm run base-ia  → grava public/base-ia.json (publicado junto com o site; a função perguntar lê de lá)
import { readFileSync, writeFileSync } from 'node:fs'
import { condicoes } from '../src/data/condicoes.ts'
import { ehFim, fluxos } from '../src/data/fluxos.ts'
import { procedimentos } from '../src/data/procedimentos.ts'
import { injetaveis, REFS_INJETAVEIS } from '../src/data/injetaveis.ts'
import { DROGAS, infeccoes } from '../src/data/antibioticos.ts'
import { escoresCentral } from '../src/data/escoresCentral.ts'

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

// Fontes do ajuste pelo rim (receita) e das faixas dos exames colados: ficam em src/lib, fora das páginas lidas acima.
const mais = (id: string, o: Onde) => onde.set(id, [...(onde.get(id) ?? []), o])
for (const m of readFileSync('src/lib/rim.ts', 'utf8').matchAll(/refs: \[([^\]]+)\]/g))
  for (const r of m[1].matchAll(/'([^']+)'/g)) if (!onde.get(r[1])?.some((o) => o.r === '/prescricao')) mais(r[1], { n: 'Ajuste de dose pelo rim', r: '/prescricao' })
for (const id of ['pns-hemograma-2023', 'hu-ufjf-referencia-2022', 'gasometria-valores']) mais(id, { n: 'Ler exames', r: '/exames' })

for (const p of procedimentos) for (const id of p.referencias) mais(id, { n: p.nome, r: `/procedimentos/${p.id}` })
for (const id of [...REFS_INJETAVEIS, 'hcuftm-injetaveis-2024']) mais(id, { n: 'Injetáveis: preparo', r: '/injetaveis' })
mais('univasf-y-2019', { n: 'Pode correr junto?', r: '/injetaveis/junto' })
for (const f of infeccoes) for (const id of f.refs) mais(id, { n: `Antibiótico: ${f.nome}`, r: `/antibioticos/${f.id}` })
for (const e of escoresCentral) for (const id of e.refs) mais(id, { n: e.nome, r: `/escores/${e.id}` })

const docs: Doc[] = []
for (const c of condicoes) {
  const secoes = c.secoes.map((s) => `${s.titulo}: ${s.itens.join(' ')}`).join('\n')
  docs.push({ id: `d:${c.id}`, t: `${c.nome} (resumo do app)`, x: `${c.resumo}\n${secoes}`, r: `/doencas/${c.id}`, o: c.ferramenta ? [{ n: c.ferramenta.nome, r: c.ferramenta.rota }] : undefined })
}
for (const p of procedimentos)
  docs.push({
    id: `p:${p.id}`,
    t: `${p.nome} (procedimento do app)`,
    x: `Quando: ${p.quando.join(' ')}\nNão fazer: ${p.nao.join(' ')}\nMaterial: ${p.material.join(' ')}\nPassos: ${p.passos.map((x, i) => `${i + 1}. ${x}`).join(' ')}\nDepois: ${p.depois.join(' ')}\nCuidado: ${p.cuidado.join(' ')}`,
    r: `/procedimentos/${p.id}`,
  })
for (const f of fluxos)
  docs.push({
    id: `f:${f.id}`,
    t: `${f.nome} (fluxograma do app)`,
    x: `Em todos: ${f.antes.join(' ')}\n${Object.values(f.nos).filter(ehFim).map((n) => `${n.titulo}: ${n.itens.join(' ')}`).join('\n')}`,
    r: `/fluxos/${f.id}`,
  })
for (const i of injetaveis)
  docs.push({
    id: `i:${i.id}`,
    t: `${i.nome}: preparo do injetável (app)`,
    x: [`Apresentação: ${i.apresentacao}`, i.reconstituir && `Reconstituir: ${i.reconstituir}`, `Direto na veia: ${i.direto}`, `Infusão: ${i.infusao}`, `Músculo: ${i.im}`, i.sc && `Subcutâneo: ${i.sc}`, `Validade depois de pronto: ${i.validade}`, `Cuidado: ${i.cuidado.join(' ')}`].filter(Boolean).join('\n'),
    r: `/injetaveis/${i.id}`,
  })
for (const f of infeccoes) {
  const adulto = (l: typeof f.adulto) => l.map((x) => `${x.quando}: ${x.itens.map((y) => `${DROGAS[y.d].nome} ${y.dose}`).join(' + ')}${x.dias ? ` (${x.dias})` : ''}`).join('. ')
  const crianca = (l: NonNullable<typeof f.crianca>) => l.map((x) => `${x.quando}: ${x.itens.map((y) => `${DROGAS[y.d].nome} ${y.dia[0] === y.dia[1] ? y.dia[0] : y.dia.join(' a ')} mg/kg por dia ${y.via}, em ${y.vezes} dose(s), máximo de ${y.maxDose} mg por dose`).join(' + ')}${x.dias ? ` (${x.dias})` : ''}`).join('. ')
  docs.push({
    id: `a:${f.id}`,
    t: `Antibiótico: ${f.nome} (app)`,
    x: [f.antes?.join(' '), `Adulto: ${adulto(f.adulto)}`, `Adulto com alergia grave à penicilina: ${adulto(f.adultoAlergia)}`, f.crianca && `Criança: ${crianca(f.crianca)}`, f.criancaAlergia && `Criança com alergia grave: ${crianca(f.criancaAlergia)}`, f.criancaNota, f.notas?.join(' ')].filter(Boolean).join('\n'),
    r: `/antibioticos/${f.id}`,
  })
}
for (const e of escoresCentral)
  docs.push({
    id: `e:${e.id}`,
    t: `${e.nome} (escore do app)`,
    x: [
      e.paraQue,
      ...(e.grupos ?? []).map((g) => `${g.titulo}: ${g.opcoes.map(([t, p]) => `${t} = ${p}`).join('; ')}`),
      e.itens && `Itens: ${e.itens.map((k) => `${k.texto} (${k.pontos})`).join('; ')}`,
      e.numeros && `Precisa de: ${e.numeros.map((n) => n.nome).join(', ')}`,
      e.classes && e.classes.map(([c, t]) => `${c}: ${t}`).join('; '),
      e.faixas && `Resultado: ${e.faixas.map((f) => `até ${f.ate}: ${f.texto}`).join(' ')}`,
      ...(e.notas ?? []),
    ].filter(Boolean).join('\n'),
    r: `/escores/${e.id}`,
  })
for (const r of refs) {
  const o = onde.get(r.id)
  docs.push({ id: `r:${r.id}`, t: `${r.titulo} (${r.orgao}${r.ano ? `, ${r.ano}` : ''})`, x: r.observacao, u: r.url, o: o?.slice(0, 4) })
}
writeFileSync('public/base-ia.json', JSON.stringify(docs) + '\n')
console.log(`${docs.length} trechos (${condicoes.length} doenças, ${procedimentos.length} procedimentos, ${fluxos.length} fluxos, ${injetaveis.length} injetáveis, ${escoresCentral.length} escores, ${refs.length} referências)`)
