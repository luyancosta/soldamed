import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CopiarImprimir, Folha } from '../components/Folha'
import { Fonte } from '../components/Fonte'
import { Campo, fmt, num } from '../components/Formulario'
import { IconeAlerta, IconeVoltar } from '../components/Icones'
import { emergenciaCrianca, folhaDoLeito, limitesIdade, PESO, pesoEstranho, pesoPelaIdade } from '../lib/criancaPeso'

export function Crianca() {
  const [peso, setPeso] = useState('')
  const [idade, setIdade] = useState('')
  const [un, setUn] = useState<'anos' | 'meses'>('anos')
  const p = num(peso)
  const i = num(idade)
  const meses = i === undefined || i < 0 || i >= (un === 'anos' ? 18 : 216) ? undefined : un === 'anos' ? i * 12 : i
  const estimado = pesoPelaIdade(meses)
  const lim = limitesIdade(meses)
  const recemNascido = meses !== undefined && meses < 1
  const secoes = recemNascido ? null : emergenciaCrianca(p, meses)
  const texto = secoes ? folhaDoLeito(secoes, p!, meses === undefined ? '' : `${fmt(i!)} ${un === 'anos' ? (i === 1 ? 'ano' : 'anos') : i === 1 ? 'mês' : 'meses'}`) : ''
  return (
    <>
      <div className="topo">
        <Link to="/plantao" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Criança pelo peso</h1>
      </div>
      <main className="conteudo">
        <div className="nao-imprimir crianca-tela">
          <section className="cartao">
            <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
            <Campo rotulo="Idade" valor={idade} onChange={setIdade} unidade={un} />
            <div className="alternador" role="group" aria-label="Unidade da idade">
              {(['anos', 'meses'] as const).map((u) => <button key={u} type="button" aria-pressed={un === u} onClick={() => setUn(u)}>{u === 'anos' ? 'Anos' : 'Meses'}</button>)}
            </div>
            {estimado && !peso.trim() ? <button type="button" className="botao botao-secundario" onClick={() => setPeso(String(estimado))}>Sem balança? Usar {estimado} kg, pela idade</button> : null}
          </section>
          {recemNascido ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Menos de 1 mês tem doses próprias. <Link to="/plantao/reanimacao-neonatal">Reanimação neonatal</Link></div></div>
            : peso.trim() && !secoes ? <div className="aviso aviso-pequi" role="alert"><IconeAlerta cor="var(--alerta-icone)" /><div>Vale de {PESO.min} a {PESO.max} kg. Acima disso, use as doses do adulto.</div></div> : null}
          {secoes && pesoEstranho(p!, meses) ? <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Este peso não combina com a idade. Confira se a idade está em anos ou meses.</div></div> : null}
          {lim && !recemNascido ? (
            <section className="cartao cartao-junto">
              <h2 className="secao-titulo">Sinal de alerta nesta idade</h2>
              <dl className="classes">
                <div><dt>Pulso</dt><dd>acima de {lim.fc} por minuto</dd></div>
                <div><dt>Respiração</dt><dd>acima de {lim.fr} por minuto</dd></div>
                <div><dt>Pressão máxima</dt><dd>abaixo de {lim.pas} mmHg (sinal tardio)</dd></div>
              </dl>
            </section>
          ) : null}
          {!secoes && !recemNascido && !peso.trim() ? <p className="texto-2">Digite o peso para ver doses e volumes já calculados.</p> : null}
          {secoes?.map((s) => (
            <details key={s.id} className="grupo-recolhe">
              <summary>{s.nome}</summary>
              <section className="cartao">
                {s.linhas.map((l) => (
                  <div key={l.nome} className="dose-peso">
                    <b>{l.nome}</b>
                    <span className="dose-valor">{l.valor}</span>
                    <small className="texto-2">{l.conta}</small>
                    {l.como ? <small>{l.como}</small> : null}
                  </div>
                ))}
                {s.passos ? <ul className="lista-limpa">{s.passos.map((x) => <li key={x}>{x}</li>)}</ul> : null}
                <Link to={s.veja.rota} className="link-lista">Ver: {s.veja.nome}</Link>
                {s.refs.map((r) => <Fonte key={r} id={r} />)}
              </section>
            </details>
          ))}
          {secoes ? (
            <>
              <CopiarImprimir texto={texto} />
              <p className="texto-2">Imprima e deixe no leito. Peso medido vale mais que estimado. Confira a ampola e a conta com outra pessoa antes de aplicar.</p>
            </>
          ) : null}
          <Fonte id="ufgd-sepse-pediatria-2024" />
          <Fonte id="msd-rcp-crianca" />
        </div>
        {secoes ? <div className="folha-leito"><Folha texto={texto} /></div> : null}
      </main>
    </>
  )
}
