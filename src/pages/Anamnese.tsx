import { useState } from 'react'
import { Link } from 'react-router-dom'
import { IconeAlerta, IconeVoltar } from '../components/Icones'
import { Fonte } from '../components/Fonte'
import { num } from '../components/Formulario'
import { ANTECEDENTES, EVOLUCOES, HABITOS, QUEIXAS, UNIDADES_TEMPO } from '../data/anamnese'
import { estadoInicial, gerarAnamnese, queixaPorId, type EstadoAnamnese, type Respostas, type Unidade } from '../lib/anamnese'
import { detectarIdentificadores } from '../lib/privacidade'

const cap = (t: string) => (t ? t[0].toUpperCase() + t.slice(1) : t)

/** Botões de escolha única ou múltipla, em fila de chips. */
function Escolha({ titulo, opcoes, marcados, alternar }: { titulo: string; opcoes: string[]; marcados: string[]; alternar: (o: string) => void }) {
  return (
    <fieldset className="anamnese-grupo">
      <legend className="rotulo">{titulo}</legend>
      <div className="chips">
        {opcoes.map((o) => (
          <button key={o} type="button" className="chip" aria-pressed={marcados.includes(o)} onClick={() => alternar(o)}>{cap(o)}</button>
        ))}
      </div>
    </fieldset>
  )
}

