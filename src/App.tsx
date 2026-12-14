import { HashRouter, NavLink, Route, Routes } from 'react-router-dom'
import { ModoProvider } from './lib/modo'
import { Inicio } from './pages/Inicio'
import { Prescricao } from './pages/Prescricao'
import { Plantao } from './pages/Plantao'
import { Estudo } from './pages/Estudo'
import { Referencias } from './pages/Referencias'
import { Documentos } from './pages/Documentos'
import { Calculadoras } from './pages/Calculadoras'
import { Paciente } from './pages/Paciente'
import { Guias } from './pages/Guias'
import { Conta } from './pages/Conta'
import { Privacidade } from './pages/Privacidade'
import { Doencas } from './pages/Doencas'
import { Diretrizes } from './pages/Diretrizes'
import { IconeCasa, IconeLivro, IconePulso, IconeReceita } from './components/Icones'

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

export default function App() {
  return (
    <ModoProvider>
      <HashRouter>
        <div className="app">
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
            <Route path="/documentos" element={<Documentos />} />
            <Route path="/calculadoras" element={<Calculadoras />} />
            <Route path="/paciente" element={<Paciente />} />
            <Route path="/guias" element={<Guias />} />
            <Route path="/guias/:aba" element={<Guias />} />
            <Route path="/paciente/:id" element={<Paciente />} />
            <Route path="/calculadoras/:aba" element={<Calculadoras />} />
            <Route path="/documentos/:tipo" element={<Documentos />} />
          </Routes>
          <p className="aviso-global nao-imprimir" style={{ paddingBottom: 96 }}>
            Versão em desenvolvimento. Conteúdo clínico em revisão: não substitui o julgamento médico.
          </p>
          <Navegacao />
        </div>
      </HashRouter>
    </ModoProvider>
  )
}
