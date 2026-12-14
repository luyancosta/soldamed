import { Link } from 'react-router-dom'
import { IconeVoltar } from '../components/Icones'
import { formatarData, precisaRevisar, referencias, PRAZO_REVISAO_DIAS } from '../lib/referencias'

/** Ordem das áreas na aba. Áreas novas entram aqui. */
export const AREAS = [
  'Cardiologia',
  'Endocrinologia',
  'Nefrologia',
  'Pneumologia',
  'Infectologia',
  'Gastroenterologia',
  'Neurologia',
  'Psiquiatria',
  'Pediatria',
  'Ginecologia e obstetrícia',
]

export function Diretrizes() {
  const diretrizes = referencias.filter((r) => r.area)
  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Diretrizes</h1>
      </div>
      <main className="conteudo">
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.5, color: '#3D3A33' }}>
          As diretrizes e protocolos brasileiros que o app usa, com link para o documento oficial. Cada um tem a data da última conferência;
          depois de {PRAZO_REVISAO_DIAS} dias aparece "rever".
        </p>
        {AREAS.map((area) => {
          const lista = diretrizes.filter((r) => r.area === area).sort((a, b) => b.ano - a.ano)
          if (!lista.length) return null
          return (
            <section key={area} className="cartao" style={{ padding: '10px 16px', gap: 0 }}>
              <b style={{ fontSize: 12, letterSpacing: 0.4, textTransform: 'uppercase', color: '#1F4D3A', padding: '4px 0' }}>{area}</b>
              {lista.map((r) => (
                <a key={r.id} href={r.url} target="_blank" rel="noreferrer" className="lista-linha" style={{ flexDirection: 'column', gap: 3 }}>
                  <span style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: 14.5 }}>{r.titulo}</span>
                    {precisaRevisar(r) ? <span className="selo-rever" style={{ alignSelf: 'flex-start' }}>rever</span> : null}
                  </span>
                  <span style={{ fontSize: 12.5, color: '#5E584D' }}>
                    {r.orgao}{r.ano > 0 ? ` · ${r.ano}` : ''} · conferida em {formatarData(r.verificadoEm)}
                  </span>
                  <span style={{ fontSize: 12.5, color: '#1F4D3A', fontWeight: 700 }}>Abrir documento oficial ↗</span>
                </a>
              ))}
            </section>
          )
        })}
        <Link to="/referencias" style={{ fontSize: 13, color: '#5E584D', textDecoration: 'underline', alignSelf: 'center' }}>Ver todas as referências do app</Link>
      </main>
    </>
  )
}
