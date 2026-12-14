import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { medicamentos, prescricaoEnfermariaExemplo, type Medicamento } from '../data/medicamentos'
import { Pictogramas } from '../components/Pictogramas'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeCheck, IconeVoltar } from '../components/Icones'
import { useModo } from '../lib/modo'
import { textoDaReceita, verificarPrescricao } from '../lib/verificador'

function ItemReceita({ med, n, onRemover }: { med: Medicamento; n: number; onRemover: () => void }) {
  const { modo } = useModo()
  const [abrir, setAbrir] = useState<boolean | null>(null)
  const mostrar = abrir ?? modo === 'didatico'
  return (
    <article className="cartao">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
        <b style={{ fontSize: 16 }}>{n}. {med.nome}</b>
        <span style={{ fontSize: 12.5, color: '#5E584D', whiteSpace: 'nowrap' }}>{med.quantidade}</span>
      </div>
      <div style={{ fontSize: 14, lineHeight: 1.45, color: '#3D3A33' }}>{med.posologia}</div>
      <Pictogramas med={med} />
      <div className="nao-imprimir" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <button className="botao-link" onClick={() => setAbrir(!mostrar)} aria-expanded={mostrar}>
          {mostrar ? '− Esconder o porquê' : '+ Por que esta prescrição?'}
        </button>
        <button className="botao-link" style={{ color: '#A3141B' }} onClick={onRemover}>Remover</button>
      </div>
      {mostrar ? (
        <div className="porque nao-imprimir">
          <div><b>Classe:</b> {med.porque.classe}</div>
          <div><b>Dose usual:</b> {med.porque.doseUsual}</div>
          <div><b>Atenção:</b> {med.porque.atencao}</div>
          <Fonte id={med.referencia} />
        </div>
      ) : null}
    </article>
  )
}

