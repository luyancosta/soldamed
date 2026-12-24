import { useEffect, useState } from 'react'
import { MenuTemas } from '../components/MenuTemas'
import { itensAgrupados } from '../lib/temasPlantao'
import { INDICE } from '../lib/busca'
import { Link, Navigate, useParams } from 'react-router-dom'
import { CRITERIOS_CURB65, calcularCurb65, type CriterioCurb } from '../lib/curb65'
import { CRITERIOS_SRIS, DISFUNCOES_ORGANICAS, PACOTE_1H, avaliarSepse } from '../lib/sepse'
import { calcularCad } from '../lib/cad'
import { HEART, classificarHeart, doseAlteplase } from '../lib/escores'
import { Campo, Checklist, Opcoes, fmt, num, numMilhar, useConjunto } from '../components/Formulario'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeCheck, IconeSeta, IconeVoltar } from '../components/Icones'
import { useModo } from '../lib/modo'
import { DrogasBomba, Intubacao, Parada } from './PlantaoEmergencia'
import { amoxClavCrianca, ceftriaxonaEpiglotite, classificarSsj, GARGANTA_ALERTA, HINTS_DESVIO, HINTS_IMPULSO, HINTS_NISTAGMO, lerHints, mortalidadeScorten, pontosScorten, prednisonaDia, REACAO_SINAIS, SCORTEN, tipoReacao, VERTIGEM_ALERTA } from '../lib/otorrino'
import { COMPARTIMENTAL, lidocainaOmbro, manitolGlaucoma, OLHO_ALERTA, OTTAWA, OTTAWA_EXCECOES, raioXOttawa } from '../lib/ortopedia'
import { anestesicoLocal, choqueTrauma, dosesHerniacao, FIOS, hidratacaoQueimado, OBSTRUCAO_GRAVE, QUEIMADO_CENTRO, REGRA_NOVE, TCE_1H, TCE_8H, TCE_CRIANCA, TCE_CRIANCA_SEMPRE, tomografiaAdulto, tomografiaCrianca, type Queimado } from '../lib/trauma'
import { ALVO_SATURACAO_RN, altoFluxo, alvoSaturacaoRn, avaliarBronquiolite, avaliarIctericia, avaliarPneumonia, BVA_GRAVE, BVA_MODERADA, BVA_OUTROS, condutaItuCrianca, CRUPE_NIVEIS, DESIDRATACAO_GRAVES, DESIDRATACAO_SINAIS, dosesAsmaCrianca, dosesConvulsao, dosesCrupe, dosesFalciforme, dosesFebre, dosesItuCrianca, dosesPneumonia, FEBRE_FAIXAS, febreSemFoco, ITU_VENOSO, limiteTaquipneia, planoHidratacao, PNEUMONIA_PERIGO, reanimacaoRn, volumesHidratacao } from '../lib/pediatria'
import { choqueObstetrico, classificarCtg, condutaBolsaRota, condutaPrematuro, CORIO_ITENS, corioamnionite, criterioHpp, CTG_BASE, CTG_DESACELERACAO, CTG_VARIABILIDADE, elegibilidadeEstrogenio, ESTROGENIO_EVITAR, ESTROGENIO_NAO, limiarTransfusaoMacica, limiteExpulsivo, metotrexatoEctopica, ocitocinaMui, partograma, quedaBeta, REACOES, velocidadeTaco, type Indicacao } from '../lib/obstetricia'
import { calcularAbcd2, calcularWellsTep, WELLS_TEP, classificarCiwa, classificarHipercalemia, correcaoHiponatremia, doseAdrenalina, volumeAnafilaxia, ADENOSINA_MG, AMIODARONA_IV, totalAmiodaronaMg, VERAPAMIL_TETO_MG, BRADICARDIA, dosesAtropinaAteMaximo, faixaDopamina, EAP, furosemidaUsuario, CRISE_ADRENAL, rifampicinaHib, rifampicinaMeningococo, type FaixaContato, adjuvantesFibrinolise, alteplaseIam, doseTenecteplase, hipernatremia, KCL, planoKcl, ccpVarfarina, ccpXa, escoreIch, glasgowBlatchford, hidratacaoDengue, mascc, MASCC_ITENS, MORTALIDADE_ICH, terlipressina, vancomicinaNf, volumeAbc2, wfns, antibioticoFraturaExposta, cha2ds2va, criteriosHunter, dantroleno, dosesDoac, enoxaparinaScassst, esmolol, hnfScassst, riscoScassst, TEMPO_CATETERISMO, twist, TWIST_ITENS, profilaxiaRaiva, soroAntirrabico, type AnimalRaiva, type ExposicaoRaiva, type CondutaRaiva, profilaxiaTetano, IMUNIZACAO_PASSIVA_TETANO, type HistoriaTetano, ampolasOfidico, ANTIVENENO_OFIDICO, type TipoOfidico, type GravidadeVeneno, ANTIVENENO_ESCORPIAO, ESCORPIAO_MAX_AMPOLAS, doseParacetamolIngerida, linhaNomogramaParacetamol, acetilcisteinaIv, atropinaDobrando, atropinaManutencao, atropinaPediatrica, NALOXONA, naloxonaPediatrica, naloxonaInfusaoMlH, FLUMAZENIL, flumazenilPediatrico, glicoseIvHipoglicemia, doseGlucagon, glicoseOralHipoglicemia, pressaoArterialMedia, nitroprussiatoFaixa, esmololCrise, avaliarEhh, planoEhh, prednisolonaCriseAsmaCrianca, antibioticoDpoc, calcioCorrigido, manutencaoGluconato, gravidadeHipercalcemia, doseZoledronato, magnesioMaxDiaG, basalBolus, insulinaCorrecao, nphCorticoide, type PerfilCorrecao, BISAP_UREIA_MG_DL, bisap, hidratacaoPancreatite, grauTokyo, albuminaPbe, albuminaParacentese, oakland, ALVARADO_ITENS, alvarado, morfinaColica, amoxicilinaLeptoCrianca, grauPeDiabetico, prednisonaLoxosceles, ANTIVENENO_ARANHA, tamanhoPneumotorax, doseHemocomponentes, amoxicilinaOma, alternativasOma, clorpromazinaEnxaqueca, gravidadeCadPediatrica, planoCadPediatrica, potassioCadPediatrica, DEFICIT_CAD_PED } from '../lib/urgencias'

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
  { id: 'hda-varicosa', nome: 'HDA varicosa' },
  { id: 'hda-nao-varicosa', nome: 'HDA não varicosa' },
  { id: 'neutropenia-febril', nome: 'Neutropenia febril' },
  { id: 'dengue-grave', nome: 'Dengue C e D' },
  { id: 'hemorragia-cerebral', nome: 'Hemorragia intraparenquimatosa' },
  { id: 'hsa', nome: 'Hemorragia subaracnoide' },
  { id: 'iam-sem-supra', nome: 'IAM sem supra' },
  { id: 'fibrilacao-atrial', nome: 'Fibrilação atrial' },
  { id: 'pericardite', nome: 'Pericardite' },
  { id: 'isquemia-mesenterica', nome: 'Isquemia mesentérica' },
  { id: 'fratura-exposta', nome: 'Fratura exposta' },
  { id: 'snm', nome: 'Síndrome neuroléptica maligna' },
  { id: 'serotoninergica', nome: 'Síndrome serotoninérgica' },
  { id: 'torcao-testicular', nome: 'Torção testicular' },
  { id: 'raiva', nome: 'Raiva (pós-exposição)' },
  { id: 'tetano', nome: 'Tétano (ferimento)' },
  { id: 'ofidismo', nome: 'Acidente ofídico' },
  { id: 'escorpionismo', nome: 'Escorpionismo' },
  { id: 'paracetamol', nome: 'Intoxicação por paracetamol' },
  { id: 'organofosforados', nome: 'Organofosforados e carbamatos' },
  { id: 'opioides', nome: 'Opioides (naloxona)' },
  { id: 'benzodiazepinicos', nome: 'Benzodiazepínicos (flumazenil)' },
  { id: 'cocaina', nome: 'Cocaína' },
  { id: 'hipoglicemia', nome: 'Hipoglicemia' },
  { id: 'crise-hipertensiva', nome: 'Crise hipertensiva' },
  { id: 'ehh', nome: 'Estado hiperosmolar' },
  { id: 'asma', nome: 'Crise de asma' },
  { id: 'dpoc', nome: 'DPOC exacerbada' },
  { id: 'agitacao', nome: 'Agitação psicomotora' },
  { id: 'hipocalcemia', nome: 'Hipocalcemia' },
  { id: 'hipercalcemia', nome: 'Hipercalcemia' },
  { id: 'magnesio', nome: 'Magnésio' },
  { id: 'intoxicacao-alcoolica', nome: 'Intoxicação alcoólica' },
  { id: 'insulina-hospitalar', nome: 'Insulina no internado' },
  { id: 'pancreatite', nome: 'Pancreatite aguda' },
  { id: 'colecistite-colangite', nome: 'Colecistite e colangite' },
  { id: 'encefalopatia-hepatica', nome: 'Encefalopatia hepática' },
  { id: 'pbe-ascite', nome: 'Ascite e PBE' },
  { id: 'hdb', nome: 'HDB' },
  { id: 'apendicite', nome: 'Apendicite' },
  { id: 'colica-nefretica', nome: 'Cólica nefrética' },
  { id: 'leptospirose', nome: 'Leptospirose' },
  { id: 'pe-diabetico', nome: 'Pé diabético' },
  { id: 'fasciite', nome: 'Fasciíte necrosante' },
  { id: 'araneismo', nome: 'Aranhas' },
  { id: 'pneumotorax', nome: 'Pneumotórax' },
  { id: 'epistaxe', nome: 'Epistaxe' },
  { id: 'hemocomponentes', nome: 'Hemocomponentes' },
  { id: 'reacao-transfusional', nome: 'Reação transfusional' },
  { id: 'transfusao-macica', nome: 'Transfusão maciça' },
  { id: 'hemorragia-pos-parto', nome: 'Hemorragia pós-parto' },
  { id: 'cardiotocografia', nome: 'Cardiotocografia' },
  { id: 'partograma', nome: 'Partograma' },
  { id: 'parto-prematuro', nome: 'Parto prematuro' },
  { id: 'bolsa-rota', nome: 'Bolsa rota' },
  { id: 'sangramento-gestacao', nome: 'Sangramento na gestação' },
  { id: 'contracepcao', nome: 'Anticoncepção' },
  { id: 'otite-media', nome: 'Otite média aguda' },
  { id: 'orquiepididimite', nome: 'Orquiepididimite' },
  { id: 'calazio-hordeolo', nome: 'Calázio e hordéolo' },
  { id: 'queimadura-solar', nome: 'Queimadura solar' },
  { id: 'enxaqueca', nome: 'Enxaqueca no PS' },
  { id: 'lombalgia', nome: 'Lombalgia' },
  { id: 'crise-panico', nome: 'Crise de pânico' },
  { id: 'acatisia', nome: 'Acatisia' },
  { id: 'cad-pediatrica', nome: 'CAD na criança' },
  { id: 'bronquiolite', nome: 'Bronquiolite' },
  { id: 'crupe', nome: 'Crupe' },
  { id: 'reanimacao-neonatal', nome: 'Reanimação neonatal' },
  { id: 'asma-crianca', nome: 'Asma na criança' },
  { id: 'itu-crianca', nome: 'Infecção urinária na criança' },
  { id: 'falciforme', nome: 'Doença falciforme' },
  { id: 'febre-sem-foco', nome: 'Febre sem foco' },
  { id: 'convulsao-febril', nome: 'Convulsão febril' },
  { id: 'desidratacao', nome: 'Diarreia (planos A, B e C)' },
  { id: 'pneumonia-crianca', nome: 'Pneumonia na criança' },
  { id: 'ictericia', nome: 'Icterícia do recém-nascido' },
  { id: 'trauma', nome: 'Trauma (xABCDE)' },
  { id: 'trauma-cranio', nome: 'Trauma de crânio' },
  { id: 'queimadura', nome: 'Queimadura' },
  { id: 'sutura', nome: 'Sutura' },
  { id: 'obstrucao-intestinal', nome: 'Obstrução intestinal' },
  { id: 'entorse', nome: 'Entorse (Ottawa)' },
  { id: 'fraturas', nome: 'Fraturas' },
  { id: 'luxacao', nome: 'Luxação de ombro e cotovelo' },
  { id: 'olho-vermelho', nome: 'Olho vermelho' },
  { id: 'olho-trauma', nome: 'Trauma no olho' },
  { id: 'engasgo', nome: 'Engasgo e corpo estranho' },
  { id: 'garganta-grave', nome: 'Garganta grave' },
  { id: 'paralisia-facial', nome: 'Paralisia facial' },
  { id: 'vertigem-aguda', nome: 'Vertigem aguda (HINTS)' },
  { id: 'surdez-subita', nome: 'Surdez súbita' },
  { id: 'reacao-grave-remedio', nome: 'Reação grave a remédio' },
  { id: 'parada', nome: 'Parada cardíaca' },
  { id: 'intubacao', nome: 'Intubação' },
  { id: 'drogas-bomba', nome: 'Drogas em bomba' },
  { id: 'crianca-peso', nome: 'Criança pelo peso' },
]
const ITENS_MENU = itensAgrupados(ABAS)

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
            {p.nivel === 'ok' ? <IconeCheck cor="var(--verde)" /> : <IconeAlerta cor={p.nivel === 'bloqueio' ? 'var(--vermelho-escuro)' : 'var(--alerta-icone)'} />}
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
        <div className="aviso aviso-vermelho"><IconeAlerta cor="var(--vermelho-escuro)" /><div><b>Padrão de oclusão/alto risco marcado:</b> acionar imediatamente o fluxo de reperfusão/hemodinâmica do serviço.</div></div>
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Glicemia capilar antes de tudo: hipoglicemia imita AVC. Escala recomendada: NIHSS.</div></div>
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Gestante ≥20 semanas ou puérpera com PA ≥140/90: pesquisar sinais de gravidade. Chamar o obstetra.</div></div>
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
      <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div><b>Adrenalina IM primeiro, sem esperar.</b> Anti-histamínico e corticoide não substituem a adrenalina.</div></div>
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Faça um ECG já. Paciente sem sintomas, com ECG normal e sem causa: repetir a coleta sem garrote (pseudo-hipercalemia).</div></div>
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
        <div><b>1. Cálcio (se ECG alterado):</b> gluconato de cálcio 10% 10–20 mL em 100 mL de SF ou SG 5%, em 2–5 min (30 min se digitálico). Repetir após 5 min se o ECG seguir alterado. O protocolo da Ebserh (HUAC-UFCG, 2024) indica cálcio também com K acima de 6,5, mesmo com ECG normal.</div>
        <div><b>2. Insulina + glicose:</b> insulina regular 10 UI + 100 mL de glicose 50% (ou 500 mL de SG 10%) EV em 10–30 min, até 4/4h. Glicemia &gt;250: sem glicose. Glicemia capilar.</div>
        <div><b>Beta-2:</b> salbutamol 10 a 20 mg nebulizado em 15 min (2 a 4 mL da solução de 5 mg/mL + 4 mL de SF), sempre junto com a insulina. Cuidado com taquicardia e doença coronariana. Dose de asma (10 gotas, cerca de 2,5 mg) é pouca aqui.</div>
        <div><b>Bicarbonato de sódio 8,4%:</b> 1 mEq/kg EV em 15–20 min, só com acidose metabólica.</div>
        <div><b>3. Retirar:</b> furosemida 40–80 mg EV (hipervolemia); poliestirenossulfonato de cálcio 15–30 g VO a cada 4–6 h, ou ciclossilicato de zircônio sódico 10 g VO 3x/dia onde houver; diálise se refratária.</div>
        <div>Suspender IECA, BRA, poupadores de K, AINE, betabloqueador não seletivo, digital, heparina e trimetoprim.</div>
      </section>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/hipercalemia" className="botao-link">Resumo completo de hipercalemia →</Link>
        <Fonte id="huac-hipercalemia-2024" />
        <Fonte id="hcufmg-ciclossilicato-2025" />
        <Fonte id="afya-hipercalemia-2022" />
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Confirme a osmolalidade (afaste hiperglicemia) e a volemia. Corrigir rápido demais causa desmielinização osmótica.</div></div>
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
        <div><b>Subiu demais (sódio inicial abaixo de 120):</b> suspender a correção e, com o especialista, avaliar baixar o sódio: desmopressina 2 a 4 mcg de 8/8h ou água livre (SG 5% 3 mL/kg/h), com sódio de hora em hora.</div>
      </section>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/hiponatremia" className="botao-link">Resumo completo de hiponatremia →</Link>
        <Fonte id="hcufmg-hiponatremia-2021" />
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Déficit ainda presente é AVC até prova em contrário: siga o protocolo de AVC agudo. AIT pede investigação no mesmo dia, qualquer que seja o escore.</div></div>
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Convulsão, delirium, febre ou rebaixamento: tratar como grave, independentemente da soma. Tiamina antes de glicose.</div></div>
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Instável (hipotensão, rebaixamento do nível de consciência, dor torácica ou dispneia de origem cardíaca): cardioversão elétrica sincronizada imediata. Não esperar medicamento.</div></div>
      <div className="rotulo">Cardioversão sincronizada (com sedação, sem atrasar)</div>
      <ul>
        <li>QRS estreito e regular: 50 a 100 J. QRS largo e regular: 100 J.</li>
        <li>QRS estreito e irregular (fibrilação atrial): 120 a 200 J no bifásico, 200 J no monofásico.</li>
        <li>Não reverteu: aumentar a carga aos poucos.</li>
      </ul>
      <div className="rotulo">QRS estreito e regular (taquicardia supraventricular), estável</div>
      <ul>
        <li>Manobras vagais primeiro.</li>
        <li>Adenosina {ADENOSINA_MG[0]} mg em bolus rápido, seguida de 20 mL de soro fisiológico, com o braço elevado. Preferir veia proximal.</li>
        <li>Sem reversão em 1 a 2 minutos: adenosina {ADENOSINA_MG[1]} mg; se preciso, mais uma dose de {ADENOSINA_MG[2]} mg.</li>
        <li>Asma: não usar adenosina. Uso de dipiridamol ou carbamazepina, transplante cardíaco ou acesso central: começar com 3 mg.</li>
        <li>Metoprolol 5 mg IV a cada 5 minutos, até 15 mg. Não usar com disfunção ventricular, asma ou distúrbio grave de condução.</li>
        <li>Verapamil 2,5 a 5 mg IV lento; pode repetir 5 a 10 mg após 15 a 30 minutos; teto de {VERAPAMIL_TETO_MG} mg. Não usar com hipotensão, insuficiência cardíaca, choque ou bloqueio AV.</li>
      </ul>
      <div className="rotulo">QRS largo e regular (considerar taquicardia ventricular até prova em contrário), estável</div>
      <ul>
        <li>Amiodarona {AMIODARONA_IV.ataqueMg} mg IV em 10 minutos, diluída em 100 mL de SG5%. O protocolo do SAMU permite repetir até 450 mg.</li>
        <li>Torsades de pointes: sulfato de magnésio 1 a 2 g IV. Instável ou sem pulso: desfibrilar.</li>
        <li>Manutenção: {AMIODARONA_IV.fase1.mgPorMin} mg/min por {AMIODARONA_IV.fase1.horas} horas, depois {fmt(AMIODARONA_IV.fase2.mgPorMin)} mg/min por {AMIODARONA_IV.fase2.horas} horas. Total em 24 horas: {total} mg (com doses repetidas, no máximo 2,2 g).</li>
        <li>Não usar verapamil nem outros bloqueadores do nó AV em QRS largo. A amiodarona pode causar hipotensão, sobretudo na dose de ataque.</li>
      </ul>
      <Fonte id="ms-samu-sav-2016" />
      <Fonte id="sbc-rcp-2019" />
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Tratar quando há sinais de instabilidade causados pela bradicardia: rebaixamento da consciência, congestão pulmonar, choque ou dor torácica. Em geral aparecem com FC ≤ 50 bpm.</div></div>
      <div className="rotulo">1. Atropina</div>
      <ul>
        <li>{fmt(a.doseMg)} mg IV em bolus a cada {a.intervaloMin} minutos, até {a.maxMg} mg ({dosesAtropinaAteMaximo()} doses). Doses menores que 0,5 mg podem piorar a bradicardia.</li>
        <li>É ponte para o marca-passo: o efeito dura pouco. Cautela na síndrome coronariana aguda.</li>
        <li>O Ministério da Saúde (SAMU) e a SBC (2019) usam 0,5 mg por dose; a AHA (2025) passou a usar 1 mg, com o mesmo máximo de 3 mg.</li>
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
      <Fonte id="ms-samu-sav-2016" />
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Sentar o paciente, oxigênio, monitorização e acesso venoso. Procurar a causa: crise hipertensiva, síndrome coronariana aguda, arritmia, valvopatia.</div></div>
      <div className="rotulo">Ventilação não invasiva (VNI)</div>
      <ul>
        <li>CPAP de 5 a 10 cmH₂O, ou BiPAP com EPAP de 5 a 10 e IPAP até 15.</li>
        <li>Reavaliar em 30 a 120 minutos, pela clínica e pela gasometria.</li>
        <li>Não usar se: parada respiratória iminente, instabilidade hemodinâmica, rebaixamento da consciência (exceto por retenção de CO₂), paciente que não colabora, trauma de face, incapaz de proteger a via aérea, secreção excessiva.</li>
      </ul>
      <div className="rotulo">Vasodilatador (só com pressão adequada)</div>
      <ul>
        <li>Nitroglicerina IV {EAP.nitroglicerinaMcgMin[0]} a {EAP.nitroglicerinaMcgMin[1]} mcg/min, diluída em SF, subindo 10 a 20 a cada 15 minutos. Escolha se houver suspeita de síndrome coronariana aguda.</li>
        <li>Nitroprussiato {fmt(EAP.nitroprussiatoMcgKgMin[0])} a {EAP.nitroprussiatoMcgKgMin[1]} mcg/kg/min, em SG 5%, com frasco e equipo protegidos da luz, subindo 0,3 a 0,5 a cada 15 minutos. Melhor opção no EAP hipertensivo.</li>
        <li>O Ministério da Saúde aceita vasodilatador com PAS a partir de 85 mmHg, com alvo de 110 a 130.</li>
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
      <Fonte id="ms-linha-ic" />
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
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Suspeita (hipotensão ou choque que não melhora com volume, dor abdominal, náuseas e vômitos, síncope, hiponatremia, hipercalemia, insuficiência adrenal conhecida): tratar na hora, sem esperar exame.</div></div>
      <div className="rotulo">1. Hidrocortisona</div>
      <ul>
        <li>{c.hidrocortisonaBolusMg} mg IV em bolus, imediatamente.</li>
        <li>Depois, {c.manutencaoMgDia} mg por dia: {c.manutencaoMgDia / c.tomadasPorDia} mg IV de 6/6h. Nessa dose não é preciso fludrocortisona.</li>
        <li>Criança, ataque IV: recém-nascido 20 mg; lactente e pré-escolar 50 mg; maiores 100 mg. Depois, 60 a 100 mg/m² por dia, divididos de 6/6h.</li>
        <li>Se precisar colher cortisol, começar com dexametasona, que não interfere na dosagem (a hidrocortisona invalida o exame). Não atrasar o tratamento por isso.</li>
      </ul>
      <div className="rotulo">2. Volume e glicose</div>
      <ul>
        <li>Soro fisiológico 0,9%: {c.soroPrimeiraHoraL} litro na primeira hora, com monitorização cardíaca; em geral {c.soro24hL[0]} a {c.soro24hL[1]} litros nas primeiras 24 horas.</li>
        <li>Glicose (SG 5% ou 10%), sobretudo se houver hipoglicemia.</li>
        <li>Depois de estabilizar, manter salina mais lenta por 24 a 48 horas e procurar o fator desencadeante, como infecção.</li>
      </ul>
      <Fonte id="pcdt-insuficiencia-adrenal-2020" />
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
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Não atrasar o antibiótico esperando a TC. Colher sangue e líquor para cultura. Notificação compulsória em até 24 horas.</div></div>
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
        <li>Onde há pneumococo resistente, protocolos como o do Einstein já associam vancomicina ao empírico. Nunca usar vancomicina sozinha.</li>
      </ul>
      <div className="rotulo">Antibiótico empírico (criança)</div>
      <ul>
        <li>Até 2 meses: ampicilina + cefotaxima, com dose por idade e peso. Evitar ceftriaxona no período neonatal.</li>
        <li>Acima de 2 meses: ceftriaxona 100 mg/kg/dia IV, divididos de 12/12h (máx. 4 g/dia).</li>
      </ul>
      <div className="rotulo">Duração</div>
      <ul>
        <li>Meningococo 5 a 7 dias; Haemophilus influenzae b 7 a 10 dias; pneumococo 10 a 14 dias; outros gram-negativos 21 dias.</li>
      </ul>
      <div className="rotulo">Dexametasona</div>
      <ul>
        <li>Adulto 10 mg IV; criança 0,15 mg/kg IV (máx. 10 mg), de 6/6h por 2 a 4 dias. Começar imediatamente antes ou junto da primeira dose do antibiótico.</li>
        <li>O Guia do Ministério não fixa a dose e considera discutível o corticoide no choque da doença meningocócica.</li>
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
      <Fonte id="gvs-meningites-2024" />
      <Fonte id="hcrp-meningite" />
      <Fonte id="ms-nt-154-2024" />
      <Fonte id="einstein-meningite" />
      <Fonte id="msd-meningite" />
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Angioplastia primária é a escolha se a hemodinâmica estiver a até 120 minutos. Fibrinolítico: sintomas há até 12 horas e transferência acima de 120 minutos. Dar o kit em até 10 minutos após o ECG.</div></div>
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Os prazos variam. A diretriz do Espírito Santo (2025) conta como absolutas: trauma de crânio ou face e AVC isquêmico há menos de 3 meses, cirurgia grande há menos de 3 semanas, sangramento interno há 2 a 4 semanas e RCP acima de 10 minutos. Na dúvida, valha-se do prazo mais longo e discuta com a hemodinâmica.</div></div>
      <div className="rotulo">Depois do fibrinolítico</div>
      <ul>
        <li>Queda do supra ≥ 50% em 60 a 90 minutos: cateterismo entre 2 e 24 horas. Sem essa queda: cateterismo de resgate, urgente.</li>
        <li>Encaminhar ao centro de referência logo após a tenecteplase.</li>
        <li>Até o cateterismo ou a alta (no máximo até o 8º dia): AAS 100 mg/dia, clopidogrel 75 mg/dia e enoxaparina 1 mg/kg SC de 12/12h (0,75 mg/kg a partir de 75 anos; clearance abaixo de 30: 1 mg/kg/dia).</li>
      </ul>
      <Fonte id="ms-linha-iam" />
      <Fonte id="socesp-iam-2024" />
      <Fonte id="ses-es-sca-2025" />
      <Fonte id="sms-sp-iam-2024" />
    </>
  )
}

function DisseccaoAorta() {
  return (
    <>
      <h2 className="titulo-secao">Dissecção aguda de aorta</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>A suspeita contraindica fibrinolítico, mesmo com supra de ST (o flap pode ocluir o óstio coronário). Não usar D-dímero para descartar.</div></div>
      <div className="rotulo">Metas</div>
      <ul>
        <li>Frequência cardíaca abaixo de 60 bpm e PAS entre 90 e 120 mmHg, em 20 minutos.</li>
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
        <li>Nitroprussiato: começar com 0,25 a 0,5 mcg/kg/min e subir até a meta (máx. 10), em SG 5% protegido da luz.</li>
        <li>Vasodilatar antes do betabloqueador pode acelerar a FC e fazer a dissecção progredir.</li>
      </ul>
      <div className="rotulo">Tipo A ou tipo B</div>
      <ul>
        <li>Stanford A (aorta ascendente): cirurgia de urgência.</li>
        <li>Stanford B: tratamento clínico; cirurgia se houver dor que não cede, isquemia de membro, acometimento renal com insuficiência renal, progressão da dissecção ou expansão da aorta.</li>
      </ul>
      <Fonte id="sbc-ha-2025" />
      <Fonte id="hcrp-sindromes-aorticas" />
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>K abaixo de 3,5 mEq/L; grave abaixo de 3,0. Via oral é a preferencial. EV se grave ou com sintomas, com ECG contínuo e potássio a cada 2 a 4 horas. Corrigir também o magnésio baixo.</div></div>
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Choque ou hipovolemia: primeiro soro fisiológico ou Ringer lactato para restaurar o volume. Só depois corrigir a água livre.</div></div>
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

const ESTILO_RES = { flexDirection: 'column', alignItems: 'flex-start', gap: 4 } as const
const ESTILO_LINHAS = { fontSize: 14.5, fontWeight: 600, display: 'flex', flexDirection: 'column', gap: 2 } as const

function HdaVaricosa() {
  const [peso, setPeso] = useState('')
  const t = terlipressina(num(peso))
  return (
    <>
      <h2 className="titulo-secao">HDA varicosa</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Na suspeita (cirrose ou sinais de hipertensão portal), começar o vasoativo e o antibiótico antes da endoscopia.</div></div>
      <div className="rotulo">Primeiras medidas</div>
      <ul>
        <li>Dois acessos venosos calibrosos; intubar se o sangramento for volumoso ou a consciência estiver rebaixada.</li>
        <li>Transfusão restritiva: concentrado de hemácias se Hb abaixo de 7 g/dL, com alvo entre 7 e 9. Excesso de volume aumenta a pressão portal.</li>
      </ul>
      <div className="rotulo">Vasoativo (2 a 5 dias)</div>
      <ul>
        <li>Terlipressina: 1 a 2 mg IV lento como dose inicial, depois a dose de manutenção abaixo a cada 4 horas, até 24 horas sem sangrar (pode ir a 2 ou 3 dias).</li>
        <li>Octreotida: 50 mcg IV em bolus e depois 50 mcg/h em infusão contínua.</li>
      </ul>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {t ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Terlipressina: {fmt(t.manutencaoMg)} mg IV a cada 4 h ({fmt(t.frascos)} frasco{t.frascos > 1 ? 's' : ''} de 1 mg)</div>
          <div style={ESTILO_LINHAS}>
            <span>Teto diário da bula: {fmt(t.maxDiaMg.min)} a {fmt(t.maxDiaMg.max)} mg (120 a 150 mcg/kg/dia).</span>
            {t.totalDia4hMg > t.maxDiaMg.max ? <span>A cada 4 h somam {fmt(t.totalDia4hMg)} mg/dia, acima desse teto para este peso: conferir o intervalo com o protocolo local.</span> : null}
          </div>
        </div>
      ) : null}
      <ul>
        <li>Terlipressina é contraindicada na gestação, no choque séptico com baixo débito e em IAM ou AVC nos últimos 3 meses. Monitorar ECG (QT), sódio e potássio.</li>
      </ul>
      <div className="rotulo">Antibiótico e endoscopia</div>
      <ul>
        <li>Ceftriaxona 1 g IV 1 vez ao dia por até 7 dias (previne infecção e ressangramento no cirrótico).</li>
        <li>Endoscopia em até 12 horas, após estabilizar; a ligadura elástica é preferida à escleroterapia.</li>
        <li>Sangramento que não para: balão (Sengstaken-Blakemore) como ponte e TIPS de resgate.</li>
      </ul>
      <Fonte id="bula-terlipressina" />
      <Fonte id="hupaa-ufal-eda-2025" />
      <Fonte id="imip-hda-2025" />
      <Fonte id="afya-cirrose-emergencia-2019" />
      <Fonte id="msd-varizes" />
    </>
  )
}

function HdaNaoVaricosa() {
  const [ureia, setUreia] = useState('')
  const [hb, setHb] = useState('')
  const [pas, setPas] = useState('')
  const [mulher, setMulher] = useState(false)
  const [marc, alternar] = useConjunto()
  const u = num(ureia), h = num(hb), p = num(pas)
  const gbs = u !== undefined && h !== undefined && p !== undefined
    ? glasgowBlatchford({ ureiaMgDl: u, hb: h, mulher, pas: p, fc100: marc.has(0), melena: marc.has(1), sincope: marc.has(2), hepatopatia: marc.has(3), ic: marc.has(4) })
    : null
  return (
    <>
      <h2 className="titulo-secao">HDA não varicosa</h2>
      <div className="rotulo">Escore de Glasgow-Blatchford</div>
      <div className="grade-2">
        <Campo rotulo="Ureia" valor={ureia} onChange={setUreia} unidade="mg/dL" />
        <Campo rotulo="Hemoglobina" valor={hb} onChange={setHb} unidade="g/dL" />
      </div>
      <Campo rotulo="PA sistólica" valor={pas} onChange={setPas} unidade="mmHg" />
      <div className="abas" role="radiogroup" aria-label="Sexo">
        <button role="radio" aria-checked={!mulher} onClick={() => setMulher(false)}>Homem</button>
        <button role="radio" aria-checked={mulher} onClick={() => setMulher(true)}>Mulher</button>
      </div>
      <Checklist itens={['FC ≥ 100 bpm', 'Melena', 'Síncope', 'Doença hepática', 'Insuficiência cardíaca']} marcados={marc} alternar={alternar} />
      <div className={`resultado ${gbs === null ? 'r-intermediario' : gbs <= 1 ? 'r-baixo' : 'r-alto'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{gbs === null ? 'Informe ureia, hemoglobina e PA sistólica' : `${gbs} ponto${gbs === 1 ? '' : 's'} (máximo 23)`}</div>
        {gbs !== null ? (
          <div style={ESTILO_LINHAS}><span>{gbs <= 1 ? 'Muito baixo risco: pode ter manejo e endoscopia ambulatoriais.' : 'Internar e fazer endoscopia em até 24 horas.'}</span></div>
        ) : null}
      </div>
      <ul>
        <li>Use a ureia do laboratório (mg/dL); o app converte para mmol/L, a unidade do escore original. Se o laudo trouxer BUN, multiplique por 2,14.</li>
      </ul>
      <div className="rotulo">Conduta</div>
      <ul>
        <li>Cristaloide para estabilizar. Transfundir se Hb ≤ 7 g/dL (alvo 7 a 9); com doença cardiovascular, se Hb ≤ 8 (alvo ≥ 10).</li>
        <li>IBP EV em dose alta: omeprazol ou pantoprazol 80 mg em bolus e depois 8 mg/h. Antes da endoscopia ele pode ser iniciado, mas não deve atrasá-la. Após terapia endoscópica, manter por 72 horas (alternativa: bolus EV 2 vezes ao dia).</li>
        <li>Sangramento grave ou ativo: eritromicina 250 mg IV de 30 a 120 minutos antes da endoscopia, para esvaziar o estômago. Evitar se QT longo ou alergia a macrolídeo.</li>
        <li>Endoscopia em até 24 horas, após ressuscitação; fazer antes de 12 horas não melhora o desfecho.</li>
        <li>Ácido tranexâmico não é recomendado.</li>
      </ul>
      <Fonte id="esge-hdanv-2021" />
      <Fonte id="hupaa-ufal-eda-2025" />
      <Fonte id="blatchford-2000" />
    </>
  )
}

function NeutropeniaFebril() {
  const [sint, setSint] = useState<number | null>(null)
  const [marc, alternar] = useConjunto()
  const [peso, setPeso] = useState('')
  const m = mascc(sint, marc)
  const v = vancomicinaNf(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Neutropenia febril</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Antibiótico em até 1 hora da chegada, sem esperar exames. Colher hemoculturas e urocultura e pedir raio X de tórax sem atrasar a dose.</div></div>
      <ul>
        <li>Febre ≥ 37,8 °C com neutrófilos abaixo de 500/mm³, ou abaixo de 1.000/mm³ com queda prevista para menos de 500 em 48 horas.</li>
      </ul>
      <Opcoes titulo="Escore MASCC: carga de sintomas" opcoes={['Nenhum ou leves (5)', 'Moderados (3)', 'Graves (0)']} valor={sint} onChange={setSint} />
      <Checklist itens={MASCC_ITENS.map((i) => `${i.texto} (${i.pontos})`)} marcados={marc} alternar={alternar} />
      <div className={`resultado ${m === null ? 'r-intermediario' : m >= 21 ? 'r-baixo' : 'r-alto'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{m === null ? 'Escolha a carga de sintomas' : `MASCC ${m}: ${m >= 21 ? 'baixo risco' : 'alto risco'}`}</div>
      </div>
      <div className="rotulo">Esquema empírico</div>
      <ul>
        <li>MASCC ≥ 21: amoxicilina-clavulanato 875/125 mg 12/12h + ciprofloxacino 500 mg 8/8h, ou levofloxacino 750 mg 1 vez ao dia.</li>
        <li>MASCC abaixo de 21, estável: cefepime 2 g IV 8/8h ou piperacilina-tazobactam 4,5 g IV 6/6h. Colonização prévia por ESBL: meropenem 1 g IV 8/8h.</li>
        <li>MASCC abaixo de 21, instável: meropenem 2 g IV 8/8h (infusão em 3 horas) + vancomicina, com ou sem equinocandina (anidulafungina 200 mg e depois 100 mg/dia, ou micafungina 100 mg/dia).</li>
        <li>No protocolo do Einstein todos são internados; o MASCC orienta o esquema. Ajustar as doses pela função renal.</li>
      </ul>
      <div className="rotulo">Vancomicina</div>
      <ul>
        <li>Indicada se instabilidade, mucosite grave, infecção de pele ou de cateter, pneumonia ou colonização por germe resistente (como MRSA).</li>
      </ul>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {v ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Ataque: {v.ataqueMg.min} a {v.ataqueMg.max} mg IV</div>
          <div style={ESTILO_LINHAS}><span>Manutenção: {v.manutencaoMg.min} a {v.manutencaoMg.max} mg IV a cada 12 h, com função renal normal (teto de 3 g no ataque e 2 g por dose).</span></div>
        </div>
      ) : null}
      <ul>
        <li>Antifúngico empírico se neutropenia por 10 dias ou mais, ou paciente oncohematológico em choque séptico.</li>
      </ul>
      <Fonte id="einstein-neutropenia-febril-2023" />
      <Fonte id="ebserh-uftm-neutropenia-2025" />
    </>
  )
}

function DengueGrave() {
  const [peso, setPeso] = useState('')
  const d = hidratacaoDengue(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Dengue grupos C e D</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Mesmos volumes para adultos e crianças. Soro fisiológico 0,9%. Não usar AAS, anti-inflamatório nem corticoide.</div></div>
      <div className="rotulo">Grupo C: sinais de alarme</div>
      <ul>
        <li>Dor abdominal intensa e contínua; vômitos persistentes; ascite, derrame pleural ou pericárdico; hipotensão postural ou lipotímia.</li>
        <li>Hepatomegalia acima de 2 cm do rebordo costal; sangramento de mucosa; letargia ou irritabilidade; hematócrito subindo.</li>
      </ul>
      <div className="rotulo">Grupo D: sinais de choque</div>
      <ul>
        <li>Taquicardia; extremidades frias; pulso fraco e filiforme; enchimento capilar acima de 2 s; pressão de pulso abaixo de 20 mmHg; taquipneia; diurese abaixo de 1,5 mL/kg/h; hipotensão e cianose (tardias).</li>
        <li>Também é grave: sangramento grave ou comprometimento grave de órgão (AST ou ALT acima de 1.000, alteração da consciência, miocardite).</li>
      </ul>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {d ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Grupo C: {d.c1aHoraMl} mL na 1ª hora · Grupo D: {d.dBolusMl} mL em até 20 min</div>
          <div style={ESTILO_LINHAS}>
            <span>Manutenção: {d.manut6hMl} mL em 6 h ({d.manut6hMlH} mL/h) e depois {d.manut8hMl} mL em 8 h ({d.manut8hMlH} mL/h).</span>
            <span>Albumina: {fmt(d.albuminaG.min)} a {fmt(d.albuminaG.max)} g · Hemácias: {d.hemaciasMl.min} a {d.hemaciasMl.max} mL/dia · Plasma: {d.plasmaMl} mL · Crioprecipitado: {d.crioUnidades.min} a {d.crioUnidades.max} U.</span>
          </div>
        </div>
      ) : null}
      <div className="rotulo">Grupo C</div>
      <ul>
        <li>10 mL/kg na 1ª hora e reavaliar (sinais vitais, PA, diurese; desejável 1 mL/kg/h). Na 2ª hora, 10 mL/kg/h até o hematócrito, colhido 2 horas após o início.</li>
        <li>Sem melhora: repetir a fase até 3 vezes (máximo de 20 mL/kg em 2 horas por fase), com hematócrito a cada 2 horas. Ainda sem melhora: conduzir como grupo D.</li>
        <li>Com melhora: manutenção de 25 mL/kg em 6 horas e depois 25 mL/kg em 8 horas. Internação mínima de 48 horas.</li>
      </ul>
      <div className="rotulo">Grupo D</div>
      <ul>
        <li>20 mL/kg em até 20 minutos, até 3 vezes. Reavaliar a cada 15 a 30 minutos e hematócrito a cada 2 horas, com monitorização contínua. Melhorou: voltar à fase do grupo C.</li>
        <li>Preferir UTI por pelo menos 48 horas.</li>
        <li>Hematócrito subindo com choque persistente: albumina 0,5 a 1 g/kg (sem albumina, coloide sintético 10 mL/kg/h).</li>
        <li>Hemorragia: hemácias 10 a 15 mL/kg/dia. Coagulopatia: plasma 10 mL/kg, vitamina K EV e crioprecipitado 1 U para cada 5 a 10 kg.</li>
        <li>Suspender diuréticos e vasodilatadores durante a ressuscitação.</li>
      </ul>
      <div className="rotulo">Alta do grupo C (todos)</div>
      <ul>
        <li>48 horas de estabilidade hemodinâmica; 24 horas sem febre; melhora clínica visível; hematócrito normal e estável por 24 horas; plaquetas subindo.</li>
      </ul>
      <Fonte id="ms-dengue-2024" />
    </>
  )
}

function HemorragiaCerebral() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [c, setC] = useState('')
  const [gcs, setGcs] = useState('')
  const [marc, alternar] = useConjunto()
  const [peso, setPeso] = useState('')
  const [inr, setInr] = useState('')
  const vol = volumeAbc2(num(a), num(b), num(c))
  const g = num(gcs)
  const ich = g !== undefined && vol !== null ? escoreIch({ gcs: g, volumeMl: vol, intraventricular: marc.has(0), infratentorial: marc.has(1), idade80: marc.has(2) }) : null
  const ccp = ccpVarfarina(num(peso), num(inr))
  const xa = ccpXa(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Hemorragia intraparenquimatosa</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>A maior parte da expansão do hematoma acontece nas primeiras horas: baixar a pressão e reverter o anticoagulante logo.</div></div>
      <div className="rotulo">Pressão arterial</div>
      <ul>
        <li>Meta de PAS por volta de 140 mmHg (130 a 150), alcançada em até 60 minutos e mantida sem oscilações. Baixar abaixo de 130 pode fazer mal.</li>
        <li>Opção: nitroprussiato 1 ampola em 250 mL de SG 5%, começando em 10 mL/h e titulando com PA a cada 5 minutos.</li>
      </ul>
      <div className="rotulo">Reversão do anticoagulante</div>
      <ul>
        <li>Varfarina: vitamina K 5 a 10 mg IV (diluída em 50 mL ou mais, em 30 minutos ou mais) + complexo protrombínico (CCP) pelo INR. Sem CCP: plasma 10 a 15 mL/kg.</li>
        <li>Dabigatrana: idarucizumabe 5 g IV em 10 minutos.</li>
        <li>Rivaroxabana ou apixabana, sem antídoto específico: CCP 50 UI/kg (máximo 5.000 UI).</li>
      </ul>
      <div className="grade-2">
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <Campo rotulo="INR" valor={inr} onChange={setInr} unidade="" />
      </div>
      {ccp || xa ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          {ccp ? <div className="resultado-rotulo">Varfarina: CCP {ccp.uiKg} UI/kg = {ccp.ui} UI</div> : <div className="resultado-rotulo">Informe o INR (2 ou mais) para a dose na varfarina</div>}
          {xa ? <div style={ESTILO_LINHAS}><span>Anti-Xa: CCP {xa.uiKg} UI/kg = {xa.ui} UI.</span></div> : null}
        </div>
      ) : null}
      <ul>
        <li>CCP pelo INR: 2 a 3,9 → 25 UI/kg; 4 a 5,9 → 35 UI/kg; 6 ou mais → 50 UI/kg; teto de 5.000 UI.</li>
      </ul>
      <div className="rotulo">Escore ICH (mortalidade em 30 dias)</div>
      <div className="grade-2">
        <Campo rotulo="Maior diâmetro (A)" valor={a} onChange={setA} unidade="cm" />
        <Campo rotulo="Diâmetro perpendicular (B)" valor={b} onChange={setB} unidade="cm" />
      </div>
      <div className="grade-2">
        <Campo rotulo="Altura (C)" valor={c} onChange={setC} unidade="cm" />
        <Campo rotulo="Glasgow" valor={gcs} onChange={setGcs} unidade="" />
      </div>
      <Checklist itens={['Inundação ventricular', 'Origem infratentorial (cerebelo ou tronco)', 'Idade ≥ 80 anos']} marcados={marc} alternar={alternar} />
      <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{ich === null ? 'Informe A, B, C e Glasgow' : `ICH ${ich}: mortalidade de ${MORTALIDADE_ICH[ich]} em 30 dias`}</div>
        {vol !== null ? <div style={ESTILO_LINHAS}><span>Volume (ABC/2): {fmt(vol)} mL{vol >= 30 ? ' (30 mL ou mais: 1 ponto)' : ''}.</span></div> : null}
      </div>
      <ul>
        <li>C = número de cortes da TC com sangue × espessura do corte. O escore não decide sozinho a conduta nem a limitação de suporte.</li>
      </ul>
      <div className="rotulo">Demais cuidados</div>
      <ul>
        <li>Glicemia entre 110 e 140 mg/dL (diabético: 140 a 180). Tratar temperatura acima de 37,5 °C.</li>
        <li>Neurocirurgia: avaliar cedo. Hematoma cerebelar com piora neurológica, compressão do tronco ou hidrocefalia: retirada de urgência. Discutir cirurgia também no hematoma lobar acima de 30 mL a menos de 1 cm do córtex.</li>
        <li>Crise convulsiva: tratar. Anticonvulsivante profilático não é recomendado.</li>
        <li>Trombose venosa: compressão pneumática desde o início; heparina ou enoxaparina 40 mg SC só após 48 horas com hematoma estável na TC.</li>
      </ul>
      <Fonte id="ms-linha-avc-2020" />
      <Fonte id="aha-hic-2022" />
      <Fonte id="hec-avch-2023" />
      <Fonte id="hc-ufmg-anticoagulacao-2023" />
      <Fonte id="hemphill-ich-2001" />
      <Fonte id="afya-hic-2025" />
    </>
  )
}

function Hsa() {
  const [gcs, setGcs] = useState('')
  const [marc, alternar] = useConjunto()
  const g = num(gcs)
  const w = g !== undefined ? wfns(g, marc.has(0)) : null
  return (
    <>
      <h2 className="titulo-secao">Hemorragia subaracnoide</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Cefaleia súbita que chega ao máximo em segundos, com ou sem perda de consciência: TC sem contraste já.</div></div>
      <div className="rotulo">Diagnóstico</div>
      <ul>
        <li>TC sem contraste nas primeiras 6 horas tem sensibilidade muito alta.</li>
        <li>TC negativa e suspeita mantida: punção lombar (muitas hemácias, xantocromia). Não fazer se houver suspeita de hipertensão intracraniana.</li>
        <li>Confirmar o aneurisma por angiotomografia ou angiografia.</li>
      </ul>
      <div className="rotulo">Escala WFNS</div>
      <div className="grade-2">
        <Campo rotulo="Glasgow" valor={gcs} onChange={setGcs} unidade="" />
      </div>
      <Checklist itens={['Déficit motor']} marcados={marc} alternar={alternar} />
      <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{g === undefined ? 'Informe o Glasgow' : w === null ? (g === 15 && marc.has(0) ? 'A WFNS original não classifica Glasgow 15 com déficit' : 'Glasgow entre 3 e 15') : `WFNS grau ${['I', 'II', 'III', 'IV', 'V'][w - 1]}`}</div>
      </div>
      <ul>
        <li>I: Glasgow 15 sem déficit · II: 13 ou 14 sem déficit · III: 13 ou 14 com déficit · IV: 7 a 12 · V: 3 a 6.</li>
        <li>Hunt-Hess: 1 assintomático ou cefaleia mínima; 2 cefaleia moderada a forte com rigidez de nuca; 3 sonolência com déficit mínimo; 4 confusão com hemiparesia moderada a grave; 5 coma profundo.</li>
      </ul>
      <div className="rotulo">Até tratar o aneurisma</div>
      <ul>
        <li>Tratar a pressão se PAM acima de 130 ou PAS acima de 160 mmHg; manter euvolemia e evitar hipotensão.</li>
        <li>Nimodipino 60 mg VO ou por sonda a cada 4 horas, da admissão até o 21º dia.</li>
        <li>Suspender anticoagulantes e antiagregantes. Analgesia, repouso e laxativo.</li>
        <li>Hidrocefalia aguda: derivação ventricular externa.</li>
        <li>Tratamento do aneurisma (clipagem ou embolização) de preferência nas primeiras 24 horas.</li>
      </ul>
      <div className="rotulo">Depois</div>
      <ul>
        <li>Isquemia tardia por vasoespasmo é mais comum entre o 4º e o 10º dia. Manter euvolemia, tratar febre e glicemia entre 80 e 200 mg/dL.</li>
        <li>Hipertensão induzida profilática não é recomendada.</li>
      </ul>
      <Fonte id="msd-hsa" />
      <Fonte id="hcfmb-hsa-vasoespasmo-2024" />
    </>
  )
}

const MUITO_ALTO_SCA = ['Instabilidade hemodinâmica ou choque cardiogênico', 'Angina refratária ou recorrente', 'Arritmia ventricular maligna ou parada cardíaca', 'Complicação mecânica do infarto', 'Insuficiência cardíaca aguda', 'Infra de ST > 1 mm em 6 derivações com supra em aVR e/ou V1']
const ALTO_SCA = ['Troponina com curva de infarto', 'Alteração dinâmica de ST ou onda T', 'GRACE acima de 140', 'Parada cardíaca revertida, sem supra e sem choque']
const INTERMEDIARIO_SCA = ['Diabetes', 'Doença renal crônica (TFG < 60)', 'FE < 40% ou insuficiência cardíaca', 'Angina pós-infarto', 'Angioplastia ou revascularização prévia', 'GRACE entre 109 e 140']

function IamSemSupra() {
  const [ma, alternarMa] = useConjunto()
  const [al, alternarAl] = useConjunto()
  const [im, alternarIm] = useConjunto()
  const [peso, setPeso] = useState('')
  const [clcr, setClcr] = useState('')
  const [idade, setIdade] = useState<number | null>(0)
  const risco = riscoScassst(ma.size, al.size, im.size)
  const enox = enoxaparinaScassst(num(peso), idade === 1, num(clcr))
  const hnf = hnfScassst(num(peso))
  return (
    <>
      <h2 className="titulo-secao">IAM sem supra de ST</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>ECG em até 10 minutos. Troponina ultrassensível na chegada e de novo em 1 a 2 horas. Para estratificar a dor torácica, use o escore HEART na aba Dor torácica.</div></div>
      <div className="rotulo">Quando fazer o cateterismo</div>
      <div className="rotulo">Muito alto risco</div>
      <Checklist itens={MUITO_ALTO_SCA} marcados={ma} alternar={alternarMa} />
      <div className="rotulo">Alto risco</div>
      <Checklist itens={ALTO_SCA} marcados={al} alternar={alternarAl} />
      <div className="rotulo">Risco intermediário</div>
      <Checklist itens={INTERMEDIARIO_SCA} marcados={im} alternar={alternarIm} />
      <div className={`resultado ${risco === 'baixo' ? 'r-baixo' : risco === 'intermediario' ? 'r-intermediario' : 'r-alto'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{TEMPO_CATETERISMO[risco]}</div>
      </div>
      <div className="rotulo">Antiagregação</div>
      <ul>
        <li>AAS 300 mg mastigado e depois 100 mg/dia.</li>
        <li>Clopidogrel 300 mg (600 mg se o cateterismo for precoce) e depois 75 mg/dia por 12 meses, ou ticagrelor 180 mg e depois 90 mg de 12/12h.</li>
        <li>Prasugrel (manutenção 10 mg/dia; 5 mg se abaixo de 60 kg ou acima de 75 anos) só para quem vai à angioplastia e nunca teve AVC ou AIT.</li>
      </ul>
      <div className="rotulo">Anticoagulação</div>
      <Opcoes titulo="Idade" opcoes={['Menos de 75 anos', '75 anos ou mais']} valor={idade} onChange={setIdade} />
      <div className="grade-2">
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <Campo rotulo="Clearance de creatinina" valor={clcr} onChange={setClcr} unidade="mL/min" />
      </div>
      {enox ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{enox.usarHnf ? 'Clearance abaixo de 15: usar heparina não fracionada' : `Enoxaparina ${enox.mg} mg SC de ${enox.intervalo}`}</div>
          {hnf ? <div style={ESTILO_LINHAS}><span>HNF: bolus de {hnf.bolusUi.min === hnf.bolusUi.max ? hnf.bolusUi.min : `${hnf.bolusUi.min} a ${hnf.bolusUi.max}`} UI IV e {hnf.infusaoUiH} UI/h, com TTPa entre 1,5 e 2,5 vezes o controle.</span></div> : null}
        </div>
      ) : null}
      <ul>
        <li>Enoxaparina: 1 mg/kg de 12/12h (máximo 150 mg por dose); 75 anos ou mais: 0,75 mg/kg de 12/12h; clearance de 15 a 30: 1 mg/kg de 24/24h. Manter até a angioplastia, por 8 dias ou até a alta.</li>
        <li>HNF é preferida com clearance abaixo de 15 e acima de 150 kg.</li>
      </ul>
      <div className="rotulo">Anti-isquêmicos e estatina</div>
      <ul>
        <li>Nitrato sublingual (dinitrato de isossorbida 5 mg a cada 10 a 15 minutos, até 15 mg). Nitroglicerina IV se angina refratária, hipertensão ou congestão. Não usar com IAM de VD, PAS abaixo de 90 ou inibidor de PDE-5 nas últimas 24 a 48 horas.</li>
        <li>Betabloqueador oral nas primeiras 24 horas, se não houver contraindicação. Evitar IV se houver risco de choque.</li>
        <li>Morfina só para dor que persiste apesar do tratamento anti-isquêmico.</li>
        <li>Estatina nas primeiras 24 horas (atorvastatina 40 mg).</li>
      </ul>
      <Fonte id="ms-linha-iam" />
      <Fonte id="sbc-scassst-2021" />
      <Fonte id="sms-sp-sca-2025" />
      <Fonte id="hcrp-scassst-2017" />
    </>
  )
}

function FibrilacaoAtrial() {
  const [idadeFx, setIdadeFx] = useState<number | null>(null)
  const [marc, alternar] = useConjunto()
  const [peso, setPeso] = useState('')
  const [idade, setIdade] = useState('')
  const [cr, setCr] = useState('')
  const [clcr, setClcr] = useState('')
  const score = idadeFx === null ? null : cha2ds2va({ ic: marc.has(0), has: marc.has(1), idade: idadeFx as 0 | 1 | 2, dm: marc.has(2), avc: marc.has(3), vascular: marc.has(4) })
  const es = esmolol(num(peso))
  const doac = dosesDoac({ idade: num(idade), pesoKg: num(peso), creatinina: num(cr), clcr: num(clcr) })
  return (
    <>
      <h2 className="titulo-secao">Fibrilação atrial e flutter</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Instável: cardioversão elétrica sincronizada imediata, 200 J bifásico.</div></div>
      <div className="rotulo">Controle da frequência (meta abaixo de 80 bpm em repouso; até 110 é aceitável sem sintomas)</div>
      <ul>
        <li>Metoprolol 2,5 a 5 mg IV em bolus, até 4 doses.</li>
        <li>Esmolol: 500 mcg/kg IV em 1 minuto e depois 10 a 40 mcg/kg/min (1 a 10 se houver disfunção ventricular).</li>
        <li>Deslanosídeo 0,8 a 1,6 mg IV ou IM em 1 a 4 doses.</li>
        <li>Amiodarona 300 mg IV em SG 5% em 30 a 60 minutos e depois 900 a 1.200 mg em 24 horas.</li>
        <li>Diltiazem IV tem pouca disponibilidade no Brasil.</li>
      </ul>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {es ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Esmolol: bolus de {es.bolusMg} mg IV</div>
          <div style={ESTILO_LINHAS}><span>Manutenção: {es.infusaoMgH.min} a {es.infusaoMgH.max} mg/h.</span></div>
        </div>
      ) : null}
      <div className="rotulo">Cardioversão no paciente estável</div>
      <ul>
        <li>Início há menos de 24 horas e baixo risco embólico: anticoagular (ACOD, enoxaparina 1 mg/kg ou heparina 60 a 70 UI/kg IV) e cardioverter.</li>
        <li>24 horas ou mais, ou início desconhecido: ecocardiograma transesofágico sem trombo, ou 3 semanas de anticoagulação eficaz antes.</li>
        <li>Anticoagular por pelo menos 4 semanas depois da cardioversão, em todos.</li>
        <li>Química: amiodarona 150 a 300 mg IV em 15 a 30 minutos e depois 900 mg em 24 horas, ou propafenona 450 a 600 mg VO em dose única.</li>
        <li>Propafenona não deve ser usada com hipertrofia ventricular acima de 13 mm, disfunção ventricular ou cardiopatia isquêmica. No "pill in the pocket", 600 mg (450 mg abaixo de 70 kg), com betabloqueador ou antagonista de cálcio antes e a primeira dose no hospital.</li>
      </ul>
      <div className="rotulo">CHA₂DS₂-VA (sexo feminino não pontua mais)</div>
      <Opcoes titulo="Faixa de idade" opcoes={['Menos de 65 anos (0)', '65 a 74 anos (1)', '75 anos ou mais (2)']} valor={idadeFx} onChange={setIdadeFx} />
      <Checklist itens={['Insuficiência cardíaca ou disfunção de VE (1)', 'Hipertensão (1)', 'Diabetes (1)', 'AVC, AIT ou embolia prévia (2)', 'Doença vascular (1)']} marcados={marc} alternar={alternar} />
      <div className={`resultado ${score === null ? 'r-intermediario' : score >= 2 ? 'r-alto' : score === 1 ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{score === null ? 'Escolha a faixa de idade' : `${score} ponto${score === 1 ? '' : 's'}: ${score >= 2 ? 'anticoagulação recomendada' : score === 1 ? 'decisão individualizada' : 'anticoagulação não necessária'}`}</div>
      </div>
      <div className="rotulo">Dose do anticoagulante</div>
      <ul>
        <li>ACOD é preferido. Varfarina (INR 2 a 3) na estenose mitral moderada ou grave e na prótese mecânica.</li>
        <li>HAS-BLED 3 ou mais indica alto risco de sangramento, mas não contraindica a anticoagulação: corrigir o que for modificável.</li>
      </ul>
      <div className="grade-2">
        <Campo rotulo="Idade do paciente" valor={idade} onChange={setIdade} unidade="anos" />
        <Campo rotulo="Creatinina" valor={cr} onChange={setCr} unidade="mg/dL" />
      </div>
      <Campo rotulo="Clearance de creatinina" valor={clcr} onChange={setClcr} unidade="mL/min" />
      <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
        <div style={ESTILO_LINHAS}>
          <span>Apixabana: {doac.apixabana ?? 'informe idade, peso e creatinina'}</span>
          <span>Rivaroxabana: {doac.rivaroxabana ?? 'informe o clearance'}</span>
          <span>Edoxabana: {doac.edoxabana ?? 'informe clearance e peso'}</span>
          <span>Dabigatrana: {doac.dabigatrana ?? 'informe a idade'}{doac.dabigatrana?.startsWith('150') ? ' (110 mg se usa verapamil ou tem risco aumentado de sangramento)' : ''}</span>
        </div>
      </div>
      <Fonte id="sbc-fa-2025" />
    </>
  )
}

function Pericardite() {
  const [dx, alternarDx] = useConjunto()
  const [risco, alternarRisco] = useConjunto()
  return (
    <>
      <h2 className="titulo-secao">Pericardite aguda</h2>
      <div className="rotulo">Diagnóstico: 2 ou mais dos 4</div>
      <Checklist itens={['Dor torácica característica', 'Atrito pericárdico', 'Alteração de ECG compatível', 'Derrame pericárdico']} marcados={dx} alternar={alternarDx} />
      <div className={`resultado ${dx.size >= 2 ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{dx.size >= 2 ? 'Critérios de pericardite aguda presentes' : `${dx.size} de 4: abaixo de 2, considerar outros diagnósticos`}</div>
      </div>
      <ul>
        <li>ECG: supra de ST côncavo e difuso com infra de PR; sem infra recíproco, exceto em aVR e V1.</li>
      </ul>
      <div className="rotulo">Internar se houver</div>
      <Checklist itens={['Derrame moderado ou grande', 'Febre', 'Início subagudo', 'Imunossupressão', 'Trauma recente', 'Uso de anticoagulante oral', 'Sem resposta ao AAS ou anti-inflamatório', 'Miopericardite (troponina elevada)']} marcados={risco} alternar={alternarRisco} />
      <div className={`resultado ${risco.size > 0 ? 'r-alto' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{risco.size > 0 ? 'Internar' : 'Sem sinal de alto risco: tratamento ambulatorial é possível'}</div>
      </div>
      <div className="rotulo">Tratamento</div>
      <ul>
        <li>Ibuprofeno 600 a 800 mg VO de 6/6h ou 8/8h, ou AAS 325 a 650 mg VO de 4/4h a 6/6h (outras fontes: 500 a 1.000 mg de 6/6h a 8/8h), até melhorar a dor e a inflamação.</li>
        <li>Associar colchicina 0,5 mg por 3 meses, 1 vez ao dia abaixo de 70 kg ou 2 vezes ao dia acima: reduz a recorrência.</li>
        <li>Corticoide em dose baixa (prednisona 0,2 a 0,5 mg/kg/dia) fica para casos selecionados; não é a primeira escolha.</li>
        <li>Evitar exercício intenso, incluindo esporte competitivo, por pelo menos 1 mês e até sumirem os sintomas, a inflamação e as alterações do ECG.</li>
      </ul>
      <Fonte id="msd-pericardite" />
    </>
  )
}

function IsquemiaMesenterica() {
  return (
    <>
      <h2 className="titulo-secao">Isquemia mesentérica aguda</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Dor abdominal súbita e intensa com abdome ainda flácido (dor desproporcional ao exame). A necrose pode começar em 6 horas.</div></div>
      <div className="rotulo">Quem tem mais risco</div>
      <ul>
        <li>Embolia: fibrilação atrial, cardiopatia. Trombose arterial: aterosclerose. Não oclusiva: baixo débito, hipovolemia, vasopressor. Venosa: estado de hipercoagulabilidade.</li>
      </ul>
      <div className="rotulo">Exames</div>
      <ul>
        <li>Angiotomografia bifásica logo na suspeita; não atrasar por causa da função renal.</li>
        <li>Lactato alto ajuda, mas lactato normal não exclui. Raio X serve para afastar outras causas.</li>
      </ul>
      <div className="rotulo">Conduta</div>
      <ul>
        <li>Jejum, ressuscitação volêmica e antibiótico de amplo espectro.</li>
        <li>Anticoagulação plena: é o tratamento principal na trombose venosa e também está indicada na oclusão arterial, com heparina não fracionada IV antes da cirurgia (na dose da tromboembolia venosa: bolus de 80 UI/kg e 18 UI/kg/h, ajustada pelo TTPa).</li>
        <li>Oclusão arterial: revascularização imediata da mesentérica superior (embolectomia, angioplastia com stent ou trombólise). Não oclusiva: papaverina intra-arterial pelo cateter da angiografia.</li>
        <li>Sinais de peritonite em qualquer momento: laparotomia imediata, com ressecção da alça necrosada. Se a viabilidade for duvidosa, nova laparotomia programada (second look).</li>
      </ul>
      <Fonte id="msd-isquemia-mesenterica" />
      <Fonte id="afya-ima-2024" />
      <Fonte id="sbacv-tev" />
    </>
  )
}

function FraturaExposta() {
  const [peso, setPeso] = useState('')
  const a = antibioticoFraturaExposta(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Fratura exposta</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Antibiótico o mais cedo possível, de preferência na 1ª hora, e profilaxia do tétano. Na dúvida se é exposta, começar o antibiótico.</div></div>
      <div className="rotulo">Na emergência</div>
      <ul>
        <li>Primeiro o <Link to="/plantao/trauma">xABCDE</Link>. Alinhar e imobilizar, sem reduzir. Curativo estéril.</li>
        <li>Remover só sujeira grosseira: irrigação e desbridamento são feitos no centro cirúrgico, não na sala de emergência.</li>
        <li>Checar pulsos: lesão arterial exige ortopedia e cirurgia vascular juntas.</li>
        <li>É cirurgia de urgência para desbridamento e fixação, assim que o paciente tiver condições.</li>
      </ul>
      <div className="rotulo">Gustilo e Anderson</div>
      <ul>
        <li>I: ferida menor que 1 cm, baixa energia e pouca contaminação. II: 1 a 10 cm, energia e contaminação moderadas. III: acima de 10 cm, alta energia ou contaminação grosseira.</li>
        <li>IIIA: dá para cobrir o osso; IIIB: não dá; IIIC: lesão arterial que precisa de reparo.</li>
      </ul>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {a ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Tipos I e II: cefazolina {a.cefazolinaG} g IV</div>
          <div style={ESTILO_LINHAS}><span>Tipo III: somar gentamicina {a.gentamicinaMg} mg IV 1 vez ao dia (5 mg/kg de peso real; no obeso, recalcular).</span></div>
        </div>
      ) : null}
      <div className="rotulo">Antibiótico</div>
      <ul>
        <li>Tipos I e II: cefazolina 2 g IV (3 g acima de 120 kg), repetindo a cada 3 horas durante a cirurgia e depois 2 g de 8/8h por 24 horas.</li>
        <li>Tipo III, ou mais de 6 horas do trauma: cefazolina 2 g de 8/8h + gentamicina 5 a 7 mg/kg IV 1 vez ao dia, por até 72 horas. Ajustar a gentamicina pela função renal; em obeso, não usar o peso real: calcular com a farmácia. Outros protocolos usam dose fixa de 240 mg por dia.</li>
        <li>Alergia a betalactâmico: clindamicina 600 mg IV de 8/8h (com gentamicina no tipo III).</li>
        <li>O Einstein usa clindamicina + gentamicina 3 mg/kg nos tipos II e III. Siga o protocolo do seu hospital.</li>
      </ul>
      <div className="rotulo">Tétano</div>
      <ul>
        <li>Menos de 3 doses ou histórico incerto: vacina e imunoglobulina.</li>
        <li>3 doses ou mais: última há menos de 5 anos, nada; entre 5 e 10 anos ou há mais de 10, vacina (sem imunoglobulina).</li>
      </ul>
      <Fonte id="fhemig-fratura-exposta" />
      <Fonte id="einstein-fratura-exposta-2022" />
      <Fonte id="hc-uftm-profilaxia-2025" />
      <Fonte id="sesa-es-samu-fratura-2018" />
      <Fonte id="acta-fraturas-expostas" />
    </>
  )
}

function Snm() {
  const [peso, setPeso] = useState('')
  const d = dantroleno(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Síndrome neuroléptica maligna</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Antagonista dopaminérgico nas últimas 72 horas (antipsicótico típico ou atípico, metoclopramida, prometazina, domperidona) ou suspensão de levodopa ou agonista dopaminérgico. Instala-se em dias.</div></div>
      <div className="rotulo">Quadro</div>
      <ul>
        <li>Febre, rigidez muscular intensa, alteração do nível de consciência e instabilidade autonômica.</li>
        <li>DSM-5: rigidez grave e febre, com pelo menos 2 de: sudorese, disfagia, tremor, incontinência, alteração da consciência, mutismo, taquicardia, leucocitose ou CPK elevada.</li>
        <li>Sem exame confirmatório. CPK alta e rabdomiólise vêm da rigidez.</li>
      </ul>
      <div className="rotulo">Conduta</div>
      <ul>
        <li>Suspender o fármaco. UTI, resfriamento rápido, hidratação e correção dos eletrólitos.</li>
        <li>Benzodiazepínico para agitação e rigidez leve.</li>
        <li>Bromocriptina 2,5 a 10 mg VO ou por sonda de 8/8h, ou amantadina.</li>
        <li>Dantroleno IV 1 a 2 mg/kg, repetível (máx. 10 mg/kg/dia), se a rigidez progride ou persiste ou se a hipertermia é importante.</li>
        <li>Refratário, sobretudo com catatonia: eletroconvulsoterapia.</li>
      </ul>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {d ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Dantroleno: {d.min} a {d.max} mg IV por dose</div>
        </div>
      ) : null}
      <ul>
        <li>Mortalidade com tratamento: cerca de 5% em 30 dias.</li>
      </ul>
      <Fonte id="msd-snm" />
      <Fonte id="afya-snm-2017" />
      <Fonte id="afya-snm-2024" />
    </>
  )
}

const ACHADOS_HUNTER = ['Clônus espontâneo', 'Clônus induzível', 'Clônus ocular', 'Agitação', 'Sudorese', 'Tremor', 'Hiperreflexia', 'Hipertonia', 'Temperatura acima de 38 °C'] as const

function Serotoninergica() {
  const [marc, alternar] = useConjunto()
  const h = criteriosHunter({ clonusEspontaneo: marc.has(0), clonusInduzivel: marc.has(1), clonusOcular: marc.has(2), agitacao: marc.has(3), diaforese: marc.has(4), tremor: marc.has(5), hiperreflexia: marc.has(6), hipertonia: marc.has(7), temperaturaAcima38: marc.has(8) })
  return (
    <>
      <h2 className="titulo-secao">Síndrome serotoninérgica</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Começa em horas (em geral até 6 horas) após iniciar ou aumentar um serotoninérgico. Combinação clássica: ISRS com tramadol; a mais perigosa envolve IMAO.</div></div>
      <div className="rotulo">Critérios de Hunter (paciente com serotoninérgico)</div>
      <Checklist itens={[...ACHADOS_HUNTER]} marcados={marc} alternar={alternar} />
      <div className={`resultado ${h ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{h ? 'Preenche os critérios de Hunter' : 'Ainda não preenche os critérios de Hunter'}</div>
      </div>
      <ul>
        <li>Basta um: clônus espontâneo; clônus induzível ou ocular com agitação ou sudorese; tremor com hiperreflexia; ou hipertonia com temperatura acima de 38 °C e clônus ocular ou induzível.</li>
        <li>Diferença da síndrome neuroléptica maligna: aqui há clônus e hiperreflexia e o início é em horas; lá, rigidez e evolução em dias.</li>
      </ul>
      <div className="rotulo">Conduta</div>
      <ul>
        <li>Suspender todos os serotoninérgicos. Benzodiazepínico para agitação e tremor. Internar a maioria; quadros leves melhoram em 24 a 72 horas.</li>
        <li>Grave (hipertermia, rigidez): UTI, resfriamento, sedação e bloqueio neuromuscular com intubação.</li>
        <li>Instabilidade autonômica: drogas de ação curta (nitroprussiato, esmolol).</li>
        <li>Sintomas que persistem: ciproeptadina 12 mg VO ou macerada por sonda, depois 2 mg a cada 2 horas se continuar; manutenção 8 mg de 6/6h. A evidência é fraca.</li>
      </ul>
      <Fonte id="msd-serotoninergica" />
      <Fonte id="aafp-serotoninergica-2010" />
    </>
  )
}

function TorcaoTesticular() {
  const [marc, alternar] = useConjunto()
  const t = twist(marc)
  return (
    <>
      <h2 className="titulo-secao">Torção testicular</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Emergência: o testículo é salvo em mais de 90% dos casos tratados nas primeiras 6 horas, e quase nunca depois de 12 a 24 horas. Suspeita forte não espera exame.</div></div>
      <div className="rotulo">Escore TWIST</div>
      <Checklist itens={TWIST_ITENS.map((i) => `${i.texto} (${i.pontos})`)} marcados={marc} alternar={alternar} />
      <div className={`resultado ${t.risco === 'alto' ? 'r-alto' : t.risco === 'intermediario' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">TWIST {t.pontos}: {t.risco === 'alto' ? 'alto risco, cirurgia sem esperar ultrassom' : t.risco === 'intermediario' ? 'risco intermediário, ultrassom com Doppler' : 'baixo risco, reavaliar e pensar em outras causas'}</div>
      </div>
      <div className="rotulo">Conduta</div>
      <ul>
        <li>O escore baixo não exclui torção sozinho: se a história for típica, chame o cirurgião.</li>
        <li>Analgesia IV. Chamar a urologia ou a cirurgia pediátrica já.</li>
        <li>Detorção manual enquanto aguarda: girar o testículo para fora, como quem abre um livro (o esquerdo no sentido horário, olhando de frente). Pode precisar de mais de uma volta; o alívio da dor orienta.</li>
        <li>Exploração cirúrgica urgente se a detorção falhar. Mesmo com sucesso, fixar os dois testículos depois: o defeito costuma ser bilateral.</li>
      </ul>
      <Fonte id="om-cirurgia-pediatrica-twist" />
      <Fonte id="afya-torcao-testicular" />
      <Fonte id="msd-torcao" />
    </>
  )
}

const ANIMAIS_RAIVA: { id: AnimalRaiva; nome: string }[] = [
  { id: 'cao-gato-observavel', nome: 'Cão ou gato sem sinais de raiva que pode ser observado por 10 dias' },
  { id: 'cao-gato-risco', nome: 'Cão ou gato com sinais de raiva, que não pode ser observado, morto ou desaparecido' },
  { id: 'silvestre', nome: 'Morcego ou outro mamífero silvestre (mesmo criado em casa)' },
  { id: 'producao', nome: 'Animal de produção (boi, cavalo, cabra, ovelha, porco)' },
  { id: 'roedor', nome: 'Rato, camundongo, hamster, porquinho-da-índia ou coelho' },
]
const EXPOSICOES_RAIVA: { id: ExposicaoRaiva; nome: string }[] = [
  { id: 'indireto', nome: 'Contato indireto: tocar ou alimentar o animal, lambedura de pele íntegra' },
  { id: 'leve', nome: 'Leve: ferimento superficial, pouco extenso, em geral único, no tronco ou nos membros (exceto mãos, polpas digitais e planta dos pés); lambedura de pele com lesão superficial' },
  { id: 'grave', nome: 'Grave: ferimento na cabeça, face, pescoço, mãos, polpas digitais ou planta dos pés; ferimento profundo, múltiplo ou extenso; lambedura de mucosa ou de lesão profunda; ferimento profundo por unha' },
]

function textoRaiva(c: CondutaRaiva): string {
  if (c.observar) return `Lavar com água e sabão e observar o animal por 10 dias, sem iniciar a profilaxia. Se ele morrer, sumir ou adoecer: ${c.seAnimalAdoecer?.soro ? 'soro + vacina' : 'vacina (4 doses)'}.`
  if (c.vacina && c.soro) return 'Lavar com água e sabão. Soro (SAR ou IGHAR) + vacina, 4 doses.'
  if (c.vacina) return 'Lavar com água e sabão. Vacina, 4 doses (sem soro).'
  return 'Lavar com água e sabão. Não indicar profilaxia.'
}

function Raiva() {
  const [animal, setAnimal] = useState<number | null>(null)
  const [exposicao, setExposicao] = useState<number | null>(null)
  const [peso, setPeso] = useState('')
  const c = animal !== null && exposicao !== null ? profilaxiaRaiva(ANIMAIS_RAIVA[animal].id, EXPOSICOES_RAIVA[exposicao].id) : null
  const s = soroAntirrabico(num(peso))
  const precisaSoro = c ? c.soro || !!c.seAnimalAdoecer?.soro : false
  return (
    <>
      <h2 className="titulo-secao">Raiva: profilaxia pós-exposição</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Lavar o ferimento com bastante água e sabão logo após o acidente, em qualquer caso. Avaliar também o tétano.</div></div>
      <Opcoes titulo="Animal" opcoes={ANIMAIS_RAIVA.map((a) => a.nome)} valor={animal} onChange={setAnimal} />
      <Opcoes titulo="Exposição" opcoes={EXPOSICOES_RAIVA.map((e) => e.nome)} valor={exposicao} onChange={setExposicao} />
      {c ? (
        <div className={`resultado ${c.soro ? 'r-alto' : c.vacina ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{c.soro ? 'Soro + vacina' : c.vacina ? 'Vacina' : c.observar ? 'Observar o animal' : 'Sem profilaxia'}</div>
          <div style={ESTILO_LINHAS}><span>{textoRaiva(c)}</span></div>
        </div>
      ) : null}
      <div className="rotulo">Vacina (4 doses: dias 0, 3, 7 e 14)</div>
      <ul>
        <li>Intramuscular: frasco inteiro (0,5 ou 1 mL, conforme o fabricante), no deltoide ou no vasto lateral da coxa em menores de 2 anos. Nunca no glúteo.</li>
        <li>Intradérmica: 0,2 mL por dose, divididos em 2 pontos de 0,1 mL.</li>
        <li>Iniciar a vacina sem esperar o soro.</li>
      </ul>
      {precisaSoro ? (
        <>
          <div className="rotulo">Soro</div>
          <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
          {s ? (
            <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
              <div className="resultado-rotulo">SAR {s.sarUi.toLocaleString('pt-BR')} UI = {fmt(s.sarMl)} mL</div>
              <div style={ESTILO_LINHAS}>
                <span>ou IGHAR {s.igharUi.toLocaleString('pt-BR')} UI = {fmt(s.igharMl)} mL</span>
                <span>SAR 40 UI/kg (200 UI/mL); IGHAR 20 UI/kg (150 UI/mL).</span>
              </div>
            </div>
          ) : null}
          <ul>
            <li>Infiltrar a maior quantidade possível dentro e ao redor das lesões. O que sobrar vai IM, no músculo mais próximo da lesão e diferente do da vacina.</li>
            <li>Na falta de soro, a nota do Ministério manda só infiltrar, sem aplicar o restante IM, exceto nas agressões por morcego e outros silvestres.</li>
            <li>Dar o quanto antes. Sem soro disponível na hora, ele pode ser feito até o 7º dia após a 1ª dose da vacina; depois disso, está contraindicado.</li>
            <li>Alguns estados limitam a dose (3.000 UI de SAR e 1.500 UI de IGHAR); as notas nacionais não trazem teto.</li>
            <li>Há desabastecimento de soro desde 2025 e o Ministério importou soro em 2026: seguir a nota do seu estado para saber onde fazer a infiltração.</li>
          </ul>
        </>
      ) : null}
      <div className="rotulo">Reexposição (quem já fez profilaxia)</div>
      <ul>
        <li>Não se usa soro, exceto em imunossuprimidos: eles recebem soro e vacina, com sorologia após o 14º dia.</li>
        <li>Até 90 dias de profilaxia pós-exposição completa: nada. Incompleta: completar as doses que faltam. Só 1 dose feita: começar de novo.</li>
        <li>Depois de 90 dias, com pelo menos 2 doses feitas: vacina nos dias 0 e 3.</li>
        <li>Pré-exposição completa: vacina nos dias 0 e 3.</li>
      </ul>
      <ul>
        <li>Notificar no Sinan todo atendimento antirrábico.</li>
      </ul>
      <Link to="/plantao/tetano" className="botao-link">Profilaxia do tétano →</Link>
      <Fonte id="gvs-raiva-2024" />
      <Fonte id="ms-nt-134-2022-raiva" />
      <Fonte id="sesa-es-raiva-2025" />
      <Fonte id="ms-nt-35-2026-soro-antirrabico" />
    </>
  )
}

const HISTORIAS_TETANO: { id: HistoriaTetano; nome: string }[] = [
  { id: 'incerta', nome: 'Incerta ou menos de 3 doses' },
  { id: 'menos5', nome: '3 doses ou mais, última há menos de 5 anos' },
  { id: '5a10', nome: '3 doses ou mais, última entre 5 e 10 anos' },
  { id: 'mais10', nome: '3 doses ou mais, última há 10 anos ou mais' },
]

function Tetano() {
  const [historia, setHistoria] = useState<number | null>(null)
  const [ferimento, setFerimento] = useState<number | null>(null)
  const [extra, alternarExtra] = useConjunto()
  const r = historia !== null && ferimento !== null ? profilaxiaTetano(HISTORIAS_TETANO[historia].id, ferimento === 1, extra.has(0), extra.has(1)) : null
  const textoVacina = r ? (r.vacina === 'esquema' ? 'Vacinar e agendar as próximas doses para completar o esquema' : r.vacina === 'reforco' ? 'Vacina: 1 dose de reforço' : 'Sem vacina agora') : ''
  return (
    <>
      <h2 className="titulo-secao">Tétano: profilaxia após ferimento</h2>
      <Opcoes titulo="Vacinação prévia (dT, DTP, pentavalente ou dTpa)" opcoes={HISTORIAS_TETANO.map((h) => h.nome)} valor={historia} onChange={setHistoria} />
      <Opcoes
        titulo="Ferimento"
        opcoes={[
          'Risco mínimo: superficial, limpo, sem corpo estranho nem tecido desvitalizado',
          'Alto risco: profundo ou superficial sujo; com corpo estranho ou tecido desvitalizado; queimadura; puntiforme; arma branca ou de fogo; mordedura; politrauma; fratura exposta',
        ]}
        valor={ferimento}
        onChange={setFerimento}
      />
      <div className="rotulo">Situações especiais</div>
      <Checklist itens={['Imunodeprimido, desnutrido grave ou idoso', 'Cuidado posterior com o ferimento provavelmente inadequado']} marcados={extra} alternar={alternarExtra} />
      {r ? (
        <div className={`resultado ${r.passiva ? 'r-alto' : r.vacina === 'nenhuma' ? 'r-baixo' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{textoVacina}</div>
          <div style={ESTILO_LINHAS}>
            <span>{r.passiva ? `Imunização passiva: SAT ${IMUNIZACAO_PASSIVA_TETANO.satUi.toLocaleString('pt-BR')} UI IM ou IGHAT ${IMUNIZACAO_PASSIVA_TETANO.ighatUi} UI IM, em local diferente da vacina.` : 'Sem soro antitetânico nem imunoglobulina.'}</span>
          </div>
        </div>
      ) : null}
      <ul>
        <li>Limpar com soro fisiológico e antisséptico, retirar corpo estranho e tecido desvitalizado e desbridar quando preciso.</li>
        <li>Vacina: pentavalente ou DTP antes dos 7 anos; dT a partir dos 7 anos; dTpa na gestante.</li>
        <li>IGHAT no lugar do SAT em quem já reagiu a soro heterólogo e em imunodeprimidos.</li>
        <li>A bula do SAT também indica o soro no ferimento de alto risco com última dose há mais de 10 anos; o Guia de Vigilância reserva esse caso às situações especiais.</li>
      </ul>
      <Fonte id="gvs-tetano-2023" />
      <Fonte id="ses-go-tetano-2025" />
      <Fonte id="bula-soro-antitetanico" />
    </>
  )
}

const TIPOS_OFIDICO: { id: TipoOfidico; nome: string; criterios: Partial<Record<GravidadeVeneno, string>> }[] = [
  {
    id: 'botropico',
    nome: 'Botrópico (jararaca, jararacuçu, urutu, caiçaca)',
    criterios: {
      leve: 'Leve: dor e edema em até 1 segmento do membro; sangramento discreto ou ausente',
      moderado: 'Moderado: dor e edema em 2 segmentos; sangramento discreto ou ausente',
      grave: 'Grave: dor e edema em 3 segmentos, ou hemorragia grave, hipotensão, choque ou lesão renal aguda',
    },
  },
  {
    id: 'laquetico',
    nome: 'Laquético (surucucu)',
    criterios: {
      moderado: 'Moderado: quadro local, pode haver sangramento, sem manifestações vagais',
      grave: 'Grave: quadro local intenso, hemorragia intensa ou manifestações vagais (bradicardia, hipotensão, diarreia)',
    },
  },
  {
    id: 'crotalico',
    nome: 'Crotálico (cascavel)',
    criterios: {
      leve: 'Leve: alterações neuroparalíticas discretas (ptose, visão turva), sem mialgia, urina escura ou oligúria',
      moderado: 'Moderado: alterações neuroparalíticas evidentes, mialgia e mioglobinúria discretas',
      grave: 'Grave: alterações evidentes, mialgia intensa, mioglobinúria e oligúria',
    },
  },
  {
    id: 'elapidico',
    nome: 'Elapídico (coral-verdadeira)',
    criterios: {
      leve: 'Leve: só dor local e parestesia',
      moderado: 'Moderado: sinais de miastenia aguda (ptose), fraqueza muscular sem paralisia',
      grave: 'Grave: fraqueza intensa, paralisia evidente, disfagia, sialorreia, até paralisia respiratória',
    },
  },
]
const GRAVIDADES: GravidadeVeneno[] = ['leve', 'moderado', 'grave']

function Ofidismo() {
  const [tipo, setTipo] = useState<number | null>(null)
  const [grav, setGrav] = useState<number | null>(null)
  const t = tipo !== null ? TIPOS_OFIDICO[tipo] : null
  const gravidades = t ? GRAVIDADES.filter((g) => t.criterios[g]) : []
  const g = grav !== null && gravidades[grav] ? gravidades[grav] : null
  const n = t && g ? ampolasOfidico(t.id, g) : null
  return (
    <>
      <h2 className="titulo-secao">Acidente ofídico: soro antiveneno</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Não garrotear, não cortar, não sugar e não pôr nada no local. Não precisa capturar a serpente. Evitar injeção IM e anti-inflamatório.</div></div>
      <Opcoes titulo="Tipo de acidente" opcoes={TIPOS_OFIDICO.map((x) => x.nome)} valor={tipo} onChange={(i) => { setTipo(i); setGrav(null) }} />
      {t ? <Opcoes titulo="Gravidade" opcoes={gravidades.map((x) => t.criterios[x]!)} valor={grav} onChange={setGrav} /> : null}
      {t && g && n !== null ? (
        <div className={`resultado ${n === 0 ? 'r-intermediario' : 'r-alto'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{n === 0 ? 'Sem soro por enquanto: observar no mínimo 24 horas' : `${n} frascos-ampola de ${ANTIVENENO_OFIDICO[t.id].soro} IV`}</div>
          <div style={ESTILO_LINHAS}><span>{n === 0 ? 'Dar o soro se aparecer miastenia (ptose, fraqueza). O protocolo manda tratar todo acidente por coral como potencialmente grave.' : 'Todos os frascos de uma vez, sem fracionar.'}</span></div>
        </div>
      ) : null}
      <div className="rotulo">Como dar o soro</div>
      <ul>
        <li>IV, diluído em soro fisiológico ou glicosado a 5% (o antielapídico de 1:2 a 1:5), a 8 a 12 mL por minuto, cuidando da sobrecarga de volume.</li>
        <li>Sem pré-medicação com anti-histamínico ou corticoide e sem teste de sensibilidade.</li>
      </ul>
      <div className="rotulo">Seguimento</div>
      <ul>
        <li>Observar pelo menos 24 horas após o soro, até normalizarem o tempo de coagulação, o sangramento e a função renal.</li>
        <li>Botrópico com coagulação ainda alterada 24 horas após o fim do soro: mais 2 frascos.</li>
        <li>Crotálico: monitorar a função renal por 48 a 72 horas.</li>
        <li>O tempo de coagulação sozinho não decide a gravidade. Piorou: reclassificar e rever o soro.</li>
        <li>Sem antibiótico profilático, sem aspirar ou desbridar bolhas e sem fasciotomia de rotina.</li>
        <li>Notificar no Sinan em até 24 horas. Dúvidas: CIATox, 0800 722 6001.</li>
      </ul>
      <Link to="/plantao/tetano" className="botao-link">Profilaxia do tétano →</Link>
      <Fonte id="pcdt-ofidicos-2025" />
    </>
  )
}

function Escorpionismo() {
  const [grav, setGrav] = useState<number | null>(null)
  const g = grav !== null ? GRAVIDADES[grav] : null
  return (
    <>
      <h2 className="titulo-secao">Escorpionismo</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Crianças têm mais risco de quadro sistêmico grave. Vômitos repetidos são sinal de alerta.</div></div>
      <Opcoes
        titulo="Gravidade"
        opcoes={[
          'Leve: dor, vermelhidão, parestesia e suor no local; às vezes náusea, vômito, taquicardia ou agitação leves pela dor',
          'Moderado: quadro local com algumas manifestações sistêmicas leves (sudorese, náusea, poucos vômitos, alteração de pulso ou pressão, agitação)',
          'Grave: muitos vômitos, sudorese profusa, sialorreia, agitação alternada com sonolência, insuficiência cardíaca ou respiratória, convulsão ou edema pulmonar',
        ]}
        valor={grav}
        onChange={setGrav}
      />
      {g ? (
        <div className={`resultado ${g === 'leve' ? 'r-baixo' : 'r-alto'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{g === 'leve' ? 'Sem soro: analgesia e observação de 6 a 12 horas' : `${ANTIVENENO_ESCORPIAO[g]} ampolas de soro antiescorpiônico IV`}</div>
          {g !== 'leve' ? <div style={ESTILO_LINHAS}><span>Máximo de {ESCORPIAO_MAX_AMPOLAS} ampolas. Antiaracnídico só se faltar o antiescorpiônico ou houver dúvida sobre o animal.</span></div> : null}
        </div>
      ) : null}
      <div className="rotulo">Dor</div>
      <ul>
        <li>Leve: dipirona VO. Moderado: dipirona IV.</li>
        <li>Dor intensa: infiltrar lidocaína a 2% sem vasoconstritor no local, até 3 vezes com intervalos de 40 a 60 minutos.</li>
      </ul>
      <ul>
        <li>Não usar corticoide nem anti-histamínico de forma profilática.</li>
        <li>Notificação compulsória no Sinan. Dúvidas: CIATox, 0800 722 6001.</li>
      </ul>
      <Fonte id="pcdt-escorpionicos-2025" />
    </>
  )
}

function Paracetamol() {
  const [peso, setPeso] = useState('')
  const [gramas, setGramas] = useState('')
  const [horas, setHoras] = useState('')
  const [nivel, setNivel] = useState('')
  const d = doseParacetamolIngerida(num(peso), num(gramas))
  const h = num(horas)
  const linha = linhaNomogramaParacetamol(h)
  const nv = num(nivel)
  const nac = acetilcisteinaIv(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Intoxicação por paracetamol</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Nas primeiras 24 horas pode não haver sintoma nenhum. A acetilcisteína funciona melhor até 8 horas após a ingestão.</div></div>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      <Campo rotulo="Paracetamol ingerido" valor={gramas} onChange={setGramas} unidade="g" />
      {d ? (
        <div className={`resultado ${d.toxica ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{fmt(d.mgKg)} mg/kg: {d.toxica ? 'dose potencialmente tóxica' : 'abaixo de 150 mg/kg'}</div>
          <div style={ESTILO_LINHAS}><span>{d.toxica ? 'Iniciar acetilcisteína se o nível não sair antes de 8 horas da ingestão.' : 'Toxicidade improvável numa ingestão aguda única; dosar o nível se a história for duvidosa.'}</span></div>
        </div>
      ) : null}
      <div className="rotulo">Nível sérico (ingestão aguda, hora conhecida)</div>
      <Campo rotulo="Horas desde a ingestão" valor={horas} onChange={setHoras} unidade="h" />
      <Campo rotulo="Paracetamol sérico" valor={nivel} onChange={setNivel} unidade="mcg/mL" />
      {h !== undefined && h < 4 ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Antes de 4 horas o nível não serve: colher a partir de 4 horas.</div></div> : null}
      {linha !== null ? (
        <div className={`resultado ${nv === undefined ? 'r-intermediario' : nv >= linha ? 'r-alto' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Linha de tratamento em {fmt(h!)} h: {fmt(linha)} mcg/mL</div>
          {nv !== undefined ? <div style={ESTILO_LINHAS}><span>{nv >= linha ? 'Na linha ou acima: acetilcisteína.' : 'Abaixo da linha: hepatotoxicidade muito improvável.'}</span></div> : null}
        </div>
      ) : null}
      <ul>
        <li>O nomograma não vale para hora desconhecida, ingestão crônica ou repetida, nem para paracetamol IV. Nesses casos, se houver dúvida, tratar.</li>
      </ul>
      {nac ? (
        <>
          <div className="rotulo">Acetilcisteína IV (solução 100 mg/mL), 21 horas</div>
          <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
            <div style={ESTILO_LINHAS}>
              {nac.map((e, i) => (
                <span key={e.mgKg}>{i + 1}ª bolsa: {e.mg.toLocaleString('pt-BR')} mg ({fmt(e.mlSolucao)} mL) em {e.diluenteMl} mL, em {e.tempo}</span>
              ))}
            </div>
          </div>
        </>
      ) : null}
      <ul>
        <li>Doses: 150 mg/kg, depois 50 mg/kg e depois 100 mg/kg. Abaixo de 40 kg, cuidado com sobrecarga de volume e hiponatremia.</li>
        <li>Via oral, alternativa: 140 mg/kg e depois 70 mg/kg de 4/4h, 17 doses. Vomitou até 1 hora depois: repetir a dose.</li>
        <li>Reação anafilactoide (rubor, urticária, broncoespasmo, em geral nos primeiros 15 a 60 minutos): pausar a infusão, dar anti-histamínico e retomar quando controlar. Asmático: vigiar broncoespasmo.</li>
        <li>Carvão ativado se o paracetamol provavelmente ainda estiver no trato digestivo.</li>
        <li>Suspender quando o paracetamol estiver abaixo de 10 mcg/mL, o INR abaixo de 2, as transaminases normais ou caindo 50% do pico e o paciente bem.</li>
        <li>Ingestão intencional: avaliação psiquiátrica antes da alta. Dúvidas: CIATox, 0800 722 6001.</li>
      </ul>
      <Fonte id="msd-paracetamol" />
      <Fonte id="bula-acetilcisteina-injetavel" />
    </>
  )
}

function Organofosforados() {
  const [inicial, setInicial] = useState('')
  const [total, setTotal] = useState('')
  const [peso, setPeso] = useState('')
  const seq = atropinaDobrando(num(inicial))
  const man = atropinaManutencao(num(total))
  const ped = atropinaPediatrica(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Organofosforados e carbamatos</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Usar EPI. Tirar a roupa contaminada e lavar a pele. Glifosato não inibe a colinesterase: nele, atropina e pralidoxima são contraindicadas.</div></div>
      <div className="rotulo">Quadro</div>
      <ul>
        <li>Muscarínico: bradicardia, hipotensão, miose, salivação, lacrimejamento, broncorreia, broncoespasmo, vômito, diarreia, incontinência urinária.</li>
        <li>Nicotínico: midríase, taquicardia, hipertensão, fasciculações, cãibras, fraqueza, paralisia.</li>
        <li>Central: cefaleia, agitação, tremor, ataxia, confusão, coma, depressão respiratória. Odor de alho sugere organofosforado.</li>
      </ul>
      <div className="rotulo">Atropina no adulto</div>
      <Campo rotulo="Dose inicial de atropina (0,6 a 3 mg IV)" valor={inicial} onChange={setInicial} unidade="mg" />
      {seq ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Dobrar a cada 5 minutos até atropinizar</div>
          <div style={ESTILO_LINHAS}>
            {seq.map((s) => (
              <span key={s.minuto}>{s.minuto} min: {fmt(s.doseMg)} mg (total {fmt(s.acumuladoMg)} mg)</span>
            ))}
          </div>
        </div>
      ) : null}
      <ul>
        <li>Atropinizado: FC acima de 80, PAS acima de 80 mmHg e ausculta pulmonar limpa. A pupila não guia a dose.</li>
      </ul>
      <Campo rotulo="Dose total usada até atropinizar" valor={total} onChange={setTotal} unidade="mg" />
      {man ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Manutenção: {fmt(man.minMgH)} a {fmt(man.maxMgH)} mg/h</div>
          <div style={ESTILO_LINHAS}><span>10 a 20% da dose total por hora, em soro fisiológico.</span></div>
        </div>
      ) : null}
      <ul>
        <li>Voltaram sinais muscarínicos: novos bolus e aumentar a infusão em 20%.</li>
        <li>Excesso de atropina (taquicardia intensa, ruídos hidroaéreos ausentes, hipertermia, delirium, retenção urinária): com 3 desses, parar a infusão por 30 minutos e voltar com dose 20% menor.</li>
      </ul>
      <div className="rotulo">Atropina na criança</div>
      <Campo rotulo="Peso da criança" valor={peso} onChange={setPeso} unidade="kg" />
      {ped ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{fmt(ped.minMg)} a {fmt(ped.maxMg)} mg por dose</div>
          <div style={ESTILO_LINHAS}><span>0,01 a 0,06 mg/kg, repetindo a cada 5 a 15 minutos até atropinizar.</span></div>
        </div>
      ) : null}
      <div className="rotulo">Outras medidas</div>
      <ul>
        <li>Benzodiazepínico para convulsão ou fasciculações intensas.</li>
        <li>Sem pralidoxima de rotina; ela é contraindicada no carbamato.</li>
        <li>Sem carvão ativado ou lavagem de rotina. Ingestão grande de produto muito tóxico, até 60 minutos: dose única de carvão (0,1 a 1 g/kg, máximo 50 g), com via aérea protegida. Não induzir vômito.</li>
        <li>Dosar a colinesterase ajuda, mas não é preciso esperar por ela para tratar.</li>
        <li>Sem sintomas: observar 6 a 12 horas. Produtos lipossolúveis podem dar fraqueza ou insuficiência respiratória até 48 horas depois.</li>
        <li>Síndrome intermediária: 24 a 96 horas após o quadro muscarínico, fraqueza cervical, proximal e respiratória. Vigiar a respiração.</li>
        <li>Notificar no Sinan. Dúvidas: CIATox, 0800 722 6001.</li>
      </ul>
      <Fonte id="conitec-agrotoxicos-cap2-2018" />
      <Fonte id="conitec-agrotoxicos-cap3-glifosato" />
    </>
  )
}

function Opioides() {
  const [peso, setPeso] = useState('')
  const [mgH, setMgH] = useState('')
  const ped = naloxonaPediatrica(num(peso))
  const mlH = naloxonaInfusaoMlH(num(mgH))
  return (
    <>
      <h2 className="titulo-secao">Intoxicação por opioides: naloxona</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Rebaixamento com depressão respiratória e miose: ventilar com bolsa-válvula-máscara primeiro, depois naloxona.</div></div>
      <div className="rotulo">Adulto</div>
      <ul>
        <li>{fmt(NALOXONA.adultoMinMg)} a {fmt(NALOXONA.adultoMaxMg)} mg IV. Sem resposta, repetir a cada 2 a 3 minutos. Sem veia: IM ou SC.</li>
        <li>Nada depois de {NALOXONA.reavaliarAposMg} mg no total: questionar o diagnóstico.</li>
        <li>Usuário crônico de opioide: subir aos poucos, de 0,04 a 0,4 mg, até 2 mg no total, para não precipitar abstinência.</li>
      </ul>
      <div className="rotulo">Criança</div>
      <Campo rotulo="Peso da criança" valor={peso} onChange={setPeso} unidade="kg" />
      {ped !== null ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Naloxona {fmt(ped)} mg IV</div>
          <div style={ESTILO_LINHAS}><span>Até 20 kg ou 5 anos: 0,1 mg/kg. Acima disso: 2 mg.</span></div>
        </div>
      ) : null}
      <ul>
        <li>As bulas divergem na criança: a do Narcan usa 0,1 mg/kg; outras começam com 0,01 mg/kg e sobem para 0,1 mg/kg se não houver resposta.</li>
      </ul>
      <div className="rotulo">Infusão contínua</div>
      <ul>
        <li>2 mg (5 ampolas) em 500 mL de SF ou SG 5% = 0,004 mg/mL. Proteger da luz e usar em 24 horas. Ajustar pela resposta.</li>
      </ul>
      <Campo rotulo="Dose desejada" valor={mgH} onChange={setMgH} unidade="mg/h" />
      {mlH !== null ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{fmt(mlH)} mL/h</div>
        </div>
      ) : null}
      <ul>
        <li>A naloxona dura menos que muitos opioides: novas doses podem ser necessárias em 1 a 2 horas. Manter em observação contínua.</li>
        <li>Reversão abrupta pode causar abstinência aguda e, no pós-operatório, edema pulmonar e parada cardíaca.</li>
      </ul>
      <Fonte id="bula-naloxona" />
    </>
  )
}

function Benzodiazepinicos() {
  const [peso, setPeso] = useState('')
  const ped = flumazenilPediatrico(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Intoxicação por benzodiazepínicos: flumazenil</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>O tratamento é o suporte: via aérea e ventilação. O flumazenil pode precipitar convulsão; pensar duas vezes antes de usar.</div></div>
      <div className="rotulo">Não usar ou ter muito cuidado</div>
      <ul>
        <li>Contraindicado em quem usa benzodiazepínico para controlar condição grave (hipertensão intracraniana, estado de mal epiléptico).</li>
        <li>Mistura com antidepressivo tricíclico ou cíclico: a reversão pode liberar convulsões e arritmias.</li>
        <li>Uso crônico ou em dose alta de benzodiazepínico: risco de abstinência. Epiléptico em uso crônico: risco de convulsão.</li>
        <li>Traumatismo craniano: pode desencadear convulsão ou alterar o fluxo cerebral.</li>
      </ul>
      <div className="rotulo">Adulto</div>
      <ul>
        <li>{fmt(FLUMAZENIL.adultoInicialMg)} mg IV. Sem o efeito em 60 segundos, novas doses até acordar ou até {FLUMAZENIL.adultoTotalMaxMg} mg no total.</li>
        <li>Voltou a sonolência: novos bolus ou infusão de {fmt(FLUMAZENIL.infusaoMgH.min)} a {fmt(FLUMAZENIL.infusaoMgH.max)} mg/h.</li>
        <li>Sem melhora com doses repetidas: procurar outra causa.</li>
      </ul>
      <div className="rotulo">Criança acima de 1 ano</div>
      <Campo rotulo="Peso da criança" valor={peso} onChange={setPeso} unidade="kg" />
      {ped ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Flumazenil {fmt(ped.doseMg)} mg IV em 15 segundos</div>
          <div style={ESTILO_LINHAS}><span>Sem efeito em 45 segundos, repetir a cada 60 segundos, no máximo mais 4 vezes; total até {fmt(ped.totalMaxMg)} mg.</span></div>
        </div>
      ) : null}
      <ul>
        <li>Ampola de 0,5 mg em 5 mL (0,1 mg/mL). Dúvidas: CIATox, 0800 722 6001.</li>
      </ul>
      <Fonte id="bula-flumazenil" />
    </>
  )
}

function Cocaina() {
  return (
    <>
      <h2 className="titulo-secao">Intoxicação por cocaína</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Não usar betabloqueador: deixa a estimulação alfa sem oposição.</div></div>
      <div className="rotulo">Quadro</div>
      <ul>
        <li>Agitação, taquicardia, hipertensão, midríase, sudorese e hipertermia.</li>
        <li>Grave: psicose aguda, convulsão, rabdomiólise, coagulopatia, insuficiência renal, infarto, AVC, dissecção de aorta, isquemia intestinal.</li>
      </ul>
      <div className="rotulo">Benzodiazepínico primeiro</div>
      <ul>
        <li>Diazepam 5 a 10 mg IV, repetindo a cada 5 a 10 minutos até controlar (no máximo 1 mg/kg no total).</li>
        <li>Ou midazolam 2,5 a 5 mg IV ou IM, repetindo a cada 5 a 10 minutos.</li>
        <li>Pode precisar de doses altas. Trata agitação, convulsão, taquicardia e hipertensão.</li>
      </ul>
      <div className="rotulo">Complicações</div>
      <ul>
        <li>Hipertensão que não cede ao benzodiazepínico: nitroprussiato ou nitrato IV, ou fentolamina.</li>
        <li>Dor torácica: ECG seriado, troponina e radiografia; lembrar dissecção de aorta. Se precisar de vasodilatação coronariana: nitrato, ou fentolamina 1 a 5 mg IV lenta.</li>
        <li>Hipertermia: sedação e resfriamento rápido (evaporação, gelo), com soro fisiológico. Evitar fenotiazínicos.</li>
        <li>Arritmia: evitar betabloqueador e antiarrítmicos das classes Ia e Ic.</li>
        <li>Convulsão refratária: barbitúrico ou propofol; agitação extrema pode exigir intubação.</li>
        <li>Quem transporta cocaína no corpo: descontaminação digestiva ou cirurgia.</li>
        <li>Dúvidas: CIATox, 0800 722 6001.</li>
      </ul>
      <Fonte id="msd-cocaina" />
      <Fonte id="covisa-sp-toxicologia-2017" />
      <Fonte id="einstein-intoxicacao-exogena" />
    </>
  )
}

function Hipoglicemia() {
  const [gli, setGli] = useState('')
  const [peso, setPeso] = useState('')
  const iv = glicoseIvHipoglicemia(num(gli))
  const g = num(gli)
  const oral = glicoseOralHipoglicemia(num(peso))
  const glucagon = doseGlucagon(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Hipoglicemia</h2>
      <Campo rotulo="Glicemia capilar" valor={gli} onChange={setGli} unidade="mg/dL" />
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {g !== undefined && g >= 70 ? (
        <div className="resultado r-baixo" aria-live="polite" style={ESTILO_RES}><div className="resultado-rotulo">Glicemia de 70 mg/dL ou mais: sem hipoglicemia</div></div>
      ) : null}
      {iv ? (
        <div className={`resultado ${iv.nivel === 2 ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Nível {iv.nivel} ({iv.nivel === 2 ? 'abaixo de 54' : '54 a 69'} mg/dL)</div>
          <div style={ESTILO_LINHAS}>
            <span>Engole com segurança: {iv.nivel === 2 ? '30' : '15'} g de carboidrato rápido{oral !== null ? ` (pela diretriz hospitalar, 0,3 g/kg = ${oral} g)` : ''}.</span>
            <span>Rebaixado ou sem via oral: glicose {iv.gramas} g IV lenta = {iv.mlGlicose50} mL de glicose 50% ou {iv.mlGlicose25} mL de glicose 25%.</span>
          </div>
        </div>
      ) : null}
      {glucagon !== null && iv ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Sem acesso venoso: glucagon {fmt(glucagon)} mg IM ou SC</div>
        </div>
      ) : null}
      <ul>
        <li>Nível 3 é clínico: confusão ou rebaixamento com necessidade de ajuda, qualquer que seja o valor.</li>
        <li>Glicose IV: (100 − glicemia) × 0,2 g, entre 10 e 30 g. Cada 10 mL de glicose 50% tem 5 g.</li>
        <li>Refazer a glicemia a cada 15 minutos e repetir até passar de 100 mg/dL (meta no paciente internado).</li>
        <li>Carboidrato sozinho, sem gordura nem proteína, que atrasam a absorção. Exemplos de 15 g: 1 colher de sopa de açúcar em meio copo de água, 150 mL de refrigerante comum, 1 sachê de glicose.</li>
        <li>Recuperou: refeição ou lanche em até 1 hora.</li>
        <li>Hipoglicemia grave ou prolongada, em especial por sulfonilureia: internar com glicose contínua; considerar octreotida.</li>
      </ul>
      <Fonte id="sbd-hiperglicemia-hospitalar-2026" />
      <Fonte id="sbd-hipoglicemia-2023" />
      <Fonte id="msd-hipoglicemia" />
    </>
  )
}

function CriseHipertensiva() {
  const [pas, setPas] = useState('')
  const [pad, setPad] = useState('')
  const [peso, setPeso] = useState('')
  const m = pressaoArterialMedia(num(pas), num(pad))
  const np = nitroprussiatoFaixa(num(peso))
  const es = esmololCrise(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Crise hipertensiva</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>O que separa os quadros é a lesão aguda de órgão-alvo, não o número da PA. Nifedipino de liberação rápida é proscrito.</div></div>
      <div className="rotulo">PA muito alta sem lesão aguda de órgão-alvo</div>
      <ul>
        <li>A diretriz de 2025 trocou o termo urgência hipertensiva por elevação importante da PA sem lesão aguda de órgão-alvo.</li>
        <li>Observar 30 minutos em local calmo. Sem melhora: anti-hipertensivo oral de início rápido (em geral clonidina ou captopril) e ajustar o tratamento de uso contínuo.</li>
        <li>Não baixar mais que 25 a 30% em 2 a 4 horas. Sem internação nem droga IV. Reavaliar no ambulatório em 1 a 7 dias, com meta abaixo de 160/100.</li>
      </ul>
      <div className="rotulo">Emergência hipertensiva (lesão aguda e progressiva de órgão-alvo)</div>
      <Campo rotulo="PA sistólica" valor={pas} onChange={setPas} unidade="mmHg" />
      <Campo rotulo="PA diastólica" valor={pad} onChange={setPad} unidade="mmHg" />
      {m ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">PAM {m.pam} mmHg: na 1ª hora, não descer abaixo de {m.pamMinima1h}</div>
          <div style={ESTILO_LINHAS}><span>Queda de até 25% na 1ª hora; estável, cerca de 160/100 entre 2 e 6 horas; valores normais em 24 a 48 horas.</span></div>
        </div>
      ) : null}
      <div className="rotulo">Metas que fogem da regra</div>
      <ul>
        <li>Dissecção de aorta: FC abaixo de 60 e PAS de 90 a 120 em 20 minutos; betabloqueador IV antes do nitroprussiato.</li>
        <li>Edema agudo de pulmão e crise adrenérgica: PAS abaixo de 140 na 1ª hora.</li>
        <li>Encefalopatia hipertensiva: queda de 20 a 25% na 1ª hora; cerca de 160/100 em 48 horas.</li>
        <li>AVC isquêmico: abaixo de 185/110 para trombolisar e abaixo de 180/105 nas 24 horas seguintes; sem trombólise, só tratar a partir de 220/120, baixando 15% em 24 horas.</li>
        <li>AVC hemorrágico: PAS acima de 220, infusão até abaixo de 180; PAS de 150 a 220, baixar para abaixo de 140.</li>
        <li>Síndrome coronariana: PAS abaixo de 140 (evitar abaixo de 120); hidralazina e nifedipino contraindicados.</li>
        <li>Pré-eclâmpsia: hidralazina IV e sulfato de magnésio.</li>
        <li>Cocaína e feocromocitoma: nunca betabloqueador isolado.</li>
      </ul>
      <div className="rotulo">Drogas IV</div>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {np && es ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div style={ESTILO_LINHAS}>
            <span>Nitroprussiato: {np.minMcgMin} a {np.maxMcgMin} mcg/min (0,25 a 10 mcg/kg/min).</span>
            <span>Esmolol: ataque de {es.ataqueMg} mg; infusão de {es.inicioMgH.min} a {es.inicioMgH.max} mg/h, até {es.maximoMgH} mg/h.</span>
          </div>
        </div>
      ) : null}
      <ul>
        <li>Nitroprussiato: escolha para a maioria; proteger da luz; risco de intoxicação por cianeto e de hipotensão grave.</li>
        <li>Nitroglicerina IV: 5 a 15 mg/h; preferida na isquemia coronariana e no edema agudo de pulmão.</li>
        <li>Metoprolol: 5 mg IV, repetir a cada 10 minutos até 20 mg (coronariopatia, dissecção).</li>
        <li>Esmolol: subir 25 mcg/kg/min a cada 10 a 20 minutos, até 300 mcg/kg/min.</li>
        <li>Hidralazina: 10 a 20 mg IV ou 10 a 40 mg IM de 6/6h (eclâmpsia).</li>
        <li>Furosemida: 20 a 60 mg IV, repetir em 30 minutos (edema pulmonar, hipervolemia).</li>
      </ul>
      <Link to="/calculadoras/diluicao" className="botao-link">Converter dose em mL/h →</Link>
      <Fonte id="sbc-ha-2025" />
    </>
  )
}

function Ehh() {
  const [na, setNa] = useState('')
  const [gli, setGli] = useState('')
  const [peso, setPeso] = useState('')
  const [k, setK] = useState('')
  const a = avaliarEhh(num(na), num(gli))
  const pl = planoEhh(num(peso), num(k))
  return (
    <>
      <h2 className="titulo-secao">Estado hiperglicêmico hiperosmolar</h2>
      <Campo rotulo="Sódio" valor={na} onChange={setNa} unidade="mEq/L" />
      <Campo rotulo="Glicemia" valor={gli} onChange={setGli} unidade="mg/dL" />
      {a ? (
        <div className={`resultado ${a.criterios ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Osmolalidade efetiva {a.osmEfetiva} mOsm/L{a.criterios ? ': preenche glicemia e osmolalidade' : ''}</div>
          <div style={ESTILO_LINHAS}>
            <span>Sódio corrigido: {fmt(a.naCorrigido)} mEq/L (fator {fmt(a.fator)}).</span>
            {a.naCorrigido >= 150 ? <span>Sódio corrigido de 150 ou mais: considerar NaCl 0,45% a 250–500 mL/h após a expansão.</span> : null}
          </div>
        </div>
      ) : null}
      <ul>
        <li>Critérios: glicemia acima de 600, osmolalidade efetiva acima de 320, cetonemia abaixo de 3 mmol/L, pH acima de 7,30 e bicarbonato acima de 15.</li>
        <li>Osmolalidade efetiva = 2 × Na + glicemia/18. Sódio corrigido = Na + 1,6 × (glicemia − 100)/100; fator 2,4 se a glicemia passar de 400.</li>
      </ul>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      <Campo rotulo="Potássio" valor={k} onChange={setK} unidade="mEq/L" />
      {pl ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">SF 0,9%: {pl.soroPrimeiraHoraMl.min} a {pl.soroPrimeiraHoraMl.max} mL na 1ª hora</div>
          <div style={ESTILO_LINHAS}>
            <span>Depois, cerca de {pl.soroDepoisMlH.min} a {pl.soroDepoisMlH.max} mL/h, guiado por sódio corrigido, cloro e diurese.</span>
            <span>{pl.insulinaUH !== null ? `Insulina regular IV contínua: ${fmt(pl.insulinaUH)} U/h (0,05 U/kg/h), sem bolus.` : 'Insulina só depois que o potássio passar de 3,3: repor antes.'}</span>
            {pl.reporK ? <span>Potássio abaixo de 5,2 com diurese: KCl 10 a 30 mEq/h, para manter entre 4 e 5.</span> : null}
          </div>
        </div>
      ) : null}
      <ul>
        <li>Cuidado com volume em cardiopata e renal crônico.</li>
        <li>Meta: glicemia caindo 50 a 70 mg/dL por hora e osmolalidade 3 a 8 mOsm/kg por hora. Não passar de 90 a 120 mg/dL por hora (edema cerebral).</li>
        <li>Não caiu 50 a 70 na 1ª hora: conferir acesso e equipo e dobrar a infusão a cada hora até atingir a meta.</li>
        <li>Glicemia em 250 a 300: acrescentar SG 5% ou soro glicofisiológico e manter a glicemia entre 200 e 300 até resolver.</li>
        <li>Resolvido: alerta e comendo, osmolalidade efetiva abaixo de 315, glicemia abaixo de 250–300, eletrólitos corrigidos e sem acidose. Começar a insulina SC pelo menos 2 horas antes de desligar a IV.</li>
      </ul>
      <Link to="/plantao/cad" className="botao-link">Cetoacidose diabética →</Link>
      <Fonte id="sbd-ehh-2025" />
    </>
  )
}

function CriseAsma() {
  const [peso, setPeso] = useState('')
  const p = prednisolonaCriseAsmaCrianca(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Crise de asma</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Sinais de gravidade: alteração da consciência, sinais vitais alterados, uso de musculatura acessória, saturação abaixo de 90%. Tratar como grave e acionar suporte avançado.</div></div>
      <div className="rotulo">Adulto e adolescente</div>
      <ul>
        <li>Salbutamol spray (100 mcg) com espaçador: 4 a 10 jatos a cada 20 minutos na 1ª hora; depois 4 a 10 jatos a cada 3 a 4 horas ou 6 a 10 a cada 1 a 2 horas, conforme a resposta.</li>
        <li>Resposta insuficiente ao salbutamol: associar ipratrópio 0,5 mg nebulizado a cada 20 minutos por até 3 doses.</li>
        <li>Prednisolona ou prednisona 40 a 50 mg/dia por 5 a 7 dias; sem desmame se for menos de 2 semanas.</li>
        <li>Oxigênio para saturação acima de 90%.</li>
        <li>Grave que não responde: sulfato de magnésio 2 g em 50 mL de SF, IV em 20 minutos. Criança acima de 6 anos: 25 a 75 mg/kg (máx. 2 g).</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}><Link to="/plantao/asma-crianca" className="botao-link">Criança: todas as doses pelo peso →</Link></div>
      <div className="rotulo">Criança de 6 a 11 anos</div>
      <Campo rotulo="Peso da criança" valor={peso} onChange={setPeso} unidade="kg" />
      {p ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Prednisolona {p.minMg === p.maxMg ? p.maxMg : `${p.minMg} a ${p.maxMg}`} mg/dia por 3 a 5 dias</div>
          <div style={ESTILO_LINHAS}><span>1 a 2 mg/kg/dia, máximo de 40 mg/dia.</span></div>
        </div>
      ) : null}
      <div className="rotulo">Internar ou escalar</div>
      <ul>
        <li>Sem voltar ao basal após 4 horas de tratamento intensivo, fadiga crescente, recaída após beta-2 repetido, PaO2 abaixo de 50 ou PaCO2 subindo acima de 40.</li>
        <li>Intubação se PaCO2 acima de 60, rebaixamento de consciência ou falha de 1 hora de VNI.</li>
        <li>Gestante: tratar a crise de forma agressiva, com beta-2 precoce, oxigênio e corticoide sistêmico.</li>
        <li>Após crise grave: reavaliar em 2 a 7 dias (criança em 1 a 2 dias).</li>
      </ul>
      <Fonte id="pcdt-asma-2026" />
      <Fonte id="msd-asma-crise" />
      <Fonte id="ms-linha-asma" />
    </>
  )
}

function DpocExacerbada() {
  const [marc, alternar] = useConjunto()
  const atb = antibioticoDpoc(marc.has(0), marc.has(1), marc.has(2), marc.has(3))
  return (
    <>
      <h2 className="titulo-secao">Exacerbação de DPOC</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Oxigênio no mínimo necessário: saturação de 88 a 92%. Excesso de O2 piora a hipercapnia.</div></div>
      <div className="rotulo">Broncodilatador e corticoide</div>
      <ul>
        <li>Salbutamol spray 200 a 400 mcg (2 a 4 jatos) a cada 4 a 6 horas, ou nebulização com 2,5 mg, repetível a cada 20 minutos nas primeiras horas.</li>
        <li>Associar ipratrópio: 0,25 a 0,5 mg nebulizado a cada 4 a 6 horas. Nebulizar com ar comprimido, não com oxigênio.</li>
        <li>Prednisona ou prednisolona 40 mg/dia por 5 dias. Sem via oral: hidrocortisona 200 mg IV de 6/6h até poder passar para VO.</li>
      </ul>
      <div className="rotulo">Antibiótico: sintomas cardinais</div>
      <Checklist itens={['Piora da dispneia', 'Aumento do volume do escarro', 'Escarro purulento', 'Precisa de ventilação mecânica']} marcados={marc} alternar={alternar} />
      <div className={`resultado ${atb ? 'r-alto' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{atb ? 'Antibiótico indicado (5 a 10 dias)' : 'Antibiótico não indicado por esses critérios'}</div>
        {atb ? <div style={ESTILO_LINHAS}><span>Em geral 5 dias bastam. Em casa: sulfametoxazol-trimetoprima, doxiciclina ou macrolídeo. Internado: amoxicilina com clavulanato. Risco de Pseudomonas: levofloxacino 500 a 750 mg 1x/dia.</span></div> : null}
      </div>
      <div className="rotulo">Ventilação</div>
      <ul>
        <li>VNI se pH até 7,35 e/ou PaCO2 de 45 ou mais, ou dispneia grave com fadiga muscular. Reavaliar em 30 a 120 minutos; sem melhora, não atrasar a intubação.</li>
        <li>VNI contraindicada com instabilidade hemodinâmica, secreção excessiva ou vômitos.</li>
      </ul>
      <div className="rotulo">Internar</div>
      <ul>
        <li>Má resposta ao tratamento ambulatorial, piora importante da dispneia, PaO2 abaixo de 50, pH abaixo de 7,3 com hipercapnia, alteração mental, sem apoio em casa ou comorbidade importante (pneumonia, cardiopatia, diabetes, insuficiência renal).</li>
      </ul>
      <Fonte id="pcdt-dpoc-2025" />
      <Fonte id="telessaude-sc-dpoc" />
      <Fonte id="hcrp-dpoc-2017" />
      <Fonte id="msd-dpoc-exacerbacao" />
    </>
  )
}

function AgitacaoPsicomotora() {
  return (
    <>
      <h2 className="titulo-secao">Agitação psicomotora</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Primeiro: ambiente seguro, abordagem verbal e procurar causa clínica (hipoglicemia, hipóxia, intoxicação, abstinência, delirium). Remédio só se isso falhar. Evitar a via IV.</div></div>
      <div className="rotulo">Coopera e aceita via oral</div>
      <ul>
        <li>Risperidona 2 a 3 mg, repetir a cada 1 hora (máximo 8 mg/24 h).</li>
        <li>Risperidona 2 mg + clonazepam 2 mg (ou lorazepam 2 mg), repetir a cada 1 hora.</li>
        <li>Olanzapina 10 mg (orodispersível ou comprimido), máximo 30 mg/24 h.</li>
        <li>Haloperidol 5 a 15 mg, máximo 15 mg/24 h.</li>
        <li>Benzodiazepínico isolado (diazepam 10 mg, clonazepam 2 mg) tem evidência mais fraca.</li>
      </ul>
      <div className="rotulo">Agitação grave ou recusa via oral (IM)</div>
      <ul>
        <li>Haloperidol 2,5 a 10 mg + prometazina 25 a 50 mg IM, repetir a cada 30 minutos (máximo 30 mg e 100 mg/24 h).</li>
        <li>Haloperidol 2,5 a 10 mg IM isolado, a cada 30 minutos, máximo 30 mg/24 h.</li>
        <li>Midazolam até 15 mg IM, a cada 30 minutos; ou haloperidol 2,5 mg + midazolam 7,5 a 15 mg.</li>
        <li>Olanzapina 2,5 a 10 mg IM: não associar a benzodiazepínico.</li>
        <li>Ziprasidona 10 a 20 mg IM, máximo 40 mg/24 h.</li>
        <li>Não misturar VO e IM ao mesmo tempo. Repetir a mesma droga até o máximo do dia antes de trocar.</li>
      </ul>
      <div className="rotulo">Situações especiais</div>
      <ul>
        <li>Intoxicação por álcool, benzodiazepínico ou opioide: evitar o que soma depressão respiratória; haloperidol tem o maior histórico de segurança.</li>
        <li>Abstinência de álcool ou benzodiazepínico: benzodiazepínico em vez de antipsicótico.</li>
        <li>Delirium: tratar a causa; se precisar de remédio, antipsicótico em dose baixa; evitar benzodiazepínico (exceto abstinência).</li>
        <li>Idoso: presumir delirium; doses baixas e vigiar quedas e sedação excessiva.</li>
        <li>Gestante: abordagem verbal primeiro; se precisar, haloperidol isolado.</li>
        <li>Monitorar sinais vitais antes e depois; ECG se houver risco cardíaco.</li>
      </ul>
      <Fonte id="abp-agitacao-2019" />
    </>
  )
}

function Hipocalcemia() {
  const [ca, setCa] = useState('')
  const [alb, setAlb] = useState('')
  const [peso, setPeso] = useState('')
  const cc = calcioCorrigido(num(ca), num(alb))
  const man = manutencaoGluconato(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Hipocalcemia</h2>
      <Campo rotulo="Cálcio total" valor={ca} onChange={setCa} unidade="mg/dL" />
      <Campo rotulo="Albumina" valor={alb} onChange={setAlb} unidade="g/dL" />
      {cc !== null ? (
        <div className={`resultado ${cc < 7.5 ? 'r-alto' : cc < 8.5 ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Cálcio corrigido: {fmt(cc)} mg/dL</div>
          <div style={ESTILO_LINHAS}><span>{cc < 7.5 ? 'Abaixo de 7,5: tratar por via venosa, mesmo sem sintoma.' : cc < 8.5 ? 'Baixo: tratar IV se houver sintoma.' : 'Dentro ou acima do normal (8,5 a 10,5).'}</span></div>
        </div>
      ) : null}
      <ul>
        <li>Correção: Ca + 0,8 × (4 − albumina). Com doença renal ou distúrbio ácido-base, preferir o cálcio iônico.</li>
        <li>Sintomas aparecem em geral abaixo de 7 a 7,5 mg/dL: parestesia, câimbra, tetania, sinais de Trousseau e Chvostek, convulsão, QT longo.</li>
      </ul>
      <div className="rotulo">Sintomático ou abaixo de 7,5</div>
      <ul>
        <li>Gluconato de cálcio 10%: 10 a 20 mL IV (1 a 2 ampolas) em 10 a 20 minutos, diluído em SF ou SG 5%. Infusão rápida pode causar bradicardia, hipotensão e assistolia.</li>
        <li>Em uso de digoxina: infundir devagar, com monitor cardíaco, e corrigir antes a hipocalemia.</li>
        <li>Não responde: dosar e repor o magnésio; sem isso o cálcio não se sustenta.</li>
      </ul>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {man ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Manutenção: {fmt(man.minMlH)} a {fmt(man.maxMlH)} mL/h de gluconato 10%</div>
          <div style={ESTILO_LINHAS}><span>{man.minMgH} a {man.maxMgH} mg/h de cálcio elementar (0,5 a 1,5 mg/kg/h) por 4 a 6 horas, diluído. O gluconato 10% tem 9,4 mg de cálcio elementar por mL.</span></div>
        </div>
      ) : null}
      <ul>
        <li>Alternativa do Manual MSD: 20 a 30 mL de gluconato 10% em 1 L de SG 5% correndo em 12 a 24 horas.</li>
        <li>Depois: cálcio oral 1 a 2 g de cálcio elementar por dia; calcitriol 0,5 a 2 mcg/dia no hipoparatireoidismo ou na doença renal.</li>
      </ul>
      <Fonte id="lilacs-disturbios-calcio" />
      <Fonte id="msd-hipocalcemia" />
    </>
  )
}

function Hipercalcemia() {
  const [ca, setCa] = useState('')
  const [alb, setAlb] = useState('')
  const [clcr, setClcr] = useState('')
  const cc = calcioCorrigido(num(ca), num(alb))
  const g = gravidadeHipercalcemia(cc ?? undefined)
  const z = doseZoledronato(num(clcr))
  return (
    <>
      <h2 className="titulo-secao">Hipercalcemia</h2>
      <Campo rotulo="Cálcio total" valor={ca} onChange={setCa} unidade="mg/dL" />
      <Campo rotulo="Albumina" valor={alb} onChange={setAlb} unidade="g/dL" />
      {cc !== null ? (
        <div className={`resultado ${g === 'grave' ? 'r-alto' : g ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Cálcio corrigido {fmt(cc)} mg/dL{g ? `: hipercalcemia ${g}` : ''}</div>
          <div style={ESTILO_LINHAS}><span>{g === 'grave' ? '14 ou mais: tratar na urgência.' : g === 'moderada' ? '12 a 13,9: tratar se houver sintoma.' : g === 'leve' ? 'Abaixo de 12: em geral investigação ambulatorial.' : 'Sem hipercalcemia (até 10,5).'}</span></div>
        </div>
      ) : null}
      <div className="rotulo">Tratamento (grave ou sintomática)</div>
      <ul>
        <li>SF 0,9%: 1.000 a 2.000 mL em bolus e depois 200 a 300 mL/h, buscando diurese de 100 a 150 mL/h. Cuidado em cardiopata e renal.</li>
        <li>Furosemida não é rotina: só se a hidratação causar hipervolemia.</li>
        <li>Suspender cálcio, vitamina D e tiazídico.</li>
      </ul>
      <Campo rotulo="Depuração de creatinina" valor={clcr} onChange={setClcr} unidade="mL/min" />
      {z !== null ? (
        <div className={`resultado ${z === 0 ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{z === 0 ? 'Ácido zoledrônico não recomendado (ClCr abaixo de 30)' : `Ácido zoledrônico ${fmt(z)} mg IV em 15 minutos`}</div>
          <div style={ESTILO_LINHAS}><span>{z === 0 ? 'Opções: pamidronato em infusão lenta, denosumabe ou hemodiálise.' : 'Diluído em 100 mL de SF; começa a agir em 24 a 36 horas.'}</span></div>
        </div>
      ) : null}
      <ul>
        <li>Pamidronato: 90 mg em 250 mL de SF em 2 horas (mais lento, 20 mg/h, na insuficiência renal).</li>
        <li>Calcitonina: 4 a 8 UI/kg SC ou IM a cada 6 a 12 horas, junto com o bisfosfonato na hipercalcemia grave; só por 48 a 72 horas (taquifilaxia).</li>
        <li>Excesso de vitamina D (alguns linfomas, granulomas): prednisona 40 a 60 mg/dia por 10 dias.</li>
        <li>Hemodiálise com banho pobre em cálcio: cálcio de 18 a 20 com sintoma neurológico, ou quem não tolera volume.</li>
      </ul>
      <Fonte id="ch-ufc-hipercalcemia-2024" />
      <Fonte id="lilacs-disturbios-calcio" />
    </>
  )
}

function Magnesio() {
  const [clcr, setClcr] = useState('')
  const max = magnesioMaxDiaG(num(clcr))
  return (
    <>
      <h2 className="titulo-secao">Magnésio: hipo e hipermagnesemia</h2>
      <div className="rotulo">Hipomagnesemia (abaixo de 1,8 mg/dL)</div>
      <ul>
        <li>Causas: perda digestiva, diurético, alcoolismo, cetoacidose, cisplatina, anfotericina, aminoglicosídeo, IBP de longo prazo.</li>
        <li>Costuma vir com hipocalemia e hipocalcemia que não corrigem sem o magnésio. Fazer ECG (QT).</li>
        <li>Torsades de pointes: sulfato de magnésio 1 a 2 g IV em 2 a 15 minutos, depois manutenção.</li>
        <li>Grave sem torsades: reposição IV, de preferência em infusão prolongada, por 3 a 7 dias.</li>
        <li>Leve: óxido de magnésio 800 a 1.600 mg/dia VO em 3 a 4 tomadas (pode dar diarreia).</li>
        <li>Ampola de sulfato de magnésio 10% (10 mL) = 1 g.</li>
      </ul>
      <Campo rotulo="Depuração de creatinina" valor={clcr} onChange={setClcr} unidade="mL/min" />
      <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">Máximo de {max} g de sulfato de magnésio em 24 horas</div>
        <div style={ESTILO_LINHAS}><span>{max === 3 ? 'ClCr abaixo de 30: teto reduzido.' : 'Com ClCr abaixo de 30, o teto cai para 3 g.'}</span></div>
      </div>
      <div className="rotulo">Hipermagnesemia (acima de 2,6 mg/dL)</div>
      <ul>
        <li>Quase sempre insuficiência renal com antiácido ou laxante de magnésio.</li>
        <li>6 a 12 mg/dL: alterações no ECG. Cerca de 12: reflexos somem. Acima disso: hipotensão e depressão respiratória. Acima de 15: parada cardíaca.</li>
        <li>Grave: suporte ventilatório e circulatório e gluconato de cálcio 10%, 10 a 20 mL IV.</li>
        <li>Função renal preservada: furosemida IV, mantendo o volume. Grave: hemodiálise.</li>
      </ul>
      <Fonte id="ms-samu-sav-2016" />
      <Fonte id="hcrp-hipomagnesemia-2017" />
      <Fonte id="msd-hipermagnesemia" />
    </>
  )
}

function IntoxicacaoAlcoolica() {
  return (
    <>
      <h2 className="titulo-secao">Intoxicação alcoólica aguda</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Antes de atribuir tudo ao álcool: glicemia, sinais de traumatismo craniano, sangramento e crise hipertensiva.</div></div>
      <div className="rotulo">Conduta</div>
      <ul>
        <li>Suspender o álcool e deitar de lado para não aspirar.</li>
        <li>Tiamina 300 mg IM antes de qualquer glicose hipertônica. O protocolo do HC-UFTM só dá glicose se houver hipoglicemia e espera 30 minutos após a tiamina; a SBD manda tratar a hipoglicemia de imediato (ver a aba Hipoglicemia).</li>
        <li>Soro fisiológico só se houver desidratação.</li>
      </ul>
      <div className="rotulo">Agitação</div>
      <ul>
        <li>Haloperidol 2,5 mg IM (meia ampola de 5 mg/mL), repetir a cada 30 minutos até o controle; máximo 30 mg/dia.</li>
        <li>Evitar benzodiazepínico e prometazina: somam efeito com o álcool e pioram a consciência.</li>
      </ul>
      <div className="rotulo">Depois</div>
      <ul>
        <li>A abstinência começa em cerca de 6 horas e tem pico em 24 a 48 horas.</li>
        <li>Abstinência leve a moderada: tiamina 300 mg IM por 7 dias, depois 300 mg VO por pelo menos 1 ano; diazepam 10 a 20 mg/dia com redução em 7 dias.</li>
        <li>Diazepam IM não deve ser usado.</li>
      </ul>
      <Link to="/plantao/abstinencia" className="botao-link">Abstinência alcoólica (CIWA-Ar) →</Link>
      <Fonte id="hc-uftm-alcool-2025" />
    </>
  )
}

const PERFIS_CORRECAO: { id: PerfilCorrecao; nome: string }[] = [
  { id: 'sensivel', nome: 'Sensível: idoso, IMC abaixo de 19, frágil, insuficiência renal, hepática ou cardíaca' },
  { id: 'usual', nome: 'Usual: IMC de 19 a 33, sem resistência insulínica nem corticoide' },
  { id: 'resistente', nome: 'Resistente: IMC acima de 33, resistência insulínica, corticoide ou glicemias sempre altas' },
]

function InsulinaHospitalar() {
  const [peso, setPeso] = useState('')
  const [uKg, setUKg] = useState('')
  const [gli, setGli] = useState('')
  const [perfil, setPerfil] = useState<number | null>(null)
  const [pred, setPred] = useState('')
  const bb = basalBolus(num(peso), num(uKg))
  const corr = perfil !== null ? insulinaCorrecao(num(gli), PERFIS_CORRECAO[perfil].id) : null
  const nph = nphCorticoide(num(peso), num(pred))
  const u = num(uKg)
  return (
    <>
      <h2 className="titulo-secao">Insulina no paciente internado</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Meta: glicemia de 100 a 180 mg/dL. Só escala de correção (sliding scale) não serve para quem fica acima de 180 duas vezes ou mais em 24 horas.</div></div>
      <div className="rotulo">Qual esquema</div>
      <ul>
        <li>140 a 180 ocasional: só monitorar e corrigir.</li>
        <li>180 a 200 sem insulina em casa: basal + correção, ou iDPP-4 + correção.</li>
        <li>200 a 250, ou insulina em casa até 0,6 U/kg/dia: basal + correção antes das refeições.</li>
        <li>Acima de 250, DM1, LADA, pós-pancreatectomia ou insulina em casa acima de 0,6 U/kg/dia: basal-bolus.</li>
      </ul>
      <div className="rotulo">Basal-bolus</div>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      <Campo rotulo="Dose total (0,2 a 0,6)" valor={uKg} onChange={setUKg} unidade="U/kg/dia" />
      {u !== undefined && (u < 0.2 || u > 0.6) ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>A diretriz usa de 0,2 a 0,6 U/kg/dia.</div></div> : null}
      {bb ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Total {bb.total} U/dia: basal {bb.basal} U</div>
          <div style={ESTILO_LINHAS}><span>Prandial: {bb.prandialPorRefeicao} U antes de cada uma das 3 refeições. Em jejum, sem bolus.</span></div>
        </div>
      ) : null}
      <ul>
        <li>Basal: NPH 2 a 3 vezes ao dia (3 no DM1), glargina 1 a 2 vezes, ou degludeca/glargina U300 1 vez.</li>
        <li>Análogo rápido 15 minutos antes da refeição; regular, 30 minutos antes. Dieta enteral contínua: metade do bolus a cada 6 horas.</li>
        <li>Ajustar a cada 24 a 48 horas, 10 a 20% da dose total. Glicemia abaixo de 70: reduzir 20%. Comendo pouco: reduzir ou suspender o bolus.</li>
      </ul>
      <div className="rotulo">Escala de correção</div>
      <Opcoes titulo="Perfil" opcoes={PERFIS_CORRECAO.map((p) => p.nome)} valor={perfil} onChange={setPerfil} />
      <Campo rotulo="Glicemia capilar" valor={gli} onChange={setGli} unidade="mg/dL" />
      {corr !== null ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{corr} U de insulina rápida de correção</div>
          <div style={ESTILO_LINHAS}><span>Somar à dose prandial. Meta da escala: 100 a 140 mg/dL.</span></div>
        </div>
      ) : null}
      <div className="rotulo">Hiperglicemia por corticoide</div>
      <Campo rotulo="Prednisona (ou equivalente) por dia" valor={pred} onChange={setPred} unidade="mg" />
      {nph ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">NPH {nph.unidades} U pela manhã ({fmt(nph.uKg)} U/kg)</div>
          <div style={ESTILO_LINHAS}><span>0,1 U/kg a cada 10 mg de prednisona, até 0,4 U/kg. Ajustar 10 a 20% após 24 horas.</span></div>
        </div>
      ) : null}
      <ul>
        <li>Sulfonilureia, glinida e agonista de GLP-1: não usar no internado.</li>
        <li>Metformina só depois de resolvida a fase aguda, estável, TFG acima de 30 e sem contraste programado.</li>
        <li>iSGLT2 pode ser mantido (sobretudo na insuficiência cardíaca), vigiando cetonas: suspender se cetonemia acima de 1,5 mmol/L ou cetonúria positiva.</li>
      </ul>
      <Link to="/plantao/hipoglicemia" className="botao-link">Hipoglicemia →</Link>
      <Fonte id="sbd-hiperglicemia-hospitalar-2026" />
    </>
  )
}

function Pancreatite() {
  const [marc, alternar] = useConjunto()
  const [peso, setPeso] = useState('')
  const b = bisap(marc)
  const h = hidratacaoPancreatite(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Pancreatite aguda</h2>
      <ul>
        <li>Diagnóstico com 2 de 3: dor abdominal compatível; amilase ou lipase acima de 3 vezes o normal; imagem característica.</li>
        <li>Gravidade (Atlanta revisado): leve, sem falência orgânica nem complicação; moderadamente grave, com complicação local ou sistêmica ou falência que some em até 48 horas; grave, com falência orgânica que passa de 48 horas.</li>
      </ul>
      <div className="rotulo">BISAP (nas primeiras 24 horas)</div>
      <Checklist itens={[`Ureia acima de ${fmt(BISAP_UREIA_MG_DL)} mg/dL (BUN acima de 25)`, 'Alteração do estado mental (Glasgow abaixo de 15)', 'SRIS (2 ou mais critérios)', 'Idade acima de 60 anos', 'Derrame pleural na imagem']} marcados={marc} alternar={alternar} />
      <div className={`resultado ${b.alto ? 'r-alto' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">BISAP {b.pontos}: {b.alto ? 'maior risco de morte (acima de 15%)' : 'menor risco de morte (abaixo de 2%)'}</div>
      </div>
      <div className="rotulo">Conduta</div>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {h ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Ringer lactato {h.mlH} mL/h (1,5 mL/kg/h)</div>
          <div style={ESTILO_LINHAS}><span>Hipovolêmico: bolus de {h.bolusMl} mL (10 mL/kg) antes. Reavaliar com frequência; hidratação agressiva piorou desfechos.</span></div>
        </div>
      ) : null}
      <ul>
        <li>Analgesia com opioide parenteral em dose adequada; antiemético se precisar.</li>
        <li>Dieta precoce: na leve, via oral pobre em gordura assim que tolerar. Sem via oral, enteral antes de parenteral.</li>
        <li>Sem antibiótico profilático, qualquer que seja a gravidade. Antibiótico só para infecção fora do pâncreas ou necrose infectada.</li>
        <li>Biliar com colangite: CPRE precoce. Biliar leve: colecistectomia antes da alta.</li>
      </ul>
      <Fonte id="msd-pancreatite" />
      <Fonte id="wu-bisap-2008" />
    </>
  )
}

const DISFUNCAO_TOKYO = ['Hipotensão com dopamina 5 mcg/kg/min ou mais, ou qualquer dose de noradrenalina', 'Alteração da consciência', 'PaO2/FiO2 abaixo de 300', 'Oligúria ou creatinina acima de 2,0', 'INR acima de 1,5', 'Plaquetas abaixo de 100.000']
const GRAU2_COLECISTITE = ['Leucócitos acima de 18.000', 'Massa palpável dolorosa no hipocôndrio direito', 'Sintomas há mais de 72 horas', 'Inflamação local acentuada (gangrena, enfisema, abscesso pericolecístico ou hepático, peritonite biliar)']
const GRAU2_COLANGITE = ['Leucócitos acima de 12.000 ou abaixo de 4.000', 'Febre de 39 °C ou mais', 'Idade de 75 anos ou mais', 'Bilirrubina total de 5 mg/dL ou mais', 'Albumina abaixo de 0,7 × o limite inferior']

function ColecistiteColangite() {
  const [tipo, setTipo] = useState<number | null>(null)
  const [disf, alternarDisf] = useConjunto()
  const [g2, alternarG2] = useConjunto()
  const t = tipo === 0 ? 'colecistite' : tipo === 1 ? 'colangite' : null
  const grau = t ? grauTokyo(t, disf.size > 0, g2.size) : null
  return (
    <>
      <h2 className="titulo-secao">Colecistite e colangite (Tokyo 2018)</h2>
      <Opcoes titulo="Quadro" opcoes={['Colecistite aguda: Murphy ou dor no hipocôndrio direito + febre, leucocitose ou PCR alta + imagem', 'Colangite aguda: febre e inflamação + icterícia ou enzimas canaliculares altas + dilatação ou causa na imagem']} valor={tipo} onChange={setTipo} />
      {t ? (
        <>
          <div className="rotulo">Disfunção orgânica (grau III)</div>
          <Checklist itens={DISFUNCAO_TOKYO} marcados={disf} alternar={alternarDisf} />
          <div className="rotulo">{t === 'colecistite' ? 'Grau II: qualquer um' : 'Grau II: dois ou mais'}</div>
          <Checklist itens={t === 'colecistite' ? GRAU2_COLECISTITE : GRAU2_COLANGITE} marcados={g2} alternar={alternarG2} />
          <div className={`resultado ${grau === 3 ? 'r-alto' : grau === 2 ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
            <div className="resultado-rotulo">{t === 'colecistite' ? 'Colecistite' : 'Colangite'} grau {grau}</div>
            <div style={ESTILO_LINHAS}><span>{t === 'colecistite'
              ? grau === 1 ? 'Colecistectomia laparoscópica precoce.' : grau === 2 ? 'Colecistectomia precoce em centro experiente; risco cirúrgico alto: drenagem (colecistostomia).' : 'Suporte orgânico e drenagem da vesícula; cirurgia precoce só se a disfunção reverter rápido, em centro experiente.'
              : grau === 1 ? 'Antibiótico; drenagem biliar se não responder.' : grau === 2 ? 'Antibiótico e drenagem biliar precoce.' : 'Suporte orgânico, antibiótico e drenagem biliar de urgência assim que estabilizar.'}</span></div>
          </div>
        </>
      ) : null}
      <ul>
        <li>Antibiótico contra gram-negativos e anaeróbios (por exemplo, ceftriaxona ou ciprofloxacino com metronidazol), guiado pela microbiologia local. As Tokyo 2018 trazem esquema para os três graus; na colangite, manter por 4 a 7 dias depois de controlar o foco. No choque séptico, começar em até 1 hora.</li>
        <li>Colecistite: operar de preferência em até 7 dias do início, na mesma internação.</li>
        <li>Sepse de foco biliar: seguir a aba Sepse.</li>
      </ul>
      <Fonte id="tg18-antimicrobianos" />
      <Fonte id="medway-colecistite-tg18" />
      <Fonte id="cochrane-colangite-tg18" />
      <Fonte id="afya-colangite-2025" />
      <Fonte id="hcpa-colecistite-2025" />
    </>
  )
}

function EncefalopatiaHepatica() {
  const [grau, setGrau] = useState<number | null>(null)
  return (
    <>
      <h2 className="titulo-secao">Encefalopatia hepática</h2>
      <Opcoes
        titulo="West Haven"
        opcoes={[
          'I: euforia ou ansiedade, sono invertido, atenção curta; orientado, sem asterixe',
          'II: letargia, desorientação leve no tempo, comportamento inadequado, asterixe',
          'III: sonolência a semiestupor, confusão grosseira, desorientado no tempo e no espaço',
          'IV: coma, sem resposta à dor',
        ]}
        valor={grau}
        onChange={setGrau}
      />
      {grau !== null ? (
        <div className={`resultado ${grau >= 2 ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Grau {['I', 'II', 'III', 'IV'][grau]}</div>
          <div style={ESTILO_LINHAS}><span>{grau >= 2 ? 'Graus III e IV: de preferência UTI (risco de aspiração), cabeceira a 35–45°, jejum e Glasgow.' : 'Tratar o fator desencadeante e iniciar lactulose.'}</span></div>
        </div>
      ) : null}
      <div className="rotulo">Procurar o desencadeante</div>
      <ul>
        <li>Constipação, infecção (fazer paracentese diagnóstica se houver ascite), sangramento digestivo, distúrbio eletrolítico, desidratação, remédios (diurético, sedativo, neuroléptico), trombose de porta, carcinoma hepatocelular.</li>
      </ul>
      <div className="rotulo">Tratamento</div>
      <ul>
        <li>Lactulose 30 a 45 mL, 2 a 4 vezes ao dia, para 2 a 3 evacuações pastosas por dia. Sem via oral: enema de lactulose.</li>
        <li>Sem melhora: metronidazol 250 mg de 8/8h VO ou IV (protocolo HC-UFMG). Rifaximina pode ser associada à lactulose.</li>
        <li>Não restringir proteína: proteína animal 0,5 g/kg/dia + vegetal 0,5 a 0,7 g/kg/dia; 35 kcal/kg/dia.</li>
        <li>Depois do primeiro episódio, manter lactulose (profilaxia secundária). Cirrótico com sangramento digestivo: lactulose como profilaxia primária.</li>
      </ul>
      <Fonte id="hc-ufmg-encefalopatia-2024" />
      <Fonte id="msd-encefalopatia" />
    </>
  )
}

function PbeAscite() {
  const [pmn, setPmn] = useState('')
  const [peso, setPeso] = useState('')
  const [litros, setLitros] = useState('')
  const n = numMilhar(pmn)
  const alb = albuminaPbe(num(peso))
  const par = albuminaParacentese(num(litros))
  return (
    <>
      <h2 className="titulo-secao">Ascite e peritonite bacteriana espontânea</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Paracentese diagnóstica em todo cirrótico com ascite que interna ou piora (febre, dor, encefalopatia, piora renal).</div></div>
      <Campo rotulo="Polimorfonucleares no líquido ascítico" valor={pmn} onChange={setPmn} unidade="/mm³" />
      {n !== undefined ? (
        <div className={`resultado ${n > 250 ? 'r-alto' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{n > 250 ? 'PBE: tratar' : 'Abaixo de 250: não é PBE'}</div>
          {n <= 250 ? <div style={ESTILO_LINHAS}><span>Cultura positiva com contagem baixa (bacterascite): repetir a paracentese.</span></div> : null}
        </div>
      ) : null}
      <div className="rotulo">Tratamento da PBE</div>
      <ul>
        <li>Ceftriaxona ou cefotaxima IV por pelo menos 5 dias e até o líquido ter menos de 250 PMN. Ceftriaxona: 1 g de 12/12h.</li>
        <li>Adquirida no hospital: piperacilina-tazobactam com daptomicina, ou meropenem.</li>
        <li>Flora mista na cultura sugere perfuração (peritonite secundária).</li>
      </ul>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {alb ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Albumina: {alb.dia1G} g no 1º dia e {alb.dia3G} g no 3º dia</div>
          <div style={ESTILO_LINHAS}><span>1,5 g/kg e 1 g/kg: reduz síndrome hepatorrenal e melhora a sobrevida.</span></div>
        </div>
      ) : null}
      <div className="rotulo">Paracentese de alívio</div>
      <Campo rotulo="Volume retirado" valor={litros} onChange={setLitros} unidade="L" />
      {par ? (
        <div className={`resultado ${par.indicada ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{par.indicada ? `Albumina ${par.minG} a ${par.maxG} g` : 'Até 5 L: albumina não obrigatória'}</div>
          {par.indicada ? <div style={ESTILO_LINHAS}><span>6 a 8 g por litro retirado, quando passa de 5 L.</span></div> : null}
        </div>
      ) : null}
      <ul>
        <li>Ascite: dieta com 2 g de sódio por dia + espironolactona com diurético de alça. Refratária: espironolactona 400 mg e furosemida 160 mg por dia sem resposta.</li>
        <li>GASA de 1,1 g/dL ou mais com proteína baixa sugere hipertensão portal.</li>
        <li>Profilaxia após PBE (recorre em até 70% em 1 ano): quinolona como norfloxacino ou ciprofloxacino.</li>
      </ul>
      <Fonte id="msd-pbe" />
      <Fonte id="msd-ascite" />
      <Fonte id="fmrp-pbe" />
    </>
  )
}

function Hdb() {
  const [idade, setIdade] = useState('')
  const [sexo, setSexo] = useState<number | null>(null)
  const [extra, alternarExtra] = useConjunto()
  const [fc, setFc] = useState('')
  const [pas, setPas] = useState('')
  const [hb, setHb] = useState('')
  const i = num(idade), f = num(fc), p = num(pas), h = num(hb)
  const o = i !== undefined && sexo !== null && f !== undefined && p !== undefined && h !== undefined ? oakland({ idade: i, masculino: sexo === 1, hdbPrevia: extra.has(0), sangueToque: extra.has(1), fc: f, pas: p, hb: h }) : null
  return (
    <>
      <h2 className="titulo-secao">Hemorragia digestiva baixa</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Instável, úlcera, hipertensão portal ou uso de antiagregante ou anticoagulante: pensar em fonte alta e fazer endoscopia digestiva alta antes da colonoscopia.</div></div>
      <ul>
        <li>Estabilizar: monitorizar, acesso venoso e cristaloide. Transfundir para manter hemoglobina de 7 ou mais (8 ou mais se cardiopata).</li>
      </ul>
      <div className="rotulo">Escore de Oakland</div>
      <Campo rotulo="Idade" valor={idade} onChange={setIdade} unidade="anos" />
      <Opcoes titulo="Sexo" opcoes={['Feminino', 'Masculino']} valor={sexo} onChange={setSexo} />
      <Checklist itens={['Hemorragia digestiva baixa prévia', 'Sangue no toque retal']} marcados={extra} alternar={alternarExtra} />
      <Campo rotulo="Frequência cardíaca" valor={fc} onChange={setFc} unidade="bpm" />
      <Campo rotulo="PA sistólica" valor={pas} onChange={setPas} unidade="mmHg" />
      <Campo rotulo="Hemoglobina" valor={hb} onChange={setHb} unidade="g/dL" />
      {o ? (
        <div className={`resultado ${o.altaPrecoce ? 'r-baixo' : 'r-alto'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Oakland {o.pontos}: {o.altaPrecoce ? 'alta precoce provavelmente segura (cerca de 95%)' : 'internar'}</div>
          {o.altaPrecoce ? <div style={ESTILO_LINHAS}><span>Investigação ambulatorial.</span></div> : null}
        </div>
      ) : null}
      <div className="rotulo">Internado</div>
      <ul>
        <li>Colonoscopia na internação, com preparo (de preferência anterógrado); fazer em até 24 horas não mostrou benefício claro.</li>
        <li>Instável com sangramento contínuo: angiotomografia antes; arteriografia com embolização se persistir.</li>
        <li>Varfarina e DOAC: não suspender no sangramento leve e autolimitado (Oakland até 8); instável: suspender e reverter. Retomar por volta do 7º dia.</li>
        <li>AAS de prevenção secundária: não suspender de vez; se parado, voltar em até 5 dias. Dupla antiagregação: não suspender sem falar com a cardiologia.</li>
        <li>Ácido tranexâmico não é rotina. Cirurgia só quando nenhum outro método achar a fonte.</li>
      </ul>
      <Fonte id="rev-med-ufc-hdb-2025" />
    </>
  )
}

function Apendicite() {
  const [marc, alternar] = useConjunto()
  const a = alvarado(marc)
  return (
    <>
      <h2 className="titulo-secao">Apendicite aguda: escore de Alvarado</h2>
      <Checklist itens={ALVARADO_ITENS.map((i) => `${i.texto} (${i.pontos})`)} marcados={marc} alternar={alternar} />
      <div className={`resultado ${a.faixa === 'muito-provavel' || a.faixa === 'provavel' ? 'r-alto' : a.faixa === 'possivel' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">Alvarado {a.pontos}: {a.faixa === 'muito-provavel' ? 'muito provável' : a.faixa === 'provavel' ? 'provável' : a.faixa === 'possivel' ? 'possível' : 'improvável'}</div>
        <div style={ESTILO_LINHAS}><span>{a.faixa === 'muito-provavel' || a.faixa === 'provavel' ? 'Chamar a cirurgia.' : a.faixa === 'possivel' ? 'Imagem (ultrassom ou tomografia) ou observação com reavaliação.' : 'Pensar em outros diagnósticos; reavaliar se persistir.'}</span></div>
      </div>
      <ul>
        <li>O escore ajuda, mas não substitui o exame seriado; individualizar em criança, idoso e gestante.</li>
      </ul>
      <Fonte id="alvarado-1986" />
      <Fonte id="medway-alvarado" />
    </>
  )
}

function ColicaNefretica() {
  const [peso, setPeso] = useState('')
  const m = morfinaColica(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Cólica nefrética</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Urgência urológica: infecção com obstrução, anúria, piora da função renal, dor ou vômito que não cedem, obstrução em rim único ou transplantado.</div></div>
      <div className="rotulo">Analgesia</div>
      <ul>
        <li>Primeiro dipirona 1 g IV ou anti-inflamatório (cetoprofeno 100 mg IV de 12/12h), exceto renal crônico, úlcera e gestante.</li>
        <li>Sem alívio: morfina 2 a 5 mg IV ou tramadol 100 mg IV.</li>
        <li>Náusea: metoclopramida 10 mg, ondansetrona 8 mg ou dimenidrinato 30 mg IV.</li>
      </ul>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {m !== null ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Morfina até {fmt(m)} mg IV a cada 4 horas</div>
          <div style={ESTILO_LINHAS}><span>0,1 mg/kg (tabela padronizada do HC-UFMG).</span></div>
        </div>
      ) : null}
      <ul>
        <li>Imagem: tomografia sem contraste é o padrão-ouro; ultrassom como alternativa e obrigatório na gestante.</li>
        <li>Terapia expulsiva: tansulosina 0,4 mg/dia para cálculo ureteral acima de 5 mm e cálculo distal; evitar na gestação e no puerpério. O benefício é pequeno nas metanálises recentes.</li>
        <li>Alta: sem sinal de infecção, dor controlada sem medicação IV e aceitando dieta. Prescrever analgésico, anti-inflamatório e opioide de resgate.</li>
      </ul>
      <Fonte id="hc-ufmg-colica-2024" />
      <Fonte id="afya-litiase-2024" />
    </>
  )
}

function Leptospirose() {
  const [peso, setPeso] = useState('')
  const am = amoxicilinaLeptoCrianca(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Leptospirose</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Suspeita: febre, cefaleia e mialgia (sobretudo nas panturrilhas, dolorosas à palpação) com exposição a enchente, lama, esgoto ou área de risco nos 30 dias anteriores. Tratar já, sem esperar exame.</div></div>
      <div className="rotulo">Sinais de alerta (um basta para encaminhar ao hospital)</div>
      <ul>
        <li>Dispneia, tosse ou taquipneia; alteração urinária (em geral oligúria); sangramento, inclusive escarro com sangue; hipotensão; alteração da consciência; vômitos frequentes; arritmia; icterícia.</li>
        <li>Sem sinal de alerta: tratamento ambulatorial e retorno em 24 a 72 horas.</li>
      </ul>
      <div className="rotulo">Ambulatorial (5 a 7 dias)</div>
      <ul>
        <li>Doxiciclina 100 mg VO de 12/12h. Não usar em menores de 9 anos, gestantes, nefropatas ou hepatopatas.</li>
        <li>Ou amoxicilina 500 mg VO de 8/8h no adulto; 50 mg/kg/dia de 8/8h na criança.</li>
      </ul>
      <Campo rotulo="Peso da criança" valor={peso} onChange={setPeso} unidade="kg" />
      {am !== null ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Amoxicilina {am} mg VO de 8/8h por 5 a 7 dias</div>
          <div style={ESTILO_LINHAS}><span>50 mg/kg/dia, sem passar da dose do adulto.</span></div>
        </div>
      ) : null}
      <div className="rotulo">Com sinal de alerta (internar)</div>
      <ul>
        <li>Penicilina G cristalina 1,5 milhão UI IV de 6/6h, ou ceftriaxona 1 g IV/dia (2 g/dia se o diagnóstico estiver em dúvida). Contraindicação: azitromicina 500 mg IV/dia.</li>
        <li>Lesão renal não oligúrica: SF 0,9% 80 mL/kg/dia. Oligúrica: furosemida 100 mg IV em dose única antes.</li>
        <li>Diálise (de preferência hemodiálise, iniciar em até 4 horas) se creatinina 4 mg/dL ou mais, ureia 150 mg/dL ou mais, entre outros critérios.</li>
        <li>Pneumonite: UTI e suporte ventilatório precoces (de preferência ventilação mecânica protetora).</li>
        <li>Notificar todo caso suspeito no Sinan.</li>
      </ul>
      <Fonte id="ms-nt-16-2024-leptospirose" />
    </>
  )
}

const SINAIS_LOCAIS_PE = ['Edema ou endurecimento local', 'Eritema acima de 0,5 cm ao redor da úlcera', 'Dor ou sensibilidade local', 'Calor local', 'Secreção purulenta']
const SIRS_ITENS = ['Temperatura acima de 38 °C ou abaixo de 36 °C', 'FC acima de 90', 'FR acima de 20 ou PaCO2 abaixo de 32', 'Leucócitos acima de 12.000 ou abaixo de 4.000, ou mais de 10% de bastões']

function PeDiabetico() {
  const [locais, alternarLocais] = useConjunto()
  const [extensao, alternarExtensao] = useConjunto()
  const [sirs, alternarSirs] = useConjunto()
  const [origem, setOrigem] = useState<number | null>(null)
  const g = grauPeDiabetico(locais.size, extensao.has(0), extensao.has(1), sirs.size)
  const hosp = origem === 1
  const esquema =
    g === 2 ? (hosp ? 'Clindamicina + ciprofloxacino 500 mg de 12/12h, ou levofloxacino 500 mg/dia + metronidazol 500 mg de 8/8h. 1 a 2 semanas (até 4 se cicatrizar devagar).' : 'VO: cefalexina 1 g de 6/6h, amoxicilina-clavulanato 500/125 mg de 8/8h, clindamicina ou SMX-TMP 800/160 mg de 12/12h. 1 a 2 semanas (até 4 se cicatrizar devagar).')
    : g === 3 ? (hosp ? 'Piperacilina-tazobactam 4 g/0,5 g IV de 8/8h + vancomicina 1 g IV de 12/12h (ou teicoplanina 400 mg de 12/12h). 2 a 4 semanas.' : 'Amoxicilina-clavulanato 500/125 mg de 8/8h, ou clindamicina + ciprofloxacino 500 mg VO ou 400 mg IV de 12/12h, ou ceftriaxona 1 g IV de 12/12h + metronidazol 500 mg de 8/8h. Pode começar IV e passar para VO com a melhora. 2 a 4 semanas.')
    : g === 4 ? 'IV: clindamicina 900 mg de 8/8h + ciprofloxacino 400 mg de 12/12h, ou cefepima 2 g de 12/12h + metronidazol 500 mg de 8/8h, ou meropenem 1 g de 8/8h, ou piperacilina-tazobactam 4 g/0,5 g de 8/8h; associar vancomicina 1 g de 12/12h ou teicoplanina 400 mg de 12/12h. 2 a 4 semanas.'
    : 'Sem infecção: não usar antibiótico; cuidar da úlcera.'
  return (
    <>
      <h2 className="titulo-secao">Pé diabético infectado</h2>
      <div className="rotulo">Sinais locais</div>
      <Checklist itens={SINAIS_LOCAIS_PE} marcados={locais} alternar={alternarLocais} />
      <div className="rotulo">Extensão</div>
      <Checklist itens={['Eritema de 2 cm ou mais da margem da úlcera', 'Atinge tendão, músculo, articulação ou osso (ou abscesso)']} marcados={extensao} alternar={alternarExtensao} />
      <div className="rotulo">SRIS</div>
      <Checklist itens={SIRS_ITENS} marcados={sirs} alternar={alternarSirs} />
      <Opcoes titulo="Origem" opcoes={['Comunidade, sem antibiótico nos últimos 30 dias', 'Ligada a serviço de saúde ou com antibiótico nos últimos 30 dias']} valor={origem} onChange={setOrigem} />
      <div className={`resultado ${g === 4 ? 'r-alto' : g === 3 ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">IWGDF {g}: {g === 1 ? 'não infectado' : g === 2 ? 'infecção leve' : g === 3 ? 'infecção moderada' : 'infecção grave'}</div>
        <div style={ESTILO_LINHAS}><span>{esquema}</span></div>
      </div>
      <ul>
        <li>Clindamicina: 900 mg de 8/8h é a dose IV. Por via oral, a bula vai de 900 a 1.800 mg/dia em 3 ou 4 tomadas (300 a 600 mg de 8/8h).</li>
        <li>Internar todas as infecções graves e moderadas. Iniciar IV nas graves; tratar as leves e a maioria das moderadas por via oral, desde o início ou após a fase IV.</li>
        <li>Osteomielite (marcar "(O)"): probe-to-bone, VHS ou PCR e radiografia de início; ressonância é o exame de referência. Antibiótico por até 6 semanas; a ressecção cirúrgica do osso infectado tem sido o tratamento padrão.</li>
        <li>Biópsia óssea percutânea ou cirúrgica, com técnica asséptica, nunca através da úlcera; de preferência pelo menos 2 semanas após o fim do antibiótico.</li>
        <li>Doses para função renal normal.</li>
      </ul>
      <Fonte id="sbd-pe-diabetico-2023" />
      <Fonte id="sms-sp-pe-diabetico-2022" />
      <Fonte id="bula-clindamicina-oral" />
      <Fonte id="bula-piperacilina-tazobactam" />
    </>
  )
}

function Fasciite() {
  return (
    <>
      <h2 className="titulo-secao">Fasciíte necrosante</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Dor desproporcional ao exame é o sinal precoce (pode faltar no pé neuropático). Bolhas, equimose, crepitação ou toxicidade sistêmica: cirurgia imediata. Não esperar imagem.</div></div>
      <ul>
        <li>Quadro: pele quente, vermelha e edemaciada que evolui com bolhas, crepitação e gangrena; febre alta, taquicardia, confusão e hipotensão; pode haver síndrome do choque tóxico.</li>
        <li>Apoio diagnóstico: leucocitose, PCR alta, gás em partes moles na radiografia, hemocultura positiva. Tomografia e ressonância ajudam, mas não podem atrasar o tratamento.</li>
        <li>Na cirurgia: exsudato cinzento, fáscia friável, sem pus.</li>
      </ul>
      <div className="rotulo">Tratamento</div>
      <ul>
        <li>Desbridamento cirúrgico amplo, até a pele se separar da fáscia profunda, repetido a cada 1 a 2 dias. Cirurgia insuficiente é o erro mais comum; pode precisar de amputação.</li>
        <li>Antibiótico IV com 2 ou mais drogas, cobrindo aeróbios e anaeróbios: vancomicina (ou linezolida ou daptomicina) com piperacilina-tazobactam; ou carbapenêmico; ou ceftriaxona com metronidazol; ou quinolona com metronidazol. Ajustar pela cultura.</li>
        <li>Suspeita de clostrídio (gangrena gasosa): penicilina com clindamicina.</li>
        <li>Mortalidade de 20 a 30% mesmo tratada; pior com atraso e desbridamento insuficiente.</li>
      </ul>
      <Fonte id="msd-fasciite" />
      <Fonte id="msd-clostridio" />
    </>
  )
}

function Araneismo() {
  const [tipo, setTipo] = useState<number | null>(null)
  const [grav, setGrav] = useState<number | null>(null)
  const [crianca, setCrianca] = useState<number | null>(null)
  const [peso, setPeso] = useState('')
  const g = grav !== null ? (['leve', 'moderado', 'grave'] as const)[grav] : null
  const pred = prednisonaLoxosceles(num(peso), crianca === 1)
  return (
    <>
      <h2 className="titulo-secao">Acidentes por aranha</h2>
      <Opcoes titulo="Aranha" opcoes={['Marrom (Loxosceles): picada pouco dolorosa, lesão que necrosa em dias', 'Armadeira (Phoneutria): dor intensa imediata no local']} valor={tipo} onChange={(i) => { setTipo(i); setGrav(null) }} />
      {tipo === 0 ? (
        <Opcoes titulo="Gravidade" opcoes={['Leve: aranha não identificada ou lesão incaracterística, sem sistêmico', 'Moderado: lesão sugestiva, ou característica (palidez, placa marmórea) menor que 3 cm, sem hemólise', 'Grave: lesão maior que 3 cm com dor intensa, ou qualquer sinal de hemólise']} valor={grav} onChange={setGrav} />
      ) : tipo === 1 ? (
        <Opcoes titulo="Gravidade" opcoes={['Leve: dor, edema, eritema, sudorese e piloereção locais', 'Moderado: dor intensa, sudorese, vômitos ocasionais, agitação, hipertensão', 'Grave: sudorese profusa, sialorreia, vômitos profusos, priapismo, choque ou edema pulmonar']} valor={grav} onChange={setGrav} />
      ) : null}
      {tipo !== null && g ? (
        <div className={`resultado ${g === 'grave' ? 'r-alto' : g === 'moderado' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{g === 'leve' ? 'Sem soro' : tipo === 0 ? `${ANTIVENENO_ARANHA.loxosceles[g]} ampolas de soro antiloxoscélico ou antiaracnídico IV` : `${ANTIVENENO_ARANHA.phoneutria[g]} ampolas de soro antiaracnídico IV`}</div>
          <div style={ESTILO_LINHAS}><span>{tipo === 0 ? (g === 'leve' ? 'Acompanhar a lesão.' : 'Mais prednisona por 5 dias. O soro funciona menos depois de 36 horas.') : 'Analgesia em todos os casos.'}</span></div>
        </div>
      ) : null}
      {tipo === 0 && g && g !== 'leve' ? (
        <>
          <Opcoes titulo="Paciente" opcoes={['Adulto', 'Criança']} valor={crianca} onChange={setCrianca} />
          {crianca === 1 ? <Campo rotulo="Peso da criança" valor={peso} onChange={setPeso} unidade="kg" /> : null}
          {crianca !== null && pred !== null ? (
            <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
              <div className="resultado-rotulo">Prednisona {pred} mg/dia por 5 dias</div>
              <div style={ESTILO_LINHAS}><span>Adulto 40 mg/dia; criança 1 mg/kg/dia.</span></div>
            </div>
          ) : null}
        </>
      ) : null}
      {tipo === 1 ? (
        <ul>
          <li>Dor: infiltração de lidocaína 2% sem vasoconstritor no local ou troncular; se a dor voltar, repetir, em geral a cada 60 minutos.</li>
          <li>Sem resposta: meperidina 50 a 100 mg IM no adulto ou 1 mg/kg IM na criança.</li>
        </ul>
      ) : null}
      <ul>
        <li>Viúva-negra (Latrodectus): tratamento de suporte. Compressa de gelo e depois morna; diazepam 5 a 10 mg IV no adulto (1 a 2 mg na criança) de 4/4h; gluconato de cálcio 10% 10 a 20 mL IV lento (criança 1 mg/kg) de 4/4h; clorpromazina 25 a 50 mg IV de 8/8h (criança 0,55 mg/kg); analgésico. Observar ao menos 24 horas.</li>
        <li>Dúvidas: Disque-Intoxicação 0800 722 6001 (liga para o CIATox da região).</li>
      </ul>
      <Fonte id="ms-aranhas-site" />
      <Fonte id="gvs-araneismo" />
      <Fonte id="conitec-agrotoxicos-cap3-glifosato" />
    </>
  )
}

function Pneumotorax() {
  const [pulmao, setPulmao] = useState('')
  const [hemi, setHemi] = useState('')
  const t = tamanhoPneumotorax(num(pulmao), num(hemi))
  return (
    <>
      <h2 className="titulo-secao">Pneumotórax</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Hipertensivo (suspeitar em hipotensão súbita no paciente em ventilação mecânica): descompressão imediata com cateter 14 ou 16 G no 2º espaço intercostal, linha hemiclavicular, sem esperar radiografia; depois drenagem.</div></div>
      <div className="rotulo">Tamanho na radiografia</div>
      <Campo rotulo="Largura do pulmão" valor={pulmao} onChange={setPulmao} unidade="cm" />
      <Campo rotulo="Largura do hemitórax" valor={hemi} onChange={setHemi} unidade="cm" />
      {t !== null ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Pneumotórax de cerca de {fmt(t)}%</div>
          <div style={ESTILO_LINHAS}><span>1 − (pulmão³ ÷ hemitórax³). Aderências tornam a conta pouco confiável.</span></div>
        </div>
      ) : null}
      <div className="rotulo">Conduta</div>
      <ul>
        <li>Primário sem sintomas e estável: observar, qualquer que seja o tamanho. Radiografia em cerca de 4 horas e depois semanal até resolver.</li>
        <li>Primário com sintomas: aspiração com cateter de 7 a 9 Fr no 2º espaço intercostal; retirar até cerca de 4 L. Reexpandiu: tirar o cateter ou deixar com válvula de Heimlich. Não reexpandiu: dreno e internação.</li>
        <li>Secundário (com doença pulmonar) e traumático: dreno de pequeno calibre (menos de 14 Fr) e internação.</li>
        <li>Oxigênio não é rotina no primário sem hipoxemia.</li>
        <li>Prevenir recorrência (de preferência videotoracoscopia): após o 2º episódio primário, no secundário, após hipertensivo ou em pilotos e mergulhadores. Parar de fumar.</li>
      </ul>
      <Fonte id="msd-pneumotorax" />
    </>
  )
}

function Epistaxe() {
  return (
    <>
      <h2 className="titulo-secao">Epistaxe</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Sinais de alerta: hipovolemia ou choque, uso de anticoagulante, sinais de distúrbio de coagulação, sangramento que não cede à compressão nem ao vasoconstritor, recorrências sem causa aparente.</div></div>
      <div className="rotulo">Anterior (a maioria, área de Kiesselbach)</div>
      <ul>
        <li>Paciente sentado, se possível; comprimir as asas do nariz por 10 minutos sem soltar. Se falhar, clipe nasal.</li>
        <li>Não parou: algodão com vasoconstritor tópico (oximetazolina) e anestésico local; depois cauterização química (nitrato de prata) ou elétrica de um ponto visível. Evitar cauterização agressiva ou dos dois lados do septo (risco de perfuração).</li>
        <li>Ainda sangrando ou sem ponto visível: tampão expansível ou balão nasal; gaze com vaselina como último recurso.</li>
      </ul>
      <div className="rotulo">Posterior (sangue na orofaringe sem fonte anterior)</div>
      <ul>
        <li>Balão comercial ou tamponamento posterior com gaze; sedação e analgesia IV podem ser necessárias; internação obrigatória.</li>
        <li>Sem controle: ligadura arterial endoscópica (esfenopalatina) ou embolização.</li>
      </ul>
      <ul>
        <li>Perguntar por AAS, anti-inflamatório e anticoagulante; tratar distúrbio de coagulação; transfundir conforme hemoglobina, sintomas e sinais vitais.</li>
        <li>Hemograma e coagulograma se sangramento grave ou recorrente com sinais de distúrbio hemorrágico.</li>
      </ul>
      <Fonte id="msd-epistaxe" />
      <Fonte id="msd-epistaxe-cauterizacao" />
    </>
  )
}

function Hemocomponentes() {
  const [paciente, setPaciente] = useState<number | null>(null)
  const [peso, setPeso] = useState('')
  const d = paciente === null ? null : doseHemocomponentes(num(peso), paciente === 1)
  return (
    <>
      <h2 className="titulo-secao">Hemocomponentes</h2>
      <div className="rotulo">Adulto: concentrado de hemácias</div>
      <ul>
        <li>Alvo de cerca de 7 g/dL no estável; cerca de 8 em situações específicas, avaliadas caso a caso. Sintomas de hipóxia tecidual (confusão, hipotensão, dispneia em repouso, dor torácica) pesam na decisão.</li>
        <li>Sem sangramento agudo grave: 1 unidade por vez e reavaliar. Cada unidade sobe cerca de 1 g/dL de Hb e 3% de hematócrito. Correr em 1 a 2 horas, nunca mais de 4.</li>
      </ul>
      <div className="rotulo">Adulto: plaquetas profiláticas</div>
      <ul>
        <li>10.000 ou menos no estável; 20.000 ou menos com febre, sepse, mucosite, hemodiálise ou coagulopatia; 50.000 ou menos com anticoagulação plena.</li>
        <li>Procedimentos: cateter central 10.000 a 30.000; punção lombar diagnóstica 20.000 (transfundir entre 20.000 e 50.000); peridural 80.000; cirurgia grande 50.000; cirurgia do neuroeixo 100.000.</li>
        <li>Dose: 1 pool ou 1 aférese, sobe cerca de 30.000.</li>
      </ul>
      <div className="rotulo">Adulto: plasma e crioprecipitado</div>
      <ul>
        <li>Plasma: sangramento crítico ou procedimento de alto risco com TP ou TTPa 1,5 vez o normal. Não serve para expandir volume nem repor albumina.</li>
        <li>Crioprecipitado: fibrinogênio abaixo de 100 mg/dL com outros fatores de risco; no sangramento grave, abaixo de 150 (abaixo de 200 no pós-parto). Sobe 60 a 100 mg/dL.</li>
        <li>Choque hemorrágico: seguir o protocolo de transfusão maciça.</li>
      </ul>
      <Opcoes titulo="Calcular dose para" opcoes={['Adulto', 'Criança']} valor={paciente} onChange={setPaciente} />
      {paciente !== null ? <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" /> : null}
      {d ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div style={ESTILO_LINHAS}>
            {d.crianca ? (
              <>
                <span>Hemácias: {d.hemaciasMl.min} a {d.hemaciasMl.max} mL (10 a 15 mL/kg; máximo 1 unidade), em 2 a 4 horas.</span>
                <span>Plaquetas: {d.plaquetasMl.min} a {d.plaquetasMl.max} mL (5 a 10 mL/kg; máximo {d.plaquetasMaxUnidade === 1 ? '1 unidade' : 'meia unidade'}).</span>
                <span>Plasma: {d.plasmaMl.min} a {d.plasmaMl.max} mL (10 a 15 mL/kg); {d.plasmaSangramentoMl} mL se sangramento (20 mL/kg; máximo 1.000 mL).</span>
              </>
            ) : (
              <span>Plasma: {d.plasmaMl.min} a {d.plasmaMl.max} mL (15 a 20 mL/kg), em 30 minutos a 4 horas.</span>
            )}
            <span>Crioprecipitado: {d.crio.unidades ? `${d.crio.unidades.min === d.crio.unidades.max ? d.crio.unidades.min : `${d.crio.unidades.min} a ${d.crio.unidades.max}`} unidade${d.crio.unidades.max > 1 ? 's' : ''} (1 a 2 a cada 10 kg)` : `${d.crio.ml?.min} a ${d.crio.ml?.max} mL (5 a 10 mL/kg)`}.</span>
          </div>
        </div>
      ) : null}
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/plantao/reacao-transfusional" className="botao-link">Reação durante a transfusão →</Link>
        <Link to="/plantao/transfusao-macica" className="botao-link">Transfusão maciça →</Link>
      </div>
      <Fonte id="hc-ufmg-hemocomponentes-2026" />
      <Fonte id="hc-ufmg-hemocomponentes-pediatria" />
      <Fonte id="hc-ufmg-hemocomponentes-emergencia" />
    </>
  )
}

function OtiteMediaAguda() {
  const [peso, setPeso] = useState('')
  const [dose, setDose] = useState<number | null>(null)
  const p = num(peso)
  const am = dose === null ? null : amoxicilinaOma(p, dose === 1)
  const alt = alternativasOma(p)
  return (
    <>
      <h2 className="titulo-secao">Otite média aguda (criança)</h2>
      <ul>
        <li>Diagnóstico pela otoscopia: abaulamento da membrana timpânica é o sinal mais forte; otorreia recente sem otite externa também vale. Hiperemia sozinha não fecha diagnóstico.</li>
        <li>Antibiótico já: menor de 6 meses com abaulamento; abaulamento com dor importante e febre acima de 39 °C; abaulamento bilateral abaixo de 2 anos; otorreia mucopurulenta recente.</li>
        <li>Abaulamento unilateral, sobretudo acima de 2 anos e sem sinal de gravidade: pode observar 48 horas com analgésico e antitérmico, ou deixar a receita para começar se não melhorar.</li>
        <li>Sinais de gravidade: dor intensa que não cede com analgésico, dor por mais de 48 horas, febre de 39 °C ou mais, otorreia recente, toxemia ou prostração.</li>
      </ul>
      <Campo rotulo="Peso da criança" valor={peso} onChange={setPeso} unidade="kg" />
      <Opcoes titulo="Dose de amoxicilina" opcoes={['Usual: 40 a 50 mg/kg/dia (SBP)', 'Alta: 80 a 90 mg/kg/dia (Einstein 2025)']} valor={dose} onChange={setDose} />
      {am ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Amoxicilina {am.doseMin === am.doseMax ? am.doseMin : `${am.doseMin} a ${am.doseMax}`} mg VO de {am.intervaloH}/{am.intervaloH}h</div>
          <div style={ESTILO_LINHAS}>
            <span>{am.diaMin === am.diaMax ? am.diaMin : `${am.diaMin} a ${am.diaMax}`} mg/dia{am.noTeto ? ` (limitado ao máximo de ${dose === 1 ? '4 g' : '1,5 g'}/dia)` : ''}.</span>
            <span>Suspensão 250 mg/5 mL: {am.mlMin === am.mlMax ? fmt(am.mlMin) : `${fmt(am.mlMin)} a ${fmt(am.mlMax)}`} mL por dose.</span>
            <span>10 dias abaixo de 2 anos ou com sinal de gravidade; 7 dias acima de 2 anos sem gravidade.</span>
          </div>
        </div>
      ) : null}
      {alt ? (
        <>
          <div className="rotulo">Alternativas</div>
          <ul>
            <li>Amoxicilina-clavulanato na mesma dose de amoxicilina: falha, amoxicilina nos últimos 30 dias ou conjuntivite purulenta.</li>
            <li>Alergia leve, não IgE, à penicilina: axetilcefuroxima {alt.cefuroximaDose} mg VO de 12/12h (30 mg/kg/dia, máximo 1 g/dia).</li>
            <li>Falha ou recusa da via oral: ceftriaxona {alt.ceftriaxona} mg IM ou IV 1 vez ao dia por 3 dias (50 mg/kg/dia, máximo 1 g).</li>
            <li>Anafilaxia a betalactâmico (última opção): azitromicina {alt.azitroD1} mg no 1º dia e {alt.azitroD2a5} mg/dia do 2º ao 5º.</li>
          </ul>
        </>
      ) : null}
      <ul>
        <li>Reavaliar em 48 a 72 horas. Sem melhora: amoxicilina-clavulanato ou ceftriaxona.</li>
        <li>Analgesia com dipirona, paracetamol ou ibuprofeno. Evitar gotas otológicas se houver suspeita de perfuração.</li>
        <li>Suspeita de complicação (mastoidite, meningite, abscesso cerebral, labirintite, paralisia facial): otorrino com urgência; internar mastoidite, meningite e abscesso.</li>
      </ul>
      <Fonte id="einstein-oma-2025" />
      <Fonte id="sbp-oma-2023" />
      <Fonte id="usp-protocolo-otites" />
    </>
  )
}

const ESQUEMA_EPIDIDIMITE = [
  { dose: 'Ceftriaxona 500 mg IM dose única + doxiciclina 100 mg VO de 12/12h por 14 dias', nota: 'Testar para outras IST e tratar as parcerias. Encaminhar à APS.' },
  { dose: 'Ceftriaxona 500 mg a 1 g IM dose única + levofloxacino 500 mg VO 1 vez ao dia por 10 a 14 dias', nota: 'O levofloxacino cobre clamídia e entéricos; a ceftriaxona cobre o gonococo. Tratar as parcerias.' },
  { dose: 'Levofloxacino 500 mg VO 1 vez ao dia por 10 a 14 dias', nota: 'Colher urocultura. Se não der para afastar gonorreia, somar ceftriaxona em dose única (o Manual MSD já associa de rotina).' },
]

function Orquiepididimite() {
  const [perfil, setPerfil] = useState<number | null>(null)
  return (
    <>
      <h2 className="titulo-secao">Orquiepididimite</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Antes de tudo, afastar torção testicular: dor súbita, testículo contralateral horizontalizado (sinal de Angel), reflexo cremastérico ausente. Se a dor não estiver claramente restrita ao epidídimo, sobretudo abaixo de 30 anos, Doppler imediato. <Link className="botao-link" to="/plantao/torcao-testicular">Abrir torção testicular</Link></div></div>
      <ul>
        <li>Orquiepididimite: dor de início gradual, sintomas urinários, sinal de Prehn positivo (alívio ao elevar o testículo) e reflexo cremastérico presente.</li>
        <li>Abaixo de 35 anos predominam gonococo e clamídia; acima de 35, bacilos gram-negativos, em geral com alteração urológica, sonda ou procedimento recente.</li>
      </ul>
      <Opcoes titulo="Origem provável" opcoes={['IST: adulto jovem sexualmente ativo', 'IST e entérica: sexo anal insertivo', 'Só entérica: acima de 35 anos sem risco de IST, sonda ou procedimento urológico']} valor={perfil} onChange={setPerfil} />
      {perfil !== null ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{ESQUEMA_EPIDIDIMITE[perfil].dose}</div>
          <div style={ESTILO_LINHAS}><span>{ESQUEMA_EPIDIDIMITE[perfil].nota}</span></div>
        </div>
      ) : null}
      <ul>
        <li>Suporte: repouso relativo, elevação do escroto (suspensório ou cueca justa), gelo e anti-inflamatório.</li>
        <li>Suspeita de sepse: antibiótico IV (cefalosporina de 3ª geração, como ceftriaxona) até saber o agente.</li>
        <li>Abscesso ou piocele: drenagem cirúrgica.</li>
        <li>Criança sem atividade sexual: em geral viral, só sintomáticos.</li>
      </ul>
      <Fonte id="curitiba-escroto-agudo-2022" />
      <Fonte id="einstein-orquiepididimite" />
      <Fonte id="msd-epididimite" />
    </>
  )
}

function CalazioHordeolo() {
  return (
    <>
      <h2 className="titulo-secao">Calázio e hordéolo (terçol)</h2>
      <ul>
        <li>Os dois começam com pálpebra vermelha, inchada e dolorida. Depois de 1 a 2 dias o hordéolo fica dolorido na borda da pálpebra; o calázio vira um nódulo endurecido no meio da pálpebra. Nos 2 primeiros dias podem ser indistinguíveis.</li>
        <li>Calázio: obstrução não infecciosa da glândula meibomiana. Hordéolo: em geral infeccioso.</li>
      </ul>
      <div className="rotulo">Tratamento</div>
      <ul>
        <li>Compressas mornas por 5 a 10 minutos, 2 ou 3 vezes ao dia. Os dois tendem a melhorar sozinhos.</li>
        <li>Hordéolo externo que não cede: incisão com lâmina de ponta fina.</li>
        <li>Hordéolo interno: antibiótico oral e, se preciso, incisão e drenagem. Antibiótico tópico costuma não funcionar.</li>
        <li>Com celulite pré-septal: antibiótico sistêmico.</li>
        <li>Calázio grande, incômodo ou que persiste por semanas apesar das compressas: incisão e curetagem ou corticoide intralesional (triancinolona).</li>
        <li>Calázio crônico que não responde: biópsia para afastar tumor de pálpebra.</li>
      </ul>
      <Fonte id="msd-calazio" />
    </>
  )
}

function QueimaduraSolar() {
  return (
    <>
      <h2 className="titulo-secao">Queimadura solar</h2>
      <ul>
        <li>Surge 1 a 24 horas após a exposição, com pico em geral entre 12 e 24 horas (até 72 nas graves). Vai de eritema com descamação até dor, edema e bolhas.</li>
        <li>Área extensa pode dar febre, calafrios, fraqueza e até choque, como numa queimadura térmica.</li>
      </ul>
      <div className="rotulo">Tratamento</div>
      <ul>
        <li>Compressas frias e anti-inflamatório não esteroide por via oral.</li>
        <li>Aloe vera ou outras loções à base de água. Evitar produtos com vaselina nas queimaduras graves.</li>
        <li>Corticoide tópico não mostrou benefício claro.</li>
        <li>Benzocaína ou difenidramina tópicas: pouco e só em pele íntegra, pelo risco de dermatite de contato.</li>
        <li>Áreas com bolhas: tratar como queimadura de espessura parcial, com curativo estéril e sulfadiazina de prata.</li>
      </ul>
      <div className="rotulo">Prevenção</div>
      <ul>
        <li>Evitar o sol do meio do dia; roupas que cubram, chapéu, óculos escuros e protetor solar.</li>
        <li>A pele recém-descamada fica muito sensível ao sol por semanas.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}><Link to="/plantao/queimadura" className="botao-link">Queimadura por fogo, líquido quente, choque ou produto →</Link></div>
      <Fonte id="msd-queimadura-solar" />
    </>
  )
}

const SNOOP_ITENS = [
  'Sistêmico: toxemia, rigidez de nuca, rash, câncer, HIV ou imunossupressão',
  'Neurológico: déficit focal, edema de papila ou convulsão',
  'Início depois dos 50 anos',
  'Início súbito ("a pior dor da vida") ou primeira cefaleia',
  'Mudança de padrão, piora progressiva ou refratariedade',
]

function EnxaquecaPs() {
  const [alertas, alternar] = useConjunto()
  const [peso, setPeso] = useState('')
  const c = clorpromazinaEnxaqueca(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Crise de enxaqueca no PS</h2>
      <div className="rotulo">Sinais de cefaleia secundária (SNOOP)</div>
      <Checklist itens={SNOOP_ITENS} marcados={alertas} alternar={alternar} />
      {alertas.size > 0 ? (
        <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Sinal de alerta presente: investigar cefaleia secundária antes de tratar como enxaqueca.</div></div>
      ) : null}
      <div className="rotulo">Crise com menos de 72 horas</div>
      <ul>
        <li>Leito em ambiente escuro e silencioso. Se vômitos: dimenidrato 30 mg IV em 100 mL de SF 0,9% ou 50 mg IM. Desidratado: SF 0,9% IV.</li>
        <li>Dipirona 1 g IV e cetoprofeno 100 mg IV (em 100 mL de SF) ou IM.</li>
        <li>Sem melhora em 1 hora: sumatriptano 6 mg SC, repetindo em 2 horas se preciso (bula: intervalo mínimo de 1 hora e máximo de 12 mg em 24 horas). Nunca IV.</li>
        <li>Opioide não é indicado na crise de enxaqueca.</li>
        <li>Alternativa (Einstein): dipirona 1 g + metoclopramida 10 mg (ou ondansetrona 8 mg) + dexametasona 10 mg; refratário em 1 hora, droperidol 2,5 mg IV ou clorpromazina 25 mg IM. Hidratar antes das drogas que baixam a pressão. O HCor reserva a dexametasona para dor há mais de 48 horas.</li>
      </ul>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Sumatriptano é contraindicado em doença coronariana, angina, IAM prévio, AVC ou AIT, doença vascular periférica, hipertensão não controlada, enxaqueca hemiplégica ou basilar, uso de ergotamina ou IMAO e insuficiência hepática grave.</div></div>
      <div className="rotulo">Estado migranoso (mais de 72 horas)</div>
      <ul>
        <li>SF 0,9% 500 mL aberto, o esquema acima e dexametasona 10 mg IV lenta.</li>
        <li>Sem melhora: clorpromazina IM; repetir em 1 hora se a dor persistir, até 3 doses. Sem resposta, regular para hospital com neurologia.</li>
      </ul>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {c ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Clorpromazina {fmt(c.mgMin)} a {fmt(c.mgMax)} mg IM</div>
          <div style={ESTILO_LINHAS}>
            <span>0,1 a 0,25 mg/kg; ampola de 25 mg/5 mL: {fmt(c.mlMin)} a {fmt(c.mlMax)} mL.</span>
            <span>Não repetir se houver hipotensão ou sinal extrapiramidal; orientar a não levantar de repente.</span>
          </div>
        </div>
      ) : null}
      <Fonte id="abn-sbce-cefaleia-urgencia" />
      <Fonte id="einstein-enxaqueca" />
      <Fonte id="hcor-cefaleia-ps-2021" />
      <Fonte id="bula-sumatriptano" />
    </>
  )
}

const LOMBALGIA_GRAVIDADE = [
  'Anestesia em sela, retenção ou incontinência urinária ou fecal',
  'Déficit motor progressivo',
  'Hipotensão, massa abdominal pulsátil, sopro abdominal ou pulsos fracos nas pernas (aneurisma roto?)',
]
const LOMBALGIA_ALERTA = [
  'Primeiro episódio antes dos 20 ou depois dos 50 anos',
  'Câncer atual ou prévio, ou suspeita',
  'Perda de peso sem explicação, febre ou sudorese noturna',
  'Trauma importante ou osteoporose',
  'Uso prolongado de corticoide ou imunossupressão',
  'Dor noturna, em repouso ou refratária',
]

function Lombalgia() {
  const [grav, alternarGrav] = useConjunto()
  const [alerta, alternarAlerta] = useConjunto()
  const nivel = grav.size > 0 ? 'grave' : alerta.size > 0 ? 'alerta' : 'simples'
  return (
    <>
      <h2 className="titulo-secao">Lombalgia aguda</h2>
      <div className="rotulo">Sinais de gravidade</div>
      <Checklist itens={LOMBALGIA_GRAVIDADE} marcados={grav} alternar={alternarGrav} />
      <div className="rotulo">Sinais de alerta</div>
      <Checklist itens={LOMBALGIA_ALERTA} marcados={alerta} alternar={alternarAlerta} />
      <div className={`resultado ${nivel === 'grave' ? 'r-alto' : nivel === 'alerta' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{nivel === 'grave' ? 'Emergência' : nivel === 'alerta' ? 'Investigar' : 'Lombalgia inespecífica provável'}</div>
        <div style={ESTILO_LINHAS}>
          <span>{nivel === 'grave' ? 'Cauda equina: ressonância urgente e cirurgia. Suspeita de aneurisma roto: protocolo de choque.' : nivel === 'alerta' ? 'Radiografia de coluna lombossacra AP e perfil na UPA; ressonância quando a suspeita é neural ou de partes moles. Encaminhar a tempo.' : 'Sem imagem de rotina. Reavaliar e pensar em imagem só após 6 a 8 semanas sem melhora ou se surgir sinal de alerta.'}</span>
        </div>
      </div>
      <div className="rotulo">Tratamento</div>
      <ul>
        <li>Mobilização precoce e autocuidado; fisioterapia se preciso.</li>
        <li>Dor leve: sem medicação obrigatória. Moderada: dipirona ou paracetamol; anti-inflamatório pelo menor tempo possível, com cuidado em gastrite, doença renal e hipertensão.</li>
        <li>Na UPA: dipirona IV ou IM, cetoprofeno IM e dexametasona; se não ceder, tramadol IV e diazepam 5 mg VO; depois morfina.</li>
        <li>Em casa: paracetamol, dipirona, ibuprofeno 600 mg ou prednisona 20 mg. Opioide fraco (codeína) por pouco tempo só se refratária, com laxante. Radiculopatia: gabapentina, na APS.</li>
        <li>Duração: aguda até 6 semanas, subaguda de 6 a 12, crônica acima de 12.</li>
      </ul>
      <Fonte id="sbn-lombalgia-2025" />
      <Fonte id="curitiba-lombalgia-2022" />
    </>
  )
}

function CrisePanico() {
  return (
    <>
      <h2 className="titulo-secao">Crise de pânico</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Pânico é diagnóstico de exclusão. Instabilidade (hipotensão, hipóxia, déficit focal, febre alta, dor torácica típica): tratar como emergência clínica.</div></div>
      <ul>
        <li>Afastar: síndrome coronariana aguda, arritmia, hipertireoidismo, asma ou DPOC, epilepsia, vertigem, AVC ou AIT, intoxicação por estimulantes (cocaína, anfetamina, cafeína) e abstinência de álcool ou benzodiazepínico.</li>
        <li>Juízo preservado e sem delírio, embora o paciente possa sentir que vai morrer.</li>
      </ul>
      <div className="rotulo">Na crise</div>
      <ul>
        <li>Acolher e orientar respiração lenta.</li>
        <li>Crise muito intensa ou prolongada: diazepam 10 mg VO (2 comprimidos de 5 mg). Nas outras, não precisa de remédio.</li>
        <li>Observar até melhorar e encaminhar à APS.</li>
      </ul>
      <div className="rotulo">Depois</div>
      <ul>
        <li>Crise isolada pode não precisar de tratamento.</li>
        <li>Transtorno de pânico: antidepressivo (ISRS ou IRSN de preferência) e terapia cognitivo-comportamental. Benzodiazepínico age mais rápido, mas causa dependência, sonolência e problemas de memória; pode cobrir o início e ser retirado aos poucos.</li>
      </ul>
      <Fonte id="curitiba-emergencias-psiquiatricas-2022" />
      <Fonte id="msd-panico" />
      <Fonte id="ms-linha-ansiedade-crise" />
      <Fonte id="ms-linha-ansiedade" />
      <Fonte id="einstein-crise-panico" />
    </>
  )
}

function Acatisia() {
  return (
    <>
      <h2 className="titulo-secao">Acatisia</h2>
      <ul>
        <li>Inquietação subjetiva e motora, efeito adverso agudo sobretudo de antipsicóticos.</li>
        <li>Primeiro passo: rever o remédio causador (suspender, baixar a dose ou trocar por um com menos efeito extrapiramidal).</li>
      </ul>
      <div className="rotulo">Tratamento</div>
      <ul>
        <li>Primeira escolha: propranolol VO, 20 a 120 mg/dia; doses abaixo de 60 mg/dia funcionaram pior nos estudos. Respeitar as contraindicações da bula do betabloqueador.</li>
        <li>Sem resposta: benzodiazepínico, como clonazepam 0,5 a 2,5 mg/dia ou lorazepam 2 mg, sozinho ou associado.</li>
        <li>Anticolinérgicos (biperideno) funcionam menos na acatisia.</li>
      </ul>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Outros sintomas extrapiramidais (protocolo de Curitiba): biperideno injetável 3 a 5 mg, até de 6/6h.</div></div>
      <Fonte id="rbp-acatisia-2001" />
      <Fonte id="msd-efeitos-antipsicoticos" />
      <Fonte id="curitiba-emergencias-psiquiatricas-2022" />
    </>
  )
}

function CadPediatrica() {
  const [peso, setPeso] = useState('')
  const [ph, setPh] = useState('')
  const [hco3, setHco3] = useState('')
  const [k, setK] = useState('')
  const [bolus, setBolus] = useState('')
  const g = gravidadeCadPediatrica(num(ph), num(hco3))
  const pl = g ? planoCadPediatrica(num(peso), g, numMilhar(bolus)) : null
  const pk = potassioCadPediatrica(num(k))
  return (
    <>
      <h2 className="titulo-secao">CAD na criança</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Diagnóstico: glicemia acima de 200, pH abaixo de 7,3 e/ou bicarbonato abaixo de 18, com cetonemia e cetonúria. Vigiar edema cerebral: cefaleia, queda da FC, alteração de consciência, PA subindo, vômitos, convulsão.</div></div>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      <Campo rotulo="pH" valor={ph} onChange={setPh} unidade="" />
      <Campo rotulo="Bicarbonato" valor={hco3} onChange={setHco3} unidade="mEq/L" />
      <Campo rotulo="Potássio" valor={k} onChange={setK} unidade="mEq/L" />
      <Campo rotulo="Bolus já feito (opcional)" valor={bolus} onChange={setBolus} unidade="mL" />
      {g ? (
        <div className={`resultado ${g === 'grave' ? 'r-alto' : g === 'moderada' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">CAD {g}</div>
          {pl ? (
            <div style={ESTILO_LINHAS}>
              <span>1ª fase: SF 0,9% {pl.bolusMin} a {pl.bolusMax} mL (10 a 20 mL/kg) em 30 a 60 minutos; no choque, até 2 ou 3 vezes.</span>
              <span>Déficit estimado: {pl.deficitMin === pl.deficitMax ? pl.deficitMin : `${pl.deficitMin} a ${pl.deficitMax}`} mL ({DEFICIT_CAD_PED[g][0] === DEFICIT_CAD_PED[g][1] ? `até ${DEFICIT_CAD_PED[g][0]}` : `${DEFICIT_CAD_PED[g][0]} a ${DEFICIT_CAD_PED[g][1]}`}%); manutenção: {pl.manutencao24h} mL/24h.</span>
              <span>2ª fase: {pl.fase2MlHMin === pl.fase2MlHMax ? pl.fase2MlHMin : `${pl.fase2MlHMin} a ${pl.fase2MlHMax}`} mL/h por 23 horas (já descontado o bolus de {pl.bolusUsado} mL). Teto sugerido: 4 L/m²/24h.</span>
              <span>Insulina regular IV 1 hora após iniciar o soro: {fmt(pl.insulinaUhMin)} a {fmt(pl.insulinaUhMax)} U/h (0,05 a 0,1 U/kg/h) = {fmt(pl.insulinaMlhMin)} a {fmt(pl.insulinaMlhMax)} mL/h de 25 U em 250 mL de SF.</span>
            </div>
          ) : null}
        </div>
      ) : null}
      {pk ? (
        <div className={`resultado ${pk.adiarInsulina || pk.conduta === 'aguardar' ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{pk.conduta === 'aguardar' ? 'Potássio acima de 5,5: aguardar para repor' : `Potássio no soro: ${pk.meqL} mEq/L`}</div>
          <div style={ESTILO_LINHAS}>
            <span>{pk.adiarInsulina ? 'K abaixo de 3,0: adiar a insulina até passar de 3,0.' : pk.conduta === 'aguardar' ? 'Também não repor com oligoanúria. Dosar K de 2/2h.' : 'Dosar K de 2/2h.'}</span>
            {pl ? <span>Velocidade máxima: {fmt(pl.kMaxMeqH)} mEq/h (0,5 mEq/kg/h).</span> : null}
          </div>
        </div>
      ) : null}
      <ul>
        <li>Alvo de glicemia 150 a 250. Ao chegar em 250 a 300, acrescentar glicose (SG 5% ou 10%, VIG 2 a 3,5 mg/kg/min). Se a glicemia cair e a acidose persistir, VIG de pelo menos 5.</li>
        <li>Queda de glicemia acima de 90 mg/dL por hora: insulina para 0,05 U/kg/h ou menos.</li>
        <li>Bicarbonato quase nunca; fosfato só na CAD grave com fósforo abaixo de 1 mg/dL.</li>
        <li>Saída: pH acima de 7,30, bicarbonato acima de 18, anion gap 10 a 14 e aceitando dieta. Insulina regular SC 0,1 U/kg 1 hora antes de desligar a bomba.</li>
      </ul>
      {pl ? (
        <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Edema cerebral: manitol 20% {fmt(pl.manitolMlMin)} a {fmt(pl.manitolMlMax)} mL ({fmt(pl.manitolGMin)} a {fmt(pl.manitolGMax)} g, 0,5 a 1 g/kg) em 10 a 15 minutos, repetível após 30 minutos; ou salina 3% {fmt(pl.salina3MlMin)} a {fmt(pl.salina3MlMax)} mL em 30 minutos. Reduzir o soro em 1/3, cabeceira elevada, evitar hiperventilação agressiva.</div></div>
      ) : null}
      <Fonte id="hc-uftm-cad-pediatrica-2024" />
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
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Hipotensão ou choque: não esperar escore. Ecocardiograma à beira do leito, heparina não fracionada e avaliar trombólise.</div></div>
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
        <div><b>Alto risco</b> (hipotensão sustentada): trombólise, alteplase 100 mg EV em 2 h (10 mg em bolus + 90 mg). Abaixo de 65 kg: 1,5 mg/kg, com 10% em bolus.</div>
        <div><b>Intermediário-alto</b> (VD disfuncionante + troponina ou BNP): internar e monitorizar; não trombolisar de rotina.</div>
        <div><b>Estável:</b> rivaroxabana 15 mg 12/12h por 21 dias e depois 20 mg/dia, ou apixabana 10 mg 12/12h por 7 dias e depois 5 mg 12/12h. Baixo risco com suporte: tratar em casa.</div>
        <div>Sem DOAC na síndrome antifosfolípide, gestação, amamentação ou ClCr ≤30 (exceto apixabana).</div>
      </section>
      <div className="cartao" style={{ fontSize: 'var(--fs-sm)', lineHeight: 1.45, gap: 8 }}>
        <Link to="/doencas/tromboembolismo-pulmonar" className="botao-link">Resumo completo de TEP →</Link>
        <Fonte id="imip-tep-2025" />
        <Fonte id="ufc-tep-2017" />
        <Fonte id="sbpt-tep-2025" />
      </div>
    </>
  )
}

const CORES_GRAU = { compensado: 'r-baixo', leve: 'r-intermediario', moderado: 'r-alto', grave: 'r-alto' } as const

function HemorragiaPosParto() {
  const [perda, setPerda] = useState('')
  const [fc, setFc] = useState('')
  const [pas, setPas] = useState('')
  const [pad, setPad] = useState('')
  const [marc, alternar] = useConjunto()
  const c = choqueObstetrico(num(fc), num(pas))
  const anormal = (num(fc) ?? 0) > 100 || (c?.indice ?? 0) > 1 || (num(pas) ?? 999) < 100 || (num(pad) ?? 999) < 60
  const criterio = criterioHpp(numMilhar(perda), anormal)
  return (
    <>
      <h2 className="titulo-secao">Hemorragia pós-parto</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Chame ajuda e marque a hora. Meta: controlar o sangramento em até 1 hora (hora de ouro). As medidas são feitas juntas, não uma depois da outra.</div></div>
      <div className="grade-2">
        <Campo rotulo="Perda medida" valor={perda} onChange={setPerda} unidade="mL" />
        <Campo rotulo="Pulso" valor={fc} onChange={setFc} unidade="bpm" />
        <Campo rotulo="PA sistólica" valor={pas} onChange={setPas} unidade="mmHg" />
        <Campo rotulo="PA diastólica" valor={pad} onChange={setPad} unidade="mmHg" />
      </div>
      {criterio !== null ? (
        <div className={`resultado ${criterio ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{criterio ? 'É hemorragia pós-parto: tratar agora' : 'Ainda sem critério: continuar medindo a perda'}</div>
          <div style={ESTILO_LINHAS}><span>Critério: 500 mL ou mais, ou 300 mL ou mais com um sinal anormal (pulso acima de 100, índice de choque acima de 1, PAS abaixo de 100 ou PAD abaixo de 60), em 24 horas.</span></div>
        </div>
      ) : null}
      {c ? (
        <div className={`resultado ${CORES_GRAU[c.grau]}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Índice de choque {fmt(c.indice, 2)}: choque {c.grau}</div>
          <div style={ESTILO_LINHAS}>
            <span>{c.grau === 'grave' ? 'Ativar o protocolo de transfusão maciça.' : c.grau === 'moderado' ? 'Em geral precisa de transfusão: pedir 2 concentrados de hemácias.' : c.grau === 'leve' ? 'Pode precisar de transfusão: reservar sangue.' : c.alterado ? 'Índice de 0,9 ou mais já é alterado na puérpera: vigiar de perto.' : 'Sem sinal de choque agora. A puérpera compensa bem e piora de repente.'}</span>
            <span>Vale o pior entre índice (pulso ÷ PAS), pulso e pressão.</span>
          </div>
        </div>
      ) : null}
      <div className="rotulo">1. Já, todos ao mesmo tempo</div>
      <ul>
        <li>Massagem uterina bimanual, sem parar, até o útero contrair. Esvaziar a bexiga (sonda).</li>
        <li>Dois acessos calibrosos (14 ou 16), oxigênio 8 a 10 L/min, aquecer, elevar as pernas.</li>
        <li>Hemograma, coagulograma, fibrinogênio e prova cruzada; no grave, lactato e gasometria.</li>
        <li>Procurar a causa (4 Ts, abaixo) enquanto trata.</li>
      </ul>
      <div className="rotulo">2. Remédios</div>
      <Checklist itens={['Hipertensa ou pré-eclâmpsia', 'Usa inibidor de protease (HIV)', 'O sangramento começou há mais de 3 horas']} marcados={marc} alternar={alternar} />
      <ul>
        <li><b>Ocitocina:</b> 5 UI IV em 3 minutos + 20 a 40 UI (4 a 8 ampolas) em 500 mL de SF a 250 mL/h; depois 125 mL/h por 4 horas. Nunca em bolus rápido.</li>
        <li><b>Ácido tranexâmico:</b> {marc.has(2) ? 'depois de 3 horas não há benefício: não usar.' : '1 g IV em 10 minutos, já, junto com a ocitocina, dentro das primeiras 3 horas (cada 15 minutos de atraso tira cerca de 10% do efeito). Repetir 1 g se ainda sangrar após 30 minutos ou se voltar em 24 horas.'}</li>
        <li><b>Metilergometrina:</b> {marc.has(0) || marc.has(1) ? `contraindicada (${marc.has(0) ? 'hipertensão' : 'inibidor de protease'}): pular para o misoprostol.` : '0,2 mg IM, repetir em 20 minutos se preciso; no grave, mais 3 doses de 4/4h. Máximo de 1 mg em 24 horas. Nunca em hipertensa.'}</li>
        <li><b>Misoprostol:</b> 800 mcg via retal (4 comprimidos de 200). Demora 15 a 20 minutos: não esperar por ele.</li>
      </ul>
      <div className="rotulo">3. Não parou</div>
      <ul>
        <li><b>Balão intrauterino:</b> 350 a 500 mL de soro (nunca ar), por até 24 horas, com ocitocina de manutenção, sonda vesical e cefazolina. Não usar com rotura uterina, infecção ou sangramento arterial.</li>
        <li><b>Traje antichoque:</b> se instável, enquanto resolve ou transfere. Não usar com feto vivo viável, cardiopatia grave, edema agudo de pulmão ou lesão acima do diafragma.</li>
        <li><b>Cirurgia:</b> sutura compressiva (B-Lynch, Hayman), ligadura vascular; se falhar, histerectomia sem demora.</li>
      </ul>
      <div className="rotulo">Volume e sangue</div>
      <ul>
        <li>Cristaloide aquecido, reavaliando a cada 500 mL. Passou de 1.500 mL sem resposta: transfundir.</li>
        <li>Metas: Hb acima de 8, plaquetas acima de 50.000, fibrinogênio acima de 200 e RNI até 1,5.</li>
      </ul>
      <div className="rotulo">Os 4 Ts: causa e conduta</div>
      <ul>
        <li><b>Tônus (cerca de 70%):</b> útero mole. É a sequência acima.</li>
        <li><b>Trauma:</b> revisar colo, vagina e períneo e suturar. Rotura uterina: laparotomia. Inversão uterina: recolocar o útero com a mão (manobra de Taxe); se falhar, laparotomia.</li>
        <li><b>Tecido:</b> placenta retida por mais de 30 a 45 minutos: extração manual e curetagem. Se estiver sangrando, não esperar esse tempo. Se não houver plano de clivagem, não insistir: pode ser acretismo.</li>
        <li><b>Trombina:</b> coagulopatia: repor hemocomponentes e fibrinogênio, e tratar a causa.</li>
      </ul>
      <div className="rotulo">Prevenção, em todo parto</div>
      <ul>
        <li>Ocitocina 10 UI IM logo após o nascimento, no parto vaginal e na cesárea.</li>
        <li>Clampear o cordão entre 1 e 3 minutos e fazer tração controlada (só quem é treinado).</li>
        <li>Palpar o útero a cada 15 minutos nas primeiras 2 horas.</li>
      </ul>
      <div className="rotulo">Depois de controlar</div>
      <ul>
        <li>Vigilância rigorosa por pelo menos 24 horas.</li>
      </ul>
      <Fonte id="ms-zero-morte-materna-2017" />
      <Fonte id="fiocruz-hpp-2025" />
      <Fonte id="hcufmg-hpp-2024" />
    </>
  )
}

/** Desenho esquemático: batimento fetal (em cima) e contração (embaixo). */
function DesenhoDesaceleracao({ tipo }: { tipo: 'precoce' | 'tardia' | 'variavel' }) {
  const fcf = {
    precoce: 'M4 22 H46 C58 22 62 44 72 44 C82 44 86 22 98 22 H140',
    tardia: 'M4 22 H72 C84 22 90 44 100 44 C110 44 116 22 128 22 H140',
    variavel: 'M4 22 H40 L44 18 L52 54 L60 18 L64 22 H140',
  }[tipo]
  return (
    <svg viewBox="0 0 144 96" width="100%" style={{ maxWidth: 220 }} role="img" aria-label={`Desaceleração ${tipo === 'variavel' ? 'variável' : tipo}: relação com a contração`}>
      <path d="M72 8 V90" stroke="var(--alerta-icone)" strokeWidth="1" strokeDasharray="3 3" />
      <path d={fcf} fill="none" stroke="var(--vermelho-escuro)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M4 88 H40 C54 88 60 66 72 66 C84 66 90 88 104 88 H140" fill="none" stroke="var(--verde)" strokeWidth="2.5" />
    </svg>
  )
}

function Cardiotocografia() {
  const [fase, setFase] = useState<number | null>(null)
  const [base, setBase] = useState<number | null>(null)
  const [vari, setVari] = useState<number | null>(null)
  const [des, setDes] = useState<number | null>(null)
  const classe = classificarCtg(base, vari, des)
  return (
    <>
      <h2 className="titulo-secao">Cardiotocografia</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Leia sempre na mesma ordem: linha de base, variabilidade, acelerações, desacelerações e contrações. Confira se é o coração do bebê, e não o da mãe.</div></div>
      <Opcoes titulo="Momento" opcoes={['Antes do parto (anteparto)', 'Durante o trabalho de parto (intraparto)']} valor={fase} onChange={setFase} />
      {fase === 0 ? (
        <>
          <div className="rotulo">Anteparto</div>
          <ul>
            <li>Em geral a partir de 32 semanas; nos casos graves, desde 26 a 28.</li>
            <li>Pelo menos 20 minutos, de lado ou semi-sentada. Evitar deitada de costas.</li>
            <li><b>Aceleração:</b> sobe 15 bpm por 15 segundos. Antes de 32 semanas: 10 bpm por 10 segundos.</li>
            <li><b>Reativa:</b> 2 ou mais acelerações em 20 minutos. Bebê bem.</li>
            <li><b>Não reativa:</b> faltam acelerações mesmo após 40 minutos. O bebê pode só estar dormindo: chamar a obstetrícia e completar a avaliação, em geral com perfil biofísico ou Doppler.</li>
          </ul>
        </>
      ) : null}
      {fase === 1 ? (
        <>
          <Opcoes titulo="Linha de base" opcoes={CTG_BASE.map((o) => o.texto)} valor={base} onChange={setBase} />
          <Opcoes titulo="Variabilidade" opcoes={CTG_VARIABILIDADE.map((o) => o.texto)} valor={vari} onChange={setVari} />
          <Opcoes titulo="Desacelerações" opcoes={CTG_DESACELERACAO.map((o) => o.texto)} valor={des} onChange={setDes} />
          {classe ? (
            <div className={`resultado ${classe === 'patologica' ? 'r-alto' : classe === 'suspeita' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
              <div className="resultado-rotulo">{classe === 'patologica' ? 'Patológica' : classe === 'suspeita' ? 'Suspeita' : 'Normal'}</div>
              <div style={ESTILO_LINHAS}><span>{classe === 'patologica' ? 'Alta chance de hipóxia. Reanimação intrauterina já, afastar prolapso de cordão, descolamento de placenta e rotura uterina, e preparar para antecipar o parto.' : classe === 'suspeita' ? 'Corrigir o que for reversível e vigiar mais de perto. Estimular o couro cabeludo do bebê no toque: se não acelerar, pode ser hora de antecipar o parto.' : 'Vigilância de rotina.'}</span></div>
            </div>
          ) : null}
          <div className="rotulo">Reanimação intrauterina</div>
          <ul>
            <li>Suspender a ocitocina e retirar o misoprostol.</li>
            <li>Mudar para decúbito lateral. Se já está, virar para o outro lado.</li>
            <li>Toque vaginal: afastar prolapso de cordão e ver a dilatação.</li>
            <li>Suspender os puxos no período expulsivo.</li>
            <li>Ringer lactato 500 mL só se a mãe estiver hipotensa ou hipovolêmica. Oxigênio só se a mãe tiver hipóxia.</li>
            <li>Taquissistolia (mais de 5 contrações em 10 minutos) que não cede: terbutalina 0,25 mg SC.</li>
          </ul>
        </>
      ) : null}
      <div className="rotulo">Desacelerações: como reconhecer</div>
      <p style={{ fontSize: 'var(--fs-sm)' }}>Linha vermelha: batimento do bebê. Linha verde: contração. Tracejado: pico da contração.</p>
      <section className="cartao" style={{ gap: 6 }}>
        <b>Precoce (DIP I)</b>
        <DesenhoDesaceleracao tipo="precoce" />
        <span style={{ fontSize: 14 }}>Espelho da contração: cai devagar e o ponto mais baixo coincide com o pico. Compressão da cabeça. Não indica hipóxia.</span>
      </section>
      <section className="cartao" style={{ gap: 6 }}>
        <b>Tardia (DIP II)</b>
        <DesenhoDesaceleracao tipo="tardia" />
        <span style={{ fontSize: 14 }}>Começa mais de 20 segundos depois da contração e o ponto mais baixo vem após o pico. Falta de oxigênio pela placenta. Pior se recorrente.</span>
      </section>
      <section className="cartao" style={{ gap: 6 }}>
        <b>Variável (DIP III)</b>
        <DesenhoDesaceleracao tipo="variavel" />
        <span style={{ fontSize: 14 }}>Queda brusca, em V, sem relação fixa com a contração. Compressão do cordão. Preocupa se vira U, perde a variabilidade ou passa de 3 minutos.</span>
      </section>
      <ul>
        <li><b>Prolongada:</b> dura mais de 2 a 3 minutos. Indica hipóxia; acima de 5 minutos já é patológica.</li>
        <li><b>Sinusoidal:</b> onda regular, 5 a 15 bpm, 3 a 5 ciclos por minuto, sem acelerações. Pensar em anemia fetal grave.</li>
        <li><b>Taquicardia:</b> acima de 160 por mais de 10 minutos. Pensar em febre ou infecção materna, remédio, hipóxia.</li>
        <li>Gestação de baixo risco: ausculta intermitente. A cardiotocografia de rotina tem muito falso positivo.</li>
      </ul>
      <Fonte id="meac-ctg-2026" />
      <Fonte id="hcuftm-trabalho-parto-2026" />
    </>
  )
}

function ReacaoTransfusional() {
  const [q, setQ] = useState<number | null>(null)
  const [peso, setPeso] = useState('')
  const r = q === null ? null : REACOES[q]
  const v = velocidadeTaco(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Reação transfusional</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div><b>Pare a transfusão.</b> Mantenha a veia com soro fisiológico em equipo novo, veja os sinais vitais, confira a identificação do paciente e da bolsa e ligue para a agência transfusional. Não jogue a bolsa fora.</div></div>
      <Opcoes titulo="Quadro que mais parece" opcoes={REACOES.map((x) => x.quadro)} valor={q} onChange={setQ} />
      {r ? (
        <div className={`resultado ${r.grave ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{r.nome}</div>
          <div style={ESTILO_LINHAS}>
            <span>{r.reiniciar ? 'Pode reiniciar depois de resolvida.' : 'Não religar a bolsa.'}</span>
            {r.conduta.map((c) => <span key={c}>• {c}</span>)}
          </div>
        </div>
      ) : null}
      <div className="rotulo">Febre: não assuma que é a benigna</div>
      <ul>
        <li>Febre pode ser o primeiro sinal de hemólise ou de bolsa contaminada. Na dúvida, trate como grave até afastar.</li>
        <li>Registrar no prontuário e notificar, mesmo as leves.</li>
      </ul>
      <div className="rotulo">Antes de instalar</div>
      <ul>
        <li>Dois profissionais conferem, à beira do leito, nome completo, registro, tipo sanguíneo, número e validade da bolsa.</li>
        <li>Correr devagar nos primeiros 10 minutos, com alguém ao lado: é quando aparecem as reações graves.</li>
        <li>Acabar em até 4 horas. Acesso só para o sangue: nenhum remédio no mesmo equipo.</li>
      </ul>
      <div className="rotulo">Risco de sobrecarga: velocidade</div>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {v ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{v.inicioMlH} mL/h nos primeiros 15 minutos</div>
          <div style={ESTILO_LINHAS}><span>Depois, até {v.depoisMlH} mL/h, sem passar de 4 horas (1 e depois 5 mL/kg/h; tetos de 50 e 150 mL/h).</span></div>
        </div>
      ) : null}
      <Fonte id="hcufmg-reacoes-transfusionais-2026" />
    </>
  )
}

function TransfusaoMacica() {
  const [paciente, setPaciente] = useState<number | null>(0)
  const [peso, setPeso] = useState('')
  const [fc, setFc] = useState('')
  const [pas, setPas] = useState('')
  const l = limiarTransfusaoMacica(num(peso), paciente === 2)
  const f = num(fc), p = num(pas)
  const ic = f && p && f >= 30 && f <= 250 && p >= 30 && p <= 260 ? Math.round((f / p) * 100) / 100 : null
  return (
    <>
      <h2 className="titulo-secao">Transfusão maciça</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Ative cedo, no sangramento grave com choque, sem esperar exame. Controlar a fonte do sangramento é o tratamento; o sangue ganha tempo.</div></div>
      <Opcoes titulo="Paciente" opcoes={['Adulto', 'Puérpera (hemorragia pós-parto)', 'Criança']} valor={paciente} onChange={setPaciente} />
      <div className="grade-2">
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <Campo rotulo="Pulso" valor={fc} onChange={setFc} unidade="bpm" />
        <Campo rotulo="PA sistólica" valor={pas} onChange={setPas} unidade="mmHg" />
      </div>
      {ic !== null && paciente !== 2 ? (
        <div className={`resultado ${ic >= 1.3 ? 'r-alto' : ic >= 0.9 ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Índice de choque {fmt(ic, 2)}</div>
          <div style={ESTILO_LINHAS}><span>{ic > 1.7 ? 'Choque grave: ativar o protocolo.' : ic >= 1.3 ? 'Choque moderado: avaliar ativar o protocolo.' : ic >= 1 ? 'Abordagem agressiva: chamar ajuda e reservar sangue.' : ic >= 0.9 ? 'Perda significativa: vigiar de perto.' : 'Abaixo de 0,9.'}</span></div>
        </div>
      ) : null}
      {l ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Perda maciça para este peso</div>
          <div style={ESTILO_LINHAS}><span>{l.em3h.min === l.em3h.max ? l.em3h.min.toLocaleString('pt-BR') : `${l.em3h.min.toLocaleString('pt-BR')} a ${l.em3h.max.toLocaleString('pt-BR')}`} mL em 3 horas, ou {l.em24h.min === l.em24h.max ? l.em24h.min.toLocaleString('pt-BR') : `${l.em24h.min.toLocaleString('pt-BR')} a ${l.em24h.max.toLocaleString('pt-BR')}`} mL em 24 horas.</span></div>
        </div>
      ) : null}
      <ul>
        <li>Também conta: 3 concentrados de hemácias ou mais em 1 hora.</li>
      </ul>
      <div className="rotulo">Sangue sem prova cruzada</div>
      <ul>
        <li>Mulher abaixo de 50 anos: O negativo. Homem ou mulher de 50 anos ou mais: O negativo, ou O positivo se o estoque estiver baixo.</li>
        <li>Colher a amostra antes de transfundir e passar para sangue compatível assim que a prova sair.</li>
      </ul>
      <div className="rotulo">Pacotes</div>
      <ul>
        {paciente === 2 ? (
          <li>1º e 2º: hemácias 20 mL/kg + plasma 20 mL/kg, sem passar do pacote do adulto (2 de cada). 3º: plaquetas 15 mL/kg e crioprecipitado conforme o fibrinogênio.</li>
        ) : paciente === 1 ? (
          <li>1º e 2º: 2 hemácias + 2 plasmas. 3º: 10 unidades de crioprecipitado, e 1 pool de plaquetas se abaixo de 100.000. Na puérpera o fibrinogênio cai cedo.</li>
        ) : (
          <li>1º e 2º: 2 hemácias + 2 plasmas. 3º: 1 pool de plaquetas se abaixo de 100.000, e crioprecipitado conforme o fibrinogênio.</li>
        )}
        <li>Depois, recomeçar o ciclo até controlar o sangramento.</li>
      </ul>
      <div className="rotulo">Junto</div>
      <ul>
        <li><b>Cálcio:</b> manter o iônico em 1,1 mmol/L ou mais. Abaixo de 1: gluconato 10%, 10 a 30 mL IV em 5 a 10 minutos. Entre 1 e 1,2: 10 a 20 mL em 2 horas. Alternativa ao gluconato: cloreto 10%, 5 a 10 mL em 5 a 10 minutos.</li>
        <li><b>Ácido tranexâmico:</b> 1 g IV em 10 minutos na hemorragia pós-parto, até 3 horas. Não usar na hemorragia digestiva alta.</li>
        <li><b>Aquecer</b> o paciente e o sangue. Vigiar potássio e acidose; bicarbonato só em caso especial.</li>
      </ul>
      <div className="rotulo">Metas (e quando parar)</div>
      <ul>
        <li>Hb de 7 a 8 g/dL; TAP abaixo de 1,5 vez o controle; plaquetas de 50.000 a 100.000; fibrinogênio acima de {paciente === 1 ? '200' : '150'} mg/dL.</li>
        <li>Parar quando o sangramento maciço estiver controlado, e avisar a agência transfusional.</li>
      </ul>
      <Fonte id="hcufmg-transfusao-macica-2026" />
      <Fonte id="hc-ufmg-hemocomponentes-emergencia" />
    </>
  )
}

function DesenhoPartograma({ inicial, horas, atual }: { inicial: number; horas?: number; atual?: number }) {
  const x = (h: number) => 34 + h * 22
  const y = (cm: number) => 14 + (10 - cm) * 22
  const sobe = 10 - inicial
  const linha = (t0: number) => `M${x(t0)} ${y(inicial)} L${x(Math.min(12, t0 + sobe))} ${y(inicial + Math.min(12, t0 + sobe) - t0)}`
  return (
    <svg viewBox="0 0 310 182" width="100%" role="img" aria-label="Partograma com linha de alerta, linha de ação e o ponto atual">
      {[4, 5, 6, 7, 8, 9, 10].map((cm) => (
        <g key={cm}><path d={`M34 ${y(cm)} H298`} stroke="var(--borda-forte)" /><text x="28" y={y(cm) + 4} fontSize="11" textAnchor="end" fill="#5C564B">{cm}</text></g>
      ))}
      {[0, 2, 4, 6, 8, 10, 12].map((h) => (
        <g key={h}><path d={`M${x(h)} 14 V146`} stroke="var(--borda-forte)" /><text x={x(h)} y="160" fontSize="11" textAnchor="middle" fill="#5C564B">{h}</text></g>
      ))}
      <text x="166" y="176" fontSize="11" textAnchor="middle" fill="#5C564B">horas desde a abertura</text>
      <path d={linha(1)} stroke="#B57400" strokeWidth="2.5" fill="none" />
      <path d={linha(5)} stroke="var(--vermelho-escuro)" strokeWidth="2.5" fill="none" />
      <path d={`M${x(0)} ${y(inicial) - 6} l6 10 h-12 z`} fill="var(--verde)" />
      {horas !== undefined && atual !== undefined && horas <= 12 ? (
        <>
          <path d={`M${x(0)} ${y(inicial)} L${x(horas)} ${y(atual)}`} stroke="var(--verde)" strokeWidth="2" strokeDasharray="4 3" fill="none" />
          <path d={`M${x(horas)} ${y(atual) - 7} l7 12 h-14 z`} fill="var(--verde)" />
        </>
      ) : null}
    </svg>
  )
}

const DISTOCIAS = [
  { nome: 'Fase ativa prolongada', quando: 'Dilata devagar (menos de 1 cm por hora) e cruza a linha de alerta', conduta: 'Quase sempre falta contração. Caminhar, mudar de posição, analgesia, bexiga vazia; depois amniotomia e, se preciso, ocitocina.' },
  { nome: 'Parada secundária da dilatação', quando: 'Mesma dilatação em 2 toques com 2 horas ou mais, já na fase ativa', conduta: 'Contração fraca: ocitocina. Contração boa: pensar em desproporção entre a cabeça e a bacia. Rever a posição da cabeça, amniotomia e analgesia; sem progresso, cesárea.' },
  { nome: 'Período pélvico prolongado', quando: 'Dilatação completa, mas a descida é lenta', conduta: 'Contração, posição verticalizada e puxo orientado. Rever posição da cabeça. Fórceps ou vácuo se houver condições.' },
  { nome: 'Parada secundária da descida', quando: 'Dilatação completa e a mesma altura em 2 toques com 1 hora ou mais', conduta: 'Reavaliar desproporção. Cabeça baixa (+2 ou +3) e bem posicionada: parto instrumental. Senão, cesárea.' },
  { nome: 'Parto precipitado (taquitócico)', quando: 'Dilatação, descida e nascimento em até 4 horas', conduta: 'Suspender a ocitocina, vigiar o bebê, revisar colo e períneo e se preparar para hemorragia pós-parto.' },
]

function Partograma() {
  const [ini, setIni] = useState('5')
  const [h, setH] = useState('')
  const [at, setAt] = useState('')
  const [dist, setDist] = useState<number | null>(null)
  const [parto, setParto] = useState<number | null>(null)
  const [analg, setAnalg] = useState<number | null>(null)
  const [sol, setSol] = useState<number | null>(0)
  const [vaz, setVaz] = useState('')
  const i = num(ini)
  const r = partograma(i, num(h), num(at))
  const o = ocitocinaMui(num(vaz), sol === 1 ? 10 : 5)
  const iniOk = i !== undefined && i >= 4 && i <= 9 ? i : 5
  return (
    <>
      <h2 className="titulo-secao">Partograma</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Abrir só na fase ativa: contrações regulares e 5 cm ou mais. Abrir antes, na fase latente, leva a ocitocina e cesárea sem necessidade.</div></div>
      <div className="grade-2">
        <Campo rotulo="Dilatação na abertura" valor={ini} onChange={setIni} unidade="cm" />
        <Campo rotulo="Tempo desde a abertura" valor={h} onChange={setH} unidade="horas" />
        <Campo rotulo="Dilatação agora" valor={at} onChange={setAt} unidade="cm" />
      </div>
      <section className="cartao" style={{ gap: 6 }}>
        <DesenhoPartograma inicial={iniOk} horas={r ? num(h) : undefined} atual={r ? num(at) : undefined} />
        <span style={{ fontSize: 14 }}><b style={{ color: 'var(--alerta-icone)' }}>Amarela:</b> alerta. <b style={{ color: 'var(--vermelho-escuro)' }}>Vermelha:</b> ação, 4 horas depois. <b style={{ color: 'var(--verde)' }}>Triângulo:</b> dilatação.</span>
      </section>
      {r ? (
        <div className={`resultado ${r.zona === 'acao' ? 'r-alto' : r.zona === 'entre' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{r.zona === 'acao' ? 'Na linha de ação ou além dela' : r.zona === 'entre' ? 'Passou da linha de alerta' : 'Dentro do esperado'}</div>
          <div style={ESTILO_LINHAS}>
            <span>{r.zona === 'acao' ? 'O obstetra precisa agir agora: achar a causa e corrigir. Não quer dizer cesárea automática.' : r.zona === 'entre' ? 'Olhar com mais atenção: contrações, posição da cabeça, bexiga, bem-estar do bebê.' + (r.lento ? '' : ' Só cruzar a linha não é motivo para intervir.') : 'Manter o acompanhamento.'}</span>
            <span>Ritmo médio: {fmt(r.ritmo, 1)} cm por hora.{r.lento ? ' Menos de 2 cm em 4 horas: dilatação lenta, procurar a distocia abaixo.' : ''}</span>
          </div>
        </div>
      ) : null}
      <ul>
        <li>A OMS (2018) não usa mais o limite de 1 cm por hora sozinho para indicar intervenção: muitas mulheres dilatam mais devagar e têm parto normal.</li>
        <li>Fase ativa: 8 a 18 horas no 1º parto; 5 a 12 horas nos seguintes.</li>
        <li>Batimentos do bebê a cada 15 minutos; no expulsivo, a cada 5. Toque a cada 2 horas; com a bolsa rota, a cada 4. Contar as contrações em 10 minutos.</li>
      </ul>
      <Opcoes titulo="Qual distocia?" opcoes={DISTOCIAS.map((d) => d.quando)} valor={dist} onChange={setDist} />
      {dist !== null ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{DISTOCIAS[dist].nome}</div>
          <div style={ESTILO_LINHAS}><span>{DISTOCIAS[dist].conduta}</span></div>
        </div>
      ) : null}
      <div className="rotulo">Período expulsivo: até quando esperar</div>
      <Opcoes titulo="Parto" opcoes={['Primeiro parto', 'Já teve parto vaginal']} valor={parto} onChange={setParto} />
      <Opcoes titulo="Analgesia (raqui ou peridural)" opcoes={['Sem analgesia', 'Com analgesia']} valor={analg} onChange={setAnalg} />
      {parto !== null && analg !== null ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Prolongado depois de {limiteExpulsivo(parto === 0, analg === 1)} horas</div>
          <div style={ESTILO_LINHAS}><span>{parto === 0 ? 'Sem progresso por 1 hora' : 'Sem progresso por 30 minutos'}: já reavaliar e corrigir.</span></div>
        </div>
      ) : null}
      <div className="rotulo">Ocitocina (não é de rotina)</div>
      <Opcoes titulo="Solução em 500 mL de soro" opcoes={['5 UI (1 ampola)', '10 UI (2 ampolas)']} valor={sol} onChange={setSol} />
      <Campo rotulo="Vazão da bomba" valor={vaz} onChange={setVaz} unidade="mL/h" />
      {o ? (
        <div className={`resultado ${o.acimaDoTeto ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{fmt(o.mui)} <span style={{ textTransform: 'none' }}>mUI/min (miliunidades)</span></div>
          <div style={ESTILO_LINHAS}><span>{o.acimaDoTeto ? 'Acima do máximo de 40 mUI por minuto: reduzir.' : 'Dentro do limite de 40 mUI por minuto.'}</span></div>
        </div>
      ) : null}
      <ul>
        <li>Sempre em bomba. Começar com 2 mUI por minuto ({sol === 1 ? '6' : '12'} mL/h) e subir a cada 30 minutos, até 4 a 5 contrações em 10 minutos. Máximo: {sol === 1 ? '120' : '240'} mL/h.</li>
        <li>Suspender com mais de 5 contrações em 10 minutos, contração de mais de 1 minuto ou desaceleração do bebê.</li>
        <li>Novo toque 2 horas depois. Menos de 2 cm em 4 horas: falha de progressão.</li>
        <li>Amniotomia: só na distocia. Auscultar antes e depois; novo toque em 2 horas.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/plantao/cardiotocografia" className="botao-link">Cardiotocografia →</Link>
        <Link to="/plantao/hemorragia-pos-parto" className="botao-link">Hemorragia pós-parto →</Link>
      </div>
      <Fonte id="hcuftm-trabalho-parto-2026" />
      <Fonte id="huab-partograma-2021" />
      <Fonte id="ses-ro-partograma-2024" />
      <Fonte id="sanar-partograma" />
    </>
  )
}

const COR_IND = { sim: 'var(--verde)', individualizar: 'var(--alerta-icone)', nao: '#5C564B' } as const
const TXT_IND = { sim: 'Fazer', individualizar: 'Decidir caso a caso', nao: 'Não fazer agora' } as const

function PartoPrematuro() {
  const [sem, setSem] = useState('')
  const [dia, setDia] = useState('')
  const [m, alternar] = useConjunto()
  const s = num(sem)
  const r = condutaPrematuro(s, num(dia), { iminente: m.has(0), infeccao: m.has(1), contraTocolise: m.has(2), culturaNegativa: m.has(3), cicloPrevio: m.has(4) })
  const linhas: [string, Indicacao, string][] = r
    ? [
        ['Corticoide', r.corticoide, 'Betametasona 12 mg IM, 2 doses com 24 horas de intervalo; ou dexametasona 6 mg IM de 12 em 12 horas, 4 doses. De 34 a 36 semanas e 6 dias: só se o parto deve vir em até 7 dias, sem ciclo antes, e vigiar hipoglicemia do bebê. Resgate: se o último ciclo tem mais de 14 dias.'],
        ['Segurar o parto por 48 horas (tocólise)', r.tocolise, 'Nifedipino 10 mg VO, repetir a cada 30 minutos, até 4 doses, medindo a pressão. Depois de 4 horas: 20 mg de 6 em 6 horas por 24 horas e de 8 em 8 por mais 24. A Febrasgo começa com 20 a 30 mg. Não usar com pressão baixa, doença cardíaca ou do fígado. Alternativa: atosibano 0,9 mL IV em 1 minuto; depois 10 mL em 90 mL de soro a 24 mL/h por 3 horas e 8 mL/h, até 45 horas.'],
        ['Sulfato de magnésio (protege o cérebro do bebê)', r.magnesio, 'Só com parto nas próximas horas. 4 g IV em 20 a 30 minutos, depois 1 g por hora até nascer (Febrasgo, até 24 horas). O HUAB usa 6 g e 2 g por hora, por até 12 horas.'],
        ['Penicilina para estreptococo B', r.estreptococo, 'Penicilina cristalina 5 milhões UI IV e depois 2,5 milhões de 4 em 4 horas até nascer. Alternativa: ampicilina 2 g e depois 1 g de 4 em 4 horas. Alergia leve: cefazolina 2 g e depois 1 g de 8 em 8. Alergia grave: clindamicina 900 mg de 8 em 8.'],
      ]
    : []
  return (
    <>
      <h2 className="titulo-secao">Trabalho de parto prematuro</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Só tratar se o colo muda: contrações regulares com colo apagado mais de 80% ou dilatação de 2 cm ou mais. Contração sem mudança do colo é falso trabalho de parto.</div></div>
      <div className="grade-2">
        <Campo rotulo="Idade gestacional" valor={sem} onChange={setSem} unidade="semanas" />
        <Campo rotulo="Mais" valor={dia} onChange={setDia} unidade="dias" />
      </div>
      <Checklist itens={['Parto nas próximas horas (dilatação de 4 cm ou mais e progredindo)', 'Infecção dentro do útero (corioamnionite)', 'Bebê morto ou em sofrimento, ou sangramento intenso', 'Cultura para estreptococo B negativa há menos de 5 semanas', 'Já recebeu ciclo de corticoide']} marcados={m} alternar={alternar} />
      {s !== undefined && !r ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Vale de 22 semanas a 36 semanas e 6 dias, com 0 a 6 dias.</div></div> : null}
      {m.has(1) || m.has(2) ? <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Não segurar o parto. {m.has(1) ? 'Infecção: antibiótico de amplo espectro e resolver a gestação.' : 'Estabilizar e chamar o obstetra. O corticoide não pode atrasar o parto.'}</div></div> : null}
      {r ? (
        <div aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {linhas.map(([nome, ind, texto]) => (
            <section key={nome} className="cartao" style={{ gap: 4 }}>
              <b>{nome}: <span style={{ color: COR_IND[ind] }}>{TXT_IND[ind]}</span></b>
              {ind === 'nao' ? null : <span style={{ fontSize: 14 }}>{texto}</span>}
            </section>
          ))}
        </div>
      ) : null}
      <div className="rotulo">Junto</div>
      <ul>
        <li>Exame especular (a bolsa rompeu?), cultura vaginal e retal, hemograma, urina, urocultura e ultrassom. Cardiotocografia acima de 28 semanas.</li>
        <li>Transferir para onde há UTI neonatal com o bebê ainda na barriga.</li>
        <li>Sulfato de magnésio: suspender com respiração abaixo de 16, diurese abaixo de 30 mL/h ou perda do reflexo patelar. Antídoto: gluconato de cálcio 1 g IV. Não usar na miastenia.</li>
        <li>Nunca somar sulfato de magnésio e nifedipino sem vigiar a pressão de perto.</li>
        <li>Prematuro não é motivo de cesárea por si só. Manter a bolsa íntegra o maior tempo possível.</li>
      </ul>
      <div className="rotulo">Prevenção na próxima gestação</div>
      <ul>
        <li>Parto prematuro antes, ou colo de 25 mm ou menos no 2º trimestre: progesterona vaginal 100 a 200 mg por dia, de 18 a 36 semanas. (O protocolo do HUAB imprime "mcg", que é erro: a dose é em mg.)</li>
      </ul>
      <Fonte id="huab-parto-prematuro-2021" />
      <Fonte id="febrasgo-parto-prematuro" />
    </>
  )
}

const FORMAS_SANGRAMENTO = [
  { quadro: 'Pouco sangue, colo fechado, bebê com batimento', nome: 'Ameaça de abortamento', grave: false, itens: ['Em casa, sem repouso obrigatório: ficar de cama não muda o resultado. Analgésico se cólica.', 'Repetir o ultrassom. Voltar se o sangramento ou a dor aumentar.'] },
  { quadro: 'Colo aberto, cólica forte, ainda não saiu nada', nome: 'Abortamento inevitável', grave: true, itens: ['Instável ou sangrando muito: dois acessos, soro, sangue e esvaziar logo. Até 12 semanas, AMIU ou curetagem; acima disso, com o obstetra no centro cirúrgico.', 'Estável: pode aguardar ou usar misoprostol vaginal. Até 13 semanas: 800 mcg, podendo repetir em 4 a 6 horas. De 13 a 26 semanas: 200 mcg a cada 4 a 6 horas, até 5 doses.'] },
  { quadro: 'Saiu parte: colo aberto, restos no ultrassom (mais de 15 mm)', nome: 'Abortamento incompleto', grave: true, itens: ['Sangrando muito: AMIU ou curetagem.', 'Estável, com pouco sangue, até 13 semanas: aguardar ou misoprostol 800 mcg vaginal, dose única, podendo repetir em 4 a 6 horas.'] },
  { quadro: 'Já passou: dor e sangue pararam, útero limpo', nome: 'Abortamento completo', grave: false, itens: ['Analgésico e alta com retorno.', 'Se nunca se viu gravidez no útero: acompanhar o beta-hCG até zerar, pode ser ectópica.'] },
  { quadro: 'Sem batimento, colo fechado, pouco ou nenhum sangue', nome: 'Abortamento retido', grave: false, itens: ['Confirmar: embrião de 7 mm ou mais sem batimento, ou saco acima de 25 mm sem embrião. Na dúvida, repetir em 10 a 14 dias.', 'Aguardar ou misoprostol 800 mcg vaginal, 2 doses com 3 horas (até 13 semanas); ou AMIU, até 12 semanas. A escolha é da mulher.'] },
  { quadro: 'Febre, secreção com mau cheiro, útero doloroso', nome: 'Abortamento infectado', grave: true, itens: ['Internar, soro, culturas e antibiótico já; esvaziar o útero logo depois da 1ª dose.', 'Ceftriaxona 1 g IV de 12 em 12 horas + clindamicina 600 mg de 6 em 6 + gentamicina 3 a 5 mg/kg 1 vez ao dia.', 'Ou ampicilina 2 g de 6 em 6 horas + gentamicina + metronidazol 500 mg de 8 em 8.', 'Manter na veia até 72 horas sem febre e completar 7 a 10 dias por boca.', 'Tratar como sepse. Tétano: ver a vacina.'] },
  { quadro: 'Beta-hCG positivo e útero vazio no ultrassom, dor de um lado', nome: 'Gravidez ectópica', grave: true, itens: ['Desmaio, pressão baixa, dor no ombro ou barriga dura: rota. Dois acessos, sangue e cirurgia já.', 'Estável, massa até 3,5 a 4 cm, sem batimento e beta-hCG abaixo de 5.000: metotrexato (calcular abaixo).', 'Beta-hCG abaixo de 1.000 e caindo: pode só acompanhar, com exame em 24 e depois a cada 48 horas.'] },
]

function SangramentoGestacao() {
  const [f, setF] = useState<number | null>(null)
  const [peso, setPeso] = useState('')
  const [alt, setAlt] = useState('')
  const [d4, setD4] = useState('')
  const [d7, setD7] = useState('')
  const r = f === null ? null : FORMAS_SANGRAMENTO[f]
  const mtx = metotrexatoEctopica(num(peso), num(alt))
  const q = quedaBeta(numMilhar(d4), numMilhar(d7))
  return (
    <>
      <h2 className="titulo-secao">Sangramento no início da gestação</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Antes de tudo: pulso e pressão. Gravidez com útero vazio no ultrassom é ectópica até prova em contrário. Pedir sempre tipo sanguíneo e Rh.</div></div>
      <Opcoes titulo="O que encontrou" opcoes={FORMAS_SANGRAMENTO.map((x) => x.quadro)} valor={f} onChange={setF} />
      {r ? (
        <div className={`resultado ${r.grave ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{r.nome}</div>
          <div style={ESTILO_LINHAS}>{r.itens.map((i) => <span key={i}>• {i}</span>)}</div>
        </div>
      ) : null}
      {f === 6 ? (
        <>
          <div className="rotulo">Metotrexato <span style={{ textTransform: 'none' }}>50 mg/m² IM</span>, dose única</div>
          <div className="grade-2">
            <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
            <Campo rotulo="Altura" valor={alt} onChange={setAlt} unidade="cm" />
          </div>
          {mtx ? (
            <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
              <div className="resultado-rotulo" style={{ textTransform: 'none' }}>{mtx.mg} mg IM</div>
              <div style={ESTILO_LINHAS}><span>Superfície corporal de {fmt(mtx.m2, 2)} m². Conferir com a farmácia: é quimioterápico. Beta-hCG de 3.000 a 5.000: o HC-UFMG faz 2 doses, nos dias 1 e 4.</span></div>
            </div>
          ) : null}
          <ul>
            <li>Antes: hemograma, creatinina, TGO e TGP normais. Não usar na instável, rota, amamentando, com doença do fígado, dos rins, do sangue ou úlcera ativa, imunodeprimida, ou que não possa voltar.</li>
            <li>Até acabar: sem álcool, ácido fólico, anti-inflamatório, sol forte ou relação sexual. Dor leve entre o 3º e o 7º dia é comum; dor forte é emergência.</li>
          </ul>
          <div className="rotulo">Controle: beta-hCG nos dias 4 e 7</div>
          <div className="grade-2">
            <Campo rotulo="Beta-hCG no dia 4" valor={d4} onChange={setD4} unidade="mUI/mL" />
            <Campo rotulo="Beta-hCG no dia 7" valor={d7} onChange={setD7} unidade="mUI/mL" />
          </div>
          {q ? (
            <div className={`resultado ${q.adequada ? 'r-baixo' : 'r-alto'}`} aria-live="polite" style={ESTILO_RES}>
              <div className="resultado-rotulo">{q.queda >= 0 ? `Caiu ${fmt(q.queda)}%` : `Subiu ${fmt(-q.queda)}%`}</div>
              <div style={ESTILO_LINHAS}><span>{q.adequada ? 'Boa resposta (15% ou mais). Repetir toda semana até ficar abaixo de 15 mUI/mL.' : 'Resposta insuficiente (menos de 15%): nova dose ou cirurgia.'}</span></div>
            </div>
          ) : null}
        </>
      ) : null}
      <div className="rotulo">Em todos os casos</div>
      <ul>
        <li>Rh negativo com Coombs indireto negativo: imunoglobulina anti-D 300 mcg IM, até 72 horas.</li>
        <li>Antes de AMIU ou curetagem: cefazolina 2 g IV. Colo fechado: misoprostol 400 mcg vaginal 3 horas antes.</li>
        <li>Beta-hCG acima de 1.500 e útero vazio no ultrassom transvaginal: pensar em ectópica. Na gravidez normal, o valor dobra em cerca de 48 horas.</li>
        <li>Útero grande demais, vômitos intensos e beta-hCG muito alto: pensar em mola.</li>
        <li>Cesárea antes: cuidado com a dose do misoprostol acima de 13 semanas (no máximo 200 mcg de 6 em 6 horas).</li>
        <li>Acolher sem julgar. Oferecer anticoncepção antes da alta.</li>
      </ul>
      <Fonte id="hcuftm-abortamento-2026" />
      <Fonte id="hcufmg-ectopica-2022" />
    </>
  )
}

function Contracepcao() {
  const [a, altA] = useConjunto()
  const [b, altB] = useConjunto()
  const r = elegibilidadeEstrogenio(a.size, b.size)
  const cancer = a.has(7) || b.has(4)
  const figado = a.has(8)
  const indutor = b.has(6)
  return (
    <>
      <h2 className="titulo-secao">Pode usar anticoncepcional com estrogênio?</h2>
      <p style={{ fontSize: 'var(--fs-sm)' }}>Vale para pílula combinada, injetável mensal, adesivo e anel. Marque o que ela tem.</p>
      <div className={`resultado ${r === 'nao' ? 'r-alto' : r === 'evitar' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{r === 'nao' ? 'Não usar estrogênio (categoria 4)' : r === 'evitar' ? 'Evitar estrogênio (categoria 3)' : 'Sem contraindicação marcada'}</div>
        <div style={ESTILO_LINHAS}>
          <span>{r === 'pode' ? 'Medir a pressão antes de prescrever. Qualquer método pode ser oferecido.' : cancer ? 'Com câncer de mama, nenhum método hormonal: DIU de cobre ou preservativo.' : figado ? 'Doença grave do fígado: DIU de cobre é a opção mais segura.' : 'Opções: DIU de cobre, DIU hormonal, implante, pílula só de progestagênio ou injetável trimestral.'}</span>
          {r !== 'pode' && (a.has(3) || a.has(2)) && !cancer ? <span>Pressão muito alta, infarto ou AVC: evitar também o injetável trimestral.</span> : null}
          {a.has(5) && !cancer ? <span>Amamentando com menos de 6 semanas: esperar as 6 semanas para o injetável trimestral. DIU: até 48 horas do parto ou depois de 4 semanas. Implante: a partir de 24 horas do parto.</span> : null}
          {a.has(1) && !cancer ? <span>Trombose acontecendo agora: DIU de cobre é a opção mais segura.</span> : null}
          {indutor && !cancer ? <span>Remédio que acelera o fígado reduz o efeito da pílula e do implante: preferir DIU ou injetável trimestral.</span> : null}
        </div>
      </div>
      <div className="rotulo">Não usar</div>
      <Checklist itens={ESTROGENIO_NAO} marcados={a} alternar={altA} />
      <div className="rotulo">Evitar: o risco costuma ser maior que o benefício</div>
      <Checklist itens={ESTROGENIO_EVITAR} marcados={b} alternar={altB} />
      <div className="rotulo">DIU: quando não colocar</div>
      <ul>
        <li>Gravidez, infecção pélvica ou cervicite ativa, sangramento sem diagnóstico, câncer do colo ou do endométrio, útero muito deformado, aborto infectado.</li>
        <li>Nunca ter tido filho e ser adolescente não impedem.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}><Link to="/doencas/contracepcao" className="botao-link">Eficácia, esquecimento da pílula e pós-parto →</Link></div>
      <Fonte id="einstein-contracepcao-2024" />
      <Fonte id="medway-contracepcao" />
      <Fonte id="ms-nt-31-2026-larc" />
    </>
  )
}

const COR_RES = { baixo: 'r-baixo', intermediario: 'r-intermediario', alto: 'r-alto' } as const

function BolsaRota() {
  const [sem, setSem] = useState('')
  const [dia, setDia] = useState('')
  const [c, altC] = useConjunto()
  const [m, alternar] = useConjunto()
  const infeccao = corioamnionite(c)
  const s = num(sem)
  const r = condutaBolsaRota(s, num(dia), { infeccao, sofrimento: m.has(0), iminente: m.has(1), cicloPrevio: m.has(2) })
  const linhas: [string, Indicacao, string][] = r
    ? [
        ['Antibiótico para ganhar tempo', r.latencia, 'Ampicilina 2 g IV de 6 em 6 horas por 48 horas + azitromicina 1 g VO em dose única. Depois, amoxicilina 500 mg VO de 8 em 8 horas por 5 dias. Nunca amoxicilina com clavulanato: risco de enterocolite no bebê.'],
        ['Corticoide', r.corticoide, 'Betametasona 12 mg IM, 2 doses com 24 horas de intervalo; ou dexametasona 6 mg IM de 12 em 12 horas, 4 doses. De 28 a 34 semanas, se o ciclo tem mais de 14 dias: 12 mg em dose única. De 34 a 36 semanas e 6 dias: só se o parto vem entre 24 horas e 7 dias e não há infecção. Não atrasar o parto por causa dele.'],
        ['Sulfato de magnésio (protege o cérebro do bebê)', r.magnesio, '4 g IV em 20 minutos, depois 1 g por hora até nascer. Vigiar reflexo patelar, respiração e diurese. Antídoto: gluconato de cálcio 1 g IV.'],
      ]
    : []
  return (
    <>
      <h2 className="titulo-secao">Bolsa rota antes do parto</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Abaixo de 37 semanas, não fazer toque vaginal. Confirmar com exame especular.</div></div>
      <div className="grade-2">
        <Campo rotulo="Idade gestacional" valor={sem} onChange={setSem} unidade="semanas" />
        <Campo rotulo="Mais" valor={dia} onChange={setDia} unidade="dias" />
      </div>
      <div className="rotulo">Tem sinal de infecção (corioamnionite)?</div>
      <Checklist itens={CORIO_ITENS} marcados={c} alternar={altC} />
      <div className="rotulo">E também</div>
      <Checklist itens={['Bebê em sofrimento ou descolamento de placenta', 'Em trabalho de parto, nascendo nas próximas horas', 'Já recebeu ciclo de corticoide']} marcados={m} alternar={alternar} />
      {s !== undefined && !r ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Vale de 16 a 42 semanas, com 0 a 6 dias.</div></div> : null}
      {infeccao ? (
        <div className="resultado r-alto" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Corioamnionite: tratar e resolver</div>
          <div style={ESTILO_LINHAS}>
            <span>• Ampicilina 2 g IV de 6 em 6 horas + gentamicina 3,5 a 5 mg/kg IV 1 vez ao dia.</span>
            <span>• Cesárea: somar clindamicina 900 mg IV de 8 em 8 horas ou metronidazol 500 mg IV de 8 em 8 horas.</span>
            <span>• Manter até 48 horas depois do parto ou da última febre. Infecção não obriga cesárea.</span>
          </div>
        </div>
      ) : c.size === 1 ? <p style={{ fontSize: 'var(--fs-sm)' }}>Um critério só, sem febre: ainda não fecha infecção. Repetir a avaliação de perto.</p> : null}
      {r ? (
        <div aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className={`resultado ${r.resolver === 'sim' ? 'r-alto' : r.resolver === 'nao' ? 'r-baixo' : 'r-intermediario'}`} style={ESTILO_RES}>
            <div className="resultado-rotulo">{r.resolver === 'sim' ? 'Resolver a gestação' : m.has(1) ? 'Assistir ao parto' : r.resolver === 'nao' ? 'Internar e esperar' : 'Decidir com a família'}</div>
            <div style={ESTILO_LINHAS}><span>{
              r.resolver === 'sim'
                ? infeccao || m.has(0)
                  ? 'Em qualquer idade gestacional. Via de parto pela indicação obstétrica.'
                  : s! >= 37
                    ? 'Induzir. Sem infecção, o Einstein aceita aguardar o parto por até 12 horas do diagnóstico.'
                    : 'De 34 a 36 semanas e 6 dias, o HC-UFTM recomenda induzir. Vaga para o bebê garantida.'
                : m.has(1)
                  ? 'Já está nascendo: neonatologista na sala e profilaxia do estreptococo B.'
                  : r.resolver === 'nao'
                  ? 'Até 34 semanas, se mãe e bebê seguem bem. Hospital com UTI neonatal.'
                  : 'Abaixo de 24 semanas o bebê ainda não é viável: explicar os riscos e oferecer esperar ou induzir.'
            }</span></div>
          </div>
          {linhas.map(([nome, ind, texto]) => (
            <section key={nome} className="cartao" style={{ gap: 4 }}>
              <b>{nome}: <span style={{ color: COR_IND[ind] }}>{TXT_IND[ind]}</span></b>
              {ind === 'nao' ? null : <span style={{ fontSize: 14 }}>{texto}</span>}
            </section>
          ))}
        </div>
      ) : null}
      <div className="rotulo">Estreptococo B, no trabalho de parto</div>
      <ul>
        <li>Colher cultura vaginal e retal na entrada. Fazer se deu positiva, se é prematuro sem resultado ou se a bolsa rompeu há 18 horas ou mais.</li>
        <li>Penicilina cristalina 5 milhões UI IV e depois 2,5 milhões de 4 em 4 horas até nascer.</li>
      </ul>
      <div className="rotulo">Enquanto espera</div>
      <ul>
        <li>Hemograma e proteína C reativa a cada 3 dias. Cardiotocografia todo dia depois de 30 semanas. Ultrassom com Doppler toda semana.</li>
      </ul>
      <Fonte id="hcuftm-rpmo-2026" />
      <Fonte id="hcufmg-rotura-2024" />
      <Fonte id="einstein-rpmo" />
    </>
  )
}

function Bronquiolite() {
  const [idade, setIdade] = useState('')
  const [fr, setFr] = useState('')
  const [sat, setSat] = useState('')
  const [peso, setPeso] = useState('')
  const [g, altG] = useConjunto()
  const [mo, altMo] = useConjunto()
  const [o, altO] = useConjunto()
  const r = avaliarBronquiolite(num(idade), num(fr), num(sat), g.size, mo, o)
  const af = altoFluxo(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Bronquiolite (menor de 2 anos)</h2>
      <div className="grade-2">
        <Campo rotulo="Idade" valor={idade} onChange={setIdade} unidade="meses" />
        <Campo rotulo="Saturação em ar ambiente" valor={sat} onChange={setSat} unidade="%" />
        <Campo rotulo="Respirações por minuto" valor={fr} onChange={setFr} unidade="/min" />
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      </div>
      <div className="rotulo">Sinais graves</div>
      <Checklist itens={BVA_GRAVE} marcados={g} alternar={altG} />
      <div className="rotulo">Sinais moderados</div>
      <Checklist itens={BVA_MODERADA} marcados={mo} alternar={altMo} />
      <div className="rotulo">Pesam na internação</div>
      <Checklist itens={BVA_OUTROS} marcados={o} alternar={altO} />
      {r ? (
        <div className={`resultado ${r.gravidade === 'grave' ? 'r-alto' : r.gravidade === 'moderada' || r.internar !== 'nao' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{r.gravidade === 'grave' ? 'Grave' : r.gravidade === 'moderada' ? 'Moderada' : 'Leve'} · {r.internar === 'sim' ? 'internar' : r.internar === 'avaliar' ? 'pesar internação' : 'tratar em casa'}</div>
          <div style={ESTILO_LINHAS}>
            {r.gravidade === 'grave' ? <span>• Chamar a UTI. Apneia, letargia ou cansaço: não perder tempo com alto fluxo, ir para CPAP ou ventilação.</span> : null}
            {r.oxigenio ? <span>• Oxigênio: cateter nasal de 1 a 3 L/min. Sem melhora, alto fluxo cedo.</span> : null}
            {r.internar === 'avaliar' ? <span>• Limpar o nariz, dar líquido, reavaliar. Não respondeu: internar.</span> : null}
            {r.internar === 'nao' ? <span>• Reavaliar em até 48 horas. Costuma piorar entre o 3º e o 5º dia.</span> : null}
            {r.taquipneia ? <span>• Respiração rápida para a idade (limite de {limiteTaquipneia(num(idade)!)} por minuto).</span> : null}
          </div>
        </div>
      ) : idade !== '' && sat !== '' ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Vale para menores de 24 meses. Conferir idade, saturação e respiração.</div></div> : null}
      {af ? (
        <section className="cartao" style={{ gap: 4 }}>
          <b>Alto fluxo: começar com {af.inicial} L/min</b>
          <span style={{ fontSize: 14 }}>Oxigênio a 40%, ou o que mantiver a saturação em 92% ou mais. Gás a 36 a 37 °C. Reavaliar a cada 2 horas. Falhou se precisa de mais de 50 a 60% ou piora: CPAP de 7 a 8 cmH₂O.</span>
          <span style={{ fontSize: 14 }}>Desmame depois de 12 a 24 horas de melhora: {af.desmame} L/min.</span>
        </section>
      ) : null}
      <div className="rotulo">Fazer</div>
      <ul>
        <li>Soro no nariz e aspiração suave antes de mamar. Antitérmico se febre.</li>
        <li>Líquido por boca, pouco e muitas vezes. Não consegue: sonda. Soro na veia só se desidratado ou vomitando, nunca hipotônico.</li>
      </ul>
      <div className="rotulo">Não fazer</div>
      <ul>
        <li>Salbutamol, adrenalina e ipratrópio.</li>
        <li>De rotina: corticoide, salina hipertônica, antibiótico, raio-X e exame de sangue.</li>
      </ul>
      <div className="rotulo">Alta</div>
      <ul>
        <li>12 horas estável, saturação acima de 92% em ar ambiente e mamando bem. Retorno em até 48 horas.</li>
        <li>Internado com síndrome respiratória grave: notificar em até 24 horas.</li>
      </ul>
      <Fonte id="ms-bronquiolite-2026" />
    </>
  )
}

function Crupe() {
  const [peso, setPeso] = useState('')
  const [n, setN] = useState<number | null>(null)
  const d = dosesCrupe(num(peso))
  const c = n === null ? null : CRUPE_NIVEIS[n]
  return (
    <>
      <h2 className="titulo-secao">Crupe (laringite viral)</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Baba, toxemia ou dor forte para engolir: pensar em epiglotite. Não forçar o exame da garganta nem deitar a criança. <Link to="/plantao/garganta-grave" style={{ color: 'inherit' }}>Ver garganta grave</Link>.</div></div>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      <Opcoes titulo="Como está" opcoes={CRUPE_NIVEIS.map((x) => x.quadro)} valor={n} onChange={setN} />
      {peso !== '' && !d ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Vale de 3 a 60 kg.</div></div> : null}
      {c ? (
        <div className={`resultado ${COR_RES[c.nivel]}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{c.nome}</div>
          <div style={ESTILO_LINHAS}>
            <span>• Dexametasona 0,6 mg/kg em dose única{d ? `: ${fmt(d.dexaMg)} mg = ${fmt(d.dexaMl)} mL da ampola de 4 mg/mL` : ' (máximo de 10 mg)'}, por boca, IM ou IV.</span>
            {c.adrenalina ? <span>• Adrenalina 1:1000 na nebulização{d ? `: ${fmt(d.adrenalinaMl)} mL` : ': 0,5 mL/kg, máximo de 5 mL'}. Pode repetir 1 vez na 1ª hora. Observar por 4 horas.</span> : null}
            {n === 3 ? <span>• Sala vermelha, oxigênio e quem saiba intubar via aérea difícil. Tubo menor que o da idade.</span> : null}
            {n === 2 ? <span>• Voltou a piorar depois de 2 horas ou não respondeu: UTI.</span> : null}
            {n === 1 ? <span>• Reavaliar. Pouca resposta: internar.</span> : null}
            {n === 0 ? <span>• Alta depois da dose, com orientação de retorno.</span> : null}
          </div>
        </div>
      ) : null}
      <ul>
        <li>Sem dexametasona: prednisolona 1 a 2 mg/kg por dia por 3 dias{d ? ` (${fmt(d.prednisolonaMg[0])} a ${fmt(d.prednisolonaMg[1])} mg por dia)` : ', máximo de 60 mg'} ou budesonida 2 mg na nebulização, 1 vez.</li>
        <li>Oxigênio com saturação abaixo de 92%. Deixar a criança calma, no colo.</li>
        <li>Não precisa: antibiótico, umidificador, raio-X de rotina.</li>
        <li>Alta: sem desconforto e com saturação normal.</li>
      </ul>
      <Fonte id="einstein-laringite-2022" />
      <Fonte id="msd-crupe" />
    </>
  )
}

function Desidratacao() {
  const [peso, setPeso] = useState('')
  const [idade, setIdade] = useState('')
  const [un, setUn] = useState<number | null>(0)
  const [g, altG] = useConjunto()
  const [s, altS] = useConjunto()
  const [c, altC] = useConjunto()
  const p = planoHidratacao(g.size, s.size)
  const i = num(idade)
  const meses = i === undefined ? undefined : un === 1 ? i * 12 : i
  const v = volumesHidratacao(num(peso), meses, c.has(0) || (meses !== undefined && meses < 1))
  return (
    <>
      <h2 className="titulo-secao">Diarreia: qual plano e quanto soro</h2>
      <div className="grade-2">
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <Campo rotulo="Idade" valor={idade} onChange={setIdade} unidade={un === 1 ? 'anos' : 'meses'} />
      </div>
      <Opcoes titulo="Idade em" opcoes={['Meses', 'Anos']} valor={un} onChange={setUn} />
      <div className="rotulo">Sinais graves</div>
      <Checklist itens={DESIDRATACAO_GRAVES} marcados={g} alternar={altG} />
      <div className="rotulo">Outros sinais</div>
      <Checklist itens={DESIDRATACAO_SINAIS} marcados={s} alternar={altS} />
      <Checklist itens={['Doença grave do coração, com menos de 5 anos']} marcados={c} alternar={altC} />
      <div className={`resultado ${p.plano === 'C' ? 'r-alto' : p.plano === 'B' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">Plano {p.plano}: {p.plano === 'A' ? 'em casa' : p.plano === 'B' ? 'soro por boca, no serviço' : 'soro na veia, já'}</div>
        <div style={ESTILO_LINHAS}>
          {p.duvida ? <span>• Um sinal grave sozinho: reexaminar. Na dúvida, tratar como plano C.</span> : null}
          {p.plano === 'A' ? (
            <>
              <span>• Soro de reidratação depois de cada evacuação{v ? `: ${v.planoA}` : ''}.</span>
              {v?.zincoMg ? <span>• Zinco {v.zincoMg} mg por dia, por 10 a 14 dias.</span> : null}
            </>
          ) : p.plano === 'B' ? (
            <>
              <span>• Soro de reidratação{v ? `: ${fmt(v.planoB[0], 0)} a ${fmt(v.planoB[1], 0)} mL` : ' 50 a 100 mL/kg'} em 4 a 6 horas, em goles. Até sumirem os sinais.</span>
              {v?.ondansetronaMg ? <span>• Vômito que não para: ondansetrona {v.ondansetronaMg} mg por boca, dose única.</span> : null}
              <span>• Não aceita ou não melhora: sonda nasogástrica. Piorou: plano C.</span>
            </>
          ) : (
            <>
              {v ? v.planoC.map((f) => <span key={f.tempo}>• Soro fisiológico ou Ringer: {fmt(f.ml, 0)} mL {f.tempo}.</span>) : <span>• Informe peso e idade para ver o volume.</span>}
              <span>• Reavaliar o tempo todo. Sem melhora, correr mais rápido.</span>
              <span>• Conseguiu beber: começar o soro por boca junto. Observar por pelo menos 6 horas.</span>
            </>
          )}
        </div>
      </div>
      {p.plano === 'C' && v ? (
        <section className="cartao" style={{ gap: 4 }}>
          <b>Depois da fase rápida, em 24 horas</b>
          <span style={{ fontSize: 14 }}>Manutenção: {fmt(v.manutencaoMl, 0)} mL de soro glicosado 5% e fisiológico, 4 para 1, com {fmt(v.kclMl)} mL de cloreto de potássio 10%.</span>
          <span style={{ fontSize: 14 }}>Reposição: começar com {fmt(v.reposicaoMl, 0)} mL de soro glicosado 5% e fisiológico, 1 para 1, e ajustar às perdas.</span>
          <span style={{ fontSize: 14 }}>Potássio só depois que urinar.</span>
        </section>
      ) : null}
      <ul>
        <li>Continuar a comida e o peito. Sem refrigerante nem suco com açúcar.</li>
        <li>Loperamida: não. Metoclopramida: não abaixo de 18 anos.</li>
        <li>Sangue nas fezes com criança abatida: antibiótico. Ver o resumo.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}><Link to="/doencas/diarreia-aguda" className="botao-link">Resumo da diarreia na criança →</Link></div>
      <Fonte id="ms-diarreia-2023" />
    </>
  )
}

function ConvulsaoFebril() {
  const [peso, setPeso] = useState('')
  const [k, altK] = useConjunto()
  const [l, altL] = useConjunto()
  const d = dosesConvulsao(num(peso))
  const x = (a: { mg: number; ml: number }) => `${fmt(a.mg)} mg = ${fmt(a.ml, 2)} mL`
  return (
    <>
      <h2 className="titulo-secao">Convulsão na criança com febre</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>De lado, nada na boca, oxigênio, glicemia e relógio. Até 5 minutos, quase todas param sozinhas. Chegou convulsionando: já passou de 5.</div></div>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {peso !== '' && !d ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Vale de 3 a 60 kg.</div></div> : null}
      <div className="resultado r-alto" aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">Passou de 5 minutos: um destes</div>
        <div style={ESTILO_LINHAS}>
          <span>• Com veia: midazolam 0,2 mg/kg IV{d ? ` (${x(d.midazolamIvIm)})` : ''} ou diazepam 0,2 mg/kg IV{d ? ` (${x(d.diazepamIv)})` : ''}. Máximo de 10 mg.</span>
          <span>• Sem veia: midazolam 0,2 mg/kg IM{d ? ` (${x(d.midazolamIvIm)})` : ''}, ou 0,3 mg/kg no nariz{d ? ` (${x(d.midazolamNasal)}, metade em cada narina)` : ''}.</span>
          <span>• Ou diazepam retal 0,3 a 0,5 mg/kg{d ? ` (${fmt(d.diazepamRetal[0].mg)} a ${fmt(d.diazepamRetal[1].mg)} mg)` : ''}, máximo de 20 mg.</span>
          <span>• Não parou em 5 minutos: repetir 1 vez. Ventilador manual ao lado.</span>
        </div>
      </div>
      <section className="cartao" style={{ gap: 4 }}>
        <b>Continuou depois de 2 doses</b>
        <span style={{ fontSize: 14 }}>Fenitoína 20 mg/kg IV{d ? `: ${fmt(d.fenitoinaMg, 0)} mg` : ''}, só em soro fisiológico, em 20 minutos, com monitor. Alternativa: fenobarbital 20 mg/kg IV{d ? `: ${fmt(d.fenobarbitalMg, 0)} mg` : ''}. Não cedeu: intubar e UTI.</span>
      </section>
      <p style={{ fontSize: 'var(--fs-sm)' }}>Volumes em mL para ampola de 5 mg/mL (midazolam de 15 mg em 3 mL; diazepam de 10 mg em 2 mL). Conferir o rótulo: há midazolam de 1 mg/mL.</p>
      <div className="rotulo">Parou. Foi complexa?</div>
      <Checklist itens={['Durou 15 minutos ou mais', 'Só um lado do corpo', 'Repetiu em 24 horas', 'Menos de 6 meses ou mais de 5 anos', 'Já teve convulsão sem febre']} marcados={k} alternar={altK} />
      <div className="rotulo">Tem sinal de infecção no cérebro?</div>
      <Checklist itens={['Nuca dura, moleira tensa ou manchas roxas', 'Sonolento ou confuso por mais de 1 hora', 'Convulsão depois de vários dias de febre', 'Vacina incompleta', 'Já tomando antibiótico']} marcados={l} alternar={altL} />
      <div className={`resultado ${l.size ? 'r-alto' : k.size ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{l.size ? 'Pensar em meningite: punção lombar' : k.size ? 'Não é crise febril simples: investigar' : 'Crise febril simples'}</div>
        <div style={ESTILO_LINHAS}>
          <span>{l.size ? 'Doente ou com manchas: antibiótico na hora, sem esperar a punção.' : k.size ? 'Observar no hospital. Glicemia, sódio, cálcio e magnésio. Eletroencefalograma e ressonância se foi de um lado só.' : 'Procurar a causa da febre, como em qualquer criança. Sem eletroencefalograma, tomografia ou remédio contínuo. Acordou bem: alta com orientação.'}</span>
        </div>
      </div>
      <Fonte id="einstein-crise-epileptica-pediatria" />
      <Fonte id="einstein-status-epilepticus" />
      <Fonte id="msd-crise-febril" />
    </>
  )
}

function FebreSemFoco() {
  const [f, setF] = useState<number | null>(null)
  const [peso, setPeso] = useState('')
  const [m, alternar] = useConjunto()
  const r = f === null ? null : febreSemFoco(f, m.has(0), m.has(1))
  const d = dosesFebre(num(peso))
  const liquor = m.has(2)
  const mg = (t: string, v?: string) => (d && v ? `${t} (${v})` : t)
  return (
    <>
      <h2 className="titulo-secao">Febre sem foco (até 3 anos)</h2>
      <p style={{ fontSize: 'var(--fs-sm)' }}>Febre há menos de 7 dias com exame normal. Acima de 3 meses, vale para 39 °C ou mais.</p>
      <Opcoes titulo="Idade" opcoes={FEBRE_FAIXAS} valor={f} onChange={setF} />
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      <Checklist itens={['Cara de doente: mole, gemente, pele marmórea, perfusão lenta', 'Exames alterados (valores abaixo)', 'Líquor alterado']} marcados={m} alternar={alternar} />
      {r ? (
        <>
          <div className={`resultado ${r.conduta === 'sepse' || r.conduta === 'internar' ? 'r-alto' : r.conduta === 'oral' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
            <div className="resultado-rotulo">{r.conduta === 'sepse' ? 'Tratar como sepse, já' : r.conduta === 'internar' ? 'Internar com antibiótico na veia' : r.conduta === 'oral' ? 'Antibiótico por boca e reavaliar todo dia' : f === 1 ? 'Exames normais e bem: observar de perto' : 'Bem: colher e reavaliar todo dia'}</div>
            <div style={ESTILO_LINHAS}>
              {r.conduta === 'sepse' ? <span>• Antibiótico na 1ª hora, soro e UTI. Colher sem atrasar.</span> : null}
              {r.conduta === 'sepse' || r.conduta === 'internar' ? (
                f === 0 ? (
                  <span>• {mg('Cefotaxima 150 mg/kg por dia', d ? `${fmt(d.cefotaxima, 0)} mg por dia` : undefined)}. Ceftriaxona só se não houver cefotaxima: com icterícia ou cálcio na veia, não usar.</span>
                ) : (
                  <span>• {mg('Ceftriaxona 50 a 100 mg/kg por dia', d ? `${fmt(d.ceftriaxona[0], 0)} a ${fmt(d.ceftriaxona[1], 0)} mg por dia` : undefined)}.</span>
                )
              ) : null}
              {(r.conduta === 'sepse' || r.conduta === 'internar') && (liquor || f === 0) ? <span>• Líquor alterado: somar {mg('ampicilina 200 mg/kg por dia', d ? `${fmt(d.ampicilina, 0)} mg por dia, dividida` : undefined)}. Suspeita de herpes: {mg('aciclovir 10 mg/kg de 8 em 8 horas', d ? `${fmt(d.aciclovirDose, 0)} mg por dose` : undefined)}.</span> : null}
              {r.conduta === 'oral' ? <span>• {mg('Cefuroxima 30 mg/kg por dia', d ? `${fmt(d.cefuroxima, 0)} mg por dia, dividida em 2` : undefined)} ou {mg('amoxicilina com clavulanato 50 mg/kg por dia', d ? `${fmt(d.amoxiClav, 0)} mg por dia, dividida` : undefined)}. Não aceita: {mg('ceftriaxona 50 mg/kg IM por dia', d ? `${fmt(d.ceftriaxona[0], 0)} mg` : undefined)}.</span> : null}
              {r.conduta === 'observar' ? <span>• Alta só com família que volta. Reavaliar todo dia até sair a cultura.</span> : null}
            </div>
          </div>
          <div className="rotulo">Colher</div>
          <ul>{r.exames.map((e) => <li key={e}>{e}</li>)}</ul>
        </>
      ) : null}
      <div className="rotulo">Alterado é</div>
      <ul>
        <li>Leucócitos acima de 20.000 ou neutrófilos acima de 10.000 por mm³.</li>
        <li>Proteína C reativa acima de 5 mg/L ou procalcitonina acima de 0,3 ng/mL.</li>
        <li>Urina com nitrito, esterase, bactérias ou mais de 10.000 leucócitos por mL.</li>
      </ul>
      <Fonte id="einstein-fssl-2022" />
    </>
  )
}

function PneumoniaCrianca() {
  const [idade, setIdade] = useState('')
  const [fr, setFr] = useState('')
  const [sat, setSat] = useState('')
  const [peso, setPeso] = useState('')
  const [p, altP] = useConjunto()
  const r = avaliarPneumonia(num(idade), num(fr), num(sat), p.size)
  const d = dosesPneumonia(num(peso))
  const novo = (num(idade) ?? 99) < 2
  return (
    <>
      <h2 className="titulo-secao">Pneumonia na criança (até 5 anos)</h2>
      <div className="grade-2">
        <Campo rotulo="Idade" valor={idade} onChange={setIdade} unidade="meses" />
        <Campo rotulo="Respirações por minuto" valor={fr} onChange={setFr} unidade="/min" />
        <Campo rotulo="Saturação" valor={sat} onChange={setSat} unidade="%" />
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      </div>
      <Checklist itens={PNEUMONIA_PERIGO} marcados={p} alternar={altP} />
      {r ? (
        <div className={`resultado ${r.conduta === 'internar' ? 'r-alto' : r.conduta === 'casa' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{r.conduta === 'internar' ? 'Internar' : r.conduta === 'casa' ? 'Pneumonia: tratar em casa' : 'Sem respiração rápida'}</div>
          <div style={ESTILO_LINHAS}>
            {r.conduta === 'internar' && !novo ? (
              <>
                <span>• Ampicilina 50 mg/kg IV de 6 em 6 horas{d ? `: ${fmt(d.ampicilinaDose, 0)} mg por dose` : ''}.</span>
                <span>• Ou penicilina cristalina 150.000 UI/kg por dia{d ? `: ${fmt(d.penicilinaDoseUi, 0)} UI de 6 em 6 horas` : ', de 6 em 6 horas'}.</span>
                <span>• Muito grave, vacina incompleta ou HIV: ceftriaxona. Raio-X de tórax. Oxigênio com saturação abaixo de 92%.</span>
              </>
            ) : null}
            {r.conduta === 'internar' && novo ? <span>• Menos de 2 meses: ampicilina ou penicilina cristalina + gentamicina 7,5 mg/kg por dia{d ? `: ${fmt(d.gentamicinaDose)} mg de 12 em 12 horas` : ', de 12 em 12 horas'}. Na 1ª semana de vida, conferir a dose com o neonatologista.</span> : null}
            {r.conduta === 'casa' ? (
              <>
                <span>• Amoxicilina 50 mg/kg por dia, 7 dias{d ? `: ${fmt(d.amoxicilina8h, 0)} mg de 8 em 8 horas, ou ${fmt(d.amoxicilina12h, 0)} mg de 12 em 12` : ''}.</span>
                <span>• Ver de novo em 48 a 72 horas, ou antes se piorar.</span>
              </>
            ) : null}
            {r.conduta === 'sem-criterio' ? <span>Limite para a idade: {r.limite} por minuto. Pensar em resfriado ou bronquite. Reavaliar se piorar.</span> : null}
          </div>
        </div>
      ) : idade !== '' && fr !== '' ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Vale para menores de 5 anos. Conferir idade, respiração e saturação.</div></div> : null}
      <ul>
        <li>Chiado em menor de 2 anos com coriza: pensar em bronquiolite antes.</li>
        <li>Contar a respiração por 1 minuto inteiro, sem choro e sem febre.</li>
        <li>O Einstein usa amoxicilina a 90 mg/kg por dia, de 12 em 12 horas.</li>
        <li>Alergia grave à penicilina: azitromicina 10 mg/kg por dia por 5 dias, ou clindamicina.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}><Link to="/calculadoras/antibioticos" className="botao-link">Converter a dose para mL →</Link></div>
      <Fonte id="sbp-pneumonia-2022" />
      <Fonte id="einstein-pneumonia-crianca" />
    </>
  )
}

function Ictericia() {
  const [ig, setIg] = useState<number | null>(null)
  const [horas, setHoras] = useState('')
  const [bt, setBt] = useState('')
  const [m, alternar] = useConjunto()
  const r = ig === null ? null : avaliarIctericia(num(horas), num(bt), ig === 1, m.has(0))
  const enc = m.has(1)
  const direta = m.has(2)
  const nivel = enc || r?.conduta === 'exsanguineo-ja' || r?.conduta === 'exsanguineo' ? 'r-alto' : r?.conduta === 'fototerapia' ? 'r-intermediario' : 'r-baixo'
  return (
    <>
      <h2 className="titulo-secao">Icterícia do recém-nascido (35 semanas ou mais)</h2>
      <Opcoes titulo="Idade gestacional ao nascer" opcoes={['35 a 37 semanas', '38 semanas ou mais']} valor={ig} onChange={setIg} />
      <div className="grade-2">
        <Campo rotulo="Horas de vida" valor={horas} onChange={setHoras} unidade="horas" />
        <Campo rotulo="Bilirrubina total" valor={bt} onChange={setBt} unidade="mg/dL" />
      </div>
      <Checklist itens={['Doença hemolítica, G-6-PD, asfixia, letargia, temperatura instável, sepse, acidose ou albumina abaixo de 3', 'Sinal de lesão no cérebro: letargia, choro agudo, corpo arqueado, não mama', 'Bilirrubina direta acima de 1, xixi escuro ou cocô branco']} marcados={m} alternar={alternar} />
      {direta ? <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Colestase é sempre doença. Ultrassom e gastro pediátrico com urgência: atresia de vias biliares se opera antes de 6 semanas de vida.</div></div> : null}
      {r || enc ? (
        <div className={`resultado ${nivel}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{enc || r?.conduta === 'exsanguineo-ja' ? 'Exsanguineotransfusão imediata' : r?.conduta === 'exsanguineo' ? 'Nível de exsanguineotransfusão' : r?.conduta === 'fototerapia' ? 'Indicar fototerapia' : 'Abaixo do limite de fototerapia'}</div>
          <div style={ESTILO_LINHAS}>
            {r ? <span>• Limites para esta idade: fototerapia {fmt(r.foto)} e exsanguineotransfusão {fmt(r.exsanguineo)} mg/dL.</span> : null}
            {enc || r?.conduta === 'exsanguineo-ja' || r?.conduta === 'exsanguineo' ? <span>• Fototerapia intensiva já, enquanto prepara o sangue. UTI neonatal.</span> : null}
            {r?.redosar ? <span>• Dosar de novo em {r.redosar} horas.</span> : null}
            {r?.precoce ? <span>• Icterícia antes de 24 horas é doença: investigar hemólise.</span> : null}
            {r && !r.precoce && r.investigar ? <span>• Investigar a causa: tipo sanguíneo, Coombs direto, hemograma com reticulócitos.</span> : null}
            {r?.conduta === 'observar' && !enc ? <span>• Ver de novo em 24 a 48 horas, com peso e mamada.</span> : null}
          </div>
        </div>
      ) : horas !== '' && bt !== '' && ig !== null ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>A tabela vai até 7 dias (168 horas). Usar horas de vida, não dias.</div></div> : null}
      <div className="rotulo">Fototerapia</div>
      <ul>
        <li>Olhos cobertos, fralda pequena, aparelho a até 30 cm. Temperatura a cada 3 horas e peso todo dia. Parar para mamar.</li>
        <li>Suspender até o 5º dia: 11,5 ou menos (38 semanas ou mais) ou 9,5 ou menos (35 a 37). Depois do 5º dia: 14 ou menos.</li>
        <li>Prematuro abaixo de 35 semanas tem outra tabela: a fototerapia começa com 5 a 12 mg/dL, conforme a idade gestacional corrigida.</li>
      </ul>
      <p style={{ fontSize: 'var(--fs-sm)' }}>Entre duas idades da tabela, o app usa o limite da idade menor, que é o mais seguro.</p>
      <Fonte id="sbp-hiperbilirrubinemia-2021" />
      <Fonte id="jundiai-ictericia-2023" />
    </>
  )
}

function Cronometro({ aoMudar }: { aoMudar: (s: number | null) => void }) {
  const [inicio, setInicio] = useState<number | null>(null)
  const [seg, setSeg] = useState(0)
  useEffect(() => {
    if (inicio === null) return
    const t = setInterval(() => {
      const s = Math.floor((Date.now() - inicio) / 1000)
      setSeg(s)
      aoMudar(s)
    }, 500)
    return () => clearInterval(t)
  }, [inicio, aoMudar])
  const parar = () => {
    setInicio(null)
    setSeg(0)
    aoMudar(null)
  }
  return (
    <section className="cartao" style={{ gap: 8 }}>
      <div style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 40, lineHeight: 1 }} role="timer">{Math.floor(seg / 60)}:{String(seg % 60).padStart(2, '0')}</div>
      <button type="button" className={`botao ${inicio === null ? 'botao-primario' : 'botao-secundario'}`} onClick={() => (inicio === null ? setInicio(Date.now()) : parar())}>{inicio === null ? 'Nasceu: iniciar o relógio' : 'Zerar'}</button>
    </section>
  )
}

function ReanimacaoNeonatal() {
  const [peso, setPeso] = useState('')
  const [seg, setSeg] = useState<number | null>(null)
  const d = reanimacaoRn(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Reanimação do recém-nascido (34 semanas ou mais)</h2>
      <Cronometro aoMudar={setSeg} />
      {seg !== null ? (
        <div className={`resultado ${seg < 60 ? 'r-alto' : 'r-intermediario'}`} aria-live="off" style={ESTILO_RES}>
          <div className="resultado-rotulo">{seg < 60 ? 'Minuto de ouro: não respira, ventilar antes de 60 segundos' : `Saturação esperada agora: ${alvoSaturacaoRn(seg)}`}</div>
        </div>
      ) : null}
      <Campo rotulo="Peso estimado" valor={peso} onChange={setPeso} unidade="kg" />
      {peso !== '' && !d ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Peso em kg, de 1,5 a 6. Exemplo: 3,2.</div></div> : null}
      {d ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Deixar pronto</div>
          <div style={ESTILO_LINHAS}>
            <span>• Adrenalina: 1 mL da ampola + 9 mL de soro fisiológico. Na veia umbilical: {fmt(d.adrenalinaIvMl, 2)} mL, e 3 mL de soro depois.</span>
            <span>• Pela cânula, só enquanto não tem veia, uma vez: {fmt(d.adrenalinaTraquealMl)} mL.</span>
            <span>• Soro fisiológico: {fmt(d.soroMl, 0)} mL em 5 a 10 minutos, se perdeu sangue ou está em choque.</span>
            <span>• Cânula {d.canula} mm, {d.profundidadeCm} cm no lábio.{d.mascaraLaringea ? ' Máscara laríngea nº 1.' : ' Pequeno demais para máscara laríngea.'}</span>
          </div>
        </div>
      ) : null}
      <div className="rotulo">1. Ao nascer: respira ou chora? Está firme?</div>
      <ul>
        <li><b>Sim:</b> pele a pele, clampear o cordão com 60 segundos ou mais.</li>
        <li><b>Não:</b> esfregar as costas por cerca de 15 segundos, antes de clampear. Respirou: clampear com 60 segundos ou mais. Não respirou: clampear e levar à mesa.</li>
        <li>Mecônio não muda nada: sem aspirar na saída da cabeça nem a traqueia de rotina.</li>
      </ul>
      <div className="rotulo">2. Na mesa, em até 30 segundos</div>
      <ul>
        <li>Calor (36,5 a 37,5 °C), secar, posicionar o pescoço. Aspirar só se houver obstrução. Ver a respiração e a frequência cardíaca.</li>
      </ul>
      <div className="rotulo">3. Não respira bem ou frequência abaixo de 100: ventilar</div>
      <ul>
        <li>Com máscara, em ar ambiente. 30 a 60 por minuto, pressão de 20 a 30 cmH₂O, PEEP de 5. Oxímetro na mão direita.</li>
        <li>Reavaliar em 30 segundos. Não melhorou: ajustar a máscara, abrir a via aérea, subir a pressão de 5 em 5 (até 40). Só depois subir o oxigênio, de 20 em 20%.</li>
        <li>Continua: máscara laríngea ou intubar. Cada tentativa, no máximo 30 segundos. Depois de intubar, oxigênio a 60%.</li>
      </ul>
      <div className="rotulo">4. Frequência abaixo de 60 depois de 30 segundos bem ventilado</div>
      <ul>
        <li>Intubar, oxigênio a 100%. Dois polegares no terço inferior do esterno: 3 compressões para 1 ventilação, por 60 segundos.</li>
        <li>Ainda abaixo de 60: adrenalina na veia, repetir a cada 3 a 5 minutos.</li>
        <li>Sem resposta: rever cânula, pressão, pneumotórax e perda de sangue.</li>
      </ul>
      <div className="rotulo">Saturação esperada (mão direita)</div>
      <ul>{ALVO_SATURACAO_RN.map(([m, a]) => <li key={m}>{m} minutos: {a}</li>)}</ul>
      <ul>
        <li>Sem batimento apesar de tudo certo: discutir a parada com a equipe e a família por volta de 20 minutos.</li>
      </ul>
      <p style={{ fontSize: 'var(--fs-sm)' }}>Abaixo de 34 semanas a sequência é outra. O relógio só ajuda: não substitui alguém marcando o tempo.</p>
      <Fonte id="sbp-reanimacao-2026" />
    </>
  )
}

function AsmaCrianca() {
  const [peso, setPeso] = useState('')
  const [idade, setIdade] = useState('')
  const [g, altG] = useConjunto()
  const d = dosesAsmaCrianca(num(peso), num(idade))
  const faixa = (a: readonly [number, number], u: string) => (a[0] === a[1] ? `${fmt(a[0])} ${u}` : `${fmt(a[0])} a ${fmt(a[1])} ${u}`)
  return (
    <>
      <h2 className="titulo-secao">Crise de asma na criança</h2>
      <div className="grade-2">
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <Campo rotulo="Idade" valor={idade} onChange={setIdade} unidade="anos" />
      </div>
      <div className="rotulo">Tem sinal grave?</div>
      <Checklist itens={['Saturação abaixo de 92%', 'Fala palavra por palavra, não mama ou não bebe', 'Tiragem importante', 'Agitado, confuso ou sonolento', 'Peito quase sem som']} marcados={g} alternar={altG} />
      <div className={`resultado ${g.size ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{g.has(3) || g.has(4) ? 'Risco de parada: sala vermelha e UTI' : g.size ? 'Crise grave' : 'Leve ou moderada'}</div>
        <div style={ESTILO_LINHAS}>
          <span>• Salbutamol com espaçador{d ? `: ${g.size ? d.salbutamolGrave : d.salbutamol}` : ''}, a cada 20 minutos, 3 vezes. Não consegue: nebulizar 2,5 mg.</span>
          <span>• Prednisolona 1 a 2 mg/kg por boca, já{d ? `: ${faixa(d.prednisolonaMg, 'mg')} = ${faixa(d.prednisolonaMl, 'mL')} da solução de 3 mg/mL` : ''}. 1 vez ao dia, por 3 a 5 dias.</span>
          {g.size ? (
            <>
              <span>• Ipratrópio junto na nebulização{d ? `: ${d.ipratropioMcg} mcg` : ''}, nas primeiras 2 a 3 horas.</span>
              <span>• Oxigênio abaixo de 92%, para ficar entre 94 e 98%.</span>
              <span>• Não cedeu: sulfato de magnésio 25 a 75 mg/kg IV em 20 a 30 minutos{d ? `: ${faixa(d.magnesioMg, 'mg')} = ${faixa(d.magnesioMl, 'mL')} da ampola a 50%, diluir` : ''}, com monitor de pressão. Máximo de 2 g.</span>
              <span>• Vomita ou não engole: hidrocortisona 2 a 4 mg/kg IV{d ? ` (${fmt(d.hidrocortisonaMg[0], 0)} a ${fmt(d.hidrocortisonaMg[1], 0)} mg)` : ''} a cada 4 a 6 horas.</span>
            </>
          ) : null}
        </div>
      </div>
      <ul>
        <li>Sem boa resposta em 3 a 4 horas: internar.</li>
        <li>Menor de 2 anos, 1º chiado, com coriza: pensar em bronquiolite. <Link to="/plantao/bronquiolite">Abrir a tela</Link>.</li>
        <li>Chiado de um lado só, começo súbito: corpo estranho.</li>
        <li>Alta: corticoide inalatório ou budesonida-formoterol, conferir a técnica, plano escrito, retorno em 1 a 2 dias.</li>
      </ul>
      <Fonte id="sorocaba-asma-pediatria-2024" />
      <Fonte id="pcdt-asma-2026" />
    </>
  )
}

function ItuCrianca() {
  const [idade, setIdade] = useState('')
  const [peso, setPeso] = useState('')
  const [f, altF] = useConjunto()
  const [g, altG] = useConjunto()
  const meses = num(idade)
  const r = condutaItuCrianca(meses, f.has(0), g.size)
  const d = dosesItuCrianca(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Infecção urinária na criança</h2>
      <div className="grade-2">
        <Campo rotulo="Idade" valor={idade} onChange={setIdade} unidade="meses" />
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      </div>
      <Checklist itens={['Teve febre']} marcados={f} alternar={altF} />
      <div className="rotulo">Precisa de remédio na veia?</div>
      <Checklist itens={ITU_VENOSO} marcados={g} alternar={altG} />
      {r ? (
        <div className={`resultado ${r.via === 'venoso' ? 'r-alto' : r.via === 'oral-febril' ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{r.via === 'venoso' ? 'Internar, antibiótico na veia' : r.via === 'oral-febril' ? 'Com febre: tratar em casa como pielonefrite' : 'Sem febre: cistite, tratar em casa'}</div>
          <div style={ESTILO_LINHAS}>
            {r.via === 'venoso' ? (
              meses! < 3 ? (
                <span>• Menor de 3 meses: cefotaxima 150 mg/kg por dia{d ? `: ${fmt(d.cefotaxima8h, 0)} mg de 8 em 8 horas` : ', de 8 em 8 horas'}. Hemograma, hemocultura e pesar o líquor.</span>
              ) : (
                <span>• Ceftriaxona 50 mg/kg 1 vez ao dia{d ? `: ${fmt(d.ceftriaxonaDia, 0)} mg` : ''}. Passar para boca depois de 72 horas, com 24 horas sem febre.</span>
              )
            ) : r.via === 'oral-febril' ? (
              <>
                <span>• Cefuroxima 30 mg/kg por dia{d ? `: ${fmt(d.cefuroxima12h, 0)} mg de 12 em 12 horas` : ', de 12 em 12 horas'}.</span>
                <span>• Ou amoxicilina com clavulanato 50 mg/kg por dia{d ? `: ${fmt(d.amoxiClav8h, 0)} mg de 8 em 8 horas` : ', de 8 em 8 horas'}.</span>
              </>
            ) : (
              <span>• Cefalexina 50 a 100 mg/kg por dia{d ? `: ${d.cefalexina6h[0] === d.cefalexina6h[1] ? fmt(d.cefalexina6h[0], 0) : `${fmt(d.cefalexina6h[0], 0)} a ${fmt(d.cefalexina6h[1], 0)}`} mg de 6 em 6 horas` : ', de 6 em 6 horas'}.</span>
            )}
            <span>• Por {r.dias}. Ajustar pela cultura.</span>
            {r.via !== 'venoso' ? <span>• Alergia: sulfametoxazol com trimetoprima, 8 a 12 mg/kg por dia de trimetoprima{d ? `: ${fmt(d.trimetoprima12h[0], 0)} a ${fmt(d.trimetoprima12h[1], 0)} mg de trimetoprima de 12 em 12 horas` : ''}.</span> : null}
            {r.ultrassom ? <span>• Ultrassom de rins e vias urinárias depois de tratar.</span> : null}
          </div>
        </div>
      ) : null}
      <div className="rotulo">Como colher</div>
      <ul>
        <li>Sem controle do xixi: sonda ou aparar o jato. Com controle: jato médio. Saco, só em último caso.</li>
        <li>Positivo: acima de 100.000 no jato médio, 50.000 na sonda, 1.000 na punção.</li>
        <li>Urina sugestiva: nitrito, esterase, bactérias ou mais de 10.000 leucócitos por mL.</li>
        <li>Sem melhora em 48 horas: ultrassom na hora.</li>
      </ul>
      <Fonte id="einstein-itu-crianca" />
    </>
  )
}

const QUADROS_FALCIFORME = ['Dor forte', 'Febre', 'Dor no peito, tosse ou falta de ar', 'Palidez súbita com baço grande', 'Palidez súbita sem baço grande', 'Fraqueza, fala enrolada, convulsão', 'Ereção dolorosa que não passa']

function Falciforme() {
  const [q, setQ] = useState<number | null>(null)
  const [peso, setPeso] = useState('')
  const d = dosesFalciforme(num(peso))
  const nomes = ['Crise de dor', 'Febre: sepse até prova em contrário', 'Síndrome torácica aguda', 'Sequestro do baço', 'Crise aplástica', 'AVC', 'Priapismo']
  return (
    <>
      <h2 className="titulo-secao">Doença falciforme na emergência</h2>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      <Opcoes titulo="O que trouxe" opcoes={QUADROS_FALCIFORME} valor={q} onChange={setQ} />
      {q !== null ? (
        <div className="resultado r-alto" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{nomes[q]}</div>
          <div style={ESTILO_LINHAS}>
            {q === 0 ? (
              <>
                <span>• Acreditar na dor e medicar na chegada, antes dos exames.</span>
                <span>• Dipirona 15 a 25 mg/kg{d ? ` (${fmt(d.dipirona[0], 0)} a ${fmt(d.dipirona[1], 0)} mg)` : ''} de 6 em 6 horas + ibuprofeno 10 mg/kg{d ? ` (${fmt(d.ibuprofeno, 0)} mg)` : ''} de 8 em 8, se o rim é bom.</span>
                <span>• Dor forte (7 ou mais): morfina 0,05 a 0,1 mg/kg{d ? ` (${fmt(d.morfina[0])} a ${fmt(d.morfina[1])} mg)` : ''}, máximo de 10 mg. Rever em 15 a 30 minutos e repetir até aliviar, vigiando a respiração. Manter a cada 4 horas.</span>
                <span>• Hidratar por boca, ou só a manutenção na veia: soro demais leva à síndrome torácica. Oxigênio só com saturação baixa.</span>
                <span>• Não transfundir por dor. Aquecer, soprar no espirômetro (10 vezes a cada 2 horas).</span>
              </>
            ) : q === 1 ? (
              <>
                <span>• 38 °C ou mais: hemocultura e antibiótico na 1ª hora, sem esperar o resultado.</span>
                <span>• Ceftriaxona 50 a 75 mg/kg por dia{d ? `: ${fmt(d.ceftriaxonaDia[0], 0)} a ${fmt(d.ceftriaxonaDia[1], 0)} mg` : ''}, máximo de 4 g. Meningite: 100 mg/kg por dia.</span>
                <span>• Hemograma com reticulócitos, raio-X de tórax, urina. Palpar o baço.</span>
                <span>• Internar: menor de 3 anos, acima de 38,2 °C, toxemia, foco no pulmão ou família sem como voltar.</span>
              </>
            ) : q === 2 ? (
              <>
                <span>• Infiltrado novo no raio-X com sintoma respiratório. Pode aparecer no 2º ou 3º dia de uma crise de dor.</span>
                <span>• Oxigênio para ficar acima de 93%. Abaixo disso: UTI.</span>
                <span>• Ceftriaxona{d ? ` ${fmt(d.ceftriaxonaDia[0], 0)} a ${fmt(d.ceftriaxonaDia[1], 0)} mg por dia` : ' 50 a 75 mg/kg por dia'} + azitromicina.</span>
                <span>• Transfundir se a hemoglobina caiu 1,5 ou mais e está abaixo de 9. Piorando ou já com 9 ou mais: transfusão de troca, com hematologista.</span>
                <span>• Tratar a dor sem sedar demais. Pouco soro.</span>
              </>
            ) : q === 3 ? (
              <>
                <span>• Choque por sangue preso no baço. Mata em horas.</span>
                <span>• Expansor 10 a 15 mL/kg{d ? `: ${fmt(d.expansor[0], 0)} a ${fmt(d.expansor[1], 0)} mL` : ''}, já.</span>
                <span>• Hemácias 10 mL/kg{d ? `: ${fmt(d.hemacias, 0)} mL` : ''}, para chegar a 6 ou 7, não ao normal: o baço devolve o sangue depois.</span>
                <span>• Volta em metade dos casos: hematologista decide a retirada do baço.</span>
              </>
            ) : q === 4 ? (
              <>
                <span>• Reticulócitos muito baixos, em geral por parvovírus B19. Isolar de gestantes.</span>
                <span>• Transfusão simples se há sintoma ou queda grande. Recupera em 7 a 10 dias.</span>
              </>
            ) : q === 5 ? (
              <>
                <span>• Tomografia já. Transfusão de troca, para baixar a hemoglobina S a menos de 30%. Sem troca disponível: transfusão simples, sem passar de 10 de hemoglobina.</span>
                <span>• Não atrasar por exame. Hematologista e neurologista.</span>
              </>
            ) : (
              <>
                <span>• Até 2 horas: urinar, hidratar, banho morno, analgesia, caminhar.</span>
                <span>• Mais de 2 a 4 horas: emergência urológica, aspirar o corpo cavernoso. Demora causa impotência.</span>
              </>
            )}
          </div>
        </div>
      ) : null}
      <ul>
        <li>Pedir sempre: hemoglobina e reticulócitos, comparar com o de costume, tipagem com fenótipo.</li>
        <li>Sangue: filtrado e fenotipado (Rh e Kell).</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}><Link to="/doencas/doenca-falciforme" className="botao-link">Acompanhamento: hidroxiureia, penicilina e vacinas →</Link></div>
      <Fonte id="pcdt-falciforme-2024" />
      <Fonte id="rbps-falciforme-emergencia" />
    </>
  )
}

function Trauma() {
  const [fc, setFc] = useState('')
  const [pas, setPas] = useState('')
  const [horas, setHoras] = useState('')
  const [m, alt] = useConjunto()
  const r = choqueTrauma(num(fc), num(pas), m.has(0), m.has(1))
  const h = num(horas)
  return (
    <>
      <h2 className="titulo-secao">Trauma: atendimento inicial (xABCDE)</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Achou um problema que mata, trate antes de passar para a letra seguinte. Piorou: volte para o x.</div></div>
      <div className="grade-2">
        <Campo rotulo="Pulso" valor={fc} onChange={setFc} unidade="bpm" />
        <Campo rotulo="PA sistólica" valor={pas} onChange={setPas} unidade="mmHg" />
        <Campo rotulo="Tempo desde o trauma" valor={horas} onChange={setHoras} unidade="horas" />
      </div>
      <Checklist itens={['FAST com líquido livre', 'Ferimento penetrante no tronco']} marcados={m} alternar={alt} />
      {r ? (
        <div className={`resultado ${r.macica ? 'r-alto' : r.choque ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{r.macica ? 'Ativar a transfusão maciça' : r.choque ? 'Provável choque' : 'Sem sinal de choque agora'}</div>
          <div style={ESTILO_LINHAS}>
            <span>• Índice de choque {fmt(r.indice, 2)} (0,8 ou mais sugere choque). Escore ABC {r.abc} de 4 (2 ou mais ativa o protocolo).</span>
            {r.choque || r.macica ? <span>• Sangue cedo. Cristaloide só de 250 a 500 mL por vez, sem passar de 1 litro.</span> : <span>• Repetir a cada poucos minutos. Jovem, atleta, gestante e quem usa betabloqueador enganam.</span>}
            {r.choque || r.macica ? (
              h === undefined ? <span>• Ácido tranexâmico, se o trauma foi há menos de 3 horas.</span>
              : h <= 3 ? <span>• Ácido tranexâmico já: 1 g IV em 10 minutos e mais 1 g em 8 horas. O ATLS novo aceita 2 g de uma vez.</span>
              : <span>• Passou de 3 horas: não começar ácido tranexâmico, pode piorar.</span>
            ) : null}
          </div>
        </div>
      ) : null}
      <div className="rotulo">x: sangramento externo grave</div>
      <ul><li>Apertar direto. Não parou no membro: torniquete 5 a 8 cm acima da ferida, sobre a pele, até sumir o pulso. Anotar a hora.</li></ul>
      <div className="rotulo">A: via aérea e pescoço</div>
      <ul>
        <li>Oxigênio, aspirar, levantar a mandíbula sem esticar o pescoço.</li>
        <li>Intubar: Glasgow 8 ou menos, obstrução, queimadura de via aérea. Está chocado: repor antes, porque o remédio da intubação derruba a pressão.</li>
        <li>Não conseguiu: cricotireoidostomia.</li>
        <li>Colar: usar se há dor no pescoço, déficit, rebaixamento ou outra dor que distrai. No baixo risco, não precisa.</li>
      </ul>
      <div className="rotulo">B: respiração</div>
      <ul>
        <li><b>Pneumotórax hipertensivo</b> (falta de ar, pressão baixa, um lado sem som): tratar sem esperar o raio-X. Agulha no 5º espaço, um pouco à frente da linha axilar média, e depois dreno.</li>
        <li><b>Pneumotórax aberto:</b> curativo preso em 3 lados e dreno em outro lugar.</li>
        <li><b>Hemotórax maciço:</b> dreno e sangue. Mais de 1.500 mL na saída, ou 200 mL por hora: cirurgia.</li>
      </ul>
      <div className="rotulo">C: circulação</div>
      <ul>
        <li>2 veias calibrosas (ou intraóssea), tipagem, lactato, gasometria, beta-hCG na mulher.</li>
        <li>Procurar o sangue: tórax, abdome, pelve, coxa e chão. FAST e raio-X de tórax e pelve na sala.</li>
        <li>Pelve instável ou dolorida no choque: cinta ou lençol na altura dos trocanteres. Não ficar balançando.</li>
        <li>Choque com FAST positivo: centro cirúrgico, não tomografia.</li>
        <li>Penetrante, sem trauma de crânio: aceitar pressão média de 50 a 60 até parar o sangramento. Com trauma de crânio: nunca.</li>
        <li>Repor cálcio junto com o sangue.</li>
      </ul>
      <div className="rotulo">D: neurológico</div>
      <ul><li>Glasgow, pupilas, mexe os 4 membros, glicemia. <Link to="/plantao/trauma-cranio">Trauma de crânio</Link>.</li></ul>
      <div className="rotulo">E: expor e aquecer</div>
      <ul><li>Tirar toda a roupa, virar em bloco, ver as costas. Cobrir, aquecer a sala e o soro.</li></ul>
      <div className="rotulo">Depois</div>
      <ul>
        <li>Alergia, remédios, doenças, última refeição, o que aconteceu. Exame da cabeça aos pés.</li>
        <li>Sem cirurgião ou sem sangue: pedir a transferência cedo, sem atrasar por tomografia.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/plantao/transfusao-macica" className="botao-link">Transfusão maciça →</Link>
        <Link to="/plantao/fratura-exposta" className="botao-link">Fratura exposta →</Link>
        <Link to="/plantao/tetano" className="botao-link">Tétano →</Link>
      </div>
      <Fonte id="medway-atls11" />
      <Fonte id="afya-atls-2025" />
    </>
  )
}

function TraumaCranio() {
  const [quem, setQuem] = useState<number | null>(null)
  const [u, altU] = useConjunto()
  const [o, altO] = useConjunto()
  const [a2, altA2] = useConjunto()
  const [m2, altM2] = useConjunto()
  const [a3, altA3] = useConjunto()
  const [m3, altM3] = useConjunto()
  const [s, altS] = useConjunto()
  const [peso, setPeso] = useState('')
  const adulto = tomografiaAdulto(u.size, o)
  const bebe = quem === 1
  const c = bebe ? TCE_CRIANCA.menor2 : TCE_CRIANCA.maior2
  const crianca = tomografiaCrianca((bebe ? a2 : a3).size, (bebe ? m2 : m3).size, s.size)
  const d = dosesHerniacao(num(peso))
  const nivel = quem === 0 ? (adulto === '1h' ? 'r-alto' : adulto === 'nao' ? 'r-baixo' : 'r-intermediario') : crianca === 'fazer' ? 'r-alto' : crianca === 'observar' ? 'r-intermediario' : 'r-baixo'
  return (
    <>
      <h2 className="titulo-secao">Trauma de crânio</h2>
      <Opcoes titulo="Paciente" opcoes={['16 anos ou mais', 'Menos de 2 anos', '2 a 15 anos']} valor={quem} onChange={setQuem} />
      {quem === 0 ? (
        <>
          <div className="rotulo">Tomografia na hora</div>
          <Checklist itens={TCE_1H} marcados={u} alternar={altU} />
          <div className="rotulo">Outros riscos</div>
          <Checklist itens={TCE_8H} marcados={o} alternar={altO} />
        </>
      ) : null}
      {quem === 1 || quem === 2 ? (
        <>
          <div className="rotulo">Sinal de alto risco</div>
          <Checklist key={`a${quem}`} itens={c.alto} marcados={bebe ? a2 : a3} alternar={bebe ? altA2 : altA3} />
          <div className="rotulo">Risco médio</div>
          <Checklist key={`m${quem}`} itens={c.medio} marcados={bebe ? m2 : m3} alternar={bebe ? altM2 : altM3} />
          <div className="rotulo">Sempre pede tomografia</div>
          <Checklist itens={TCE_CRIANCA_SEMPRE} marcados={s} alternar={altS} />
        </>
      ) : null}
      {quem !== null ? (
        <div className={`resultado ${nivel}`} aria-live="polite" style={ESTILO_RES}>
          {quem === 0 ? (
            <>
              <div className="resultado-rotulo">{adulto === '1h' ? 'Tomografia em até 1 hora' : adulto === '8h' ? 'Tomografia em até 8 horas' : adulto === 'idoso' ? 'Idoso: na dúvida, fazer tomografia' : 'Não precisa de tomografia agora'}</div>
              <div style={ESTILO_LINHAS}>
                {adulto === '1h' ? <span>• Lesão na imagem, déficit ou fratura: neurocirurgia sem esperar o laudo. Imagem do pescoço junto, se houver dor, déficit ou rebaixamento.</span> : null}
                {adulto === '8h' ? <span>• Observar com Glasgow repetido até o exame. Piorou: fazer na hora.</span> : null}
                {o.has(0) && adulto !== 'nao' ? <span>• Anticoagulante com tomografia normal: não repetir de rotina. Sangramento tardio em cerca de 1,7%. Alta com alguém junto e orientação. Sangrou: reverter.</span> : null}
                {adulto === 'idoso' ? <span>• Queda da própria altura sem desmaio engana no idoso. A regra canadense não foi feita para esse caso.</span> : null}
                {adulto === 'nao' ? <span>• Alta com Glasgow 15, alguém junto e os sinais de alarme por escrito.{o.has(4) ? ' Mecanismo perigoso: observar algumas horas antes.' : ''}</span> : null}
              </div>
            </>
          ) : (
            <>
              <div className="resultado-rotulo">{crianca === 'fazer' ? 'Fazer tomografia' : crianca === 'observar' ? 'Observar por 4 a 6 horas ou tomografia' : 'Não precisa de tomografia'}</div>
              <div style={ESTILO_LINHAS}>
                {crianca === 'observar' ? <span>• Preferir a tomografia se tem mais de um item, piorou na observação, tem menos de 3 meses ou os pais preferem.</span> : null}
                {crianca === 'observar' ? <span>• Contar as 6 horas a partir da batida.</span> : null}
                {crianca === 'nao' ? <span>• Alta com orientação e sinais de alarme por escrito. A regra acerta mais de 99,9%.</span> : null}
                {s.has(1) ? <span>• Suspeita de violência: internar, raio-X do esqueleto se menor de 2 anos, fundo de olho, notificar e chamar o Conselho Tutelar.</span> : null}
              </div>
            </>
          )}
        </div>
      ) : null}
      <details className="cartao" style={{ gap: 8 }}>
        <summary style={{ fontWeight: 700 }}>Grave (Glasgow 8 ou menos) ou piorando</summary>
        <ul>
          <li>Intubar, oxigênio, capnografia: PaCO₂ entre 35 e 40. Não hiperventilar, só por minutos na herniação.</li>
          <li>Pressão sistólica: 110 ou mais dos 15 aos 49 anos e acima de 70; 100 ou mais dos 50 aos 69. Criança até 10 anos: acima de 70 + 2 × idade.</li>
          <li>Cabeceira a 30 graus, pescoço reto, sem febre, glicemia normal.</li>
          <li>Ácido tranexâmico 2 g IV, só nas primeiras 3 horas (ATLS novo).</li>
          <li>Anticonvulsivante na fase inicial: fenitoína ou levetiracetam. Corticoide: não.</li>
        </ul>
        <div className="rotulo">Pupila dilatou ou Glasgow caiu 2 pontos: herniação</div>
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <ul>
          <li>Manitol a 20%, 0,5 a 1 g/kg em 20 a 30 minutos{d ? <>: <b>{fmt(d.manitolMl[0], 0)} a {fmt(d.manitolMl[1], 0)} mL</b> ({fmt(d.manitolG[0])} a {fmt(d.manitolG[1])} g)</> : ''}. Não usar com pressão baixa.</li>
          <li>Criança, ou pressão baixa: salina a 3%, 2 a 5 mL/kg em 10 a 20 minutos{d && (quem === 1 || quem === 2) ? <>: <b>{fmt(d.salina3Ml[0], 0)} a {fmt(d.salina3Ml[1], 0)} mL</b></> : ''}.</li>
          <li>Neurocirurgia na linha enquanto faz.</li>
        </ul>
      </details>
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/calculadoras/glasgow" className="botao-link">Glasgow →</Link>
        <Link to="/doencas/batida-cabeca" className="botao-link">Concussão e orientações de alta →</Link>
      </div>
      <Fonte id="bjihs-tce-leve-2026" />
      <Fonte id="hinsg-tce-2026" />
      <Fonte id="fiocruz-tce-crianca-2026" />
      <Fonte id="afya-atls-2025" />
    </>
  )
}

const QUEIMADO_QUEM: Queimado[] = ['adulto', 'maior50', 'crianca']

function Queimadura() {
  const [quem, setQuem] = useState<number | null>(0)
  const [peso, setPeso] = useState('')
  const [scq, setScq] = useState('')
  const [horas, setHoras] = useState('')
  const [g, altG] = useConjunto()
  const p = QUEIMADO_QUEM[quem ?? 0]
  const r = hidratacaoQueimado(num(peso), num(scq), num(horas), p, g.has(2))
  const ml = (n: number) => `${fmt(n, 0)} mL`
  const centro = g.size > 0 || !!r?.centro
  return (
    <>
      <h2 className="titulo-secao">Queimadura</h2>
      <div className="aviso aviso-vermelho" role="note"><IconeAlerta cor="var(--vermelho-escuro)" /><div>Rouquidão, fuligem, rosto queimado ou fogo em lugar fechado: oxigênio a 100% e intubar cedo, antes de inchar.</div></div>
      <Opcoes titulo="Paciente" opcoes={['Adulto até 50 anos', 'Mais de 50 anos', 'Criança']} valor={quem} onChange={setQuem} />
      <div className="grade-2">
        <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
        <Campo rotulo="Área queimada" valor={scq} onChange={setScq} unidade="%" />
        <Campo rotulo="Tempo desde a queimadura" valor={horas} onChange={setHoras} unidade="horas" />
      </div>
      <details className="cartao" style={{ gap: 8 }}>
        <summary style={{ fontWeight: 700 }}>Como calcular a área (sem contar o 1º grau)</summary>
        <ul>
          <li>A palma da mão do paciente, com os dedos, vale 1%.</li>
          {REGRA_NOVE.map(([n, a, c]) => <li key={n}>{n}: {a}%{a !== c ? ` no adulto, ${c}% na criança pequena` : ''}</li>)}
        </ul>
      </details>
      <div className="rotulo">Tem algum destes?</div>
      <Checklist itens={QUEIMADO_CENTRO} marcados={g} alternar={altG} />
      {r ? (
        <div className={`resultado ${r.venoso ? 'r-alto' : centro ? 'r-intermediario' : 'r-baixo'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{r.venoso ? 'Soro na veia e centro de queimados' : centro ? 'Centro de queimados. Soro conforme a diurese' : 'Pequena: beber líquido basta'}</div>
          {r.venoso ? (
            <div style={ESTILO_LINHAS}>
              <span>• Ringer lactato. <b>Começar com 2 mL/kg por %:</b> {ml(r.baixo.total)} em 24 horas. Metade ({ml(r.baixo.metade)}) até completar 8 horas da queimadura.</span>
              {r.baixo.inicial !== null ? (
                <span>• Ritmo agora: <b>{fmt(r.baixo.inicial, 0)} mL/h</b> até a 8ª hora, depois {fmt(r.baixo.depois, 0)} mL/h.</span>
              ) : (
                <span>• Já passou muito tempo: não correr o atraso. Tratar o choque se houver, começar perto de {fmt(r.baixo.partida, 0)} mL/h e subir pela diurese a cada hora.</span>
              )}
              <span>• Pela conta de 4 mL/kg (Parkland): {ml(r.alto.total)} em 24 horas{r.alto.inicial !== null ? `, ${fmt(r.alto.inicial, 0)} mL/h até a 8ª hora` : ''}.</span>
              {r.atrasado && r.baixo.inicial !== null ? <span>• Chegou tarde: o ritmo da conta fica alto. Subir aos poucos, olhando pulmão e diurese.</span> : null}
              <span>• <b>O que manda é a diurese:</b> {r.diurese[0] === r.diurese[1] ? `cerca de ${fmt(r.diurese[0], 0)}` : `${fmt(r.diurese[0], 0)} a ${fmt(r.diurese[1], 0)}`} mL por hora. Abaixo: subir o ritmo 10 a 20%. Acima: baixar 10%. Rever toda hora, com sonda.</span>
              {p === 'crianca' ? <span>• Criança: vigiar a glicemia. Pequena (até 30 kg) precisa também do soro de manutenção com glicose. Em choque: 20 mL/kg em 20 minutos.</span> : null}
              {g.has(2) ? <span>• Elétrica: a pele engana, o músculo por baixo queima mais. Quase sempre precisa de mais soro que a conta.</span> : null}
              {p === 'maior50' ? <span>• Idoso, coração ou rim doente: não passar de 3 mL/kg por %.</span> : null}
            </div>
          ) : null}
          <div style={ESTILO_LINHAS}>
            <span>• Dor: dipirona {fmt(r.dipironaMg[0], 0)}{r.dipironaMg[0] !== r.dipironaMg[1] ? ` a ${fmt(r.dipironaMg[1], 0)}` : ''} mg IV. Forte: morfina {fmt(r.morfinaMg[0])} a {fmt(r.morfinaMg[1])} mg IV, repetir até aliviar, vigiando a respiração.</span>
          </div>
        </div>
      ) : centro ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}><div className="resultado-rotulo">Encaminhar ao centro de queimados</div></div>
      ) : null}
      <div className="rotulo">Para todos</div>
      <ul>
        <li>Tirar roupa, anéis e relógio. Água corrente fria por cerca de 10 minutos. Na queimadura grande, não esfriar demais: cobrir e aquecer.</li>
        <li>Conferir o <Link to="/plantao/tetano">tétano</Link>. Antibiótico para prevenir: não.</li>
        <li>Limpar com água e clorexidina a 2%. Sulfadiazina de prata a 1% e curativo fechado; rosto e períneo sem cobrir.</li>
      </ul>
      <div className="rotulo">Situações especiais</div>
      <ul>
        <li><b>Fumaça:</b> oxigênio a 100% em máscara com reservatório por 4 a 6 horas. O oxímetro engana no monóxido de carbono: pedir gasometria com carboxi-hemoglobina.</li>
        <li><b>Dá a volta no tórax ou no membro,</b> com dificuldade de ventilar ou sem pulso: escarotomia já.</li>
        <li><b>Elétrica:</b> ECG, monitor por 24 a 48 horas, CPK. Urina escura: subir o soro até clarear. Membro tenso e com muita dor: fasciotomia.</li>
        <li><b>Química:</b> proteger-se, escovar o pó, água corrente por 30 minutos ou mais. Olho: irrigar muito. Ácido fluorídrico: gel de gluconato de cálcio a 2,5%.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}><Link to="/doencas/queimadura" className="botao-link">Profundidade e cuidado em casa →</Link></div>
      <Fonte id="ms-queimaduras-2012" />
      <Fonte id="sbq-queimaduras-2026" />
    </>
  )
}

function Sutura() {
  const [peso, setPeso] = useState('')
  const d = anestesicoLocal(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Sutura</h2>
      <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Testar sensibilidade, tendão e pulso antes de anestesiar. Aspirar antes de injetar.</div></div>
      <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
      {d ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Máximo de anestésico no total</div>
          <div style={ESTILO_LINHAS}>
            <span>• Lidocaína sem adrenalina: {fmt(d.lidoSem.mg, 0)} mg = <b>{fmt(d.lidoSem.ml1)} mL a 1%</b> ou <b>{fmt(d.lidoSem.ml2)} mL a 2%</b>.</span>
            <span>• Lidocaína com adrenalina: {fmt(d.lidoCom.mg, 0)} mg = <b>{fmt(d.lidoCom.ml1)} mL a 1%</b> ou <b>{fmt(d.lidoCom.ml2)} mL a 2%</b>.</span>
            <span>• Bupivacaína a 0,5% sem adrenalina: {fmt(d.bupi.mg, 0)} mg = <b>{fmt(d.bupi.ml05)} mL</b>.</span>
            <span>• É um ou outro: misturar soma o risco. Ferida grande: diluir a lidocaína a 0,5% rende o dobro.</span>
          </div>
        </div>
      ) : null}
      <ul>
        <li>Intoxicação: gosto de metal, boca dormente, zumbido, convulsão, arritmia. Parar, oxigênio, benzodiazepínico e emulsão lipídica a 20%.</li>
      </ul>
      <div className="rotulo">Pode fechar?</div>
      <ul>
        <li><b>Sim:</b> limpa, até 6 a 8 horas. Rosto e couro cabeludo: até 12 a 24 horas.</li>
        <li><b>Não:</b> furo profundo, tiro de alta velocidade, mordida pequena em mão ou pé, infectada. Curativo úmido e rever em 3 a 5 dias.</li>
        <li><b>Chamar alguém:</b> tendão, nervo, articulação, borda do lábio, pálpebra, orelha com cartilagem.</li>
      </ul>
      <div className="rotulo">Fio (náilon) e retirada</div>
      <ul>{FIOS.map(([l, f, t]) => <li key={l}><b>{l}:</b> {f}, tirar em {t}.</li>)}</ul>
      <div className="rotulo">Passo a passo</div>
      <ul>
        <li>Lavar com soro sob pressão, 100 a 300 mL ou mais (seringa de 20 mL e agulha grossa). Tirar o tecido morto.</li>
        <li>Ferida funda: 1 ou 2 pontos por dentro, com fio absorvível 4-0 ou 5-0, para tirar a tensão.</li>
        <li>Pontos separados, pegando a mesma distância dos dois lados, sem apertar demais.</li>
        <li>Cola: só em corte pequeno, reto e sem tensão. Grampo: nunca no rosto.</li>
        <li>Antibiótico: só em mordida de mão ou pé, mordida humana, osso, tendão ou articulação, ou muito suja.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/plantao/tetano" className="botao-link">Tétano: vacina e soro →</Link>
        <Link to="/doencas/mordeduras" className="botao-link">Mordida →</Link>
        <Link to="/doencas/corte" className="botao-link">Orientações para o paciente →</Link>
      </div>
      <Fonte id="msd-laceracoes" />
      <Fonte id="wikem-suturas" />
    </>
  )
}

function ObstrucaoIntestinal() {
  const [g, altG] = useConjunto()
  const [onde, setOnde] = useState<number | null>(null)
  return (
    <>
      <h2 className="titulo-secao">Obstrução intestinal</h2>
      <div className="rotulo">Sinal de alça sofrendo ou furada?</div>
      <Checklist itens={OBSTRUCAO_GRAVE} marcados={g} alternar={altG} />
      <Opcoes titulo="O que a imagem mostra" opcoes={['Delgado, parcial, com cirurgia antes', 'Delgado, completa ou sem cirurgia antes', 'Volvo de sigmoide', 'Cólon: tumor ou outra causa', 'Alças largas sem ponto de parada (íleo)']} valor={onde} onChange={setOnde} />
      {g.size || onde !== null ? (
        <div className={`resultado ${g.size ? 'r-alto' : onde === 4 || onde === 0 ? 'r-baixo' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{g.size ? 'Cirurgia de urgência' : ['Tratar sem operar, por até 48 horas', 'Operar cedo', 'Descomprimir por endoscopia', 'Cirurgia, com o cirurgião decidindo o tipo', 'Tratar a causa, sem cirurgia'][onde!]}</div>
          <div style={ESTILO_LINHAS}>
            {g.size ? (
              <span>• Repor volume e começar antibiótico para gram-negativo e anaeróbio enquanto prepara. A alça estrangulada pode morrer em 6 horas.</span>
            ) : onde === 0 ? (
              <>
                <span>• Sonda, soro, eletrólitos e exame da barriga várias vezes ao dia. Cerca de 85% resolvem.</span>
                <span>• Não abriu em 48 horas (3 dias no máximo) ou apareceu um sinal acima: operar.</span>
              </>
            ) : onde === 1 ? (
              <>
                <span>• Pode usar 2 a 3 horas para hidratar antes.</span>
                <span>• Sem cirurgia antes: procurar hérnia, tumor, cálculo da vesícula no intestino.</span>
              </>
            ) : onde === 2 ? (
              <span>• Só sem necrose. Depois, cirurgia na mesma internação, porque quase sempre volta. Volvo de ceco: operar direto.</span>
            ) : onde === 3 ? (
              <span>• Ceco muito largo ou dolorido: risco de furar. Fecaloma: toque, retirar com o dedo e enema.</span>
            ) : (
              <span>• Corrigir potássio e magnésio, reduzir opioide, procurar infecção, sentar e andar. Sonda se vomita.</span>
            )}
          </div>
        </div>
      ) : null}
      <div className="rotulo">Para todos, na chegada</div>
      <ul>
        <li>Jejum, sonda nasogástrica aberta, 2 veias, Ringer ou soro fisiológico, sonda vesical para medir a urina.</li>
        <li>Potássio, sódio, creatinina, hemograma, lactato, gasometria. Repor potássio depois que urinar.</li>
        <li>Olhar todas as hérnias, sobretudo a femoral, e fazer toque retal.</li>
        <li>Tomografia com contraste na veia. Sem tomografia: raio-X em pé e deitado. Gestante: ultrassom, depois ressonância.</li>
        <li>Metoclopramida e bromoprida: não na obstrução mecânica.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/doencas/hernia" className="botao-link">Hérnia →</Link>
        <Link to="/plantao/isquemia-mesenterica" className="botao-link">Isquemia mesentérica →</Link>
      </div>
      <Fonte id="msd-obstrucao-intestinal" />
      <Fonte id="ufu-abdome-obstrutivo-2026" />
    </>
  )
}

function Entorse() {
  const [onde, setOnde] = useState<number | null>(null)
  const [t, altT] = useConjunto()
  const [p, altP] = useConjunto()
  const [j, altJ] = useConjunto()
  const [e, altE] = useConjunto()
  const [m, alt] = onde === 1 ? [p, altP] : onde === 2 ? [j, altJ] : [t, altT]
  const r = raioXOttawa(m.size, e.size)
  return (
    <>
      <h2 className="titulo-secao">Torceu: precisa de raio-X?</h2>
      <Opcoes titulo="Onde dói" opcoes={OTTAWA.map((o) => o.nome)} valor={onde} onChange={setOnde} />
      {onde !== null ? (
        <>
          <div className="rotulo">Regra de Ottawa</div>
          <Checklist key={onde} itens={[...OTTAWA[onde].itens]} marcados={m} alternar={alt} />
          <div className="rotulo">A regra não vale se</div>
          <Checklist itens={OTTAWA_EXCECOES} marcados={e} alternar={altE} />
          <div className={`resultado ${r === 'nao' ? 'r-baixo' : r === 'sim' ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
            <div className="resultado-rotulo">{r === 'sim' ? 'Pedir raio-X' : r === 'fora' ? 'Decidir pelo exame, com raio-X na dúvida' : 'Não precisa de raio-X'}</div>
            <div style={ESTILO_LINHAS}>
              {onde === 2 ? (
                <>
                  <span>• Inchou em menos de 2 horas: sangue na articulação. Pensar em cruzado anterior ou fratura.</span>
                  <span>• Travado, sem esticar: menisco. Ortopedista em até 1 semana.</span>
                </>
              ) : (
                <>
                  <span>• Apertar a fíbula até o joelho e a base do 5º metatarso.</span>
                  <span>• Apertar a panturrilha: o pé tem que mexer (tendão de Aquiles).</span>
                </>
              )}
              {r === 'nao' ? <span>• Ainda dói muito em 1 semana: reexaminar.</span> : null}
            </div>
          </div>
        </>
      ) : null}
      <div className="rotulo">Tratar</div>
      <ul>
        <li>Gelo com pano por 10 a 15 minutos, a cada 4 a 6 horas, por 3 dias. Faixa e perna para cima.</li>
        <li>Dipirona 1 g ou paracetamol 750 mg de 6 em 6 horas. Não bastou: anti-inflamatório por 3 a 7 dias.</li>
        <li><b>Grau 1</b> (anda): tornozeleira rígida, pisar conforme a dor, exercício em casa.</li>
        <li><b>Grau 2</b> (roxo, manca) <b>e 3</b> (solto, não pisa): bota ou tala, muletas, fisioterapia a partir da 3ª semana. Tornozeleira até 6 semanas; no esporte, 12.</li>
        <li><b>Joelho instável:</b> imobilizador, muletas e ortopedista.</li>
      </ul>
      <div className="rotulo">Mandar na hora</div>
      <ul>
        <li>Fratura, osso torto, pé frio ou sem pulso.</li>
        <li>Joelho que saiu do lugar, mesmo que tenha voltado: risco de lesão da artéria.</li>
        <li>Joelho quente e com febre: puncionar.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/doencas/entorse-tornozelo" className="botao-link">Entorse de tornozelo →</Link>
        <Link to="/doencas/joelho-trauma" className="botao-link">Joelho: menisco e ligamento →</Link>
      </div>
      <Fonte id="msd-entorse-tornozelo" />
      <Fonte id="wikem-joelho" />
      <Fonte id="einstein-entorse-2023" />
    </>
  )
}

function Fraturas() {
  const [onde, setOnde] = useState<number | null>(null)
  const [c, altC] = useConjunto()
  return (
    <>
      <h2 className="titulo-secao">Fraturas</h2>
      <div className="rotulo">Tem sinal de síndrome compartimental?</div>
      <Checklist itens={COMPARTIMENTAL} marcados={c} alternar={altC} />
      {c.size ? (
        <div className="resultado r-alto" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Pensar em síndrome compartimental: urgência</div>
          <div style={ESTILO_LINHAS}>
            <span>• Abrir o gesso, a tala e o curativo inteiros, dos dois lados. Membro na altura do coração, não acima.</span>
            <span>• Corrigir a pressão, oxigênio, analgesia. Potássio, creatinina e CPK.</span>
            <span>• Chamar o cirurgião já. Pressão no compartimento acima de 30 mmHg, ou a menos de 30 da diastólica, confirma. Quadro claro: fasciotomia sem medir.</span>
          </div>
        </div>
      ) : null}
      <Opcoes titulo="Onde" opcoes={['Punho', 'Base do polegar (escafoide)', 'Cotovelo da criança', 'Quadril do idoso']} valor={onde} onChange={setOnde} />
      {onde !== null ? (
        <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{['Rádio distal', 'Escafoide', 'Supracondiliana e outras', 'Fêmur: operar em até 48 horas'][onde]}</div>
          <div style={ESTILO_LINHAS}>
            {onde === 0 ? (
              <>
                <span>• Testar o mediano: ponta do indicador e juntar o polegar com o mínimo.</span>
                <span>• Raio-X de frente e perfil. Desviada: reduzir com analgesia ou bloqueio do hematoma.</span>
                <span>• Tala com o punho estendido de 15 a 30 graus. Ortopedista em 1 semana.</span>
                <span>• Exposta, dentro da articulação, encurtada ou que não reduz: cirurgia.</span>
              </>
            ) : onde === 1 ? (
              <>
                <span>• Dói na tabaqueira anatômica ou ao empurrar o polegar.</span>
                <span>• Raio-X normal não afasta: perde cerca de 30%.</span>
                <span>• Tala que inclui o polegar e reexame em 1 semana. Ainda dói: nova imagem, de preferência ressonância.</span>
              </>
            ) : onde === 2 ? (
              <>
                <span>• Queda com o braço esticado, 3 a 11 anos. Ver pulso, cor e mão: mediano (sinal de ok), radial (esticar o punho), ulnar (abrir os dedos).</span>
                <span>• No perfil, gordura atrás do cotovelo quer dizer fratura, mesmo sem ver o traço.</span>
                <span>• Não forçar a flexão. Tala na posição em que está e ortopedia na urgência se há desvio.</span>
                <span>• Sem pulso ou mão pálida: emergência.</span>
                <span>• Fratura em bebê que não anda, ou história que não combina: pensar em violência.</span>
              </>
            ) : (
              <>
                <span>• Perna curta e rodada para fora. Pode ainda andar, se não tem desvio.</span>
                <span>• Raio-X normal e dor para pisar: ressonância, ou tomografia.</span>
                <span>• Dipirona ou paracetamol e bloqueio do nervo femoral cedo. Opioide com metade da dose. Sem tração.</span>
                <span>• Heparina de baixo peso na admissão. Parar 12 horas antes da cirurgia.</span>
                <span>• AAS e clopidogrel não atrasam a cirurgia.</span>
              </>
            )}
          </div>
        </div>
      ) : null}
      <div className="rotulo">Para toda fratura</div>
      <ul>
        <li>Pulso, cor, sensibilidade e movimento, antes e depois de mexer. Escrever no prontuário.</li>
        <li>Tirar anéis. Analgesia primeiro, raio-X depois.</li>
        <li>Raio-X em 2 posições, pegando a articulação de cima e a de baixo.</li>
        <li>Pele aberta perto da fratura: <Link to="/plantao/fratura-exposta">fratura exposta</Link>.</li>
        <li>Tala nos primeiros dias, porque incha. Pegar a articulação de cima e a de baixo.</li>
        <li>Pé ou mão sem pulso e osso torto: alinhar já, sem esperar o raio-X.</li>
        <li>Criança com dor em cima da cartilagem de crescimento e raio-X normal: imobilizar e reavaliar.</li>
        <li>Alta com orientação de gesso por escrito.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/doencas/fratura-punho" className="botao-link">Punho, escafoide e cuidados com o gesso →</Link>
        <Link to="/doencas/fratura-quadril" className="botao-link">Quadril no idoso →</Link>
      </div>
      <Fonte id="msd-fraturas" />
      <Fonte id="msd-compartimental" />
      <Fonte id="msd-radio-distal" />
      <Fonte id="msd-escafoide" />
      <Fonte id="msd-umero-distal" />
      <Fonte id="ms-fratura-femur-idoso-2018" />
    </>
  )
}

function Luxacao() {
  const [onde, setOnde] = useState<number | null>(0)
  const [peso, setPeso] = useState('')
  const l = lidocainaOmbro(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Luxação</h2>
      <Opcoes titulo="Qual" opcoes={['Ombro', 'Criança que não mexe o braço (cotovelo da babá)']} valor={onde} onChange={setOnde} />
      {onde === 0 ? (
        <>
          <div className="rotulo">Antes de reduzir</div>
          <ul>
            <li>Pulso, cor e mão. Nervo axilar: sensibilidade na lateral do ombro.</li>
            <li>Raio-X de frente, perfil da escápula e axilar. Ver fratura.</li>
            <li>Depois de convulsão ou choque, braço rodado para dentro: luxação posterior, fácil de passar batida no raio-X de frente.</li>
            <li>Fratura grande, mais de 7 a 10 dias ou lesão de vaso: ortopedista, não puxar.</li>
          </ul>
          <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
          <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
            <div className="resultado-rotulo">Analgesia</div>
            <div style={ESTILO_LINHAS}>
              <span>• Lidocaína a 1% sem adrenalina dentro da articulação: {l ? (l.min === l.max ? `${l.max} mL` : `${l.min} a ${l.max} mL`) : '10 a 20 mL, dentro do máximo por peso'}. Agulha 2 cm abaixo da borda do acrômio, onde afundou. Aspirar antes.</span>
              <span>• Esperar 15 a 20 minutos. Ou sedação, com monitor e material de via aérea.</span>
            </div>
          </div>
          <div className="rotulo">Reduzir (escolher uma, devagar)</div>
          <ul>
            <li><b>Rotação externa:</b> cotovelo a 90 graus junto do corpo, rodar o braço para fora bem devagar, por 5 a 10 minutos, parando se doer.</li>
            <li><b>Stimson:</b> de bruços, braço pendurado com peso no punho, por até 30 minutos.</li>
            <li><b>Manipular a escápula:</b> empurrar a ponta de baixo para dentro, com o braço puxado.</li>
            <li><b>Tração e contratração:</b> lençol no tórax e tração do braço a 45 graus. Precisa de sedação.</li>
            <li><b>Não usar</b> Kocher nem o calcanhar na axila.</li>
          </ul>
          <div className="rotulo">Depois</div>
          <ul>
            <li>Repetir exame de nervo e pulso e novo raio-X. Tipoia.</li>
            <li>Mais de 40 anos: tipoia por 5 a 7 dias e mexer cedo, para não congelar. Mais novo: em geral 2 a 3 semanas.</li>
            <li>Idoso que não levanta o braço depois: rotura do manguito.</li>
            <li>Ortopedista: 1ª vez antes dos 30 anos, ou 2 vezes em qualquer idade. Não reduziu: na hora.</li>
          </ul>
          <Fonte id="msd-luxacao-ombro" />
          <Fonte id="msd-reducao-ombro" />
          <Fonte id="einstein-luxacao-ombro" />
          <Fonte id="telessauders-ortopedia-2026" />
        </>
      ) : onde === 1 ? (
        <>
          <div className="aviso aviso-verde"><IconeCheck cor="var(--verde)" /><div>De 1 a 4 anos, puxada pela mão, braço parado e virado para dentro, sem inchaço. Pode reduzir sem raio-X e sem anestesia.</div></div>
          <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Inchado, roxo, torto, caiu ou ninguém viu: raio-X antes. Febre: pensar em infecção.</div></div>
          <div className="rotulo">Hiperpronação (funciona mais na 1ª vez)</div>
          <ul>
            <li>Criança no colo. Segurar o cotovelo dobrado a 90 graus, com o polegar na cabeça do rádio (lado de fora).</li>
            <li>Com a outra mão no punho, virar a palma para baixo e continuar girando, rápido e firme. Sentir o estalo.</li>
          </ul>
          <div className="rotulo">Não deu: supinação com flexão</div>
          <ul><li>Virar a palma para cima e dobrar todo o cotovelo, num movimento só.</li></ul>
          <div className="rotulo">Depois</div>
          <ul>
            <li>Chora uns minutos e volta a usar o braço em até 30 minutos. Oferecer um brinquedo do lado do braço.</li>
            <li>Não usou: tentar mais uma vez. Continua: raio-X, ou tipoia e rever no dia seguinte.</li>
            <li>Deu certo: não imobilizar. Ensinar a pegar pelas axilas, nunca puxar pela mão. Pode repetir até os 5 anos.</li>
          </ul>
          <Fonte id="msd-cotovelo-baba" />
        </>
      ) : null}
    </>
  )
}

const OLHO_QUADROS = [
  'Secreção ou coceira, visão boa, sem dor',
  'Mancha de sangue viva, sem dor',
  'Dor forte, visão embaçada, vômito, pupila média e parada',
  'Dor com a luz, vermelho em volta da íris, pupila pequena',
  'Lente de contato ou mancha branca na córnea',
  'Bolhas na testa ou no nariz, ou desenho em ramo na córnea',
  'Dor funda que acorda à noite, vermelho arroxeado',
]

function OlhoVermelho() {
  const [q, setQ] = useState<number | null>(null)
  const [a, altA] = useConjunto()
  const [peso, setPeso] = useState('')
  const mn = manitolGlaucoma(num(peso))
  const nomes = ['Conjuntivite', 'Hemorragia subconjuntival', 'Glaucoma agudo: tratar já', 'Uveíte anterior', 'Ceratite ou úlcera de córnea', 'Herpes no olho', 'Esclerite']
  const leve = q === 0 || q === 1
  return (
    <>
      <h2 className="titulo-secao">Olho vermelho</h2>
      <div className="rotulo">Tem algum alerta?</div>
      <Checklist itens={OLHO_ALERTA} marcados={a} alternar={altA} />
      {a.size ? (
        <div className="resultado r-alto" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Não é conjuntivite simples: oftalmologista hoje</div>
          {a.has(7) ? <div style={ESTILO_LINHAS}><span>• Recém-nascido com secreção: pode ser gonorreia ou clamídia. Colher e internar.</span></div> : null}
          {a.has(5) ? <div style={ESTILO_LINHAS}><span>• Trauma ou produto químico: ver a tela <Link to="/plantao/olho-trauma" style={{ color: 'inherit' }}>Trauma no olho</Link>.</span></div> : null}
        </div>
      ) : null}
      <Opcoes titulo="Qual parece mais" opcoes={OLHO_QUADROS} valor={q} onChange={setQ} />
      {q !== null ? (
        <div className={`resultado ${q === 2 ? 'r-alto' : leve && !a.size ? 'r-baixo' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{nomes[q]}</div>
          <div style={ESTILO_LINHAS}>
            {q === 0 ? (
              <span>• Viral, bacteriana ou alérgica: <Link to="/doencas/conjuntivite" style={{ color: 'inherit' }}>como tratar</Link>. {a.size ? 'Com alerta marcado, não tratar como conjuntivite.' : ''}</span>
            ) : q === 1 ? (
              <span>• Some sozinha em cerca de 2 semanas. Medir a pressão, perguntar por anticoagulante e por batida.</span>
            ) : q === 2 ? (
              <>
                <span>• Acetazolamida 500 mg por boca (na veia se vomita). Não usar na anemia falciforme nem com pedra nos rins.</span>
                <span>• Colírios, 1 gota, com 1 minuto entre eles: timolol 0,5% (não na asma, bloqueio ou coração descompensado); brimonidina 0,2%; pilocarpina 2% de 5 em 5 minutos, 3 vezes.</span>
                <span>• Manitol a 20%, 1 a 2 g/kg, a 80 a 100 gotas por minuto{mn ? `: ${fmt(mn[0], 0)}${mn[0] !== mn[1] ? ` a ${fmt(mn[1], 0)}` : ''} mL` : ''}, se a pressão do olho não cedeu. Não usar com coração ou rim ruim, edema de pulmão ou anúria.</span>
                <span>• Analgésico e antiemético. Deitar de barriga para cima.</span>
                <span>• Oftalmologista na hora: medir a pressão do olho em 2 horas e fazer o laser, nos dois olhos.</span>
              </>
            ) : q === 3 ? (
              <span>• Oftalmologista em até 24 horas. Corticoide e dilatação, só depois da lâmpada de fenda.</span>
            ) : q === 4 ? (
              <span>• Tirar a lente e guardar para cultura. Não tampar. Antibiótico que cubra Pseudomonas e oftalmologista no mesmo dia.</span>
            ) : q === 5 ? (
              <span>• Nunca corticoide. Zóster: antiviral por boca já (<Link to="/doencas/herpes-zoster" style={{ color: 'inherit' }}>doses</Link>). Oftalmologista no mesmo dia.</span>
            ) : (
              <span>• Oftalmologista em 24 horas. Muitas vezes vem de doença reumática.</span>
            )}
          </div>
        </div>
      ) : null}
      {q === 2 ? <Campo rotulo="Peso (para o manitol)" valor={peso} onChange={setPeso} unidade="kg" /> : null}
      <div className="rotulo">Exame rápido</div>
      <ul>
        <li>Visão de cada olho, com os óculos. Pupilas. Fluoresceína.</li>
        <li>Pingou anestésico e a dor sumiu: córnea. Não sumiu: uveíte, glaucoma ou esclerite.</li>
        <li>Pálpebra inchada e quente com dor ao mexer o olho, olho saltado ou visão dupla: celulite da órbita, internar.</li>
        <li>Não receitar colírio com corticoide nem anestésico.</li>
      </ul>
      <div className="cartao" style={{ gap: 8 }}><Link to="/doencas/olho-vermelho-grave" className="botao-link">Mais sobre cada causa →</Link></div>
      <Fonte id="msd-olho-vermelho" />
      <Fonte id="hcufmg-glaucoma-agudo-2017" />
      <Fonte id="msd-glaucoma-agudo" />
    </>
  )
}

function OlhoTrauma() {
  const [q, setQ] = useState<number | null>(null)
  return (
    <>
      <h2 className="titulo-secao">Trauma no olho</h2>
      <Opcoes titulo="O que aconteceu" opcoes={['Caiu produto químico', 'Cisco ou arranhão', 'Pode ter furado (martelo, esmeril, vidro, faca)', 'Luz de solda, sem óculos', 'Pancada']} valor={q} onChange={setQ} />
      {q !== null ? (
        <div className={`resultado ${q === 0 || q === 2 ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{['Lavar agora, antes de examinar', 'Corpo estranho ou arranhão', 'Suspeita de olho perfurado', 'Queimadura pela luz', 'Pancada no olho'][q]}</div>
          <div style={ESTILO_LINHAS}>
            {q === 0 ? (
              <>
                <span>• Soro ou Ringer, ou água da torneira se é o que tem: 1 a 2 litros, por 30 minutos ou mais.</span>
                <span>• Uma gota de anestésico ajuda a abrir o olho. Virar a pálpebra e tirar restos com cotonete.</span>
                <span>• Parar só quando o pH ficar entre 7,0 e 7,2. Conferir de novo depois de 5 a 10 minutos.</span>
                <span>• Cal, cimento, soda e desentupidor (bases) são os piores: continuam entrando no olho.</span>
                <span>• Oftalmologista no mesmo dia. Olho branco e córnea opaca é sinal de gravidade, não de melhora.</span>
              </>
            ) : q === 1 ? (
              <>
                <span>• Anestésico, visão, fluoresceína e virar a pálpebra. Riscos verticais: cisco preso em cima.</span>
                <span>• Lavar ou tirar com cotonete úmido. Agulha fina, só com aumento e treino, de lado.</span>
                <span>• Encravado, com ferrugem ou no centro da córnea: oftalmologista.</span>
                <span>• Antibiótico em colírio ou pomada até fechar e analgésico por boca. Usa lente: cobrir Pseudomonas.</span>
                <span>• Sem tampão, sem corticoide, sem anestésico para casa. Rever em 1 a 2 dias.</span>
              </>
            ) : q === 2 ? (
              <>
                <span>• Não apertar, não lavar, não pingar nada e não tirar o objeto.</span>
                <span>• Protetor rígido ou copo de papel apoiado no osso, sem encostar no olho.</span>
                <span>• Jejum, cabeceira elevada, antiemético e analgesia: vômito e tosse pioram.</span>
                <span>• Antibiótico na veia, tétano e tomografia da órbita. Nada de ressonância se pode ser metal.</span>
                <span>• Oftalmologista na hora. Sinais: pupila em gota, fluoresceína escorrendo, visão muito ruim.</span>
              </>
            ) : q === 3 ? (
              <>
                <span>• Dor forte nos dois olhos 6 a 12 horas depois. Fluoresceína com pontinhos.</span>
                <span>• Analgésico por boca, pomada de antibiótico, ambiente escuro. Melhora em 1 a 2 dias.</span>
                <span>• Não levar anestésico para casa.</span>
              </>
            ) : (
              <>
                <span>• Sangue na frente da íris (hifema): cabeceira a 30 graus, sem AAS nem anti-inflamatório, oftalmologista no mesmo dia.</span>
                <span>• Visão dupla, dormência na bochecha ou olho fundo: fratura da órbita. Tomografia e não assoar o nariz.</span>
                <span>• Moscas, clarões ou cortina na visão: descolamento de retina, oftalmologista hoje.</span>
                <span>• Olho saltado, duro e perdendo visão: sangue atrás do olho. Emergência, abrir o canto (cantotomia) sem esperar tomografia.</span>
              </>
            )}
          </div>
        </div>
      ) : null}
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/doencas/olho-arranhado" className="botao-link">Arranhão no olho: receita e orientações →</Link>
        <Link to="/plantao/tetano" className="botao-link">Tétano →</Link>
      </div>
      <Fonte id="msd-queimadura-ocular" />
      <Fonte id="msd-abrasao-corneana" />
    </>
  )
}

function Engasgo() {
  const [q, setQ] = useState<number | null>(0)
  const [idade, setIdade] = useState<number | null>(null)
  const [obj, setObj] = useState<number | null>(null)
  return (
    <>
      <h2 className="titulo-secao">Engasgo e corpo estranho</h2>
      <Opcoes titulo="O que aconteceu" opcoes={['Engasgou agora', 'Engoliu um objeto', 'Objeto no ouvido', 'Objeto no nariz', 'Engasgou, melhorou, mas tosse ou chia']} valor={q} onChange={setQ} />
      {q === 0 ? (
        <>
          <div className="aviso aviso-verde"><IconeCheck cor="var(--verde)" /><div>Tosse forte, chora ou fala: não mexer. Mandar tossir e ficar junto.</div></div>
          <Opcoes titulo="Não tosse, não fala ou está ficando roxo. Quem é" opcoes={['Menos de 1 ano', '1 ano ou mais, e adulto', 'Fim da gravidez, ou não dá para abraçar a barriga']} valor={idade} onChange={setIdade} />
          {idade !== null ? (
            <div className="resultado r-alto" aria-live="polite" style={ESTILO_RES}>
              <div className="resultado-rotulo">{['5 nas costas, 5 no peito', '5 nas costas, 5 na barriga', '5 nas costas, 5 no peito'][idade]}</div>
              <div style={ESTILO_LINHAS}>
                {idade === 0 ? (
                  <>
                    <span>• De bruços no antebraço, cabeça mais baixa que o corpo, segurando o queixo. 5 golpes entre as escápulas com a base da mão.</span>
                    <span>• Virar de barriga para cima. 5 compressões no meio do peito, na metade de baixo do esterno, com a base de uma mão.</span>
                    <span>• Nunca apertar a barriga.</span>
                  </>
                ) : idade === 1 ? (
                  <>
                    <span>• Inclinar para a frente. 5 golpes fortes entre as escápulas com a base da mão.</span>
                    <span>• Por trás, punho fechado entre o umbigo e o peito: 5 trancos para dentro e para cima.</span>
                    <span>• Criança: ajoelhar para ficar da altura dela.</span>
                  </>
                ) : (
                  <>
                    <span>• Inclinar para a frente. 5 golpes entre as escápulas.</span>
                    <span>• 5 compressões no meio do peito, na metade de baixo do esterno, em vez da barriga.</span>
                  </>
                )}
                <span>• Alternar sem parar, até sair ou desmaiar. Alguém liga 192.</span>
                <span>• Desmaiou: começar a RCP pelas compressões. Olhar a boca antes de ventilar e só tirar o que estiver à vista. Não passar o dedo às cegas.</span>
                <span>• No hospital: laringoscópio e pinça de Magill. Não saiu e não ventila: cricotireoidostomia (por agulha na criança pequena).</span>
              </div>
            </div>
          ) : null}
          <ul><li>Levou trancos na barriga: examinar depois, mesmo bem. Pode lesar baço, fígado ou estômago.</li></ul>
          <Fonte id="aha-engasgo-2025" />
          <Fonte id="sbp-engasgo-2025" />
        </>
      ) : q === 1 ? (
        <>
          <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Raio-X de frente e de lado, do pescoço ao abdome. Não provocar vômito.</div></div>
          <Opcoes titulo="O quê" opcoes={['Bateria (pilha botão)', 'Moeda ou objeto liso', 'Ímã', 'Pontudo ou cortante', 'Carne ou comida presa']} valor={obj} onChange={setObj} />
          {obj !== null ? (
            <div className={`resultado ${obj === 1 ? 'r-intermediario' : 'r-alto'}`} aria-live="polite" style={ESTILO_RES}>
              <div className="resultado-rotulo">{['Bateria: endoscopia em menos de 2 horas', 'Moeda: depende de onde parou', 'Ímã: retirar', 'Pontudo: endoscopia de urgência', 'Comida presa no esôfago'][obj]}</div>
              <div style={ESTILO_LINHAS}>
                {obj === 0 ? (
                  <>
                    <span>• No raio-X: duplo contorno de frente e degrau de lado. A moeda não tem.</span>
                    <span>• Mais de 1 ano, engolindo bem e menos de 12 horas: mel 10 mL a cada 10 minutos, até 6 doses, ou sucralfato 10 mL a cada 10 minutos, até 3 doses. Mel nunca em menores de 1 ano.</span>
                    <span>• O mel não atrasa a endoscopia. Não esperar jejum.</span>
                    <span>• Mais de 12 horas, ou vomitou sangue: tomografia antes de tirar, pelo risco de fístula com a aorta.</span>
                    <span>• Já no estômago: discutir com a endoscopia. Com sintoma, menor de 5 anos ou bateria de 20 mm ou mais, tirar em 24 a 48 horas.</span>
                    <span>• Pilha usada queima do mesmo jeito. Seguir por 4 semanas depois de tirar: sangue pela boca é emergência.</span>
                  </>
                ) : obj === 1 ? (
                  <>
                    <span>• No esôfago, com baba, dor ou falta de ar: tirar já.</span>
                    <span>• No esôfago, sem sintoma: observar por 12 a 24 horas e repetir o raio-X. Não desceu: endoscopia.</span>
                    <span>• No estômago: casa, dieta normal e olhar as fezes. Repetir o raio-X em 1 a 2 semanas. Não saiu em 4 semanas: endoscopia.</span>
                  </>
                ) : obj === 2 ? (
                  <>
                    <span>• 2 ou mais, ou 1 ímã com outro metal: tirar com urgência, mesmo sem sintoma. Grudam com o intestino no meio e furam.</span>
                    <span>• Um só, confirmado em 2 posições: acompanhar com raio-X e afastar de metal.</span>
                  </>
                ) : obj === 3 ? (
                  <>
                    <span>• Agulha, prego, osso, palito, lâmina: endoscopia mesmo no estômago. Espinha e palito podem não aparecer no raio-X: tomografia.</span>
                    <span>• Dor na barriga, febre ou barriga dura: cirurgião.</span>
                  </>
                ) : (
                  <>
                    <span>• Não engole nem a saliva: endoscopia na hora. Engole a saliva: em até 24 horas.</span>
                    <span>• Procurar a causa depois: estreitamento, esofagite eosinofílica, câncer.</span>
                  </>
                )}
              </div>
            </div>
          ) : null}
          <Fonte id="afya-baterias-2026" />
          <Fonte id="wikem-corpo-estranho-crianca" />
        </>
      ) : q === 2 ? (
        <>
          <div className="resultado r-intermediario" style={ESTILO_RES}>
            <div className="resultado-rotulo">Ouvido</div>
            <div style={ESTILO_LINHAS}>
              <span>• Inseto vivo: pingar óleo mineral ou lidocaína a 2% até parar de mexer, e só então tirar. Não pingar se o tímpano está furado.</span>
              <span>• Bateria: tirar na hora. Não lavar.</span>
              <span>• Grão, semente ou papel: não lavar, incha. Usar pinça ou gancho.</span>
              <span>• Bolinha lisa: gancho por trás. Pinça empurra para o fundo.</span>
              <span>• Areia ou pedrinha com tímpano inteiro: pode lavar com água morna.</span>
            </div>
          </div>
          <ul>
            <li>Uma ou duas tentativas boas, com luz e a criança bem segura. Depois, otorrino.</li>
            <li>Otorrino direto: vidro ou pontudo, encostado no tímpano, sangramento, criança que não deixa.</li>
            <li>Depois de tirar: olhar o tímpano, o outro ouvido e o nariz. Machucou o canal: gotas com antibiótico.</li>
          </ul>
          <Fonte id="msd-corpo-estranho-ouvido" />
        </>
      ) : q === 3 ? (
        <>
          <div className="resultado r-intermediario" style={ESTILO_RES}>
            <div className="resultado-rotulo">Nariz</div>
            <div style={ESTILO_LINHAS}>
              <span>• Beijo da mãe: tampar a narina livre com o dedo, boca bem encaixada na boca da criança e um sopro firme. Pode repetir.</span>
              <span>• Criança maior: tampar a narina livre e assoar.</span>
              <span>• Não saiu: gancho por trás do objeto e puxar. Pinça só se der para agarrar.</span>
              <span>• Bateria, ou um ímã em cada narina: tirar na hora. Fura o septo em poucas horas.</span>
            </div>
          </div>
          <ul>
            <li>Nunca empurrar para trás: pode ir para o pulmão.</li>
            <li>Secreção fedida ou com sangue de um lado só: procurar objeto, mesmo sem história.</li>
            <li>Não dá para ver o que é: raio-X, para afastar bateria e ímã.</li>
            <li>Olhar a outra narina e os dois ouvidos.</li>
          </ul>
          <Fonte id="wikem-corpo-estranho-nariz" />
        </>
      ) : q === 4 ? (
        <>
          <div className="resultado r-alto" style={ESTILO_RES}>
            <div className="resultado-rotulo">Pode estar no pulmão</div>
            <div style={ESTILO_LINHAS}>
              <span>• Tosse, chiado ou menos ar de um lado só, depois de um engasgo. Mais comum até os 3 anos: amendoim, milho, feijão, peça de plástico.</span>
              <span>• Raio-X normal não afasta. Pode mostrar um pulmão mais cheio de ar ou murcho.</span>
              <span>• História boa já indica broncoscopia rígida. Jejum e transferir.</span>
              <span>• Não fazer manobra nem fisioterapia: o objeto pode mudar de lugar e fechar tudo.</span>
            </div>
          </div>
          <ul><li>Asma ou pneumonia que não melhora, sempre do mesmo lado: lembrar de corpo estranho.</li></ul>
          <Fonte id="wikem-corpo-estranho-crianca" />
        </>
      ) : null}
      <div className="cartao" style={{ gap: 8 }}><Link to="/doencas/corpo-estranho" className="botao-link">Resumo e orientação para a família →</Link></div>
    </>
  )
}

function GargantaGrave() {
  const [a, altA] = useConjunto()
  const [q, setQ] = useState<number | null>(null)
  const [peso, setPeso] = useState('')
  const c = ceftriaxonaEpiglotite(num(peso))
  const ac = amoxClavCrianca(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Garganta grave</h2>
      <div className="rotulo">A via aérea está em risco?</div>
      <Checklist itens={GARGANTA_ALERTA} marcados={a} alternar={altA} />
      {a.size ? (
        <div className="resultado r-alto" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Via aérea primeiro</div>
          <div style={ESTILO_LINHAS}>
            <span>• Deixar sentado, na posição que escolheu. Oxigênio, sala vermelha.</span>
            <span>• Chamar anestesista e otorrino ou cirurgião agora. Intubar no centro cirúrgico, com material de cricotireoidostomia aberto.</span>
            <span>• Criança: não abrir a boca com abaixador, não deitar, não puncionar veia e não mandar ao raio-X antes disso.</span>
          </div>
        </div>
      ) : null}
      <Opcoes titulo="Qual parece mais" opcoes={['Um lado só, boca não abre, voz abafada (abscesso da amígdala)', 'Muita dor e baba, com garganta quase normal (epiglotite)', 'Pescoço duro ou inchado, ou assoalho da boca duro (espaço profundo)']} valor={q} onChange={setQ} />
      {q !== null ? (
        <>
          <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
          <div className={`resultado ${q === 0 && !a.size ? 'r-intermediario' : 'r-alto'}`} aria-live="polite" style={ESTILO_RES}>
            <div className="resultado-rotulo">{['Abscesso periamigdaliano: drenar', 'Epiglotite: não examinar à força', 'Infecção profunda do pescoço: tomografia e cirurgião'][q]}</div>
            <div style={ESTILO_LINHAS}>
              {q === 0 ? (
                <>
                  <span>• Dexametasona 10 mg na veia ou no músculo, dose única (adulto).</span>
                  <span>• Internado: ampicilina com sulbactam 3 g na veia de 6 em 6 horas, ou clindamicina 600 mg de 8 em 8 horas.</span>
                  <span>• Casa, depois de drenar: amoxicilina com clavulanato 875 mg de 12 em 12 horas, ou clindamicina 300 mg de 6 em 6 horas, por 10 a 14 dias.</span>
                  {ac ? <span>• Criança: amoxicilina com clavulanato, 45 mg/kg por dia. Suspensão de 400 mg/5 mL: {fmt(ac.ml)} mL de 12 em 12 horas.</span> : null}
                </>
              ) : q === 1 ? (
                <>
                  <span>• Ceftriaxona 50 a 75 mg/kg na veia, 1 vez ao dia, até 2 g{c ? `: ${fmt(c[0], 0)}${c[0] !== c[1] ? ` a ${fmt(c[1], 0)}` : ''} mg` : ''}. Só depois da via aérea segura, se for criança.</span>
                  <span>• Criança: em geral intubar logo, no centro cirúrgico, por quem tem prática. Costuma sair do tubo em 1 a 3 dias.</span>
                  <span>• Adulto: evolui mais devagar. UTI, com nasofibroscopia e material de via aérea ao lado.</span>
                  <span>• Hib: ver a vacina da criança. Contatos em casa podem precisar de rifampicina: avisar a vigilância.</span>
                </>
              ) : (
                <>
                  <span>• Tomografia do pescoço com contraste, até o tórax, se a via aérea deixa.</span>
                  <span>• Ampicilina com sulbactam 3 g na veia de 6 em 6 horas, ou ceftriaxona com clindamicina ou metronidazol.</span>
                  <span>• Drenar no centro cirúrgico. Vem de dente, amígdala ou espinha de peixe.</span>
                  <span>• Angina de Ludwig: assoalho da boca duro dos 2 lados, língua empurrada. A via aérea fecha rápido.</span>
                  <span>• Dor e cordão duro no pescoço, com febre e nódulos no pulmão: Lemierre (trombose da jugular).</span>
                  <span>• Dor no peito: mediastinite.</span>
                </>
              )}
            </div>
          </div>
          {peso !== '' && !c ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Conferir o peso: vale de 3 a 250 kg.</div></div> : null}
        </>
      ) : null}
      {q === 0 ? (
        <details className="cartao">
          <summary>Como puncionar</summary>
          <ul>
            <li>Sentado, cabeça apoiada, aspirador ligado, boa luz. Spray de lidocaína e uma gota de lidocaína com adrenalina na mucosa.</li>
            <li>Cortar a ponta da capa da agulha e recolocar: só 1 cm de agulha fica para fora.</li>
            <li>Furar onde mais abaúla, em geral em cima da amígdala. Agulha reta para trás, nunca para o lado: a carótida está atrás e para fora.</li>
            <li>Aspirar enquanto avança. Sem pus: tentar um pouco mais abaixo, 1 ou 2 vezes. Depois, ultrassom ou tomografia.</li>
            <li>Observar por 1 a 2 horas, com teste de líquido. Rever em 24 a 48 horas.</li>
          </ul>
        </details>
      ) : null}
      <div className="cartao" style={{ gap: 8 }}><Link to="/doencas/abscesso-amigdala" className="botao-link">Abscesso da amígdala: receita e orientações →</Link></div>
      <Fonte id="sanarmed-abscesso-periamigdaliano-2026" />
      <Fonte id="wikem-abscesso-periamigdaliano" />
      <Fonte id="msd-epiglotite" />
    </>
  )
}

function ParalisiaFacial() {
  const [testa, setTesta] = useState<number | null>(null)
  const [m, alt] = useConjunto()
  const [peso, setPeso] = useState('')
  const [tempo, setTempo] = useState<number | null>(null)
  const p = prednisonaDia(num(peso))
  const outro = m.has(0)
  const central = testa === 0 || outro
  const ramsay = m.has(1)
  const investigar = m.has(2) || m.has(3) || m.has(4)
  return (
    <>
      <h2 className="titulo-secao">Paralisia facial</h2>
      <Opcoes titulo="Pedir para levantar as sobrancelhas" opcoes={['A testa enruga dos dois lados: só a boca está torta', 'A testa não enruga do lado parado e o olho não fecha bem']} valor={testa} onChange={setTesta} />
      <div className="rotulo">Tem mais alguma coisa?</div>
      <Checklist itens={['Fraqueza no braço ou na perna, fala enrolada, visão dupla ou desequilíbrio', 'Bolhas ou dor forte no ouvido', 'Piorando devagar, há mais de 3 semanas', 'Otite com pus, trauma de crânio ou caroço na frente da orelha', 'Os dois lados do rosto']} marcados={m} alternar={alt} />
      {testa !== null || outro ? (
        <div className={`resultado ${central ? 'r-alto' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{central ? 'Pensar em AVC' : ramsay ? 'Zóster do ouvido (Ramsay Hunt)' : investigar ? 'Periférica, mas não parece Bell: investigar' : 'Periférica: paralisia de Bell'}</div>
          <div style={ESTILO_LINHAS}>
            {central ? (
              <span>• Hora em que estava bem, glicemia e tomografia agora: <Link to="/plantao/avc" style={{ color: 'inherit' }}>AVC</Link>.</span>
            ) : (
              <>
                {investigar ? <span>• {m.has(3) ? 'Otite, trauma ou parótida: otorrino e tomografia. ' : ''}{m.has(2) ? 'Piora lenta: ressonância, procurar tumor. ' : ''}{m.has(4) ? 'Dois lados: pensar em Guillain-Barré (ver reflexos e respiração), HIV, sífilis, sarcoidose.' : ''}</span> : null}
                {ramsay ? <span>• Aciclovir 800 mg, 5 vezes ao dia, por 7 dias, junto com a prednisona. Ajustar no rim doente. Tontura ou surdez junto: otorrino.</span> : null}
                <span>• Exame: ouvido, boca, parótida, força, reflexos e marcha. Sem isso não é Bell.</span>
                {investigar ? null : <span>• Não precisa de tomografia nem ressonância no caso típico. Pedir glicemia; HIV e sífilis.</span>}
              </>
            )}
          </div>
        </div>
      ) : null}
      {testa === 1 && !outro ? (
        <>
          <Opcoes titulo="Começou há" opcoes={['Até 3 dias', '4 a 7 dias', 'Mais de 7 dias']} valor={tempo} onChange={setTempo} />
          <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
          <div className="resultado r-baixo" aria-live="polite" style={ESTILO_RES}>
            <div className="resultado-rotulo">Tratar</div>
            <div style={ESTILO_LINHAS}>
              {investigar && !ramsay ? <span>• Corticoide: só depois de saber a causa.</span> : tempo === 2 ? <span>• Passou de 7 dias: o corticoide quase não ajuda. Cuidar do olho e acompanhar.</span> : (
                <span>• Prednisona 1 mg/kg, até 60 mg{p ? `: ${fmt(p, 0)} mg` : ''}, de manhã, por 5 dias. Depois baixar 10 mg por dia até parar{tempo === 1 ? '. Entre 4 e 7 dias o ganho é menor: decidir com a pessoa' : ''}.</span>
              )}
              {investigar && !ramsay ? null : <span>• Diabético: medir a glicemia em casa e ajustar o remédio enquanto toma. Não é proibido.</span>}
              <span>• Olho: lágrima artificial de 2 em 2 horas, pomada e fita à noite.</span>
              {investigar || ramsay ? null : <><span>• Paralisia completa, nada se mexe: antiviral junto pode ajudar um pouco. Nos outros, não.</span><span>• Criança: costuma voltar sozinha. Corticoide é opção, não obrigação.</span></>}
            </div>
          </div>
          <ul>
            <li>Rever em 1 semana e em 1 mês. Nada de melhora em 3 semanas, ou incompleta em 3 meses: ressonância e especialista.</li>
            <li>Gestante: pode ser Bell, mais comum no 3º trimestre. Medir a pressão.</li>
          </ul>
        </>
      ) : null}
      <div className="cartao" style={{ gap: 8 }}><Link to="/doencas/paralisia-facial" className="botao-link">Receita, olho e exercícios →</Link></div>
      <Fonte id="msd-paralisia-facial" />
      <Fonte id="afya-paralisia-facial-2026" />
    </>
  )
}

function VertigemAguda() {
  const [tipo, setTipo] = useState<number | null>(null)
  const [a, altA] = useConjunto()
  const [i, setI] = useState<number | null>(null)
  const [n, setN] = useState<number | null>(null)
  const [d, setD] = useState<number | null>(null)
  const r = lerHints(i, n, d, a.size)
  return (
    <>
      <h2 className="titulo-secao">Vertigem aguda: é AVC?</h2>
      <div className="rotulo">Tem algum sinal central?</div>
      <Checklist itens={VERTIGEM_ALERTA} marcados={a} alternar={altA} />
      <Opcoes titulo="Como é a vertigem" opcoes={['Não para há horas ou dias, piora ao mexer a cabeça', 'Dura segundos, só ao virar na cama ou olhar para cima', 'Vem em crises de minutos a horas, sem gatilho']} valor={tipo} onChange={setTipo} />
      {tipo === 0 ? (
        <>
          <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>HINTS: só com vertigem que não parou e nistagmo. Precisa de treino.</div></div>
          <Opcoes titulo="1. Impulso da cabeça: olhar seu nariz e girar rápido e pouco" opcoes={HINTS_IMPULSO} valor={i} onChange={setI} />
          <Opcoes titulo="2. Nistagmo ao olhar para os lados" opcoes={HINTS_NISTAGMO} valor={n} onChange={setN} />
          <Opcoes titulo="3. Tampar um olho e depois o outro" opcoes={HINTS_DESVIO} valor={d} onChange={setD} />
        </>
      ) : null}
      {tipo === 0 && r ? (
        <div className={`resultado ${r === 'central' ? 'r-alto' : r === 'periferico' ? 'r-baixo' : 'r-intermediario'}`} aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">{r === 'central' ? 'Padrão central: tratar como AVC' : r === 'periferico' ? 'Padrão periférico: neurite vestibular' : r === 'duvida' ? 'Exame incompleto: não afasta AVC' : 'Sem nistagmo, o HINTS não vale'}</div>
          <div style={ESTILO_LINHAS}>
            {r === 'periferico' ? (
              <>
                <span>• Tem que andar sem apoio e ouvir igual dos dois lados.</span>
                <span>• Dimenidrinato 50 mg de 6 em 6 horas por no máximo 3 dias. Depois disso atrasa a recuperação.</span>
                <span>• Levantar e se mexer cedo. Exercícios de reabilitação.</span>
                <span>• Corticoide nos 3 primeiros dias: o benefício é duvidoso. Decidir com a pessoa.</span>
                <span>• Pressão alta, diabetes, fibrilação ou mais de 60 anos: se ficar qualquer dúvida, ressonância.</span>
              </>
            ) : (
              <>
                {r === 'nao-serve' ? <span>• Ver a marcha: não anda sem apoio, tratar como AVC. Procurar também remédio, pressão baixa, glicemia e coração.</span> : null}
                <span>• Ressonância com difusão e angio. Tomografia normal não afasta AVC de cerebelo.</span>
                <span>• Nas primeiras 48 horas a ressonância também pode falhar: suspeita forte, internar e repetir.</span>
                {r === 'central' ? <span>• Está na janela: <Link to="/plantao/avc" style={{ color: 'inherit' }}>protocolo de AVC</Link>. Sonolência, vômito que não para ou dor de cabeça: cerebelo inchando, neurocirurgião.</span> : null}
              </>
            )}
          </div>
        </div>
      ) : null}
      {tipo !== null && tipo !== 0 && a.size ? (
        <div className="resultado r-alto" aria-live="polite" style={ESTILO_RES}><div className="resultado-rotulo">Tem sinal central: investigar AVC ou AIT</div></div>
      ) : null}
      {tipo === 1 ? (
        <>
          <div className="resultado r-baixo" style={ESTILO_RES}>
            <div className="resultado-rotulo">Vertigem posicional (VPPB)</div>
            <div style={ESTILO_LINHAS}>
              <span>• Confirmar com Dix-Hallpike: sentado, cabeça virada 45 graus, deitar rápido com a cabeça um pouco pendurada. Positivo: nistagmo para cima e de torção, que começa depois de segundos e passa em menos de 1 minuto. O ouvido ruim é o de baixo.</span>
              <span>• Tratar com manobra, não com remédio. Sem exame de imagem.</span>
            </div>
          </div>
          <div className="rotulo">Manobra de Epley</div>
          <ol>
            <li>Sentado, cabeça virada 45 graus para o lado ruim.</li>
            <li>Deitar rápido, cabeça pendurada uns 20 graus. Esperar 30 a 60 segundos.</li>
            <li>Girar a cabeça 90 graus para o lado bom. Esperar o mesmo tempo.</li>
            <li>Virar o corpo para o lado bom, nariz apontando para o chão. Esperar.</li>
            <li>Sentar devagar, com o queixo baixo. Repetir até o teste dar negativo.</li>
          </ol>
          <ul><li>Pescoço operado ou instável, ou doença da carótida: não fazer. Nistagmo que bate para baixo ou não cansa: pensar em causa central.</li></ul>
        </>
      ) : null}
      {tipo === 2 ? (
        <div className="resultado r-intermediario" style={ESTILO_RES}>
          <div className="resultado-rotulo">Crises sem gatilho</div>
          <div style={ESTILO_LINHAS}>
            <span>• Minutos, em quem tem risco de coração: AIT. <Link to="/plantao/ait" style={{ color: 'inherit' }}>Calcular o risco</Link>.</span>
            <span>• Com zumbido, ouvido cheio e perda de audição, de 20 minutos a 12 horas: Ménière.</span>
            <span>• Com história de enxaqueca, luz e barulho incomodando: enxaqueca vestibular.</span>
          </div>
        </div>
      ) : null}
      <div className="cartao" style={{ gap: 8 }}>
        <Link to="/doencas/vertigem" className="botao-link">Vertigem: tratamento →</Link>
        <Link to="/plantao/surdez-subita" className="botao-link">Perdeu a audição de repente →</Link>
      </div>
      <Fonte id="sanarmed-neurite-vestibular-2026" />
      <Fonte id="ms-cab28-queixas-2013" />
    </>
  )
}

function SurdezSubita() {
  const [o, setO] = useState<number | null>(null)
  const [a, altA] = useConjunto()
  const [peso, setPeso] = useState('')
  const p = prednisonaDia(num(peso))
  return (
    <>
      <h2 className="titulo-secao">Surdez súbita</h2>
      <Opcoes titulo="Otoscopia" opcoes={['Cera, secreção ou tímpano vermelho', 'Normal']} valor={o} onChange={setO} />
      <Checklist itens={['Vertigem forte, visão dupla, fraqueza ou rosto torto', 'Começou com mergulho, esforço ou trauma', 'Perdeu dos dois lados']} marcados={a} alternar={altA} />
      {a.size ? (
        <div className="resultado r-alto" aria-live="polite" style={ESTILO_RES}>
          <div className="resultado-rotulo">Não é o caso típico</div>
          <div style={ESTILO_LINHAS}>
            {a.has(0) ? <span>• Pode ser AVC: ressonância e <Link to="/plantao/avc" style={{ color: 'inherit' }}>protocolo</Link>.</span> : null}
            {a.has(1) ? <span>• Pode ser fístula ou fratura: repouso com cabeceira alta, não assoar, otorrino hoje. Trauma: tomografia.</span> : null}
            {a.has(2) ? <span>• Rever remédio (aminoglicosídeo, furosemida, quimioterapia), meningite, sífilis, HIV e doença autoimune.</span> : null}
          </div>
        </div>
      ) : null}
      {o === 0 ? <div className="resultado r-baixo" aria-live="polite" style={ESTILO_RES}><div className="resultado-rotulo">Tratar a causa e testar de novo</div><div style={ESTILO_LINHAS}><span>• Tirou a cera e continua sem ouvir: seguir como otoscopia normal.</span></div></div> : null}
      {o === 1 ? (
        <>
          <div className="rotulo">Diapasão de 512 Hz no meio da testa</div>
          <ul>
            <li>Som vai para o ouvido <b>bom</b>: perda do nervo. É a surdez súbita.</li>
            <li>Som vai para o ouvido <b>ruim</b>: problema de condução (cera, líquido, otite). Olhar de novo.</li>
            <li>Sem diapasão: pedir para cantarolar de boca fechada. Vale a mesma regra.</li>
          </ul>
          <Campo rotulo="Peso" valor={peso} onChange={setPeso} unidade="kg" />
          <div className="resultado r-intermediario" aria-live="polite" style={ESTILO_RES}>
            <div className="resultado-rotulo">Começar hoje</div>
            <div style={ESTILO_LINHAS}>
              <span>• Prednisona 1 mg/kg por dia, até 60 mg{p ? `: ${fmt(p, 0)} mg` : ''}, de manhã, por 7 a 14 dias. Depois reduzir em 5 dias.</span>
              <span>• Ajuda mais nas 2 primeiras semanas. Não esperar a audiometria.</span>
              <span>• Diabetes ou pressão difíceis: corticoide dentro do ouvido, com o otorrino, ou internar para controlar.</span>
              <span>• Sem antiviral. Vasodilatador e vitamina não têm prova de que ajudem.</span>
            </div>
          </div>
          <ul>
            <li>Otorrino em poucos dias. Audiometria no começo, em 1 semana e em 6 meses.</li>
            <li>Ressonância com contraste, mesmo se melhorar.</li>
            <li>Glicemia, hemograma, TSH, colesterol, sífilis e HIV.</li>
            <li>Avisar: cerca de metade volta ao normal.</li>
          </ul>
        </>
      ) : null}
      <div className="cartao" style={{ gap: 8 }}><Link to="/doencas/surdez-subita" className="botao-link">Receita e orientações →</Link></div>
      <Fonte id="hcufmg-surdez-subita-2020" />
      <Fonte id="msd-surdez-subita" />
    </>
  )
}

function ReacaoGraveRemedio() {
  const [m, alt] = useConjunto()
  const [pct, setPct] = useState('')
  const [s, altS] = useConjunto()
  const t = tipoReacao(m)
  const area = num(pct)
  const cls = classificarSsj(area)
  const pts = pontosScorten(s.size, area)
  return (
    <>
      <h2 className="titulo-secao">Reação a remédio: é grave?</h2>
      <Checklist itens={REACAO_SINAIS} marcados={m} alternar={alt} />
      <div className={`resultado ${t === 'leve' ? 'r-baixo' : t === 'pega' ? 'r-intermediario' : 'r-alto'}`} aria-live="polite" style={ESTILO_RES}>
        <div className="resultado-rotulo">{{ anafilaxia: 'Anafilaxia: adrenalina no músculo agora', ssj: 'Suspeita de Stevens-Johnson ou NET: internar', dress: 'Suspeita de DRESS: internar ou exames hoje', pega: 'Pustulose aguda (PEGA)', leve: 'Sem sinal grave marcado: exantema simples' }[t]}</div>
        <div style={ESTILO_LINHAS}>
          {t === 'anafilaxia' ? (
            <span>• Dose por peso em <Link to="/plantao/anafilaxia" style={{ color: 'inherit' }}>anafilaxia</Link>.</span>
          ) : t === 'ssj' ? (
            <>
              <span>• Parar hoje todo remédio novo das últimas 8 semanas que não seja vital. Cada dia conta.</span>
              <span>• UTI ou centro de queimados. Oftalmologista no 1º dia.</span>
              <span>• Tratar como queimado: ambiente quente, soro pela diurese (0,5 a 1 mL/kg por hora; precisa de menos que o queimado), sonda para comer, analgesia forte.</span>
              <span>• Curativo que não gruda. Não arrancar a pele. Não usar sulfadiazina de prata (é sulfa).</span>
              <span>• Sem antibiótico preventivo: colher culturas e tratar só infecção.</span>
              <span>• Corticoide, ciclosporina e imunoglobulina: sem consenso. Decisão do especialista.</span>
            </>
          ) : t === 'dress' ? (
            <>
              <span>• Remédio começou há 2 a 6 semanas? Parar: anticonvulsivante, alopurinol, sulfa, dapsona, minociclina, vancomicina, remédio da tuberculose.</span>
              <span>• Hemograma (eosinófilos, linfócitos atípicos), TGO, TGP, bilirrubina, INR, creatinina, urina, ECG e troponina.</span>
              <span>• TGO e TGP até 3 vezes o normal e sem outro órgão: corticoide creme e exames 2 vezes por semana.</span>
              <span>• Fígado, rim, pulmão ou coração: corticoide por boca ou na veia, reduzindo em semanas a meses. Volta se baixar rápido.</span>
              <span>• Evitar começar antibiótico ou anti-inflamatório sem necessidade. Não trocar por outro anticonvulsivante parecido.</span>
              <span>• Só febre com mancha: pode ser virose, dengue, sarampo ou sífilis. Pensar também nelas.</span>
            </>
          ) : t === 'pega' ? (
            <>
              <span>• Aparece em até 48 horas, em geral por antibiótico, antifúngico, hidroxicloroquina ou diltiazem.</span>
              <span>• Parar o remédio. Corticoide creme. Passa em 1 a 2 semanas, descamando.</span>
              <span>• Diferenciar de psoríase pustulosa e de infecção.</span>
            </>
          ) : (
            <>
              <span>• Manchas que coçam 1 a 2 semanas depois do remédio, sem ferida na boca. Parar o remédio.</span>
              <span>• Loratadina 10 mg por dia e dexametasona creme. Rever em 2 dias.</span>
              <span>• Ensinar os sinais de volta: pele que dói, bolha, boca ferida, rosto inchado, febre.</span>
            </>
          )}
        </div>
      </div>
      {t === 'ssj' ? (
        <>
          <Campo rotulo="Pele descolada ou que descola (palma da mão = 1%)" valor={pct} onChange={setPct} unidade="%" />
          {pct !== '' && !cls ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>De 1 a 100%. Não contar a pele só vermelha.</div></div> : null}
          <div className="rotulo">SCORTEN (primeiras 24 horas e no 3º dia)</div>
          <Checklist itens={SCORTEN} marcados={s} alternar={altS} />
          {cls ? (
            <div className="resultado r-alto" aria-live="polite" style={ESTILO_RES}>
              <div className="resultado-rotulo">{cls}</div>
              <div style={ESTILO_LINHAS}><span>• SCORTEN {pts} de 7: risco de morte perto de {pts >= 5 ? '90% ou mais' : `${mortalidadeScorten(pts)}%`}.</span></div>
            </div>
          ) : null}
        </>
      ) : null}
      <div className="cartao" style={{ gap: 8 }}><Link to="/doencas/reacao-remedio-pele" className="botao-link">Remédios que mais causam e o que fazer depois →</Link></div>
      <Fonte id="msd-ssj-net" />
      <Fonte id="intramed-farmacodermias-2023" />
    </>
  )
}

const TERMOS = new Map<string, string>()
for (const r of INDICE) if (r.rota.startsWith('/plantao/') || r.rota === '/crianca') TERMOS.set(r.rota, `${TERMOS.get(r.rota) ?? ''} ${r.titulo} ${r.termos}`)
const simples = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** Todos os protocolos, por área. */
function ListaPlantao() {
  const [q, setQ] = useState('')
  const f = simples(q.trim()).split(/\s+/).filter(Boolean)
  const achados = ITENS_MENU.filter((i) => { const alvo = simples(`${i.nome} ${TERMOS.get(i.id === 'crianca-peso' ? '/crianca' : `/plantao/${i.id}`) ?? ''}`); return f.every((p) => alvo.includes(p)) })
  return (
    <>
      <input className="campo" type="search" placeholder="Buscar protocolo" aria-label="Buscar protocolo" value={q} onChange={(e) => setQ(e.target.value)} />
      {[...new Set(achados.map((i) => i.grupo))].map((g) => {
        const itens = achados.filter((i) => i.grupo === g)
        return (
          <details key={g + (f.length ? 'x' : '')} className="grupo-recolhe" open={f.length || g === 'Emergências gerais' ? true : undefined}>
            <summary>{g} <span className="texto-2">({itens.length})</span></summary>
            <div className="lista-compacta">{itens.map((i) => <Link key={i.id} to={`/plantao/${i.id}`}><span><b>{i.nome}</b></span><IconeSeta cor="var(--texto-2)" /></Link>)}</div>
          </details>
        )
      })}
      {!achados.length ? <p className="texto-2">Nada com esse nome.</p> : null}
    </>
  )
}

export function Plantao() {
  const { aba } = useParams()
  return (
    <>
      <header className="hero hero-plantao">
        <div className="hero-titulo">
          <Link to={aba ? '/plantao' : '/'} className="voltar" aria-label="Voltar" style={{ background: 'rgba(255,255,255,0.18)', border: 0 }}>
            <IconeVoltar cor="#fff" />
          </Link>
          <h1 style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 26 }}>Modo plantão</h1>
        </div>
        {aba ? <MenuTemas itens={ITENS_MENU} atual={aba} base="/plantao" rotulo="Protocolo" /> : null}
      </header>
      <main className="conteudo">
        {!aba ? <ListaPlantao /> : aba === 'sepse' ? <Sepse /> : aba === 'cad' ? <Cad /> : aba === 'dor-toracica' ? <DorToracica /> : aba === 'avc' ? <Avc /> : aba === 'pre-eclampsia' ? <PreEclampsia /> : aba === 'anafilaxia' ? <Anafilaxia /> : aba === 'hipercalemia' ? <Hipercalemia /> : aba === 'hiponatremia' ? <Hiponatremia /> : aba === 'ait' ? <Ait /> : aba === 'tep' ? <Tep /> : aba === 'abstinencia' ? <Abstinencia /> : aba === 'arritmias' ? <Arritmias /> : aba === 'bradicardia' ? <Bradicardia /> : aba === 'eap' ? <EdemaPulmao /> : aba === 'crise-adrenal' ? <CriseAdrenal /> : aba === 'meningite' ? <Meningite /> : aba === 'iam-supra' ? <IamSupra /> : aba === 'disseccao-aorta' ? <DisseccaoAorta /> : aba === 'hipocalemia' ? <Hipocalemia /> : aba === 'hipernatremia' ? <Hipernatremia /> : aba === 'hda-varicosa' ? <HdaVaricosa /> : aba === 'hda-nao-varicosa' ? <HdaNaoVaricosa /> : aba === 'neutropenia-febril' ? <NeutropeniaFebril /> : aba === 'dengue-grave' ? <DengueGrave /> : aba === 'hemorragia-cerebral' ? <HemorragiaCerebral /> : aba === 'hsa' ? <Hsa /> : aba === 'iam-sem-supra' ? <IamSemSupra /> : aba === 'fibrilacao-atrial' ? <FibrilacaoAtrial /> : aba === 'pericardite' ? <Pericardite /> : aba === 'isquemia-mesenterica' ? <IsquemiaMesenterica /> : aba === 'fratura-exposta' ? <FraturaExposta /> : aba === 'snm' ? <Snm /> : aba === 'serotoninergica' ? <Serotoninergica /> : aba === 'torcao-testicular' ? <TorcaoTesticular /> : aba === 'raiva' ? <Raiva /> : aba === 'tetano' ? <Tetano /> : aba === 'ofidismo' ? <Ofidismo /> : aba === 'escorpionismo' ? <Escorpionismo /> : aba === 'paracetamol' ? <Paracetamol /> : aba === 'organofosforados' ? <Organofosforados /> : aba === 'opioides' ? <Opioides /> : aba === 'benzodiazepinicos' ? <Benzodiazepinicos /> : aba === 'cocaina' ? <Cocaina /> : aba === 'hipoglicemia' ? <Hipoglicemia /> : aba === 'crise-hipertensiva' ? <CriseHipertensiva /> : aba === 'ehh' ? <Ehh /> : aba === 'asma' ? <CriseAsma /> : aba === 'dpoc' ? <DpocExacerbada /> : aba === 'agitacao' ? <AgitacaoPsicomotora /> : aba === 'hipocalcemia' ? <Hipocalcemia /> : aba === 'hipercalcemia' ? <Hipercalcemia /> : aba === 'magnesio' ? <Magnesio /> : aba === 'intoxicacao-alcoolica' ? <IntoxicacaoAlcoolica /> : aba === 'insulina-hospitalar' ? <InsulinaHospitalar /> : aba === 'pancreatite' ? <Pancreatite /> : aba === 'colecistite-colangite' ? <ColecistiteColangite /> : aba === 'encefalopatia-hepatica' ? <EncefalopatiaHepatica /> : aba === 'pbe-ascite' ? <PbeAscite /> : aba === 'hdb' ? <Hdb /> : aba === 'apendicite' ? <Apendicite /> : aba === 'colica-nefretica' ? <ColicaNefretica /> : aba === 'leptospirose' ? <Leptospirose /> : aba === 'pe-diabetico' ? <PeDiabetico /> : aba === 'fasciite' ? <Fasciite /> : aba === 'araneismo' ? <Araneismo /> : aba === 'pneumotorax' ? <Pneumotorax /> : aba === 'epistaxe' ? <Epistaxe /> : aba === 'hemocomponentes' ? <Hemocomponentes /> : aba === 'reacao-transfusional' ? <ReacaoTransfusional /> : aba === 'transfusao-macica' ? <TransfusaoMacica /> : aba === 'hemorragia-pos-parto' ? <HemorragiaPosParto /> : aba === 'cardiotocografia' ? <Cardiotocografia /> : aba === 'partograma' ? <Partograma /> : aba === 'parto-prematuro' ? <PartoPrematuro /> : aba === 'sangramento-gestacao' ? <SangramentoGestacao /> : aba === 'contracepcao' ? <Contracepcao /> : aba === 'otite-media' ? <OtiteMediaAguda /> : aba === 'orquiepididimite' ? <Orquiepididimite /> : aba === 'calazio-hordeolo' ? <CalazioHordeolo /> : aba === 'queimadura-solar' ? <QueimaduraSolar /> : aba === 'enxaqueca' ? <EnxaquecaPs /> : aba === 'lombalgia' ? <Lombalgia /> : aba === 'crise-panico' ? <CrisePanico /> : aba === 'acatisia' ? <Acatisia /> : aba === 'cad-pediatrica' ? <CadPediatrica /> : aba === 'bolsa-rota' ? <BolsaRota /> : aba === 'bronquiolite' ? <Bronquiolite /> : aba === 'crupe' ? <Crupe /> : aba === 'reanimacao-neonatal' ? <ReanimacaoNeonatal /> : aba === 'asma-crianca' ? <AsmaCrianca /> : aba === 'itu-crianca' ? <ItuCrianca /> : aba === 'falciforme' ? <Falciforme /> : aba === 'trauma' ? <Trauma /> : aba === 'trauma-cranio' ? <TraumaCranio /> : aba === 'queimadura' ? <Queimadura /> : aba === 'sutura' ? <Sutura /> : aba === 'obstrucao-intestinal' ? <ObstrucaoIntestinal /> : aba === 'entorse' ? <Entorse /> : aba === 'fraturas' ? <Fraturas /> : aba === 'luxacao' ? <Luxacao /> : aba === 'olho-vermelho' ? <OlhoVermelho /> : aba === 'olho-trauma' ? <OlhoTrauma /> : aba === 'engasgo' ? <Engasgo /> : aba === 'garganta-grave' ? <GargantaGrave /> : aba === 'paralisia-facial' ? <ParalisiaFacial /> : aba === 'vertigem-aguda' ? <VertigemAguda /> : aba === 'surdez-subita' ? <SurdezSubita /> : aba === 'reacao-grave-remedio' ? <ReacaoGraveRemedio /> : aba === 'parada' ? <Parada /> : aba === 'intubacao' ? <Intubacao /> : aba === 'drogas-bomba' ? <DrogasBomba /> : aba === 'febre-sem-foco' ? <FebreSemFoco /> : aba === 'convulsao-febril' ? <ConvulsaoFebril /> : aba === 'desidratacao' ? <Desidratacao /> : aba === 'pneumonia-crianca' ? <PneumoniaCrianca /> : aba === 'ictericia' ? <Ictericia /> : aba === 'crianca-peso' ? <Navigate to="/crianca" replace /> : aba === 'diluicao' ? <Navigate to="/calculadoras/diluicao" replace /> : <Curb65 />}
      </main>
    </>
  )
}
