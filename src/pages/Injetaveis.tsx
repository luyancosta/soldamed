import { useState, type ReactNode } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Fonte } from '../components/Fonte'
import { Campo, fmt, numMilhar } from '../components/Formulario'
import { IconeAlerta, IconeSeta, IconeVoltar } from '../components/Icones'
import { getInjetavel, GRUPOS_INJ, injetaveis, REFS_INJETAVEIS, type Injetavel } from '../data/injetaveis'
import { Y_NOMES } from '../data/compatY'
import { paresY, type RelacaoY } from '../lib/compatY'

const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

function Topo({ titulo, volta }: { titulo: string; volta: string }) {
  return (
    <div className="topo">
      <Link to={volta} className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
      <h1>{titulo}</h1>
    </div>
  )
}
const Abas = ({ ativa }: { ativa: 'preparo' | 'junto' }) => (
  <nav className="alternador" aria-label="Injetáveis">
    <Link to="/injetaveis" aria-current={ativa === 'preparo' ? 'page' : undefined}>Preparo</Link>
    <Link to="/injetaveis/junto" aria-current={ativa === 'junto' ? 'page' : undefined}>Pode correr junto?</Link>
  </nav>
)

function Lista() {
  const [q, setQ] = useState('')
  const f = normalizar(q.trim())
  const achados = injetaveis.filter((p) => !f || normalizar(`${p.nome} ${p.apelidos}`).includes(f))
  return (
    <>
      <Topo titulo="Injetáveis" volta="/" />
      <main className="conteudo">
        <Abas ativa="preparo" />
        <input className="campo" type="search" placeholder="Buscar: ceftriaxona, buscopan, fenergan…" aria-label="Buscar injetável" value={q} onChange={(e) => setQ(e.target.value)} />
        {GRUPOS_INJ.map((g) => {
          const itens = achados.filter((p) => p.grupo === g)
          return itens.length ? (
            <details key={g} className="grupo-recolhe" open={f ? true : undefined}>
              <summary>{g} <span className="texto-2">({itens.length})</span></summary>
              <div className="lista-compacta">
                {itens.map((p) => <Link key={p.id} to={`/injetaveis/${p.id}`}><span><b>{p.nome}</b></span><IconeSeta cor="var(--texto-2)" /></Link>)}
              </div>
            </details>
          ) : null
        })}
        {!achados.length ? <p className="texto-2">Nada com esse nome.</p> : null}
        <Link to="/plantao/drogas-bomba" className="link-lista">Noradrenalina, sedação e outras em bomba</Link>
        <Link to="/plantao/intubacao" className="link-lista">Remédios da intubação</Link>
        <p className="texto-2">Preparo para adulto. A marca do seu hospital pode ser diferente: na dúvida, vale a bula do frasco e a farmácia.</p>
        {REFS_INJETAVEIS.map((r) => <Fonte key={r} id={r} />)}
      </main>
    </>
  )
}

const comeca = (s: string, t: string) => s.toLowerCase().startsWith(t)
/** Verde quando a via é permitida, vermelho quando não é. */
function Via({ nome, texto }: { nome: string; texto: string }) {
  const nao = comeca(texto, 'não') || comeca(texto, 'nunca')
  const soSe = comeca(texto, 'só') || comeca(texto, 'evitar') || comeca(texto, 'fora da bula') || comeca(texto, 'prefira') || comeca(texto, 'possível')
  return (
    <div className={`via ${nao ? 'via-nao' : soSe ? 'via-cuidado' : 'via-sim'}`}>
      <b>{nome}</b>
      <span>{texto}</span>
    </div>
  )
}

function Volume({ p }: { p: Injetavel }) {
  const [dose, setDose] = useState('')
  if (!p.conc) return null
  const { valor, un, aprox } = p.conc
  const d = numMilhar(dose)
  const ml = d !== undefined && d > 0 ? d / valor : null
  return (
    <section className="cartao">
      <h2 className="secao-titulo">Volume a aspirar</h2>
      <Campo rotulo="Dose prescrita" valor={dose} onChange={setDose} unidade={un} />
      {ml !== null ? <div className="resultado r-baixo" aria-live="polite"><div className="resultado-valor">{aprox ? 'Cerca de ' : ''}{fmt(ml, ml < 1 ? 2 : 1)} mL</div></div> : null}
      <small className="texto-2">{p.reconstituir ? 'Depois de reconstituir na veia como está acima' : 'Do frasco ou ampola, sem diluir'}: {aprox ? 'cerca de ' : ''}{valor >= 1000 ? Math.round(valor).toLocaleString('pt-BR') : fmt(valor, 2)} {un} em cada mL.</small>
    </section>
  )
}

const Bloco = ({ titulo, children }: { titulo: string; children: ReactNode }) => <section className="cartao cartao-junto"><h2 className="secao-titulo">{titulo}</h2>{children}</section>

