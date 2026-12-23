import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { IconeBusca, IconeVoltar } from '../components/Icones'
import { condicoes } from '../data/condicoes'
import { formatarData, precisaRevisar, referencias, PRAZO_REVISAO_DIAS, type Referencia } from '../lib/referencias'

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
  'Hematologia',
  'Reumatologia',
  'Dermatologia',
  'Urgência',
  'Pediatria',
  'Ginecologia e obstetrícia',
  'Cirurgia',
]

const sem = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

/** Doenças do app que citam esta referência. */
export const usosDaReferencia = (id: string) => condicoes.filter((c) => c.referencias.includes(id))

function ItemDiretriz({ r }: { r: Referencia }) {
  const usos = usosDaReferencia(r.id)
  const rever = precisaRevisar(r)
  return (
    <article className="diretriz">
      <div className="diretriz-cabeca">
        <h3 className="diretriz-titulo">{r.titulo}</h3>
        <span className={`selo ${rever ? 'selo-conferir' : 'selo-ok'}`}>{rever ? 'Conferir' : 'Em dia'}</span>
      </div>
      <div className="diretriz-meta">
        {r.orgao}{r.ano > 0 ? ` · ${r.ano}` : ''} · conferida em {formatarData(r.verificadoEm)}
      </div>
      {r.citacao ? <div className="diretriz-meta">{r.citacao}</div> : null}
      {r.pendente ? (
        <details className="diretriz-pendente">
          <summary>O que falta conferir</summary>
          <p>{r.pendente}</p>
        </details>
      ) : null}
      {usos.length ? (
        <div className="diretriz-usos">
          <span>Usada em:</span>
          {usos.map((c) => (
            <Link key={c.id} to={`/doencas/${c.id}`} className="chip chip-pequeno">{c.nome}</Link>
          ))}
        </div>
      ) : null}
      <a href={r.url} target="_blank" rel="noreferrer" className="botao botao-secundario diretriz-abrir">
        Abrir documento oficial ↗<span className="sr-only"> (abre em nova aba)</span>
      </a>
    </article>
  )
}

export function Diretrizes() {
  const [params, setParams] = useSearchParams()
  const area = params.get('area') ?? 'Todas'
  const q = params.get('q') ?? ''
  const [soConferir, setSoConferir] = useState(false)
  const todas = useMemo(() => referencias.filter((r) => r.area), [])
  const contagem = useMemo(() => new Map(AREAS.map((a) => [a, todas.filter((r) => r.area === a).length])), [todas])
  const aConferir = todas.filter((r) => precisaRevisar(r)).length

  const mudar = (chave: string, valor: string) => {
    const n = new URLSearchParams(params)
    if (!valor || valor === 'Todas') n.delete(chave)
    else n.set(chave, valor)
    setParams(n, { replace: true })
  }

  const termo = sem(q.trim())
  const filtradas = todas.filter((r) => {
    if (area !== 'Todas' && r.area !== area) return false
    if (soConferir && !precisaRevisar(r)) return false
    if (!termo) return true
    const doencas = usosDaReferencia(r.id).map((c) => c.nome).join(' ')
    return sem(`${r.titulo} ${r.orgao} ${r.ano} ${r.citacao} ${r.area} ${doencas}`).includes(termo)
  })
  const grupos = AREAS.map((a) => ({ area: a, lista: filtradas.filter((r) => r.area === a).sort((x, y) => y.ano - x.ano || x.titulo.localeCompare(y.titulo)) })).filter((g) => g.lista.length)

  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Diretrizes</h1>
      </div>
      <main className="conteudo">
        <p className="leitura" style={{ margin: 0, fontSize: 'var(--fs-sm)', lineHeight: 1.5, color: 'var(--texto-corpo)' }}>
          Diretrizes, PCDTs e protocolos brasileiros usados no app, com link para o documento oficial e as doenças em que cada um aparece.
          Cada documento mostra a data da última conferência; passa para "Conferir" depois de {PRAZO_REVISAO_DIAS} dias ou quando há algo pendente.
        </p>

        <div className="grade-3 resumo-diretrizes" aria-label="Resumo">
          <div className="cartao estatistica"><div className="numero">{todas.length}</div><span>documentos</span></div>
          <div className="cartao estatistica"><div className="numero">{[...contagem.values()].filter(Boolean).length}</div><span>áreas</span></div>
          <button type="button" className="cartao estatistica estatistica-botao" aria-pressed={soConferir} onClick={() => setSoConferir(!soConferir)}>
            <div className="numero">{aConferir}</div><span>{soConferir ? 'mostrando só estes' : 'para conferir'}</span>
          </button>
        </div>

        <label className="busca">
          <IconeBusca cor="var(--texto-3)" />
          <input type="search" placeholder="Buscar por doença, órgão, ano ou título…" aria-label="Buscar diretriz" value={q} onChange={(e) => mudar('q', e.target.value)} />
        </label>

        <div className="chips filtro-areas" role="group" aria-label="Filtrar por área">
          {['Todas', ...AREAS.filter((a) => contagem.get(a))].map((a) => (
            <button key={a} className="chip" aria-pressed={area === a} onClick={() => mudar('area', a)}>
              {a} <span className="chip-contagem">{a === 'Todas' ? todas.length : contagem.get(a)}</span>
            </button>
          ))}
        </div>

        <div aria-live="polite" className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>
          {filtradas.length} {filtradas.length === 1 ? 'documento' : 'documentos'}{soConferir ? ' para conferir' : ''}{area !== 'Todas' ? ` em ${area}` : ''}{termo ? ` para “${q.trim()}”` : ''}
        </div>

        {grupos.length ? (
          grupos.map((g) => (
            <section key={g.area} className="grupo-diretrizes" aria-labelledby={`area-${sem(g.area).replace(/\W+/g, '-')}`}>
              <h2 id={`area-${sem(g.area).replace(/\W+/g, '-')}`} className="secao-titulo">{g.area} <span className="texto-2">· {g.lista.length}</span></h2>
              <div className="lista-diretrizes">
                {g.lista.map((r) => <ItemDiretriz key={r.id} r={r} />)}
              </div>
            </section>
          ))
        ) : (
          <div className="cartao" style={{ alignItems: 'center', textAlign: 'center' }}>
            <b>Nenhuma diretriz encontrada</b>
            <span className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>Tente outro termo ou volte para “Todas”.</span>
            <button className="botao botao-secundario" onClick={() => { setSoConferir(false); setParams(new URLSearchParams(), { replace: true }) }}>Limpar filtros</button>
          </div>
        )}

        <Link to="/referencias" className="link-toque" style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-2)', alignSelf: 'center' }}>Ver todas as referências do app (incluindo artigos e bulas)</Link>
      </main>
    </>
  )
}
