import { useState } from 'react'
import { AREAS_TEXTO, textos, type AreaTexto } from '../data/textos'
import { useMeusModelos } from '../lib/meusModelos'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getModelo, GRUPOS_DOC, modelos, type CampoDoc } from '../data/documentos'
import { lembrarMedico, lerMedico } from '../lib/cabecalho'
import { Fonte } from '../components/Fonte'
import { CopiarImprimir, Folha } from '../components/Folha'
import { IconeAlerta, IconeDocumento, IconeSeta, IconeVoltar } from '../components/Icones'

function Topo({ titulo, voltar }: { titulo: string; voltar: string }) {
  return (
    <div className="topo">
      <Link to={voltar} className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
      <h1>{titulo}</h1>
    </div>
  )
}

function ItemLista({ para, nome, descricao }: { para: string; nome: string; descricao: string }) {
  return (
    <Link to={para} className="cartao" style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
      <IconeDocumento cor="var(--verde)" />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <b style={{ fontSize: 15 }}>{nome}</b>
        <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-2)' }}>{descricao}</span>
      </div>
      <IconeSeta cor="var(--texto-2)" />
    </Link>
  )
}

type Filtro = 'Documentos' | AreaTexto | 'Meus modelos'

function Lista() {
  const meus = useMeusModelos()
  const [filtro, setFiltro] = useState<Filtro>('Documentos')
  const opcoes: Filtro[] = ['Documentos', ...AREAS_TEXTO, 'Meus modelos']
  return (
    <>
      <Topo titulo="Modelos e documentos" voltar="/" />
      <main className="conteudo">
        <div className="aviso aviso-verde">
          <IconeAlerta cor="var(--verde)" />
          <div>Atestados, relatórios e termos para imprimir, e modelos de anamnese e evolução para copiar. O que você digita não é salvo nem enviado.</div>
        </div>
        <div className="chips" role="group" aria-label="Tipo de modelo">
          {opcoes.map((o) => (
            <button key={o} type="button" className="chip" aria-pressed={filtro === o} onClick={() => setFiltro(o)}>
              {o}{o === 'Meus modelos' && meus.length ? ` (${meus.length})` : ''}
            </button>
          ))}
        </div>
        {filtro === 'Documentos' ? (
          GRUPOS_DOC.map((g) => (
            <section key={g} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <h2 className="titulo-secao">{g}</h2>
              <div className="grade-cartoes">
                {modelos.filter((m) => m.grupo === g).map((m) => <ItemLista key={m.id} para={`/documentos/${m.id}`} nome={m.nome} descricao={m.descricao} />)}
              </div>
            </section>
          ))
        ) : (
          <div className="grade-cartoes">
            {filtro === 'Meus modelos' ? (
              <>
                <ItemLista para="/documentos/meus/novo" nome="Criar modelo em branco" descricao="Ou abra qualquer modelo pronto e toque em Salvar em Meus modelos" />
                {meus.map((m) => (
                  <ItemLista key={m.id} para={`/documentos/meus/${m.id}`} nome={m.nome} descricao={`Salvo neste aparelho em ${new Date(m.atualizadoEm).toLocaleDateString('pt-BR')}`} />
                ))}
              </>
            ) : textos.filter((x) => x.area === filtro).map((x) => <ItemLista key={x.id} para={`/documentos/texto/${x.id}`} nome={x.nome} descricao={x.descricao} />)}
          </div>
        )}
      </main>
    </>
  )
}

export function CampoForm({ c, valor, onChange }: { c: CampoDoc; valor: string; onChange: (v: string) => void }) {
  if (c.tipo === 'checkbox')
    return (
      <label className="marcar">
        <input type="checkbox" checked={valor === 'sim'} onChange={(e) => onChange(e.target.checked ? 'sim' : '')} />
        {c.rotulo}
      </label>
    )
  return (
    <label className="campo-rotulo">
      {c.rotulo}
      {c.dica ? <small>{c.dica}</small> : null}
      {c.tipo === 'escolha' ? (
        <select className="campo" value={valor} onChange={(e) => onChange(e.target.value)}>
          {(c.opcoes ?? []).map((o) => <option key={o.valor} value={o.valor}>{o.nome}</option>)}
        </select>
      ) : c.multilinha ? (
        <textarea className="campo" value={valor} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className="campo" value={valor} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  )
}

function Editor({ id }: { id: string }) {
  const modelo = getModelo(id)
  const [params] = useSearchParams()
  const [v, setV] = useState<Record<string, string>>(() => {
    const inicial = lerMedico()
    const pedido = params.get('modelo')
    return pedido && modelo?.aoEscolher ? { ...inicial, modelo: pedido, ...modelo.aoEscolher('modelo', pedido) } : inicial
  })
  if (!modelo) return <Lista />
  const texto = modelo.montar(v)
  function mudar(c: CampoDoc, valor: string) {
    const extra = c.tipo === 'escolha' ? modelo?.aoEscolher?.(c.id, valor) : undefined
    const novo = { ...v, [c.id]: valor, ...extra }
    setV(novo)
    lembrarMedico(novo)
  }

  return (
    <>
      <Topo titulo={modelo.nome} voltar="/documentos" />
      <main className="conteudo">
        {modelo.aviso ? (
          <div className="aviso aviso-pequi nao-imprimir"><IconeAlerta cor="var(--alerta-icone)" /><div>{modelo.aviso}</div></div>
        ) : null}
        <div className="duas-colunas">
          <div className="coluna nao-imprimir">
            {modelo.campos.map((c) => <CampoForm key={c.id} c={c} valor={v[c.id] ?? ''} onChange={(x) => mudar(c, x)} />)}
          </div>
          <div className="coluna">
            <div className="rotulo nao-imprimir">Prévia</div>
            <pre className="modelo-saida nao-imprimir">{texto}</pre>
            <CopiarImprimir texto={texto} imprimir={!!modelo.vias} onLimpar={() => setV(lerMedico())} />
            {modelo.vias === 2 ? <small className="texto-2 nao-imprimir">Imprime duas vias, uma por folha.</small> : null}
            <div className="nao-imprimir">
              {modelo.referencia ? <Fonte id={modelo.referencia} /> : null}
              {modelo.outrasReferencias?.map((r) => <Fonte key={r} id={r} />)}
            </div>
          </div>
        </div>
        {modelo.vias ? <Folha texto={texto} vias={modelo.vias} /> : null}
      </main>
    </>
  )
}

export function Documentos() {
  const { tipo } = useParams()
  return tipo ? <Editor key={tipo} id={tipo} /> : <Lista />
}
