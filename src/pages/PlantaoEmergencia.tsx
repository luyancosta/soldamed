import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Campo, Checklist, fmt, num, Opcoes, Sexo, useConjunto } from '../components/Formulario'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeCheck } from '../components/Icones'
import { CHOQUES, DROGAS, doseBomba, usaPeso, vazaoBomba } from '../lib/bomba'
import { dosesIntubacao, SEM_SUCCINILCOLINA, SITUACOES_IOT, tuboCrianca, volumeCorrente, type Linha } from '../lib/intubacao'
import { cargaChoque, CAUSAS_PARADA, CICLO_S, dosesParadaCrianca, lerParada, POS_PARADA, proximosPassos, relogio, type Parada as EstadoParada, type TipoEvento } from '../lib/parada'

const ESTILO_RES = { flexDirection: 'column', alignItems: 'flex-start', gap: 4 } as const
const ESTILO_LINHAS = { fontSize: 14.5, fontWeight: 600, display: 'flex', flexDirection: 'column', gap: 2 } as const
const faixa = (v: readonly [number, number], casas = 2) => (v[0] === v[1] ? fmt(v[0], casas) : `${fmt(v[0], casas)} a ${fmt(v[1], casas)}`)

/** A parada continua contando se a pessoa abrir outra tela do app. Fica só na memória: some ao fechar a página. */
const memoria: { p: EstadoParada | null; crianca: number; peso: string } = { p: null, crianca: 0, peso: '' }

const ROTULO_EVENTO: Record<TipoEvento, string> = {
  chocavel: 'ritmo chocável (FV ou TV sem pulso)', 'nao-chocavel': 'ritmo não chocável (assistolia ou AESP)', choque: 'choque', adrenalina: 'adrenalina',
  antiarritmico: 'amiodarona ou lidocaína', acesso: 'acesso venoso ou intraósseo', 'via-aerea': 'via aérea avançada', pulso: 'voltou o pulso', 'parou-de-novo': 'parou de novo', encerrada: 'manobras encerradas',
}

/** Metrônomo de 110 por minuto e apito no fim do ciclo. */
function useSom() {
  const [ligado, setLigado] = useState(false)
  const ctx = useRef<AudioContext | null>(null)
  const tocar = (hz: number, dur: number, vol: number, quando = 0) => {
    const c = ctx.current
    if (!c) return
    const o = c.createOscillator()
    const g = c.createGain()
    o.frequency.value = hz
    g.gain.setValueAtTime(vol, c.currentTime + quando)
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + quando + dur)
    o.connect(g).connect(c.destination)
    o.start(c.currentTime + quando)
    o.stop(c.currentTime + quando + dur)
  }
  useEffect(() => {
    if (!ligado) return
    try {
      ctx.current ??= new AudioContext()
      void ctx.current.resume()
    } catch {
      return
    }
    const passo = 60 / 110
    let proxima = ctx.current.currentTime + 0.05
    const id = setInterval(() => {
      const c = ctx.current
      if (!c) return
      if (proxima < c.currentTime) proxima = c.currentTime
      while (proxima < c.currentTime + 0.3) {
        tocar(880, 0.05, 0.25, proxima - c.currentTime)
        proxima += passo
      }
    }, 100)
    return () => clearInterval(id)
  }, [ligado])
  useEffect(() => () => { void ctx.current?.close().catch(() => {}) }, [])
  const apito = () => {
    if (ligado) [0, 0.25, 0.5].forEach((q) => tocar(1500, 0.18, 0.5, q))
    try { navigator.vibrate?.([200, 100, 200]) } catch { /* aparelho sem vibração */ }
  }
  return { ligado, alternar: () => setLigado((l) => !l), apito }
}

