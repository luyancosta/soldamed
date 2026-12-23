import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { IconeAlerta, IconeVoltar } from '../components/Icones'
import { blocosDaResposta, LIMITE_PERGUNTA, perguntarIa, type RespostaIa } from '../lib/ia'
import { detectarIdentificadores } from '../lib/privacidade'
import { contaDisponivel } from '../lib/sync'
import { useSync } from '../lib/useDados'

export function Perguntar() {
  const [params] = useSearchParams()
  const sync = useSync()
  const [pergunta, setPergunta] = useState(params.get('q') ?? '')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [r, setR] = useState<RespostaIa | null>(null)
  const achados = detectarIdentificadores(pergunta)
  const logado = Boolean(sync.sessao)
  const valida = pergunta.trim().length >= 3 && pergunta.length <= LIMITE_PERGUNTA && !achados.length

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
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
        <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>A IA responde só com o conteúdo do app, que cita as diretrizes brasileiras, e mostra de onde tirou cada parte. Mesmo assim pode errar: confira na tela e na fonte. Nada substitui a avaliação médica.</div></div>

        {!contaDisponivel ? (
          <div className="cartao">A busca com IA precisa do servidor do app, que não está configurado aqui.</div>
        ) : !logado ? (
          <div className="cartao" style={{ gap: 10 }}>
            <b>Entre na sua conta para usar</b>
            <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-2)' }}>A conta é grátis e serve para limitar o uso a 20 perguntas por dia por pessoa.</span>
            <Link to="/entrar?voltar=/perguntar" className="botao botao-primario" style={{ alignSelf: 'flex-start' }}>Entrar ou criar conta</Link>
          </div>
        ) : (
          <form className="cartao" style={{ gap: 10 }} onSubmit={enviar}>
            <label className="anamnese-campo" htmlFor="pergunta-ia">Sua pergunta</label>
            <textarea id="pergunta-ia" className="anamnese-texto" rows={3} maxLength={LIMITE_PERGUNTA} value={pergunta} onChange={(e) => setPergunta(e.target.value)} placeholder="Ex.: qual a dose de amoxicilina na otite média da criança?" />
            <span className="anamnese-dica">Não escreva nome, iniciais, prontuário ou outro dado de paciente. A pergunta vai para a empresa da IA (Anthropic) só para gerar a resposta e não fica salva no app. {pergunta.length}/{LIMITE_PERGUNTA}</span>
            {achados.length ? (
              <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="#A3141B" /><div>Parece haver dado que identifica alguém ({achados.map((a) => a.tipo).join(', ')}). Apague para poder enviar.</div></div>
            ) : null}
            <button type="submit" className="botao botao-primario" disabled={!valida || carregando} style={{ alignSelf: 'flex-start' }}>{carregando ? 'Procurando…' : 'Perguntar'}</button>
          </form>
        )}

        <section aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {erro ? <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="#A3141B" /><div>{erro}</div></div> : null}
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
            </>
          ) : null}
        </section>
      </main>
    </>
  )
}
