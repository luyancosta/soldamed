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
import { calcularAbcd2, calcularWellsTep, WELLS_TEP, classificarCiwa, classificarHipercalemia, correcaoHiponatremia, doseAdrenalina, volumeAnafilaxia, ADENOSINA_MG, AMIODARONA_IV, totalAmiodaronaMg, VERAPAMIL_TETO_MG, BRADICARDIA, dosesAtropinaAteMaximo, faixaDopamina, EAP, furosemidaUsuario, CRISE_ADRENAL, rifampicinaHib, rifampicinaMeningococo, type FaixaContato, adjuvantesFibrinolise, alteplaseIam, doseTenecteplase, hipernatremia, KCL, planoKcl } from '../lib/urgencias'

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
  { id: 'bradicardia', nome: 'Bradicardia' },
  { id: 'eap', nome: 'Edema agudo de pulmão' },
  { id: 'crise-adrenal', nome: 'Crise adrenal' },
  { id: 'meningite', nome: 'Meningite' },
  { id: 'iam-supra', nome: 'IAM com supra' },
  { id: 'disseccao-aorta', nome: 'Dissecção de aorta' },
  { id: 'hipocalemia', nome: 'Hipocalemia' },
  { id: 'hipernatremia', nome: 'Hipernatremia' },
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

function Bradicardia() {
  const [peso, setPeso] = useState('')
  const dop = faixaDopamina(num(peso))
  const a = BRADICARDIA.atropina
  return (
    <>
      <h2 className="titulo-secao">Bradicardia com pulso</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Tratar quando há sinais de instabilidade causados pela bradicardia: rebaixamento da consciência, congestão pulmonar, choque ou dor torácica. Em geral aparecem com FC ≤ 50 bpm.</div></div>
      <div className="rotulo">1. Atropina</div>
      <ul>
        <li>{fmt(a.doseMg)} mg IV em bolus a cada {a.intervaloMin} minutos, até {a.maxMg} mg ({dosesAtropinaAteMaximo()} doses). Doses menores que 0,5 mg podem piorar a bradicardia.</li>
        <li>É ponte para o marca-passo: o efeito dura pouco. Cautela na síndrome coronariana aguda.</li>
        <li>A SBC (2019) usa 0,5 mg por dose; a AHA (2025) passou a usar 1 mg, com o mesmo máximo de 3 mg.</li>
      </ul>
      <div className="rotulo">2. Sem resposta: marca-passo transcutâneo ou infusão</div>
      <ul>
        <li>Marca-passo transcutâneo: analgesia e sedação se preciso; frequência inicial de 60 bpm; corrente 2 mA acima do limiar de captura consistente.</li>
        <li>Dopamina {BRADICARDIA.dopamina.min} a {BRADICARDIA.dopamina.max} mcg/kg/min, titulando pela resposta.</li>
        <li>Adrenalina {BRADICARDIA.adrenalina.min} a {BRADICARDIA.adrenalina.max} mcg/min, titulando pela resposta.</li>
        <li>Chamar o cardiologista e preparar marca-passo transvenoso provisório.</li>
      </ul>
      <Campo rotulo="Peso (para a dopamina)" valor={peso} onChange={setPeso} unidade="kg" />
      {dop ? (
        <div className="resultado r-baixo" aria-live="polite">
          <div className="resultado-rotulo">Dopamina: {fmt(dop.min, 0)} a {fmt(dop.max, 0)} mcg/min</div>
        </div>
      ) : null}
      <div className="rotulo">Causas reversíveis</div>
      <ul>
        <li>Remédios: betabloqueador, bloqueador de canal de cálcio, amiodarona, digoxina, clonidina, lítio, fenitoína.</li>
        <li>Hipercalemia, hipotermia, hipotireoidismo, hipertensão intracraniana.</li>
        <li>Isquemia (IAM), miocardite, doença de Chagas, endocardite.</li>
      </ul>
      <Fonte id="sbc-rcp-2019" />
      <Fonte id="hcrp-bradicardia" />
    </>
  )
}

