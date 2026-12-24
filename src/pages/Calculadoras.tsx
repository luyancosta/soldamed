import { useState } from 'react'
import { MenuTemas } from '../components/MenuTemas'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Campo, Opcoes, Sexo, fmt, num, numMilhar } from '../components/Formulario'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeVoltar } from '../components/Icones'
import { avaliarPeso, categoriaTfg, ckdEpi2021, cockcroftGault, GLASGOW, gravidadeGlasgow } from '../lib/escores'
import { concentracaoMcgPorMl, vazaoMlH } from '../lib/diluicao'
import { useModo } from '../lib/modo'
import { errosGaso, lerGasometria } from '../lib/gasometria'
import { ANTITERMICOS, calcularAntitermico } from '../lib/pediatria'
import { classificarIpss, IPSS_ITENS, IPSS_OPCOES } from '../lib/obstetricia'
import { AR_ITENS, LUPUS_GRUPOS, pontosAr, pontosLupus } from '../lib/reumato'
import { hidratacaoDengue } from '../lib/dengue'
import { ANTIBIOTICOS_PED, calcularAntibiotico } from '../lib/antibioticosPed'
import { GAD7_ITENS, classificarGad7, PHQ9_ITENS, PHQ9_OPCOES, calcularGestacao, classificarPhq9, formatarDataBR, formatarIG, hojeUTC, hollidaySegar, parseData } from '../lib/rodizios'

const ABAS = [
  { id: 'renal', nome: 'Função renal' },
  { id: 'gasometria', nome: 'Gasometria' },
  { id: 'glasgow', nome: 'Glasgow' },
  { id: 'peso', nome: 'IMC e cintura' },
  { id: 'diluicao', nome: 'Diluições' },
  { id: 'gestacao', nome: 'Gestação' },
  { id: 'hidratacao', nome: 'Hidratação pediátrica' },
  { id: 'antitermicos', nome: 'Antitérmicos (criança)' },
  { id: 'antibioticos', nome: 'Antibióticos (criança)' },
  { id: 'dengue', nome: 'Dengue (hidratação)' },
  { id: 'phq9', nome: 'PHQ-9' },
  { id: 'gad7', nome: 'GAD-7' },
  { id: 'ipss', nome: 'IPSS (próstata)' },
  { id: 'artrite-reumatoide', nome: 'Artrite reumatoide' },
  { id: 'lupus', nome: 'Lúpus' },
]

function Peso() {
  const [peso, setPeso] = useState('')
  const [altura, setAltura] = useState('')
  const [cintura, setCintura] = useState('')
  const r = avaliarPeso(num(peso) ?? NaN, num(altura) ?? NaN, num(cintura))
  const indicaPor30 = r ? r.imc >= 30 : false
  const indicaPor27 = r ? r.imc >= 27 && r.imc < 30 : false
  return (
    <>
      <h2 className="titulo-secao">IMC e cintura/altura</h2>
      <div className="grade-2">
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <Campo rotulo="Altura" valor={altura} onChange={setAltura} unidade="cm" />
        <Campo rotulo="Cintura" valor={cintura} onChange={setCintura} unidade="cm" />
      </div>
      <div className={`resultado ${r ? (r.imc >= 30 ? 'r-alto' : r.imc >= 25 ? 'r-intermediario' : 'r-baixo') : 'r-intermediario'}`} aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">{r ? `IMC ${fmt(r.imc)} kg/m² · ${r.classe}` : 'Informe peso e altura'}</div>
        {r ? (
          <div style={{ fontSize: 14.5, fontWeight: 600 }}>
            {r.rca !== undefined ? `Cintura/altura ${fmt(r.rca, 2)}${r.rcaAlta ? ' (acima de 0,5: excesso de gordura abdominal). ' : '. '}` : ''}
            {indicaPor30
              ? 'Remédio indicado junto com estilo de vida (IMC ≥30).'
              : indicaPor27 || r.rcaAlta
                ? 'Remédio indicado se houver complicação da adiposidade (diabetes, hipertensão, apneia, DHGM, artrose, DCV).'
                : 'Sem indicação de remédio para obesidade por esses critérios.'}
          </div>
        ) : null}
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/obesidade" className="botao-link">Resumo de obesidade →</Link>
        <Fonte id="abeso-farmaco-2026" />
      </div>
    </>
  )
}