function Detalhe({ p }: { p: Injetavel }) {
  return (
    <>
      <Topo titulo={p.nome} volta="/injetaveis" />
      <main className="conteudo">
        <div className="duas-colunas">
          <div className="coluna">
            <Bloco titulo="Como vem"><p>{p.apresentacao}</p></Bloco>
            {p.reconstituir ? <Bloco titulo="Reconstituir o pó"><p>{p.reconstituir}</p></Bloco> : null}
            <Bloco titulo="Como aplicar">
              <Via nome="Direto na veia" texto={p.direto} />
              <Via nome="Diluído no soro" texto={p.infusao} />
              <Via nome="No músculo" texto={p.im} />
              {p.sc ? <Via nome="Embaixo da pele" texto={p.sc} /> : null}
            </Bloco>
          </div>
          <div className="coluna">
            <section className="aviso aviso-vermelho"><IconeAlerta cor="var(--vermelho-escuro)" /><div><h2 className="secao-titulo">Cuidado</h2><ul className="lista-limpa">{p.cuidado.map((c) => <li key={c}>{c}</li>)}</ul></div></section>
            <Volume key={p.id} p={p} />
            <Bloco titulo="Depois de pronto"><p>{p.validade}</p></Bloco>
            <div className="atalhos-texto">
              {p.y ? <Link to={`/injetaveis/junto?com=${p.y}`} className="botao botao-secundario">Pode correr junto com outro?</Link> : null}
              {p.veja ? <Link to={p.veja.rota} className="link-lista">Ver: {p.veja.nome}</Link> : null}
            </div>
            <p className="texto-2">Preparo para adulto. Aqui não tem a dose do tratamento. Marca diferente pode mudar o diluente: confira a bula do frasco.</p>
            {[...REFS_INJETAVEIS, ...(p.refs ?? [])].map((r) => <Fonte key={r} id={r} />)}
          </div>
        </div>
      </main>
    </>
  )
}

const RELACAO: Record<RelacaoY, { nome: string; classe: string }> = {
  incompativel: { nome: 'Não junta', classe: 'via-nao' },
  'sem-dado': { nome: 'Sem estudo: não juntar', classe: 'via-cuidado' },
  compativel: { nome: 'Pode', classe: 'via-sim' },
}
const LISTA_Y = Object.entries(Y_NOMES).sort((a, b) => a[1].localeCompare(b[1], 'pt-BR'))

function Junto() {
  const inicial = useSearchParams()[0].get('com')
  const [ids, setIds] = useState<string[]>(inicial && inicial in Y_NOMES ? [inicial] : [])
  const [q, setQ] = useState('')
  const f = normalizar(q.trim())
  const pares = paresY(ids)
  const alternar = (id: string) => { setIds(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]); setQ('') }
  const opcoes = LISTA_Y.filter(([id, nome]) => !ids.includes(id) && (!f || normalizar(nome).includes(f)))
  return (
    <>
      <Topo titulo="Pode correr junto?" volta="/injetaveis" />
      <main className="conteudo">
        <Abas ativa="junto" />
        <p className="texto-2">Escolha os remédios que vão se encontrar na mesma linha (conexão em Y).</p>
        {ids.length ? (
          <div className="escolhidos" aria-label="Escolhidos">
            {ids.map((id) => <button key={id} type="button" className="escolhido" onClick={() => alternar(id)} aria-label={`Tirar ${Y_NOMES[id]}`}>{Y_NOMES[id]} <span aria-hidden="true">×</span></button>)}
          </div>
        ) : null}
        <div aria-live="polite" className="lista-vias">
          {pares.map((p) => (
            <div key={p.a + p.b} className={`via ${RELACAO[p.r].classe}`}><b>{RELACAO[p.r].nome}</b><span>{Y_NOMES[p.a]} + {Y_NOMES[p.b]}</span></div>
          ))}
        </div>
        {ids.length === 1 ? <p className="texto-2">Escolha mais um.</p> : null}
        <input className="campo" type="search" placeholder="Buscar remédio" aria-label="Buscar remédio para juntar" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="escolhidos">
          {opcoes.map(([id, nome]) => <button key={id} type="button" className="escolher" onClick={() => alternar(id)}>{nome}</button>)}
        </div>
        {!opcoes.length ? <p className="texto-2">Este remédio não está na tabela. Sem dado, não junte.</p> : null}
        <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Vale só para o encontro na linha, não para misturar na mesma bolsa ou seringa. Depende também da concentração e do soro. Turvou ou mudou de cor: parar. Sempre lavar a linha entre um e outro.</div></div>
        <Fonte id="univasf-y-2019" />
      </main>
    </>
  )
}

export function Injetaveis() {
  const { id } = useParams()
  if (id === 'junto') return <Junto />
  const p = getInjetavel(id)
  return p ? <Detalhe p={p} /> : <Lista />
}
