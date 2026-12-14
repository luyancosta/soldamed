import { HashRouter, Link, Navigate, NavLink, Route, Routes } from 'react-router-dom'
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
import { LEGAL } from './data/legal'
import { IconeCalculadora, IconeCartoes, IconeCasa, IconeDocumento, IconeLivro, IconePessoa, IconePulso, IconeReceita, IconeBusca } from './components/Icones'
import { Marca } from './components/Logo'
import { useModo } from './lib/modo'
import type { ReactNode } from 'react'

function Navegacao() {
  return (
    <nav className="nav" aria-label="Navegação principal">
      <div className="nav-interno">
        <NavLink to="/" end><IconeCasa />Início</NavLink>
        <NavLink to="/prescricao"><IconeReceita />Prescrição</NavLink>
        <NavLink to="/plantao"><IconePulso />Plantão</NavLink>
        <NavLink to="/estudo"><IconeLivro />Estudo</NavLink>
      </div>
    </nav>
  )
}

type ItemMenu = { rota: string; nome: string; icone: ReactNode; fim?: boolean; classe?: string }
const GRUPOS: { titulo: string; itens: ItemMenu[] }[] = [
  {
    titulo: 'Atendimento',
    itens: [
      { rota: '/', nome: 'Início', icone: <IconeCasa tamanho={20} />, fim: true },
      { rota: '/plantao', nome: 'Plantão', icone: <IconePulso tamanho={20} />, classe: 'plantao' },
      { rota: '/prescricao', nome: 'Prescrição', icone: <IconeReceita tamanho={20} /> },
      { rota: '/calculadoras', nome: 'Calculadoras', icone: <IconeCalculadora tamanho={20} /> },
      { rota: '/documentos', nome: 'Modelos e documentos', icone: <IconeDocumento tamanho={20} /> },
    ],
  },
  {
    titulo: 'Consulta',
    itens: [
      { rota: '/doencas', nome: 'Doenças', icone: <IconeLivro tamanho={20} /> },
      { rota: '/cid', nome: 'CID-10 e CID-11', icone: <IconeBusca tamanho={20} /> },
      { rota: '/diretrizes', nome: 'Diretrizes', icone: <IconeDocumento tamanho={20} /> },
      { rota: '/guias', nome: 'Consulta rápida', icone: <IconeLivro tamanho={20} /> },
      { rota: '/paciente', nome: 'Paciente', icone: <IconePessoa tamanho={20} /> },
    ],
  },
  {
    titulo: 'Estudo',
    itens: [
      { rota: '/estudo', nome: 'Estudo', icone: <IconeCartoes tamanho={20} /> },
      { rota: '/conta', nome: 'Conta e dados', icone: <IconePessoa tamanho={20} /> },
    ],
  },
]

/** Menu lateral: só aparece em telas a partir de 1024 px (ver index.css). */
function Lateral() {
  const { modo, setModo } = useModo()
  return (
    <aside className="lateral" aria-label="Menu">
      <NavLink to="/" aria-label="Soldamed, início"><Marca /></NavLink>
      {GRUPOS.map((g) => (
        <nav key={g.titulo} className="lateral-grupo" aria-label={g.titulo}>
          <div className="rotulo">{g.titulo}</div>
          {g.itens.map((i) => (
            <NavLink key={i.rota} to={i.rota} end={i.fim} className={`item ${i.classe ?? ''}`}>
              {i.icone}
              {i.nome}
            </NavLink>
          ))}
        </nav>
      ))}
      <div className="lateral-rodape">
        <div className="rotulo">Modo de uso</div>
        <div className="alternador" role="group" aria-label="Modo de uso">
          <button aria-pressed={modo === 'didatico'} onClick={() => setModo('didatico')}>Didático</button>
          <button aria-pressed={modo === 'rapido'} onClick={() => setModo('rapido')}>Rápido</button>
        </div>
        <NavLink to="/referencias">Referências</NavLink>
        <NavLink to="/privacidade">Privacidade</NavLink>
        <NavLink to="/termos">Termos de uso</NavLink>
      </div>
    </aside>
  )
}

export default function App() {
  return (
    <ModoProvider>
      <HashRouter>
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
            <Route path="/guias/:aba" element={<Guias />} />
            <Route path="/paciente/:id" element={<Paciente />} />
            <Route path="/calculadoras/:aba" element={<Calculadoras />} />
            <Route path="/documentos/:tipo" element={<Documentos />} />
            <Route path="/documentos/texto/:id" element={<ModeloTextoPagina />} />
            <Route path="/documentos/meus/:id" element={<MeuModeloPagina />} />
          </Routes>
          <footer className="aviso-global nao-imprimir">
            <p style={{ margin: 0 }}>Uso exclusivo de estudantes de medicina e médicos, para estudo e apoio. Não substitui a avaliação e a conduta médica.</p>
            <p style={{ margin: '4px 0 0' }}>
              © 2026 {LEGAL.responsavel} · {LEGAL.cidade} · <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> ·{' '}
              <Link to="/termos">Termos de uso</Link> · <Link to="/privacidade">Privacidade</Link>
            </p>
          </footer>
          </div>
          <Navegacao />
        </div>
      </HashRouter>
    </ModoProvider>
  )
}
