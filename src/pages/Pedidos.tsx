import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CampoForm } from './Documentos'
import { MEDICO, PACIENTE } from '../data/documentos'
import { AREAS_PEDIDO, getExame, getPedido, type IdExame, type Pedido } from '../data/pedidos'
import { buscarExames, buscarPedidos, montarPedido, type OpcoesPedido } from '../lib/pedido'
import { lembrarMedico, lerMedico } from '../lib/cabecalho'
import { CopiarImprimir, Folha } from '../components/Folha'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeSeta, IconeVoltar } from '../components/Icones'

const VAZIO: Pedido = { id: 'em-branco', nome: 'Pedido em branco', area: 'Consultório', apelidos: '', indicacao: '', base: [], casos: [], notas: [], referencias: [] }

function Topo({ titulo, voltar }: { titulo: string; voltar: string }) {
  return (
    <div className="topo">
      <Link to={voltar} className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
      <h1>{titulo}</h1>
    </div>
  )
}

function Lista() {
  const [q, setQ] = useState('')
  const achados = buscarPedidos(q)
  return (
    <>
      <Topo titulo="Pedidos de exame" voltar="/" />
      <main className="conteudo">
        <p className="texto-2">Escolha a situação. Os exames de base já vêm marcados; os outros dependem do caso.</p>
        <input className="campo" type="search" placeholder="Buscar: dor no peito, pré-natal, anemia…" aria-label="Buscar pedido" value={q} onChange={(e) => setQ(e.target.value)} />
        {AREAS_PEDIDO.map((a) => {
          const itens = achados.filter((p) => p.area === a)
          return itens.length ? (
            <section key={a} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <h2 className="titulo-secao">{a}</h2>
              <div className="lista-compacta">
                {itens.map((p) => (
                  <Link key={p.id} to={`/pedidos/${p.id}`}>
                    <span><b>{p.nome}</b><small>{p.base.length} de base, {p.casos.length} conforme o caso</small></span>
                    <IconeSeta cor="var(--texto-2)" />
                  </Link>
                ))}
              </div>
            </section>
          ) : null
        })}
        {!achados.length ? <p className="texto-2">Nada com esse nome.</p> : null}
        <Link to="/pedidos/em-branco" className="botao botao-secundario">Montar um pedido em branco</Link>
      </main>
    </>
  )
}

