// Leitor de exames colados: recebe o texto em qualquer formato (laudo, tabela, evolução)
// e devolve uma linha padronizada por data de coleta. Roda só no aparelho: nada é salvo nem enviado.
// Regra de ouro: o que não for reconhecido com segurança aparece em "conferir" ou "naoLidas",
// nunca some em silêncio e nunca é adivinhado.

export type Sexo = 'F' | 'M'
export type Faixa = { min?: number; max?: number }
type Grupo = 'hemograma' | 'leuco' | 'bioquimica' | 'coagulacao' | 'gaso' | 'outros'

type Exame = {
  id: string
  sigla: string
  /** Pedaços de expressão regular, sem acento e em minúsculas, do nome mais longo para o mais curto. */
  nomes: string[]
  /** Siglas curtas: só valem com o número logo em seguida ("K 4,2"). */
  curtos?: string[]
  /** Fora daqui o valor não é aceito: vai para "conferir". */
  plaus: [number, number]
  /** O ponto separa milhar ("1.250" é mil duzentos e cinquenta). */
  milhar?: boolean
  /** Contagem que costuma vir "em mil" ("8,9 mil", "230"). */
  emMil?: boolean
  /** A unidade muda de laboratório para laboratório: mostra o valor e a unidade como vieram. */
  bruto?: boolean
  /** Exame de sim ou não (sorologia). */
  quali?: boolean
  grupo: Grupo
  /** Faixa do adulto. Só entra o que tem fonte (ver FONTES_FAIXAS). */
  ref?: Faixa | { F: Faixa; M: Faixa }
}

// Faixas do hemograma: Pesquisa Nacional de Saúde (pns-hemograma-2023). Bioquímica: HU-UFJF (hu-ufjf-referencia-2022).
// Sódio, potássio e magnésio: os cortes já usados nos protocolos do app. Gasometria: gasometria-valores.
export const FONTES_FAIXAS = ['pns-hemograma-2023', 'hu-ufjf-referencia-2022', 'gasometria-valores']

