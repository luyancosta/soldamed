import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Marca } from '../components/Logo'
import { IconeBusca, IconeCalculadora, IconeCapsula, IconeCartoes, IconeCheck, IconeDocumento, IconeEstetoscopio, IconeFluxo, IconeMarcador, IconePessoa, IconePulso, IconeRaio, IconeReceita, IconeSeringa, IconeSeta, IconeTexto } from '../components/Icones'
import { GRUPOS_PLANTAO } from '../lib/temasPlantao'
import { lerRecentes, limparRecentes } from '../lib/recentes'
import { buscar } from '../lib/busca'
import { buscarKits } from '../lib/receitaDoenca'
import { useBaralho } from './Estudo'
import { CampoIa } from '../components/CampoIa'
import { MeusFavoritos } from '../components/Favoritos'

const RODIZIOS = ['Clínica', 'Cirurgia', 'Pediatria', 'GO', 'MFC / APS', 'Saúde mental', 'Urgência']

const ATALHOS: Record<string, { nome: string; rota: string }[]> = {
  'Clínica': [
    { nome: 'Sepse', rota: '/plantao/sepse' },
    { nome: 'CAD', rota: '/plantao/cad' },
    { nome: 'Função renal', rota: '/calculadoras/renal' },
    { nome: 'Folheto de alta', rota: '/paciente/alta' },
  ],
  'Cirurgia': [
    { nome: 'Sepse', rota: '/plantao/sepse' },
    { nome: 'Glasgow', rota: '/calculadoras/glasgow' },
    { nome: 'Função renal', rota: '/calculadoras/renal' },
    { nome: 'Folheto de alta', rota: '/paciente/alta' },
  ],
  'Pediatria': [
    { nome: 'Antitérmicos', rota: '/calculadoras/antitermicos' },
    { nome: 'Hidratação venosa', rota: '/calculadoras/hidratacao' },
    { nome: 'Vacinas', rota: '/guias/vacinas' },
    { nome: 'Glasgow', rota: '/calculadoras/glasgow' },
    { nome: 'Bombinha com espaçador', rota: '/paciente/bombinha' },
  ],
  'GO': [
    { nome: 'Idade gestacional e DPP', rota: '/calculadoras/gestacao' },
    { nome: 'Exames do pré-natal', rota: '/guias/prenatal' },
    { nome: 'Vacinas da gestante', rota: '/guias/gestante' },
    { nome: 'Folheto de alta', rota: '/paciente/alta' },
  ],
  'MFC / APS': [
    { nome: 'Receita ilustrada', rota: '/prescricao' },
    { nome: 'PHQ-9', rota: '/calculadoras/phq9' },
    { nome: 'Insulina com caneta', rota: '/paciente/insulina-caneta' },
    { nome: 'Hipoglicemia', rota: '/paciente/hipoglicemia' },
    { nome: 'Vacinas', rota: '/guias/vacinas' },
  ],
  'Saúde mental': [
    { nome: 'PHQ-9', rota: '/calculadoras/phq9' },
    { nome: 'GAD-7', rota: '/calculadoras/gad7' },
  ],
  'Urgência': [
    { nome: 'Dor torácica', rota: '/plantao/dor-toracica' },
    { nome: 'AVC', rota: '/plantao/avc' },
    { nome: 'Sepse', rota: '/plantao/sepse' },
    { nome: 'CAD', rota: '/plantao/cad' },
  ],
}

function lerRodizio() {
  try {
    const r = localStorage.getItem('plantaofacil.rodizio')
    return r && RODIZIOS.includes(r) ? r : 'Clínica'
  } catch {
    return 'Clínica'
  }
}

