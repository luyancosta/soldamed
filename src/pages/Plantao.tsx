import { useState } from 'react'
import { Link, Navigate, NavLink, useParams } from 'react-router-dom'
import { CRITERIOS_CURB65, calcularCurb65, type CriterioCurb } from '../lib/curb65'
import { CRITERIOS_SRIS, DISFUNCOES_ORGANICAS, PACOTE_1H, avaliarSepse } from '../lib/sepse'
import { calcularCad } from '../lib/cad'
import { HEART, classificarHeart, doseAlteplase } from '../lib/escores'
import { Campo, Checklist, Opcoes, fmt, num, useConjunto } from '../components/Formulario'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeCheck, IconeVoltar } from '../components/Icones'
import { useModo } from '../lib/modo'
import { calcularAbcd2, calcularWellsTep, WELLS_TEP, classificarCiwa, classificarHipercalemia, correcaoHiponatremia, doseAdrenalina, volumeAnafilaxia, ADENOSINA_MG, AMIODARONA_IV, totalAmiodaronaMg, VERAPAMIL_TETO_MG } from '../lib/urgencias'

const ABAS = [
  { id: 'curb65', nome: 'CURB-65' },
  { id: 'sepse', nome: 'Sepse' },
  { id: 'cad', nome: 'CAD' },
  { id: 'dor-toracica', nome: 'Dor torácica' },
  { id: 'tep', nome: 'TEP (Wells)' },
  { id: 'avc', nome: 'AVC' },
  { id: 'ait', nome: 'AIT (ABCD2)' },
  { id: 'pre-eclampsia', nome: 'Pré-eclâmpsia' },
  { id: 'anafilaxia', nome: 'Anafilaxia' },
  { id: 'hipercalemia', nome: 'Hipercalemia' },
  { id: 'hiponatremia', nome: 'Hiponatremia' },
  { id: 'abstinencia', nome: 'Abstinência alcoólica' },
  { id: 'arritmias', nome: 'Arritmias' },
]

function Curb65() {
  const { modo } = useModo()
  const [marcados, setMarcados] = useState<Set<CriterioCurb>>(new Set())
  const res = calcularCurb65(marcados)
  const alternar = (id: CriterioCurb) => {
    const n = new Set(marcados)
    if (n.has(id)) n.delete(id)
    else n.add(id)
    setMarcados(n)
  }
  return (
    <>
      <h2 className="titulo-secao">Pneumonia: CURB-65</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {CRITERIOS_CURB65.map((c) => (
          <button key={c.id} className="criterio" aria-pressed={marcados.has(c.id)} onClick={() => alternar(c.id)}>
            <span className="letra">{c.id}</span>
            <span style={{ flex: 1 }}>{c.texto}</span>
            <span style={{ fontWeight: 700, fontSize: 'var(--fs-sm)' }}>{marcados.has(c.id) ? '+1' : '0'}</span>
          </button>
        ))}
      </div>
      <div className={`resultado r-${res.nivel}`} aria-live="polite">
        <div className="num">{res.pontos}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="resultado-rotulo">{res.risco}</div>
          <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.3 }}>{res.conduta}</div>
        </div>
      </div>
      {modo === 'didatico' ? (
        <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
          <div><b>Por quê?</b> O escore estima a mortalidade em 30 dias e ajuda a decidir onde tratar. Não substitui o julgamento clínico (hipoxemia, comorbidades, condição social).</div>
          <Fonte id="sbpt-pac-2018" />
        </div>
      ) : (
        <Fonte id="sbpt-pac-2018" />
      )}
    </>
  )
}

function Sepse() {
  const { modo } = useModo()
  const [infeccao, setInfeccao] = useState(true)
  const [sris, alternarSris] = useConjunto()
  const [disf, alternarDisf] = useConjunto()
  const [pacote, alternarPacote] = useConjunto()
  const av = avaliarSepse(sris.size, disf.size, infeccao)
  return (
    <>
      <h2 className="titulo-secao">Sepse: triagem e pacote de 1 hora</h2>
      <label className="cartao" style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: '12px 16px', fontWeight: 600 }}>
        <input type="checkbox" checked={infeccao} onChange={(e) => setInfeccao(e.target.checked)} style={{ width: 22, height: 22 }} />
        Foco infeccioso suspeito ou confirmado
      </label>
      <div className="rotulo">SRIS (triagem) · {sris.size} de 4</div>
      <Checklist itens={CRITERIOS_SRIS} marcados={sris} alternar={alternarSris} />
      <div className="rotulo">Disfunção orgânica · {disf.size}</div>
      <Checklist itens={DISFUNCOES_ORGANICAS} marcados={disf} alternar={alternarDisf} />
      <div className={`resultado r-${av.nivel}`} aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">{av.titulo}</div>
        <div style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.4 }}>{av.texto}</div>
      </div>
      {av.nivel === 'alto' ? (
        <>
          <div className="rotulo">Pacote de 1 hora · {pacote.size} de {PACOTE_1H.length}</div>
          <Checklist itens={PACOTE_1H} marcados={pacote} alternar={alternarPacote} />
        </>
      ) : null}
      {modo === 'didatico' ? (
        <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
          <div><b>Por quê?</b> O ILAS usa a SRIS para triar e define sepse pela disfunção orgânica, mantendo o lactato como critério. A nota técnica do CONASS de 2026 organiza o cuidado em 5 passos (reconhecer, resgatar, reavaliar, referenciar, refletir) e mantém esses critérios de disfunção para adultos.</div>
          <Fonte id="ilas-sepse-2019" />
          <Fonte id="conass-sepse-2026" />
        </div>
      ) : (
        <Fonte id="ilas-sepse-2019" />
      )}
    </>
  )
}