function Gasometria() {
  const [v, setV] = useState({ ph: '', pco2: '', hco3: '', na: '', cl: '', albumina: '', pao2: '', fio2: '' })
  const [copiado, setCopiado] = useState(false)
  const e = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, num(x)])) as Record<keyof typeof v, number | undefined>
  const erros = errosGaso(e)
  const r = lerGasometria(e)
  const campo = (k: keyof typeof v, rotulo: string, unidade: string) => <Campo rotulo={rotulo} valor={v[k]} onChange={(x) => setV({ ...v, [k]: x })} unidade={unidade} />
  return (
    <>
      <h2 className="titulo-secao">Gasometria interpretada</h2>
      <div className="grade-2">
        {campo('ph', 'pH', '')}
        {campo('pco2', 'PaCO₂', 'mmHg')}
        {campo('hco3', 'HCO₃', 'mEq/L')}
        {campo('na', 'Sódio', 'mEq/L')}
        {campo('cl', 'Cloro', 'mEq/L')}
        {campo('albumina', 'Albumina', 'g/dL')}
        {campo('pao2', 'PaO₂', 'mmHg')}
        {campo('fio2', 'FiO₂', '%')}
      </div>
      {erros.map((x) => <div key={x} className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div>{x}</div></div>)}
      <div className={`resultado ${r && r.passos.some((p) => p.alerta) ? 'r-alto' : 'r-intermediario'}`} aria-live="polite">
        <div className="resultado-rotulo">{r ? r.titulo : 'Informe pH, PaCO₂ e HCO₃. Os outros são opcionais.'}</div>
      </div>
      {r ? (
        <>
          <ol className="cartao" style={{ margin: 0, paddingLeft: 34, gap: 8, fontSize: 'var(--fs-sm)', lineHeight: 1.5 }}>
            {r.passos.map((p) => <li key={p.nome}><b>{p.nome}:</b> {p.texto}</li>)}
          </ol>
          {r.causas.length ? <div className="cartao" style={{ gap: 6, fontSize: 'var(--fs-sm)' }}><b>Pensar em</b>{r.causas.map((c) => <span key={c}>{c}</span>)}</div> : null}
          <button type="button" className="botao botao-secundario" style={{ alignSelf: 'flex-start' }} onClick={async () => { try { await navigator.clipboard.writeText(r.linha); setCopiado(true); setTimeout(() => setCopiado(false), 2000) } catch { setCopiado(false) } }} aria-live="polite">{copiado ? 'Copiado!' : 'Copiar para o prontuário'}</button>
        </>
      ) : null}
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', gap: 6 }}>
        <span>Vale para sangue arterial. As contas mostram o que é compatível: a causa vem da história e do exame.</span>
        <Fonte id="msd-acido-base" />
        <Fonte id="gasometria-valores" />
      </div>
    </>
  )
}

function Renal() {
  const { modo } = useModo()
  const [cr, setCr] = useState('')
  const [idade, setIdade] = useState('')
  const [peso, setPeso] = useState('')
  const [sexo, setSexo] = useState<'F' | 'M'>('F')
  const tfg = ckdEpi2021(num(cr) ?? NaN, num(idade) ?? NaN, sexo)
  const cg = cockcroftGault(num(cr) ?? NaN, num(idade) ?? NaN, num(peso) ?? NaN, sexo)
  return (
    <>
      <h2 className="titulo-secao">Função renal (adulto)</h2>
      <Sexo valor={sexo} onChange={setSexo} />
      <div className="grade-2">
        <Campo rotulo="Creatinina" valor={cr} onChange={setCr} unidade="mg/dL" />
        <Campo rotulo="Idade" valor={idade} onChange={setIdade} unidade="anos" />
        <Campo rotulo="Peso (só para Cockcroft-Gault)" valor={peso} onChange={setPeso} unidade="kg" />
      </div>
      <div className="resultado r-baixo" aria-live="polite">
        <div className="num" style={{ fontSize: 38 }}>{fmt(tfg, 0)}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="resultado-rotulo">TFGe CKD-EPI 2021 · mL/min/1,73 m²</div>
          <div style={{ fontSize: 14.5, fontWeight: 600 }}>{categoriaTfg(tfg)}</div>
        </div>
      </div>
      <div className="cartao" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <div className="numero">{fmt(cg, 0)}</div>
        <div style={{ fontSize: 'var(--fs-sm)' }}>mL/min · Cockcroft-Gault (muitas bulas usam esta para ajuste de dose)</div>
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        {modo === 'didatico' ? <div><b>Por quê?</b> A SBN recomenda a CKD-EPI 2021, que não usa raça. Ela estima a TFG em pacientes estáveis; na lesão renal aguda, a creatinina ainda não refletiu a queda da função.</div> : null}
        <Fonte id="sbn-tfg-2024" />
      </div>
    </>
  )
}

