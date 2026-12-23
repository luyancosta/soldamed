// Texto livre do plantão vira texto de prontuário, separado por partes e em termos médicos.
// Roda só no aparelho. Regra de ouro: não acrescenta nenhuma informação; cada troca de palavra
// aparece em "mudancas", e o que o texto não diz aparece em "faltou".

export type SecaoTexto = 'id' | 'qp' | 'hda' | 'antecedentes' | 'medicacoes' | 'alergias' | 'exame' | 'exames' | 'hipotese' | 'conduta'
export const TITULOS: Record<SecaoTexto, string> = {
  id: 'ID', qp: 'QP', hda: 'HDA', antecedentes: 'Antecedentes', medicacoes: 'Medicações em uso', alergias: 'Alergias', exame: 'Exame físico', exames: 'Exames', hipotese: 'Hipótese diagnóstica', conduta: 'Conduta',
}
const ORDEM: SecaoTexto[] = ['id', 'qp', 'hda', 'antecedentes', 'medicacoes', 'alergias', 'exame', 'exames', 'hipotese', 'conduta']

export type TextoMedico = { texto: string; partes: { secao: SecaoTexto; texto: string }[]; mudancas: [string, string][]; faltou: string[] }

const semAcento = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
/** Palavra inteira, com acento contando como letra. */
const p = (miolo: string) => new RegExp(`(?<![\\p{L}\\d])(?:${miolo})(?![\\p{L}\\d])`, 'giu')

