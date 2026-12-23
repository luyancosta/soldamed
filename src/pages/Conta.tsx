import { useState } from 'react'
import { Link } from 'react-router-dom'
import { IconeAlerta, IconeCheck, IconeVoltar } from '../components/Icones'
import { apagarTudoLocal, exportarJSON, todos } from '../lib/armazenamento'
import { apagarConta, apagarDadosNaNuvem, contaDisponivel, sair, sairDeTodos, sincronizar } from '../lib/sync'
import { PAPEIS } from '../lib/acesso'
import { Cadastro } from '../components/Cadastro'
import { useSync } from '../lib/useDados'

export function Conta() {
  const sync = useSync()
  const [msg, setMsg] = useState<string | null>(null)
  const [confirmarApagar, setConfirmarApagar] = useState(false)
  const [confirmarConta, setConfirmarConta] = useState(false)
  const [copiado, setCopiado] = useState(false)
  const [editando, setEditando] = useState(false)
  const qtd = todos().filter((r) => !r.apagado).length

  /** Tudo o que o app guarda da pessoa, inclusive o cadastro (LGPD, art. 18). */
  const meusDados = () => exportarJSON(sync.sessao ? { email: sync.sessao.user.email, ...sync.perfil } : undefined)

  function baixar() {
    const blob = new Blob([meusDados()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `plantao-facil-meus-dados-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(meusDados())
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      setCopiado(false)
    }
  }

  async function apagarTudo() {
    const erro = await apagarDadosNaNuvem()
    apagarTudoLocal()
    setConfirmarApagar(false)
    setMsg(erro ? `Dados do aparelho apagados. Na nuvem: ${erro}` : 'Seus dados foram apagados.')
  }

  async function excluirConta() {
    const erro = await apagarConta()
    setConfirmarConta(false)
    if (erro) return setMsg(`Não foi possível apagar a conta: ${erro}`)
    apagarTudoLocal()
    setMsg('Sua conta e todos os seus dados foram apagados.')
  }

  return (
    <>
      <div className="topo">
        <Link to="/estudo" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Conta e dados</h1>
      </div>
      <main className="conteudo">
        <section className="cartao" style={{ gap: 10 }}>
          <b style={{ fontSize: 16 }}>{sync.sessao ? `Conectado como ${sync.sessao.user.email}` : 'Usando sem conta'}</b>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--texto-corpo)' }}>
            {sync.sessao
              ? 'Seu logbook, cartões e questões sincronizam entre aparelhos.'
              : 'Tudo funciona sem conta: seu logbook, cartões e questões ficam salvos só neste aparelho. A conta serve para levar os dados para outro aparelho.'}
          </p>
          {sync.sessao ? (
            <>
              <div className="aviso aviso-verde"><IconeCheck cor="var(--verde)" /><div>{sync.sincronizando ? 'Sincronizando…' : sync.ultimaSync ? `Última sincronização: ${new Date(sync.ultimaSync).toLocaleString('pt-BR')}` : 'Pronto para sincronizar.'}</div></div>
              {sync.erro ? <div className="aviso aviso-vermelho"><IconeAlerta cor="var(--vermelho-escuro)" /><div>{sync.erro}</div></div> : null}
              {editando || sync.estadoPerfil === 'falta' ? (
                <Cadastro botao="Salvar" aoSalvar={() => { setEditando(false); setMsg('Cadastro salvo.') }} />
              ) : sync.perfil ? (
                <div className="lista-linha" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{sync.perfil.nome} · {PAPEIS.find((p) => p.id === sync.perfil?.papel)?.nome}</span>
                  <button className="botao-link" onClick={() => setEditando(true)}>Mudar</button>
                </div>
              ) : null}
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="botao botao-secundario" style={{ flex: 1 }} onClick={() => void sincronizar()}>Sincronizar agora</button>
                <button className="botao botao-secundario" style={{ flex: 1 }} onClick={() => void sair()}>Sair</button>
              </div>
              <button className="botao-link" style={{ alignSelf: 'flex-start' }} onClick={() => void sairDeTodos().then((e) => setMsg(e ?? 'Você saiu de todos os aparelhos.'))}>Sair de todos os aparelhos</button>
            </>
          ) : contaDisponivel ? (
            <>
              <Link to="/entrar?voltar=/conta" className="botao botao-primario">Entrar ou criar conta</Link>
              <small style={{ color: 'var(--texto-2)' }}>Sem senha: você recebe um código no e-mail. Ao entrar, os dados deste aparelho vão para a sua conta.</small>
            </>
          ) : (
            <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>A conta ainda não foi ativada nesta versão do app. Seus dados continuam salvos neste aparelho.</div></div>
          )}
          {msg ? <div className="aviso aviso-verde" role="status"><IconeCheck cor="var(--verde)" /><div>{msg}</div></div> : null}
        </section>

        <section className="cartao" style={{ gap: 10 }}>
          <b style={{ fontSize: 16 }}>Seus dados ({qtd} registros)</b>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.5, color: 'var(--texto-corpo)' }}>Você pode levar seus dados com você ou apagá-los quando quiser.</p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="botao botao-secundario" style={{ flex: 1 }} onClick={baixar}>Baixar (JSON)</button>
            <button className="botao botao-secundario" style={{ flex: 1 }} onClick={() => void copiar()}>{copiado ? 'Copiado!' : 'Copiar'}</button>
          </div>
          {!confirmarApagar ? (
            <button className="botao botao-perigo" onClick={() => setConfirmarApagar(true)}>Apagar todos os meus dados</button>
          ) : (
            <div className="aviso aviso-vermelho" style={{ flexDirection: 'column' }}>
              <div><b>Isso apaga de vez</b> o logbook, os cartões, o histórico de revisão e as respostas{sync.sessao ? ', neste aparelho e na nuvem' : ' deste aparelho'}. Não dá para desfazer.</div>
              <div style={{ display: 'flex', gap: 10, width: '100%' }}>
                <button className="botao botao-secundario" style={{ flex: 1 }} onClick={() => setConfirmarApagar(false)}>Cancelar</button>
                <button className="botao" style={{ flex: 1, border: 0, background: 'var(--vermelho)', color: '#fff' }} onClick={() => void apagarTudo()}>Apagar tudo</button>
              </div>
            </div>
          )}
          {sync.sessao ? (
            !confirmarConta ? (
              <button className="botao botao-perigo" onClick={() => setConfirmarConta(true)}>Excluir minha conta</button>
            ) : (
              <div className="aviso aviso-vermelho" style={{ flexDirection: 'column' }}>
                <div><b>Excluir a conta</b> apaga seu cadastro (e-mail) e todos os registros, no servidor e neste aparelho. Não dá para desfazer.</div>
                <div style={{ display: 'flex', gap: 10, width: '100%' }}>
                  <button className="botao botao-secundario" style={{ flex: 1 }} onClick={() => setConfirmarConta(false)}>Cancelar</button>
                  <button className="botao" style={{ flex: 1, border: 0, background: 'var(--vermelho)', color: '#fff' }} onClick={() => void excluirConta()}>Excluir conta</button>
                </div>
              </div>
            )
          ) : null}
        </section>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/privacidade" className="botao-link" style={{ textDecoration: 'underline' }}>Política de privacidade</Link>
          <Link to="/termos" className="botao-link" style={{ textDecoration: 'underline' }}>Termos de uso</Link>
        </div>
      </main>
    </>
  )
}