const V = 'var(--verde)'
const ATENDER: [string, string, ReactNode][] = [
  ['/prescricao', 'Prescrição', <IconeReceita cor={V} tamanho={24} />], ['/pedidos', 'Pedir exames', <IconeDocumento cor={V} />], ['/exames', 'Ler exames', <IconeTexto cor={V} tamanho={24} />],
  ['/texto', 'Prontuário', <IconeTexto cor={V} tamanho={24} />], ['/anamnese', 'Anamnese', <IconeEstetoscopio cor={V} tamanho={24} />], ['/documentos', 'Documentos', <IconeDocumento cor={V} />],
]
const CONSULTAR: [string, string, ReactNode][] = [
  ['/escores', 'Escores e cálculos', <IconeCalculadora cor={V} />], ['/antibioticos', 'Antibióticos', <IconeCapsula cor={V} tamanho={24} />], ['/injetaveis', 'Injetáveis', <IconeSeringa cor={V} tamanho={24} />],
  ['/fluxos', 'Fluxogramas', <IconeFluxo cor={V} tamanho={24} />], ['/procedimentos', 'Procedimentos', <IconeCheck cor={V} tamanho={24} />], ['/doencas', 'Doenças', <IconeEstetoscopio cor={V} tamanho={24} />],
  ['/cid', 'CID', <IconeBusca cor={V} tamanho={24} />], ['/guias', 'Vacinas e pré-natal', <IconeRaio cor={V} tamanho={24} />], ['/diretrizes', 'Diretrizes', <IconeMarcador cor={V} tamanho={24} />],
  ['/paciente', 'Orientar paciente', <IconePessoa cor={V} />], ['/estudo', 'Estudo', <IconeCartoes cor={V} />], ['/referencias', 'Fontes do app', <IconeMarcador cor={V} tamanho={24} />],
]
const Bloco = ({ titulo, itens }: { titulo: string; itens: [string, string, ReactNode][] }) => (
  <section className="bloco-inicio">
    <h2 className="rotulo">{titulo}</h2>
    <div className="grade-3">{itens.map(([rota, nome, icone]) => <Link key={rota} to={rota} className="atalho-curto">{icone}<b>{nome}</b></Link>)}</div>
  </section>
)
const PROTOCOLOS = GRUPOS_PLANTAO.reduce((n, [, l]) => n + l.length, 0)

