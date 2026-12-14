import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { condicoes } from '../data/condicoes'
import { daCondicao, medicamentos, modelosEnfermaria, SISTEMAS, type Medicamento } from '../data/medicamentos'
import { Pictogramas } from '../components/Pictogramas'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeBusca, IconeCheck, IconeReceita, IconeVoltar } from '../components/Icones'
import { useModo } from '../lib/modo'
import { textoDaReceita, verificarPrescricao } from '../lib/verificador'

/** Catálogo navegável: Sistema → condição → medicamentos (como no Cuidado Para Todos). */
function Catalogo({ naReceita, onAdicionar }: { naReceita: Set<string>; onAdicionar: (m: Medicamento) => void }) {
  const [sistema, setSistema] = useState<string | null>(null)
  const atual = SISTEMAS.find((s) => s.id === sistema)
  return (
    <section className="cartao nao-imprimir" aria-label="Catálogo por sistema">
      <b style={{ fontSize: 15 }}>Escolher por sistema ou doença</b>
      <div className="chips" role="group" aria-label="Sistemas">
        {SISTEMAS.filter((s) => s.condicoes.length).map((s) => (
          <button key={s.id} className="chip" aria-pressed={sistema === s.id} onClick={() => setSistema(sistema === s.id ? null : s.id)}>
            {s.nome}
          </button>
        ))}
      </div>
      {atual
        ? atual.condicoes.map((c) => (
            <div key={c} style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
                <span className="secao-titulo">{c}</span>
                {condicoes.filter((d) => d.catalogo === c).map((d) => (
                  <Link key={d.id} to={`/doencas/${d.id}`} className="botao-link" style={{ fontSize: 'var(--fs-xs)', textDecoration: 'underline', minHeight: 32 }}>
                    {condicoes.filter((x) => x.catalogo === c).length > 1 ? d.nome.split(' (')[0] : 'Resumo de manejo'}
                  </Link>
                ))}
              </div>
              {medicamentos
                .filter((m) => daCondicao(m, c))
                .map((m) => {
                  const ja = naReceita.has(m.id)
                  return (
                    <button
                      key={m.id}
                      className="lista-linha botao-link"
                      style={{ width: '100%', color: '#1A1A17', textAlign: 'left', alignItems: 'center' }}
                      onClick={() => onAdicionar(m)}
                      disabled={ja}
                      aria-label={ja ? `${m.nome} (já na receita)` : `Adicionar ${m.nome}`}
                    >
                      <span style={{ color: ja ? 'var(--texto-2)' : '#1F4D3A', fontWeight: 800, width: 16 }}>{ja ? '✓' : '+'}</span>
                      <span style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <span style={{ fontWeight: 650 }}>{m.nome}</span>
                        <span className="texto-2" style={{ fontSize: 'var(--fs-xs)', fontWeight: 500 }}>{m.porque.classe}</span>
                      </span>
                    </button>
                  )
                })}
            </div>
          ))
        : <small className="texto-2">Toque num sistema para ver as condições e os medicamentos.</small>}
    </section>
  )
}