export const EXAMES: Exame[] = [
  { id: 'hb', sigla: 'Hb', nomes: ['hemoglobina', 'hgb'], curtos: ['hb'], plaus: [2, 25], grupo: 'hemograma', ref: { F: { min: 12, max: 15.1 }, M: { min: 13.2, max: 16.7 } } },
  { id: 'ht', sigla: 'Ht', nomes: ['hematocrito', 'htc'], curtos: ['ht', 'hct'], plaus: [6, 75], grupo: 'hemograma', ref: { F: { min: 36.8, max: 47.7 }, M: { min: 40.4, max: 52.4 } } },
  { id: 'hm', sigla: 'Hm', nomes: ['eritrocitos', 'hemacias', 'globulos vermelhos'], plaus: [0.5, 9], grupo: 'hemograma', ref: { F: { min: 4, max: 5.2 }, M: { min: 4.3, max: 5.8 } } },
  { id: 'vcm', sigla: 'VCM', nomes: ['volume corpuscular medio', 'vcm', 'v\\.c\\.m\\.?'], plaus: [40, 150], grupo: 'hemograma', ref: { min: 82, max: 101 } },
  { id: 'chcm', sigla: 'CHCM', nomes: ['concentracao (?:de |da )?hemoglobina corpuscular media', 'chcm', 'c\\.h\\.c\\.m\\.?'], plaus: [20, 45], grupo: 'hemograma', ref: { min: 30.3, max: 34.5 } },
  { id: 'hcm', sigla: 'HCM', nomes: ['hemoglobina corpuscular media', 'hcm', 'h\\.c\\.m\\.?'], plaus: [10, 50], grupo: 'hemograma', ref: { min: 26.5, max: 32.3 } },
  { id: 'rdw', sigla: 'RDW', nomes: ['amplitude de distribuicao (?:dos eritrocitos|das hemacias)', 'rdw(?:-(?:cv|sd))?', 'r\\.d\\.w\\.?'], plaus: [8, 45], grupo: 'hemograma', ref: { min: 12.2, max: 15.4 } },
  { id: 'reti', sigla: 'Reti', nomes: ['reticulocitos'], curtos: ['reti'], plaus: [0, 1000000], milhar: true, bruto: true, grupo: 'hemograma' },
  { id: 'leuco', sigla: 'Leuco', nomes: ['leucocitos(?: totais)?', 'globulos brancos', 'leucometria', 'leucograma', 'leuco?s?', 'wbc'], curtos: ['gb', 'lt'], plaus: [50, 900000], milhar: true, emMil: true, grupo: 'hemograma', ref: { min: 2800, max: 9900 } },
  { id: 'meta', sigla: 'meta', nomes: ['metamielocitos'], curtos: ['meta'], plaus: [0, 100], milhar: true, grupo: 'leuco' },
  { id: 'mielo', sigla: 'mielo', nomes: ['mielocitos'], curtos: ['mielo'], plaus: [0, 100], milhar: true, grupo: 'leuco' },
  { id: 'bast', sigla: 'bast', nomes: ['neutrofilos bastonetes', 'neutrofilos bastoes', 'bastonetes', 'bastoes'], curtos: ['bast', 'bt?ones'], plaus: [0, 100], milhar: true, grupo: 'leuco' },
  { id: 'seg', sigla: 'seg', nomes: ['neutrofilos segmentados', 'segmentados'], curtos: ['segs?', 'segm'], plaus: [0, 100], milhar: true, grupo: 'leuco' },
  { id: 'neut', sigla: 'neut', nomes: ['neutrofilos(?: totais)?'], curtos: ['neu(?:t|tro)?s?'], plaus: [0, 100], milhar: true, grupo: 'leuco' },
  { id: 'linf', sigla: 'linf', nomes: ['linfocitos(?: tipicos| totais)?'], curtos: ['linf(?:o)?s?'], plaus: [0, 100], milhar: true, grupo: 'leuco' },
  { id: 'atip', sigla: 'linf atíp', nomes: ['linfocitos (?:atipicos|reativos)'], curtos: ['linf atip(?:icos)?'], plaus: [0, 100], milhar: true, grupo: 'leuco' },
  { id: 'mono', sigla: 'mono', nomes: ['monocitos'], curtos: ['monos?'], plaus: [0, 100], milhar: true, grupo: 'leuco' },
  { id: 'eos', sigla: 'eos', nomes: ['eosinofilos'], curtos: ['eos(?:in)?'], plaus: [0, 100], milhar: true, grupo: 'leuco' },
  { id: 'baso', sigla: 'baso', nomes: ['basofilos'], curtos: ['basos?'], plaus: [0, 100], milhar: true, grupo: 'leuco' },
  { id: 'plaq', sigla: 'Plaq', nomes: ['(?:contagem de )?plaquetas', 'plaquetometria', 'plaqs?', 'plqs?', 'plt'], plaus: [500, 3000000], milhar: true, emMil: true, grupo: 'hemograma', ref: { F: { min: 145000, max: 337000 }, M: { min: 143000, max: 315000 } } },
  { id: 'pcr', sigla: 'PCR', nomes: ['proteina c[- ]?reativa(?: ultra ?ssensivel)?', 'pcr(?:[- ]?us)?'], plaus: [0, 1000], bruto: true, grupo: 'outros' },
  { id: 'vhs', sigla: 'VHS', nomes: ['velocidade de hemossedimentacao', 'hemossedimentacao', 'vhs'], plaus: [0, 200], grupo: 'outros' },
  { id: 'pct', sigla: 'Procalcitonina', nomes: ['procalcitonina', 'pct'], plaus: [0, 1000], bruto: true, grupo: 'outros' },
  { id: 'ureia', sigla: 'Ur', nomes: ['ureia'], curtos: ['ur'], plaus: [2, 600], grupo: 'bioquimica', ref: { min: 10, max: 50 } },
  { id: 'cr', sigla: 'Cr', nomes: ['creatinina', 'creat'], curtos: ['cr'], plaus: [0.1, 30], grupo: 'bioquimica', ref: { F: { min: 0.6, max: 1.1 }, M: { min: 0.7, max: 1.3 } } },
  { id: 'tfg', sigla: 'TFG', nomes: ['(?:taxa|ritmo) de filtracao glomerular(?: estimad[ao])?', 'tfg(?:e|\\(e\\))?', 'e-?gfr', 'rfg'], plaus: [1, 200], grupo: 'bioquimica' },
  { id: 'na', sigla: 'Na', nomes: ['sodio'], curtos: ['na\\+?'], plaus: [90, 200], grupo: 'bioquimica', ref: { min: 135, max: 145 } },
  { id: 'k', sigla: 'K', nomes: ['potassio'], curtos: ['k\\+?'], plaus: [1, 12], grupo: 'bioquimica', ref: { min: 3.5, max: 5.5 } },
  { id: 'cl', sigla: 'Cl', nomes: ['cloretos?', 'cloro'], curtos: ['cl-?'], plaus: [60, 150], grupo: 'bioquimica', ref: { min: 94, max: 112 } },
  { id: 'mg', sigla: 'Mg', nomes: ['magnesio'], curtos: ['mg(?:\\+\\+|2\\+)?'], plaus: [0.3, 12], grupo: 'bioquimica', ref: { min: 1.8, max: 2.5 } },
  { id: 'cai', sigla: 'Cai', nomes: ['calcio (?:ionico|ionizado|ionizavel)', 'cai', 'ca ?(?:ionico|ionizado|i)', 'ica'], plaus: [0.3, 12], bruto: true, grupo: 'bioquimica' },
  { id: 'ca', sigla: 'Ca', nomes: ['calcio(?: total| serico)?'], curtos: ['ca(?:t|\\+\\+|2\\+)?'], plaus: [3, 20], grupo: 'bioquimica', ref: { min: 8.5, max: 10.5 } },
  { id: 'p', sigla: 'P', nomes: ['fosforo', 'fosfato'], curtos: ['p'], plaus: [0.3, 20], grupo: 'bioquimica', ref: { min: 2.5, max: 5.6 } },
  { id: 'glic', sigla: 'Glic', nomes: ['glicose(?: (?:em )?jejum)?', 'glicemia(?: (?:de |em )?jejum| capilar)?', 'glic'], curtos: ['gli', 'gj', 'glu'], plaus: [10, 2000], milhar: true, grupo: 'bioquimica', ref: { min: 65, max: 100 } },
  { id: 'a1c', sigla: 'HbA1c', nomes: ['hemoglobina (?:glicada|glicosilada|a1c)(?: \\(?hba1c\\)?)?', 'hb ?a1c', 'a1c'], plaus: [3, 20], grupo: 'bioquimica' },
  { id: 'tgo', sigla: 'TGO', nomes: ['aspartato (?:amino ?)?transferase', 'transaminase (?:glutamico[- ]?)?oxal[ao]?ceti?ca(?: \\(?tgo\\)?)?', 'tgo'], curtos: ['ast', 'got'], plaus: [1, 30000], milhar: true, grupo: 'bioquimica', ref: { F: { max: 32 }, M: { max: 38 } } },
  { id: 'tgp', sigla: 'TGP', nomes: ['alanina (?:amino ?)?transferase', 'transaminase (?:glutamico[- ]?)?piruvica(?: \\(?tgp\\)?)?', 'tgp'], curtos: ['alt', 'gpt'], plaus: [1, 30000], milhar: true, grupo: 'bioquimica', ref: { F: { max: 31 }, M: { max: 41 } } },
  { id: 'fa', sigla: 'FA', nomes: ['fosfatase alcalina', 'falc'], curtos: ['fa'], plaus: [5, 10000], milhar: true, grupo: 'bioquimica' },
  { id: 'ggt', sigla: 'GGT', nomes: ['gama[- ]?(?:glutamil[- ]?(?:transferase|transpeptidase)|gt)', 'ggt'], curtos: ['gt'], plaus: [1, 10000], milhar: true, grupo: 'bioquimica', ref: { F: { min: 7, max: 32 }, M: { min: 11, max: 50 } } },
  { id: 'bt', sigla: 'BT', nomes: ['bilirrubina total', 'bilirrubinas totais'], curtos: ['bt'], plaus: [0, 80], grupo: 'bioquimica', ref: { max: 1 } },
  { id: 'bd', sigla: 'BD', nomes: ['bilirrubina direta', 'bilirrubina conjugada'], curtos: ['bd'], plaus: [0, 60], grupo: 'bioquimica', ref: { max: 0.2 } },
  { id: 'bi', sigla: 'BI', nomes: ['bilirrubina indireta', 'bilirrubina nao conjugada'], curtos: ['bi'], plaus: [0, 60], grupo: 'bioquimica', ref: { max: 1 } },
  { id: 'alb', sigla: 'Alb', nomes: ['albumina(?: serica)?'], curtos: ['alb'], plaus: [0.5, 8], grupo: 'bioquimica', ref: { min: 3.5, max: 4.8 } },
  { id: 'pt', sigla: 'Prot totais', nomes: ['proteinas? totais', 'proteina total'], plaus: [1, 15], grupo: 'bioquimica', ref: { min: 6.1, max: 7.9 } },
  { id: 'amil', sigla: 'Amilase', nomes: ['amilase(?: total)?'], curtos: ['amil'], plaus: [1, 20000], milhar: true, grupo: 'bioquimica', ref: { max: 125 } },
  { id: 'lip', sigla: 'Lipase', nomes: ['lipase'], curtos: ['lip'], plaus: [1, 30000], milhar: true, grupo: 'bioquimica', ref: { min: 13, max: 60 } },
  { id: 'dhl', sigla: 'DHL', nomes: ['desidrogenase lac?tica', 'lactato desidrogenase', 'dhl', 'ldh'], plaus: [20, 50000], milhar: true, grupo: 'bioquimica' },
  { id: 'ckmb', sigla: 'CK-MB', nomes: ['creatino(?:fosfo)?quinase (?:fracao )?mb', 'ck[- ]?mb(?: massa)?', 'cpk[- ]?mb'], plaus: [0, 5000], milhar: true, bruto: true, grupo: 'bioquimica' },
  { id: 'ck', sigla: 'CK', nomes: ['creatino ?(?:fosfo)?quinase(?: total)?(?: \\(?c[pk]k?\\)?)?', 'cpk(?: total)?', 'ck(?: total)?'], plaus: [5, 500000], milhar: true, grupo: 'bioquimica' },
  { id: 'tropo', sigla: 'Tropo', nomes: ['troponina(?: (?:i|t))?(?: (?:ultra ?ssensivel|us|de alta sensibilidade))?', 'tropo(?:nina)?s?(?: us)?', 'tnt?i?-?us'], plaus: [0, 1000000], bruto: true, grupo: 'outros' },
  { id: 'ntbnp', sigla: 'NT-proBNP', nomes: ['nt[- ]?pro[- ]?bnp', 'pro[- ]?bnp'], plaus: [0, 500000], milhar: true, bruto: true, grupo: 'outros' },
  { id: 'bnp', sigla: 'BNP', nomes: ['peptideo natriuretico(?: tipo b| cerebral)?', 'bnp'], plaus: [0, 100000], milhar: true, bruto: true, grupo: 'outros' },
  { id: 'dd', sigla: 'D-dímero', nomes: ['d[- ]?dimeros?', 'dimero[- ]d'], plaus: [0, 1000000], bruto: true, grupo: 'coagulacao' },
  { id: 'tp', sigla: 'TP', nomes: ['tempo (?:e atividade )?de protrombina', 'tap'], curtos: ['tp'], plaus: [5, 200], bruto: true, grupo: 'coagulacao' },
  { id: 'inr', sigla: 'INR', nomes: ['(?:relacao|razao) normalizada internacional', 'inr', 'rni'], plaus: [0.5, 25], grupo: 'coagulacao' },
  { id: 'ttpa', sigla: 'TTPa', nomes: ['tempo de tromboplastina parcial(?: ativad[ao])?', 'ttpa', 'kttp', 'ptt'], plaus: [10, 300], bruto: true, grupo: 'coagulacao' },
  { id: 'fibri', sigla: 'Fibrinogênio', nomes: ['fibrinogenio'], curtos: ['fibri(?:no)?'], plaus: [10, 2000], milhar: true, grupo: 'coagulacao' },
  { id: 'lac', sigla: 'Lactato', nomes: ['lactato(?: arterial| venoso)?', 'acido lac?tico'], curtos: ['lac(?:t)?'], plaus: [0, 300], bruto: true, grupo: 'outros' },
  { id: 'au', sigla: 'Ác. úrico', nomes: ['acido urico'], curtos: ['au'], plaus: [0.5, 40], grupo: 'bioquimica' },
  { id: 'ferro', sigla: 'Ferro', nomes: ['ferro(?: serico)?'], curtos: ['fe'], plaus: [2, 1000], grupo: 'bioquimica', ref: { min: 50, max: 170 } },
  { id: 'ferrit', sigla: 'Ferritina', nomes: ['ferritina'], plaus: [0.5, 200000], milhar: true, grupo: 'bioquimica' },
  { id: 'satt', sigla: 'Sat transf', nomes: ['(?:indice de )?saturacao d[ae] transferrina', 'ist'], plaus: [0, 100], grupo: 'bioquimica', ref: { F: { min: 15, max: 50 }, M: { min: 20, max: 50 } } },
  { id: 'b12', sigla: 'B12', nomes: ['vitamina b ?12', 'vit\\.? ?b ?12', 'cianocobalamina', 'b12'], plaus: [20, 10000], milhar: true, grupo: 'bioquimica' },
  { id: 'folato', sigla: 'Folato', nomes: ['acido folico', 'folato'], plaus: [0.2, 100], grupo: 'bioquimica' },
  { id: 'vitd', sigla: 'Vit D', nomes: ['(?:25[- ]?(?:oh|hidroxi)[- ]?)?(?:vitamina|vit\\.?) ?d(?: ?\\(?25[- ]?(?:oh|hidroxi)\\)?)?', '25[- ]?hidroxivitamina ?d'], plaus: [1, 400], grupo: 'bioquimica' },
  { id: 'tsh', sigla: 'TSH', nomes: ['hormonio tireoestimulante(?: \\(?tsh\\)?)?', 'tsh(?: us| ultra ?ssensivel)?'], plaus: [0, 500], grupo: 'bioquimica' },
  { id: 't4l', sigla: 'T4L', nomes: ['tiroxina livre', 't4 ?(?:livre|l)'], plaus: [0, 20], grupo: 'bioquimica' },
  { id: 't3', sigla: 'T3', nomes: ['triiodotironina(?: total| livre)?', 't3(?: total| livre)?'], plaus: [0, 1000], bruto: true, grupo: 'bioquimica' },
  { id: 'pth', sigla: 'PTH', nomes: ['paratormonio(?: intacto)?', 'pth(?:-?i)?'], plaus: [1, 10000], milhar: true, grupo: 'bioquimica' },
  { id: 'ct', sigla: 'CT', nomes: ['colesterol total', 'colesterol'], curtos: ['ct'], plaus: [40, 1500], grupo: 'bioquimica' },
  { id: 'hdl', sigla: 'HDL', nomes: ['colesterol hdl', 'hdl(?:[- ]?(?:c|colesterol))?'], plaus: [3, 200], grupo: 'bioquimica' },
  { id: 'vldl', sigla: 'VLDL', nomes: ['colesterol vldl', 'vldl(?:[- ]?(?:c|colesterol))?'], plaus: [1, 300], grupo: 'bioquimica' },
  { id: 'nhdl', sigla: 'Não HDL', nomes: ['colesterol nao[- ]?hdl', 'nao[- ]?hdl'], plaus: [10, 1500], grupo: 'bioquimica' },
  { id: 'ldl', sigla: 'LDL', nomes: ['colesterol ldl', 'ldl(?:[- ]?(?:c|colesterol))?'], plaus: [3, 1000], grupo: 'bioquimica' },
  { id: 'tg', sigla: 'TG', nomes: ['triglicer[ií]deos', 'triglicerides', 'trig'], curtos: ['tg'], plaus: [10, 20000], milhar: true, grupo: 'bioquimica', ref: { max: 150 } },
  { id: 'ph', sigla: 'pH', nomes: [], curtos: ['ph'], plaus: [6.5, 8], grupo: 'gaso', ref: { min: 7.35, max: 7.45 } },
  { id: 'pco2', sigla: 'pCO2', nomes: ['pa?co2'], plaus: [5, 200], grupo: 'gaso', ref: { min: 35, max: 45 } },
  { id: 'po2', sigla: 'pO2', nomes: ['pa?o2'], plaus: [10, 700], grupo: 'gaso' },
  { id: 'hco3', sigla: 'HCO3', nomes: ['bicarbonato(?: (?:padrao|real|de sodio))?', 'hco3-?', 'reserva alcalina'], curtos: ['bic'], plaus: [1, 70], grupo: 'gaso', ref: { min: 22, max: 26 } },
  { id: 'be', sigla: 'BE', nomes: ['excesso de base(?:s)?', 'base excess'], curtos: ['be'], plaus: [-40, 40], grupo: 'gaso' },
  { id: 'sato2', sigla: 'SatO2', nomes: ['saturacao de (?:oxigenio|o2)', 'sa?t?\\.? ?o2'], plaus: [10, 100], grupo: 'gaso' },
  { id: 'bhcg', sigla: 'Beta-hCG', nomes: ['(?:beta|b)[- ]?hcg(?: quantitativo)?', 'gonadotrofina corionica'], plaus: [0, 1000000], milhar: true, bruto: true, quali: true, grupo: 'outros' },
  { id: 'psa', sigla: 'PSA', nomes: ['psa(?: total)?', 'antigeno prostatico(?: especifico)?(?: total)?'], plaus: [0, 10000], grupo: 'outros' },
  { id: 'hiv', sigla: 'HIV', nomes: ['anti[- ]?hiv(?: ?(?:1 ?e ?2|1/2|i ?e ?ii))?', 'hiv(?: ?(?:1 ?e ?2|1/2|i ?e ?ii))?'], plaus: [1, 0], quali: true, grupo: 'outros' },
  { id: 'vdrl', sigla: 'VDRL', nomes: ['vdrl', 'rpr'], plaus: [1, 0], quali: true, grupo: 'outros' },
  { id: 'sif', sigla: 'Sífilis (teste rápido)', nomes: ['(?:tr|teste rapido) (?:para |de )?sifilis', 'treponemico', 'fta[- ]?abs'], plaus: [1, 0], quali: true, grupo: 'outros' },
  { id: 'hbsag', sigla: 'HBsAg', nomes: ['hbs ?ag'], plaus: [1, 0], quali: true, grupo: 'outros' },
  { id: 'antihbs', sigla: 'Anti-HBs', nomes: ['anti[- ]?hbs'], plaus: [0, 100000], bruto: true, quali: true, grupo: 'outros' },
  { id: 'antihbc', sigla: 'Anti-HBc', nomes: ['anti[- ]?hbc(?: total| igg| igm)?'], plaus: [1, 0], quali: true, grupo: 'outros' },
  { id: 'antihcv', sigla: 'Anti-HCV', nomes: ['anti[- ]?hcv', 'hcv'], plaus: [1, 0], quali: true, grupo: 'outros' },
  { id: 'ns1', sigla: 'NS1', nomes: ['(?:dengue )?(?:antigeno )?ns1(?: dengue)?'], plaus: [1, 0], quali: true, grupo: 'outros' },
  { id: 'denm', sigla: 'Dengue IgM', nomes: ['dengue(?:,? sorologia)? igm', 'igm (?:para )?dengue'], plaus: [1, 0], quali: true, grupo: 'outros' },
]