export function Parada() {
  const [p, setEstado] = useState<EstadoParada | null>(memoria.p)
  const [crianca, setCrianca] = useState(memoria.crianca)
  const [peso, setPeso] = useState(memoria.peso)
  const [agora, setAgora] = useState(() => Date.now())
  const [causas, altCausas] = useConjunto()
  const [copiado, setCopiado] = useState(false)
  const som = useSom()
  const setP = (n: EstadoParada | null) => { memoria.p = n; setEstado(n) }
  const e = p ? lerParada(p, agora) : null
  const correndo = !!p && e?.situacao !== 'encerrada'

  useEffect(() => {
    if (!correndo) return
    const id = setInterval(() => setAgora(Date.now()), 250)
    let trava: { release: () => Promise<void> } | null = null
    let vivo = true
    const acender = async () => {
      try {
        const w = await (navigator as unknown as { wakeLock?: { request: (t: string) => Promise<{ release: () => Promise<void> }> } }).wakeLock?.request('screen')
        if (vivo) trava = w ?? null
        else void w?.release()
      } catch { /* o aparelho não deixa manter a tela acesa */ }
    }
    void acender()
    const voltou = () => { if (document.visibilityState === 'visible') { setAgora(Date.now()); void acender() } }
    const sair = (ev: BeforeUnloadEvent) => { ev.preventDefault() }
    document.addEventListener('visibilitychange', voltou)
    window.addEventListener('beforeunload', sair)
    return () => {
      vivo = false
      clearInterval(id)
      void trava?.release().catch(() => {})
      document.removeEventListener('visibilitychange', voltou)
      window.removeEventListener('beforeunload', sair)
    }
  }, [correndo])

  const fimDeCiclo = e?.situacao === 'rcp' && !!e.ritmo && !e.chocar && e.ciclo >= CICLO_S
  const apitou = useRef(false)
  useEffect(() => {
    if (fimDeCiclo && !apitou.current) som.apito()
    apitou.current = fimDeCiclo
  }, [fimDeCiclo, som])

  const kg = crianca === 1 ? num(peso) : undefined
  const d = crianca === 1 ? dosesParadaCrianca(kg) : null
  const kgOk = d ? kg : undefined
  const marcar = (...tipos: TipoEvento[]) => {
    if (!p) return
    const t = Date.now()
    setAgora(t)
    setP({ ...p, eventos: [...p.eventos, ...tipos.map((tipo) => ({ t, tipo }))] })
  }
  const hora = (t: number) => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const carga = (n: number) => (crianca === 1 && !kgOk ? (n === 0 ? '2 J/kg' : n === 1 ? '4 J/kg' : '4 a 10 J/kg') : `${faixa(cargaChoque(n, kgOk), 0)} J`)
  const linhas = p ? p.eventos.reduce<{ n: Partial<Record<TipoEvento, number>>; l: string[] }>((s, ev) => {
    const n = (s.n[ev.tipo] ?? 0) + 1
    s.n[ev.tipo] = n
    const conta = ev.tipo === 'choque' || ev.tipo === 'adrenalina' || ev.tipo === 'antiarritmico' ? ` nº ${n}` : ''
    s.l.push(`${hora(ev.t)} (${relogio(Math.floor((ev.t - p.inicio) / 1000))}) ${ROTULO_EVENTO[ev.tipo]}${conta}`)
    return s
  }, { n: {}, l: [] }).l : []
  const copiar = async () => {
    if (!p || !e) return
    const fim = e.situacao === 'rcp' ? agora : p.eventos.filter((x) => x.tipo === 'pulso' || x.tipo === 'encerrada').at(-1)!.t
    const texto = [`Parada cardiorrespiratória. RCP iniciada às ${hora(p.inicio)}.`, ...linhas, `Tempo total: ${relogio(Math.floor((fim - p.inicio) / 1000))}. Choques: ${e.choques}. Doses de adrenalina: ${e.adrenalinas}.`].join('\n')
    try { await navigator.clipboard.writeText(texto); setCopiado(true); setTimeout(() => setCopiado(false), 2000) } catch { /* sem permissão para copiar */ }
  }
  const passos = p ? proximosPassos(p, agora, crianca === 1) : []
  const restante = e ? Math.max(0, CICLO_S - e.ciclo) : 0
  const botao = { minHeight: 54, fontSize: 15 } as const

  return (
    <>
      <h2 className="titulo-secao">Parada cardíaca guiada</h2>
      {!p ? (
        <>
          <Opcoes titulo="Quem" opcoes={['Adulto (ou adolescente que já entrou na puberdade)', 'Criança ou bebê']} valor={crianca} onChange={(i) => { setCrianca(i); memoria.crianca = i }} />
          {crianca === 1 ? <Campo rotulo="Peso" valor={peso} onChange={(v) => { setPeso(v); memoria.peso = v }} unidade="kg" /> : null}
          {crianca === 1 && peso !== '' && !d ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Conferir o peso: vale de 2 a 60 kg. Acima disso, usar adulto.</div></div> : null}
          <button type="button" className="botao botao-primario" style={{ minHeight: 64, fontSize: 18 }} onClick={() => { const t = Date.now(); setAgora(t); setP({ inicio: t, eventos: [] }) }}>Começar agora</button>
          <ul>
            <li>Não responde e não respira, ou só dá suspiros. Pulso por no máximo 10 segundos. Na dúvida, comprimir.</li>
            <li>Chamar ajuda, desfibrilador e oxigênio.</li>
          </ul>
        </>
      ) : null}

      {p && e ? (
        <>
          <div className={`resultado ${e.situacao === 'pulso' ? 'r-baixo' : fimDeCiclo || e.chocar ? 'r-alto' : 'r-intermediario'}`} style={{ flexDirection: 'column', alignItems: 'stretch', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span className="resultado-rotulo">Tempo total</span>
              <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 800, fontSize: 20 }} data-teste="total">{relogio(e.situacao === 'encerrada' ? Math.floor((p.eventos.at(-1)!.t - p.inicio) / 1000) : e.total)}</span>
            </div>
            {e.situacao === 'rcp' && e.ritmo && !e.chocar ? (
              <div style={{ textAlign: 'center' }}>
                <div className="resultado-rotulo">{fimDeCiclo ? 'Ver o ritmo agora' : 'Faltam para ver o ritmo'}</div>
                <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 56, lineHeight: 1.05, fontVariantNumeric: 'tabular-nums' }} data-teste="ciclo">{fimDeCiclo ? `+${relogio(e.ciclo - CICLO_S)}` : relogio(restante)}</div>
              </div>
            ) : null}
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 13.5, fontWeight: 600, flexWrap: 'wrap' }}>
              <span>Choques: {e.choques}</span>
              <span>Adrenalina: {e.adrenalinas}{e.desdeAdrenalina !== undefined && e.situacao === 'rcp' ? ` (há ${relogio(e.desdeAdrenalina)})` : ''}</span>
            </div>
          </div>

          {e.situacao === 'rcp' ? (
            <div className="cartao" aria-live="assertive" style={{ gap: 6 }}>
              <div className="rotulo" style={{ margin: 0 }}>Fazer agora</div>
              <div style={{ ...ESTILO_LINHAS, gap: 6, fontSize: 16 }}>
                {passos.map((x) => (
                  <span key={x}>• {x === 'ver-ritmo' ? 'Comprimir sem parar. Colou as pás: ver o ritmo.'
                    : x === 'chocar' ? `Chocar: ${carga(e.choques)}${crianca === 1 ? '' : ' no bifásico (360 J no monofásico)'}. Todos longe. Depois do choque, comprimir na hora, sem olhar o ritmo.`
                      : x === 'conferir' ? 'Parar no máximo 10 segundos: ver o ritmo. Trocar quem comprime.'
                        : x === 'comprimir' ? (crianca === 1 ? 'Comprimir: 100 a 120 por minuto, um terço do peito. 15 compressões para 2 ventilações com 2 pessoas; 30 para 2 sozinho.' : 'Comprimir: 100 a 120 por minuto, 5 a 6 cm, soltando todo o peito. 30 compressões para 2 ventilações.')
                          : x === 'preparar' ? 'Preparar: carregar o desfibrilador, chamar quem vai trocar, dedo no pulso.'
                            : x === 'adrenalina' ? (crianca === 1 ? `Adrenalina 0,01 mg/kg${d ? `: ${fmt(d.adrenalina.ml)} mL` : ', 0,1 mL/kg'} da ampola diluída (1 mL + 9 mL de soro). Lavar com 5 mL.` : 'Adrenalina 1 mg (1 ampola) na veia. Lavar com 20 mL e levantar o braço.')
                              : x === 'antiarritmico' ? (crianca === 1 ? `Amiodarona 5 mg/kg${d ? `: ${fmt((e.antiarritmicos ? d.amiodaronaSeguinte : d.amiodarona).ml)} mL (${fmt((e.antiarritmicos ? d.amiodaronaSeguinte : d.amiodarona).mg, 0)} mg)` : ''}, ou lidocaína 1 mg/kg${d ? `: ${fmt(d.lidocaina.ml)} mL a 2%` : ''}.` : e.antiarritmicos ? 'Amiodarona 150 mg (1 ampola). Se usou lidocaína: 0,5 a 0,75 mg/kg.' : 'Amiodarona 300 mg (2 ampolas) em bolus. Ou lidocaína 1 a 1,5 mg/kg.')
                                : x === 'acesso' ? 'Pegar veia. Não conseguiu: intraósseo.'
                                  : 'Via aérea avançada, se o ambu não vai bem. Sem parar de comprimir. Confirmar com capnografia.'}</span>
                ))}
              </div>
              <button type="button" className="botao-link" aria-pressed={som.ligado} onClick={som.alternar}>{som.ligado ? 'Desligar o som' : 'Ligar metrônomo (110 por minuto) e apito'}</button>
            </div>
          ) : null}

          {e.situacao === 'rcp' ? (
            <>
              {e.chocar ? (
                <button type="button" className="botao botao-primario" style={{ ...botao, minHeight: 64, fontSize: 18 }} onClick={() => marcar('choque')}>Choque dado ({carga(e.choques)})</button>
              ) : null}
              <div className="rotulo">Ritmo na checagem</div>
              <div className="grade-2">
                <button type="button" className="botao botao-secundario" style={botao} onClick={() => marcar('chocavel')}>Chocável: FV ou TV</button>
                <button type="button" className="botao botao-secundario" style={botao} onClick={() => marcar('nao-chocavel')}>Assistolia ou AESP</button>
              </div>
              <div className="rotulo">Marcar o que já foi feito</div>
              <div className="grade-2">
                <button type="button" className="botao botao-secundario" style={botao} onClick={() => marcar('adrenalina')}>Adrenalina</button>
                <button type="button" className="botao botao-secundario" style={botao} onClick={() => marcar('antiarritmico')}>Amiodarona ou lidocaína</button>
                <button type="button" className="botao botao-secundario" style={botao} onClick={() => marcar('acesso')}>Acesso</button>
                <button type="button" className="botao botao-secundario" style={botao} onClick={() => marcar('via-aerea')}>Via aérea</button>
              </div>
              <div className="grade-2">
                <button type="button" className="botao botao-primario" style={botao} onClick={() => marcar('pulso')}>Voltou o pulso</button>
                <button type="button" className="botao botao-perigo" style={botao} onClick={() => marcar('encerrada')}>Encerrar</button>
              </div>
            </>
          ) : e.situacao === 'pulso' ? (
            <>
              <div className="aviso aviso-verde"><IconeCheck cor="var(--verde)" /><div>Voltou o pulso. O capnógrafo sobe de repente quando isso acontece.</div></div>
              <div className="rotulo">Cuidados depois da parada{crianca === 1 ? ' (números do adulto)' : ''}</div>
              <ul>
                {POS_PARADA.map((x) => <li key={x}>{x}</li>)}
                {crianca === 1 ? <li>Criança: pressão acima do percentil 10 da idade. Nunca deixar baixa.</li> : null}
              </ul>
              <button type="button" className="botao botao-perigo" style={botao} onClick={() => marcar('parou-de-novo')}>Parou de novo</button>
            </>
          ) : (
            <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Manobras encerradas às {hora(p.eventos.at(-1)!.t)}. Falar com a família em lugar reservado, sentado, com palavras claras.</div></div>
          )}

          <details className="cartao" open={e.situacao !== 'rcp'}>
            <summary>Registro ({linhas.length})</summary>
            <ul style={{ fontSize: 14 }}>
              <li>{hora(p.inicio)} RCP iniciada</li>
              {linhas.map((l, k) => <li key={k}>{l}</li>)}
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              <button type="button" className="botao-link" onClick={copiar}>{copiado ? 'Copiado' : 'Copiar para o prontuário'}</button>
              <button type="button" className="botao-link" disabled={!p.eventos.length} onClick={() => setP({ ...p, eventos: p.eventos.slice(0, -1) })}>Desfazer o último</button>
              <button type="button" className="botao-link perigo" onClick={() => { if (window.confirm('Apagar este registro e começar outro?')) setP(null) }}>Nova parada</button>
            </div>
          </details>
        </>
      ) : null}

      <div className="rotulo">Causas que têm tratamento</div>
      <Checklist itens={CAUSAS_PARADA.map(([n, t]) => `${n}: ${t}`)} marcados={causas} alternar={altCausas} />
      <details className="cartao">
        <summary>Capnografia, situações especiais e quando parar</summary>
        <ul>
          <li><b>Com tubo:</b> comprimir sem pausa e ventilar 1 vez a cada 6 segundos. Criança: a cada 2 a 3 segundos.</li>
          <li><b>Capnografia abaixo de 10:</b> comprimir melhor. Subiu 10 ou mais de repente: pode ter voltado o pulso.</li>
          <li><b>De rotina, não fazer:</b> cálcio, bicarbonato, magnésio, atropina. Torsades de pointes: magnésio 2 g.</li>
          <li><b>FV que não sai depois de 3 choques:</b> conferir as pás, trocar para frente e costas. Ganho ainda não provado.</li>
          <li><b>Gestante com barriga no umbigo ou acima:</b> empurrar o útero para a esquerda com a mão. Preparar a cesárea já: bebê fora em 5 minutos.</li>
          <li><b>Afogado, criança e engasgado:</b> ventilar é tão importante quanto comprimir. Começar com ventilações.</li>
          <li><b>Overdose de opioide:</b> naloxona, sem atrasar a RCP.</li>
          <li><b>Pensar em parar:</b> intubado com capnografia abaixo de 10 depois de 20 minutos, sem ritmo chocável e sem causa tratável. Decidir com a equipe, nunca por um dado só. Não vale para frio, intoxicação e criança.</li>
        </ul>
      </details>
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/plantao/intubacao" className="botao-link">Intubação: dose por peso →</Link>
        <Link to="/plantao/drogas-bomba" className="botao-link">Noradrenalina e outras em bomba →</Link>
        <Link to="/plantao/reanimacao-neonatal" className="botao-link">Bebê na sala de parto →</Link>
      </div>
      <Fonte id="aha-destaques-2025" />
      <Fonte id="afya-acls-2025" />
      <Fonte id="aha-pals-algoritmo-2025" />
      <Fonte id="afya-pals-2025" />
    </>
  )
}

