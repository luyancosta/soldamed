import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { folhetos, SINAIS_ALERTA } from '../data/folhetos'
import { ilustracoes } from '../components/Ilustracoes'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconePessoa, IconeSeta, IconeVoltar } from '../components/Icones'

function Topo({ titulo, voltar }: { titulo: string; voltar: string }) {
  return (
    <div className="topo nao-imprimir">
      <Link to={voltar} className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
      <h1>{titulo}</h1>
    </div>
  )
}

function Passo({ n, ilustracao, texto }: { n?: number; ilustracao: string; texto: string }) {
  const I = ilustracoes[ilustracao]
  return (
    <div className="passo-folheto">
      <div className="passo-ilustracao">{I ? <I tamanho={104} /> : null}</div>
      <div style={{ flex: 1, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        {n ? <span className="passo-num">{n}</span> : null}
        <p style={{ margin: 0 }}>{texto}</p>
      </div>
    </div>
  )
}

function Imprimir() {
  return (
    <button className="botao botao-primario nao-imprimir" onClick={() => window.print()}>
      Imprimir para o paciente
    </button>
  )
}

function Lista() {
  return (
    <>
      <Topo titulo="Paciente" voltar="/" />
      <main className="conteudo">
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--texto-corpo)' }}>
          Orientações ilustradas, em linguagem simples, para entregar ou mostrar ao paciente e à família.
        </p>
        <Link to="/paciente/alta" className="cartao" style={{ flexDirection: 'row', alignItems: 'center', gap: 14, background: 'var(--alerta-fundo)', borderColor: '#F2D27A' }}>
          <IconeAlerta cor="var(--alerta-icone)" />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <b style={{ fontSize: 15 }}>Alta: quando voltar ao serviço</b>
            <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-2)' }}>Você escolhe os sinais de alerta e a data de retorno</span>
          </div>
          <IconeSeta cor="var(--texto-2)" />
        </Link>
        {folhetos.map((f) => (
          <Link key={f.id} to={`/paciente/${f.id}`} className="cartao" style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <IconePessoa cor="var(--verde)" />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <b style={{ fontSize: 15 }}>{f.titulo}</b>
              <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-2)' }}>{f.passos.length} passos ilustrados</span>
            </div>
            <IconeSeta cor="var(--texto-2)" />
          </Link>
        ))}
      </main>
    </>
  )
}

function VerFolheto({ id }: { id: string }) {
  const f = folhetos.find((x) => x.id === id)
  if (!f) return <Lista />
  return (
    <>
      <Topo titulo="Orientação" voltar="/paciente" />
      <main className="conteudo folheto">
        <h2 className="folheto-titulo">{f.titulo}</h2>
        <p className="folheto-sub">{f.subtitulo}</p>
        {f.passos.map((p, i) => <Passo key={i} n={i + 1} ilustracao={p.ilustracao} texto={p.texto} />)}
        {f.atencao ? <div className="aviso aviso-pequi folheto-atencao"><IconeAlerta cor="var(--alerta-icone)" /><div>{f.atencao}</div></div> : null}
        <Fonte id={f.referencia} />
        <Imprimir />
      </main>
    </>
  )
}

function Alta() {
  const [marcados, setMarcados] = useState<Set<string>>(new Set(['febre', 'ar']))
  const [retorno, setRetorno] = useState('')
  const [local, setLocal] = useState('')
  const alternar = (id: string) => {
    const n = new Set(marcados)
    if (n.has(id)) n.delete(id)
    else n.add(id)
    setMarcados(n)
  }
  const escolhidos = SINAIS_ALERTA.filter((s) => marcados.has(s.id))
  return (
    <>
      <Topo titulo="Folheto de alta" voltar="/paciente" />
      <main className="conteudo">
        <section className="nao-imprimir" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="rotulo">Sinais de alerta para este paciente</div>
          {SINAIS_ALERTA.map((s) => (
            <button key={s.id} className="criterio" aria-pressed={marcados.has(s.id)} onClick={() => alternar(s.id)}>
              <span className="letra">{marcados.has(s.id) ? '✓' : ''}</span>
              <span style={{ flex: 1, fontSize: 14 }}>{s.texto}</span>
            </button>
          ))}
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 600, fontSize: 14 }}>
            Retorno (data ou "em 7 dias")
            <input className="campo" value={retorno} onChange={(e) => setRetorno(e.target.value)} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 600, fontSize: 14 }}>
            Onde procurar (unidade, telefone)
            <input className="campo" value={local} onChange={(e) => setLocal(e.target.value)} />
          </label>
          <div className="rotulo" style={{ marginTop: 6 }}>Prévia para o paciente</div>
        </section>
        <section className="folheto cartao" style={{ gap: 12 }}>
          <h2 className="folheto-titulo">Volte ao serviço de saúde se tiver:</h2>
          {escolhidos.length ? escolhidos.map((s) => <Passo key={s.id} ilustracao={s.ilustracao} texto={s.texto} />) : <p style={{ margin: 0, color: 'var(--texto-2)' }}>Marque ao menos um sinal acima.</p>}
          {retorno.trim() ? <p className="folheto-sub" style={{ margin: 0 }}><b>Retorno:</b> {retorno}</p> : null}
          {local.trim() ? <p className="folheto-sub" style={{ margin: 0 }}><b>Onde procurar:</b> {local}</p> : null}
          <div className="aviso aviso-vermelho folheto-atencao">
            <IconeAlerta cor="var(--vermelho-escuro)" />
            <div>Em emergência, ligue <b>192 (SAMU)</b>.</div>
          </div>
        </section>
        <Imprimir />
      </main>
    </>
  )
}

export function Paciente() {
  const { id } = useParams()
  if (id === 'alta') return <Alta />
  return id ? <VerFolheto key={id} id={id} /> : <Lista />
}
