import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { Fonte } from '../components/Fonte'
import { buscarPergunta } from '../lib/busca'
import { IconeAlerta, IconeVoltar } from '../components/Icones'
import { blocosDaResposta, LIMITE_PERGUNTA, perguntarIa, type RespostaIa } from '../lib/ia'
import { detectarIdentificadores } from '../lib/privacidade'
import { contaDisponivel } from '../lib/sync'
import { useSync } from '../lib/useDados'

/** O CFM manda registrar o uso de IA. O texto só afirma o que a pessoa marcar. */
function RegistroIa() {
  const [conferi, setConferi] = useState(false)
  const [informei, setInformei] = useState(false)
  const [copiado, setCopiado] = useState(false)
  async function copiar() {
    const agora = new Date()
    const texto = `Usada ferramenta de inteligência artificial (Plantão + Fácil) como apoio à decisão médica em ${agora.toLocaleDateString('pt-BR')}, às ${agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}.${conferi ? ' Conteúdo conferido nas fontes citadas.' : ''}${informei ? ' Paciente ou responsável informado sobre o uso.' : ''} A decisão é do médico assistente.`
    try { await navigator.clipboard.writeText(texto); setCopiado(true); setTimeout(() => setCopiado(false), 2000) } catch { setCopiado(false) }
  }
  return (
    <details className="cartao" style={{ display: 'block' }}>
      <summary style={{ fontWeight: 700 }}>Usou a resposta num atendimento? Registre no prontuário</summary>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
        <span style={{ fontSize: 'var(--fs-sm)' }}>Desde agosto de 2026, o CFM manda anotar no prontuário o uso de IA como apoio à decisão e avisar o paciente quando esse apoio for relevante.</span>
        <label className="entrar-aceite"><input type="checkbox" checked={conferi} onChange={(e) => setConferi(e.target.checked)} /><span>Conferi nas fontes</span></label>
        <label className="entrar-aceite"><input type="checkbox" checked={informei} onChange={(e) => setInformei(e.target.checked)} /><span>Avisei o paciente ou o responsável</span></label>
        <button type="button" className="botao botao-secundario" style={{ alignSelf: 'flex-start' }} onClick={copiar} aria-live="polite">{copiado ? 'Copiado!' : 'Copiar registro'}</button>
        <Fonte id="cfm-2454-2026" />
      </div>
    </details>
  )
}

export function Perguntar() {
  const [params] = useSearchParams()
  const trazida = useLocation().state as { pergunta?: string; enviar?: boolean } | null
  const sync = useSync()
  const [pergunta, setPergunta] = useState(trazida?.pergunta ?? params.get('q') ?? '')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [r, setR] = useState<RespostaIa | null>(null)
  const achados = detectarIdentificadores(pergunta)
  const logado = Boolean(sync.sessao)
  const valida = pergunta.trim().length >= 3 && pergunta.length <= LIMITE_PERGUNTA && !achados.length

  const noApp = useMemo(() => buscarPergunta(pergunta), [pergunta])
  // Veio da página inicial com "Perguntar": envia assim que a conta estiver pronta, uma vez só.
  const auto = useRef(Boolean(trazida?.enviar))
  useEffect(() => {
    if (!auto.current || !logado || !valida) return
    auto.current = false
    void enviar()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [logado, valida])

  async function enviar(e?: React.FormEvent) {
    e?.preventDefault()
    if (!valida || carregando) return
    setCarregando(true)
    setErro(null)
    setR(null)
    const res = await perguntarIa(pergunta)
    setCarregando(false)
    if (res.ok) setR(res.dados)
    else setErro(res.erro)
  }

  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Pergunte à IA</h1>
      </div>
      <main className="conteudo">
        <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>A IA responde só com o conteúdo do app, que cita as diretrizes brasileiras, e mostra de onde tirou cada parte. Mesmo assim pode errar: confira na tela e na fonte. Nada substitui a avaliação médica.</div></div>

        {!contaDisponivel ? (
          <div className="cartao">A busca com IA precisa do servidor do app, que não está configurado aqui.</div>
        ) : !logado ? (
          <div className="cartao" style={{ gap: 10 }}>
            {pergunta.trim() ? <span className="ia-pergunta">“{pergunta.trim()}”</span> : null}
            <b>Entre na sua conta para a IA responder</b>
            <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-2)' }}>A conta é grátis e serve para limitar o uso a 20 perguntas por dia por pessoa.</span>
            <Link to="/entrar?voltar=/perguntar" className="botao botao-primario" style={{ alignSelf: 'flex-start' }}>Entrar ou criar conta</Link>
          </div>
        ) : (
          <form className="cartao" style={{ gap: 10 }} onSubmit={enviar}>
            <label className="anamnese-campo" htmlFor="pergunta-ia">Sua pergunta</label>
            <textarea id="pergunta-ia" className="anamnese-texto" rows={3} maxLength={LIMITE_PERGUNTA} value={pergunta} onChange={(e) => setPergunta(e.target.value)} placeholder="Ex.: qual a dose de amoxicilina na otite média da criança?" />
            <span className="anamnese-dica">Não escreva nome, iniciais, prontuário ou outro dado de paciente. A pergunta vai para a empresa da IA (Anthropic) só para gerar a resposta e não fica salva no app. {pergunta.length}/{LIMITE_PERGUNTA}</span>
            {achados.length ? (
              <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Parece haver dado que identifica alguém ({achados.map((a) => a.tipo).join(', ')}). Apague para poder enviar.</div></div>
            ) : null}
            <button type="submit" className="botao botao-primario" disabled={!valida || carregando} style={{ alignSelf: 'flex-start' }}>{carregando ? 'Procurando…' : 'Perguntar'}</button>
          </form>
        )}

        <section aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {erro ? <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div>{erro}</div></div> : null}
          {r ? (
            <>
              <div className="cartao ia-resposta">
                {blocosDaResposta(r.resposta).map((b, i) =>
                  b.tipo === 'p' ? <p key={i}>{b.texto}</p> : <ul key={i}>{b.itens.map((t, j) => <li key={j}>{t}</li>)}</ul>,
                )}
                {typeof r.restantes === 'number' ? <span className="anamnese-dica">Perguntas restantes hoje: {r.restantes}</span> : null}
              </div>
              {r.fontes.length ? (
                <div className="cartao" style={{ gap: 10 }}>
                  <div className="rotulo">Trechos usados</div>
                  <ol className="ia-fontes">
                    {r.fontes.map((f) => (
                      <li key={f.n} value={f.n}>
                        {f.rota ? <Link to={f.rota} className="botao-link">{f.titulo}</Link> : f.url ? <a href={f.url} target="_blank" rel="noreferrer" className="botao-link">{f.titulo}</a> : <span>{f.titulo}</span>}
                        {f.onde?.length ? (
                          <span className="ia-onde">No app: {f.onde.map((o, k) => <span key={o.r}>{k ? ' · ' : ''}<Link to={o.r} className="botao-link">{o.n}</Link></span>)}</span>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
              <RegistroIa />
            </>
          ) : null}
        </section>

        {noApp.length ? (
          <section style={{ display: 'flex', flexDirection: 'column', gap: 8 }} aria-label="No app sobre isso">
            <div className="rotulo">No app sobre isso</div>
            {noApp.map((x) => (
              <Link key={x.tipo + x.titulo} to={x.rota} className="cartao" style={{ padding: '12px 16px', gap: 2 }}>
                <b style={{ fontSize: 15 }}>{x.titulo}</b>
                <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--texto-2)' }}>{x.tipo}</span>
              </Link>
            ))}
          </section>
        ) : null}
      </main>
    </>
  )
}