function Cad() {
  const [peso, setPeso] = useState('70')
  const [k, setK] = useState('')
  const [gli, setGli] = useState('')
  const [ph, setPh] = useState('')
  const passos = calcularCad({ pesoKg: num(peso) ?? NaN, potassio: num(k), glicemia: num(gli), ph: num(ph) })
  const cor = { ok: 'aviso-verde', atencao: 'aviso-pequi', bloqueio: 'aviso-vermelho' }
  return (
    <>
      <h2 className="titulo-secao">Cetoacidose diabética (adulto)</h2>
      <div className="grade-2">
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <Campo rotulo="Potássio" valor={k} onChange={setK} unidade="mEq/L" />
        <Campo rotulo="Glicemia" valor={gli} onChange={setGli} unidade="mg/dL" />
        <Campo rotulo="pH" valor={ph} onChange={setPh} unidade="" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }} aria-live="polite">
        {passos.map((p) => (
          <div key={p.titulo} className={`aviso ${cor[p.nivel]}`}>
            {p.nivel === 'ok' ? <IconeCheck cor="#1F4D3A" /> : <IconeAlerta cor={p.nivel === 'bloqueio' ? '#A3141B' : '#8A5A00'} />}
            <div><b>{p.titulo}:</b> {p.texto}</div>
          </div>
        ))}
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <div>Diagnóstico (SBD): glicemia &gt; 200 mg/dL, pH venoso &lt; 7,3 e/ou HCO₃ &lt; 15 mEq/L, cetonemia ≥ 3 mmol/L. Para transição para insulina SC, iniciar a SC ao menos 2 h antes de desligar a infusão.</div>
        <Fonte id="sbd-cad" />
      </div>
    </>
  )
}


const ABRIR_DOR = [
  'Dor atual entre a cicatriz umbilical e a mandíbula, ou dor que durou > 10 minutos',
  'Equivalentes isquêmicos: dispneia, diaforese (10–30% das SCA não têm dor torácica)',
]
const ACOES_DOR = [
  'ECG realizado e avaliado por médico em até 10 minutos',
  'ECG seriado (um ECG isolado detecta menos da metade dos IAM)',
  'Troponina na chegada; repetir em 1–2 h (ultrassensível) ou em 3–6 h (convencional)',
  'Procurar padrões de oclusão coronariana além do supra de ST',
]
const PADROES_OCLUSAO = [
  'Supra de ST',
  'Infarto posterior (ínfero-lateral): confirmar com supra ≥ 0,5 mm em V7–V9',
  'Padrão de De Winter',
  'Ondas T hiperagudas',
  'Padrão de Aslanger',
  'Distorção terminal do QRS',
  'Supra em aVR e/ou V1 com infra em ≥ 6 derivações (tronco ou multiarterial)',
  'Síndrome de Wellens (DA proximal)',
]

function DorToracica() {
  const { modo } = useModo()
  const [acoes, alternarAcoes] = useConjunto()
  const [padroes, alternarPadroes] = useConjunto()
  const [heart, setHeart] = useState<Record<string, number | null>>({})
  const preenchidos = HEART.filter((h) => heart[h.id] != null).length
  const total = HEART.reduce((s, h) => s + (heart[h.id] ?? 0), 0)
  const c = classificarHeart(total)
  return (
    <>
      <h2 className="titulo-secao">Dor torácica na emergência</h2>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 6 }}>
        <b>Quando abrir o protocolo</b>
        {ABRIR_DOR.map((t) => <div key={t}>• {t}</div>)}
      </div>
      <div className="rotulo">Primeiros passos · {acoes.size} de {ACOES_DOR.length}</div>
      <Checklist itens={ACOES_DOR} marcados={acoes} alternar={alternarAcoes} />
      <div className="rotulo">ECG: padrões de oclusão e alto risco</div>
      <Checklist itens={PADROES_OCLUSAO} marcados={padroes} alternar={alternarPadroes} />
      {padroes.size > 0 ? (
        <div className="aviso aviso-vermelho"><IconeAlerta cor="#A3141B" /><div><b>Padrão de oclusão/alto risco marcado:</b> acionar imediatamente o fluxo de reperfusão/hemodinâmica do serviço.</div></div>
      ) : null}
      <h2 className="titulo-secao" style={{ marginTop: 8 }}>Escore HEART</h2>
      {HEART.map((h) => (
        <Opcoes key={h.id} titulo={`${h.id} · ${h.nome}`} opcoes={h.opcoes.map((o, i) => `${o} (${i})`)} valor={heart[h.id] ?? null} onChange={(i) => setHeart({ ...heart, [h.id]: i })} />
      ))}
      <div className={`resultado r-${preenchidos === 5 ? c.nivel : 'baixo'}`} aria-live="polite">
        <div className="num">{preenchidos === 5 ? total : '–'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="resultado-rotulo">{preenchidos === 5 ? c.risco : `Preencha os 5 itens (${preenchidos}/5)`}</div>
          {preenchidos === 5 ? <div style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.35 }}>{c.texto}</div> : null}
        </div>
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        {modo === 'didatico' ? <div><b>Por quê?</b> A diretriz de 2025 passou a valorizar padrões de ECG de oclusão coronariana que não têm supra de ST clássico, para não atrasar a reperfusão. Troponina &gt; 5× o limite em dosagem única indica alta probabilidade de IAM.</div> : null}
        <Fonte id="sbc-dor-toracica-2025" />
      </div>
    </>
  )
}

