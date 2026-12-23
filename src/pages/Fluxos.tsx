import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AREAS_FLUXO, ehFim, getFluxo, type Fim, type Fluxo } from '../data/fluxos'
import { buscarFluxos, noAtual, numerar, textoDoCaminho, type Resposta } from '../lib/fluxo'
import { CopiarImprimir } from '../components/Folha'
import { Fonte } from '../components/Fonte'
import { IconeSeta, IconeVoltar } from '../components/Icones'

const Itens = ({ itens }: { itens: string[] }) => <ul className="lista-limpa">{itens.map((i) => <li key={i}>{i}</li>)}</ul>

function Lista() {
  const [q, setQ] = useState('')
  const achados = buscarFluxos(q)
  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Fluxogramas</h1>
      </div>
      <main className="conteudo">
        <p className="texto-2">Responda uma pergunta por vez até chegar à conduta.</p>
        <input className="campo" type="search" placeholder="Buscar: dor no peito, mordida, dengue…" aria-label="Buscar fluxograma" value={q} onChange={(e) => setQ(e.target.value)} />
        {AREAS_FLUXO.map((a) => {
          const itens = achados.filter((f) => f.area === a)
          return itens.length ? (
            <section key={a} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <h2 className="titulo-secao">{a}</h2>
              <div className="lista-compacta">
                {itens.map((f) => <Link key={f.id} to={`/fluxos/${f.id}`}><span><b>{f.nome}</b></span><IconeSeta cor="var(--texto-2)" /></Link>)}
              </div>
            </section>
          ) : null
        })}
        {!achados.length ? <p className="texto-2">Nada com esse nome.</p> : null}
      </main>
    </>
  )
}

function Chegada({ f }: { f: Fim }) {
  return (
    <div className={`fluxo-fim fim-${f.nivel}`}>
      <h2>{f.titulo}</h2>
      <Itens itens={f.itens} />
      {f.veja ? <Link to={f.veja.rota} className="botao botao-secundario nao-imprimir">Abrir: {f.veja.nome}</Link> : null}
    </div>
  )
}

function Guia({ f }: { f: Fluxo }) {
  const [caminho, setCaminho] = useState<Resposta[]>([])
  const [inteiro, setInteiro] = useState(false)
  const alvo = useRef<HTMLDivElement>(null)
  const atual = noAtual(f, caminho)
  const no = f.nos[atual]
  const todos = useMemo(() => numerar(f), [f])
  const numero = (id: string) => todos.find((t) => t.id === id)?.numero
  useEffect(() => {
    if (caminho.length) alvo.current?.focus({ preventScroll: true })
    if (caminho.length) alvo.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [caminho])

  return (
    <>
      <div className="topo">
        <Link to="/fluxos" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>{f.nome}</h1>
      </div>
      <main className="conteudo">
        <div className="alternador nao-imprimir" role="group" aria-label="Como ver">
          <button type="button" aria-pressed={!inteiro} onClick={() => setInteiro(false)}>Passo a passo</button>
          <button type="button" aria-pressed={inteiro} onClick={() => setInteiro(true)}>Fluxo inteiro</button>
        </div>
        <h2 className="so-impressao">{f.nome}</h2>
        <section className="aviso aviso-verde" style={{ display: 'block' }}><b>Em todos:</b> <Itens itens={f.antes} /></section>
        {inteiro ? (
          <>
            <ol className="fluxo-inteiro">
              {todos.map(({ id, numero: n, no: x }) => (
                <li key={id} id={`no-${n}`} className={ehFim(x) ? `fim-${x.nivel}` : undefined}>
                  <span className="passo-numero">{n}</span>
                  <div>
                    <b>{ehFim(x) ? x.titulo : x.pergunta}</b>
                    {ehFim(x) ? <Itens itens={x.itens} /> : (
                      <>
                        {x.detalhe ? <Itens itens={x.detalhe} /> : null}
                        <div className="fluxo-saidas">
                          {x.opcoes.map(([r, d]) => <button key={r} type="button" onClick={() => document.getElementById(`no-${numero(d)}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' })}>{r} → {numero(d)}</button>)}
                        </div>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <button type="button" className="botao botao-secundario nao-imprimir" onClick={() => window.print()}>Imprimir o fluxo</button>
          </>
        ) : (
          <>
            {caminho.length ? (
              <ol className="fluxo-caminho" aria-label="Respostas dadas">
                {caminho.map((r, i) => {
                  const n = f.nos[r.no]
                  return ehFim(n) ? null : (
                    <li key={r.no}>
                      <button type="button" onClick={() => setCaminho(caminho.slice(0, i))} aria-label={`Mudar: ${n.pergunta}`}><span>{n.pergunta}</span><b>{n.opcoes[r.opcao][0]}</b></button>
                    </li>
                  )
                })}
              </ol>
            ) : null}
            <div ref={alvo} tabIndex={-1} className="fluxo-no" aria-live="polite">
              {ehFim(no) ? <Chegada f={no} /> : (
                <div className="cartao">
                  <h2 className="fluxo-pergunta">{no.pergunta}</h2>
                  {no.detalhe ? <Itens itens={no.detalhe} /> : null}
                  <div className={`fluxo-opcoes ${no.opcoes.length === 2 && no.opcoes.every(([r]) => r.length < 14) ? 'lado-a-lado' : ''}`}>
                    {no.opcoes.map(([r], i) => <button key={r} type="button" className="botao botao-secundario" onClick={() => setCaminho([...caminho, { no: atual, opcao: i }])}>{r}</button>)}
                  </div>
                </div>
              )}
            </div>
            {caminho.length ? (
              <div className="editor-barra nao-imprimir">
                <button type="button" className="botao botao-secundario" onClick={() => setCaminho(caminho.slice(0, -1))}>Voltar uma</button>
                <button type="button" className="botao botao-secundario" onClick={() => setCaminho([])}>Recomeçar</button>
              </div>
            ) : null}
            {ehFim(no) ? <CopiarImprimir texto={textoDoCaminho(f, caminho)} imprimir={false} /> : null}
          </>
        )}
        <div className="nao-imprimir">{f.referencias.map((r) => <Fonte key={r} id={r} />)}</div>
      </main>
    </>
  )
}

export function Fluxos() {
  const { id } = useParams()
  const f = getFluxo(id)
  return f ? <Guia key={f.id} f={f} /> : <Lista />
}