/** Nomes que contêm um exame da lista, mas são outra coisa: são lidos e deixados de lado (vão para "não lidas"). */
const OUTROS = [
  '(?:clearance|clearence|depuracao|clcr) (?:de |da )?creatinina', 'relacao (?:proteina|albumina)[ /]+creatinina', '(?:proteina|albumina|calcio|sodio|potassio)[ /]+creatinina',
  'creatinina (?:urinaria|na urina|em amostra isolada|urina)', 'sodio (?:urinario|na urina)', 'potassio (?:urinario|na urina)', 'albumina (?:urinaria|na urina)', 'microalbuminuria', 'proteinuria(?: de 24 ?h(?:oras)?)?',
  'hemoglobina (?:s|a2?|f|fetal|variante|livre)', 'eletroforese de (?:hemoglobina|proteinas)', 'volume plaquetario medio', 'vpm', 'pdw', 'ca ?125', 'ca ?19[-. ]?9', 'ca ?15[-. ]?3', 'ca ?72[-. ]?4',
  'capacidade (?:total|latente) de (?:ligacao|fixacao) d[eo] ferro', 'transferrina', 'glicemia media estimada', 'glicose media estimada', 'glicose 6[- ]?fosfato(?: desidrogenase)?', 'fosfatase acida', 'anti[- ]?hbe', 'hbe ?ag', 'hcv[- ]?rna', 'hiv[- ]?rna', 'carga viral',
]