// ---------------------------------------------------------------- trocas
/** Siglas e atalhos de digitação. */
const ATALHOS: [RegExp, string][] = [
  [p('pcte|pact|pcnt|pct(?=\\s+\\p{L})'), 'paciente'], [/(?<![\p{L}\d])c\/\s*/giu, 'com '], [/(?<![\p{L}\d])s\/\s*(?=\p{L}{2})/giu, 'sem '], [/(?<![\p{L}\d])p\/\s*(?=\p{L})/giu, 'para '],
  [p('hj'), 'hoje'], [p('qdo|qnd|qndo'), 'quando'], [p('mto|mt'), 'muito'], [p('mta'), 'muita'], [p('tb|tbm'), 'também'], [p('q'), 'que'], [p('pq'), 'porque'], [p('n(?=\\s+(?:tem|teve|est[áa]|sente|refere|usa|toma))'), 'não'],
  [p('t[áa](?=\\s+(?:com|sem|sentindo|tomando|usando|melhor|pior))'), 'está'], [p('abd|abdomen'), 'abdome'], [p('mmii'), 'membros inferiores'], [p('mmss'), 'membros superiores'], [p('tto|ttt'), 'tratamento'],
]
const SIGLAS: [RegExp, string][] = [
  [p('has'), 'hipertensão arterial sistêmica'], [p('dm\\s?2|dm\\s?ii'), 'diabetes mellitus tipo 2'], [p('dm\\s?1|dm\\s?i'), 'diabetes mellitus tipo 1'], [p('dm'), 'diabetes mellitus'], [p('dlp'), 'dislipidemia'], [p('drc'), 'doença renal crônica'],
  [p('dpoc'), 'doença pulmonar obstrutiva crônica'], [p('icc|ic'), 'insuficiência cardíaca'], [p('fa'), 'fibrilação atrial'], [p('iam'), 'infarto agudo do miocárdio'], [p('avc|ave'), 'acidente vascular cerebral'], [p('itu'), 'infecção do trato urinário'],
  [p('tvp'), 'trombose venosa profunda'], [p('tep'), 'tromboembolismo pulmonar'], [p('beg'), 'bom estado geral'], [p('reg'), 'regular estado geral'], [p('meg'), 'mau estado geral'], [p('lote'), 'lúcido e orientado no tempo e no espaço'], [p('tec'), 'tempo de enchimento capilar'],
  [/(?<![\p{L}\d])mvf(?:\s*\+)?(?![\p{L}])/giu, 'murmúrio vesicular fisiológico'], [/(?<![\p{L}\d])mv\s*\+/giu, 'murmúrio vesicular presente'], [p('mv'), 'murmúrio vesicular'], [/(?<![\p{L}\d])s(?:em |\/ ?)ra(?![\p{L}])/giu, 'sem ruídos adventícios'], [/(?<![\p{L}\d])(?:brnf|bnrnf|rcr)(?:\s*(?:em\s*)?2t)?(?![\p{L}])/giu, 'bulhas rítmicas e normofonéticas em 2 tempos'], [/(?<![\p{L}\d])s(?:em |\/ ?)s(?![\p{L}])/giu, 'sem sopros'],
  [/(?<![\p{L}\d])rha\s*\+(?!\p{L})/giu, 'ruídos hidroaéreos presentes'],
]
/** Do jeito de falar para o termo médico. As mais longas vêm primeiro. */
const TERMOS: [RegExp, string][] = [
  [p('dor (?:na|em) (?:boca d[oe] est[ôo]mago)|dor no est[ôo]mago'), 'epigastralgia'], [p('dor de cabe[çc]a|dor na cabe[çc]a'), 'cefaleia'], [p('falta de ar|dificuldade (?:para|pra|de) respirar|f[ôo]lego curto'), 'dispneia'],
  [p('dor no peito'), 'dor torácica'], [p('dor na barriga|dor abd'), 'dor abdominal'], [p('dor na lombar|dor na coluna lombar'), 'lombalgia'], [p('(?:dor|ard[êe]ncia|ardor|queima[çc][ãa]o) (?:ao|para|pra|quando vai|na hora de) (?:urinar|fazer xixi|mijar)'), 'disúria'],
  [p('urinando (?:toda hora|muitas vezes|v[áa]rias vezes)|indo muito ao banheiro (?:para|pra) urinar'), 'polaciúria'], [p('sangue na urina|urina com sangue|xixi com sangue'), 'hematúria'], [p('v[ôo]mitos? com sangue|vomitando sangue|vomitou sangue'), 'hematêmese'],
  [p('fezes (?:pretas|cor de borra de caf[ée])|coc[ôo] preto'), 'melena'], [p('sangue nas fezes|fezes com sangue|coc[ôo] com sangue'), 'hematoquezia'], [p('tosse com sangue|tossindo sangue|escarro com sangue'), 'hemoptise'], [p('tosse com (?:catarro|secre[çc][ãa]o)|tosse cheia'), 'tosse produtiva'],
  [p('intestino preso|pris[ãa]o de ventre'), 'constipação'], [p('enjoos?|enj[ôo]os?'), 'náuseas'], [p('cora[çc][ãa]o (?:acelerado|disparado)|batedeira(?: no peito)?'), 'palpitações'], [p('incha[çc]o (?:nas|das) pernas|pernas inchadas'), 'edema de membros inferiores'], [p('incha[çc]o'), 'edema'],
  [p('suor frio|suando frio'), 'sudorese fria'], [p('suor (?:à|a|de) noite|suor noturno'), 'sudorese noturna'], [p('falta de apetite|perda (?:do|de) apetite'), 'hiporexia'], [p('coceira'), 'prurido'], [p('dor (?:ao|para|pra) engolir'), 'odinofagia'], [p('dificuldade (?:para|pra|de|em) engolir'), 'disfagia'],
  [p('nariz entupido'), 'obstrução nasal'], [p('nariz escorrendo'), 'coriza'], [p('dor (?:de|no) ouvido'), 'otalgia'], [p('(?:vista|vis[ãa]o) (?:emba[çc]ada|turva)'), 'turvação visual'], [p('dor nas (?:juntas|articula[çc][õo]es)'), 'artralgia'], [p('dor no corpo|dores no corpo|dor muscular'), 'mialgia'],
  [p('formigamento'), 'parestesia'], [p('boca torta'), 'desvio de rima labial'], [p('(?:fala|voz) enrolada'), 'disartria'], [p('desmaios?'), 'síncope'], [p('menstrua[çc][ãa]o atrasada'), 'atraso menstrual'], [p('barriga inchada'), 'distensão abdominal'], [p('azia'), 'pirose'],
  [p('ataque (?:do cora[çc][ãa]o|card[íi]aco)'), 'infarto agudo do miocárdio'], [p('derrame(?!\\s+(?:pleural|peric[áa]rdico|articular))'), 'acidente vascular cerebral'],
  [p('ficou desacordad[oa]|perdeu a consci[êe]ncia'), 'teve perda da consciência'],
  [p('reclama(?:ndo)? de'), 'queixa-se de'], [p('diz que|fala que|contou que|disse que'), 'refere que'], [p('dodo[íi]'), 'ferimento'],
]