function Editor({ p }: { p: Pedido }) {
  const [marcados, setMarcados] = useState<Set<IdExame>>(() => new Set(p.base))
  const [somados, setSomados] = useState<IdExame[]>([])
  const [outros, setOutros] = useState<string[]>([])
  const [q, setQ] = useState('')
  const [campos, setCampos] = useState<Record<string, string>>(() => ({ ...lerMedico(), indicacao: p.indicacao }))
  const [opcoes, setOpcoes] = useState<OpcoesPedido>({ codigos: false, preparo: true })

  const doKit = useMemo(() => new Set<IdExame>([...p.base, ...p.casos.map((c) => c.id)]), [p])
  const ids = [...p.base, ...p.casos.map((c) => c.id), ...somados].filter((id) => marcados.has(id))
  const texto = montarPedido({ ids, outros, campos, opcoes })
  const achados = buscarExames(q, new Set([...doKit, ...somados]))

  function alternar(id: IdExame) {
    const n = new Set(marcados)
    if (n.has(id)) n.delete(id)
    else n.add(id)
    setMarcados(n)
  }
  function mudar(id: string, valor: string) {
    const n = { ...campos, [id]: valor }
    setCampos(n)
    lembrarMedico(n)
  }
  function somar(id: IdExame) {
    setSomados([...somados, id])
    setMarcados(new Set(marcados).add(id))
    setQ('')
  }
  function somarOutro() {
    if (!q.trim()) return
    setOutros([...outros, q.trim()])
    setQ('')
  }
  const linha = (id: IdExame, quando?: string) => (
    <label key={id} className="marcar">
      <input type="checkbox" checked={marcados.has(id)} onChange={() => alternar(id)} />
      <span>{getExame(id).nome}{quando ? <small>{quando}</small> : null}</span>
    </label>
  )

  return (
    <>
      <Topo titulo={p.nome} voltar="/pedidos" />
      <main className="conteudo">
        {p.notas.length ? (
          <div className="aviso aviso-verde nao-imprimir"><IconeAlerta cor="var(--verde)" /><ul className="lista-limpa">{p.notas.map((n) => <li key={n}>{n}</li>)}</ul></div>
        ) : null}
        <div className="duas-colunas">
          <div className="coluna nao-imprimir">
            {p.base.length ? <fieldset className="cartao grupo-marcar"><legend>Base</legend>{p.base.map((id) => linha(id))}</fieldset> : null}
            {p.casos.length ? <fieldset className="cartao grupo-marcar"><legend>Conforme o caso</legend>{p.casos.map((c) => linha(c.id, c.quando))}</fieldset> : null}
            <fieldset className="cartao grupo-marcar">
              <legend>Acrescentar</legend>
              {somados.map((id) => linha(id))}
              {outros.map((o, i) => (
                <div key={`${o}${i}`} className="lista-linha" style={{ alignItems: 'center' }}>
                  <span style={{ flex: 1 }}>{o}</span>
                  <button type="button" className="botao-link" onClick={() => setOutros(outros.filter((_, j) => j !== i))} aria-label={`Tirar ${o}`}>Tirar</button>
                </div>
              ))}
              <input className="campo" type="search" value={q} placeholder="Nome do exame" aria-label="Acrescentar exame" onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (achados[0]) somar(achados[0]); else somarOutro() } }} />
              {q.trim().length > 1 ? (
                <div className="chips">
                  {achados.map((id) => <button key={id} type="button" className="chip" onClick={() => somar(id)}>{getExame(id).nome}</button>)}
                  <button type="button" className="chip" onClick={somarOutro}>Escrever "{q.trim()}"</button>
                </div>
              ) : null}
            </fieldset>
          </div>
          <div className="coluna">
            <div className="coluna nao-imprimir">
              <CampoForm c={{ id: 'indicacao', rotulo: 'Indicação clínica', multilinha: true, dica: 'Obrigatória. Complete com o que importa para quem vai ler o exame.' }} valor={campos.indicacao ?? ''} onChange={(x) => mudar('indicacao', x)} />
              <CampoForm c={{ id: 'autorizaCid', rotulo: 'O paciente autorizou incluir o CID', tipo: 'checkbox' }} valor={campos.autorizaCid ?? ''} onChange={(x) => mudar('autorizaCid', x)} />
              {campos.autorizaCid === 'sim' ? <CampoForm c={{ id: 'cid', rotulo: 'CID' }} valor={campos.cid ?? ''} onChange={(x) => mudar('cid', x)} /> : null}
              <details className="cartao" style={{ display: 'block' }}>
                <summary style={{ fontWeight: 700 }}>Dados do paciente e do médico</summary>
                <div className="coluna" style={{ marginTop: 10 }}>
                  {[...PACIENTE.slice(0, 2), ...MEDICO].map((c) => <CampoForm key={c.id} c={c} valor={campos[c.id] ?? ''} onChange={(x) => mudar(c.id, x)} />)}
                  <small className="texto-2">Ficam só na tela. Os do médico valem até fechar o app.</small>
                </div>
              </details>
              <label className="marcar"><input type="checkbox" checked={opcoes.preparo} onChange={(e) => setOpcoes({ ...opcoes, preparo: e.target.checked })} />Incluir o preparo do paciente</label>
              <label className="marcar"><input type="checkbox" checked={opcoes.codigos} onChange={(e) => setOpcoes({ ...opcoes, codigos: e.target.checked })} /><span>Incluir o código do SUS<small>Nos exames de laboratório que têm código conferido</small></span></label>
              <div className="rotulo">Prévia ({ids.length + outros.length} {ids.length + outros.length === 1 ? 'exame' : 'exames'})</div>
            </div>
            <pre className="modelo-saida nao-imprimir">{texto}</pre>
            <CopiarImprimir texto={texto} travado={!ids.length && !outros.length} />
            <div className="nao-imprimir">
              {p.veja ? <Link to={p.veja.rota} className="link-lista">Ver: {p.veja.nome}</Link> : null}
              {p.referencias.map((r) => <Fonte key={r} id={r} />)}
              {opcoes.codigos ? <Fonte id="sigtap-lab" /> : null}
            </div>
          </div>
        </div>
        <Folha texto={texto} />
      </main>
    </>
  )
}

export function Pedidos() {
  const { id } = useParams()
  const p = id === VAZIO.id ? VAZIO : getPedido(id)
  return p ? <Editor key={p.id} p={p} /> : <Lista />
}
