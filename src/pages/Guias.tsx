import { Link, NavLink, useParams } from 'react-router-dom'
import { CONSULTAS_PRENATAL, NOTAS_VACINA_CRIANCA, PRENATAL, VACINAS_CRIANCA, VACINAS_GESTANTE, type LinhaVacina } from '../data/guias'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeVoltar } from '../components/Icones'

const ABAS = [
  { id: 'vacinas', nome: 'Vacinas da criança' },
  { id: 'gestante', nome: 'Vacinas da gestante' },
  { id: 'prenatal', nome: 'Exames do pré-natal' },
]

function Tabela({ linhas }: { linhas: LinhaVacina[] }) {
  return (
    <div className="cartao" style={{ padding: '4px 16px', gap: 0 }}>
      {linhas.map((l) => (
        <div key={l.idade} className="lista-linha" style={{ alignItems: 'flex-start' }}>
          <b style={{ width: 92, flexShrink: 0, color: '#1F4D3A', fontSize: 14 }}>{l.idade}</b>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 3, fontSize: 14 }}>
            {l.vacinas.map((v) => <li key={v}>{v}</li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function Guias() {
  const { aba = 'vacinas' } = useParams()
  return (
    <>
      <header className="hero">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link to="/" className="voltar" aria-label="Voltar" style={{ background: 'rgba(255,255,255,0.15)', border: 0 }}>
            <IconeVoltar cor="#FAF6EE" />
          </Link>
          <h1 style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 26 }}>Consulta rápida</h1>
        </div>
        <nav className="chips" aria-label="Guias">
          {ABAS.map((a) => (
            <NavLink key={a.id} to={`/guias/${a.id}`} className="chip chip-claro" aria-current={aba === a.id ? 'page' : undefined} style={{ display: 'flex', alignItems: 'center' }}>{a.nome}</NavLink>
          ))}
        </nav>
      </header>
      <main className="conteudo">
        {aba === 'gestante' ? (
          <>
            <h2 className="titulo-secao">Vacinas na gestação</h2>
            <Tabela linhas={VACINAS_GESTANTE} />
            <Fonte id="caderneta-gestante-2026" />
          </>
        ) : aba === 'prenatal' ? (
          <>
            <h2 className="titulo-secao">Pré-natal de risco habitual</h2>
            <div className="aviso aviso-verde"><IconeAlerta cor="#1F4D3A" /><div>{CONSULTAS_PRENATAL}</div></div>
            {PRENATAL.map((b) => (
              <section key={b.momento} className="cartao" style={{ gap: 8 }}>
                <b style={{ fontSize: 15, color: '#1F4D3A' }}>{b.momento}</b>
                <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 14 }}>
                  {b.itens.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </section>
            ))}
            <Fonte id="caderneta-gestante-2026" />
          </>
        ) : (
          <>
            <h2 className="titulo-secao">Calendário da criança (0–9 anos)</h2>
            <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>O calendário muda ao longo do ano. Em dúvida, vale o que está na sala de vacina e no site do PNI.</div></div>
            <Tabela linhas={VACINAS_CRIANCA} />
            <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 6 }}>
              {NOTAS_VACINA_CRIANCA.map((n) => <div key={n}>• {n}</div>)}
              <Fonte id="pni-2026" />
            </div>
          </>
        )}
      </main>
    </>
  )
}