/** Só nos antecedentes: "chegou com a pressão alta" não é o mesmo que ser hipertenso. */
const DOENCAS: [RegExp, string][] = [
  [p('press[ãa]o alta'), 'hipertensão arterial'], [p('colesterol alto'), 'dislipidemia'], [p('(?<!ex-?)fumante'), 'tabagista'], [p('ex-?\\s?fumante'), 'ex-tabagista'], [p('alco[óo]latra'), 'etilista'], [p('pedra (?:no rim|nos rins)'), 'nefrolitíase'], [p('pedra na ves[íi]cula'), 'colelitíase'],
]
/** Siglas que ficam sempre em maiúsculas. */
const MAIUSCULAS = p('ecg|rx|tc|rm|usg|pcr|aas|vni|vo|ev|iv|im|sc|sl|hb|ht|eas|uti|vhs|ns1|inr|tgo|tgp|ck-?mb|bhcg|d-?dimero')

// ---------------------------------------------------------------- separação em partes
const ROTULO: [SecaoTexto, RegExp][] = [
  ['id', /^(?:id|identificacao)\s*:/], ['qp', /^(?:qp|queixa(?: principal)?|qpd)\s*:/], ['hda', /^(?:hda|hma|hpma|hda\/hma|historia(?: da doenca atual)?)\s*:/], ['antecedentes', /^(?:ap|app|hpp|hf|antecedentes(?: pessoais| familiares)?|comorbidades|hv|habitos)\s*:/],
  ['medicacoes', /^(?:muc|mu|medicac(?:ao|oes)(?: em uso| de uso continuo)?|em uso|uso continuo)\s*:/], ['alergias', /^alergias?\s*:/], ['exame', /^(?:ef|exame fisico|ao exame|exame|ssvv|sinais vitais|geral|acv|ar|abd|ext)\s*:/], ['exames', /^(?:exames(?: complementares)?|lab|laboratorio|ecg|rx|tc|usg)\s*:/],
  ['hipotese', /^(?:hd|hipotese(?:s)?(?: diagnostica(?:s)?)?|impressao|diagnostico)\s*:/], ['conduta', /^(?:cd|conduta|plano|prescricao)\s*:/],
]
/** Rótulos que são parte do conteúdo e não devem sumir ("ACV: ..."). */
const MANTEM_ROTULO = /^(?:geral|acv|ar|abd|ext|ecg|rx|tc|usg|hf|hv|habitos)\s*:/

