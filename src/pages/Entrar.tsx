import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Cadastro } from '../components/Cadastro'
import { IconeAlerta } from '../components/Icones'
import { Marca } from '../components/Logo'
import { codigoCompleto, destinoSeguro, emailValido, ESPERA_REENVIO_S, limparCodigo, limparEmail } from '../lib/acesso'
import { carregarPerfil, confirmarCodigo, contaDisponivel, enviarCodigo, sair } from '../lib/sync'
import { useSync } from '../lib/useDados'

function Moldura({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <main className="entrar">
      <div className="entrar-cartao">
        <Marca />
        <h1>{titulo}</h1>
        {children}
      </div>
    </main>
  )
}

const Erro = ({ texto }: { texto: string | null }) => (texto ? <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div>{texto}</div></div> : null)

/** E-mail → código → (primeira vez) cadastro. Sem senha. */
export function Entrar({ destino }: { destino?: string }) {
  const [params] = useSearchParams()
  const voltar = destinoSeguro(destino ?? params.get('voltar'))
  const navegar = useNavigate()
  const sync = useSync()
  const [passo, setPasso] = useState<'email' | 'codigo'>('email')
  const [email, setEmail] = useState('')
  const [codigo, setCodigo] = useState('')
  const [erro, setErro] = useState<string | null>(null)
  const [ocupado, setOcupado] = useState(false)
  const [liberaEm, setLiberaEm] = useState(0)
  const [agora, setAgora] = useState(() => Date.now())
  const campoCodigo = useRef<HTMLInputElement>(null)
  const falta = Math.max(0, Math.ceil((liberaEm - agora) / 1000))

  useEffect(() => {
    if (passo !== 'codigo') return
    campoCodigo.current?.focus()
    const t = setInterval(() => setAgora(Date.now()), 500)
    return () => clearInterval(t)
  }, [passo])

  async function mandar() {
    if (!emailValido(email)) return setErro('Confira o e-mail: parece incompleto.')
    setErro(null)
    setOcupado(true)
    const r = await enviarCodigo(email)
    setOcupado(false)
    if (r) return setErro(r)
    setCodigo('')
    setAgora(Date.now())
    setLiberaEm(Date.now() + ESPERA_REENVIO_S * 1000)
    setPasso('codigo')
  }

  async function confirmar() {
    if (!codigoCompleto(codigo)) return setErro('O código tem 6 números.')
    setErro(null)
    setOcupado(true)
    const r = await confirmarCodigo(email, codigo)
    setOcupado(false)
    if (r) { setErro(r); campoCodigo.current?.select() }
  }

  if (!contaDisponivel)
    return (
      <Moldura titulo="Entrar">
        <p>A conta ainda não está ligada nesta versão do app.</p>
        <Link to="/" className="botao botao-secundario">Voltar ao app</Link>
      </Moldura>
    )

  if (sync.sessao) {
    if (sync.estadoPerfil === 'completo') return destino ? null : <Navigate to={voltar} replace />
    if (sync.estadoPerfil === 'falta')
      return (
        <Moldura titulo={sync.perfil ? 'Os termos mudaram' : 'Falta pouco'}>
          <p>{sync.perfil ? 'Confira seus dados e aceite a nova versão para continuar.' : <>Conta criada para <b>{sync.sessao.user.email}</b>.</>}</p>
          <Cadastro aoSalvar={() => navegar(voltar, { replace: true })} />
          <button type="button" className="botao-link" onClick={() => void sair()}>Usar outro e-mail</button>
        </Moldura>
      )
    return (
      <Moldura titulo="Entrando…">
        {sync.estadoPerfil === 'erro' ? (
          <>
            <p>Você entrou, mas não consegui ler o seu cadastro agora.</p>
            <button className="botao botao-primario" onClick={() => void carregarPerfil()}>Tentar de novo</button>
            <Link to={voltar} className="botao botao-secundario">Continuar assim mesmo</Link>
          </>
        ) : <p role="status">Só um instante.</p>}
      </Moldura>
    )
  }

  if (passo === 'email')
    return (
      <Moldura titulo="Entrar ou criar conta">
        <p>Digite seu e-mail e receba um código de 6 números. Não tem senha. Se for a primeira vez, a conta é criada na hora.</p>
        <form className="entrar-form" onSubmit={(e) => { e.preventDefault(); void mandar() }} noValidate>
          <label>E-mail
            <input type="email" className="campo" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck={false} />
          </label>
          <Erro texto={erro} />
          <button className="botao botao-primario" disabled={ocupado}>{ocupado ? 'Enviando…' : 'Receber código'}</button>
        </form>
        <small><Link to="/termos">Termos de uso</Link> · <Link to="/privacidade">Privacidade</Link></small>
      </Moldura>
    )

  return (
    <Moldura titulo="Digite o código">
      <p>Mandamos para <b>{limparEmail(email)}</b>. Se não achar, olhe a caixa de spam.</p>
      <form className="entrar-form" onSubmit={(e) => { e.preventDefault(); void confirmar() }} noValidate>
        <label>Código
          <input ref={campoCodigo} className="campo entrar-codigo" value={codigo} onChange={(e) => setCodigo(limparCodigo(e.target.value))} inputMode="numeric" autoComplete="one-time-code" aria-label="Código de 6 números" />
        </label>
        <Erro texto={erro} />
        <button className="botao botao-primario" disabled={ocupado}>{ocupado ? 'Conferindo…' : 'Entrar'}</button>
      </form>
      <div className="entrar-opcoes">
        <button type="button" className="botao-link" disabled={falta > 0 || ocupado} onClick={() => void mandar()}>{falta > 0 ? `Pedir outro em ${falta} s` : 'Pedir outro código'}</button>
        <button type="button" className="botao-link" onClick={() => { setPasso('email'); setErro(null) }}>Trocar o e-mail</button>
      </div>
      <small>O código vale por pouco tempo e só uma vez. Não passe para ninguém.</small>
    </Moldura>
  )
}
