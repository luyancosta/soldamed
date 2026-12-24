import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Fonte } from '../components/Fonte'
import { Campo, num } from '../components/Formulario'
import { IconeAlerta, IconeSeta, IconeVoltar } from '../components/Icones'
import { AREAS_ATB, getInfeccao, infeccoes, type IdDroga, type Infeccao } from '../data/antibioticos'
import { ajusteRim, depuracao, dosePed, droga, esquemasAdulto, esquemasCrianca, intervalo, type Alergia } from '../lib/antibiotico'

const normalizar = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const br = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })

function Lista() {
  const [q, setQ] = useState('')
  const f = normalizar(q.trim())
  const achados = infeccoes.filter((x) => !f || normalizar(`${x.nome} ${x.apelidos}`).includes(f))
  return (
    <>
      <div className="topo"><Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link><h1>Antibiótico por infecção</h1></div>
      <main className="conteudo">
        <input className="campo" type="search" placeholder="Buscar: pneumonia, urina, vesícula…" aria-label="Buscar infecção" value={q} onChange={(e) => setQ(e.target.value)} />
        {AREAS_ATB.map((a) => {
          const itens = achados.filter((x) => x.area === a)
          return itens.length ? (
            <details key={a + (f ? 'x' : '')} className="grupo-recolhe" open={f ? true : undefined}>
              <summary>{a} <span className="texto-2">({itens.length})</span></summary>
              <div className="lista-compacta">{itens.map((x) => <Link key={x.id} to={`/antibioticos/${x.id}`}><span><b>{x.nome}</b></span><IconeSeta cor="var(--texto-2)" /></Link>)}</div>
            </details>
          ) : null
        })}
        {!achados.length ? <p className="texto-2">Nada com esse nome.</p> : null}
        <Link to="/calculadoras/antibioticos" className="link-lista">Antibiótico da criança em mL</Link>
        <Link to="/injetaveis" className="link-lista">Como diluir</Link>
        <p className="texto-2">Esquema para começar, em infecção que veio de casa. A resistência muda em cada cidade: se o seu hospital tem protocolo, vale o dele.</p>
      </main>
    </>
  )
}

function Escolha<T extends string>({ titulo, valor, opcoes, onChange }: { titulo: string; valor: T; opcoes: [T, string][]; onChange: (v: T) => void }) {
  return (
    <div className="escolha" role="radiogroup" aria-label={titulo}>
      <div className="escolha-titulo">{titulo}</div>
      <div className="escolhidos">{opcoes.map(([v, t]) => <button key={v} type="button" role="radio" aria-checked={valor === v} className="escolher" onClick={() => onChange(v)}>{t}</button>)}</div>
    </div>
  )
}
const Preparo = ({ d }: { d: IdDroga }) => { const id = droga(d).inj; return id ? <Link to={`/injetaveis/${id}`} className="link-discreto">Preparo</Link> : null }

