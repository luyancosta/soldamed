import { Link, useParams } from 'react-router-dom'
import { condicoes, getCondicao } from '../data/condicoes'
import { daCondicao, medicamentos, SISTEMAS } from '../data/medicamentos'
import { Fonte } from '../components/Fonte'
import { IconeVoltar } from '../components/Icones'

function Lista() {
  return (
    <>
      <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: '#3D3A33' }}>
        Resumos de manejo baseados nas diretrizes brasileiras mais recentes, com os remédios de cada doença no catálogo da prescrição.
      </p>
      {SISTEMAS.map((s) => {
        const doSistema = condicoes.filter((c) => c.sistema === s.id)
        if (!doSistema.length) return null
        return (
          <section key={s.id} className="cartao" style={{ padding: '10px 16px', gap: 0 }}>
            <b style={{ fontSize: 12, letterSpacing: 0.4, textTransform: 'uppercase', color: '#1F4D3A', padding: '4px 0' }}>{s.nome}</b>
            {doSistema.map((c) => (
              <Link key={c.id} to={`/doencas/${c.id}`} className="lista-linha" style={{ flexDirection: 'column', gap: 2 }}>
                <span style={{ fontWeight: 700, fontSize: 15 }}>{c.nome}</span>
                <span style={{ fontSize: 12.5, color: '#5E584D' }}>{c.resumo}</span>
              </Link>
            ))}
          </section>
        )
      })}
    </>
  )
}

function Detalhe({ id }: { id: string }) {
  const c = getCondicao(id)
  if (!c) return <p>Doença não encontrada. <Link to="/doencas">Ver todas</Link></p>
  const remedios = c.catalogo ? medicamentos.filter((m) => daCondicao(m, c.catalogo!)) : []
  return (
    <>
      <div className="aviso aviso-verde" style={{ fontSize: 14 }}><div><b>Em uma frase:</b> {c.resumo}</div></div>
      {c.secoes.map((s) => (
        <section key={s.titulo} className="cartao" style={{ gap: 6 }}>
          <b style={{ fontSize: 15 }}>{s.titulo}</b>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 14, lineHeight: 1.45 }}>
            {s.itens.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </section>
      ))}
      {remedios.length ? (
        <section className="cartao" style={{ gap: 6 }}>
          <b style={{ fontSize: 15 }}>Remédios no catálogo</b>
          <div className="chips">
            {remedios.map((m) => <span key={m.id} className="chip" style={{ display: 'inline-flex', alignItems: 'center', cursor: 'default' }}>{m.nome}</span>)}
          </div>
          <Link to="/prescricao" className="botao-link">Abrir a prescrição →</Link>
        </section>
      ) : null}
      <section className="cartao" style={{ gap: 6 }}>
        <b style={{ fontSize: 15 }}>Fontes</b>
        {c.referencias.map((r) => <Fonte key={r} id={r} />)}
        {c.harrison ? <small style={{ color: '#5E584D' }}>Roteiro de estudo: Harrison Medicina Interna, 20ª ed., {c.harrison}. As condutas seguem as diretrizes brasileiras acima.</small> : null}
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
