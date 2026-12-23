import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { buscarCid, capituloDe, carregarCid, cidPronta, definirComuns, ehExtra, pareceCodigo } from '../lib/cid'
import { CID_CONDICOES, CID11_VERSAO, cid11PorCid10 } from '../data/cidCondicoes'
import { getCondicao } from '../data/condicoes'
import { IconeAlerta, IconeBusca } from '../components/Icones'

definirComuns(Object.values(CID_CONDICOES).flatMap((c) => c.cid10))

export function BotaoCopiar({ texto, rotulo }: { texto: string; rotulo?: string }) {
  const [ok, setOk] = useState(false)
  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
      setOk(true)
      setTimeout(() => setOk(false), 1500)
    } catch {
      /* sem área de transferência: o código continua visível */
    }
  }
  return (
    <button type="button" className="botao-link" onClick={copiar} aria-label={`Copiar ${rotulo ?? texto}`} style={{ fontSize: 'var(--fs-xs)', whiteSpace: 'nowrap' }}>
      {ok ? 'Copiado' : 'Copiar'}
    </button>
  )
}

function Resultados({ q }: { q: string }) {
  const lista = buscarCid(q)
  if (!q.trim()) return null
  return (
    <section aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className="rotulo">{lista.length ? `${lista.length}${lista.length === 40 ? '+' : ''} código(s) na CID-10` : 'Nada encontrado na CID-10'}</div>
      {!lista.length && !pareceCodigo(q) ? <p style={{ margin: 0, fontSize: 'var(--fs-sm)' }}>Tente outra palavra (ex.: "pneumonia", "ITU", "diarreia") ou o código (ex.: J18).</p> : null}
      {lista.map((i) => {
        const c11 = cid11PorCid10(i.codigo)
        return (
          <div key={i.codigo} className="cartao" style={{ padding: '10px 14px', gap: 4 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <b style={{ fontFamily: 'var(--display)', fontSize: 17, minWidth: 58 }}>{i.codigo}</b>
              <span style={{ flex: 1, fontSize: 14.5, fontWeight: i.categoria ? 700 : 500 }}>{i.descricao}</span>
              <BotaoCopiar texto={`${i.codigo} – ${i.descricao}`} rotulo={i.codigo} />
            </div>
            <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--texto-2)' }}>
              {capituloDe(i.codigo)}
              {ehExtra(i.codigo) ? ' · atualização da OMS adotada pelo Ministério da Saúde' : ''}
            </span>
            {c11.length ? (
              <span style={{ fontSize: 'var(--fs-xs)' }}>
                <b>CID-11:</b> {c11.map((c) => `${c.codigo} ${c.titulo}`).join(' · ')}
              </span>
            ) : null}
          </div>
        )
      })}
    </section>
  )
}

function DoApp() {
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className="rotulo">Doenças do app: CID-10 e CID-11</div>
      <div className="grade-cartoes">
        {Object.entries(CID_CONDICOES).map(([id, c]) => {
          const cond = getCondicao(id)
          if (!cond) return null
          return (
            <div key={id} className="cartao" style={{ padding: '10px 14px', gap: 4 }}>
              <Link to={`/doencas/${id}`} className="link-lista">{cond.nome}</Link>
              <span style={{ fontSize: 'var(--fs-sm)' }}><b>CID-10:</b> {c.cid10.join(', ')}</span>
              <span style={{ fontSize: 'var(--fs-sm)' }}><b>CID-11:</b> {c.cid11.length ? c.cid11.map((x) => x.codigo).join(', ') : '–'}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function Cid() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const [pronto, setPronto] = useState(cidPronta())
  const [erro, setErro] = useState(false)
  useEffect(() => {
    if (!pronto) carregarCid().then(() => setPronto(true)).catch(() => setErro(true))
  }, [pronto])
  return (
    <>
      <div className="topo"><h1>CID-10 e CID-11</h1></div>
      <main className="conteudo">
        <div className="aviso aviso-verde">
          <IconeAlerta cor="var(--verde)" />
          <div>
            No SUS vale a <b>CID-10</b> (tabela do DATASUS). A <b>CID-11</b> começa a ser adotada a partir de janeiro de 2027, aos poucos: por isso as doenças do app mostram as duas.
          </div>
        </div>
        <label className="busca" style={{ background: 'var(--papel-2, #fff)' }}>
          <IconeBusca cor="var(--texto-3)" />
          <input
            type="search"
            placeholder="Código (J18) ou palavras (pneumonia)"
            aria-label="Buscar na CID-10"
            value={q}
            onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {}, { replace: true })}
          />
        </label>
        {erro ? <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Não consegui carregar a tabela. Abra o app com internet uma vez para ela ficar disponível sem conexão.</div></div> : null}
        {pronto ? <Resultados q={q} /> : !erro ? <p role="status" style={{ margin: 0 }}>Carregando a tabela da CID-10…</p> : null}
        {!q.trim() ? <DoApp /> : null}
        <div className="cartao" style={{ fontSize: 'var(--fs-xs)', lineHeight: 1.5, gap: 4, color: 'var(--texto-2)' }}>
          <div>CID-10: tabela do Ministério da Saúde/DATASUS (revisão 2008), com os códigos de COVID-19 da OMS adotados pelo Ministério.</div>
          <div>CID-11: {CID11_VERSAO}, só para as doenças com resumo no app. Para outras, consulte o navegador oficial da OMS: <a href="https://icd.who.int/browse/2026-01/mms/pt" target="_blank" rel="noreferrer">icd.who.int</a>.</div>
          <div>Conferir sempre o código com o quadro clínico; o app não substitui a codificação oficial do serviço.</div>
        </div>
      </main>
    </>
  )
}

/** Bloco com os CIDs de uma doença (página da doença). */
export function CidDaDoenca({ id }: { id: string }) {
  const c = CID_CONDICOES[id]
  const [pronto, setPronto] = useState(cidPronta())
  useEffect(() => {
    if (c && !pronto) carregarCid().then(() => setPronto(true)).catch(() => undefined)
  }, [c, pronto])
  if (!c) return null
  return <CidBloco c={c} pronto={pronto} />
}

function CidBloco({ c, pronto }: { c: (typeof CID_CONDICOES)[string]; pronto: boolean }) {
  const desc = (codigo: string) => (pronto ? buscarCid(codigo, 1).find((i) => i.codigo === codigo)?.descricao : undefined)
  return (
    <section className="cartao" style={{ gap: 6 }}>
      <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>CID</h2>
      {c.cid10.map((k) => (
        <div key={k} style={{ display: 'flex', gap: 10, alignItems: 'baseline', fontSize: 14 }}>
          <span style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, color: 'var(--texto-2)', minWidth: 48 }}>CID-10</span>
          <b style={{ minWidth: 52 }}>{k}</b>
          <span style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>{desc(k) ?? ''}</span>
          <BotaoCopiar texto={desc(k) ? `${k} – ${desc(k)}` : k} rotulo={k} />
        </div>
      ))}
      {c.cid11.map((x) => (
        <div key={x.codigo} style={{ display: 'flex', gap: 10, alignItems: 'baseline', fontSize: 14 }}>
          <span style={{ fontSize: 'var(--fs-xs)', fontWeight: 700, color: 'var(--texto-2)', minWidth: 48 }}>CID-11</span>
          <b style={{ minWidth: 52 }}>{x.codigo}</b>
          <span style={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere' }}>{x.titulo}</span>
          <BotaoCopiar texto={`${x.codigo} – ${x.titulo}`} rotulo={x.codigo} />
        </div>
      ))}
      {c.nota ? <small style={{ color: 'var(--texto-2)' }}>{c.nota}</small> : null}
      <Link to="/cid" className="botao-link">Buscar outro CID →</Link>
    </section>
  )
}