function Glasgow() {
  const [o, setO] = useState<number | null>(null)
  const [v, setV] = useState<number | null>(null)
  const [m, setM] = useState<number | null>(null)
  const completo = o != null && v != null && m != null
  const total = (o ?? 0) + 1 + (v ?? 0) + 1 + (m ?? 0) + 1
  return (
    <>
      <h2 className="titulo-secao">Escala de Coma de Glasgow</h2>
      <Opcoes titulo="Abertura ocular" opcoes={GLASGOW.ocular} valor={o} onChange={setO} />
      <Opcoes titulo="Resposta verbal" opcoes={GLASGOW.verbal} valor={v} onChange={setV} />
      <Opcoes titulo="Resposta motora" opcoes={GLASGOW.motora} valor={m} onChange={setM} />
      <div className={`resultado ${completo ? (total <= 8 ? 'r-alto' : total <= 12 ? 'r-intermediario' : 'r-baixo') : 'r-baixo'}`} aria-live="polite">
        <div className="num">{completo ? total : '–'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="resultado-rotulo">{completo ? `O${o! + 1} V${v! + 1} M${m! + 1}` : 'Marque os três itens'}</div>
          {completo ? <div style={{ fontSize: 14.5, fontWeight: 600 }}>{gravidadeGlasgow(total)}</div> : null}
        </div>
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <div>Registre os três componentes, não só o total. Se um item não puder ser testado (ex.: intubado), anote "NT".</div>
        <Fonte id="glasgow" />
      </div>
    </>
  )
}

function Diluicao() {
  const [mg, setMg] = useState('')
  const [ml, setMl] = useState('')
  const [peso, setPeso] = useState('')
  const [dose, setDose] = useState('')
  const e = { massaMg: numMilhar(mg) ?? NaN, volumeMl: numMilhar(ml) ?? NaN, pesoKg: num(peso) ?? NaN }
  return (
    <>
      <h2 className="titulo-secao">Infusão contínua (mcg/kg/min → mL/h)</h2>
      <div className="aviso aviso-pequi">
        <IconeAlerta cor="var(--alerta-icone)" />
        <div>Use a diluição padrão e a faixa de dose do protocolo do seu serviço. A calculadora só faz a conta, não sugere valores. Com preparo pronto: <Link to="/plantao/drogas-bomba">drogas em bomba</Link>.</div>
      </div>
      <div className="grade-2">
        <Campo rotulo="Fármaco na solução" valor={mg} onChange={setMg} unidade="mg" />
        <Campo rotulo="Volume final" valor={ml} onChange={setMl} unidade="mL" />
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <Campo rotulo="Dose desejada" valor={dose} onChange={setDose} unidade="mcg/kg/min" />
      </div>
      <div className="resultado r-baixo" aria-live="polite">
        <div className="num">{fmt(vazaoMlH(e, num(dose) ?? NaN))}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="resultado-rotulo">mL/h na bomba</div>
          <div style={{ fontSize: 14, fontWeight: 600 }}>Concentração: {fmt(concentracaoMcgPorMl(e), 2)} mcg/mL</div>
        </div>
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45 }}>
        Fórmula: mL/h = dose (mcg/kg/min) × peso (kg) × 60 ÷ concentração (mcg/mL). Confira sempre com a dupla checagem da enfermagem.
      </div>
    </>
  )
}


function CampoData({ rotulo, valor, onChange }: { rotulo: string; valor: string; onChange: (v: string) => void }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 'var(--fs-sm)', fontWeight: 600 }}>
      {rotulo}
      <input type="date" className="campo" value={valor} onChange={(e) => onChange(e.target.value)} />
    </label>
  )
}

