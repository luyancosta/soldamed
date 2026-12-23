import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PAPEIS, type Papel } from '../lib/acesso'
import { salvarPerfil } from '../lib/sync'
import { useSync } from '../lib/useDados'
import { IconeAlerta } from './Icones'

/** Nome, o que a pessoa é e o aceite dos termos. Serve para o primeiro acesso e para mudar depois. */
export function Cadastro({ aoSalvar, botao = 'Começar' }: { aoSalvar: () => void; botao?: string }) {
  const { perfil } = useSync()
  const [nome, setNome] = useState(perfil?.nome ?? '')
  const [papel, setPapel] = useState<Papel | null>(perfil?.papel ?? null)
  const [aceite, setAceite] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  const [salvando, setSalvando] = useState(false)

  async function salvar(e: React.FormEvent) {
    e.preventDefault()
    if (nome.trim().length < 2) return setErro('Escreva como quer ser chamado.')
    if (!papel) return setErro('Escolha uma das opções: estudante, interno, residente ou médico.')
    if (!aceite) return setErro('Para usar o app, é preciso ter 18 anos ou mais e aceitar os termos.')
    setErro(null)
    setSalvando(true)
    const r = await salvarPerfil({ nome, papel })
    setSalvando(false)
    if (r) return setErro(r)
    aoSalvar()
  }

  return (
    <form className="entrar-form" onSubmit={(e) => void salvar(e)} noValidate>
      <label>Como quer ser chamado
        <input className="campo" value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="given-name" maxLength={80} />
      </label>
      <fieldset className="entrar-papeis">
        <legend>Você é</legend>
        <div className="chips">
          {PAPEIS.map((p) => <button key={p.id} type="button" className="chip" aria-pressed={papel === p.id} onClick={() => setPapel(p.id)}>{p.nome}</button>)}
        </div>
      </fieldset>
      <label className="entrar-aceite">
        <input type="checkbox" checked={aceite} onChange={(e) => setAceite(e.target.checked)} />
        <span>Tenho 18 anos ou mais, sou estudante de medicina ou médico, e aceito os <Link to="/termos" target="_blank">Termos de uso</Link> e a <Link to="/privacidade" target="_blank">Política de privacidade</Link>.</span>
      </label>
      {erro ? <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div>{erro}</div></div> : null}
      <button className="botao botao-primario" disabled={salvando}>{salvando ? 'Salvando…' : botao}</button>
    </form>
  )
}
