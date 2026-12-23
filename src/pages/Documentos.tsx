import { useState } from 'react'
import { AREAS_TEXTO, textos, type AreaTexto } from '../data/textos'
import { useMeusModelos } from '../lib/meusModelos'
import { Link, useParams } from 'react-router-dom'
import { getModelo, modelos } from '../data/documentos'
import { Fonte } from '../components/Fonte'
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

type Filtro = AreaTexto | 'Formulários' | 'Meus modelos'

function Lista() {
  const meus = useMeusModelos()
  const [filtro, setFiltro] = useState<Filtro>('Clínica')
  const opcoes: Filtro[] = [...AREAS_TEXTO, 'Formulários', 'Meus modelos']
  return (
    <>
      <Topo titulo="Modelos e documentos" voltar="/" />
      <main className="conteudo">
        <div className="aviso aviso-verde">
          <IconeAlerta cor="var(--verde)" />
          <div>Modelos de anamnese, evolução e alta para editar e copiar para o prontuário. O que você digita não é salvo nem enviado. Use iniciais em vez do nome.</div>
        </div>
        <div className="chips" role="group" aria-label="Tipo de modelo">
          {opcoes.map((o) => (
            <button key={o} type="button" className="chip" aria-pressed={filtro === o} onClick={() => setFiltro(o)}>
              {o}{o === 'Meus modelos' && meus.length ? ` (${meus.length})` : ''}
            </button>
          ))}
        </div>
        <div className="grade-cartoes">
          {filtro === 'Formulários'
            ? modelos.map((m) => <ItemLista key={m.id} para={`/documentos/${m.id}`} nome={m.nome} descricao={m.descricao} />)
            : filtro === 'Meus modelos'
              ? (
                <>
                  <ItemLista para="/documentos/meus/novo" nome="Criar modelo em branco" descricao="Ou abra qualquer modelo pronto e toque em Salvar em Meus modelos" />
                  {meus.map((m) => (
                    <ItemLista key={m.id} para={`/documentos/meus/${m.id}`} nome={m.nome} descricao={`Salvo neste aparelho em ${new Date(m.atualizadoEm).toLocaleDateString('pt-BR')}`} />
                  ))}
                </>
              )
              : textos.filter((t) => t.area === filtro).map((t) => <ItemLista key={t.id} para={`/documentos/texto/${t.id}`} nome={t.nome} descricao={t.descricao} />)}
        </div>
      </main>
    </>
  )
}

function Editor({ id }: { id: string }) {
  const modelo = getModelo(id)
  const [v, setV] = useState<Record<string, string>>({})
  const [copiado, setCopiado] = useState(false)
  if (!modelo) return <Lista />
  const texto = modelo.montar(v)

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      setCopiado(false)
    }
  }

  return (
    <>
      <Topo titulo={modelo.nome} voltar="/documentos" />
      <main className="conteudo">
        {modelo.aviso ? (
          <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>{modelo.aviso}</div></div>
        ) : null}
        {modelo.campos.map((c) =>
          c.tipo === 'checkbox' ? (
            <label key={c.id} style={{ display: 'flex', gap: 10, alignItems: 'center', minHeight: 44, fontWeight: 600, fontSize: 14 }}>
              <input type="checkbox" style={{ width: 22, height: 22 }} checked={v[c.id] === 'sim'} onChange={(e) => setV({ ...v, [c.id]: e.target.checked ? 'sim' : '' })} />
              {c.rotulo}
            </label>
          ) : (
            <label key={c.id} style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 600, fontSize: 14 }}>
              {c.rotulo}
              {c.dica ? <span style={{ fontWeight: 400, fontSize: 'var(--fs-xs)', color: 'var(--texto-2)' }}>{c.dica}</span> : null}
              {c.multilinha ? (
                <textarea className="campo" value={v[c.id] ?? ''} onChange={(e) => setV({ ...v, [c.id]: e.target.value })} />
              ) : (
                <input className="campo" value={v[c.id] ?? ''} onChange={(e) => setV({ ...v, [c.id]: e.target.value })} />
              )}
            </label>
          ),
        )}
        <div className="rotulo">Prévia</div>
        <pre className="modelo-saida">{texto}</pre>
        {modelo.referencia ? <Fonte id={modelo.referencia} /> : null}
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="botao botao-secundario" style={{ flex: 1 }} onClick={() => setV({})}>Limpar</button>
          <button className="botao botao-primario" style={{ flex: 1.4 }} onClick={copiar}>{copiado ? 'Copiado!' : 'Copiar texto'}</button>
        </div>
      </main>
    </>
  )
}

export function Documentos() {
  const { tipo } = useParams()
  return tipo ? <Editor key={tipo} id={tipo} /> : <Lista />
}