function Gestacao() {
  const [dum, setDum] = useState('')
  const [dataUsg, setDataUsg] = useState('')
  const [sem, setSem] = useState('')
  const [dias, setDias] = useState('')
  const hoje = hojeUTC()
  const usg = parseData(dataUsg) && num(sem) !== undefined ? { data: parseData(dataUsg)!, semanas: num(sem)!, dias: num(dias) ?? 0 } : null
  const r = calcularGestacao(hoje, parseData(dum), usg)
  return (
    <>
      <h2 className="titulo-secao">Idade gestacional e DPP</h2>
      <CampoData rotulo="DUM (primeiro dia da última menstruação)" valor={dum} onChange={setDum} />
      <div className="rotulo">USG mais precoce (opcional)</div>
      <CampoData rotulo="Data da USG" valor={dataUsg} onChange={setDataUsg} />
      <div className="grade-2">
        <Campo rotulo="IG na USG: semanas" valor={sem} onChange={setSem} unidade="sem" />
        <Campo rotulo="IG na USG: dias" valor={dias} onChange={setDias} unidade="dias" />
      </div>
      {r ? (
        <>
          <div className="resultado r-baixo" aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
            <div className="resultado-rotulo">Hoje · {r.trimestre} · {r.usarUsg ? 'pela USG' : 'pela DUM'}</div>
            <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 26 }}>{formatarIG(r.igFinal)}</div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>DPP: {formatarDataBR(r.dpp)}</div>
          </div>
          {r.diferenca !== undefined ? (
            <div className={`aviso ${r.usarUsg ? 'aviso-pequi' : 'aviso-verde'}`}>
              <IconeAlerta cor={r.usarUsg ? 'var(--alerta-icone)' : 'var(--verde)'} />
              <div>Diferença DUM × USG: {r.diferenca} dia(s); limite para a IG desta USG: {r.limite} dias. {r.usarUsg ? 'Corrigir a datação pela USG.' : 'Manter a DUM.'}</div>
            </div>
          ) : null}
        </>
      ) : (
        <div className="cartao" style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-2)' }}>Informe a DUM e/ou a USG.</div>
      )}
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <div>A USG mais precoce define a datação quando a diferença para a DUM passa do limite da idade gestacional em que foi feita. DPP = DUM + 280 dias.</div>
        <Fonte id="datacao-ig" />
      </div>
    </>
  )
}

