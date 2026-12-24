import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { condicoes, getCondicao } from '../data/condicoes'
import { daCondicao, medicamentos, SISTEMAS } from '../data/medicamentos'
import { medidasDaDoenca } from '../data/medidas'
import { CidDaDoenca } from './Cid'
import { Fonte } from '../components/Fonte'
import { IconeSeta, IconeVoltar } from '../components/Icones'

const simples = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
function Lista() {
  const [q, setQ] = useState('')
  const f = simples(q.trim())
  const achados = condicoes.filter((c) => !f || simples(`${c.nome} ${c.resumo}`).includes(f))
  return (
    <>
      <input className="campo" type="search" placeholder="Buscar doença" aria-label="Buscar doença" value={q} onChange={(e) => setQ(e.target.value)} />
      {SISTEMAS.map((s) => {
        const itens = achados.filter((c) => c.sistema === s.id)
        return itens.length ? (
          <details key={s.id + (f ? 'x' : '')} className="grupo-recolhe" open={f ? true : undefined}>
            <summary>{s.nome} <span className="texto-2">({itens.length})</span></summary>
            <div className="lista-compacta">{itens.map((c) => <Link key={c.id} to={`/doencas/${c.id}`}><span><b>{c.nome}</b></span><IconeSeta cor="var(--texto-2)" /></Link>)}</div>
          </details>
        ) : null
      })}
      {!achados.length ? <p className="texto-2">Nada com esse nome.</p> : null}
    </>
  )
}

function Detalhe({ id }: { id: string }) {
  const c = getCondicao(id)
  if (!c) return <p>Doença não encontrada. <Link to="/doencas">Ver todas</Link></p>
  const remedios = c.catalogo ? medicamentos.filter((m) => daCondicao(m, c.catalogo!)) : []
  return (
    <>
      <div className="aviso aviso-verde leitura" style={{ fontSize: 15 }}><div><b>Em uma frase:</b> {c.resumo}</div></div>
      {c.ferramenta ? <Link to={c.ferramenta.rota} className="botao botao-secundario" style={{ alignSelf: 'flex-start' }}>{c.ferramenta.nome} →</Link> : null}
      <div className="grade-cartoes alvenaria">
      {c.secoes.map((s) => (
        <section key={s.titulo} className="cartao" style={{ gap: 6 }}>
          <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>{s.titulo}</h2>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 14, lineHeight: 1.45 }}>
            {s.itens.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </section>
      ))}
      </div>
      {medidasDaDoenca(id).map((m) => (
        <section key={m.id} className="cartao" style={{ gap: 6 }}>
          <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>Orientações para o paciente</h2>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 14, lineHeight: 1.45 }}>
            {m.itens.map((i) => <li key={i}>{i}</li>)}
            {m.alerta ? <li><b>{m.alerta}</b></li> : null}
          </ul>
          <Link to={c.catalogo && remedios.length ? `/prescricao?doenca=${encodeURIComponent(c.catalogo)}` : '/prescricao'} className="botao-link">Colocar na receita →</Link>
        </section>
      ))}
      {remedios.length ? (
        <section className="cartao" style={{ gap: 6 }}>
          <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>Remédios no catálogo</h2>
          <div className="chips">
            {remedios.map((m) => <span key={m.id} className="chip" style={{ display: 'inline-flex', alignItems: 'center', cursor: 'default' }}>{m.nome}</span>)}
          </div>
          <Link to={`/prescricao?doenca=${encodeURIComponent(c.catalogo!)}`} className="botao botao-primario" style={{ alignSelf: 'flex-start' }}>Montar receita</Link>
        </section>
      ) : null}
      <CidDaDoenca id={c.id} />
      <section className="cartao" style={{ gap: 6 }}>
        <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>Fontes</h2>
        {c.referencias.map((r) => <Fonte key={r} id={r} />)}
        {c.harrison ? <small style={{ color: 'var(--texto-2)' }}>Roteiro de estudo: Harrison Medicina Interna, 20ª ed., {c.harrison}. As condutas seguem as diretrizes brasileiras acima.</small> : null}
      </section>
    </>
  )
}

export function Doencas() {
  const { id } = useParams()
  const c = id ? getCondicao(id) : undefined
  return (
    <>
      <div className="topo">
        <Link to={id ? '/doencas' : '/'} className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>{c ? c.nome : 'Doenças'}</h1>
      </div>
      <main className="conteudo">{id ? <Detalhe id={id} /> : <Lista />}</main>
    </>
  )
}