/** Cada toque passa por: não perguntado → presente → nega → não perguntado. */
function Pesquisa({ titulo, itens, respostas, mudar, alerta = false }: { titulo: string; itens: string[]; respostas: Respostas; mudar: (r: Respostas) => void; alerta?: boolean }) {
  const tocar = (i: string) => {
    const r = { ...respostas }
    if (!r[i]) r[i] = 'sim'
    else if (r[i] === 'sim') r[i] = 'nao'
    else delete r[i]
    mudar(r)
  }
  return (
    <fieldset className="anamnese-grupo">
      <legend className="rotulo">{titulo}</legend>
      <div className={alerta ? 'anamnese-lista' : 'chips'}>
        {itens.map((i) => {
          const r = respostas[i]
          const estado = r === 'sim' ? 'presente' : r === 'nao' ? 'nega' : 'não perguntado'
          return (
            <button key={i} type="button" className={`chip chip-triplo${alerta ? ' chip-triplo-alerta' : ''}`} data-estado={r ?? 'vazio'} aria-label={`${cap(i)}: ${estado}`} onClick={() => tocar(i)}>
              <span className="chip-triplo-marca" aria-hidden="true">{r === 'sim' ? '+' : r === 'nao' ? '−' : ''}</span>
              {cap(i)}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export function Anamnese() {
  const [e, setE] = useState<EstadoAnamnese>(estadoInicial)
  const [idade, setIdade] = useState('')
  const [duracao, setDuracao] = useState('')
  const [intensidade, setIntensidade] = useState('')
  const [copiado, setCopiado] = useState(false)
  const q = queixaPorId(e.queixa)
  const mudar = (p: Partial<EstadoAnamnese>) => {
    setCopiado(false)
    setE((x) => ({ ...x, ...p }))
  }
  const alternarLista = (campo: 'local' | 'carater' | 'irradiacao' | 'piora' | 'melhora') => (o: string) =>
    mudar({ [campo]: e[campo].includes(o) ? e[campo].filter((x) => x !== o) : [...e[campo], o] })
  const unico = <K extends keyof EstadoAnamnese>(campo: K, valor: EstadoAnamnese[K]) => mudar({ [campo]: e[campo] === valor ? undefined : valor } as Partial<EstadoAnamnese>)

  const estado: EstadoAnamnese = { ...e, idade: num(idade), duracao: num(duracao), intensidade: num(intensidade) }
  const texto = gerarAnamnese(estado)
  const livre = [e.queixaLivre, e.medicacoes, e.alergias, e.observacoes].filter(Boolean).join(' \n ')
  const achados = detectarIdentificadores(livre)

  const trocarQueixa = (id: string) => {
    setCopiado(false)
    setE((x) => ({ ...estadoInicial(), sexo: x.sexo, antecedentes: x.antecedentes, habitos: x.habitos, gestacao: x.gestacao, medicacoes: x.medicacoes, alergias: x.alergias, queixa: x.queixa === id ? undefined : id }))
    setDuracao('')
    setIntensidade('')
  }
  const limpar = () => {
    setE(estadoInicial())
    setIdade('')
    setDuracao('')
    setIntensidade('')
    setCopiado(false)
  }
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
    } catch {
      setCopiado(false)
    }
  }

  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Anamnese guiada</h1>
      </div>
      <main className="conteudo">
        <div className="aviso aviso-verde"><IconeAlerta cor="var(--verde)" /><div>Nada aqui é salvo nem enviado: fica só nesta tela e some ao sair. Não escreva nome, iniciais, prontuário ou outro dado que identifique o paciente.</div></div>

        <section className="cartao anamnese-secao">
          <h2 className="titulo-secao">Identificação</h2>
          <label className="anamnese-campo">
            Idade
            <span className="busca anamnese-entrada"><input inputMode="numeric" value={idade} onChange={(x) => { setIdade(x.target.value); setCopiado(false) }} aria-label="Idade" /><span>anos</span></span>
          </label>
          <Escolha titulo="Sexo" opcoes={['feminino', 'masculino']} marcados={e.sexo ? [e.sexo === 'F' ? 'feminino' : 'masculino'] : []} alternar={(o) => unico('sexo', o === 'feminino' ? 'F' : 'M')} />
        </section>

        <section className="cartao anamnese-secao">
          <h2 className="titulo-secao">Queixa principal</h2>
          <div className="chips">
            {QUEIXAS.map((x) => (
              <button key={x.id} type="button" className="chip" aria-pressed={e.queixa === x.id} onClick={() => trocarQueixa(x.id)}>{x.nome}</button>
            ))}
          </div>
          {e.queixa === 'outra' ? (
            <label className="anamnese-campo">
              Qual a queixa
              <input className="anamnese-texto" value={e.queixaLivre ?? ''} onChange={(x) => mudar({ queixaLivre: x.target.value })} />
            </label>
          ) : null}
          {q && q.protocolos.length ? (
            <div className="chips" aria-label="Protocolos relacionados">
              {q.protocolos.map((p) => <Link key={p.rota} to={p.rota} className="atalho-rodizio">{p.nome} →</Link>)}
            </div>
          ) : null}
        </section>

        {q ? (
          <section className="cartao anamnese-secao">
            <h2 className="titulo-secao">História da doença atual</h2>
            <Escolha titulo="Início" opcoes={['súbito', 'gradual']} marcados={e.inicio ? [e.inicio] : []} alternar={(o) => unico('inicio', o as 'súbito' | 'gradual')} />
            <label className="anamnese-campo">
              Há quanto tempo
              <span className="busca anamnese-entrada"><input inputMode="decimal" value={duracao} onChange={(x) => { setDuracao(x.target.value); setCopiado(false) }} aria-label="Há quanto tempo" /></span>
            </label>
            <Escolha titulo="Unidade de tempo" opcoes={[...UNIDADES_TEMPO]} marcados={e.unidade ? [e.unidade] : []} alternar={(o) => unico('unidade', o as Unidade)} />
            {q.local ? <Escolha titulo="Localização" opcoes={q.local} marcados={e.local} alternar={alternarLista('local')} /> : null}
            {q.carater ? <Escolha titulo={q.id === 'febre' || q.id === 'dispneia' ? 'Características' : 'Caráter'} opcoes={q.carater} marcados={e.carater} alternar={alternarLista('carater')} /> : null}
            {q.irradiacao ? <Escolha titulo="Irradiação" opcoes={q.irradiacao} marcados={e.irradiacao} alternar={alternarLista('irradiacao')} /> : null}
            {q.id !== 'febre' && q.id !== 'dispneia' ? (
              <label className="anamnese-campo">
                Intensidade (0 a 10)
                <span className="busca anamnese-entrada"><input inputMode="numeric" value={intensidade} onChange={(x) => { setIntensidade(x.target.value); setCopiado(false) }} aria-label="Intensidade de 0 a 10" /><span>/10</span></span>
              </label>
            ) : null}
            {q.piora ? <Escolha titulo="Piora com" opcoes={q.piora} marcados={e.piora} alternar={alternarLista('piora')} /> : null}
            {q.melhora ? <Escolha titulo="Melhora com" opcoes={q.melhora} marcados={e.melhora} alternar={alternarLista('melhora')} /> : null}
            <Escolha titulo="Evolução" opcoes={EVOLUCOES} marcados={e.evolucao ? [e.evolucao] : []} alternar={(o) => unico('evolucao', o)} />
            <Escolha titulo="Episódios semelhantes antes" opcoes={['sim', 'não, é o primeiro']} marcados={e.episodiosPrevios ? [e.episodiosPrevios === 'sim' ? 'sim' : 'não, é o primeiro'] : []} alternar={(o) => unico('episodiosPrevios', o === 'sim' ? 'sim' : 'nao')} />
            {q.associados.length ? (
              <>
                <p className="anamnese-dica">Nos itens abaixo: 1 toque = presente (+), 2 toques = nega (−), 3 toques = limpa.</p>
                <Pesquisa titulo="Sintomas associados" itens={q.associados} respostas={e.sintomas} mudar={(r) => mudar({ sintomas: r })} />
              </>
            ) : null}
          </section>
        ) : null}

        {q?.alertas ? (
          <section className="cartao anamnese-secao anamnese-alerta">
            <h2 className="titulo-secao">{q.alertas.titulo}</h2>
            <Pesquisa titulo="Pergunte sempre" itens={q.alertas.itens} respostas={e.alertas} mudar={(r) => mudar({ alertas: r })} alerta />
            {Object.values(e.alertas).includes('sim') ? (
              <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Sinal de alerta presente: veja o protocolo antes de seguir.</div></div>
            ) : null}
            {q.alertas.fontes.map((f) => <Fonte key={f} id={f} />)}
          </section>
        ) : null}

        <section className="cartao anamnese-secao">
          <h2 className="titulo-secao">Antecedentes e hábitos</h2>
          <Pesquisa titulo="Doenças e cirurgias" itens={ANTECEDENTES} respostas={e.antecedentes} mudar={(r) => mudar({ antecedentes: r })} />
          {e.sexo === 'F' ? (
            <Escolha titulo="Gestação" opcoes={['gestante ou pode estar', 'nega']} marcados={e.gestacao ? [e.gestacao === 'sim' ? 'gestante ou pode estar' : 'nega'] : []} alternar={(o) => unico('gestacao', o === 'nega' ? 'nao' : 'sim')} />
          ) : null}
          <Pesquisa titulo="Hábitos" itens={HABITOS} respostas={e.habitos} mudar={(r) => mudar({ habitos: r })} />
          <label className="anamnese-campo">
            Medicações em uso
            <textarea className="anamnese-texto" rows={2} value={e.medicacoes ?? ''} onChange={(x) => mudar({ medicacoes: x.target.value })} />
          </label>
          <label className="anamnese-campo">
            Alergias
            <input className="anamnese-texto" value={e.alergias ?? ''} onChange={(x) => mudar({ alergias: x.target.value })} placeholder="ex.: nega, ou dipirona (urticária)" />
          </label>
          <label className="anamnese-campo">
            Observações
            <textarea className="anamnese-texto" rows={2} value={e.observacoes ?? ''} onChange={(x) => mudar({ observacoes: x.target.value })} />
          </label>
        </section>

        <section className="cartao anamnese-secao" aria-live="polite">
          <h2 className="titulo-secao">Texto para o prontuário</h2>
          {achados.length ? (
            <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Parece haver dado que identifica o paciente ({achados.map((a) => a.tipo).join(', ')}). Apague antes de copiar.</div></div>
          ) : null}
          {texto ? <pre className="anamnese-saida">{texto}</pre> : <p className="anamnese-dica">Escolha a queixa e marque as respostas: o texto aparece aqui.</p>}
          <div className="chips">
            <button type="button" className="botao botao-primario" onClick={copiar} disabled={!texto || achados.length > 0}>{copiado ? 'Copiado' : 'Copiar texto'}</button>
            <button type="button" className="chip" onClick={limpar}>Limpar tudo</button>
          </div>
        </section>
      </main>
    </>
  )
}
