import { useMemo, useState } from 'react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { flashcards } from '../data/flashcards'
import { questoes, TEMAS } from '../data/questoes'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeCheck, IconeVoltar } from '../components/Icones'
import { apagar, novoId, salvar } from '../lib/armazenamento'
import { ROTULOS_RESPOSTA, estadoInicial, estaPendente, hojeISO, responder, type EstadoCartao, type Resposta } from '../lib/srs'
import { detectarIdentificadores } from '../lib/privacidade'
import { useColecao } from '../lib/useDados'

const RODIZIOS = ['Clínica', 'Cirurgia', 'Pediatria', 'GO', 'MFC / APS', 'Saúde mental', 'Urgência']
const NOVOS_POR_DIA = 10

export type CartaoUsuario = { pergunta: string; resposta: string; tema: string; casoId?: string }
export type EntradaLogbook = { data: string; rodizio: string; tipo: 'Caso' | 'Procedimento'; titulo: string; aprendizado: string; supervisionado: boolean }
type RespostaQuestao = { questaoId: string; tema: string; acertou: boolean; em: string }

type CartaoBaralho = { id: string; tema: string; pergunta: string; resposta: string; referencia?: string; proprio: boolean }

/** Cartões do app + cartões criados pelo usuário, com o estado de revisão de cada um. */
export function useBaralho() {
  const meus = useColecao<CartaoUsuario>('cartoes')
  const revisoes = useColecao<EstadoCartao>('revisoes')
  return useMemo(() => {
    const hoje = hojeISO()
    const estados = new Map(revisoes.map((r) => [r.id, r.dados]))
    const todos: CartaoBaralho[] = [
      ...flashcards.map((f) => ({ id: `base:${f.id}`, tema: f.tema, pergunta: f.pergunta, resposta: f.resposta, referencia: f.referencia, proprio: false })),
      ...meus.map((m) => ({ id: `u:${m.id}`, tema: m.dados.tema || 'Meus cartões', pergunta: m.dados.pergunta, resposta: m.dados.resposta, proprio: true })),
    ]
    const revistos = todos.filter((c) => estados.has(c.id) && estaPendente(estados.get(c.id), hoje))
    const novos = todos.filter((c) => !estados.has(c.id)).slice(0, NOVOS_POR_DIA)
    return { todos, fila: [...revistos, ...novos], estados, hoje }
  }, [meus, revisoes])
}

function Revisao() {
  const { todos, fila, estados, hoje } = useBaralho()
  const [virada, setVirada] = useState(false)
  const [nova, setNova] = useState({ pergunta: '', resposta: '', tema: '' })
  const card = fila[0]

  function avaliar(r: Resposta) {
    if (!card) return
    const atual = estados.get(card.id) ?? estadoInicial(hoje)
    salvar('revisoes', card.id, responder(atual, r, hoje))
    setVirada(false)
  }

  function criar() {
    if (!nova.pergunta.trim() || !nova.resposta.trim()) return
    salvar<CartaoUsuario>('cartoes', novoId(), { pergunta: nova.pergunta.trim(), resposta: nova.resposta.trim(), tema: nova.tema.trim() || 'Meus cartões' })
    setNova({ pergunta: '', resposta: '', tema: '' })
  }

  return (
    <>
      <div className="grade-3">
        <div className="cartao" style={{ background: '#1F4D3A', color: '#FAF6EE', padding: 12, gap: 2 }}>
          <div className="numero">{fila.length}</div><div style={{ fontSize: 12 }}>para hoje</div>
        </div>
        <div className="cartao" style={{ padding: 12, gap: 2 }}>
          <div className="numero">{estados.size}</div><div style={{ fontSize: 12, color: '#5E584D' }}>já estudados</div>
        </div>
        <div className="cartao" style={{ padding: 12, gap: 2 }}>
          <div className="numero">{todos.length}</div><div style={{ fontSize: 12, color: '#5E584D' }}>no baralho</div>
        </div>
      </div>

      {card ? (
        <article className="flash">
          <div style={{ fontSize: 12, fontWeight: 700, color: '#D7262E', letterSpacing: 1, textTransform: 'uppercase' }}>{card.tema}{card.proprio ? ' · meu cartão' : ''}</div>
          <h2>{card.pergunta}</h2>
          {virada ? (
            <>
              <div className="porque" style={{ fontSize: 14 }}>
                {card.resposta}
                {card.referencia ? <Fonte id={card.referencia} /> : null}
              </div>
              <div className="grade-2" style={{ gap: 8 }}>
                {ROTULOS_RESPOSTA.map((r, i) => (
                  <button key={r} className="botao" onClick={() => avaliar(i as Resposta)} style={i === 0 ? { border: '1px solid #D7262E', background: '#fff', color: '#A3141B' } : i === 2 ? { border: 0, background: '#1F4D3A', color: '#FAF6EE' } : { border: '1px solid #DCD3C2', background: '#fff', color: '#1A1A17' }}>{r}</button>
                ))}
              </div>
            </>
          ) : (
            <button className="botao botao-pequi" onClick={() => setVirada(true)}>Mostrar resposta</button>
          )}
        </article>
      ) : (
        <div className="aviso aviso-verde"><IconeCheck cor="#1F4D3A" /><div><b>Revisão do dia concluída.</b> Os próximos cartões aparecem nos dias certos para fixar a memória.</div></div>
      )}

      <details className="cartao" style={{ display: 'block' }}>
        <summary style={{ fontWeight: 700, cursor: 'pointer', minHeight: 32 }}>Criar meu cartão</summary>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 600, fontSize: 14 }}>Pergunta<textarea className="campo" value={nova.pergunta} onChange={(e) => setNova({ ...nova, pergunta: e.target.value })} /></label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 600, fontSize: 14 }}>Resposta<textarea className="campo" value={nova.resposta} onChange={(e) => setNova({ ...nova, resposta: e.target.value })} /></label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 600, fontSize: 14 }}>Tema<input className="campo" value={nova.tema} onChange={(e) => setNova({ ...nova, tema: e.target.value })} placeholder="Ex.: Nefrologia" /></label>
          <button className="botao botao-primario" onClick={criar}>Salvar cartão</button>
        </div>
      </details>
      <p style={{ margin: 0, fontSize: 12.5, color: '#5E584D' }}>Revisão espaçada: "Errei" volta hoje; "Bom" e "Fácil" espaçam cada vez mais. Até {NOVOS_POR_DIA} cartões novos por dia.</p>
    </>
  )
}

