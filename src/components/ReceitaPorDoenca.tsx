import { Link } from 'react-router-dom'
import { textoMedida } from '../data/medidas'
import { marcasDe } from '../data/marcas'
import type { Medicamento } from '../data/medicamentos'
import type { Kit } from '../lib/receitaDoenca'
import { viaDe } from '../lib/receitaDoenca'
import { Fonte } from './Fonte'
import { IconeAlerta } from './Icones'

/** Uma doença: remédios para tocar na ordem, orientações e sinais de alarme, tudo num cartão. */
export function ReceitaPorDoenca({ kit, naReceita, orientacoes, onAdicionar, onRemover, onOrientacoes, onFechar }: {
  kit: Kit
  /** Ids na ordem em que estão na receita. */
  naReceita: string[]
  orientacoes: string
  onAdicionar: (m: Medicamento) => void
  onRemover: (id: string) => void
  onOrientacoes: (v: string) => void
  onFechar: () => void
}) {
  const remedio = (m: Medicamento) => {
    const pos = naReceita.indexOf(m.id)
    const marcas = marcasDe(m.id)
    return (
      <button key={m.id} type="button" className="criterio kit-remedio" aria-pressed={pos >= 0} onClick={() => (pos >= 0 ? onRemover(m.id) : onAdicionar(m))}>
        <span className="letra" aria-hidden="true">{pos >= 0 ? pos + 1 : '+'}</span>
        <span style={{ flex: 1, minWidth: 0, textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 1 }}>
          <b>{m.nome}</b>
          <small>{viaDe(m)} · {m.posologia.split(/(?<=\.)\s/)[0]}</small>
          {marcas.length ? <small>{marcas.join(', ')}</small> : null}
        </span>
      </button>
    )
  }
  return (
    <section className="cartao nao-imprimir kit" aria-label={`Receita por doença: ${kit.nome}`}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h2 className="titulo-secao">{kit.nome}</h2>
          <span className="texto-2" style={{ fontSize: 'var(--fs-xs)' }}>{kit.sistema}{kit.cids.length ? ` · CID-10 ${kit.cids.slice(0, 6).join(', ')}` : ''}</span>
        </div>
        <button type="button" className="botao-link" onClick={onFechar}>Fechar</button>
      </div>
      {kit.condicoes.length ? (
        <div className="chips">
          {kit.condicoes.map((c) => <Link key={c.id} to={`/doencas/${c.id}`} className="atalho-rodizio">{kit.condicoes.length > 1 ? c.nome.split(' (')[0] : 'Resumo de manejo'} →</Link>)}
        </div>
      ) : null}

      <div className="rotulo">1. Toque nos remédios, na ordem da receita</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {kit.meds.map(remedio)}
      </div>
      {kit.apoio.length ? (
        <details className="kit-medida">
          <summary>Para os sintomas ({kit.apoio.length})</summary>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>{kit.apoio.map(remedio)}</div>
        </details>
      ) : null}
      <small className="texto-2">São as opções da doença, não um esquema para usar tudo junto. Toque de novo para tirar.</small>

      {kit.medidas.length ? <div className="rotulo">2. Orientações e sinais de alarme</div> : null}
      {kit.medidas.map((x) => {
        const texto = textoMedida(x)
        const ja = orientacoes.includes(texto)
        return (
          <details key={x.id} className="kit-medida" open={kit.medidas.length === 1}>
            <summary>{x.nome}</summary>
            <ul>{x.itens.map((i) => <li key={i}>{i}</li>)}</ul>
            {x.alerta ? <div className="aviso aviso-vermelho"><IconeAlerta cor="var(--vermelho-escuro)" /><div><b>Sinais de alarme:</b> {x.alerta}</div></div> : null}
            <button type="button" className="botao botao-secundario" disabled={ja} onClick={() => onOrientacoes(orientacoes.trim() ? `${orientacoes.trim()}\n\n${texto}` : texto)}>{ja ? '✓ Já está na receita' : 'Colocar na receita'}</button>
            {x.referencias.map((r) => <Fonte key={r} id={r} />)}
          </details>
        )
      })}
    </section>
  )
}