function EdemaPulmao() {
  const [oral, setOral] = useState('')
  const usuario = furosemidaUsuario(num(oral))
  return (
    <>
      <h2 className="titulo-secao">Edema agudo de pulmão</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Sentar o paciente, oxigênio, monitorização e acesso venoso. Procurar a causa: crise hipertensiva, síndrome coronariana aguda, arritmia, valvopatia.</div></div>
      <div className="rotulo">Ventilação não invasiva (VNI)</div>
      <ul>
        <li>CPAP de 5 a 10 cmH₂O, ou BiPAP com EPAP de 5 a 10 e IPAP até 15.</li>
        <li>Reavaliar em 30 a 120 minutos, pela clínica e pela gasometria.</li>
        <li>Não usar se: parada respiratória iminente, instabilidade hemodinâmica, rebaixamento da consciência (exceto por retenção de CO₂), paciente que não colabora, trauma de face, incapaz de proteger a via aérea, secreção excessiva.</li>
      </ul>
      <div className="rotulo">Vasodilatador (só com pressão adequada)</div>
      <ul>
        <li>Nitroglicerina IV {EAP.nitroglicerinaMcgMin[0]} a {EAP.nitroglicerinaMcgMin[1]} mcg/min, diluída em SF. Escolha se houver suspeita de síndrome coronariana aguda.</li>
        <li>Nitroprussiato {fmt(EAP.nitroprussiatoMcgKgMin[0])} a {EAP.nitroprussiatoMcgKgMin[1]} mcg/kg/min, em SG 5%, com frasco e equipo protegidos da luz. Melhor opção no EAP hipertensivo.</li>
      </ul>
      <div className="rotulo">Diurético</div>
      <ul>
        <li>Furosemida IV: {EAP.furosemidaVirgemMg[0]} a {EAP.furosemidaVirgemMg[1]} mg se não usa diurético; se já usa, 1 a 2 vezes a dose oral diária.</li>
        <li>Meta de diurese acima de 100 a 150 mL/h nas primeiras 6 horas.</li>
        <li>Morfina {EAP.morfinaMg[0]} a {EAP.morfinaMg[1]} mg IV: não é de rotina.</li>
      </ul>
      <Campo rotulo="Dose oral diária de furosemida que já usa" valor={oral} onChange={setOral} unidade="mg/dia" />
      {usuario ? (
        <div className="resultado r-baixo" aria-live="polite">
          <div className="resultado-rotulo">Furosemida IV: {fmt(usuario.min, 0)} a {fmt(usuario.max, 0)} mg</div>
        </div>
      ) : null}
      <Fonte id="sbc-ic-2026" />
      <Fonte id="hcrp-eap" />
    </>
  )
}

function CriseAdrenal() {
  const c = CRISE_ADRENAL
  return (
    <>
      <h2 className="titulo-secao">Crise adrenal</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="#A3141B" /><div>Suspeita (hipotensão ou choque que não melhora com volume, dor abdominal, náuseas e vômitos, síncope, hiponatremia, hipercalemia, insuficiência adrenal conhecida): tratar na hora, sem esperar exame.</div></div>
      <div className="rotulo">1. Hidrocortisona</div>
      <ul>
        <li>{c.hidrocortisonaBolusMg} mg IV em bolus, imediatamente.</li>
        <li>Depois, {c.manutencaoMgDia[0]} a {c.manutencaoMgDia[1]} mg por dia, divididos em {c.tomadasPorDia} doses (ex.: 50 mg de 6/6h).</li>
        <li>Se precisar colher cortisol, começar com dexametasona, que não interfere na dosagem (a hidrocortisona invalida o exame). Não atrasar o tratamento por isso.</li>
      </ul>
      <div className="rotulo">2. Volume e glicose</div>
      <ul>
        <li>Soro fisiológico 0,9%: {c.soroPrimeiraHoraL} litro na primeira hora, com monitorização cardíaca; em geral {c.soro24hL[0]} a {c.soro24hL[1]} litros nas primeiras 24 horas.</li>
        <li>Glicose (SG 5% ou 10%), sobretudo se houver hipoglicemia.</li>
        <li>Depois de estabilizar, manter salina mais lenta por 24 a 48 horas e procurar o fator desencadeante, como infecção.</li>
      </ul>
      <Fonte id="ebserh-crise-adrenal" />
      <Fonte id="hcrp-insuficiencia-adrenal" />
    </>
  )
}

const FAIXAS: { id: FaixaContato; nome: string }[] = [
  { id: 'menor1mes', nome: 'Menor de 1 mês' },
  { id: 'ate17', nome: '1 mês a 17 anos' },
  { id: 'adulto', nome: '18 anos ou mais' },
]