function Logbook() {
  const registros = useColecao<EntradaLogbook>('logbook')
  const [filtro, setFiltro] = useState('Todos')
  const vazio: EntradaLogbook = { data: hojeISO(), rodizio: 'Clínica', tipo: 'Caso', titulo: '', aprendizado: '', supervisionado: true }
  const [f, setF] = useState<EntradaLogbook>(vazio)
  const [cartao, setCartao] = useState({ pergunta: '', resposta: '' })
  const [confirmado, setConfirmado] = useState(false)
  const [aberto, setAberto] = useState(false)

  const achados = detectarIdentificadores(`${f.titulo}\n${f.aprendizado}\n${cartao.pergunta}\n${cartao.resposta}`)
  const podeSalvar = f.titulo.trim() && confirmado

  function salvarEntrada() {
    if (!podeSalvar) return
    const id = novoId()
    salvar<EntradaLogbook>('logbook', id, { ...f, titulo: f.titulo.trim(), aprendizado: f.aprendizado.trim() })
    if (cartao.pergunta.trim() && cartao.resposta.trim())
      salvar<CartaoUsuario>('cartoes', novoId(), { pergunta: cartao.pergunta.trim(), resposta: cartao.resposta.trim(), tema: f.rodizio, casoId: id })
    setF(vazio)
    setCartao({ pergunta: '', resposta: '' })
    setConfirmado(false)
    setAberto(false)
  }

  const lista = registros
    .filter((r) => filtro === 'Todos' || r.dados.rodizio === filtro)
    .sort((a, b) => (a.dados.data < b.dados.data ? 1 : -1))
  const casos = registros.filter((r) => r.dados.tipo === 'Caso').length

  return (
    <>
      <div className="grade-3">
        <div className="cartao" style={{ background: '#1F4D3A', color: '#FAF6EE', padding: 12, gap: 2 }}><div className="numero">{casos}</div><div style={{ fontSize: 12 }}>casos</div></div>
        <div className="cartao" style={{ padding: 12, gap: 2 }}><div className="numero">{registros.length - casos}</div><div style={{ fontSize: 12, color: '#5E584D' }}>procedimentos</div></div>
        <div className="cartao" style={{ padding: 12, gap: 2 }}><div className="numero">{new Set(registros.map((r) => r.dados.rodizio)).size}</div><div style={{ fontSize: 12, color: '#5E584D' }}>rodízios</div></div>
      </div>

      {!aberto ? (
        <button className="botao botao-primario" onClick={() => setAberto(true)}>+ Registrar caso ou procedimento</button>
      ) : (
        <section className="cartao" style={{ gap: 10 }}>
          <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Nunca registre nome, iniciais, data de nascimento, prontuário, leito, CPF ou telefone. Descreva o caso pelo que ele ensinou.</div></div>
          <div className="abas" role="tablist" aria-label="Tipo">
            {(['Caso', 'Procedimento'] as const).map((t) => <button key={t} role="tab" aria-selected={f.tipo === t} onClick={() => setF({ ...f, tipo: t })}>{t}</button>)}
          </div>
          <div className="grade-2">
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 600, fontSize: 13 }}>Data<input type="date" className="campo" value={f.data} onChange={(e) => setF({ ...f, data: e.target.value })} /></label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 600, fontSize: 13 }}>Rodízio
              <select className="campo" value={f.rodizio} onChange={(e) => setF({ ...f, rodizio: e.target.value })}>{RODIZIOS.map((r) => <option key={r}>{r}</option>)}</select>
            </label>
          </div>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 600, fontSize: 14 }}>{f.tipo === 'Caso' ? 'Diagnóstico ou tema do caso' : 'Procedimento'}<input className="campo" value={f.titulo} onChange={(e) => setF({ ...f, titulo: e.target.value })} placeholder={f.tipo === 'Caso' ? 'Ex.: CAD em adulto jovem' : 'Ex.: Paracentese diagnóstica'} /></label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontWeight: 600, fontSize: 14 }}>O que aprendi<textarea className="campo" value={f.aprendizado} onChange={(e) => setF({ ...f, aprendizado: e.target.value })} /></label>
          {f.tipo === 'Procedimento' ? (
            <label style={{ display: 'flex', gap: 10, alignItems: 'center', minHeight: 44, fontSize: 14, fontWeight: 600 }}><input type="checkbox" style={{ width: 22, height: 22 }} checked={f.supervisionado} onChange={(e) => setF({ ...f, supervisionado: e.target.checked })} /> Feito sob supervisão</label>
          ) : null}
          <div className="rotulo" style={{ marginTop: 4 }}>Virar cartão de revisão (opcional)</div>
          <input className="campo" placeholder="Pergunta" value={cartao.pergunta} onChange={(e) => setCartao({ ...cartao, pergunta: e.target.value })} />
          <input className="campo" placeholder="Resposta" value={cartao.resposta} onChange={(e) => setCartao({ ...cartao, resposta: e.target.value })} />
          {achados.length ? (
            <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="#A3141B" /><div><b>Pode identificar o paciente:</b> {achados.map((a) => `${a.tipo} ("${a.trecho}")`).join('; ')}. Remova antes de salvar.</div></div>
          ) : null}
          <label style={{ display: 'flex', gap: 10, alignItems: 'center', minHeight: 44, fontSize: 14 }}><input type="checkbox" style={{ width: 22, height: 22 }} checked={confirmado} onChange={(e) => setConfirmado(e.target.checked)} /> Revisei: este registro não identifica o paciente.</label>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="botao botao-secundario" style={{ flex: 1 }} onClick={() => setAberto(false)}>Cancelar</button>
            <button className="botao botao-primario" style={{ flex: 1.4, opacity: podeSalvar && !achados.length ? 1 : 0.5 }} disabled={!podeSalvar || achados.length > 0} onClick={salvarEntrada}>Salvar</button>
          </div>
        </section>
      )}

      <div className="chips">
        {['Todos', ...RODIZIOS].map((r) => <button key={r} className="chip" aria-pressed={filtro === r} onClick={() => setFiltro(r)}>{r}</button>)}
      </div>
      {lista.length ? (
        <div className="cartao" style={{ padding: '4px 16px', gap: 0 }}>
          {lista.map((r) => (
            <div key={r.id} className="lista-linha" style={{ flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <b style={{ fontSize: 14.5 }}>{r.dados.titulo}</b>
                <button className="botao-link" style={{ color: '#A3141B', fontSize: 13 }} onClick={() => apagar('logbook', r.id)}>Apagar</button>
              </div>
              <span style={{ fontSize: 12.5, color: '#5E584D' }}>{r.dados.tipo} · {r.dados.rodizio} · {r.dados.data.split('-').reverse().join('/')}{r.dados.tipo === 'Procedimento' ? (r.dados.supervisionado ? ' · supervisionado' : ' · sem supervisão') : ''}</span>
              {r.dados.aprendizado ? <span style={{ fontSize: 13.5, color: '#3D3A33' }}>{r.dados.aprendizado}</span> : null}
            </div>
          ))}
        </div>
      ) : (
        <div className="cartao" style={{ fontSize: 13.5, color: '#5E584D' }}>Nenhum registro{filtro !== 'Todos' ? ` em ${filtro}` : ''} ainda.</div>
      )}
    </>
  )
}