function Detalhe({ f }: { f: Infeccao }) {
  const [quem, setQuem] = useState<'adulto' | 'crianca'>('adulto')
  const [alergia, setAlergia] = useState<Alergia>('nao')
  const [kg, setKg] = useState('')
  const [rim, setRim] = useState({ creat: '', idade: '', peso: '' })
  const [sexo, setSexo] = useState<'M' | 'F'>('M')
  const cl = depuracao(num(rim.creat), num(rim.idade), num(rim.peso), sexo)
  const adulto = esquemasAdulto(f, alergia)
  const crianca = esquemasCrianca(f, alergia)
  const p = num(kg)
  const notas = (f.notas ?? []).filter((x) => alergia !== 'nao' || !x.startsWith('Meropeném na'))
  const gestante = quem === 'adulto' ? [...new Set(adulto.flatMap((x) => x.itens.map((y) => droga(y.d).evitarGestante)).filter(Boolean))] : []
  return (
    <>
      <div className="topo"><Link to="/antibioticos" className="voltar" aria-label="Voltar"><IconeVoltar /></Link><h1>{f.nome}</h1></div>
      <main className="conteudo">
        {f.antes ? <section className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><ul className="lista-limpa">{f.antes.map((x) => <li key={x}>{x}</li>)}</ul></section> : null}
        <section className="cartao" style={{ gap: 16 }}>
          <Escolha titulo="Quem?" valor={quem} onChange={setQuem} opcoes={[['adulto', 'Adulto'], ['crianca', 'Criança']]} />
          <Escolha titulo="Alergia à penicilina?" valor={alergia} onChange={setAlergia} opcoes={[['nao', 'Não'], ['leve', 'Leve'], ['grave', 'Grave']]} />
          {alergia !== 'nao' ? <small className="texto-2">{alergia === 'leve' ? 'Leve: só manchas na pele, que surgiram dias depois. Pode cefalosporina.' : 'Grave: placas que coçam, inchaço, falta de ar ou queda da pressão, na 1ª hora. Nada de penicilina nem cefalosporina. Bolhas ou pele soltando também contam como grave.'}</small> : null}
          {quem === 'crianca' && crianca.length ? <Campo rotulo="Peso da criança" valor={kg} onChange={setKg} unidade="kg" /> : null}
        </section>
        {quem === 'crianca' && kg.trim() && !(p !== undefined && p >= 3 && p <= 60) ? <div className="aviso aviso-pequi" role="alert"><IconeAlerta cor="var(--alerta-icone)" /><div>Vale de 3 a 60 kg.</div></div> : null}
        <div aria-live="polite" className="esquemas">
          {quem === 'adulto' ? adulto.map((x, j) => (
            <section key={x.quando + j} className="cartao cartao-junto">
              <h2 className="secao-titulo">{x.quando}</h2>
              {x.itens.map((y) => {
                const aj = cl !== null ? ajusteRim(y.d, cl) : null
                return <div key={y.d} className="dose-peso"><b>{droga(y.d).nome}</b><span>{y.dose[0].toUpperCase() + y.dose.slice(1)}</span>{aj ? <span className="ajuste-rim"><b>Pelo rim:</b> {aj}</span> : null}<Preparo d={y.d} /></div>
              })}
              {x.dias ? <p><b>Tempo:</b> {x.dias}</p> : null}
            </section>
          )) : crianca.map((x, j) => (
            <section key={x.quando + j} className="cartao cartao-junto">
              <h2 className="secao-titulo">{x.quando}</h2>
              {x.itens.map((y) => {
                const d = dosePed(y, p)
                return (
                  <div key={y.d} className="dose-peso">
                    <b>{droga(y.d).nome}</b>
                    {d ? <span className="dose-valor">{d.mg[0] === d.mg[1] ? br(d.mg[0]) : `${br(d.mg[0])} a ${br(d.mg[1])}`} mg</span> : null}
                    <span>{y.via[0].toUpperCase() + y.via.slice(1)}, {intervalo(y.vezes)}</span>
                    <small className="texto-2">{y.dia[0] === y.dia[1] ? br(y.dia[0]) : `${br(y.dia[0])} a ${br(y.dia[1])}`} mg/kg por dia{y.nota ? ` (${y.nota})` : ''}. Máximo por dose: {br(y.maxDose)} mg{d?.teto ? ' (já no teto)' : ''}.</small>
                    <Preparo d={y.d} />
                  </div>
                )
              })}
              {x.dias ? <p><b>Tempo:</b> {x.dias}</p> : null}
            </section>
          ))}
          {quem === 'crianca' && !crianca.length ? <p>{f.criancaNota ?? 'Sem esquema infantil nas fontes lidas: discutir com o pediatra.'}</p> : null}
          {quem === 'crianca' && crianca.length && f.criancaNota ? <p className="texto-2">{f.criancaNota}</p> : null}
        </div>
        {quem === 'adulto' ? (
          <details className="grupo-recolhe">
            <summary>Ajustar pelo rim{cl !== null ? `: ${cl} mL/min` : ''}</summary>
            <section className="cartao">
              <div className="grade-2">
                <Campo rotulo="Creatinina" valor={rim.creat} onChange={(v) => setRim({ ...rim, creat: v })} unidade="mg/dL" />
                <Campo rotulo="Idade" valor={rim.idade} onChange={(v) => setRim({ ...rim, idade: v })} unidade="anos" />
                <Campo rotulo="Peso" valor={rim.peso} onChange={(v) => setRim({ ...rim, peso: v })} unidade="kg" />
                <Escolha titulo="Sexo" valor={sexo} onChange={setSexo} opcoes={[['M', 'Homem'], ['F', 'Mulher']]} />
              </div>
              <p className="texto-2">{cl !== null ? `Depuração de ${cl} mL/min. O ajuste aparece em cada remédio; sem aviso, a dose é a mesma.` : 'Preencha os três. O ajuste aparece em cada remédio.'} A 1ª dose é sempre inteira. Não vale com creatinina subindo nem em diálise.</p>
              <Fonte id="hc-uftm-ajuste-renal-2026" />
              <Fonte id="bula-levofloxacino" />
            </section>
          </details>
        ) : null}
        {gestante.length ? <section className="cartao cartao-junto"><h2 className="secao-titulo">Grávida</h2><ul className="lista-limpa">{gestante.map((x) => <li key={x}>{x}</li>)}</ul></section> : null}
        {notas.length ? <section className="cartao cartao-junto"><h2 className="secao-titulo">Atenção</h2><ul className="lista-limpa">{notas.map((x) => <li key={x}>{x}</li>)}</ul></section> : null}
        {f.veja?.map((v) => <Link key={v.rota} to={v.rota} className="link-lista">Ver: {v.nome}</Link>)}
        {f.refs.map((r) => <Fonte key={r} id={r} />)}
        {alergia !== 'nao' ? <><Fonte id="einstein-alergia-betalactamico" /><Fonte id="msd-cefalosporinas" /></> : null}
      </main>
    </>
  )
}

export function Antibioticos() {
  const f = getInfeccao(useParams().id)
  return f ? <Detalhe key={f.id} f={f} /> : <Lista />
}