const FIM = 'desidratad' // nunca casa sozinho: só fecha a alternância
const tamanho = (p: string) => p.replace(/\(\?[:!=<]+/g, '').replace(/[\\()?|[\]]/g, '').length
type Alvo = { id: string | null; curto: boolean }
const FONTES_REGEX: { p: string; alvo: Alvo }[] = [
  ...EXAMES.flatMap((e) => [
    ...e.nomes.map((p) => ({ p, alvo: { id: e.id, curto: false } })),
    ...(e.curtos ?? []).map((p) => ({ p, alvo: { id: e.id, curto: true } })),
  ]),
  ...OUTROS.map((p) => ({ p, alvo: { id: null, curto: false } })),
].sort((a, b) => tamanho(b.p) - tamanho(a.p))
const ALVOS = FONTES_REGEX.map((f) => f.alvo)
const RE_EXAMES = new RegExp(`(?<![a-z0-9])(?:${FONTES_REGEX.map((f) => `(${f.p})`).join('|')}|${FIM})(?![a-z0-9])`, 'g')
const POR_ID = new Map(EXAMES.map((e) => [e.id, e]))

/** Tira acento e caixa sem mudar o tamanho do texto (as posições continuam valendo no original). */
const simples = (s: string) => s.split('').map((c) => (c.normalize('NFD')[0] ?? c).toLowerCase()).map((c) => (c.length === 1 ? c : ' ')).join('')

const NUM = '\\d+(?:[.,]\\d+)*'

/** Lê o número escrito à brasileira ou à americana. `milhar`: "1.250" vale 1250. */
export function lerNumero(txt: string, milhar = false): number {
  const t = txt.replace(/[^\d.,]/g, '')
  const v = t.includes(',')
  const p = t.includes('.')
  if (v && p) return Number(t.lastIndexOf(',') > t.lastIndexOf('.') ? t.replaceAll('.', '').replace(',', '.') : t.replaceAll(',', ''))
  if (v) return Number(milhar && /^[1-9]\d{0,2}(,\d{3})+$/.test(t) ? t.replaceAll(',', '') : t.replace(',', '.'))
  if (p && (/^\d{1,3}(\.\d{3}){2,}$/.test(t) || (milhar && /^[1-9]\d{0,2}(\.\d{3})+$/.test(t)))) return Number(t.replaceAll('.', ''))
  return Number(t)
}

export type Valor = {
  id: string
  /** Como aparece na linha padronizada (sem a sigla). */
  texto: string
  n?: number
  /** "<" ou ">" que veio no laudo. */
  sinal?: '<' | '>'
  porcento?: boolean
  /** Faixa impressa no próprio laudo, quando há uma só. */
  ref?: Faixa
  /** Veio depois de uma seta ("1,2 -> 1,8"): é a sequência do anterior. */
  seq?: boolean
}
export type Coleta = {
  /** aaaa-mm-dd, ou null quando o texto não traz data. */
  data: string | null
  hora: string | null
  valores: Valor[]
  urina: string[]
  culturas: string[]
  gaso?: 'arterial' | 'venosa'
}
export type Leitura = { coletas: Coleta[]; conferir: string[]; naoLidas: string[]; variasDatas: boolean }

const MARCA_REF = /(\bv\.? ?r\.?(?=[\s:.])|valor(?:es)? (?:de |normal)|referencia|\bref\b\.?|\bnormal(?:is)?\b|desejave(?:l|is)|\botimo\b|limitrofe|\badultos?\b|\bhomens?\b|\bmulher(?:es)?\b|\bmasculino\b|\bfeminino\b|\bcriancas?\b|resultados? anterior(?:es)?|historico|\banterior\b|(?:diabetes|deficiencia|insuficiencia|suficiencia|risco [a-z ]+|muito alto|alto|baixo|intermediario)\s*:)/
const RE_FAIXA = new RegExp(`(${NUM})\\s*(?:a|ate|-|–|—)\\s*(${NUM})`)
const PULAR = /^\s*(?:metodo|material|metodologia|nota|obs(?:ervac(?:ao|oes))?|comentario|equipamento|responsavel|conferid|assinad|liberad|impress|crm|crbm|crf|cnpj|cpf|rg|fone|tel|endereco|convenio|pagina|pag\.|prontuario|registro|medico|solicitante|hospital|laboratorio|clinica|unidade|upa|ubs|atend\.?|paciente|nome|idade|sexo|data de nascimento|nascimento|dn\b|leito|protocolo|pedido|atendimento)\b/

const doisDigitos = (n: number) => String(n).padStart(2, '0')
type DataLida = { ini: number; fim: number; data: string; hora: string | null; forte: boolean }

/** Datas de coleta na linha. Nascimento, impressão, liberação e afins são ignorados. */
function datasDaLinha(l: string, hoje: Date, solta = false): DataLida[] {
  const achadas: DataLida[] = []
  const re = /(?<![\d/.,-])(?:(\d{4})-(\d{2})-(\d{2})|(\d{1,2})([/.-])(\d{1,2})\5(\d{4}|\d{2})|(\d{1,2})\/(\d{1,2}))(?![\d/,]|[.-]\d)/g
  let ultimo = 0
  for (const m of l.matchAll(re)) {
    const ini = m.index
    let fim = ini + m[0].length
    const semAno = m[8] !== undefined
    const d = Number(m[3] ?? m[4] ?? m[8])
    const mes = Number(m[2] ?? m[6] ?? m[9])
    let ano = m[1] ? Number(m[1]) : m[7] ? Number(m[7].length === 2 ? `20${m[7]}` : m[7]) : hoje.getFullYear()
    const antes = l.slice(ultimo, ini)
    ultimo = fim
    if (!(d >= 1 && d <= 31 && mes >= 1 && mes <= 12) || ano < 1990 || ano > hoje.getFullYear() + 1) continue
    const rotulo = /[a-z][a-z .]*[\s:(-]*$/.exec(antes)?.[0].slice(-45) ?? '' // só o rótulo colado na data
    const forte = /colet|colhid/.test(rotulo)
    if (!forte && /nasc|\bdn\b|impress|emiss|emitid|liberad|liberac|assinad|valid|entrega|cadastr|solicit|pedido|internac|admiss|anterior|registro|\bdum\b|\bdpp\b/.test(rotulo)) continue
    if (semAno) {
      // "20/12" só é data com contexto: começo de linha, rótulo, ou seguida de ":" e parecidos. Evita "8/8h" e "1/8".
      const depois = l.slice(fim)
      const contexto = solta || forte || /(?:^|[\s([])(?:dia|em|de|labs?|lab\.?|exames?|data)\s*:?\s*\(?$/.test(antes) || /^\s*[([*•-]*\s*$/.test(antes) || /^\s*(?:[:)\]–]|-\s|\(\s*\d{1,2}\s*[h:])/.test(depois)
      if (!contexto || /^\s*h/.test(depois)) continue
      const candidata = new Date(ano, mes - 1, d)
      if (candidata.getTime() - hoje.getTime() > 2 * 86_400_000) ano--
    }
    const h = /^\s*(?:,|-|–|as|às|\(|\|)?\s*(\d{1,2})\s*(?::|h)\s*(\d{2})?(?::\d{2})?(?!\d)/.exec(l.slice(fim))
    let hora: string | null = null
    if (h && Number(h[1]) < 24 && Number(h[2] ?? 0) < 60) {
      hora = `${doisDigitos(Number(h[1]))}:${h[2] ?? '00'}`
      fim += h[0].length
      ultimo = fim
    }
    achadas.push({ ini, fim, data: `${ano}-${doisDigitos(mes)}-${doisDigitos(d)}`, hora, forte })
  }
  return achadas
}

type Achado = { id: string | null; ini: number; fim: number; curto: boolean }

function acharExames(l: string, original: string): Achado[] {
  const r: Achado[] = []
  RE_EXAMES.lastIndex = 0
  for (const m of l.matchAll(RE_EXAMES)) {
    const g = m.slice(1).findIndex((x) => x !== undefined)
    if (g < 0) continue
    const { id, curto } = ALVOS[g]
    const ini = m.index
    const fim = ini + m[0].length
    if (curto) {
      if (!/^[\s:=.*\-–>()|;]*(?:<|>|=)?\s*[+-]?\d/.test(l.slice(fim))) continue
      const escrito = original.slice(ini, fim)
      const aposNumero = /\d\s*$/.test(l.slice(0, ini))
      if (id === 'mg' && !escrito.startsWith('Mg') && aposNumero) continue // "500 mg": unidade
      if (id === 'p' && escrito !== 'P') continue
      if (id === 'seg' && aposNumero && ['tp', 'ttpa', 'inr'].includes(r.at(-1)?.id ?? '')) continue // "13 seg"
      if (id === 'be' && escrito === 'be' && !/^\s*[:=+-]?\s*[+-]?\d/.test(l.slice(fim))) continue
    }
    r.push({ id, ini, fim, curto })
  }
  return r
}

const RE_UNIDADE = /^\s*\(?((?:[nmpuµμkf]?g|m?u?ui|mmol|umol|µmol|u|mm)\s*\/\s*(?:[mdµuμf]?l|h|ml)(?:\s*(?:feu|deu))?|seg(?:undos)?\b|s\b|%)/i

/** Tira o valor do trecho que vem depois do nome do exame. `null`: não há valor aqui. */
function valorDoTrecho(e: Exame, trecho: string, original: string): { valor?: Valor; estranho?: boolean; sobrou?: boolean } | null {
  const marca = MARCA_REF.exec(trecho)
  const util = marca ? trecho.slice(0, marca.index) : trecho
  if (e.quali) {
    const q = /(nao[- ]?reagente|nao[- ]?reativo|reagente|reativo|negativo|positivo|indetectavel|detectavel|\bneg\b|\bpos\b|\bnr\b|1\s*[/:]\s*\d{1,4})/.exec(util)
    if (q) {
      const t = q[1]
      const texto = /^1/.test(t) ? t.replace(/\s/g, '').replace(':', '/') : /nao|\bnr\b/.test(t) ? 'não reagente' : /neg/.test(t) ? 'negativo' : /pos/.test(t) ? 'positivo' : t === 'indetectavel' ? 'indetectável' : t === 'detectavel' ? 'detectável' : 'reagente'
      // "Reagente 1/8": o título é o que interessa.
      const titulo = e.id === 'vdrl' ? /1\s*[/:]\s*(\d{1,4})/.exec(util) : null
      return { valor: { id: e.id, texto: titulo ? `1/${titulo[1]}` : texto } }
    }
    if (!e.bruto) return null
  }
  const re = new RegExp(`(<|>|≤|≥|inferior a|menor (?:que|do que)|abaixo de|superior a|maior (?:que|do que)|acima de)?\\s*([+-]?)(${NUM})`, 'g')
  const numeros: { n: number; bruto: string; sinal?: '<' | '>'; ini: number; fim: number; faixa: boolean }[] = []
  for (const m of util.matchAll(re)) {
    const ini = m.index
    const fim = ini + m[0].length
    const depois = util.slice(fim)
    const antes = util.slice(0, ini + (m[1]?.length ?? 0))
    if (/[a-z³²]$/.test(util.slice(0, ini + m[0].length - m[3].length))) continue // "mm3", "m2"
    if (/^\s*\/\s*\d/.test(depois) && !e.bruto && /^\d{1,2}$/.test(m[3])) continue // fração ou data
    if (/[\^e]$/.test(antes.trimEnd()) || /10\s*$/.test(antes) || /^\s*(?:\^|³|e\d)/.test(depois)) continue // 10^3
    const abreFaixa = new RegExp(`^\\s*(?:a|ate|–|—|-)\\s*(?:${NUM})`).test(depois)
    const fechaFaixa = new RegExp(`${NUM}\\s*(?:a|ate|–|—|-)\\s*$`).test(util.slice(0, m.index + (m[1] ? m[1].length : 0))) || (m[2] === '-' && /\d\s*$/.test(util.slice(0, ini)))
    const s = m[1] ? (/[<≤]|inferior|menor|abaixo/.test(m[1]) ? '<' : '>') : undefined
    const n = lerNumero(m[3], e.milhar) * (m[2] === '-' && e.plaus[0] < 0 ? -1 : 1)
    numeros.push({ n, bruto: original.slice(ini, fim).trim(), sinal: s, ini, fim, faixa: abreFaixa || fechaFaixa })
  }
  const soltos = numeros.filter((x) => !x.faixa)
  if (!soltos.length) return null

  // Diferencial dos leucócitos: porcentagem e valor absoluto costumam vir lado a lado.
  if (e.grupo === 'leuco') {
    const pc = soltos.find((x) => /^\s*%/.test(util.slice(x.fim))) ?? soltos.find((x) => x.n <= 100)
    if (pc && pc.n <= 100) return { valor: { id: e.id, texto: `${formatar(pc.n)}%`, n: pc.n, porcento: true } }
    const abs = soltos[0]
    return abs.n <= 500000 ? { valor: { id: e.id, texto: Math.round(abs.n).toLocaleString('pt-BR'), n: abs.n } } : null
  }

  const x = soltos[0]
  const depois = util.slice(x.fim)
  let n = x.n
  if (e.id === 'hm') n = n > 1000 ? n / 1e6 : n
  if (e.emMil) {
    const emMil = /^\s*(?:mil\b|k\b|x?\s*10\s*(?:\^|e|³)?\s*3|10³|\/?\s*nl)/.test(depois.replace(/^\s*[x*]\s*/, ' '))
    const decimal = !Number.isInteger(n)
    if (emMil && n < 10000) n *= 1000
    else if (e.id === 'plaq' && n > 0 && n < 1000) n *= 1000
    else if (e.id === 'leuco' && decimal && n < 1000) n *= 1000
    n = Math.round(n)
  }
  const texto = e.bruto
    ? `${x.sinal ?? ''}${x.bruto.replace(/^[^\d+-]*/, '').replace(/^(\d+)\.(\d{1,2}|\d{4,})$/, '$1,$2').replace(/^0\.(\d+)$/, '0,$1')}${unidade(original.slice(x.fim))}`
    : `${x.sinal ?? ''}${e.milhar || e.emMil ? n.toLocaleString('pt-BR', { maximumFractionDigits: 2 }) : formatar(n, x.bruto)}`
  if (n < e.plaus[0] || n > e.plaus[1]) return { estranho: true }
  const ref = faixaDoTrecho(e, trecho.slice(x.fim))
  // Outros números soltos depois do primeiro ("Cr 1,2 > 1,4", colunas sem data): avisa que só leu um.
  const outros = soltos.slice(1).filter((y) => !y.sinal || /\d\s*$/.test(util.slice(0, y.ini)))
  const sobrou = outros.length > 1 || (outros.length === 1 && /^\s*(?:>|\/|e\s|,\s|;|\|)/.test(util.slice(x.fim)))
  return { valor: { id: e.id, texto, n, ...(x.sinal ? { sinal: x.sinal } : {}), ...(ref ? { ref } : {}) }, ...(sobrou ? { sobrou } : {}) }
}

const unidade = (resto: string) => {
  const u = RE_UNIDADE.exec(resto)?.[1]?.replace(/\s*\/\s*/, '/').replace(/\s+/g, ' ')
  if (!u) return ''
  return u === '%' ? '%' : ` ${/^seg/i.test(u) ? 's' : u}`
}

/** Mantém as casas decimais que vieram, com vírgula. */
function formatar(n: number, bruto = ''): string {
  const casas = /[.,](\d+)$/.exec(bruto.replace(/^[^\d]*/, ''))?.[1].length ?? 0
  const t = casas && casas <= 3 ? n.toFixed(casas) : String(Math.round(n * 1000) / 1000)
  return t.replace('.', ',')
}

/** Faixa de referência do próprio laudo. Se houver mais de uma (homem, mulher, idade), não escolhe. */
function faixaDoTrecho(e: Exame, trecho: string): Faixa | undefined {
  if (/homem|homens|mulher|masculino|feminino|crianca|gestante|trimestre/.test(trecho)) return undefined
  const faixas = [...trecho.matchAll(new RegExp(RE_FAIXA.source, 'g'))]
  const escala = (n: number) => (e.emMil && n < 1000 ? n * 1000 : e.id === 'hm' && n > 1000 ? n / 1e6 : n)
  if (faixas.length === 1) {
    const min = escala(lerNumero(faixas[0][1], e.milhar))
    const max = escala(lerNumero(faixas[0][2], e.milhar))
    return min < max ? { min, max } : undefined
  }
  if (faixas.length > 1) return undefined
  const teto = [...trecho.matchAll(new RegExp(`(?:ate|inferior a|menor (?:que|do que|ou igual a)|<=?|≤)\\s*(${NUM})`, 'g'))]
  if (teto.length === 1) return { max: escala(lerNumero(teto[0][1], e.milhar)) }
  const piso = [...trecho.matchAll(new RegExp(`(?:superior a|maior (?:que|do que|ou igual a)|acima de|>=?|≥)\\s*(${NUM})`, 'g'))]
  if (piso.length === 1 && !teto.length) return { min: escala(lerNumero(piso[0][1], e.milhar)) }
  return undefined
}

// ---------- Urina (EAS): leucócitos, hemácias e pH aqui não são os do sangue ----------
const URINA_INICIO = /(?<![a-z])(?:eas|urina tipo (?:i|1)|urina (?:i|1)(?![\d])|sumario de urina|uroanalise|elementos anormais|parcial de urina|urina rotina|exame de urina|urina simples|sedimentoscopia)(?![a-z])/
const SANGUE_INICIO = /(?<![a-z])(?:hemograma|eritrograma|serie vermelha|serie branca|bioquimica|gasometria|coagulograma|hormonios|sorologia|sangue)(?![a-z])/
const URINA: [string, string][] = [
  ['dens', 'densidade|dens'], ['pH', 'ph'], ['leuco', '(?:esterase )?leucocitaria|leucocitos|piocitos|leuco?s?|pioc'], ['hem', 'hemacias|eritrocitos|hem'], ['nitrito', 'nitritos?|nit'],
  ['prot', 'proteinas?|prot'], ['glic', 'glicose|glic'], ['cetonas', 'corpos cetonicos|cetonas?'], ['bili', 'bilirrubinas?'], ['urobil', 'urobilinogenio'], ['Hb', 'hemoglobina|sangue'],
  ['bact', 'bacterias?|flora(?: bacteriana)?|bacteriuria|bact'], ['cilindros', 'cilindros'], ['cristais', 'cristais'], ['cél. epit.', 'celulas? epiteliais'], ['muco', '(?:filamentos de )?muco'],
]
const RE_URINA = new RegExp(`(?<![a-z])(?:${URINA.map(([, p]) => `(${p})`).join('|')})(?![a-z])`, 'g')
function lerUrina(l: string, original: string): string[] {
  const m = [...l.matchAll(RE_URINA)]
  return m.flatMap((x, i) => {
    const g = x.slice(1).findIndex((y) => y !== undefined)
    let t = l.slice(x.index + x[0].length, m[i + 1]?.index ?? l.length)
    const ini = x.index + x[0].length
    const ref = MARCA_REF.exec(t)
    if (ref) t = t.slice(0, ref.index)
    let v = original.slice(ini, ini + t.length).replace(/^[\s:=.\-–]+/, '').replace(/\s*(?:-|–)?\s*\(?\s*$/, '')
    // Depois do valor, o laudo costuma repetir a faixa ("8/campo  até 5/campo"): fica só o valor.
    v = v.split(/\s{2,}|\t|[;|,](?!\d)|\s(?:at[eé]|inferior a|menor que)\s/)[0].trim().replace(/[.,;)]+$/, '')
    return v && /\d|neg|pos|aus|pres|rar|escass|num|\+|norm|trac|amarel|abund|moder/i.test(v) ? [`${URINA[g][0]} ${v.length > 28 ? v.slice(0, 28).trim() : v}`] : []
  })
}

const CULTURA = /(?<![a-z])(urocultura|hemocultura|coprocultura|cultura de [a-z ]{3,25}|baar|trm-?tb|teste rapido molecular)(?![a-z])/

/** "Hb/Ht 12,3/37" vira "Hb 12,3 Ht 37". */
function abrirPares(l: string): string {
  return l.replace(/([A-Za-z0-9]{1,6}(?:\s*\/\s*[A-Za-z][A-Za-z0-9]{0,5}){1,3})\s*[:=-]?\s*(\d[\d.,]*(?:\s*\/\s*\d[\d.,]*){1,3})(?![\d/])/g, (tudo, nomes: string, valores: string) => {
    const a = nomes.split('/').map((x) => x.trim())
    const b = valores.split('/').map((x) => x.trim().replace(/[.,]$/, ''))
    if (a.length !== b.length) return tudo
    const ok = a.every((n) => {
      const achados = acharExames(simples(`${n} 1`), `${n} 1`)
      return achados.length === 1 && achados[0].id && achados[0].ini === 0 && achados[0].fim === n.length
    })
    return ok ? a.map((n, i) => `${n} ${b[i]}`).join(' ') : tudo
  })
}

const LETRAS: Record<string, string> = { S: 'seg', L: 'linf', M: 'mono', E: 'eos', B: 'bast' }
/** Palavras seguidas de número que não são exame. */
const NAO_EXAME = new Set('a ate de do da e em mais menos vr ref mil milhoes milhao mm mg dl ml ui mui g gr u l ng pg ug mcg fl mmol meq umol seg min h hs x vs k kg cm campo campos c ufc homens mulheres adultos normal valor resultado faixa atividade relacao controle dia dias mes ano anos labs lab exames exame hora horas as amostra amostras n no paciente idade'.split(' '))

/** Lê o texto colado. `hoje` serve só para completar o ano de datas como "20/12". */
export function lerExames(textoOriginal: string, hoje = new Date()): Leitura {
  const conferir: string[] = []
  const naoLidas: string[] = []
  const coletas: Coleta[] = []
  let atual: { data: string | null; hora: string | null } = { data: null, hora: null }
  const coleta = (quando = atual): Coleta => {
    let c = coletas.find((x) => x.data === quando.data && x.hora === quando.hora)
    if (!c) coletas.push((c = { ...quando, valores: [], urina: [], culturas: [] }))
    return c
  }
  const guardar = (v: Valor, quando = atual) => {
    const c = coleta(quando)
    if (c.valores.some((x) => x.id === v.id && x.texto === v.texto)) return
    c.valores.push(v)
  }

  const linhas = textoOriginal
    .replace(/[\u00a0\u2007\u202f]/g, ' ')
    .replace(/[\u200b\u200e\u200f\ufeff]/g, '')
    .replace(/\*\*/g, '')
    .replace(/(?:\.\s?){3,}|_{2,}|…+/g, ' ')
    .split(/\r?\n/)
    .map(abrirPares)
    .map((l) => l.replace(/\(([^()]*\bS\s*:?\s*\d[^()]*)\)/g, (_, d: string) => `(${d.replace(/\b(S|L|M|E|B)(?=\s*:?\s*\d)/g, (c) => LETRAS[c])})`))
  const dataForte = linhas.some((l) => datasDaLinha(simples(l), hoje).some((d) => d.forte))

  let urina = false
  let bili = 0
  let pendente: { e: Exame; restam: number } | null = null
  let ultimo: { e: Exame; v: Valor } | null = null
  let tabela: { datas: { data: string; hora: string | null; coluna: number }[]; sep: string | null } | null = null

  for (const original of linhas) {
    const l = simples(original)
    if (!l.trim()) { tabela = tabela && tabela.datas.length ? tabela : null; continue }
    if (bili) bili--
    const todas = datasDaLinha(l, hoje)
    const datas = todas.filter((d) => d.forte || !dataForte || /^\s*[:)]/.test(l.slice(d.fim)))

    // Cabeçalho de tabela: duas ou mais datas e nenhum valor de exame na linha.
    const colunas = datasDaLinha(l, hoje, true)
    if (colunas.length >= 2 && !colunas.some((d) => d.forte)) {
      const semDatas = colunas.reduceRight((t, d) => t.slice(0, d.ini) + ' '.repeat(d.fim - d.ini) + t.slice(d.fim), l)
      if (!acharExames(semDatas, original).some((a) => /\d/.test(semDatas.slice(a.fim))) && semDatas.replace(/[^a-z]/g, '').length <= 24) {
        const sep = original.includes('\t') ? '\t' : original.includes('|') ? '|' : original.includes(';') ? ';' : null
        const coluna = (i: number) => (sep ? original.slice(0, i).split(sep).length - 1 : -1)
        tabela = { datas: colunas.map((d) => ({ data: d.data, hora: d.hora, coluna: coluna(d.ini) })), sep }
        pendente = null
        continue
      }
    }
    if (tabela && !/[a-z\d]/.test(l)) continue // linha de traços
    if (tabela) {
      const a = acharExames(l, original).find((x) => x.id)
      const e = a?.id ? POR_ID.get(a.id) : undefined
      if (a && e) {
        const lido: { v: Valor; i: number }[] = []
        if (tabela.sep && original.includes(tabela.sep)) {
          const celS = l.split(tabela.sep)
          const celO = original.split(tabela.sep)
          tabela.datas.forEach((d, i) => {
            const r = celS[d.coluna] ? valorDoTrecho(e, ` ${celS[d.coluna]}`, ` ${celO[d.coluna]}`) : null
            if (r?.valor) lido.push({ v: r.valor, i })
            else if (r?.estranho) conferir.push(`${e.sigla}: ${celO[d.coluna].trim()}`)
          })
        } else {
          const nums = [...l.slice(a.fim).matchAll(new RegExp(`[<>]?\\s*${NUM}`, 'g'))]
          if (nums.length === tabela.datas.length)
            nums.forEach((m, i) => {
              const r = valorDoTrecho(e, ` ${m[0]}`, ` ${m[0]}`)
              if (r?.valor) lido.push({ v: r.valor, i })
              else conferir.push(`${e.sigla}: ${m[0].trim()}`)
            })
        }
        if (lido.length) {
          for (const { v, i } of lido) guardar(v, { data: tabela.datas[i].data, hora: tabela.datas[i].hora })
          continue
        }
        if (/\d/.test(l.slice(a.fim))) { naoLidas.push(original.trim()); continue }
      }
      if (!e && !datas.length) { if (/[a-z].*\d/.test(l) && !PULAR.test(l)) naoLidas.push(original.trim()); continue }
      tabela = null
    }

    // Uma linha pode ter vários pedaços: "20/12: Hb 9,8 ... 21/12: Hb 8,9".
    const cortes = datas.length ? datas : []
    const pedacos: { ini: number; fim: number; quando?: { data: string; hora: string | null } }[] = []
    let p = 0
    for (const d of cortes) {
      if (d.ini > p) pedacos.push({ ini: p, fim: d.ini, quando: pedacos.length ? undefined : undefined })
      p = d.fim
      const prox = cortes[cortes.indexOf(d) + 1]?.ini ?? l.length
      pedacos.push({ ini: d.fim, fim: prox, quando: { data: d.data, hora: d.hora } })
      p = prox
    }
    if (!cortes.length) pedacos.push({ ini: 0, fim: l.length })

    let leu = Boolean(cortes.length)
    let exameSemValor = false
    for (const pd of pedacos) {
      if (pd.quando) atual = pd.quando
      let s = l.slice(pd.ini, pd.fim)
      let o = original.slice(pd.ini, pd.fim)
      if (!s.trim()) continue
      if (PULAR.test(s)) { leu = true; continue }

      const cult = CULTURA.exec(s)
      if (cult && s.slice(cult.index + cult[0].length).replace(/[\s:.-]/g, '')) {
        coleta().culturas.push(o.slice(cult.index).trim().replace(/\s+/g, ' ').slice(0, 110))
        leu = true
        s = s.slice(0, cult.index)
        o = o.slice(0, cult.index)
      }

      const iu = URINA_INICIO.exec(s)
      if (iu) urina = true
      if (urina) {
        const de = iu ? iu.index : 0
        const sangue = SANGUE_INICIO.exec(s.slice(de))
        const soSangue = acharExames(s.slice(de), o.slice(de)).find((a) => a.id && !['hb', 'hm', 'leuco', 'ph', 'glic', 'bt', 'pt', 'bi', 'bd', 'na'].includes(a.id) && /^[^a-z]*\d/.test(s.slice(de + a.fim)))
        const ate = sangue && !(iu && sangue.index === 0) && !/^sangue/.test(sangue[0]) ? de + sangue.index : soSangue ? de + soSangue.ini : s.length
        const it = lerUrina(s.slice(de, ate), o.slice(de, ate))
        if (it.length) { const c = coleta(); it.forEach((x) => { if (!c.urina.includes(x)) c.urina.push(x) }); leu = true }
        if (ate < s.length) urina = false
        // O que vem antes do EAS e depois dele segue como sangue.
        s = s.slice(0, de) + ' '.repeat(ate - de) + s.slice(ate)
        o = o.slice(0, de) + ' '.repeat(ate - de) + o.slice(ate)
        if (iu) leu = true
        if (!s.trim()) { pendente = null; continue }
      }

      const g = /gasometria\s+(arterial|venosa)/.exec(s)
      if (g) coleta().gaso = g[1] as 'arterial' | 'venosa'

      let achados = acharExames(s, o)
      if (/bilirrubinas?/.test(s)) bili = 5
      if (bili) {
        for (const m of s.matchAll(/(?<![a-z])(total|direta|indireta)(?![a-z])/g)) {
          const id = m[1] === 'total' ? 'bt' : m[1] === 'direta' ? 'bd' : 'bi'
          if (!achados.some((a) => a.ini <= m.index && a.fim >= m.index + m[0].length)) achados.push({ id, ini: m.index, fim: m.index + m[0].length, curto: false })
        }
        achados = achados.sort((a, b) => a.ini - b.ini)
      }

      if (!achados.length) {
        // Laudo com o nome numa linha e o resultado em outra.
        if (pendente) {
          const m = new RegExp(`^\\s*(?:resultado|valor(?: encontrado| obtido)?|dosagem|result)?[\\s:=-]*(?=(?:<|>|inferior a|menor que|superior a)?\\s*[+-]?${NUM})`).exec(s)
          const quali = pendente.e.quali && /reagente|negativo|positivo|detectavel/.test(s)
          if ((m && !MARCA_REF.test(s.slice(0, m[0].length + 3))) || quali) {
            const r = valorDoTrecho(pendente.e, ` ${quali ? s : s.slice(m![0].length)}`, ` ${quali ? o : o.slice(m![0].length)}`)
            if (r?.valor) { guardar(r.valor); ultimo = { e: pendente.e, v: r.valor }; pendente = null; leu = true; continue }
            if (r?.estranho) { conferir.push(`${pendente.e.sigla}: ${o.trim()}`); pendente = null; leu = true; continue }
          }
          if (--pendente.restam <= 0) pendente = null
        }
        const mref = MARCA_REF.exec(s)
        if (mref) {
          if (ultimo && !ultimo.v.ref) { const f = faixaDoTrecho(ultimo.e, s); if (f) ultimo.v.ref = f }
          leu = true
        }
        continue
      }
      pendente = null
      const lidosNaLinha = new Set<string>()
      const sequencia: Valor[] = []
      achados.forEach((a, i) => {
        const e = a.id ? POR_ID.get(a.id) : undefined
        if (!e) return
        const fim = achados[i + 1]?.ini ?? s.length
        // "14 -> 52": cada pedaço é um valor da sequência.
        const setas = [...s.slice(a.fim, fim).matchAll(/-+>|=>|→|➔/g)].filter((m) => /\d/.test(s.slice(a.fim, a.fim + m.index)))
        const limite = setas.length ? a.fim + setas[0].index : fim
        const r = valorDoTrecho(e, s.slice(a.fim, limite), o.slice(a.fim, limite))
        setas.forEach((m, j) => {
          const de = a.fim + m.index + m[0].length
          const ate = setas[j + 1] ? a.fim + setas[j + 1].index : fim
          const seg = r?.valor ? valorDoTrecho(e, s.slice(de, ate), o.slice(de, ate)) : null
          if (seg?.valor) sequencia.push({ ...seg.valor, seq: true })
          else conferir.push(`${e.sigla}: ${o.slice(a.ini, fim).trim().slice(0, 60)}`)
        })
        if (r?.valor) {
          guardar(r.valor)
          sequencia.splice(0).forEach((v) => coleta().valores.push(v))
          if (r.sobrou) conferir.push(`${e.sigla}: li só ${r.valor.texto} de "${o.slice(a.ini, fim).trim().slice(0, 70)}"`)
          ultimo = { e, v: r.valor }
          lidosNaLinha.add(e.id)
          leu = true
        } else if (r?.estranho) {
          conferir.push(`${e.sigla}: ${o.slice(a.ini, fim).trim().slice(0, 60)}`)
          lidosNaLinha.add(e.id)
          leu = true
        }
      })
      // Linha corrida: "PLX 45.000" no meio de siglas conhecidas não pode sumir calado.
      if (lidosNaLinha.size >= 2) {
        const coberto = achados.map((a) => [a.ini, a.fim])
        for (const m of s.matchAll(new RegExp(`(?<![a-z0-9/])([a-z][a-z-]{0,14})\\.?\\s*[:=]?\\s*(${NUM})`, 'g'))) {
          const depois = s.slice(m.index + m[0].length)
          if (NAO_EXAME.has(m[1]) || coberto.some(([x, y]) => m.index < y && m.index + m[1].length > x) || /^\s*\/?[a-z]{0,3}\^/.test(depois)) continue
          const ref = MARCA_REF.exec(s.slice(Math.max(0, m.index - 25), m.index + 1))
          if (ref) continue
          naoLidas.push(o.slice(m.index, m.index + m[0].length).trim())
        }
      }
      const sem = achados.filter((a) => a.id && !a.curto && !lidosNaLinha.has(a.id))
      if (!lidosNaLinha.size && sem.length) {
        pendente = { e: POR_ID.get(sem[sem.length - 1].id!)!, restam: 5 }
        exameSemValor = !/\d/.test(s)
      }
    }
    if (!leu && !exameSemValor && /[a-z]{2}.*\d|\d.*[a-z]{3}/.test(l) && !PULAR.test(l) && !MARCA_REF.test(l)) naoLidas.push(original.trim())
  }

  // Com uma só data no texto, o que veio antes dela é da mesma coleta.
  const comData = coletas.filter((c) => c.data)
  const semData = coletas.find((c) => !c.data)
  if (semData && comData.length === 1) {
    const c = comData[0]
    semData.valores.forEach((v) => { if (!c.valores.some((x) => x.id === v.id && x.texto === v.texto)) c.valores.push(v) })
    c.urina.unshift(...semData.urina)
    c.culturas.unshift(...semData.culturas)
    c.gaso ??= semData.gaso
    coletas.splice(coletas.indexOf(semData), 1)
  } else if (semData && !comData.length && atual.data) {
    semData.data = atual.data
    semData.hora = atual.hora
  }
  const cheias = coletas.filter((c) => c.valores.length || c.urina.length || c.culturas.length)
  cheias.sort((a, b) => `${a.data ?? ''}${a.hora ?? ''}`.localeCompare(`${b.data ?? ''}${b.hora ?? ''}`))
  return { coletas: cheias, conferir: [...new Set(conferir)], naoLidas: [...new Set(naoLidas)], variasDatas: new Set(cheias.map((c) => c.data)).size > 1 }
}

// ---------- Faixa e marcação ----------
const ehPorSexo = (r: Exame['ref']): r is { F: Faixa; M: Faixa } => Boolean(r && 'F' in r)

/** Faixa que vale para o exame. Sem sexo informado, usa os limites mais largos entre homem e mulher. */
export function faixaDo(id: string, sexo?: Sexo): Faixa | undefined {
  const r = POR_ID.get(id)?.ref
  if (!r) return undefined
  if (!ehPorSexo(r)) return r
  if (sexo) return r[sexo]
  const min = r.F.min !== undefined && r.M.min !== undefined ? Math.min(r.F.min, r.M.min) : undefined
  const max = r.F.max !== undefined && r.M.max !== undefined ? Math.max(r.F.max, r.M.max) : undefined
  return { ...(min !== undefined ? { min } : {}), ...(max !== undefined ? { max } : {}) }
}

/** 'alto', 'baixo' ou null. A faixa impressa no laudo manda; sem ela, a do adulto. */
export function marca(v: Valor, sexo?: Sexo): 'alto' | 'baixo' | null {
  const f = v.ref ?? faixaDo(v.id, sexo)
  if (!f || v.n === undefined || v.porcento) return null
  if (v.sinal === '<') return f.min !== undefined && v.n <= f.min ? 'baixo' : null
  if (v.sinal === '>') return f.max !== undefined && v.n >= f.max ? 'alto' : null
  if (f.max !== undefined && v.n > f.max) return 'alto'
  if (f.min !== undefined && v.n < f.min) return 'baixo'
  return null
}

const SETA = { alto: '↑', baixo: '↓' }
export const siglaDe = (id: string) => POR_ID.get(id)?.sigla ?? id
const ORDEM = new Map(EXAMES.map((e, i) => [e.id, i]))

export type Opcoes = { setas?: boolean; sexo?: Sexo; hoje?: Date }

export function rotuloColeta(c: Coleta, todas: Coleta[], hoje = new Date()): string {
  if (!c.data) return 'Sem data'
  const [a, m, d] = c.data.split('-')
  const anos = new Set(todas.filter((x) => x.data).map((x) => x.data!.slice(0, 4)))
  const comAno = anos.size > 1 || Number(a) !== hoje.getFullYear()
  const mesmoDia = todas.filter((x) => x.data === c.data).length > 1
  return `${d}/${m}${comAno ? `/${a.slice(2)}` : ''}${mesmoDia && c.hora ? ` ${c.hora}` : ''}`
}

/** A linha padronizada de uma coleta: "20/12: Hb 9,8↓ | Ht 30↓ | Leuco 8.900 (seg 70%, linf 20%) | …". */
export function linhaDaColeta(c: Coleta, todas: Coleta[], op: Opcoes = {}): string {
  const seta = (v: Valor) => { const x = op.setas ? marca(v, op.sexo) : null; return x ? SETA[x] : '' }
  const ids = [...new Set(c.valores.map((v) => v.id))].sort((x, y) => ORDEM.get(x)! - ORDEM.get(y)!)
  const de = (id: string) => c.valores.filter((v) => v.id === id).reduce((t, v) => `${t}${t ? (v.seq ? ' → ' : ' e ') : ''}${v.texto}${seta(v)}`, '')
  const grupo = (id: string) => POR_ID.get(id)!.grupo
  const dif = ids.filter((id) => grupo(id) === 'leuco').map((id) => `${siglaDe(id)} ${de(id)}`)
  const partes: string[] = []
  let difPosta = false
  for (const id of ids.filter((x) => !['leuco', 'gaso'].includes(grupo(x)))) {
    partes.push(`${siglaDe(id)} ${de(id)}${id === 'leuco' && dif.length ? ` (${dif.join(', ')})` : ''}`)
    if (id === 'leuco') difPosta = true
  }
  if (dif.length && !difPosta) partes.unshift(`Diferencial: ${dif.join(', ')}`)
  const gaso = ids.filter((id) => grupo(id) === 'gaso').map((id) => `${siglaDe(id)} ${de(id)}`)
  if (gaso.length) partes.push(gaso.length === 1 && gaso[0].startsWith('HCO3') ? gaso[0] : `Gaso${c.gaso ? ` ${c.gaso}` : ''}: ${gaso.join(', ')}`)
  if (c.urina.length) partes.push(`EAS: ${c.urina.join(', ')}`)
  partes.push(...c.culturas)
  return `${rotuloColeta(c, todas, op.hoje)}: ${partes.join(' | ')}`
}

export const textoPadronizado = (l: Leitura, op: Opcoes = {}) => l.coletas.map((c) => linhaDaColeta(c, l.coletas, op)).join('\n')

/** Último valor numérico de um exame, para levar a outra tela (ex.: creatinina para a receita). */
export function maisRecente(l: Leitura, id: string): { valor: Valor; coleta: Coleta } | null {
  for (const c of [...l.coletas].reverse()) {
    const v = c.valores.filter((x) => x.id === id && x.n !== undefined).at(-1)
    if (v) return { valor: v, coleta: c }
  }
  return null
}

/** Tabela de evolução: só exames que aparecem em duas ou mais coletas. */
export function evolucao(l: Leitura): { id: string; valores: (Valor | null)[] }[] {
  const ids = [...new Set(l.coletas.flatMap((c) => c.valores.map((v) => v.id)))].sort((x, y) => ORDEM.get(x)! - ORDEM.get(y)!)
  return ids
    .map((id) => ({ id, valores: l.coletas.map((c) => c.valores.find((v) => v.id === id) ?? null) }))
    .filter((x) => x.valores.filter(Boolean).length > 1)
}

/** Contas prontas com os exames da mesma coleta. */
export function contas(c: Coleta): { nome: string; texto: string }[] {
  const n = (id: string) => { const v = c.valores.find((x) => x.id === id); return v && !v.sinal ? v : undefined }
  const r: { nome: string; texto: string }[] = []
  const [na, cl, hco3] = [n('na')?.n, n('cl')?.n, n('hco3')?.n]
  if (na && cl && hco3) r.push({ nome: 'Ânion gap', texto: `${formatar(Math.round((na - cl - hco3) * 10) / 10)} mEq/L (Na − Cl − HCO3)` })
  const [ca, alb] = [n('ca')?.n, n('alb')?.n]
  if (ca && alb && alb < 4) r.push({ nome: 'Cálcio corrigido', texto: `${formatar(Math.round((ca + 0.8 * (4 - alb)) * 10) / 10)} mg/dL (pela albumina)` })
  const leuco = n('leuco')?.n
  const pc = (id: string) => { const v = n(id); return v?.porcento ? v.n! : 0 }
  const neutroPc = n('seg')?.porcento ? pc('seg') + pc('bast') + pc('meta') + pc('mielo') : pc('neut')
  if (leuco && neutroPc) r.push({ nome: 'Neutrófilos', texto: `${Math.round((leuco * neutroPc) / 100).toLocaleString('pt-BR')}/mm³` })
  return r
}