const PISTA: [SecaoTexto, RegExp][] = [
  ['conduta', /^(?:e |foi |vou |ja )?(?:solicit|prescr|orient(?:o|ad|ei|ac)|alta\b|libera|retorn|medic(?:o|ad|ei)\b|adminis|intern(?:o|ad|ar|ac)|encaminh|mantenho|manter|inici(?:o|ad|ar|ei)\b|peco\b|pedi\b|reavali|deix(?:o|ar|ei) em observ|em observacao|conduta|feito\b|fiz\b)/],
  ['hipotese', /^(?:hd\b|hipotese|suspeita|impressao|diagnostico de|provavel\b|penso em|\?)/],
  ['alergias', /\balerg/],
  ['medicacoes', /^(?:e |ja )?(?:em uso|faz uso|usa\b|uso (?:continuo|de)|toma\b|tomando|muc\b|nao (?:usa|toma)\b|nega uso de medic)/],
  ['exame', /(?:^|\s)(?:pa|fc|fr|spo2|sato2|sat|saturacao|tax|temp|hgt|dx|glasgow|gcs)\s*[:=]?\s*\d|\b(?:beg|reg|meg|bom estado geral|regular estado geral|mau estado geral|lote|corad[oa]|descorad[oa]|(?:des)?hidratad[oa]|(?:an)?icteric[oa]|(?:a)?cianotic[oa]|afebril|mvf|mv\b|murmurio|creptos|crepita|estertor|sibilos|roncos|bulhas|brnf|bnrnf|rcr|sopro|rha|ruidos|abd|abdome|abdomen|flacido|indolor|palpacao|ausculta|percussao|descompressao|blumberg|murphy|giordano|rigidez de nuca|kernig|brudzinski|pupilas|isocoric|otoscopia|oroscopia|orofaringe|hiperemia|tec\b|pulsos|perfusao|panturrilhas?|ao exame|exame fisico|forca grau|deficit)/],
  ['exames', /\b(?:ecg|eletro(?:cardiograma)?|rx|raio[- ]?x|radiografia|tc|tomografia|usg|ultrassom|hemograma|troponina|hb|leuco(?:citos|s)?|plaq|creat(?:inina)?|ureia|pcr|eas|urina 1|sumario de urina|urocultura|lactato|gasometria|d-?dimero|beta ?hcg|ns1)\b/],
  ['antecedentes', /\b(?:hipertens[oa]\b|has\b|diabet|dm ?[12]?\b|dlp\b|dislipidemi|tabagis|ex-?fumante|fumante|fuma\b|etilis|bebe (?:todo|muito|social)|asmatic|asma\b|dpoc\b|drc\b|renal cronic|icc?\b|cardiopat|iam\b|infarto previo|avc previo|ja (?:teve|fez|operou)|cirurgi|operou|operad[oa]|comorbidade|antecedente|historia familiar|(?:mae|pai|irma|irmao)\s+(?:teve|tem|com|falec|morreu|hipertens|diabet)|gestante|gravida|gravidez|g\dp\d|hipotireoid|epilep|hiv\b|cancer|colesterol alto)|^(?:e |tem |com |portador[a]? de |historico de )?pressao alta(?! hoje| agora)/],
  ['hda', /\b(?:dor|febre|tosse|vomit|diarreia|enjoo|nausea|falta de ar|dispneia|tontura|vertigem|coceira|inchaco|sangramento|corrimento|ardencia|desde|comecou|iniciou|ha \d|faz \d|piora|melhora|irradia|evoluiu|refere|queixa|nega|sem|caiu|queda|acidente|bateu|cortou|mordida|desmai|calafrio|fraqueza|formiga|cansaco|palpita|procur|veio|trazid)/],
]

const ID_INICIO = /^\s*(?:(?:paciente|pcte|pact|pcnt|pct|pte)\.?\s*,?\s*)?((?:do sexo |sexo )?(?:homem|mulher|masculino|feminino|masc|fem|menino|menina|crian[çc]a|idoso|idosa|gestante|rn|m|f)\.?(?=[\s,]))?\s*,?\s*(?:de |com )?(?:(\d{1,3})\s*(anos?|a|meses|m[eê]s|m|dias|d)(?![\p{L}\d])\.?(?:\s*de idade)?)?\s*,?\s*((?:do sexo |sexo )?(?:masculino|feminino|masc|fem|homem|mulher|m|f)\.?(?=[\s,]|$))?/iu

const SEXO: Record<string, string> = { homem: 'do sexo masculino', masculino: 'do sexo masculino', masc: 'do sexo masculino', m: 'do sexo masculino', menino: 'do sexo masculino', idoso: 'do sexo masculino', mulher: 'do sexo feminino', feminino: 'do sexo feminino', fem: 'do sexo feminino', f: 'do sexo feminino', menina: 'do sexo feminino', idosa: 'do sexo feminino', gestante: 'gestante' }

/** Tira "homem 45a" do começo e devolve o resto da frase. */
function tirarIdentificacao(s: string): { id: string; resto: string } | null {
  const m = ID_INICIO.exec(s)
  if (!m || !m[2]) return null
  const n = Number(m[2]), u = semAcento(m[3])
  if (n > 120) return null
  const unidade = /^a/.test(u) ? (n === 1 ? 'ano' : 'anos') : /^m/.test(u) ? (n === 1 ? 'mês' : 'meses') : n === 1 ? 'dia' : 'dias'
  const palavra = semAcento(`${m[1] ?? m[4] ?? ''}`).replace(/do sexo |sexo |\./g, '').trim()
  const sexo = SEXO[palavra]
  if (!sexo && !/^\s*(?:paciente|pcte|pact|pcnt|pct|pte|crian|rn)/i.test(s)) {
    // "45 anos, dor" ainda é identificação; "3 dias de febre" não é.
    if (!/^a|^m/.test(u) || /^\s*de\s/i.test(s.slice(m[0].length))) return null
  }
  return { id: `Paciente${sexo ? ` ${sexo}` : ''}, ${n} ${unidade}`, resto: s.slice(m[0].length).replace(/^[\s,.;-]+/, '') }
}