function Hidratacao() {
  const [peso, setPeso] = useState('')
  const r = hollidaySegar(num(peso) ?? NaN)
  return (
    <>
      <h2 className="titulo-secao">Hidratação venosa de manutenção</h2>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      <div className="resultado r-baixo" aria-live="polite">
        <div className="num" style={{ fontSize: 36 }}>{r ? fmt(r.mlHora, 0) : '–'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="resultado-rotulo">mL/h (Holliday-Segar)</div>
          <div style={{ fontSize: 14.5, fontWeight: 600 }}>{r ? `${fmt(r.mlDia, 0)} mL/dia` : 'Informe o peso'}</div>
        </div>
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <div>100 mL/kg até 10 kg + 50 mL/kg de 10 a 20 kg + 20 mL/kg acima de 20 kg, por dia. Prefira solução isotônica (a mais usada: sódio 136 mEq/L e potássio 25 mEq/L, com glicose) e reavalie diurese, sódio e peso. Não vale para reposição de perdas nem para choque.</div>
        <Fonte id="sbp-hidratacao-2025" />
      </div>
    </>
  )
}

function Phq9() {
  const [r, setR] = useState<(number | null)[]>(Array(9).fill(null))
  const completos = r.filter((x) => x !== null).length
  const total = r.reduce<number>((s, x) => s + (x ?? 0), 0)
  const c = classificarPhq9(total)
  const item9 = (r[8] ?? 0) > 0
  return (
    <>
      <h2 className="titulo-secao">PHQ-9 (rastreio de depressão)</h2>
      <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-corpo)' }}>Nas últimas 2 semanas, com que frequência o paciente foi incomodado por:</div>
      {PHQ9_ITENS.map((t, i) => (
        <Opcoes key={t} titulo={`${i + 1}. ${t}`} opcoes={PHQ9_OPCOES.map((o, j) => `${o} (${j})`)} valor={r[i]} onChange={(j) => { const n = [...r]; n[i] = j; setR(n) }} />
      ))}
      {item9 ? (
        <div className="aviso aviso-vermelho" role="alert">
          <IconeAlerta cor="var(--vermelho-escuro)" />
          <div><b>Item 9 positivo:</b> avaliar risco de suicídio agora, na consulta (ideação, plano, meios, tentativas prévias). Em risco imediato, não deixe a pessoa sozinha e acione o SAMU (192). Apoio emocional: CVV, 188, 24 horas, gratuito.</div>
        </div>
      ) : null}
      <div className={`resultado r-${completos === 9 ? c.nivel : 'baixo'}`} aria-live="polite">
        <div className="num">{completos === 9 ? total : '–'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="resultado-rotulo">{completos === 9 ? c.faixa : `Responda os 9 itens (${completos}/9)`}</div>
          {completos === 9 ? <div style={{ fontSize: 14, fontWeight: 600 }}>{total >= 9 ? 'Rastreio positivo: confirmar diagnóstico na avaliação clínica.' : 'Rastreio negativo.'}</div> : null}
        </div>
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <div>Instrumento de rastreio, não de diagnóstico. No estudo brasileiro de validação, o ponto de corte ≥ 9 teve o melhor equilíbrio entre sensibilidade e especificidade.</div>
        <Fonte id="phq9-br" />
        <Fonte id="cvv-188" />
      </div>
    </>
  )
}


function Ipss() {
  const [r, setR] = useState<(number | null)[]>(Array(7).fill(null))
  const completos = r.filter((x) => x !== null).length
  const total = r.reduce<number>((s, x) => s + (x ?? 0), 0)
  const c = classificarIpss(total)
  const mudar = (i: number, j: number | null) => { const n = [...r]; n[i] = j; setR(n) }
  return (
    <>
      <h2 className="titulo-secao">IPSS (sintomas da próstata)</h2>
      <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-corpo)' }}>No último mês, com que frequência:</div>
      {IPSS_ITENS.map((t, i) => (
        <Opcoes key={t} titulo={`${i + 1}. ${t}`} opcoes={IPSS_OPCOES.map((o, j) => `${o} (${j})`)} valor={r[i]} onChange={(j) => mudar(i, j)} />
      ))}
      <Opcoes titulo="7. Quantas vezes levantou à noite para urinar" opcoes={['Nenhuma (0)', '1 vez (1)', '2 vezes (2)', '3 vezes (3)', '4 vezes (4)', '5 ou mais (5)']} valor={r[6]} onChange={(j) => mudar(6, j)} />
      <div className={`resultado r-${completos === 7 ? c.nivel : 'baixo'}`} aria-live="polite">
        <div className="num">{completos === 7 ? total : '–'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="resultado-rotulo">{completos === 7 ? c.faixa : `Responda os 7 itens (${completos}/7)`}</div>
          {completos === 7 ? <div style={{ fontSize: 14, fontWeight: 600 }}>{c.conduta}</div> : null}
        </div>
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <div>Mede o incômodo, não o câncer. Perguntar também quanto isso atrapalha a vida.</div>
        <Link to="/doencas/hpb" className="botao-link">Resumo da próstata aumentada →</Link>
        <Fonte id="jundiai-urologia-2023" />
      </div>
    </>
  )
}

function Antitermicos() {
  const [peso, setPeso] = useState('')
  const [idade, setIdade] = useState('')
  const [unidade, setUnidade] = useState<'dias' | 'meses' | 'anos'>('meses')
  const [id, setId] = useState<'paracetamol' | 'dipirona' | 'ibuprofeno'>('paracetamol')
  const [conc, setConc] = useState('')
  const a = ANTITERMICOS.find((x) => x.id === id)!
  const idadeNum = num(idade)
  const idadeDias = idadeNum === undefined ? undefined : idadeNum * (unidade === 'dias' ? 1 : unidade === 'meses' ? 30.4 : 365)
  const r = calcularAntitermico(a, num(peso) ?? NaN, idadeDias, num(conc))
  return (
    <>
      <h2 className="titulo-secao">Antitérmicos em pediatria</h2>
      <div className="aviso aviso-pequi">
        <IconeAlerta cor="var(--alerta-icone)" />
        <div>Calcule em mg e mL, nunca em gotas: o tamanho da gota muda entre frascos. Use a concentração escrita no rótulo do frasco que a família tem.</div>
      </div>
      <div className="abas" role="tablist" aria-label="Medicamento">
        {ANTITERMICOS.map((x) => (
          <button key={x.id} role="tab" aria-selected={id === x.id} onClick={() => setId(x.id)}>{x.nome}</button>
        ))}
      </div>
      <div className="grade-2">
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <Campo rotulo="Concentração do rótulo" valor={conc} onChange={setConc} unidade="mg/mL" />
        <Campo rotulo="Idade" valor={idade} onChange={setIdade} unidade="" />
        <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 'var(--fs-sm)', fontWeight: 600 }}>
          Unidade da idade
          <select className="campo" value={unidade} onChange={(e) => setUnidade(e.target.value as 'dias' | 'meses' | 'anos')}>
            <option value="dias">dias</option>
            <option value="meses">meses</option>
            <option value="anos">anos</option>
          </select>
        </label>
      </div>
      {r?.bloqueado ? (
        <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div>{r.bloqueado}</div></div>
      ) : (
        <div className="resultado r-baixo" aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
          <div className="resultado-rotulo">{a.nome} · {a.mgKgMin}–{a.mgKgMax} mg/kg/dose, {a.intervalo}</div>
          <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 26 }}>{r ? `${fmt(r.mgMin, 0)}–${fmt(r.mgMax, 0)} mg por dose` : 'Informe o peso'}</div>
          {r?.mlMin !== undefined ? <div style={{ fontSize: 16, fontWeight: 700 }}>= {fmt(r.mlMin, 2)}–{fmt(r.mlMax!, 2)} mL por dose</div> : r ? <div style={{ fontSize: 14 }}>Informe a concentração do rótulo para ver em mL.</div> : null}
          {r?.maxDiaMg ? <div style={{ fontSize: 14, fontWeight: 600 }}>Máximo por dia: {fmt(r.maxDiaMg, 0)} mg</div> : null}
        </div>
      )}
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <div>{a.observacao}</div>
        <div>Dar antitérmico quando a febre causa desconforto (choro, irritabilidade, sono ruim), não por um número fixo. Não alternar nem associar antitérmicos: mesmo mecanismo, sem benefício e com mais risco de intoxicação. Não usar AAS (síndrome de Reye). Suspeita de dengue: paracetamol ou dipirona, sem anti-inflamatórios. Não ultrapassar a dose de adulto da bula em crianças maiores.</div>
        <Fonte id="sbp-febre-2025" />
      </div>
    </>
  )
}

