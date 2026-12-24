import { HashRouter, Link, Navigate, NavLink, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ModoProvider } from './lib/modo'
import { Inicio } from './pages/Inicio'
import { Prescricao } from './pages/Prescricao'
import { Plantao } from './pages/Plantao'
import { Estudo } from './pages/Estudo'
import { Referencias } from './pages/Referencias'
import { Documentos } from './pages/Documentos'
import { Cid } from './pages/Cid'
import { MeuModeloPagina, ModeloTextoPagina } from './pages/ModelosTexto'
import { Calculadoras } from './pages/Calculadoras'
import { Paciente } from './pages/Paciente'
import { Guias } from './pages/Guias'
import { Conta } from './pages/Conta'
import { Privacidade } from './pages/Privacidade'
import { Doencas } from './pages/Doencas'
import { Diretrizes } from './pages/Diretrizes'
import { Termos } from './pages/Termos'
import { Anamnese } from './pages/Anamnese'
import { Texto } from './pages/Texto'
import { BotaoFavorito } from './components/Favoritos'
import { EscolhaTema } from './components/EscolhaTema'
import { Exames } from './pages/Exames'
import { Fluxos } from './pages/Fluxos'
import { Pedidos } from './pages/Pedidos'
import { Procedimentos } from './pages/Procedimentos'
import { Injetaveis } from './pages/Injetaveis'
import { Escores } from './pages/Escores'
import { Crianca } from './pages/Crianca'
import { Antibioticos } from './pages/Antibioticos'
import { Perguntar } from './pages/Perguntar'
import { LEGAL } from './data/legal'
import { IconeCalculadora, IconeCapsula, IconeCartoes, IconeCasa, IconeCheck, IconeDocumento, IconeFluxo, IconeEngrenagem, IconeEstetoscopio, IconeFechar, IconeMarcador, IconeMenu, IconePessoa, IconePulso, IconeRaio, IconeReceita, IconeBusca, IconeRecolher, IconeSeringa, IconeTexto } from './components/Icones'
import { Marca } from './components/Logo'
import { Portao } from './components/Portao'
import { Entrar } from './pages/Entrar'
import { useModo } from './lib/modo'
import { anotarRecente } from './lib/recentes'
import type { ReactNode } from 'react'

type ItemMenu = { rota: string; nome: string; icone: ReactNode; fim?: boolean; classe?: string }
const GRUPOS: { titulo: string; itens: ItemMenu[] }[] = [
  {
    titulo: 'Emergência',
    itens: [
      { rota: '/', nome: 'Início', icone: <IconeCasa tamanho={20} />, fim: true },
      { rota: '/plantao', nome: 'Plantão', icone: <IconePulso tamanho={20} />, classe: 'plantao' },
      { rota: '/crianca', nome: 'Criança pelo peso', icone: <IconePessoa tamanho={20} /> },
      { rota: '/fluxos', nome: 'Fluxogramas', icone: <IconeFluxo tamanho={20} /> },
      { rota: '/procedimentos', nome: 'Procedimentos', icone: <IconeCheck tamanho={20} /> },
      { rota: '/injetaveis', nome: 'Injetáveis', icone: <IconeSeringa tamanho={20} /> },
    ],
  },
  {
    titulo: 'Atender',
    itens: [
      { rota: '/prescricao', nome: 'Prescrição', icone: <IconeReceita tamanho={20} /> },
      { rota: '/pedidos', nome: 'Pedidos de exame', icone: <IconeDocumento tamanho={20} /> },
      { rota: '/exames', nome: 'Ler exames', icone: <IconeTexto tamanho={20} /> },
      { rota: '/texto', nome: 'Escrever prontuário', icone: <IconeTexto tamanho={20} /> },
      { rota: '/anamnese', nome: 'Anamnese guiada', icone: <IconeEstetoscopio tamanho={20} /> },
      { rota: '/documentos', nome: 'Modelos e documentos', icone: <IconeDocumento tamanho={20} /> },
      { rota: '/paciente', nome: 'Orientar o paciente', icone: <IconePessoa tamanho={20} /> },
    ],
  },
  {
    titulo: 'Consultar',
    itens: [
      { rota: '/escores', nome: 'Escores e calculadoras', icone: <IconeCalculadora tamanho={20} /> },
      { rota: '/antibioticos', nome: 'Antibióticos', icone: <IconeCapsula tamanho={20} /> },
      { rota: '/doencas', nome: 'Doenças', icone: <IconeEstetoscopio tamanho={20} /> },
      { rota: '/cid', nome: 'CID-10 e CID-11', icone: <IconeBusca tamanho={20} /> },
      { rota: '/guias', nome: 'Vacinas e pré-natal', icone: <IconeRaio tamanho={20} /> },
      { rota: '/diretrizes', nome: 'Diretrizes', icone: <IconeMarcador tamanho={20} /> },
      { rota: '/perguntar', nome: 'Pergunte à IA', icone: <IconeBusca tamanho={20} /> },
    ],
  },
  {
    titulo: 'Estudo e conta',
    itens: [
      { rota: '/estudo', nome: 'Estudo', icone: <IconeCartoes tamanho={20} /> },
      { rota: '/conta', nome: 'Conta e dados', icone: <IconeEngrenagem tamanho={20} /> },
    ],
  },
]