// ---------------------------------------------------------------- sinais vitais
type Sinal = { nome: string; re: RegExp; monta: (m: RegExpExecArray) => string | null }
const num = (s: string) => Number(s.replace(',', '.'))
const SINAIS: Sinal[] = [
  { nome: 'PA', re: /(?<![\p{L}\d])(?:pa|press[ãa]o(?: arterial)?)\s*(?:de|:|=)?\s*(\d{1,3})\s*(?:x|\/|por)\s*(\d{1,3})(?:\s*mm\s?hg)?/iu, monta: (m) => { let a = num(m[1]), b = num(m[2]); if (a < 30 && b < 20) { a *= 10; b *= 10 } return a >= 40 && a <= 300 && b >= 10 && b < a ? `PA ${a} × ${b} mmHg` : null } },
  { nome: 'FC', re: /(?<![\p{L}\d])(?:fc|pulso)\s*(?:de|:|=)?\s*(\d{2,3})(?:\s*bpm)?/iu, monta: (m) => (num(m[1]) >= 20 && num(m[1]) <= 300 ? `FC ${m[1]} bpm` : null) },
  { nome: 'FR', re: /(?<![\p{L}\d])fr\s*(?:de|:|=)?\s*(\d{1,3})(?:\s*(?:irpm|ipm|mrpm|rpm))?/iu, monta: (m) => (num(m[1]) >= 4 && num(m[1]) <= 120 ? `FR ${m[1]} irpm` : null) },
  { nome: 'SpO₂', re: /(?<![\p{L}\d])(?:spo2|sato2|sat(?:ura[çc][ãa]o|urando|ura)?)\s*(?:de|:|=|em)?\s*(?:o2\s*)?(\d{2,3})\s*%?(\s*(?:em\s*)?(?:aa|ar ambiente))?/iu, monta: (m) => (num(m[1]) >= 30 && num(m[1]) <= 100 ? `SpO₂ ${m[1]}%${m[2] ? ' em ar ambiente' : ''}` : null) },
  { nome: 'Temperatura', re: /(?<![\p{L}\d])(?:tax|temp(?:eratura)?|t)\s*(?:de|:|=)?\s*(\d{2}(?:[.,]\d)?)\s*(?:°|º)?\s*c?(?![\p{L}\d])/iu, monta: (m) => (num(m[1]) >= 30 && num(m[1]) <= 43 ? `temperatura ${m[1].replace('.', ',')} °C` : null) },
  { nome: 'Glicemia', re: /(?<![\p{L}\d])(?:hgt|dx|gc|glicemia(?: capilar)?)\s*(?:de|:|=)?\s*(\d{2,3})(?:\s*mg\/dl)?/iu, monta: (m) => (num(m[1]) >= 10 && num(m[1]) <= 999 ? `glicemia capilar ${m[1]} mg/dL` : null) },
  { nome: 'Glasgow', re: /(?<![\p{L}\d])(?:glasgow|gcs|ecg(?=\s*(?:de|:|=)?\s*1?\d(?!\d)))\s*(?:de|:|=)?\s*(1[0-5]|[3-9])(?:\s*\/\s*15)?(?!\d)/iu, monta: (m) => `Glasgow ${m[1]}` },
]

/** Uma vez por sinal; número impossível fica no texto, para a pessoa ver. */
function tirarSinais(s: string, achados: string[], mudancas: [string, string][]): string {
  let r = s
  for (const x of SINAIS) {
    const m = x.re.exec(r)
    const t = m ? x.monta(m) : null
    if (!m || !t) continue
    achados.push(t)
    if (x.nome === 'PA' && num(m[1]) < 30) mudancas.push([m[0].trim(), t])
    r = r.slice(0, m.index) + ' ' + r.slice(m.index + m[0].length)
  }
  return r.replace(/^[\s,;.]+|[\s,;]+$/g, '').replace(/\s*,\s*(?=,)/g, '').replace(/\s{2,}/g, ' ')
}