function ItemReceita({ med, n, onRemover }: { med: Medicamento; n: number; onRemover: () => void }) {
  const { modo } = useModo()
  const [abrir, setAbrir] = useState<boolean | null>(null)
  const mostrar = abrir ?? modo === 'didatico'
  return (
    <article className="cartao">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
        <b style={{ fontSize: 16 }}>{n}. {med.nome}</b>
        <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--texto-2)', whiteSpace: 'nowrap' }}>{med.quantidade}</span>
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
  const [modeloId, setModeloId] = useState(modelosEnfermaria[0].id)
  const modelo = modelosEnfermaria.find((m) => m.id === modeloId) ?? modelosEnfermaria[0]

  const alertas = useMemo(() => verificarPrescricao(itens), [itens])
  const termo = busca.trim().toLowerCase()
  const sugestoes = termo
    ? medicamentos.filter((m) => m.nome.toLowerCase().includes(termo) || [m.categoria, ...(m.outras ?? [])].some((c) => c.toLowerCase().includes(termo)))
    : []
  const naReceita = useMemo(() => new Set(itens.map((m) => m.id)), [itens])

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
        <div className="abas leitura-centro" role="tablist" aria-label="Tipo de prescrição">
          <button role="tab" aria-selected={aba === 'amb'} onClick={() => setAba('amb')}>Ambulatorial</button>
          <button role="tab" aria-selected={aba === 'enf'} onClick={() => setAba('enf')}>Enfermaria</button>
        </div>

        {aba === 'amb' ? (
          <>
            <div className="so-impressao">
              <h2 style={{ fontFamily: 'var(--display)' }}>{especial ? 'RECEITUÁRIO DE CONTROLE ESPECIAL' : 'RECEITUÁRIO'}</h2>
              <p>Estabelecimento: {cab.estabelecimento || '—'}<br />Profissional: {cab.nome || '—'} · CRM: {cab.crm || 'PARA VALIDAÇÃO (sem CRM)'}</p>
            </div>

            <div className="duas-colunas">
            <div className="coluna nao-imprimir">
            <details className="cartao nao-imprimir" style={{ display: 'block' }}>
              <summary style={{ fontWeight: 700 }}>Cabeçalho da receita</summary>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
              <label>Estabelecimento<input className="campo" style={{ marginTop: 4 }} value={cab.estabelecimento} onChange={(e) => setCab({ ...cab, estabelecimento: e.target.value })} /></label>
              <label>Nome do profissional<input className="campo" style={{ marginTop: 4 }} value={cab.nome} onChange={(e) => setCab({ ...cab, nome: e.target.value })} /></label>
              <label>CRM<input className="campo" style={{ marginTop: 4 }} inputMode="numeric" value={cab.crm} onChange={(e) => setCab({ ...cab, crm: e.target.value })} /></label>
              <label style={{ display: 'flex', gap: 8, alignItems: 'center', minHeight: 44 }}>
                <input type="checkbox" style={{ width: 24, height: 24 }} checked={especial} onChange={(e) => setEspecial(e.target.checked)} /> Controle especial
              </label>
              <small className="texto-2">Sem CRM, a receita sai marcada "para validação" (uso de internos).</small>
              </div>
            </details>

            <label className="busca nao-imprimir">
              <IconeBusca cor="#6B6458" />
              <input type="search" placeholder="Buscar remédio ou doença…" aria-label="Adicionar medicamento" value={busca} onChange={(e) => setBusca(e.target.value)} />
            </label>
            {sugestoes.length ? (
              <div className="cartao nao-imprimir" style={{ padding: '4px 16px', gap: 0 }}>
                {sugestoes.map((m) => (
                  <button key={m.id} className="lista-linha botao-link" style={{ width: '100%', color: 'var(--tinta)' }} onClick={() => { setItens([...itens, m]); setBusca('') }}>
                    + {m.nome} <span className="texto-2" style={{ fontWeight: 500 }}>· {m.categoria}</span>
                  </button>
                ))}
              </div>
            ) : null}

            {busca.trim() && !sugestoes.length ? <div className="aviso aviso-pequi nao-imprimir">Nada encontrado para “{busca.trim()}”. Tente o nome do princípio ativo ou da doença.</div> : null}

            <Catalogo naReceita={naReceita} onAdicionar={(m) => setItens([...itens, m])} />
            </div>

            <div className="coluna">
            <div className="nao-imprimir" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h2 className="titulo-secao">Receita</h2>
              <span className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>{itens.length} {itens.length === 1 ? 'item' : 'itens'}</span>
            </div>
            {itens.length === 0 ? (
              <div className="cartao nao-imprimir" style={{ alignItems: 'center', textAlign: 'center', padding: 'var(--e-8) var(--e-5)' }}>
                <IconeReceita cor="#1F4D3A" tamanho={32} />
                <b>Nenhum remédio na receita</b>
                <span className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>Escolha pelo sistema ou doença, ou busque pelo nome.</span>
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
                    <div key={a.texto} className={`aviso ${a.nivel === 'grave' ? 'aviso-vermelho' : 'aviso-verde'}`} role={a.nivel === 'grave' ? 'alert' : undefined}>
                      <IconeAlerta cor={a.nivel === 'grave' ? '#A3141B' : '#1F4D3A'} />
                      <div><b>Verificador:</b> {a.texto}</div>
                    </div>
                  ))
                )}
              </div>
            ) : null}

            <div className="nao-imprimir" style={{ display: 'flex', gap: 10 }}>
              <button className="botao botao-secundario" style={{ flex: 1 }} onClick={copiar} disabled={!itens.length} aria-live="polite">{copiado ? 'Copiado!' : 'Copiar texto'}</button>
              <button className="botao botao-primario" style={{ flex: 1.3 }} onClick={() => window.print()} disabled={!itens.length}>Imprimir ilustrada</button>
            </div>
            </div>
            </div>
          </>
        ) : (
          <>
            <div className="chips" role="group" aria-label="Modelos de enfermaria">
              {modelosEnfermaria.map((m) => (
                <button key={m.id} className="chip" aria-pressed={m.id === modelo.id} onClick={() => setModeloId(m.id)}>{m.nome}</button>
              ))}
            </div>
            <div className="texto-2 leitura-centro" style={{ fontSize: 'var(--fs-sm)' }}>{modelo.titulo}</div>
            <div className="cartao leitura-centro" style={{ padding: '6px 16px', gap: 0 }}>
              {modelo.itens.map((it, i) => (
                <div key={it.item} className="lista-linha">
                  <b style={{ width: 22, color: '#1F4D3A' }}>{i + 1}</b>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span style={{ fontWeight: 600, fontSize: 'var(--fs-md)' }}>{it.item}</span>
                    <span className="texto-2" style={{ fontSize: 'var(--fs-xs)' }}>{it.grupo}</span>
                    {it.referencia ? <Fonte id={it.referencia} /> : null}
                  </div>
                </div>
              ))}
            </div>
            <div className="aviso aviso-verde leitura-centro"><IconeCheck cor="#1F4D3A" /><div><b>Checklist:</b> dieta, hidratação, tratamento da causa, profilaxia de TEV, sintomáticos e plano de alta.</div></div>
          </>
        )}
      </main>
    </>
  )
}