/** Barra inferior do celular e tablet: 4 atalhos + "Menu", que abre a gaveta com todas as seções. */
function Navegacao() {
  const [aberto, setAberto] = useState(false)
  const local = useLocation()
  const botao = useRef<HTMLButtonElement>(null)
  useEffect(() => setAberto(false), [local.pathname])
  const fechar = useCallback(() => { setAberto(false); botao.current?.focus() }, [])
  return (
    <>
      <nav className="nav" aria-label="Navegação principal">
        <div className="nav-interno">
          <NavLink to="/" end><IconeCasa />Início</NavLink>
          <NavLink to="/plantao"><IconePulso />Plantão</NavLink>
          <Link to="/" state={{ buscar: true }} className="nav-buscar"><IconeBusca tamanho={24} />Buscar</Link>
          <NavLink to="/prescricao"><IconeReceita />Prescrição</NavLink>
          <button ref={botao} type="button" className="nav-menu" aria-haspopup="dialog" aria-expanded={aberto} onClick={() => setAberto(true)}><IconeMenu />Menu</button>
        </div>
      </nav>
      {aberto ? <Gaveta fechar={fechar} /> : null}
    </>
  )
}

/** Gaveta (drawer) do celular com todas as seções, o modo de uso e os links legais. */
function Gaveta({ fechar }: { fechar: () => void }) {
  const { modo, setModo } = useModo()
  const painel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = painel.current
    el?.querySelector<HTMLElement>('button, a')?.focus()
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fechar()
      if (e.key !== 'Tab' || !el) return
      const focaveis = [...el.querySelectorAll<HTMLElement>('a, button')]
      const [primeiro, ultimo] = [focaveis[0], focaveis[focaveis.length - 1]]
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus() }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus() }
    }
    document.addEventListener('keydown', tecla)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', tecla); document.body.style.overflow = '' }
  }, [fechar])
  return (
    <div className="gaveta-fundo" onClick={fechar}>
      <div ref={painel} className="gaveta" role="dialog" aria-modal="true" aria-label="Todas as seções" onClick={(e) => e.stopPropagation()}>
        <div className="gaveta-topo">
          <Marca />
          <button type="button" className="gaveta-fechar" onClick={fechar} aria-label="Fechar menu"><IconeFechar /></button>
        </div>
        {GRUPOS.map((g) => (
          <nav key={g.titulo} className="lateral-grupo" aria-label={g.titulo}>
            <div className="rotulo">{g.titulo}</div>
            {g.itens.map((i) => (
              <NavLink key={i.rota} to={i.rota} end={i.fim} className={`item ${i.classe ?? ''}`} onClick={fechar}>{i.icone}{i.nome}</NavLink>
            ))}
          </nav>
        ))}
        <div className="gaveta-rodape">
          <div className="rotulo">Modo de uso</div>
          <div className="alternador" role="group" aria-label="Modo de uso">
            <button aria-pressed={modo === 'didatico'} onClick={() => setModo('didatico')}>Didático</button>
            <button aria-pressed={modo === 'rapido'} onClick={() => setModo('rapido')}>Rápido</button>
          </div>
          <div className="rotulo">Tema</div>
          <EscolhaTema />
          <div className="gaveta-links">
            <NavLink to="/referencias" onClick={fechar}>Referências</NavLink>
            <NavLink to="/privacidade" onClick={fechar}>Privacidade</NavLink>
            <NavLink to="/termos" onClick={fechar}>Termos de uso</NavLink>
          </div>
        </div>
      </div>
    </div>
  )
}