function Meningite() {
  const [peso, setPeso] = useState('')
  const [faixa, setFaixa] = useState<number | null>(2)
  const f = FAIXAS[faixa ?? 2].id
  const mening = rifampicinaMeningococo(num(peso), f)
  const hib = rifampicinaHib(num(peso), f)
  return (
    <>
      <h2 className="titulo-secao">Meningite bacteriana</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="#A3141B" /><div>Não atrasar o antibiótico esperando a TC. Colher sangue e líquor para cultura. Notificação compulsória em até 24 horas.</div></div>
      <div className="rotulo">TC de crânio antes da punção se</div>
      <ul>
        <li>Mais de 60 anos, imunossupressão ou doença do sistema nervoso central.</li>
        <li>Convulsão na última semana, alteração da consciência, déficit focal ou papiledema.</li>
      </ul>
      <div className="rotulo">Antibiótico empírico (adulto)</div>
      <ul>
        <li>Comunitária: ceftriaxona 2 g IV de 12/12h.</li>
        <li>Mais de 60 anos, imunossupressão ou neoplasia (pensar em Listeria): associar ampicilina 2 g IV de 4/4h.</li>
        <li>Pós-trauma: oxacilina 2 g IV de 4/4h + ceftriaxona 2 g IV de 12/12h; fratura exposta com terra ou água suja, associar metronidazol 500 mg de 8/8h.</li>
        <li>Hospitalar ou após neurocirurgia: vancomicina 30 a 60 mg/kg/dia em 2 a 3 doses + meropenem 2 g IV de 8/8h ou cefepime 2 g IV de 8/8h.</li>
        <li>Onde há pneumococo resistente, protocolos como o do Einstein já associam vancomicina ao empírico.</li>
      </ul>
      <div className="rotulo">Dexametasona</div>
      <ul>
        <li>4 mg IV de 6/6h, junto com a primeira dose do antibiótico, se houver hipertensão intracraniana grave, petéquias ou outros sinais de vasculite, ou choque. Reavaliar a suspensão em 4 dias.</li>
      </ul>
      <div className="rotulo">Quimioprofilaxia dos contatos próximos (rifampicina)</div>
      <Opcoes titulo="Idade do contato" opcoes={FAIXAS.map((x) => x.nome)} valor={faixa} onChange={setFaixa} />
      <Campo rotulo="Peso do contato" valor={peso} onChange={setPeso} unidade="kg" />
      <div className="resultado r-baixo" aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">Meningococo: {mening ? `${fmt(mening.mgDose, 0)} mg de 12/12h por 2 dias` : f === 'menor1mes' ? '5 mg/kg de 12/12h por 2 dias' : '10 mg/kg (máx. 600 mg) de 12/12h por 2 dias'}</div>
        <div style={{ fontSize: 14.5, fontWeight: 600 }}>Haemophilus influenzae b: {hib ? `${fmt(hib.mgDose, 0)} mg 1 vez ao dia por 4 dias` : f === 'menor1mes' ? '10 mg/kg 1 vez ao dia por 4 dias' : '20 mg/kg (máx. 600 mg) 1 vez ao dia por 4 dias'}</div>
      </div>
      <ul>
        <li>Iniciar de preferência nas primeiras 24 horas; depois de 10 dias da exposição, o benefício é mínimo (no Hib, até 30 dias).</li>
        <li>Meningococo, alternativas em dose única: ceftriaxona IM (125 mg abaixo de 12 anos; 250 mg a partir de 12 anos), primeira escolha na gestante; ciprofloxacino 500 mg VO a partir de 18 anos, não na gestante.</li>
        <li>Rifampicina é compatível com a amamentação.</li>
        <li>O paciente tratado com ceftriaxona ou cefotaxima não precisa de quimioprofilaxia.</li>
      </ul>
      <Fonte id="hcrp-meningite" />
      <Fonte id="ms-nt-154-2024" />
      <Fonte id="einstein-meningite" />
    </>
  )
}

