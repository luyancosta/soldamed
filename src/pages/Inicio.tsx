import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Marca } from '../components/Logo'
import { IconeBusca, IconeCalculadora, IconeCapsula, IconeCartoes, IconeCheck, IconeDocumento, IconeEstetoscopio, IconeFluxo, IconeMarcador, IconePessoa, IconePulso, IconeRaio, IconeReceita, IconeSeringa, IconeSeta, IconeTexto } from '../components/Icones'
import { useModo } from '../lib/modo'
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

export function Inicio() {
  const { modo, setModo } = useModo()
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
  const resultados = buscar(consulta)
  const ir = useNavigate()
  const kits = buscarKits(consulta, 3)
  const { fila } = useBaralho()
  return (
    <>
      <header className="hero">
        <div className="hero-linha">
          <span className="so-celular"><Marca /></span><h1 className="so-computador" style={{ fontFamily: 'var(--display)', fontSize: 28, fontWeight: 800 }}>O que você procura?</h1>
          <div className="alternador so-celular" role="group" aria-label="Modo de uso">
            <button aria-pressed={modo === 'didatico'} onClick={() => setModo('didatico')}>Didático</button>
            <button aria-pressed={modo === 'rapido'} onClick={() => setModo('rapido')}>Rápido</button>
          </div>
        </div>
        <label className="busca">
          <IconeBusca cor="var(--texto-3)" />
          <input type="search" placeholder="Doença, remédio, marca, escore…" aria-label="Buscar" value={consulta} onChange={(e) => setConsulta(e.target.value)} />
        </label>
        <div className="nota-modo">
          {modo === 'didatico'
            ? 'Modo didático: cada conduta explica o porquê e cita a fonte.'
            : 'Modo rápido: direto ao ponto, só alertas importantes.'}
        </div>
      </header>

      <main className="conteudo">
        {consulta.trim() ? (
          <section aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="rotulo">{resultados.length ? `${resultados.length} resultado(s)` : 'Nada encontrado no app'}</div>
            {kits.map((k) => (
              <Link key={k.nome} to={`/prescricao?doenca=${encodeURIComponent(k.nome)}`} className="cartao" style={{ padding: '10px 16px', gap: 2, borderColor: 'var(--verde)' }}>
                <b style={{ fontSize: 15 }}>Montar receita: {k.nome}</b>
                <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--texto-2)' }}>Remédios, orientações e sinais de alarme</span>
              </Link>
            ))}
            <button type="button" className="cartao botao-cartao" style={{ padding: '10px 16px', gap: 2 }} onClick={() => ir('/perguntar', { state: { pergunta: consulta.trim() } })}>
              <b style={{ fontSize: 15 }}>Perguntar à IA: “{consulta.trim()}”</b>
              <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--texto-2)' }}>Resposta com o conteúdo do app e as fontes</span>
            </button>
            <Link to={`/cid?q=${encodeURIComponent(consulta.trim())}`} className="cartao" style={{ padding: '10px 16px', gap: 2 }}>
              <b style={{ fontSize: 15 }}>Procurar “{consulta.trim()}” na CID-10</b>
              <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--texto-2)' }}>Código ou nome da doença</span>
            </Link>
            {resultados.map((r) => (
              <Link key={r.tipo + r.titulo} to={r.rota} className="cartao" style={{ padding: '12px 16px', gap: 2 }}>
                <b style={{ fontSize: 15 }}>{r.titulo}</b>
                <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--texto-2)' }}>{r.tipo}</span>
              </Link>
            ))}
          </section>
        ) : <CampoIa />}
        <Link to="/plantao" className="faixa faixa-vermelha">
          <IconePulso cor="#fff" tamanho={26} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
            <div className="faixa-titulo">Modo plantão</div>
            <div style={{ fontSize: 'var(--fs-sm)' }}>117 protocolos: sepse, AVC, dor torácica, trauma</div>
          </div>
          <IconeSeta cor="#fff" />
        </Link>
        <nav className="grade-2" aria-label="Emergência agora">
          <Link to="/plantao/parada" className="atalho-emergencia">Parada cardíaca</Link>
          <Link to="/plantao/intubacao" className="atalho-emergencia">Intubação</Link>
          <Link to="/crianca" className="atalho-emergencia">Criança pelo peso</Link>
          <Link to="/plantao/drogas-bomba" className="atalho-emergencia">Drogas em bomba</Link>
        </nav>

        <MeusFavoritos />
        <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="rotulo">Seu rodízio</div>
          <div className="chips">
            {RODIZIOS.map((r) => (
              <button key={r} className="chip" aria-pressed={rodizio === r} onClick={() => setRodizio(r)}>
                {r}
              </button>
            ))}
          </div>
          <div className="chips" style={{ marginTop: 2 }}>
            {ATALHOS[rodizio].map((a) => (
              <Link key={a.rota} to={a.rota} className="atalho-rodizio">{a.nome} →</Link>
            ))}
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 className="rotulo">Atender</h2>
          <div className="grade-2">
            <Link to="/prescricao" className="atalho"><IconeReceita cor="var(--verde)" tamanho={26} /><b>Prescrição</b><small>Por doença, remédio ou marca, e de enfermaria</small></Link>
            <Link to="/pedidos" className="atalho"><IconeDocumento cor="var(--verde)" /><b>Pedidos de exame</b><small>Prontos por situação, para imprimir</small></Link>
            <Link to="/exames" className="atalho"><IconeTexto cor="var(--verde)" tamanho={26} /><b>Ler exames</b><small>PDF, foto ou texto, já padronizado</small></Link>
            <Link to="/documentos" className="atalho"><IconeDocumento cor="var(--verde)" /><b>Modelos e documentos</b><small>Atestado, relatório, termo, evolução</small></Link>
            <Link to="/texto" className="atalho"><IconeTexto cor="var(--verde)" tamanho={26} /><b>Escrever prontuário</b><small>Escreva solto e receba em termos médicos</small></Link>
            <Link to="/anamnese" className="atalho"><IconeEstetoscopio cor="var(--verde)" tamanho={26} /><b>Anamnese guiada</b><small>Perguntas por queixa e texto pronto</small></Link>
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 className="rotulo">Decidir e consultar</h2>
          <div className="grade-2">
            <Link to="/fluxos" className="atalho"><IconeFluxo cor="var(--verde)" tamanho={26} /><b>Fluxogramas</b><small>Uma pergunta por vez, até a conduta</small></Link>
            <Link to="/procedimentos" className="atalho"><IconeCheck cor="var(--verde)" tamanho={26} /><b>Procedimentos</b><small>Material, passos e cuidados</small></Link>
            <Link to="/escores" className="atalho"><IconeCalculadora cor="var(--verde)" /><b>Escores e calculadoras</b><small>Todos numa tela: NIHSS, Wells, rim, gasometria</small></Link>
            <Link to="/antibioticos" className="atalho"><IconeCapsula cor="var(--verde)" tamanho={26} /><b>Antibióticos</b><small>Por infecção, com alergia, rim e criança</small></Link>
            <Link to="/injetaveis" className="atalho"><IconeSeringa cor="var(--verde)" tamanho={26} /><b>Injetáveis</b><small>Como diluir, em quanto tempo, o que não junta</small></Link>
            <Link to="/doencas" className="atalho"><IconeEstetoscopio cor="var(--verde)" tamanho={26} /><b>Doenças</b><small>Resumo de manejo por sistema</small></Link>
            <Link to="/cid" className="atalho"><IconeBusca cor="var(--verde)" tamanho={24} /><b>CID-10 e CID-11</b><small>Busca por código ou palavra</small></Link>
            <Link to="/diretrizes" className="atalho"><IconeMarcador cor="var(--verde)" tamanho={26} /><b>Diretrizes</b><small>PDFs oficiais brasileiros, por área</small></Link>
            <Link to="/paciente" className="atalho"><IconePessoa cor="var(--verde)" /><b>Paciente</b><small>Orientações ilustradas e folheto de alta</small></Link>
          </div>
        </section>

        <Link to="/guias" className="faixa" style={{ background: 'var(--verde-claro)', color: 'var(--verde)', padding: '14px 16px', borderRadius: 18 }}>
          <IconeRaio cor="var(--verde)" tamanho={24} />
          <div style={{ flex: 1, fontSize: 14 }}><b>Consulta rápida:</b> vacinas e exames do pré-natal</div>
          <IconeSeta cor="var(--verde)" />
        </Link>

        <Link to="/estudo/revisao" className="faixa faixa-pequi" style={{ padding: '14px 16px', borderRadius: 18 }}>
          <IconeCartoes cor="#1A1A17" />
          <div style={{ flex: 1, fontSize: 14 }}><b>{fila.length} cartões</b> para revisar hoje</div>
          <b style={{ fontSize: 14 }}>Revisar</b>
        </Link>

        <Link to="/referencias" className="link-toque" style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-2)', alignSelf: 'center' }}>
          Referências usadas no app
        </Link>
      </main>
    </>
  )
}