export function Prescricao() {
  const [aba, setAba] = useState<'amb' | 'enf'>('amb')
  const [itens, setItens] = useState<Medicamento[]>([medicamentos[0], medicamentos[1]])
  const [busca, setBusca] = useState('')
  const [cab, setCab] = useState({ estabelecimento: '', nome: '', crm: '' })
  const [especial, setEspecial] = useState(false)
  const [copiado, setCopiado] = useState(false)

  const alertas = useMemo(() => verificarPrescricao(itens), [itens])
  const sugestoes = busca.trim()
    ? medicamentos.filter((m) => m.nome.toLowerCase().includes(busca.trim().toLowerCase()))
    : []

  async function copiar() {
    try {
      await navigator.clipboard.writeText(textoDaReceita(itens))
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      setCopiado(false)
    }
  }

  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Prescrição</h1>
      </div>
      <main className="conteudo">
        <div className="abas" role="tablist">
          <button role="tab" aria-selected={aba === 'amb'} onClick={() => setAba('amb')}>Ambulatorial</button>
          <button role="tab" aria-selected={aba === 'enf'} onClick={() => setAba('enf')}>Enfermaria</button>
        </div>

        {aba === 'amb' ? (
          <>
            <div className="so-impressao">
              <h2 style={{ fontFamily: 'var(--display)' }}>{especial ? 'RECEITUÁRIO DE CONTROLE ESPECIAL' : 'RECEITUÁRIO'}</h2>
              <p>Estabelecimento: {cab.estabelecimento || '—'}<br />Profissional: {cab.nome || '—'} · CRM: {cab.crm || 'PARA VALIDAÇÃO (sem CRM)'}</p>
            </div>

            <details className="cartao nao-imprimir" style={{ display: 'block' }}>
              <summary style={{ fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>Cabeçalho da receita</summary>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
              <label>Estabelecimento<input className="busca" style={{ border: '1px solid #E8E0D0', width: '100%' }} value={cab.estabelecimento} onChange={(e) => setCab({ ...cab, estabelecimento: e.target.value })} /></label>
              <label>Nome do profissional<input className="busca" style={{ border: '1px solid #E8E0D0', width: '100%' }} value={cab.nome} onChange={(e) => setCab({ ...cab, nome: e.target.value })} /></label>
              <label>CRM<input className="busca" style={{ border: '1px solid #E8E0D0', width: '100%' }} value={cab.crm} onChange={(e) => setCab({ ...cab, crm: e.target.value })} /></label>
              <label style={{ display: 'flex', gap: 8, alignItems: 'center', minHeight: 44 }}>
                <input type="checkbox" checked={especial} onChange={(e) => setEspecial(e.target.checked)} /> Controle especial
              </label>
              <small style={{ color: '#5E584D' }}>Sem CRM, a receita sai marcada "para validação" (uso de internos).</small>
              </div>
            </details>

            <label className="busca nao-imprimir" style={{ border: '1px solid #E8E0D0', background: '#fff' }}>
              <input type="search" placeholder="Adicionar medicamento…" aria-label="Adicionar medicamento" value={busca} onChange={(e) => setBusca(e.target.value)} />
            </label>
            {sugestoes.length ? (
              <div className="cartao nao-imprimir" style={{ padding: '4px 16px', gap: 0 }}>
                {sugestoes.map((m) => (
                  <button key={m.id} className="lista-linha botao-link" style={{ width: '100%', color: '#1A1A17' }} onClick={() => { setItens([...itens, m]); setBusca('') }}>
                    + {m.nome} <span style={{ color: '#5E584D', fontWeight: 500 }}>· {m.categoria}</span>
                  </button>
                ))}
              </div>
            ) : null}

            {itens.map((m, i) => (
              <ItemReceita key={`${m.id}-${i}`} med={m} n={i + 1} onRemover={() => setItens(itens.filter((_, j) => j !== i))} />
            ))}

            {itens.length ? (
              <div className="nao-imprimir" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {alertas.length === 0 ? (
                  <div className="aviso aviso-verde"><IconeCheck cor="#1F4D3A" /><div><b>Verificador:</b> nenhum alerta.</div></div>
                ) : (
                  alertas.map((a) => (
                    <div key={a.texto} className={`aviso ${a.nivel === 'grave' ? 'aviso-pequi' : 'aviso-verde'}`} style={a.nivel === 'grave' ? { background: '#FBE3E4', color: '#7A0F14' } : undefined}>
                      <IconeAlerta cor={a.nivel === 'grave' ? '#A3141B' : '#1F4D3A'} />
                      <div><b>Verificador:</b> {a.texto}</div>
                    </div>
                  ))
                )}
              </div>
            ) : null}

            <div className="nao-imprimir" style={{ display: 'flex', gap: 10 }}>
              <button className="botao botao-secundario" style={{ flex: 1 }} onClick={copiar}>{copiado ? 'Copiado!' : 'Copiar texto'}</button>
              <button className="botao botao-primario" style={{ flex: 1.3 }} onClick={() => window.print()}>Imprimir ilustrada</button>
            </div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 13, color: '#5E584D' }}>{prescricaoEnfermariaExemplo.titulo}</div>
            <div className="cartao" style={{ padding: '6px 16px', gap: 0 }}>
              {prescricaoEnfermariaExemplo.itens.map((it, i) => (
                <div key={it.item} className="lista-linha">
                  <b style={{ width: 22, color: '#1F4D3A' }}>{i + 1}</b>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{it.item}</span>
                    <span style={{ fontSize: 12, color: '#5E584D' }}>{it.grupo}</span>
                    {it.referencia ? <Fonte id={it.referencia} /> : null}
                  </div>
                </div>
              ))}
            </div>
            <div className="aviso aviso-verde"><IconeCheck cor="#1F4D3A" /><div><b>Checklist:</b> dieta, hidratação, antibiótico, profilaxia de TEV e sintomáticos.</div></div>
          </>
        )}
      </main>
    </>
  )
}