function IamSupra() {
  const [peso, setPeso] = useState('')
  const [idade, setIdade] = useState<number | null>(0)
  const v75 = idade === 1
  const tnk = doseTenecteplase(num(peso), v75)
  const adj = adjuvantesFibrinolise(num(peso), v75)
  const alt = alteplaseIam(num(peso))
  return (
    <>
      <h2 className="titulo-secao">IAM com supra de ST: fibrinólise</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Angioplastia primária é a escolha se a hemodinâmica estiver a até 120 minutos. Fibrinolítico: sintomas há até 12 horas e transferência acima de 120 minutos. Dar o kit em até 10 minutos após o ECG.</div></div>
      <div className="rotulo">ECG</div>
      <ul>
        <li>Supra de ST (ponto J) ≥ 1 mm em 2 derivações contíguas.</li>
        <li>Em V2–V3: homens ≥ 2,5 mm abaixo de 40 anos e ≥ 2 mm a partir de 40; mulheres ≥ 1,5 mm.</li>
        <li>Bloqueio de ramo esquerdo ou direito novo.</li>
      </ul>
      <Opcoes titulo="Idade" opcoes={['Menos de 75 anos', '75 anos ou mais']} valor={idade} onChange={setIdade} />
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {tnk && adj ? (
        <div className="resultado r-intermediario" aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
          <div className="resultado-rotulo">Tenecteplase: {fmt(tnk.mg)} mg ({fmt(tnk.ml)} mL) IV em bolus{v75 ? `, metade dos ${tnk.base} mg da faixa de peso` : ''}</div>
          <div style={{ fontSize: 14.5, fontWeight: 600, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>AAS {adj.aasMg} mg VO + clopidogrel {adj.clopidogrelMg} mg VO.</span>
            <span>Enoxaparina: {v75 ? 'sem bolus; ' : `${adj.enoxaparinaBolusEvMg} mg IV em bolus + `}{fmt(adj.enoxaparinaScMg)} mg SC de 12/12h nas 2 primeiras doses (teto de {v75 ? 75 : 100} mg por dose).</span>
          </div>
        </div>
      ) : null}
      <div className="rotulo">Tenecteplase por peso</div>
      <ul>
        <li>Menos de 60 kg: 30 mg · 60 a 69 kg: 35 mg · 70 a 79 kg: 40 mg · 80 a 89 kg: 45 mg · 90 kg ou mais: 50 mg (frasco de 50 mg em 10 mL).</li>
        <li>75 anos ou mais: metade da dose.</li>
      </ul>
      <div className="rotulo">Sem tenecteplase: alteplase acelerada</div>
      <ul>
        <li>15 mg IV em bolus + 0,75 mg/kg em 30 minutos (máx. 50 mg) + 0,5 mg/kg em 60 minutos (máx. 35 mg); total de até 100 mg.{alt ? ` Para este peso: ${fmt(alt.fase1)} mg e depois ${fmt(alt.fase2)} mg (total ${fmt(alt.total)} mg).` : ''}</li>
      </ul>
      <div className="rotulo">Contraindicações absolutas</div>
      <ul>
        <li>Hemorragia intracraniana prévia; neoplasia ou lesão vascular estrutural do SNC; AVC isquêmico há menos de 6 meses.</li>
        <li>Suspeita de dissecção de aorta.</li>
        <li>Sangramento ativo (exceto menstruação); sangramento digestivo há menos de 30 dias; punção em local não compressível há menos de 24 horas; coagulopatia.</li>
        <li>TCE ou trauma de face há menos de 30 dias; cirurgia do SNC há menos de 2 meses.</li>
      </ul>
      <div className="rotulo">Contraindicações relativas</div>
      <ul>
        <li>PA ≥ 180/110 mmHg refratária; RCP prolongada ou traumática; AIT há até 6 meses; úlcera péptica ativa; cirurgia de grande porte há até 3 semanas.</li>
        <li>Gestação, ou parto ou aborto há menos de 7 dias; anticoagulante oral; endocardite.</li>
        <li>Maior risco de sangramento: 75 anos ou mais, baixo peso, sexo feminino.</li>
      </ul>
      <div className="rotulo">Depois do fibrinolítico</div>
      <ul>
        <li>Queda do supra ≥ 50% em 60 a 90 minutos: cateterismo entre 2 e 24 horas. Sem essa queda: cateterismo de resgate, urgente.</li>
        <li>Encaminhar ao centro de referência logo após a tenecteplase.</li>
        <li>Até o cateterismo ou a alta (no máximo até o 8º dia): AAS 100 mg/dia, clopidogrel 75 mg/dia e enoxaparina 1 mg/kg SC de 12/12h (0,75 mg/kg a partir de 75 anos; clearance abaixo de 30: 1 mg/kg/dia).</li>
      </ul>
      <Fonte id="socesp-iam-2024" />
      <Fonte id="sms-sp-iam-2024" />
    </>
  )
}

function DisseccaoAorta() {
  return (
    <>
      <h2 className="titulo-secao">Dissecção aguda de aorta</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="#A3141B" /><div>A suspeita contraindica fibrinolítico, mesmo com supra de ST (o flap pode ocluir o óstio coronário). Não usar D-dímero para descartar.</div></div>
      <div className="rotulo">Metas</div>
      <ul>
        <li>Frequência cardíaca abaixo de 60 bpm e PAS abaixo de 120 mmHg.</li>
        <li>Analgesia com opioide.</li>
      </ul>
      <div className="rotulo">1. Betabloqueador primeiro</div>
      <ul>
        <li>Metoprolol IV (1 mg/mL): 1 mL por vez, observando a pressão e a congestão, até a FC desejada; máximo de 15 mg.</li>
        <li>Esmolol em infusão contínua, se disponível.</li>
        <li>Na meta, iniciar betabloqueador oral de ação mais longa para evitar rebote.</li>
      </ul>
      <div className="rotulo">2. Só depois, vasodilatador</div>
      <ul>
        <li>Nitroprussiato 0,5 a 10 mcg/kg/min, em SG 5% protegido da luz.</li>
        <li>Vasodilatar antes do betabloqueador pode acelerar a FC e fazer a dissecção progredir.</li>
      </ul>
      <div className="rotulo">Tipo A ou tipo B</div>
      <ul>
        <li>Stanford A (aorta ascendente): cirurgia de urgência.</li>
        <li>Stanford B: tratamento clínico; cirurgia se houver dor que não cede, isquemia de membro, acometimento renal com insuficiência renal, progressão da dissecção ou expansão da aorta.</li>
      </ul>
      <Fonte id="hcrp-sindromes-aorticas" />
      <Fonte id="hcrp-eap" />
    </>
  )
}

function Hipocalemia() {
  const [meq, setMeq] = useState('20')
  const [via, setVia] = useState<number | null>(0)
  const v = via === 1 ? 'central' : 'periferica'
  const p = planoKcl(num(meq), v)
  return (
    <>
      <h2 className="titulo-secao">Hipocalemia</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>K abaixo de 3,5 mEq/L; grave abaixo de 3,0. Via oral é a preferencial. EV se grave ou com sintomas, com ECG contínuo e potássio a cada 2 a 4 horas. Corrigir também o magnésio baixo.</div></div>
      <div className="rotulo">Via oral</div>
      <ul>
        <li>Xarope de KCl 6% (15 mL = 12 mEq): 10 a 20 mL, 3 vezes ao dia.</li>
        <li>Comprimido de KCl (6 mEq): 1 a 2 comprimidos, 3 vezes ao dia.</li>
        <li>Passar para a via oral quando o K subir acima de 3,0.</li>
      </ul>
      <div className="rotulo">Via EV (KCl 19,1%: 1 mL = {fmt(KCL.meqPorMl)} mEq; ampola de 10 mL = {KCL.meqPorAmpola} mEq)</div>
      <ul>
        <li>KCl concentrado é medicamento de alto risco: sempre diluído em soro fisiológico, nunca em bolus.</li>
        <li>Veia periférica: até {KCL.periferica.maxMeqH} mEq/h e {KCL.periferica.maxMeqL} mEq/L.</li>
        <li>Veia central: até {KCL.central.maxMeqH} mEq/h e {KCL.central.maxMeqL} mEq/L; na UTI, até {KCL.central.maxMeqHUti} mEq/h com bomba de infusão e ECG contínuo.</li>
        <li>Bomba de infusão se a concentração passar de 40 mEq/L ou a velocidade passar de 10 mEq/h.</li>
      </ul>
      <Opcoes titulo="Acesso" opcoes={['Veia periférica', 'Veia central']} valor={via} onChange={setVia} />
      <Campo rotulo="Potássio a repor" valor={meq} onChange={setMeq} unidade="mEq" />
      {p ? (
        <div className="resultado r-intermediario" aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
          <div className="resultado-rotulo">{fmt(p.mlKcl)} mL de KCl 19,1% ({fmt(p.ampolas)} ampola{p.ampolas > 1 ? 's' : ''})</div>
          <div style={{ fontSize: 14.5, fontWeight: 600 }}>Diluir em pelo menos {p.volumeMinMl} mL de soro fisiológico e correr em no mínimo {fmt(p.horasMin)} h.</div>
        </div>
      ) : null}
      <Fonte id="einstein-hipopotassemia-2024" />
      <Fonte id="hcrp-hipocalemia" />
    </>
  )
}

function Hipernatremia() {
  const [na, setNa] = useState('')
  const [peso, setPeso] = useState('')
  const [mulher, setMulher] = useState(false)
  const [marc, alternar] = useConjunto()
  const r = hipernatremia(num(na), num(peso), mulher, marc.has(0))
  return (
    <>
      <h2 className="titulo-secao">Hipernatremia</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="#8A5A00" /><div>Choque ou hipovolemia: primeiro soro fisiológico ou Ringer lactato para restaurar o volume. Só depois corrigir a água livre.</div></div>
      <div className="grade-2">
        <Campo rotulo="Sódio" valor={na} onChange={setNa} unidade="mEq/L" />
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      </div>
      <div className="abas" role="radiogroup" aria-label="Sexo">
        <button role="radio" aria-checked={!mulher} onClick={() => setMulher(false)}>Homem</button>
        <button role="radio" aria-checked={mulher} onClick={() => setMulher(true)}>Mulher</button>
      </div>
      <Checklist itens={['Idoso']} marcados={marc} alternar={alternar} />
      <div className="resultado r-intermediario" aria-live="polite" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
        <div className="resultado-rotulo">{r ? `Não baixar de ${fmt(r.meta24h, 0)} mEq/L nas primeiras 24 h` : 'Informe sódio (>145) e peso'}</div>
        {r ? (
          <div style={{ fontSize: 14.5, fontWeight: 600, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span>Déficit de água livre: cerca de {fmt(r.deficitL)} L (água corporal {fmt(r.act)} L).</span>
            <span>Cada litro de SG 5% baixa cerca de {fmt(r.quedaPorLitroSg5)} mEq/L: em 24 h, cerca de {fmt(r.litrosAte10)} L, mais o volume das perdas que continuam.</span>
            <span>Estimativa: conferir sempre com o sódio dosado.</span>
          </div>
        ) : null}
      </div>
      <ul>
        <li>Crônica ou de tempo desconhecido: baixar no máximo 10 a 12 mEq/L em 24 horas (cerca de 0,5 mEq/L por hora). Queda rápida causa edema cerebral.</li>
        <li>Água livre: SG 5% EV ou água pela boca ou pela sonda, quando possível.</li>
        <li>Dosar o sódio com frequência e fazer exame neurológico seriado. Tratar a causa (perdas, diabetes insípido, falta de acesso à água).</li>
      </ul>
      <Fonte id="afya-hipernatremia-2019" />
      <Fonte id="acta-disturbios-he-2018" />
      <Fonte id="msd-hipernatremia" />
      <Fonte id="acta-hiponatremia-2018" />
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
        {aba === 'sepse' ? <Sepse /> : aba === 'cad' ? <Cad /> : aba === 'dor-toracica' ? <DorToracica /> : aba === 'avc' ? <Avc /> : aba === 'pre-eclampsia' ? <PreEclampsia /> : aba === 'anafilaxia' ? <Anafilaxia /> : aba === 'hipercalemia' ? <Hipercalemia /> : aba === 'hiponatremia' ? <Hiponatremia /> : aba === 'ait' ? <Ait /> : aba === 'tep' ? <Tep /> : aba === 'abstinencia' ? <Abstinencia /> : aba === 'arritmias' ? <Arritmias /> : aba === 'bradicardia' ? <Bradicardia /> : aba === 'eap' ? <EdemaPulmao /> : aba === 'crise-adrenal' ? <CriseAdrenal /> : aba === 'meningite' ? <Meningite /> : aba === 'iam-supra' ? <IamSupra /> : aba === 'disseccao-aorta' ? <DisseccaoAorta /> : aba === 'hipocalemia' ? <Hipocalemia /> : aba === 'hipernatremia' ? <Hipernatremia /> : aba === 'diluicao' ? <Navigate to="/calculadoras/diluicao" replace /> : <Curb65 />}
      </main>
    </>
  )
}