function Antibioticos() {
  const [peso, setPeso] = useState('')
  const [id, setId] = useState(ANTIBIOTICOS_PED[0].id)
  const [conc, setConc] = useState('')
  const a = ANTIBIOTICOS_PED.find((x) => x.id === id)!
  const r = calcularAntibiotico(a, num(peso) ?? NaN, num(conc))
  const faixa = a.mgKgDiaMin === a.mgKgDiaMax ? `${a.mgKgDiaMin}` : `${a.mgKgDiaMin}–${a.mgKgDiaMax}`
  const doseTxt = (x: number, y: number, casas: number) => (Math.abs(x - y) < 0.005 ? fmt(x, casas) : `${fmt(x, casas)}–${fmt(y, casas)}`)
  return (
    <>
      <h2 className="titulo-secao">Antibióticos orais em pediatria</h2>
      <div className="aviso aviso-pequi">
        <IconeAlerta cor="var(--alerta-icone)" />
        <div>Confira a concentração no rótulo do frasco: a mesma amoxicilina existe em 250 mg/5 mL (50 mg/mL) e 400 mg/5 mL (80 mg/mL). Dose em mL, com seringa dosadora.</div>
      </div>
      <div className="abas" role="tablist" aria-label="Antibiótico">
        {ANTIBIOTICOS_PED.map((x) => (
          <button key={x.id} role="tab" aria-selected={id === x.id} onClick={() => { setId(x.id); setConc('') }}>{x.curto}</button>
        ))}
      </div>
      <div className="grade-2">
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <Campo rotulo="Concentração do rótulo" valor={conc} onChange={setConc} unidade="mg/mL" />
      </div>
      <div className="chips" role="group" aria-label="Concentrações comuns">
        {a.concentracoes.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={num(conc) === c} onClick={() => setConc(String(c))}>{c} mg/mL ({c * 5} mg/5 mL)</button>
        ))}
      </div>
      <div className="resultado r-baixo" aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">{a.nome} · {faixa} mg/kg/dia, {a.intervalo}</div>
        <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 26 }}>{r ? `${doseTxt(r.mgDoseMin, r.mgDoseMax, 0)} mg por dose` : 'Informe o peso'}</div>
        {r?.mlDoseMin !== undefined ? <div style={{ fontSize: 16, fontWeight: 700 }}>= {doseTxt(r.mlDoseMin, r.mlDoseMax!, 1)} mL por dose, {a.intervalo}</div> : r ? <div style={{ fontSize: 14 }}>Informe a concentração para ver em mL.</div> : null}
        {r?.limitada ? <div style={{ fontSize: 14, fontWeight: 600 }}>Limitado à dose máxima ({a.maxPorDoseMg ? `${a.maxPorDoseMg} mg por dose` : `${a.maxPorDiaMg} mg por dia`}).</div> : null}
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <div>{a.uso}</div>
        <div>Não passar da dose de adulto. Confirmar alergias e ajustar na doença renal.</div>
        <Fonte id="hcfmusp-antimicrobianos-aps-2024" />
      </div>
    </>
  )
}