const CHAVE_RECOLHIDO = 'plantaofacil.menuRecolhido'

/** Menu lateral: só aparece em telas a partir de 1024 px (ver index.css). Pode ser recolhido para só ícones. */
function Lateral() {
  const { modo, setModo } = useModo()
  const [recolhido, setRecolhido] = useState(() => {
    try { return localStorage.getItem(CHAVE_RECOLHIDO) === '1' } catch { return false }
  })
  useEffect(() => {
    try { localStorage.setItem(CHAVE_RECOLHIDO, recolhido ? '1' : '0') } catch { /* sem armazenamento */ }
    document.documentElement.dataset.menu = recolhido ? 'recolhido' : 'aberto'
  }, [recolhido])
  return (
    <aside className={`lateral${recolhido ? ' recolhida' : ''}`} aria-label="Menu">
      <div className="lateral-topo">
        <NavLink to="/" aria-label="Plantão + Fácil, início" className="lateral-marca"><Marca /></NavLink>
        <button type="button" className="lateral-recolher" onClick={() => setRecolhido(!recolhido)} aria-pressed={recolhido} aria-label={recolhido ? 'Expandir menu' : 'Recolher menu'} title={recolhido ? 'Expandir menu' : 'Recolher menu'}><IconeRecolher /></button>
      </div>
      {GRUPOS.map((g) => (
        <nav key={g.titulo} className="lateral-grupo" aria-label={g.titulo}>
          <div className="rotulo">{g.titulo}</div>
          {g.itens.map((i) => (
            <NavLink key={i.rota} to={i.rota} end={i.fim} className={`item ${i.classe ?? ''}`} title={recolhido ? i.nome : undefined} aria-label={recolhido ? i.nome : undefined}>
              {i.icone}
              <span className="item-nome">{i.nome}</span>
            </NavLink>
          ))}
        </nav>
      ))}
      <div className="lateral-rodape">
        <div className="rotulo">Modo de uso</div>
        <div className="alternador" role="group" aria-label="Modo de uso">
          <button aria-pressed={modo === 'didatico'} onClick={() => setModo('didatico')} aria-label="Modo didático">{recolhido ? 'D' : 'Didático'}</button>
          <button aria-pressed={modo === 'rapido'} onClick={() => setModo('rapido')} aria-label="Modo rápido">{recolhido ? 'R' : 'Rápido'}</button>
        </div>
        {recolhido ? null : <><div className="rotulo">Tema</div><EscolhaTema /></>}
        <NavLink to="/referencias">Referências</NavLink>
        <NavLink to="/privacidade">Privacidade</NavLink>
        <NavLink to="/termos">Termos de uso</NavLink>
      </div>
    </aside>
  )
}

/** Tela nova abre no topo; ao voltar, o navegador devolve a posição em que a pessoa estava. */
function AbrirNoTopo() {
  const { pathname } = useLocation()
  const tipo = useNavigationType()
  useEffect(() => {
    if (tipo !== 'POP') window.scrollTo(0, 0)
    anotarRecente(pathname)
  }, [pathname, tipo])
  return null
}