function Questoes() {
  const respostas = useColecao<RespostaQuestao>('respostas')
  const [tema, setTema] = useState('Todos')
  const [i, setI] = useState(0)
  const [escolha, setEscolha] = useState<number | null>(null)
  const pool = questoes.filter((q) => tema === 'Todos' || q.tema === tema)
  const q = pool[i % pool.length]
  const desempenho = TEMAS.map((t) => {
    const rs = respostas.filter((r) => r.dados.tema === t)
    return { tema: t, total: rs.length, acertos: rs.filter((r) => r.dados.acertou).length }
  }).filter((d) => d.total > 0)

  function responderQ(idx: number) {
    if (escolha !== null) return
    setEscolha(idx)
    salvar<RespostaQuestao>('respostas', novoId(), { questaoId: q.id, tema: q.tema, acertou: idx === q.correta, em: new Date().toISOString() })
  }

  return (
    <>
      <div className="chips">
        {['Todos', ...TEMAS].map((t) => <button key={t} className="chip" aria-pressed={tema === t} onClick={() => { setTema(t); setI(0); setEscolha(null) }}>{t}</button>)}
      </div>
      <article className="flash">
        <div style={{ fontSize: 12, fontWeight: 700, color: '#D7262E', letterSpacing: 1, textTransform: 'uppercase' }}>{q.tema} · {(i % pool.length) + 1}/{pool.length}</div>
        <h2 style={{ fontSize: 18 }}>{q.enunciado}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {q.alternativas.map((a, idx) => {
            const certo = escolha !== null && idx === q.correta
            const errado = escolha === idx && idx !== q.correta
            return (
              <button key={a} className="criterio" onClick={() => responderQ(idx)} aria-pressed={escolha === idx}
                style={certo ? { background: '#1F4D3A', color: '#FAF6EE', borderColor: '#1F4D3A' } : errado ? { background: '#FBE3E4', color: '#7A0F14', borderColor: '#D7262E' } : undefined}>
                <span className="letra">{'ABCD'[idx]}</span>
                <span style={{ flex: 1, fontSize: 14 }}>{a}</span>
              </button>
            )
          })}
        </div>
        {escolha !== null ? (
          <>
            <div className={`aviso ${escolha === q.correta ? 'aviso-verde' : 'aviso-vermelho'}`}>
              {escolha === q.correta ? <IconeCheck cor="#1F4D3A" /> : <IconeAlerta cor="#A3141B" />}
              <div><b>{escolha === q.correta ? 'Correto.' : `Resposta: ${'ABCD'[q.correta]}.`}</b> {q.comentario}</div>
            </div>
            <Fonte id={q.referencia} />
            <button className="botao botao-primario" onClick={() => { setI(i + 1); setEscolha(null) }}>Próxima questão</button>
          </>
        ) : null}
      </article>
      {desempenho.length ? (
        <section className="cartao" style={{ gap: 10 }}>
          <b style={{ fontSize: 15 }}>Desempenho por tema</b>
          {desempenho.map((d) => {
            const pct = Math.round((d.acertos / d.total) * 100)
            return (
              <div key={d.tema} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}><span>{d.tema}</span><b>{pct}% ({d.acertos}/{d.total})</b></div>
                <div style={{ height: 8, borderRadius: 4, background: '#EFE8DA' }}><div style={{ height: 8, borderRadius: 4, width: `${pct}%`, background: pct >= 70 ? '#1F4D3A' : pct >= 50 ? '#F2B21B' : '#D7262E' }} /></div>
              </div>
            )
          })}
        </section>
      ) : null}
    </>
  )
}

const ABAS = [
  { id: 'revisao', nome: 'Revisão' },
  { id: 'logbook', nome: 'Logbook' },
  { id: 'questoes', nome: 'Questões' },
]

export function Estudo() {
  const { aba = 'revisao' } = useParams()
  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Estudo</h1>
        <Link to="/conta" style={{ fontSize: 13, fontWeight: 700, color: '#1F4D3A', textDecoration: 'underline' }}>Conta</Link>
      </div>
      <main className="conteudo">
        <nav className="abas" aria-label="Seções do estudo">
          {ABAS.map((a) => (
            <NavLink key={a.id} to={`/estudo/${a.id}`} role="tab" aria-selected={aba === a.id} style={{ flex: 1, height: 40, borderRadius: 11, fontWeight: 700, display: 'grid', placeItems: 'center', ...(aba === a.id ? { background: '#fff', color: '#1A1A17', boxShadow: '0 1px 2px rgba(0,0,0,0.08)' } : { color: '#5E584D' }) }}>{a.nome}</NavLink>
          ))}
        </nav>
        {aba === 'logbook' ? <Logbook /> : aba === 'questoes' ? <Questoes /> : <Revisao />}
      </main>
    </>
  )
}