function Dengue() {
  const [peso, setPeso] = useState('')
  const [crianca, setCrianca] = useState(false)
  const h = hidratacaoDengue(num(peso) ?? NaN, crianca)
  const L = (ml: number) => (ml >= 1000 ? `${fmt(ml / 1000, 1)} L` : `${fmt(ml, 0)} mL`)
  return (
    <>
      <h2 className="titulo-secao">Dengue: volumes de hidratação</h2>
      <div className="abas" role="radiogroup" aria-label="Paciente">
        <button role="radio" aria-checked={!crianca} onClick={() => setCrianca(false)}>Adulto</button>
        <button role="radio" aria-checked={crianca} onClick={() => setCrianca(true)}>Criança (&lt;13 anos)</button>
      </div>
      <div className="grade-2">
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      </div>
      {h ? (
        <>
          <div className="resultado r-baixo" aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
            <div className="resultado-rotulo">Grupos A e B · hidratação oral ({h.mlKgDia} mL/kg/dia)</div>
            <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 26 }}>{L(h.totalDia)} por dia</div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>{L(h.sro)} de soro de reidratação oral + {L(h.caseiros)} de água, sucos e chás</div>
            <div style={{ fontSize: 14 }}>Oferecer cerca de {L(h.primeiras6h)} nas primeiras 4 a 6 horas.</div>
          </div>
          <div className="resultado r-intermediario" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
            <div className="resultado-rotulo">Grupo C · sinal de alarme (SF 0,9%)</div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>1ª hora: {L(h.grupoC1aHora)} (10 mL/kg). Reavaliar.</div>
            <div style={{ fontSize: 14 }}>Cada fase de expansão: até {L(h.grupoCFaseMax)} em 2 h (repetir até 3 vezes). Melhorou: {L(h.manutencao6h)} em 6 h, depois {L(h.manutencao8h)} em 8 h.</div>
          </div>
          <div className="resultado r-alto" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
            <div className="resultado-rotulo">Grupo D · choque</div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>SF 0,9% {L(h.grupoDBolus)} (20 mL/kg) em até 20 minutos, até 3 vezes. Reavaliar a cada 15–30 min.</div>
          </div>
        </>
      ) : (
        <div className="resultado r-baixo"><div>Informe o peso.</div></div>
      )}
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <div>Febre e dor: paracetamol ou dipirona. Não usar anti-inflamatórios, AAS nem corticoide.</div>
        <div>Manter a hidratação durante a febre e por 24–48 h depois que ela passar. A classificação em grupos está em <Link to="/doencas/dengue" style={{ textDecoration: 'underline' }}>Doenças → Dengue</Link>.</div>
        <Fonte id="ms-dengue-2024" />
      </div>
    </>
  )
}

function Gad7() {
  const [r, setR] = useState<(number | null)[]>(Array(7).fill(null))
  const completos = r.filter((x) => x !== null).length
  const total = r.reduce<number>((s, x) => s + (x ?? 0), 0)
  const c = classificarGad7(total)
  return (
    <>
      <h2 className="titulo-secao">GAD-7 (ansiedade generalizada)</h2>
      <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-corpo)' }}>Nas últimas 2 semanas, com que frequência o paciente foi incomodado por:</div>
      {GAD7_ITENS.map((t, i) => (
        <Opcoes key={t} titulo={`${i + 1}. ${t}`} opcoes={PHQ9_OPCOES.map((o, j) => `${o} (${j})`)} valor={r[i]} onChange={(j) => { const n = [...r]; n[i] = j; setR(n) }} />
      ))}
      <div className={`resultado r-${completos === 7 ? c.nivel : 'baixo'}`} aria-live="polite">
        <div className="num">{completos === 7 ? total : '–'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="resultado-rotulo">{completos === 7 ? c.faixa : `Responda os 7 itens (${completos}/7)`}</div>
          {completos === 7 ? <div style={{ fontSize: 14, fontWeight: 600 }}>{total >= 10 ? 'Sugere ansiedade clinicamente relevante: confirmar na avaliação clínica.' : 'Abaixo do ponto de atenção (10).'}</div> : null}
        </div>
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <div>Instrumento de rastreio. As faixas vêm do estudo original; a versão brasileira teve a estrutura validada.</div>
        <Fonte id="gad7" />
      </div>
    </>
  )
}

function ArtriteReumatoide() {
  const [r, setR] = useState<(number | null)[]>(Array(4).fill(null))
  const n = r.filter((x) => x !== null).length
  const total = pontosAr(r)
  return (
    <>
      <h2 className="titulo-secao">Artrite reumatoide (critérios de 2010)</h2>
      <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-corpo)' }}>Só para quem tem pelo menos 1 articulação inchada sem outra explicação.</div>
      {AR_ITENS.map((it, i) => (
        <Opcoes key={it.titulo} titulo={it.titulo} opcoes={it.opcoes.map(([o, p]) => `${o} (${p})`)} valor={r[i]} onChange={(j) => { const x = [...r]; x[i] = j; setR(x) }} />
      ))}
      <div className={`resultado r-${total >= 6 ? 'alto' : 'baixo'}`} aria-live="polite">
        <div className="num">{n ? total : '–'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="resultado-rotulo">{total >= 6 ? 'Artrite reumatoide (6 ou mais)' : n < 4 ? `Responda os 4 itens (${n}/4)` : 'Não fecha agora (menos de 6)'}</div>
          {total >= 6 ? <div style={{ fontSize: 14, fontWeight: 600 }}>Encaminhar ao reumatologista e começar o tratamento cedo.</div> : n === 4 ? <div style={{ fontSize: 14, fontWeight: 600 }}>Repetir com o tempo. A suspeita clínica forte também encaminha.</div> : null}
        </div>
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/artrite-reumatoide" className="botao-link">Tratamento da artrite reumatoide →</Link>
        <Fonte id="pcdt-artrite-reumatoide-2026" />
      </div>
    </>
  )
}

