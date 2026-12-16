import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { condicoes } from '../data/condicoes'
import { daCondicao, medicamentos, modelosEnfermaria, SISTEMAS, type Medicamento, type ModeloEnfermaria } from '../data/medicamentos'
import { Pictogramas } from '../components/Pictogramas'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeBusca, IconeCheck, IconeReceita, IconeVoltar } from '../components/Icones'
import { useModo } from '../lib/modo'
import { verificarPrescricao } from '../lib/verificador'
import { foiEditado, itemDoCatalogo, itemLivre, lerRascunho, medsDaReceita, mover, restaurar, salvarRascunho, textoReceita, type ItemReceita } from '../lib/receita'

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

/** Campo de texto que cresce com o conteúdo (sem barra de rolagem interna). */
function TextoAuto({ valor, onChange, rotulo, placeholder }: { valor: string; onChange: (v: string) => void; rotulo: string; placeholder?: string }) {
  const ref = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight + 2}px`
  }, [valor])
  return <textarea ref={ref} className="campo receita-corpo" rows={2} value={valor} aria-label={rotulo} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
}

function CartaoItem({ it, n, total, onMudar, onRemover, onMover }: { it: ItemReceita; n: number; total: number; onMudar: (x: ItemReceita) => void; onRemover: () => void; onMover: (d: -1 | 1) => void }) {
  const { modo } = useModo()
  const [abrir, setAbrir] = useState<boolean | null>(null)
  const mostrar = abrir ?? modo === 'didatico'
  const editado = foiEditado(it)
  const nome = it.titulo.split(' ------')[0] || `item ${n}`
  return (
    <article className="cartao item-receita">
      <div className="item-receita-cabeca">
        <span className="item-receita-num" aria-hidden="true">{n})</span>
        <input className="campo receita-titulo" value={it.titulo} placeholder="Remédio e dose ------ quantidade" aria-label={`Item ${n}: nome, dose e quantidade`} onChange={(e) => onMudar({ ...it, titulo: e.target.value })} />
      </div>
      <TextoAuto valor={it.corpo} rotulo={`Item ${n}: como usar`} placeholder="Como usar: quantas vezes, por quantos dias…" onChange={(v) => onMudar({ ...it, corpo: v })} />
      {it.med && it.pictos ? <Pictogramas med={it.med} /> : null}
      {editado ? (
        <div className="aviso aviso-pequi nao-imprimir" style={{ padding: '8px 12px' }}>
          <IconeAlerta cor="#8A5A00" />
          <div style={{ fontSize: 'var(--fs-sm)' }}>Texto alterado. {it.pictos ? 'Confira se os pictogramas ainda batem com a nova posologia.' : 'Pictogramas ocultos.'}</div>
        </div>
      ) : null}
      <div className="item-receita-acoes nao-imprimir">
        <button className="botao-link" onClick={() => onMover(-1)} disabled={n === 1} aria-label={`Subir ${nome}`}>↑</button>
        <button className="botao-link" onClick={() => onMover(1)} disabled={n === total} aria-label={`Descer ${nome}`}>↓</button>
        {it.med ? <button className="botao-link" onClick={() => onMudar({ ...it, pictos: !it.pictos })} aria-pressed={it.pictos}>{it.pictos ? 'Ocultar pictogramas' : 'Mostrar pictogramas'}</button> : null}
        {editado ? <button className="botao-link" onClick={() => onMudar(restaurar(it))}>Restaurar texto</button> : null}
        {it.med ? <button className="botao-link" onClick={() => setAbrir(!mostrar)} aria-expanded={mostrar}>{mostrar ? 'Esconder o porquê' : 'Por quê?'}</button> : null}
        <button className="botao-link perigo" onClick={onRemover} aria-label={`Remover ${nome}`}>Remover</button>
      </div>
      {it.med && mostrar ? (
        <div className="porque nao-imprimir">
          <div><b>Classe:</b> {it.med.porque.classe}</div>
          <div><b>Dose usual:</b> {it.med.porque.doseUsual}</div>
          <div><b>Atenção:</b> {it.med.porque.atencao}</div>
          <Fonte id={it.med.referencia} />
        </div>
      ) : null}
    </article>
  )
}

const textoEnfermaria = (m: ModeloEnfermaria) => m.itens.map((it, i) => `${i + 1}. ${it.item}`).join('\n')

/** Prescrição de enfermaria: modelos prontos (clínicos e pós-operatórios), com texto editável. */
function Enfermaria() {
  const [modeloId, setModeloId] = useState(modelosEnfermaria[0].id)
  const modelo = modelosEnfermaria.find((m) => m.id === modeloId) ?? modelosEnfermaria[0]
  const [texto, setTexto] = useState(() => textoEnfermaria(modelo))
  const [copiado, setCopiado] = useState(false)
  const [abrirFontes, setAbrirFontes] = useState(false)
  const editado = texto !== textoEnfermaria(modelo)
  function escolher(id: string) {
    const m = modelosEnfermaria.find((x) => x.id === id)
    if (!m) return
    if (editado && !window.confirm('Trocar de modelo apaga as suas edições. Continuar?')) return
    setModeloId(id)
    setTexto(textoEnfermaria(m))
  }
  async function copiar() {
    try { await navigator.clipboard.writeText(texto); setCopiado(true); setTimeout(() => setCopiado(false), 2000) } catch { setCopiado(false) }
  }
  const grupos = [
    { nome: 'Clínica', itens: modelosEnfermaria.filter((m) => !m.id.startsWith('pos-op')) },
    { nome: 'Pós-operatório', itens: modelosEnfermaria.filter((m) => m.id.startsWith('pos-op')) },
  ]
  return (
    <div className="duas-colunas">
      <div className="coluna nao-imprimir">
        {grupos.map((g) => (
          <section key={g.nome} className="cartao" style={{ gap: 8 }} aria-label={`Modelos: ${g.nome}`}>
            <span className="secao-titulo">{g.nome}</span>
            <div className="chips" role="group">
              {g.itens.map((m) => (
                <button key={m.id} className="chip" aria-pressed={m.id === modelo.id} onClick={() => escolher(m.id)}>{m.nome}</button>
              ))}
            </div>
          </section>
        ))}
        <div className="aviso aviso-verde"><IconeCheck cor="#1F4D3A" /><div><b>Checklist:</b> dieta, hidratação, tratamento da causa, profilaxia de TEV, sintomáticos, monitorização e plano de alta. Ajuste doses ao peso e à função renal.</div></div>
      </div>
      <div className="coluna">
        <div className="nao-imprimir">
          <h2 className="titulo-secao">{modelo.nome}</h2>
          <div className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>{modelo.titulo}</div>
        </div>
        <h2 className="so-impressao">Prescrição: {modelo.nome}</h2>
        <label className="cartao" style={{ gap: 6 }}>
          <span className="nao-imprimir" style={{ fontWeight: 700, color: 'var(--tinta)' }}>Prescrição (editável)</span>
          <TextoAuto valor={texto} rotulo="Prescrição de enfermaria" onChange={setTexto} />
        </label>
        {editado ? (
          <div className="nao-imprimir" style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <span className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>Texto alterado.</span>
            <button className="botao-link" onClick={() => setTexto(textoEnfermaria(modelo))}>Restaurar o modelo</button>
          </div>
        ) : null}
        <div className="nao-imprimir" style={{ display: 'flex', gap: 10 }}>
          <button className="botao botao-secundario" style={{ flex: 1 }} onClick={copiar} aria-live="polite">{copiado ? 'Copiado!' : 'Copiar texto'}</button>
          <button className="botao botao-primario" style={{ flex: 1.3 }} onClick={() => window.print()}>Imprimir</button>
        </div>
        <details className="cartao nao-imprimir" style={{ display: 'block' }} open={abrirFontes} onToggle={(e) => setAbrirFontes((e.target as HTMLDetailsElement).open)}>
          <summary style={{ fontWeight: 700 }}>Fonte de cada item</summary>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 6 }}>
            {modelo.itens.map((it, i) => (
              <div key={it.item} className="lista-linha" style={{ flexDirection: 'column', gap: 2 }}>
                <span style={{ fontSize: 'var(--fs-sm)' }}><b>{i + 1}.</b> {it.grupo}</span>
                {it.referencia ? <Fonte id={it.referencia} /> : <span className="texto-2" style={{ fontSize: 'var(--fs-xs)' }}>Conduta usual; conferir com o protocolo do serviço.</span>}
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  )
}

export function Prescricao() {
  const [aba, setAba] = useState<'amb' | 'enf'>('amb')
  const rascunho = useMemo(() => lerRascunho(medicamentos), [])
  const [itens, setItens] = useState<ItemReceita[]>(() => rascunho?.itens ?? [])
  const [orientacoes, setOrientacoes] = useState(rascunho?.orientacoes ?? '')
  useEffect(() => salvarRascunho(itens, orientacoes), [itens, orientacoes])
  const [busca, setBusca] = useState('')
  const [cab, setCab] = useState({ estabelecimento: '', nome: '', crm: '' })
  const [especial, setEspecial] = useState(false)
  const [copiado, setCopiado] = useState(false)

  const meds = useMemo(() => medsDaReceita(itens), [itens])
  const alertas = useMemo(() => verificarPrescricao(meds), [meds])
  const adicionar = (m: Medicamento) => setItens((v) => [...v, itemDoCatalogo(m)])
  const mudar = (x: ItemReceita) => setItens((v) => v.map((y) => (y.uid === x.uid ? x : y)))
  const texto = textoReceita(itens, orientacoes)
  const termo = busca.trim().toLowerCase()
  const sugestoes = termo
    ? medicamentos.filter((m) => m.nome.toLowerCase().includes(termo) || [m.categoria, ...(m.outras ?? [])].some((c) => c.toLowerCase().includes(termo)))
    : []
  const naReceita = useMemo(() => new Set(meds.map((m) => m.id)), [meds])

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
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
                  <button key={m.id} className="lista-linha botao-link" style={{ width: '100%', color: 'var(--tinta)' }} onClick={() => { adicionar(m); setBusca('') }}>
                    + {m.nome} <span className="texto-2" style={{ fontWeight: 500 }}>· {m.categoria}</span>
                  </button>
                ))}
              </div>
            ) : null}

            {busca.trim() && !sugestoes.length ? <div className="aviso aviso-pequi nao-imprimir">Nada encontrado para “{busca.trim()}”. Tente o nome do princípio ativo ou da doença.</div> : null}

            <Catalogo naReceita={naReceita} onAdicionar={adicionar} />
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
                <span className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>Toque nos remédios do catálogo ou da busca: cada um entra aqui com o texto pronto, e você pode reescrever a dose, a quantidade e o modo de usar. Também dá para escrever um item do zero.</span>
              </div>
            ) : null}

            {itens.map((it, i) => (
              <CartaoItem key={it.uid} it={it} n={i + 1} total={itens.length} onMudar={mudar} onMover={(d) => setItens((v) => mover(v, i, d))} onRemover={() => setItens((v) => v.filter((y) => y.uid !== it.uid))} />
            ))}

            <div className="nao-imprimir" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="botao botao-secundario" style={{ flex: 1 }} onClick={() => setItens((v) => [...v, itemLivre()])}>+ Escrever item</button>
              {itens.length ? <button className="botao botao-discreto" onClick={() => { if (window.confirm('Apagar todos os itens e orientações da receita?')) { setItens([]); setOrientacoes('') } }}>Limpar receita</button> : null}
            </div>

            <label className="cartao orientacoes-receita" style={{ gap: 6 }}>
              <span className="nao-imprimir">Orientações gerais (opcional)</span>
              <span className="so-impressao">Orientações</span>
              <TextoAuto valor={orientacoes} rotulo="Orientações gerais" placeholder="Ex.: retorno em 30 dias com exames; procurar a UPA se…" onChange={setOrientacoes} />
            </label>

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
              <button className="botao botao-secundario" style={{ flex: 1 }} onClick={copiar} disabled={!texto} aria-live="polite">{copiado ? 'Copiado!' : 'Copiar texto'}</button>
              <button className="botao botao-primario" style={{ flex: 1.3 }} onClick={() => window.print()} disabled={!texto}>Imprimir ilustrada</button>
            </div>
            </div>
            </div>
          </>
        ) : (
          <Enfermaria />
        )}
      </main>
    </>
  )
}