export function Inicio() {
  const [rodizio, setRodizioEstado] = useState(lerRodizio)
  const setRodizio = (r: string) => {
    setRodizioEstado(r)
    try {
      localStorage.setItem('plantaofacil.rodizio', r)
    } catch {
      /* sem armazenamento: segue em memória */
    }
  }
  const [consulta, setConsulta] = useState('')
  const [todos, setTodos] = useState(false)
  const [recentes, setRecentes] = useState(lerRecentes)
  const resultados = buscar(consulta)
  const ir = useNavigate()
  const local = useLocation()
  const campo = useRef<HTMLInputElement>(null)
  // Botão "Buscar" da barra: abre o início já com o teclado no campo.
  useEffect(() => { if ((local.state as { buscar?: boolean } | null)?.buscar) { window.scrollTo(0, 0); campo.current?.focus() } }, [local.key, local.state])
  const q = consulta.trim()
  const kits = buscarKits(consulta, 3)
  const { fila } = useBaralho()
  return (
    <>
      <header className="hero">
        <div className="hero-linha">
          <span className="so-celular"><Marca /></span><h1 className="so-computador" style={{ fontFamily: 'var(--display)', fontSize: 28, fontWeight: 800 }}>O que você procura?</h1>
        </div>
        <label className="busca">
          <IconeBusca cor="var(--texto-3)" />
          <input ref={campo} type="search" placeholder="Doença, remédio, marca, escore…" aria-label="Buscar" value={consulta} onChange={(e) => { setConsulta(e.target.value); setTodos(false) }} />
        </label>
      </header>

      <main className="conteudo">
        {q ? (
          <section aria-live="polite" className="bloco-inicio">
            {resultados.length ? (
              <div className="lista-compacta">
                {(todos ? resultados : resultados.slice(0, 6)).map((r) => <Link key={r.tipo + r.titulo} to={r.rota}><span><b>{r.titulo}</b><small className="texto-2">{r.tipo}</small></span><IconeSeta cor="var(--texto-2)" /></Link>)}
              </div>
            ) : <p className="texto-2">Nada com esse nome no app.</p>}
            {!todos && resultados.length > 6 ? <button type="button" className="botao botao-secundario" onClick={() => setTodos(true)}>Ver mais {resultados.length - 6}</button> : null}
            <div className="rotulo">Ou então</div>
            <div className="lista-compacta">
              {kits.map((k) => <Link key={k.nome} to={`/prescricao?doenca=${encodeURIComponent(k.nome)}`}><span><b>Montar receita: {k.nome}</b></span><IconeSeta cor="var(--texto-2)" /></Link>)}
              <button type="button" onClick={() => ir('/perguntar', { state: { pergunta: q } })}><span><b>Perguntar à IA: “{q}”</b></span><IconeSeta cor="var(--texto-2)" /></button>
              <Link to={`/cid?q=${encodeURIComponent(q)}`}><span><b>Procurar “{q}” no CID</b></span><IconeSeta cor="var(--texto-2)" /></Link>
            </div>
          </section>
        ) : (
          <>
            <section className="bloco-inicio" aria-label="Emergência">
              <Link to="/plantao" className="faixa faixa-vermelha">
                <IconePulso cor="#fff" tamanho={26} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <div className="faixa-titulo">Plantão</div>
                  <div style={{ fontSize: 'var(--fs-sm)' }}>Todos os {PROTOCOLOS} protocolos</div>
                </div>
                <IconeSeta cor="#fff" />
              </Link>
              <nav className="grade-2" aria-label="Emergência agora">
                <Link to="/plantao/parada" className="atalho-emergencia">Parada cardíaca</Link>
                <Link to="/plantao/intubacao" className="atalho-emergencia">Intubação</Link>
                <Link to="/crianca" className="atalho-emergencia">Criança pelo peso</Link>
                <Link to="/plantao/drogas-bomba" className="atalho-emergencia">Drogas em bomba</Link>
              </nav>
            </section>
            <MeusFavoritos />
            {recentes.length ? (
              <section className="bloco-inicio">
                <div className="rotulo-linha"><h2 className="rotulo">Abertos por último</h2><button type="button" onClick={() => { limparRecentes(); setRecentes([]) }}>Limpar</button></div>
                <div className="chips">{recentes.map((r) => <Link key={r.rota} to={r.rota} className="atalho-rodizio">{r.nome.replace(/: como preparar$/, '')}</Link>)}</div>
              </section>
            ) : null}
            <Bloco titulo="Atender" itens={ATENDER} />
            <Bloco titulo="Consultar" itens={CONSULTAR} />
            <CampoIa />
            {fila.length ? (
              <Link to="/estudo/revisao" className="faixa faixa-pequi" style={{ padding: '14px 16px', borderRadius: 18 }}>
                <IconeCartoes cor="#1A1A17" />
                <div style={{ flex: 1, fontSize: 14 }}><b>{fila.length} cartões</b> para revisar hoje</div>
                <b style={{ fontSize: 14 }}>Revisar</b>
              </Link>
            ) : null}
            <details className="grupo-recolhe">
              <summary>Atalhos do rodízio: {rodizio}</summary>
              <div className="bloco-inicio">
                <div className="chips">{RODIZIOS.map((r) => <button key={r} className="chip" aria-pressed={rodizio === r} onClick={() => setRodizio(r)}>{r}</button>)}</div>
                <div className="chips">{ATALHOS[rodizio].map((a) => <Link key={a.rota} to={a.rota} className="atalho-rodizio">{a.nome} →</Link>)}</div>
              </div>
            </details>
          </>
        )}
      </main>
    </>
  )
}
