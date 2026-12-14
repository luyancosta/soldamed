import { useState } from 'react'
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

function Lista() {
  return (
    <>
      <Topo titulo="Documentos" voltar="/" />
      <main className="conteudo">
        <div className="aviso aviso-verde">
          <IconeAlerta cor="#1F4D3A" />
          <div>Nada é salvo nem enviado: o texto é montado no seu aparelho e você copia para o prontuário. Em admissão e evolução, use iniciais em vez do nome.</div>
        </div>
        {modelos.map((m) => (
          <Link key={m.id} to={`/documentos/${m.id}`} className="cartao" style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <IconeDocumento cor="#1F4D3A" />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <b style={{ fontSize: 15 }}>{m.nome}</b>
              <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-2)' }}>{m.descricao}</span>
            </div>
            <IconeSeta cor="#5E584D" />
          </Link>
        ))}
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
          <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>{modelo.aviso}</div></div>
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