const INCLUSAO_AVC = [
  'Idade ≥ 18 anos',
  'Avaliação de neurologista confirmando AVC isquêmico',
  'Até 4,5 h do início dos sintomas (ou de quando foi visto bem) até a infusão',
  'TC ou RM sem sinais de hemorragia',
]
const EXCLUSAO_AVC = [
  'PA > 185/110 mmHg sem resposta ao anti-hipertensivo',
  'Hemorragia intracraniana prévia',
  'Hipodensidade precoce > 1/3 do território da ACM na TC',
  'Plaquetas < 100.000/µL',
  'INR > 1,7 ou TTPA > 40 s',
  'HBPM em dose terapêutica nas últimas 24 h',
  'Anticoagulante oral direto nas últimas 48 h (função renal normal)',
  'Cirurgia de grande porte nos últimos 14 dias',
  'Hemorragia gastrointestinal ou geniturinária nos últimos 21 dias / sangramento ativo',
  'Relativas: AVC grave, TCE ou cirurgia intracraniana < 3 meses; IAM < 3 meses; punção arterial não compressível ou lombar < 7 dias; glicemia < 50 mg/dL com déficit que melhorou',
]

function Avc() {
  const { modo } = useModo()
  const [inc, alternarInc] = useConjunto()
  const [exc, alternarExc] = useConjunto()
  const [peso, setPeso] = useState('')
  const dose = doseAlteplase(num(peso) ?? NaN)
  const elegivel = inc.size === INCLUSAO_AVC.length && exc.size === 0
  return (
    <>
      <h2 className="titulo-secao">AVC isquêmico: trombólise</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Glicemia capilar antes de tudo: hipoglicemia imita AVC. Escala recomendada: NIHSS.</div></div>
      <div className="rotulo">Critérios de inclusão · {inc.size} de {INCLUSAO_AVC.length}</div>
      <Checklist itens={INCLUSAO_AVC} marcados={inc} alternar={alternarInc} />
      <div className="rotulo">Contraindicações presentes · {exc.size}</div>
      <Checklist itens={EXCLUSAO_AVC} marcados={exc} alternar={alternarExc} />
      <div className={`resultado ${elegivel ? 'r-baixo' : exc.size ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">{elegivel ? 'Critérios preenchidos' : exc.size ? 'Contraindicação marcada' : 'Checklist incompleto'}</div>
        <div style={{ fontSize: 14.5, fontWeight: 600 }}>{elegivel ? 'Elegível pelo checklist: decisão final com o neurologista.' : exc.size ? 'Rever com neurologista: há contraindicação marcada.' : 'Complete os critérios de inclusão.'}</div>
      </div>
      <h2 className="titulo-secao" style={{ marginTop: 8 }}>Dose da alteplase</h2>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      <div className="resultado r-baixo" aria-live="polite">
        <div className="num" style={{ fontSize: 36 }}>{dose ? fmt(dose.total) : '–'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, fontSize: 14, fontWeight: 600 }}>
          <div className="resultado-rotulo">mg no total (0,9 mg/kg, máx. 90 mg)</div>
          <div>Bolus (10%): {dose ? fmt(dose.bolus) : '–'} mg em 1 min</div>
          <div>Infusão: {dose ? fmt(dose.infusao) : '–'} mg em 60 min</div>
        </div>
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        {modo === 'didatico' ? <div><b>Por quê?</b> Controlar a PA antes, durante e depois, com monitorização contínua por ao menos 24 h. Após trombectomia com recanalização efetiva, o PCDT indica alvo abaixo de 160/100 mmHg.</div> : null}
        <Fonte id="pcdt-avci-2023" />
      </div>
    </>
  )
}

const GRAVIDADE_PE = [
  'PA ≥160/110 mmHg persistente após 15 minutos',
  'Cefaleia, escotomas ou visão turva',
  'Dor epigástrica ou em hipocôndrio direito',
  'Hiper-reflexia',
  'Plaquetas <100.000 ou hemólise / enzimas hepáticas altas (HELLP)',
  'Oligúria (<500 mL/24 h) ou creatinina ≥1,0 mg/dL',
  'Dor torácica ou edema pulmonar',
  'Convulsão (eclâmpsia)',
]

function PreEclampsia() {
  const [marcados, alternar] = useConjunto()
  const grave = marcados.size > 0
  return (
    <>
      <h2 className="titulo-secao">Pré-eclâmpsia grave e eclâmpsia</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Gestante ≥20 semanas ou puérpera com PA ≥140/90: pesquisar sinais de gravidade. Chamar o obstetra.</div></div>
      <div className="rotulo">Sinais de gravidade presentes · {marcados.size}</div>
      <Checklist itens={GRAVIDADE_PE} marcados={marcados} alternar={alternar} />
      <div className={`resultado ${grave ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">{grave ? 'Sinal de gravidade presente' : 'Nenhum sinal marcado'}</div>
        <div style={{ fontSize: 14.5, fontWeight: 600 }}>{grave ? 'Sulfato de magnésio agora, controle da PA se ≥160/110 e avaliação para resolução da gestação.' : 'Sem gravidade: controle ambulatorial ou hospitalar conforme o caso; reavaliar PA, sintomas e exames.'}</div>
      </div>
      <section className="cartao" style={{ gap: 6, fontSize: 14, lineHeight: 1.45 }}>
        <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>Sulfato de magnésio (MgSO4)</h2>
        <div><b>Zuspan:</b> 4 g EV lento (15–20 min) + 1 g/h em bomba de infusão (2 g/h se seguir sintomática).</div>
        <div><b>Pritchard:</b> 4 g EV + 10 g IM (5 g em cada glúteo), depois 5 g IM de 4/4h.</div>
        <div>Na ampola a 50% (10 mL = 5 g), 4 g = 8 mL; diluir antes de infundir.</div>
        <div><b>Antes de cada dose:</b> reflexo patelar presente, FR ≥16 irpm, diurese ≥25 mL/h. Creatinina ≥1,0: metade da manutenção.</div>
        <div><b>Intoxicação:</b> gluconato de cálcio 10% 10 mL (1 g) EV lento.</div>
        <div>Manter 24 h após o parto ou após a última convulsão. Nova convulsão: 2 g EV e manutenção de 2 g/h.</div>
      </section>
      <section className="cartao" style={{ gap: 6, fontSize: 14, lineHeight: 1.45 }}>
        <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>Crise hipertensiva (≥160/110)</h2>
        <div><b>Nifedipino</b> 10 mg VO (ação rápida, não retard), repetir a cada 20 min, máx. 30 mg.</div>
        <div><b>Hidralazina</b> 5 mg EV, repetir a cada 20 min, máx. 30 mg.</div>
        <div>Meta: queda de 15–25% (PAS 140–150 e PAD 90–100), sem quedas bruscas.</div>
      </section>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/pre-eclampsia" className="botao-link">Resumo completo de pré-eclâmpsia →</Link>
        <Fonte id="rbehg-pe-2023" />
      </div>
    </>
  )
}

function Anafilaxia() {
  const [peso, setPeso] = useState('')
  const [crianca, setCrianca] = useState(false)
  const p = num(peso) ?? NaN
  const dose = doseAdrenalina(p, crianca)
  const vol = volumeAnafilaxia(p, crianca)
  return (
    <>
      <h2 className="titulo-secao">Anafilaxia</h2>
      <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="#A3141B" /><div><b>Adrenalina IM primeiro, sem esperar.</b> Anti-histamínico e corticoide não substituem a adrenalina.</div></div>
      <div className="abas" role="radiogroup" aria-label="Faixa etária">
        <button role="radio" aria-checked={!crianca} onClick={() => setCrianca(false)}>Adolescente ou adulto</button>
        <button role="radio" aria-checked={crianca} onClick={() => setCrianca(true)}>Criança</button>
      </div>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      <div className="resultado r-alto" aria-live="polite">
        <div className="num" style={{ fontSize: 36 }}>{dose ? fmt(dose.mg, 2) : '–'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, fontSize: 14, fontWeight: 600 }}>
          <div className="resultado-rotulo">mg de adrenalina IM (0,01 mg/kg, máx. {crianca ? '0,3' : '0,5'} mg)</div>
          <div>{dose ? `= ${fmt(dose.ml, 2)} mL da ampola de 1 mg/mL` : 'Informe o peso'}{dose?.limitada ? ' (dose máxima)' : ''}</div>
          <div>Face anterolateral da coxa. Repetir a cada 5–15 min se preciso.</div>
        </div>
      </div>
      <section className="cartao" style={{ gap: 6, fontSize: 14, lineHeight: 1.45 }}>
        <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>Junto com a adrenalina</h2>
        <div>Deitar com as pernas elevadas; não deixar levantar ou sentar de repente. Oxigênio.</div>
        <div><b>Volume:</b> {vol ? vol.texto : crianca ? '5–10 mL/kg nos primeiros 5 min e 30 mL/kg na 1ª hora.' : '1 a 2 L de SF 0,9% ou Ringer rápido.'}</div>
        <div><b>Broncoespasmo:</b> salbutamol 100 mcg com espaçador, {crianca ? '1 jato a cada 2 kg (máx. 10)' : '4–8 jatos'} a cada 20 min.</div>
        <div><b>Complementos:</b> difenidramina {crianca ? '1 mg/kg EV (máx. 50 mg)' : '25–50 mg EV'}; corticoide tem papel incerto.</div>
        <div><b>Sem resposta</b> a volume e várias doses IM: adrenalina EV em infusão, só com monitorização.</div>
      </section>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/anafilaxia" className="botao-link">Resumo completo de anafilaxia →</Link>
        <Fonte id="consenso-alergia-alimentar-2018" />
      </div>
    </>
  )
}

const RISCO_K = ['Insuficiência renal ou oligúria', 'Lise celular, sangramento digestivo ou cirurgia de urgência']

function Hipercalemia() {
  const [k, setK] = useState('')
  const [ecg, alternarEcg] = useConjunto()
  const [risco, alternarRisco] = useConjunto()
  const nivel = classificarHipercalemia(num(k) ?? NaN, ecg.size > 0, risco.size > 0)
  const rotulo = nivel === 'urgencia' ? 'Urgência hipercalêmica' : nivel === 'atencao' ? 'Hipercalemia sem critério de urgência' : nivel === 'normal' ? 'Potássio até 5,0 mEq/L' : 'Informe o potássio'
  return (
    <>
      <h2 className="titulo-secao">Hipercalemia</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Faça um ECG já. Paciente sem sintomas, com ECG normal e sem causa: repetir a coleta sem garrote (pseudo-hipercalemia).</div></div>
      <Campo rotulo="Potássio" valor={k} onChange={setK} unidade="mEq/L" />
      <div className="rotulo">ECG</div>
      <Checklist itens={['ECG alterado (T apiculada, QRS largo, arritmia) ou sintomas']} marcados={ecg} alternar={alternarEcg} />
      <div className="rotulo">Situação de risco</div>
      <Checklist itens={RISCO_K} marcados={risco} alternar={alternarRisco} />
      <div className={`resultado ${nivel === 'urgencia' ? 'r-alto' : nivel === 'atencao' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">{rotulo}</div>
        <div style={{ fontSize: 14.5, fontWeight: 600 }}>
          {nivel === 'urgencia' ? (ecg.size ? 'Gluconato de cálcio agora, depois insulina com glicose e beta-2; monitorizar.' : 'Insulina com glicose e beta-2, monitor cardíaco e retirar o excesso.') : nivel === 'atencao' ? 'Suspender o que eleva o potássio, tratar a causa e repetir o exame.' : nivel === 'normal' ? 'Sem hipercalemia.' : 'Marque o ECG e a situação de risco.'}
        </div>
      </div>
      <section className="cartao" style={{ gap: 6, fontSize: 14, lineHeight: 1.45 }}>
        <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>Doses</h2>
        <div><b>1. Cálcio (se ECG alterado):</b> gluconato de cálcio 10% 10–20 mL em 100 mL de SF ou SG 5%, em 2–5 min (30 min se digitálico). Repetir após 5 min se o ECG seguir alterado.</div>
        <div><b>2. Insulina + glicose:</b> insulina regular 10 UI + 100 mL de glicose 50% (ou 500 mL de SG 10%) EV em 10–30 min, até 4/4h. Glicemia &gt;250: sem glicose. Glicemia capilar.</div>
        <div><b>Beta-2:</b> salbutamol ou fenoterol 10 gotas + 5 mL de SF nebulizados, até 4/4h.</div>
        <div><b>Bicarbonato de sódio 8,4%:</b> 1 mEq/kg EV em 15–20 min, só com acidose metabólica.</div>
        <div><b>3. Retirar:</b> furosemida 40–80 mg EV (hipervolemia); poliestirenossulfonato de cálcio 15–30 g VO a cada 4–6 h; diálise se refratária.</div>
        <div>Suspender IECA, BRA, poupadores de K, AINE, betabloqueador não seletivo, digital, heparina e trimetoprim.</div>
      </section>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/hipercalemia" className="botao-link">Resumo completo de hipercalemia →</Link>
        <Fonte id="hgec-potassio-2020" />
      </div>
    </>
  )
}

function Hiponatremia() {
  const [na, setNa] = useState('')
  const [peso, setPeso] = useState('')
  const [mulher, setMulher] = useState(false)
  const [marc, alternar] = useConjunto()
  const idoso = marc.has(0), altoRisco = marc.has(1), cronica = marc.has(2)
  const r = correcaoHiponatremia(num(na) ?? NaN, num(peso) ?? NaN, mulher, idoso, altoRisco, cronica)
  return (
    <>
      <h2 className="titulo-secao">Hiponatremia</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Confirme a osmolalidade (afaste hiperglicemia) e a volemia. Corrigir rápido demais causa desmielinização osmótica.</div></div>
      <div className="grade-2">
        <Campo rotulo="Sódio" valor={na} onChange={setNa} unidade="mEq/L" />
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      </div>
      <div className="abas" role="radiogroup" aria-label="Sexo">
        <button role="radio" aria-checked={!mulher} onClick={() => setMulher(false)}>Homem</button>
        <button role="radio" aria-checked={mulher} onClick={() => setMulher(true)}>Mulher</button>
      </div>
      <Checklist itens={['Idoso', 'Alto risco de desmielinização (desnutrido, alcoolista, hepatopata, hipocalemia)', 'Crônica (≥48 h ou tempo desconhecido)']} marcados={marc} alternar={alternar} />
      <div className="resultado r-intermediario" aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">{r ? `Não passar de ${r.teto24h} mEq/L em 24 h` : 'Informe sódio (<135) e peso'}</div>
        {r ? (
          <div style={{ fontSize: 14.5, fontWeight: 600, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Subida máxima: {r.limite} mEq/L em 24 h (e 18 mEq/L em 48 h).</span>
            <span>Sintomas graves: NaCl 3% {r.bolusMl} mL em 20 min, dosar Na e repetir até 2 vezes ou até subir 5 mEq/L.</span>
            <span>Estimativa: cada 1 mEq/L pede ≈ {fmt(r.meqPorPonto)} mEq de Na ≈ {r.mlNaCl3PorPonto} mL de NaCl 3% (água corporal {fmt(r.act)} L). Conferir sempre com o sódio dosado.</span>
          </div>
        ) : null}
      </div>
      <section className="cartao" style={{ gap: 6, fontSize: 14, lineHeight: 1.45 }}>
        <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>Preparo e conduta pela volemia</h2>
        <div><b>NaCl 3%:</b> 850 mL de água destilada (ou SG 5%) + 150 mL de NaCl 20%.</div>
        <div><b>Hipovolêmica:</b> SF 0,9% até euvolemia.</div>
        <div><b>SIADH:</b> restrição hídrica (~1 L/dia), NaCl oral 2–3 g/dia; ureia 30–90 g/dia se preciso.</div>
        <div><b>Hipervolêmica:</b> tratar IC ou cirrose e restringir água.</div>
      </section>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/hiponatremia" className="botao-link">Resumo completo de hiponatremia →</Link>
        <Fonte id="acta-hiponatremia-2018" />
      </div>
    </>
  )
}

function Ait() {
  const [marc, alternar] = useConjunto()
  const [clinica, setClinica] = useState<number | null>(null)
  const [duracao, setDuracao] = useState<number | null>(null)
  const pronto = clinica !== null && duracao !== null
  const r = calcularAbcd2({
    idade60: marc.has(0),
    pa140x90: marc.has(1),
    diabetes: marc.has(2),
    clinica: clinica === 0 ? 'fraqueza' : clinica === 1 ? 'fala' : 'outro',
    duracao: duracao === 0 ? '60mais' : duracao === 1 ? '10a59' : 'ate10',
  })
  return (
    <>
      <h2 className="titulo-secao">AIT: escore ABCD2</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Déficit ainda presente é AVC até prova em contrário: siga o protocolo de AVC agudo. AIT pede investigação no mesmo dia, qualquer que seja o escore.</div></div>
      <Checklist itens={['Idade ≥60 anos', 'PA ≥140/90 mmHg na primeira medida', 'Diabetes']} marcados={marc} alternar={alternar} />
      <Opcoes titulo="Clínica" opcoes={['Fraqueza unilateral (2)', 'Alteração da fala sem fraqueza (1)', 'Outros sintomas (0)']} valor={clinica} onChange={setClinica} />
      <Opcoes titulo="Duração" opcoes={['60 minutos ou mais (2)', '10 a 59 minutos (1)', 'Menos de 10 minutos (0)']} valor={duracao} onChange={setDuracao} />
      <div className={`resultado ${pronto ? (r.pontos >= 5 ? 'r-alto' : r.altoRisco ? 'r-intermediario' : 'r-baixo') : 'r-intermediario'}`} aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">{pronto ? `ABCD2 = ${r.pontos} · risco de AVC em 7 dias ${r.risco7d}` : 'Marque a clínica e a duração'}</div>
        {pronto ? (
          <div style={{ fontSize: 14.5, fontWeight: 600 }}>
            {r.altoRisco ? 'AIT de alto risco (≥4): AAS + clopidogrel por até 21 dias se começar em até 24 h e sem fonte cardioembólica; estatina; investigar a causa.' : 'Antiagregante e estatina; investigar a causa (vasos do pescoço, ECG, eco) com rapidez.'}
          </div>
        ) : null}
      </div>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/prevencao-secundaria-avc" className="botao-link">Prevenção secundária do AVC →</Link>
        <Fonte id="telessauders-avc-2016" />
        <Fonte id="abn-reabilitacao-avc-2022" />
      </div>
    </>
  )
}

const ITENS_CIWA: { nome: string; max: number; zero: string; topo: string }[] = [
  { nome: 'Náusea e vômitos', max: 7, zero: 'nenhum', topo: 'náusea constante e vômitos frequentes' },
  { nome: 'Tremor', max: 7, zero: 'sem tremor', topo: 'intenso, mesmo com os braços estendidos' },
  { nome: 'Sudorese', max: 7, zero: 'sem suor visível', topo: 'encharcado' },
  { nome: 'Ansiedade', max: 7, zero: 'tranquilo', topo: 'pânico' },
  { nome: 'Agitação', max: 7, zero: 'atividade normal', topo: 'anda de um lado para o outro o tempo todo' },
  { nome: 'Alterações táteis (coceira, formigamento, insetos)', max: 7, zero: 'nenhuma', topo: 'alucinação contínua' },
  { nome: 'Alterações auditivas', max: 7, zero: 'nenhuma', topo: 'alucinação contínua' },
  { nome: 'Alterações visuais (luz, cores)', max: 7, zero: 'nenhuma', topo: 'alucinação contínua' },
  { nome: 'Cefaleia ou cabeça pesada', max: 7, zero: 'nenhuma', topo: 'extremamente intensa' },
  { nome: 'Orientação', max: 4, zero: 'orientado', topo: 'desorientado no espaço ou quanto a pessoas' },
]

function Abstinencia() {
  const [valores, setValores] = useState<number[]>(ITENS_CIWA.map(() => 0))
  const r = classificarCiwa(valores)
  const mudar = (i: number, v: number) => setValores(valores.map((x, j) => (j === i ? v : x)))
  return (
    <>
      <h2 className="titulo-secao">Abstinência alcoólica: CIWA-Ar</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Convulsão, delirium, febre ou rebaixamento: tratar como grave, independentemente da soma. Tiamina antes de glicose.</div></div>
      <div className="grade-2">
        {ITENS_CIWA.map((it, i) => (
          <label key={it.nome} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 4, fontSize: 'var(--fs-sm)', fontWeight: 600 }}>
            {it.nome}
            <select className="campo" aria-label={it.nome} value={valores[i]} onChange={(e) => mudar(i, Number(e.target.value))}>
              {Array.from({ length: it.max + 1 }, (_, v) => (
                <option key={v} value={v}>
                  {v === 0 ? `0 · ${it.zero}` : v === it.max ? `${v} · ${it.topo}` : v}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div className={`resultado ${r.gravidade === 'grave' ? 'r-alto' : r.gravidade === 'moderada' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">CIWA-Ar = {r.total} · abstinência {r.gravidade}</div>
        <div style={{ fontSize: 14.5, fontWeight: 600 }}>
          {r.gravidade === 'grave'
            ? 'Internar: diazepam guiado por sintomas (EV se delirium ou convulsão), reavaliar 15 min após dose EV e depois a cada hora.'
            : r.podeAmbulatorio
              ? 'Pode ser tratada em casa se não houve convulsão ou delirium em abstinência prévia, sem cirrose descompensada, gestação, uso de benzodiazepínico, psicose ou ideação suicida.'
              : 'Acima de 15: tratar internado, com benzodiazepínico quando CIWA-Ar >8.'}
        </div>
      </div>
      <section className="cartao" style={{ gap: 6, fontSize: 14, lineHeight: 1.45 }}>
        <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>Doses (HC-UFMG)</h2>
        <div><b>Em casa:</b> diazepam 10 mg 6/6h no 1º dia, 8/8h no 2º, 12/12h no 3º, à noite no 4º.</div>
        <div><b>Internado:</b> diazepam 5–10 mg VO repetido até sedação leve; lorazepam se hepatopatia. Refratário: fenobarbital.</div>
        <div><b>Tiamina:</b> 300 mg parenteral nos primeiros dias; suspeita de Wernicke 1,5 g/dia por 3–5 dias.</div>
        <div>Hidratar e repor potássio, magnésio e fósforo.</div>
      </section>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/alcool" className="botao-link">Resumo completo: álcool →</Link>
        <Fonte id="hcufmg-saa-2023" />
      </div>
    </>
  )
}

function Arritmias() {
  const total = totalAmiodaronaMg().toLocaleString('pt-BR')
  return (
    <>
      <h2 className="titulo-secao">Arritmias: taquicardia</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Instável (hipotensão, rebaixamento do nível de consciência, dor torácica ou dispneia de origem cardíaca): cardioversão elétrica sincronizada imediata. Não esperar medicamento.</div></div>
      <div className="rotulo">QRS estreito e regular (taquicardia supraventricular), estável</div>
      <ul>
        <li>Manobras vagais primeiro.</li>
        <li>Adenosina {ADENOSINA_MG[0]} mg em bolus rápido, seguida de 20 mL de soro fisiológico, com o braço elevado. Preferir veia proximal.</li>
        <li>Sem reversão em 1 a 2 minutos: adenosina {ADENOSINA_MG[1]} mg. Pode repetir {ADENOSINA_MG[2]} mg, no máximo, por aplicação de {ADENOSINA_MG[1]} mg.</li>
        <li>Verapamil 2,5 a 5 mg IV lento; pode repetir 5 a 10 mg após 15 a 30 minutos; teto de {VERAPAMIL_TETO_MG} mg. Não usar com hipotensão, insuficiência cardíaca, choque ou bloqueio AV.</li>
      </ul>
      <div className="rotulo">QRS largo e regular (considerar taquicardia ventricular até prova em contrário), estável</div>
      <ul>
        <li>Amiodarona {AMIODARONA_IV.ataqueMg} mg IV em 10 minutos, diluída em 100 mL de SG5%.</li>
        <li>Manutenção: {AMIODARONA_IV.fase1.mgPorMin} mg/min por {AMIODARONA_IV.fase1.horas} horas, depois {AMIODARONA_IV.fase2.mgPorMin} mg/min por {AMIODARONA_IV.fase2.horas} horas. Total em 24 horas: {total} mg.</li>
        <li>Não usar verapamil nem outros bloqueadores do nó AV em QRS largo. A amiodarona pode causar hipotensão, sobretudo na dose de ataque.</li>
      </ul>
      <Fonte id="hcrp-taquiarritmia" />
    </>
  )
}

function Tep() {
  const [marc, alternar] = useConjunto()
  const [idade, setIdade] = useState('')
  const r = calcularWellsTep(marc, num(idade))
  return (
    <>
      <h2 className="titulo-secao">TEP: escore de Wells</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Hipotensão ou choque: não esperar escore. Ecocardiograma à beira do leito, heparina não fracionada e avaliar trombólise.</div></div>
      <Checklist itens={WELLS_TEP.map((w) => `${w.texto} (${fmt(w.pontos)})`)} marcados={marc} alternar={alternar} />
      <Campo rotulo="Idade" valor={idade} onChange={setIdade} unidade="anos" />
      <div className={`resultado ${r.probabilidade === 'alta' ? 'r-alto' : r.probabilidade === 'intermediária' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">Wells = {fmt(r.pontos)} · probabilidade {r.probabilidade}</div>
        <div style={{ fontSize: 14.5, fontWeight: 600 }}>
          {r.usarDDimero
            ? `Pedir D-dímero. Abaixo de ${r.corteDDimero.toLocaleString('pt-BR')} ng/mL exclui TEP; acima, angiotomografia de tórax.`
            : 'Ir direto para angiotomografia (sem D-dímero). Contraste contraindicado: cintilografia V/Q.'}
        </div>
      </div>
      <section className="cartao" style={{ gap: 6, fontSize: 14, lineHeight: 1.45 }}>
        <h2 style={{ fontSize: 'var(--fs-md)', fontWeight: 700 }}>Confirmado: gravidade e tratamento</h2>
        <div><b>Alto risco</b> (hipotensão sustentada): trombólise, alteplase 100 mg EV em 2 h.</div>
        <div><b>Intermediário-alto</b> (VD disfuncionante + troponina ou BNP): internar e monitorizar; não trombolisar de rotina.</div>
        <div><b>Estável:</b> rivaroxabana 15 mg 12/12h por 21 dias e depois 20 mg/dia, ou apixabana 10 mg 12/12h por 7 dias e depois 5 mg 12/12h. Baixo risco com suporte: tratar em casa.</div>
        <div>Sem DOAC na síndrome antifosfolípide, gestação, amamentação ou ClCr ≤30 (exceto apixabana).</div>
      </section>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/tromboembolismo-pulmonar" className="botao-link">Resumo completo de TEP →</Link>
        <Fonte id="ufc-tep-2017" />
        <Fonte id="sbpt-tep-2025" />
      </div>
    </>
  )
}

export function Plantao() {
  const { aba = 'curb65' } = useParams()
  return (
    <>
      <header className="hero hero-plantao">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link to="/" className="voltar" aria-label="Voltar" style={{ background: 'rgba(255,255,255,0.18)', border: 0 }}>
            <IconeVoltar cor="#fff" />
          </Link>
          <h1 style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 26 }}>Modo plantão</h1>
        </div>
        <nav className="chips" aria-label="Protocolos">
          {ABAS.map((a) => (
            <NavLink key={a.id} to={`/plantao/${a.id}`} className="chip chip-claro" aria-current={aba === a.id ? 'page' : undefined} style={{ display: 'flex', alignItems: 'center' }}>
              {a.nome}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="conteudo">
        {aba === 'sepse' ? <Sepse /> : aba === 'cad' ? <Cad /> : aba === 'dor-toracica' ? <DorToracica /> : aba === 'avc' ? <Avc /> : aba === 'pre-eclampsia' ? <PreEclampsia /> : aba === 'anafilaxia' ? <Anafilaxia /> : aba === 'hipercalemia' ? <Hipercalemia /> : aba === 'hiponatremia' ? <Hiponatremia /> : aba === 'ait' ? <Ait /> : aba === 'tep' ? <Tep /> : aba === 'abstinencia' ? <Abstinencia /> : aba === 'arritmias' ? <Arritmias /> : aba === 'diluicao' ? <Navigate to="/calculadoras/diluicao" replace /> : <Curb65 />}
      </main>
    </>
  )
}