function LinhaDroga({ l }: { l: Linha }) {
  return (
    <span>• <b>{l.nome}</b> {l.dose}: <b>{faixa(l.ml)} mL</b> ({faixa(l.mg)} {l.nome === 'Fentanil' ? 'mcg' : 'mg'}). {l.nota ? `${l.nota} ` : ''}<small style={{ fontWeight: 500 }}>{l.apresentacao}</small></span>
  )
}

export function Intubacao() {
  const [idade, setIdade] = useState<number>(0)
  const [peso, setPeso] = useState('')
  const [sit, setSit] = useState<number>(0)
  const [anos, setAnos] = useState('')
  const [altura, setAltura] = useState('')
  const [sexo, setSexo] = useState<'F' | 'M'>('F')
  const [n, altN] = useConjunto()
  const d = dosesIntubacao(num(peso), sit, (['adulto', 'crianca', 'bebe'] as const)[idade])
  const tubo = tuboCrianca(num(anos))
  const vc = volumeCorrente(num(altura), sexo)
  return (
    <>
      <h2 className="titulo-secao">Intubação: dose por peso</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Oxigênio, pressão e plano B antes do remédio. Quem para na intubação, em geral, estava com pressão ou oxigênio baixos.</div></div>
      <Opcoes titulo="Quem" opcoes={['Adulto', 'Criança (1 ano ou mais)', 'Bebê (menos de 1 ano)']} valor={idade} onChange={setIdade} />
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {peso !== '' && !d ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Conferir o peso: vale de 2 a 250 kg.</div></div> : null}
      <Opcoes titulo="Como está" opcoes={SITUACOES_IOT} valor={sit} onChange={setSit} />
      {sit === 1 ? (
        <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Subir a pressão antes: soro e noradrenalina já correndo. Sem bomba pronta, adrenalina em bolus pequeno (veja abaixo).</div></div>
      ) : null}
      {d ? (
        <div className="resultado r-intermediario" aria-live="polite" style={{ ...ESTILO_RES, gap: 8 }}>
          {d.pre ? <><div className="resultado-rotulo">1. Antes (opcional)</div><div style={ESTILO_LINHAS}><LinhaDroga l={d.pre} /></div></> : null}
          <div className="resultado-rotulo">{d.pre ? '2' : '1'}. Dormir: escolher um</div>
          <div style={{ ...ESTILO_LINHAS, gap: 6 }}>{d.sedativos.map((l) => <LinhaDroga key={l.nome} l={l} />)}</div>
          <div className="resultado-rotulo">{d.pre ? '3' : '2'}. Relaxar, logo em seguida{n.size ? '' : ': escolher um'}</div>
          <div style={{ ...ESTILO_LINHAS, gap: 6 }}>{d.bloqueadores.filter((l) => !(n.size && l.nome === 'Succinilcolina')).map((l) => <LinhaDroga key={l.nome} l={l} />)}</div>
        </div>
      ) : null}
      <div className="rotulo">Succinilcolina: não usar se</div>
      <Checklist itens={SEM_SUCCINILCOLINA} marcados={n} alternar={altN} />
      {n.size ? <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Usar rocurônio. A succinilcolina saiu da lista acima.</div></div> : null}

      <details className="cartao">
        <summary>Passo a passo</summary>
        <ol>
          <li>Monitor, 2 acessos, aspirador ligado, tubo testado com fio-guia, bougie, máscara laríngea e material de cricotireoidostomia na mão.</li>
          <li>Orelha na altura do esterno. Cabeceira elevada se obeso.</li>
          <li>Oxigênio a 100% por 3 minutos, com máscara bem vedada. Deixar cateter de oxigênio no nariz durante a tentativa.</li>
          <li>Dizer em voz alta: quem faz, dose de cada remédio, saturação em que para (93%) e plano B.</li>
          <li>Sedativo e, logo depois, relaxante. Esperar 60 segundos.</li>
          <li>Tentativa de até 30 segundos. Caiu a saturação: parar e ventilar com o ambu.</li>
          <li>Confirmar com capnografia, em onda. Ouvir os dois lados. Raio-X depois.</li>
        </ol>
      </details>
      <details className="cartao">
        <summary>Tubo</summary>
        <ul>
          <li>Mulher: 7,0 a 7,5, preso em 21 cm. Homem: 7,5 a 8,0, em 23 cm.</li>
        </ul>
        <Campo rotulo="Idade da criança" valor={anos} onChange={setAnos} unidade="anos" />
        {tubo ? <div className="resultado r-baixo" aria-live="polite" style={ESTILO_RES}><div className="resultado-rotulo">Tubo {tubo.tubo} sem balonete</div><div style={ESTILO_LINHAS}><span>• Com balonete: meio número menor.</span><span>• Entra pela boca: {tubo.cm} cm.</span><span>• Deixar um maior e um menor abertos.</span></div></div> : <p className="ajuda" style={{ margin: 0, fontSize: 14 }}>Bebê: digitar em fração. 6 meses é 0,5.</p>}
      </details>
      <details className="cartao">
        <summary>Não consigo intubar</summary>
        <ul>
          <li>Ventilar com o ambu, 2 pessoas e cânula de Guedel. Subiu a saturação: mudar algo (posição, lâmina, bougie, quem faz) e tentar de novo. No máximo 2 ou 3 vezes.</li>
          <li>Não ventila bem: máscara laríngea.</li>
          <li><b>Não intuba e não ventila: cricotireoidostomia já.</b> Corte vertical na pele, horizontal na membrana, bougie e tubo 6,0.</li>
          <li>Criança pequena: por agulha.</li>
        </ul>
      </details>
      <details className="cartao">
        <summary>Depois do tubo: ventilador e sedação</summary>
        <Sexo valor={sexo} onChange={setSexo} />
        <Campo rotulo="Altura" valor={altura} onChange={setAltura} unidade="cm" />
        {vc ? <div className="resultado r-baixo" aria-live="polite" style={ESTILO_RES}><div style={{ fontWeight: 800, fontSize: 17 }}>Volume corrente: {fmt(vc.ml[0], 0)} a {fmt(vc.ml[1], 0)} mL</div><div style={ESTILO_LINHAS}><span>• 6 a 8 mL/kg do peso previsto pela altura ({vc.peso} kg), não do peso real.</span></div></div> : null}
        <ul>
          <li>Começo: frequência 14 a 18, PEEP 5, oxigênio a 100% e baixar para saturação de 92 a 96%. Pressão de platô até 30.</li>
          <li>Asma e DPOC: frequência 8 a 12 e bastante tempo para soltar o ar. Pressão despencou: soltar o tubo do ventilador e deixar o ar sair.</li>
          <li>Trauma de crânio: PaCO2 de 35 a 40, cabeceira a 30 graus.</li>
          <li>Acidose grave: manter a frequência alta que a pessoa já fazia.</li>
          <li>O rocurônio dura mais que o sedativo. Começar analgesia e sedação em bomba na hora.</li>
          <li><b>Piorou:</b> tubo saiu do lugar, entupiu, pneumotórax ou defeito no ventilador. Desconectar e ambuzar.</li>
        </ul>
      </details>
      <details className="cartao" open={sit === 1}>
        <summary>Pressão caiu: adrenalina em bolus pequeno</summary>
        <ul>
          <li>Ampola de 1 mg + 9 mL de soro. Tirar 1 mL disso e juntar mais 9 mL de soro: fica 10 mcg por mL. Escrever na seringa.</li>
          <li>Adulto: 0,5 a 2 mL (5 a 20 mcg), a cada 2 a 5 minutos, até a bomba de noradrenalina correr.</li>
          <li>São 2 diluições. Errar uma dá 10 vezes a dose: conferir em dupla.</li>
        </ul>
      </details>
      <div className="cartao" style={{ gap: 8 }}><Link to="/plantao/drogas-bomba" className="botao-link">Sedação e noradrenalina em bomba →</Link></div>
      <Fonte id="ufgd-sri-pediatria-2024" />
      <Fonte id="msd-drogas-intubacao" />
      <Fonte id="sesa-pr-intubacao-2021" />
    </>
  )
}

