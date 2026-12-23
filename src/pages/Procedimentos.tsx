import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CONSENTIMENTOS } from '../data/consentimentos'
import { AREAS_PROCEDIMENTO, getProcedimento, procedimentos, type Procedimento } from '../data/procedimentos'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeSeta, IconeVoltar } from '../components/Icones'

const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

function Lista() {
  const [q, setQ] = useState('')
  const f = normalizar(q.trim())
  const achados = procedimentos.filter((p) => !f || normalizar(`${p.nome} ${p.apelidos}`).includes(f))
  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Procedimentos</h1>
      </div>
      <main className="conteudo">
        <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Para relembrar o passo a passo. Procedimento se aprende com supervisão, e não pela tela.</div></div>
        <input className="campo" type="search" placeholder="Buscar: dreno, sonda, abscesso…" aria-label="Buscar procedimento" value={q} onChange={(e) => setQ(e.target.value)} />
        {AREAS_PROCEDIMENTO.map((a) => {
          const itens = achados.filter((p) => p.area === a)
          return itens.length ? (
            <section key={a} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <h2 className="titulo-secao">{a}</h2>
              <div className="lista-compacta">
                {itens.map((p) => <Link key={p.id} to={`/procedimentos/${p.id}`}><span><b>{p.nome}</b></span><IconeSeta cor="var(--texto-2)" /></Link>)}
              </div>
            </section>
          ) : null
        })}
        {!achados.length ? <p className="texto-2">Nada com esse nome.</p> : null}
      </main>
    </>
  )
}

const Itens = ({ itens }: { itens: string[] }) => <ul className="lista-limpa">{itens.map((i) => <li key={i}>{i}</li>)}</ul>

function Detalhe({ p }: { p: Procedimento }) {
  const [feitos, setFeitos] = useState<Set<number>>(new Set())
  const [separado, setSeparado] = useState<Set<number>>(new Set())
  const alternar = (atual: Set<number>, i: number) => {
    const n = new Set(atual)
    if (n.has(i)) n.delete(i)
    else n.add(i)
    return n
  }
  return (
    <>
      <div className="topo">
        <Link to="/procedimentos" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>{p.nome}</h1>
      </div>
      <main className="conteudo">
        <div className="duas-colunas">
          <div className="coluna">
            <section className="cartao"><h2 className="secao-titulo">Quando fazer</h2><Itens itens={p.quando} /></section>
            <section className="aviso aviso-vermelho"><IconeAlerta cor="var(--vermelho-escuro)" /><div><h2 className="secao-titulo">Não fazer, ou resolver antes</h2><Itens itens={p.nao} /></div></section>
            <section className="cartao grupo-marcar">
              <h2 className="secao-titulo">Separar</h2>
              {p.material.map((m, i) => (
                <label key={m} className="marcar"><input type="checkbox" checked={separado.has(i)} onChange={() => setSeparado(alternar(separado, i))} /><span>{m}</span></label>
              ))}
            </section>
          </div>
          <div className="coluna">
            <section className="cartao">
              <h2 className="secao-titulo">Passo a passo</h2>
              <ol className="passos">
                {p.passos.map((x, i) => (
                  <li key={x}>
                    <button type="button" aria-pressed={feitos.has(i)} onClick={() => setFeitos(alternar(feitos, i))}><span className="passo-numero" aria-hidden="true">{i + 1}</span><span>{x}</span></button>
                  </li>
                ))}
              </ol>
              <small className="texto-2">Toque num passo para marcar como feito.</small>
            </section>
            <section className="cartao"><h2 className="secao-titulo">Depois</h2><Itens itens={p.depois} /></section>
            <section className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div><h2 className="secao-titulo">Cuidado</h2><Itens itens={p.cuidado} /></div></section>
            <div className="atalhos-texto">
              {CONSENTIMENTOS.some((c) => c.id === p.id) ? <Link to={`/documentos/consentimento?modelo=${p.id}`} className="botao botao-secundario">Termo de consentimento deste procedimento</Link> : null}
              {p.veja?.map((v) => <Link key={v.rota} to={v.rota} className="link-lista">Ver: {v.nome}</Link>)}
            </div>
            {p.referencias.map((r) => <Fonte key={r} id={r} />)}
          </div>
        </div>
      </main>
    </>
  )
}

export function Procedimentos() {
  const { id } = useParams()
  const p = getProcedimento(id)
  return p ? <Detalhe key={p.id} p={p} /> : <Lista />
}