// ---------------------------------------------------------------- montagem
const capital = (s: string) => (s ? s[0].toLocaleUpperCase('pt-BR') + s.slice(1) : s)
const ponto = (s: string) => (/[.!?:]$/.test(s) ? s : `${s}.`)

function trocar(s: string, secao: SecaoTexto, porExtenso: boolean, mudancas: [string, string][]): string {
  let r = s
  const aplica = (lista: [RegExp, string][]) => {
    for (const [re, para] of lista)
      r = r.replace(re, (achado) => {
        if (semAcento(achado.trim()) !== semAcento(para.trim())) mudancas.push([achado.trim(), para.trim()])
        return para
      })
  }
  aplica(ATALHOS)
  if (secao !== 'exames' && secao !== 'conduta') {
    aplica(TERMOS)
    if (secao === 'antecedentes') aplica(DOENCAS)
    if (porExtenso) aplica(SIGLAS)
  }
  r = r.replace(MAIUSCULAS, (x) => x.toUpperCase())
  r = r.replace(p('pro'), 'para o').replace(p('pra'), 'para')
  // Tempo: "ha 2 dias", "faz 2 dias" → "há 2 dias"
  r = r.replace(/(?<![\p{L}\d])(?:ha|h[áa]|faz)(?=\s+(?:\d|um|uma|dois|duas|cerca|mais|alguns|algumas)(?![\p{L}]*\s*(?:uso)))/giu, 'há')
  // Negação: o sentido nunca muda, só a forma.
  const NAO = /(?<![\p{L}\d])n[ãa]o\s+(?:tem|teve|est[áa] com|apresenta|apresentou|refere|referiu)(?=\s)/giu
  if (NAO.test(r)) {
    const novo = secao === 'exame' ? 'sem' : 'nega'
    r = r.replace(NAO, (x) => { mudancas.push([x, novo]); return novo }).replace(/(?<![\p{L}\d])nem(?=\s)/giu, 'e')
  }
  if (secao === 'hda') r = r.replace(/^com\s+/iu, '')
  return r.replace(/\s{2,}/g, ' ').trim()
}

function secaoDaPista(frase: string, atual: SecaoTexto): SecaoTexto {
  const t = semAcento(frase).trim()
  for (const [s, re] of PISTA) if (re.test(t)) return s === 'exame' && /\bao exame de\b/.test(t) ? 'exames' : s
  return atual
}

/** Separa em pedaços por vírgula, sem quebrar número decimal nem parênteses. */
function pedacos(frase: string): string[] {
  const saida: string[] = []
  let buf = '', nivel = 0
  for (let i = 0; i < frase.length; i++) {
    const c = frase[i]
    if (c === '(') nivel++
    if (c === ')') nivel = Math.max(0, nivel - 1)
    if (c === ',' && !nivel && !(/\d/.test(frase[i - 1] ?? '') && /\d/.test(frase[i + 1] ?? ''))) { saida.push(buf); buf = '' } else buf += c
  }
  saida.push(buf)
  return saida.map((x) => x.trim()).filter(Boolean)
}

