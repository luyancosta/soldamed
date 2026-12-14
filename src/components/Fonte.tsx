import { formatarData, getReferencia, precisaRevisar } from '../lib/referencias'

/** Mostra a fonte de um conteúdo clínico e avisa quando ela precisa ser conferida de novo. */
export function Fonte({ id }: { id: string }) {
  const r = getReferencia(id)
  const rever = precisaRevisar(r)
  return (
    <div className="fonte">
      <span>
        Fonte:{' '}
        <a href={r.url} target="_blank" rel="noreferrer">
          {r.titulo}
        </a>{' '}
        ({r.orgao}
        {r.ano > 0 ? `, ${r.ano}` : ''})
      </span>
      {rever ? (
        <span className="selo-rever" title={r.pendente ?? `Verificada em ${formatarData(r.verificadoEm)}`}>
          rever fonte
        </span>
      ) : null}
    </div>
  )
}
