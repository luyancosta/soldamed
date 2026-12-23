import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { getTexto, preencherData, proximoCampo } from '../data/textos'
import { apagarMeu, obterMeu, salvarMeu } from '../lib/meusModelos'
import { detectarIdentificadores } from '../lib/privacidade'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeVoltar } from '../components/Icones'

const hoje = () => new Date().toLocaleDateString('pt-BR')

function Topo({ titulo }: { titulo: string }) {
  return (
    <div className="topo">
      <Link to="/documentos" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
      <h1>{titulo}</h1>
    </div>
  )
}

type Props = { titulo: string; original: string; referencia?: string; meuId?: string; nomeInicial?: string }

function Editor({ titulo, original, referencia, meuId, nomeInicial }: Props) {
  const navegar = useNavigate()
  const area = useRef<HTMLTextAreaElement>(null)
  const [texto, setTexto] = useState(() => preencherData(original))
  const [copiado, setCopiado] = useState(false)
  const [salvando, setSalvando] = useState(false)
  const [nome, setNome] = useState(nomeInicial || (meuId ? titulo : `${titulo} (meu)`))
  const [aviso, setAviso] = useState<string[]>([])
  const local = useLocation()
  const [mensagem, setMensagem] = useState((local.state as { salvo?: boolean } | null)?.salvo ? 'Modelo salvo neste aparelho. Ele está em Meus modelos.' : '')
  const restantes = (texto.match(/_{3,}/g) ?? []).length

  function irProximo() {
    const el = area.current
    if (!el) return
    const alvo = proximoCampo(texto, el.selectionEnd)
    if (!alvo) return
    el.focus()
    el.setSelectionRange(alvo.inicio, alvo.fim)
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      area.current?.select()
      setMensagem('Não consegui copiar sozinho: o texto ficou selecionado, use Copiar do teclado.')
    }
  }

  function salvar(forcar = false) {
    // A data de hoje volta a ser {{DATA}}, para o modelo abrir sempre com a data do dia.
    const modelo = texto.split(hoje()).join('{{DATA}}')
    const achados = detectarIdentificadores(modelo)
    if (achados.length && !forcar) {
      setAviso(achados.map((a) => `${a.tipo}: "${a.trecho}"`))
      return
    }
    const item = salvarMeu(nome, modelo, meuId)
    setAviso([])
    setSalvando(false)
    setMensagem('Modelo salvo neste aparelho.')
    if (!meuId) navegar(`/documentos/meus/${item.id}`, { replace: true, state: { salvo: true } })
  }

  function apagar() {
    if (!meuId) return
    if (!window.confirm(`Apagar o modelo "${nomeInicial}" deste aparelho?`)) return
    apagarMeu(meuId)
    navegar('/documentos', { replace: true })
  }

  return (
    <>
      <Topo titulo={titulo} />
      <main className="conteudo">
        <div className="aviso aviso-verde">
          <IconeAlerta cor="var(--verde)" />
          <div>Edite à vontade e copie para o prontuário. O que você digita aqui não é salvo nem enviado. Use iniciais, nunca o nome do paciente.</div>
        </div>

        <div className="editor-barra">
          <button type="button" className="botao botao-secundario" onClick={irProximo} disabled={!restantes}>
            Próximo ___ {restantes ? `(${restantes})` : ''}
          </button>
          <button type="button" className="botao botao-secundario" onClick={() => { setTexto(preencherData(original)); setMensagem('') }}>
            {meuId ? 'Desfazer edição' : 'Restaurar modelo'}
          </button>
        </div>

        <label className="rotulo" htmlFor="editor-texto">Texto do modelo</label>
        <textarea
          id="editor-texto"
          ref={area}
          className="campo editor-texto"
          value={texto}
          spellCheck={false}
          onChange={(e) => setTexto(e.target.value)}
        />

        {referencia ? <Fonte id={referencia} /> : null}
        {mensagem ? <p role="status" style={{ margin: 0, fontSize: 'var(--fs-sm)', color: 'var(--verde)' }}>{mensagem}</p> : null}

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="botao botao-secundario" style={{ flex: 1, minWidth: 150 }} onClick={() => { setSalvando(!salvando); setAviso([]) }}>
            {meuId ? 'Salvar alterações' : 'Salvar em Meus modelos'}
          </button>
          <button type="button" className="botao botao-primario" style={{ flex: 1.4, minWidth: 150 }} onClick={copiar}>
            {copiado ? 'Copiado!' : 'Copiar texto'}
          </button>
        </div>

        {salvando ? (
          <div className="cartao" style={{ gap: 10 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 600, fontSize: 14 }}>
              Nome do modelo
              <input className="campo" value={nome} onChange={(e) => setNome(e.target.value)} />
            </label>
            <p style={{ margin: 0, fontSize: 'var(--fs-sm)', color: 'var(--texto-2)' }}>
              Fica só neste aparelho (não vai para a sua conta). Salve o modelo em branco, sem dados de paciente.
            </p>
            {aviso.length ? (
              <div className="aviso aviso-pequi" role="alert">
                <IconeAlerta cor="var(--alerta-icone)" />
                <div>
                  O texto parece ter dados que identificam alguém: {aviso.join('; ')}. Apague antes de salvar.
                  <div style={{ marginTop: 8 }}>
                    <button type="button" className="botao botao-secundario" onClick={() => salvar(true)}>Não é dado de paciente, salvar assim</button>
                  </div>
                </div>
              </div>
            ) : null}
            <button type="button" className="botao botao-primario" onClick={() => salvar()}>Salvar</button>
          </div>
        ) : null}

        {meuId ? (
          <button type="button" className="botao botao-perigo" onClick={apagar}>Apagar este modelo</button>
        ) : null}
      </main>
    </>
  )
}

export function ModeloTextoPagina() {
  const { id = '' } = useParams()
  const m = getTexto(id)
  if (!m) return <Topo titulo="Modelo não encontrado" />
  return <Editor key={m.id} titulo={m.nome} original={m.texto} referencia={m.referencia} />
}

export function MeuModeloPagina() {
  const { id = '' } = useParams()
  if (id === 'novo') return <Editor key="novo" titulo="Novo modelo" original={'#TÍTULO — {{DATA}}\n\n___'} nomeInicial="" />
  const m = obterMeu(id)
  if (!m) return <Topo titulo="Modelo não encontrado" />
  return <Editor key={`${m.id}-${m.atualizadoEm}`} titulo={m.nome} original={m.texto} meuId={m.id} nomeInicial={m.nome} />
}