export function organizarTexto(entrada: string, { porExtenso = true } = {}): TextoMedico {
  const mudancas: [string, string][] = []
  const sinais: string[] = []
  const partes = new Map<SecaoTexto, string[]>() // frases por parte
  const por = (s: SecaoTexto, frase: string) => { if (frase.trim()) partes.set(s, [...(partes.get(s) ?? []), frase.trim()]) }

  let fixa: SecaoTexto | null = null // parte aberta por um rótulo ("EF:")
  let atual: SecaoTexto = 'hda'
  for (const linha of entrada.replace(/\r/g, '').split('\n')) {
    let resto = linha.replace(/^\s*[-*•#>]+\s*/, '').trim()
    if (!resto) continue
    const n = semAcento(resto)
    const rot = ROTULO.find(([, re]) => re.test(n))
    if (rot) {
      fixa = rot[0]
      if (!MANTEM_ROTULO.test(n)) resto = resto.slice(resto.indexOf(':') + 1).trim()
      if (!resto) continue
    }
    if (!fixa || fixa === 'id') {
      const id = tirarIdentificacao(resto)
      if (id && !partes.has('id')) { por('id', id.id); resto = id.resto; if (!resto) continue }
      else if (fixa === 'id') { por('id', trocar(resto, 'id', porExtenso, mudancas)); continue }
    }
    for (const frase of resto.split(/(?<=[^\d\s][.!?])\s+|(?<=\d[.!?])\s+(?=\p{L})|\s*;\s*/u)) {
      const f = frase.replace(/[.;\s]+$/, '').trim()
      if (!f) continue
      if (fixa) {
        const limpo = fixa === 'exame' ? tirarSinais(f, sinais, mudancas) : f
        por(fixa, trocar(limpo, fixa, porExtenso, mudancas))
        continue
      }
      // Sem rótulo: cada pedaço vai para a sua parte; o que não dá pista fica com o vizinho.
      const grupos: [SecaoTexto, string[]][] = []
      for (const ped of pedacos(f)) {
        const s = secaoDaPista(ped, atual)
        atual = s
        const limpo = s === 'exame' ? tirarSinais(ped, sinais, mudancas) : ped
        if (!limpo) continue
        const txt = trocar(limpo, s, porExtenso, mudancas)
        const ult = grupos[grupos.length - 1]
        if (ult && ult[0] === s) ult[1].push(txt)
        else grupos.push([s, [txt]])
      }
      for (const [s, xs] of grupos) por(s, xs.join(', '))
      // Frase nova recomeça na história, a menos que a parte atual seja exame ou conduta.
      if (atual !== 'exame' && atual !== 'conduta' && atual !== 'exames') atual = 'hda'
    }
  }
  if (sinais.length) partes.set('exame', [`Sinais vitais: ${sinais.join('; ')}`, ...(partes.get('exame') ?? [])])

  const saida = ORDEM.filter((s) => partes.has(s)).map((secao) => {
    let frases = partes.get(secao)!
    if (secao === 'medicacoes') frases = frases.map((x) => x.replace(/^(?:e |j[áa] )?(?:em uso d[eo]|faz uso de|uso (?:cont[íi]nuo )?de|toma|tomando|usa)\s+/iu, ''))
    if (secao === 'alergias') frases = frases.map((x) => x.replace(/^(?:tem )?al[ée]rgic[oa] (?:a|à|ao)\s+/iu, '').replace(/^(?:tem )?alergia (?:a|à|ao)\s+/iu, '').replace(/^nega alergias?(?: a (?:medicamentos|rem[ée]dios))?$/iu, 'nega'))
    if (secao === 'hipotese') frases = frases.map((x) => x.replace(/^(?:hd|hip[óo]tese(?: diagn[óo]stica)?(?: de)?)\s*:?\s*/iu, ''))
    return { secao, texto: frases.filter(Boolean).map((x) => ponto(capital(x))).join(' ') }
  }).filter((x) => x.texto)

  const tem = (s: SecaoTexto) => partes.has(s)
  const historia = semAcento([...(partes.get('hda') ?? []), ...(partes.get('qp') ?? [])].join(' '))
  const faltou = [
    !tem('id') && 'idade e sexo',
    !/\bha \S|\bdesde\b|\bhoje\b|\bontem\b|\bsubit|\d+ (?:dias?|horas?|semanas?|mes|anos?)/.test(historia) && 'há quanto tempo começou',
    !tem('antecedentes') && 'doenças prévias',
    !tem('medicacoes') && 'remédios em uso',
    !tem('alergias') && 'alergias',
    !sinais.some((x) => x.startsWith('PA')) && 'pressão arterial',
    !sinais.some((x) => x.startsWith('FC')) && 'frequência cardíaca',
    !tem('exame') && 'exame físico',
    !tem('hipotese') && 'hipótese diagnóstica',
    !tem('conduta') && 'conduta',
  ].filter((x): x is string => Boolean(x))
  const vistas = new Set<string>()
  return {
    texto: saida.map((x) => `${TITULOS[x.secao]}: ${x.texto}`).join('\n'),
    partes: saida,
    mudancas: mudancas.filter(([a, b]) => { const k = `${a.toLowerCase()}→${b}`; return vistas.has(k) ? false : (vistas.add(k), true) }),
    faltou,
  }
}