export function DrogasBomba() {
  const [id, setId] = useState('noradrenalina')
  const [prep, setPrep] = useState(0)
  const [peso, setPeso] = useState('')
  const [dose, setDose] = useState('')
  const [ml, setMl] = useState('')
  const [ch, setCh] = useState<number | null>(null)
  const d = DROGAS.find((x) => x.id === id)!
  const pr = d.preparos[prep] ?? d.preparos[0]
  const kg = num(peso)
  const pesa = usaPeso(d.unidade)
  const pesoOk = !pesa || vazaoBomba(d.unidade, pr.conc, 1, kg) !== null
  const v = vazaoBomba(d.unidade, pr.conc, num(dose), kg)
  const inv = doseBomba(d.unidade, pr.conc, num(ml), kg)
  const fora = (x: number | undefined | null) => (x === undefined || x === null ? null : x > d.max * 1.0001 ? `Acima do máximo usual (${fmt(d.max, 3)} ${d.unidade}). Conferir.` : x < d.min * 0.9999 ? `Abaixo da faixa usual (a partir de ${fmt(d.min, 3)} ${d.unidade}).` : null)
  const aviso = fora(num(dose)) ?? fora(inv)
  const conc = id === 'vasopressina' ? `${fmt(pr.conc, 2)} UI/mL` : pr.conc >= 1000 ? `${fmt(pr.conc / 1000, 2)} mg/mL` : `${fmt(pr.conc, 0)} mcg/mL`
  const grupos = [...new Set(DROGAS.map((x) => x.grupo))]
  return (
    <>
      <h2 className="titulo-secao">Drogas em bomba</h2>
      {grupos.map((g) => (
        <div key={g} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div className="rotulo">{g}</div>
          <div className="chips" style={{ flexWrap: 'wrap' }}>
            {DROGAS.filter((x) => x.grupo === g).map((x) => (
              <button key={x.id} type="button" className="chip" aria-pressed={x.id === id} onClick={() => { setId(x.id); setPrep(0); setDose(''); setMl('') }}>{x.nome}</button>
            ))}
          </div>
        </div>
      ))}
      <div className="cartao" style={{ gap: 6 }}>
        <b>{d.nome}</b>
        <span>{d.uso}</span>
        {d.preparos.length > 1 ? (
          <div className="chips">{d.preparos.map((x, k) => <button key={x.nome} type="button" className="chip" aria-pressed={k === prep} onClick={() => setPrep(k)}>{x.nome}</button>)}</div>
        ) : null}
        <span><b>Preparo:</b> {pr.como}. Fica {conc}.</span>
        <span><b>Dose:</b> {fmt(d.min, 3)} a {fmt(d.max, 3)} {d.unidade}. Começar com {fmt(d.inicio, 3)}.</span>
      </div>
      {pesa ? <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" /> : null}
      {pesa && peso !== '' && !pesoOk ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Conferir o peso: vale de 2 a 300 kg.</div></div> : null}
      {pesoOk ? (
        <>
          <table className="tabela-bomba" style={{ width: '100%', borderCollapse: 'collapse', background: 'var(--branco)', borderRadius: 12, overflow: 'hidden', fontVariantNumeric: 'tabular-nums' }}>
            <thead><tr style={{ textAlign: 'left', background: 'var(--verde-suave)' }}><th style={{ padding: '8px 12px' }}>{d.unidade}</th><th style={{ padding: '8px 12px' }}>mL/h</th></tr></thead>
            <tbody>
              {d.passos.map((x) => {
                const mlh = vazaoBomba(d.unidade, pr.conc, x, kg)!
                return <tr key={x} style={{ borderTop: '1px solid var(--borda)' }}><td style={{ padding: '8px 12px' }}>{fmt(x, 3)}{x === d.inicio ? ' (começo)' : ''}</td><td style={{ padding: '8px 12px', fontWeight: 700 }}>{fmt(mlh, mlh < 1 ? 2 : 1)}</td></tr>
              })}
            </tbody>
          </table>
          {vazaoBomba(d.unidade, pr.conc, d.inicio, kg)! < 1 ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Menos de 1 mL por hora a bomba não é precisa. Usar solução mais diluída, do protocolo da pediatria.</div></div> : null}
          <div className="grade-2">
            <Campo rotulo="Quero esta dose" valor={dose} onChange={(x) => { setDose(x); setMl('') }} unidade={d.unidade} />
            <Campo rotulo="Está correndo" valor={ml} onChange={(x) => { setMl(x); setDose('') }} unidade="mL/h" />
          </div>
          {v !== null || inv !== null ? (
            <div className={`resultado ${aviso ? 'r-alto' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
              <div style={{ fontWeight: 800, fontSize: 19 }}>{v !== null ? `${fmt(v, v < 1 ? 2 : 1)} mL/h na bomba` : `Está em ${fmt(inv!, 3)} ${d.unidade}`}</div>
              {aviso ? <div style={ESTILO_LINHAS}><span>• {aviso}</span></div> : null}
            </div>
          ) : null}
        </>
      ) : null}
      <ul>{d.cuidados.map((x) => <li key={x}>{x}</li>)}</ul>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Seu hospital pode diluir diferente. A conta só vale para o preparo escrito acima. Outro preparo: <Link to="/calculadoras/diluicao">calcular com a sua diluição</Link>.</div></div>
      <Opcoes titulo="Que choque é, e por onde começar" opcoes={CHOQUES.map((x) => x.nome)} valor={ch} onChange={setCh} />
      {ch !== null ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{CHOQUES[ch].pista}</div>
          <div style={ESTILO_LINHAS}>{CHOQUES[ch].conduta.map((x) => <span key={x}>• {x}</span>)}</div>
        </div>
      ) : null}
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/doencas/choque" className="botao-link">Choque: reconhecer e acompanhar →</Link>
        <Link to="/plantao/sepse" className="botao-link">Sepse →</Link>
      </div>
      <Fonte id={d.ref} />
      {d.ref !== 'incor-preparo-2021' ? <Fonte id="incor-preparo-2021" /> : null}
    </>
  )
}
