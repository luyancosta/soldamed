import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CopiarImprimir } from '../components/Folha'
import { Fonte } from '../components/Fonte'
import { Campo, numMilhar } from '../components/Formulario'
import { IconeSeta, IconeVoltar } from '../components/Icones'
import { AREAS_ESCORE, ESCORES_LIGADOS, escoresCentral, getEscore } from '../data/escoresCentral'
import { faltam, resultado, vazia, type Entrada, type Escore } from '../lib/escoresTipos'

const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const TODOS = [
  ...escoresCentral.map((e) => ({ nome: e.nome, area: e.area, rota: `/escores/${e.id}`, busca: normalizar(`${e.nome} ${e.apelidos} ${e.paraQue}`) })),
  ...ESCORES_LIGADOS.map((e) => ({ nome: e.nome, area: e.area as string, rota: e.rota, busca: normalizar(`${e.nome} ${e.apelidos}`) })),
].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
const COR = { alto: 'r-alto', medio: 'r-intermediario', baixo: 'r-baixo' } as const

function Lista() {
  const [q, setQ] = useState('')
  const f = normalizar(q.trim())
  const achados = TODOS.filter((e) => !f || f.split(/\s+/).every((p) => e.busca.includes(p)))
  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Escores e calculadoras</h1>
      </div>
      <main className="conteudo">
        <input className="campo" type="search" placeholder="Buscar: nihss, dor de garganta, trombose…" aria-label="Buscar escore" value={q} onChange={(e) => setQ(e.target.value)} />
        {AREAS_ESCORE.map((a) => {
          const itens = achados.filter((e) => e.area === a)
          return itens.length ? (
            <details key={a + (f ? 'x' : '')} className="grupo-recolhe" open={f ? true : undefined}>
              <summary>{a} <span className="texto-2">({itens.length})</span></summary>
              <div className="lista-compacta">
                {itens.map((e) => <Link key={e.rota + e.nome} to={e.rota}><span><b>{e.nome}</b></span><IconeSeta cor="var(--texto-2)" /></Link>)}
              </div>
            </details>
          ) : null
        })}
        {!achados.length ? <p className="texto-2">Nada com esse nome.</p> : null}
        <p className="texto-2">Escore ajuda a decidir, não decide. Se a nota não combina com o paciente, vale o paciente.</p>
      </main>
    </>
  )
}

function Conta({ e }: { e: Escore }) {
  const [x, setX] = useState<Entrada>(() => vazia(e))
  const [escolhas, setEscolhas] = useState<(number | null)[]>(() => (e.grupos ?? []).map(() => (e.normal ? 0 : null)))
  const [txt, setTxt] = useState<Record<string, string>>({})
  const falta = faltam(e, x)
  const r = resultado(e, x)
  const limpar = () => { setX(vazia(e)); setEscolhas((e.grupos ?? []).map(() => (e.normal ? 0 : null))); setTxt({}) }
  const escolher = (g: number, o: number) => {
    setEscolhas(escolhas.map((v, k) => (k === g ? o : v)))
    setX({ ...x, g: x.g.map((v, k) => (k === g ? e.grupos![g].opcoes[o][1] : v)) })
  }
  const marcar = (k: number) => {
    const i = new Set(x.i)
    if (i.has(k)) i.delete(k)
    else i.add(k)
    setX({ ...x, i })
  }
  const digitar = (id: string, v: string, min: number, max: number) => {
    setTxt({ ...txt, [id]: v })
    const n = numMilhar(v)
    setX({ ...x, n: { ...x.n, [id]: n !== undefined && n >= min && n <= max ? n : undefined } })
  }
  const fora = (e.numeros ?? []).filter((n) => txt[n.id]?.trim() && x.n[n.id] === undefined)
  return (
    <>
      {e.numeros ? (
        <section className="cartao">
          <div className="grade-2">
            {e.numeros.map((n) => <Campo key={n.id} rotulo={n.nome + (n.opcional ? ' (se tiver)' : '')} valor={txt[n.id] ?? ''} onChange={(v) => digitar(n.id, v, n.min, n.max)} unidade={n.un} />)}
          </div>
          {fora.map((n) => <small key={n.id} className="texto-alerta" role="alert">{n.nome}: confira o número e a unidade ({n.min.toLocaleString('pt-BR')} a {n.max.toLocaleString('pt-BR')} {n.un}).</small>)}
        </section>
      ) : null}
      {e.grupos ? (
        <section className="cartao" style={{ gap: 18 }}>
          {e.grupos.map((g, k) => (
            <div key={g.titulo} role="radiogroup" aria-label={g.titulo} className="escolha">
              <div className="escolha-titulo">{g.titulo}</div>
              {g.dica ? <small className="texto-2">{g.dica}</small> : null}
              <div className="escolhidos">
                {g.opcoes.map(([t], o) => <button key={t} type="button" role="radio" aria-checked={escolhas[k] === o} className="escolher" onClick={() => escolher(k, o)}>{t}</button>)}
              </div>
            </div>
          ))}
        </section>
      ) : null}
      {e.itens ? (
        <section className="cartao grupo-marcar">
          <h2 className="secao-titulo">{e.tituloItens ?? 'Marque o que o paciente tem'}</h2>
          {e.itens.map((it, k) => (
            <label key={it.texto} className="marcar"><input type="checkbox" checked={x.i.has(k)} onChange={() => marcar(k)} /><span>{it.texto}</span></label>
          ))}
        </section>
      ) : null}
      <div className={`resultado resultado-fixo ${r ? COR[r.cor] : 'r-espera'}`} aria-live="polite">
        <div>
          <div className="resultado-valor">{r ? r.valor : falta === 1 ? 'Falta 1 resposta' : `Faltam ${falta} respostas`}</div>
          {r ? <div>{r.texto}</div> : null}
          {r?.detalhe?.map((d) => <small key={d}>{d}</small>)}
        </div>
      </div>
      <CopiarImprimir imprimir={false} travado={!r} onLimpar={limpar} texto={r ? `${e.nome.split(':')[0]}: ${r.valor}. ${r.texto}` : ''} />
    </>
  )
}

function Detalhe({ e }: { e: Escore }) {
  return (
    <>
      <div className="topo">
        <Link to="/escores" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>{e.nome}</h1>
      </div>
      <main className="conteudo">
        <p className="texto-2">{e.paraQue}</p>
        {e.classes ? (
          <section className="cartao">
            <dl className="classes">{e.classes.map(([c, t]) => <div key={c}><dt>{c}</dt><dd>{t}</dd></div>)}</dl>
          </section>
        ) : <Conta key={e.id} e={e} />}
        {e.notas?.length ? <section className="cartao"><h2 className="secao-titulo">Atenção</h2><ul className="lista-limpa">{e.notas.map((n) => <li key={n}>{n}</li>)}</ul></section> : null}
        <div className="atalhos-texto">{e.veja?.map((v) => <Link key={v.rota} to={v.rota} className="link-lista">Ver: {v.nome}</Link>)}</div>
        {e.refs.map((r) => <Fonte key={r} id={r} />)}
      </main>
    </>
  )
}

export function Escores() {
  const { id } = useParams()
  const e = getEscore(id)
  return e ? <Detalhe key={e.id} e={e} /> : <Lista />
}