export default function App() {
  return (
    <ModoProvider>
      <HashRouter>
        <AbrirNoTopo />
        <Portao>
        <div className="app">
          <a href="#conteudo-principal" className="pular" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo-principal')?.focus() }}>Pular para o conteúdo</a>
          <Lateral />
          <div className="principal" id="conteudo-principal" tabIndex={-1} style={{ outline: 'none' }}>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/prescricao" element={<Prescricao />} />
            <Route path="/plantao" element={<Plantao />} />
            <Route path="/plantao/:aba" element={<Plantao />} />
            <Route path="/estudo" element={<Estudo />} />
            <Route path="/estudo/:aba" element={<Estudo />} />
            <Route path="/conta" element={<Conta />} />
            <Route path="/entrar" element={<Entrar />} />
            <Route path="/privacidade" element={<Privacidade />} />
            <Route path="/referencias" element={<Referencias />} />
            <Route path="/doencas" element={<Doencas />} />
            <Route path="/doencas/:id" element={<Doencas />} />
            <Route path="/diretrizes" element={<Diretrizes />} />
            <Route path="/cid" element={<Cid />} />
            <Route path="/termos" element={<Termos />} />
            {/* Qualquer endereço desconhecido volta ao início (evita tela em branco). */}
            <Route path="*" element={<Navigate to="/" replace />} />
            <Route path="/documentos" element={<Documentos />} />
            <Route path="/calculadoras" element={<Calculadoras />} />
            <Route path="/paciente" element={<Paciente />} />
            <Route path="/guias" element={<Guias />} />
            <Route path="/anamnese" element={<Anamnese />} />
            <Route path="/exames" element={<Exames />} />
            <Route path="/fluxos" element={<Fluxos />} />
            <Route path="/fluxos/:id" element={<Fluxos />} />
            <Route path="/pedidos" element={<Pedidos />} />
            <Route path="/pedidos/:id" element={<Pedidos />} />
            <Route path="/procedimentos" element={<Procedimentos />} />
            <Route path="/procedimentos/:id" element={<Procedimentos />} />
            <Route path="/injetaveis" element={<Injetaveis />} />
            <Route path="/injetaveis/:id" element={<Injetaveis />} />
            <Route path="/antibioticos" element={<Antibioticos />} />
            <Route path="/antibioticos/:id" element={<Antibioticos />} />
            <Route path="/crianca" element={<Crianca />} />
            <Route path="/escores" element={<Escores />} />
            <Route path="/escores/:id" element={<Escores />} />
            <Route path="/texto" element={<Texto />} />
            <Route path="/perguntar" element={<Perguntar />} />
            <Route path="/guias/:aba" element={<Guias />} />
            <Route path="/paciente/:id" element={<Paciente />} />
            <Route path="/calculadoras/:aba" element={<Calculadoras />} />
            <Route path="/documentos/:tipo" element={<Documentos />} />
            <Route path="/documentos/texto/:id" element={<ModeloTextoPagina />} />
            <Route path="/documentos/meus/:id" element={<MeuModeloPagina />} />
          </Routes>
          <BotaoFavorito />
          <footer className="aviso-global nao-imprimir">
            <p style={{ margin: 0 }}>Uso exclusivo de estudantes de medicina e médicos, para estudo e apoio. Não substitui a avaliação e a conduta médica.</p>
            <p style={{ margin: '4px 0 0' }}>
              © 2026 {LEGAL.responsavel} · {LEGAL.cidade} · <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> ·{' '}
              <Link to="/termos">Termos de uso</Link> · <Link to="/privacidade">Privacidade</Link> · Versão {__APP_VERSION__}
            </p>
          </footer>
          </div>
          <Navegacao />
        </div>
        </Portao>
      </HashRouter>
    </ModoProvider>
  )
}