function Lupus() {
  const [fan, setFan] = useState<number | null>(null)
  const [m, setM] = useState<Set<string>>(new Set())
  const r = pontosLupus(m)
  const alternar = (k: string) => { const n = new Set(m); if (n.has(k)) n.delete(k); else n.add(k); setM(n) }
  return (
    <>
      <h2 className="titulo-secao">Lúpus (critérios de 2019)</h2>
      <Opcoes titulo="FAN de 1:80 ou mais, em algum momento" opcoes={['Sim', 'Não']} valor={fan} onChange={setFan} />
      {fan === 1 ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Sem FAN positivo, não classifica como lúpus por estes critérios.</div></div> : null}
      {fan === 0 ? (
        <>
          <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--texto-corpo)' }}>Marque só o que não tem explicação melhor. Em cada grupo conta o item de maior valor.</div>
          {LUPUS_GRUPOS.map((g, i) => (
            <fieldset key={g.titulo} style={{ border: 0, padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <legend className="rotulo" style={{ marginBottom: 6 }}>{g.titulo}</legend>
              {g.itens.map(([t, p], j) => (
                <button key={t} type="button" className="criterio" aria-pressed={m.has(`${i}-${j}`)} onClick={() => alternar(`${i}-${j}`)}>
                  <span className="letra">{m.has(`${i}-${j}`) ? '✓' : p}</span>
                  <span style={{ flex: 1, fontSize: 14 }}>{t}</span>
                </button>
              ))}
            </fieldset>
          ))}
          <div className={`resultado r-${r.classifica ? 'alto' : 'baixo'}`} aria-live="polite">
            <div className="num">{r.total}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div className="resultado-rotulo">{r.classifica ? 'Lúpus (10 ou mais)' : r.total >= 10 ? 'Falta um achado clínico' : 'Não fecha (menos de 10)'}</div>
              {r.classifica ? <div style={{ fontSize: 14, fontWeight: 600 }}>Pedir urina com proteinúria e creatinina já, e encaminhar ao reumatologista.</div> : null}
            </div>
          </div>
        </>
      ) : null}
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/lupus" className="botao-link">Tratamento do lúpus →</Link>
        <Fonte id="pcdt-lupus-2022" />
      </div>
    </>
  )
}

export function Calculadoras() {
  const { aba } = useParams()
  // A lista de todas fica na tela única de escores.
  if (!aba) return <Navigate to="/escores" replace />
  return (
    <>
      <header className="hero">
        <div className="hero-titulo">
          <Link to="/escores" className="voltar" aria-label="Voltar" style={{ background: 'rgba(255,255,255,0.15)', border: 0 }}>
            <IconeVoltar cor="#FAF6EE" />
          </Link>
          <h1 style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 26 }}>Calculadoras</h1>
        </div>
        <MenuTemas itens={ABAS} atual={aba} base="/calculadoras" rotulo="Calculadora" extras={[{ nome: 'CURB-65', para: '/plantao/curb65' }, { nome: 'HEART', para: '/plantao/dor-toracica' }]} />
      </header>
      <main className="conteudo">{aba === 'gasometria' ? <Gasometria /> : aba === 'glasgow' ? <Glasgow /> : aba === 'peso' ? <Peso /> : aba === 'diluicao' ? <Diluicao /> : aba === 'gestacao' ? <Gestacao /> : aba === 'hidratacao' ? <Hidratacao /> : aba === 'phq9' ? <Phq9 /> : aba === 'gad7' ? <Gad7 /> : aba === 'ipss' ? <Ipss /> : aba === 'artrite-reumatoide' ? <ArtriteReumatoide /> : aba === 'lupus' ? <Lupus /> : aba === 'antitermicos' ? <Antitermicos /> : aba === 'dengue' ? <Dengue /> : aba === 'antibioticos' ? <Antibioticos /> : <Renal />}</main>
    </>
  )
}
