// Roteiro da anamnese guiada. As perguntas seguem o esquema clássico de análise de um sintoma
// (início, duração, localização, caráter, irradiação, intensidade, fatores de piora e melhora,
// evolução e sintomas associados). Os sinais de alerta vêm dos protocolos já citados no app.

export type Alertas = { titulo: string; itens: string[]; fontes: string[] }

export type Queixa = {
  id: string
  nome: string
  local?: string[]
  carater?: string[]
  irradiacao?: string[]
  piora?: string[]
  melhora?: string[]
  associados: string[]
  alertas?: Alertas
  protocolos: { nome: string; rota: string }[]
}

export const QUEIXAS: Queixa[] = [
  {
    id: 'dor-toracica',
    nome: 'Dor torácica',
    local: ['região retroesternal', 'região precordial', 'epigástrio', 'dorso', 'todo o tórax'],
    carater: ['em aperto', 'em queimação', 'em pontada', 'dilacerante', 'pleurítica'],
    irradiacao: ['membro superior esquerdo', 'membro superior direito', 'mandíbula', 'dorso', 'epigástrio'],
    piora: ['esforço', 'respiração profunda', 'decúbito', 'palpação', 'alimentação'],
    melhora: ['repouso', 'nitrato', 'inclinar o tronco para a frente', 'analgésico'],
    associados: ['dispneia', 'sudorese', 'náuseas ou vômitos', 'síncope ou pré-síncope', 'palpitações', 'febre', 'tosse', 'dor ou inchaço na panturrilha'],
    protocolos: [
      { nome: 'Dor torácica (HEART)', rota: '/plantao/dor-toracica' },
      { nome: 'IAM com supra', rota: '/plantao/iam-supra' },
      { nome: 'Dissecção de aorta', rota: '/plantao/disseccao-aorta' },
      { nome: 'TEP (Wells)', rota: '/plantao/tep' },
      { nome: 'Pericardite', rota: '/plantao/pericardite' },
    ],
  },
  {
    id: 'cefaleia',
    nome: 'Cefaleia',
    local: ['região frontal', 'região temporal', 'região occipital', 'todo o crânio', 'um lado da cabeça', 'região periorbitária'],
    carater: ['pulsátil', 'em pressão', 'em pontada', 'explosiva'],
    piora: ['esforço físico', 'luz', 'barulho', 'tosse ou esforço evacuatório', 'deitar'],
    melhora: ['repouso', 'ambiente escuro', 'analgésico', 'sono'],
    associados: ['náuseas', 'vômitos', 'fotofobia', 'fonofobia', 'aura visual', 'febre', 'rigidez de nuca'],
    alertas: {
      titulo: 'Sinais de cefaleia secundária (SNOOP)',
      itens: [
        'sinais sistêmicos: toxemia, rigidez de nuca, rash, câncer, HIV ou imunossupressão',
        'sinais neurológicos: déficit focal, edema de papila ou convulsão',
        'início depois dos 50 anos',
        'início súbito ("a pior dor da vida") ou primeira cefaleia',
        'mudança de padrão, piora progressiva ou refratariedade',
      ],
      fontes: ['abn-sbce-cefaleia-urgencia'],
    },
    protocolos: [
      { nome: 'Enxaqueca no PS', rota: '/plantao/enxaqueca' },
      { nome: 'Hemorragia subaracnoide', rota: '/plantao/hsa' },
      { nome: 'Meningite', rota: '/plantao/meningite' },
      { nome: 'AVC', rota: '/plantao/avc' },
    ],
  },
  {
    id: 'dor-abdominal',
    nome: 'Dor abdominal',
    local: ['epigástrio', 'hipocôndrio direito', 'hipocôndrio esquerdo', 'região periumbilical', 'fossa ilíaca direita', 'fossa ilíaca esquerda', 'hipogástrio', 'flanco', 'todo o abdome'],
    carater: ['em cólica', 'em queimação', 'em pontada', 'contínua'],
    irradiacao: ['dorso, em faixa', 'fossa ilíaca direita (migrou)', 'região inguinal ou genital', 'ombro'],
    piora: ['alimentação', 'movimento', 'respiração profunda'],
    melhora: ['vômito', 'evacuação', 'flexão das pernas', 'analgésico'],
    associados: ['náuseas', 'vômitos', 'febre', 'diarreia', 'parada de eliminação de gases e fezes', 'hematêmese ou melena', 'icterícia', 'disúria', 'atraso menstrual ou sangramento vaginal'],
    protocolos: [
      { nome: 'Apendicite', rota: '/plantao/apendicite' },
      { nome: 'Pancreatite aguda', rota: '/plantao/pancreatite' },
      { nome: 'Colecistite e colangite', rota: '/plantao/colecistite-colangite' },
      { nome: 'Cólica nefrética', rota: '/plantao/colica-nefretica' },
      { nome: 'Isquemia mesentérica', rota: '/plantao/isquemia-mesenterica' },
    ],
  },
  {
    id: 'dispneia',
    nome: 'Dispneia',
    carater: ['aos esforços', 'em repouso', 'ortopneia', 'dispneia paroxística noturna', 'com chiado'],
    piora: ['esforço', 'deitar', 'frio ou alérgenos'],
    melhora: ['repouso', 'sentar', 'broncodilatador'],
    associados: ['tosse', 'expectoração', 'febre', 'dor torácica', 'hemoptise', 'inchaço nas pernas', 'palpitações', 'dor ou inchaço na panturrilha'],
    protocolos: [
      { nome: 'Crise de asma', rota: '/plantao/asma' },
      { nome: 'DPOC exacerbada', rota: '/plantao/dpoc' },
      { nome: 'Edema agudo de pulmão', rota: '/plantao/eap' },
      { nome: 'TEP (Wells)', rota: '/plantao/tep' },
      { nome: 'Pneumonia (CURB-65)', rota: '/plantao/curb65' },
      { nome: 'Pneumotórax', rota: '/plantao/pneumotorax' },
    ],
  },
  {
    id: 'febre',
    nome: 'Febre',
    carater: ['contínua', 'intermitente', 'com calafrios'],
    melhora: ['antitérmico'],
    associados: ['tosse', 'dor de garganta', 'disúria', 'diarreia', 'cefaleia', 'rigidez de nuca', 'manchas na pele ou petéquias', 'dor retro-orbitária', 'mialgia', 'artralgia'],
    alertas: {
      titulo: 'Sinais de alarme da dengue (se houver suspeita)',
      itens: [
        'dor abdominal intensa e contínua',
        'vômitos persistentes',
        'tontura ao levantar ou desmaio',
        'sangramento de mucosa',
        'sonolência ou irritabilidade',
      ],
      fontes: ['ms-dengue-2024'],
    },
    protocolos: [
      { nome: 'Sepse', rota: '/plantao/sepse' },
      { nome: 'Dengue C e D', rota: '/plantao/dengue-grave' },
      { nome: 'Meningite', rota: '/plantao/meningite' },
      { nome: 'Leptospirose', rota: '/plantao/leptospirose' },
      { nome: 'Neutropenia febril', rota: '/plantao/neutropenia-febril' },
    ],
  },
  {
    id: 'lombalgia',
    nome: 'Dor lombar',
    local: ['região lombar central', 'região paravertebral direita', 'região paravertebral esquerda'],
    carater: ['mecânica', 'em choque', 'em queimação'],
    irradiacao: ['nádega', 'coxa', 'abaixo do joelho'],
    piora: ['movimento', 'ficar sentado', 'tosse ou espirro'],
    melhora: ['repouso', 'movimento leve', 'analgésico'],
    associados: ['formigamento ou dormência na perna', 'fraqueza na perna', 'febre', 'disúria ou hematúria'],
    alertas: {
      titulo: 'Sinais de gravidade e de alerta',
      itens: [
        'anestesia em sela, retenção ou incontinência urinária ou fecal',
        'déficit motor progressivo',
        'primeiro episódio antes dos 20 ou depois dos 50 anos',
        'câncer atual, prévio ou suspeito',
        'perda de peso sem explicação, febre ou sudorese noturna',
        'trauma importante ou osteoporose',
        'uso prolongado de corticoide ou imunossupressão',
        'dor noturna, em repouso ou refratária',
      ],
      fontes: ['sbn-lombalgia-2025', 'curitiba-lombalgia-2022'],
    },
    protocolos: [
      { nome: 'Lombalgia', rota: '/plantao/lombalgia' },
      { nome: 'Cólica nefrética', rota: '/plantao/colica-nefretica' },
    ],
  },
  { id: 'outra', nome: 'Outra queixa', associados: [], protocolos: [] },
]

export const ANTECEDENTES = ['hipertensão', 'diabetes', 'cardiopatia', 'asma ou DPOC', 'doença renal crônica', 'hepatopatia', 'câncer', 'imunossupressão', 'AVC prévio', 'cirurgia prévia']
export const HABITOS = ['tabagismo', 'etilismo', 'uso de drogas ilícitas']
export const UNIDADES_TEMPO = ['minutos', 'horas', 'dias', 'semanas', 'meses'] as const
export const EVOLUCOES = ['melhorando', 'estável', 'piorando', 'intermitente']
