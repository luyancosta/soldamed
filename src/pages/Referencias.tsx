import { Link } from 'react-router-dom'
import { IconeVoltar } from '../components/Icones'
import { formatarData, precisaRevisar, referencias, PRAZO_REVISAO_DIAS } from '../lib/referencias'

export function Referencias() {
  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Referências</h1>
      </div>
      <main className="conteudo">
        <p style={{ margin: 0, fontSize: 'var(--fs-sm)', lineHeight: 1.5, color: 'var(--texto-corpo)' }}>
          Priorizamos diretrizes brasileiras. Cada fonte tem a data da última conferência; depois de {PRAZO_REVISAO_DIAS} dias, ou se algo
          estiver pendente, ela aparece como "rever fonte" até alguém confirmar que ainda é a versão mais recente.
        </p>
        {referencias.map((r) => (
          <article key={r.id} className="cartao" style={{ gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <b style={{ fontSize: 14.5 }}>{r.titulo}</b>
              {precisaRevisar(r) ? <span className="selo-rever" style={{ alignSelf: 'flex-start' }}>rever</span> : null}
            </div>
            <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-2)' }}>{r.orgao}{r.ano > 0 ? ` · ${r.ano}` : ''}</div>
            <div style={{ fontSize: 'var(--fs-xs)' }}>{r.citacao}{r.doi ? ` · DOI ${r.doi}` : ''}</div>
            {r.observacao ? <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--texto-corpo)' }}>{r.observacao}</div> : null}
            {r.pendente ? <div style={{ fontSize: 'var(--fs-xs)', color: '#6B4A00' }}>Pendente: {r.pendente}</div> : null}
            <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--texto-2)' }}>
              Conferida em {formatarData(r.verificadoEm)} · <a href={r.url} target="_blank" rel="noreferrer" className="link-toque">abrir<span className="sr-only"> {r.titulo} (abre em nova aba)</span></a>
            </div>
          </article>
        ))}
      </main>
    </>
  )
}
