// CID de cada doença com resumo no app.
// CID-10: tabela DATASUS (códigos conferidos contra src/data/cid10.json nos testes).
// CID-11: códigos e títulos copiados do navegador oficial da OMS, versão 2026-01 em português
// (icd.who.int/browse/2026-01/mms/pt), em 14/12/2026 (áreas 5 e 6A–6D em 15–16/12/2026). A CID-11 entra no SUS a partir de 2027.

export type CodigoCid = { codigo: string; titulo: string }
export type CidDaCondicao = { cid10: string[]; cid11: CodigoCid[]; nota?: string }

export const CID11_VERSAO = 'CID-11 MMS 2026-01 (OMS, português)'

export const CID_CONDICOES: Record<string, CidDaCondicao> = {
  hipertensao: { cid10: ['I10'], cid11: [{ codigo: 'BA00', titulo: 'Hipertensão essencial' }] },
  'insuficiencia-cardiaca': { cid10: ['I50.0', 'I50.9'], cid11: [{ codigo: 'BD1Z', titulo: 'Insuficiência cardíaca não especificada' }] },
  'fibrilacao-atrial': { cid10: ['I48'], cid11: [{ codigo: 'BC81.3', titulo: 'Fibrilação atrial' }] },
  dislipidemia: {
    cid10: ['E78.0', 'E78.2', 'E78.5'],
    cid11: [
      { codigo: '5C80.0', titulo: 'Hipercolesterolemia' },
      { codigo: '5C80.2', titulo: 'Hiperlipidemia mista' },
    ],
  },
  'diabetes-tipo-2': { cid10: ['E11.9'], cid11: [{ codigo: '5A11', titulo: 'Diabetes mellitus tipo 2' }] },
  hipotireoidismo: { cid10: ['E03.9'], cid11: [{ codigo: '5A00.2', titulo: 'Hipotireoidismo adquirido' }] },
  hipertireoidismo: { cid10: ['E05.9'], cid11: [{ codigo: '5A02', titulo: 'Tireotoxicose' }] },
  'doenca-renal-cronica': {
    cid10: ['N18.9'],
    cid11: [{ codigo: 'GB61', titulo: 'Insuficiência renal crônica' }],
    nota: 'Na CID-11 há um código por estágio (GB61.0 a GB61.5).',
  },
  asma: { cid10: ['J45.9'], cid11: [{ codigo: 'CA23', titulo: 'Asma' }] },
  dpoc: {
    cid10: ['J44.9', 'J44.1'],
    cid11: [
      { codigo: 'CA22', titulo: 'Doença pulmonar obstrutiva crônica' },
      { codigo: 'CA22.0', titulo: 'Doença pulmonar obstrutiva crônica com exacerbação aguda, não especificada' },
    ],
  },
  pneumonia: {
    cid10: ['J18.9', 'J15.9'],
    cid11: [
      { codigo: 'CA40', titulo: 'Pneumonia' },
      { codigo: 'CA40.0', titulo: 'Pneumonia bacteriana' },
    ],
  },
  sifilis: {
    cid10: ['A51', 'A53.9', 'O98.1'],
    cid11: [
      { codigo: '1A61', titulo: 'Sífilis precoce' },
      { codigo: '1A62', titulo: 'Sífilis tardia' },
      { codigo: '1A6Z', titulo: 'Sífilis, não especificada' },
    ],
  },
  'ist-corrimentos': {
    cid10: ['A54.9', 'A56', 'A59.0', 'B37.3', 'N76.0'],
    cid11: [],
    nota: 'O código depende do agente (gonorreia, clamídia, tricomoníase, candidíase, vaginose). Busque o agente na CID.',
  },
  tuberculose: {
    cid10: ['A15', 'A16.2'],
    cid11: [{ codigo: '1B10', titulo: 'Tuberculose do sistema respiratório' }],
  },
  dengue: {
    cid10: ['A90', 'A91'],
    cid11: [
      { codigo: '1D20', titulo: 'Dengue sem sinais de alarme' },
      { codigo: '1D21', titulo: 'Dengue com sinais de alarme' },
      { codigo: '1D22', titulo: 'Dengue grave' },
    ],
    nota: 'A CID-11 segue a classificação clínica atual (com e sem sinais de alarme, grave).',
  },
  drge: {
    cid10: ['K21.0', 'K21.9'],
    cid11: [
      { codigo: 'DA22.0', titulo: 'Doença do refluxo gastroesofágico não erosiva' },
      { codigo: 'DA22.1', titulo: 'Doença do refluxo gastroesofágico erosiva' },
    ],
  },
  'helicobacter-pylori': {
    cid10: ['K29.5', 'K27.9'],
    cid11: [{ codigo: 'DA60.1', titulo: 'Úlcera gástrica associada a Helicobacter pylori' }],
    nota: 'Codifique a lesão encontrada (gastrite, úlcera). A tabela DATASUS não tem código próprio para a bactéria.',
  },
  enxaqueca: {
    cid10: ['G43.0', 'G43.1', 'G43.9'],
    cid11: [
      { codigo: '8A80.0', titulo: 'Enxaqueca sem aura' },
      { codigo: '8A80.1', titulo: 'Enxaqueca com aura' },
      { codigo: '8A80.2', titulo: 'Enxaqueca crônica' },
    ],
  },
  epilepsia: {
    cid10: ['G40.9', 'G41.9'],
    cid11: [],
    nota: 'Na CID-11 a epilepsia é codificada pela causa e pelo tipo (grupo 8A60 a 8A6Z). Busque o tipo na CID.',
  },
  depressao: {
    cid10: ['F32.9', 'F33'],
    cid11: [{ codigo: '6A70', titulo: 'Transtorno depressivo, episódio único' }],
  },
  ansiedade: {
    cid10: ['F41.1', 'F41.0'],
    cid11: [
      { codigo: '6B00', titulo: 'Transtorno de ansiedade generalizada' },
      { codigo: '6B01', titulo: 'Transtorno de pânico' },
    ],
  },
  'otite-media-aguda': { cid10: ['H66.0', 'H66.9'], cid11: [{ codigo: 'AB00', titulo: 'Otite média aguda' }] },
  faringoamigdalite: {
    cid10: ['J02.0', 'J03.0', 'J02.9'],
    cid11: [{ codigo: '1B51', titulo: 'Faringite estreptocócica' }],
  },
  'diarreia-aguda': {
    cid10: ['A09', 'E86'],
    cid11: [{ codigo: '1A40.Z', titulo: 'Gastroenterite ou colite infecciosa sem especificação do agente infeccioso' }],
  },
  'pre-eclampsia': {
    cid10: ['O14.9', 'O14.1', 'O15', 'O11'],
    cid11: [
      { codigo: 'JA24.0', titulo: 'Pré-eclâmpsia leve a moderada' },
      { codigo: 'JA24.1', titulo: 'Pré-eclâmpsia grave' },
      { codigo: 'JA21', titulo: 'Pré-eclâmpsia superposta a hipertensão crônica' },
    ],
  },
  'diabetes-gestacional': { cid10: ['O24.4'], cid11: [{ codigo: 'JA63.2', titulo: 'Diabetes mellitus que surge durante a gravidez' }] },
  'itu-gestacao': {
    cid10: ['O23.4', 'O23.1'],
    cid11: [{ codigo: 'JA62.Y', titulo: 'Infecções do trato geniturinário na gravidez, outra localização especificada' }],
  },
  'anemia-ferropriva': {
    cid10: ['D50.9', 'D50.0', 'D50.8'],
    cid11: [
      { codigo: '3A00', titulo: 'Anemia por deficiência de ferro' },
      { codigo: '3A00.0', titulo: 'Anemia adquirida por deficiência de ferro devido à perda de sangue' },
    ],
  },
  'trombose-venosa-profunda': {
    cid10: ['I80.2', 'I80.3', 'I82.9'],
    cid11: [{ codigo: 'BD71.4', titulo: 'Trombose venosa profunda de membro inferior' }],
  },
  gota: { cid10: ['M10.9', 'M10.0'], cid11: [{ codigo: 'FA25', titulo: 'Gota' }, { codigo: 'FA25.0', titulo: 'Gota primária' }] },
  osteoporose: {
    cid10: ['M81.0', 'M81.9', 'M80.0'],
    cid11: [
      { codigo: 'FB83.1', titulo: 'Osteoporose' },
      { codigo: 'FB83.11', titulo: 'Osteoporose pós-menopausa' },
    ],
  },
  escabiose: { cid10: ['B86'], cid11: [{ codigo: '1G04', titulo: 'Escabiose' }, { codigo: '1G04.1', titulo: 'Escabiose crostosa' }] },
  'erisipela-celulite': {
    cid10: ['A46', 'L03.1'],
    cid11: [
      { codigo: '1B70.0', titulo: 'Erisipela' },
      { codigo: '1B70.Z', titulo: 'Celulite ou linfangite bacteriana devida a bactéria não especificada' },
    ],
  },
  anafilaxia: {
    cid10: ['T78.2', 'T88.6', 'T78.0'],
    cid11: [
      { codigo: '4A84', titulo: 'Anafilaxia' },
      { codigo: '4A84.1', titulo: 'Anafilaxia induzida por droga' },
      { codigo: '4A84.0', titulo: 'Anafilaxia devida a reação alérgica a alimentos' },
    ],
  },
  hipercalemia: { cid10: ['E87.5'], cid11: [{ codigo: '5C76', titulo: 'Hiperpotassemia' }] },
  'hiv-profilaxias': {
    cid10: ['Z20.6', 'Z29.2'],
    cid11: [{ codigo: 'QC90.6', titulo: 'Contato com ou exposição ao vírus da imunodeficiência humana' }],
  },
  'hiv-tratamento': {
    cid10: ['B24', 'Z21'],
    cid11: [{ codigo: '1C62', titulo: 'Doença pelo vírus da imunodeficiência humana sem menção de tuberculose ou malária' }],
  },
  'hepatite-b': { cid10: ['B18.1'], cid11: [{ codigo: '1E51.0', titulo: 'Hepatite B crônica' }] },
  'hepatite-c': { cid10: ['B18.2'], cid11: [{ codigo: '1E51.1', titulo: 'Hepatite C crônica' }] },
  hanseniase: {
    cid10: ['A30.9', 'A30.0', 'A30.5'],
    cid11: [
      { codigo: '1B20.0', titulo: 'Hanseníase paucibacilar' },
      { codigo: '1B20.1', titulo: 'Hanseníase multibacilar' },
    ],
  },
  'leishmaniose-visceral': { cid10: ['B55.0'], cid11: [{ codigo: '1F54.0', titulo: 'Leishmaniose visceral' }] },
  pielonefrite: { cid10: ['N10'], cid11: [{ codigo: 'GB51', titulo: 'Pielonefrite aguda' }] },
  'cirrose-ascite': {
    cid10: ['K74.6', 'K70.3', 'R18', 'K65.0', 'K76.7'],
    cid11: [
      { codigo: 'DB93.1', titulo: 'Cirrose hepática' },
      { codigo: 'DC50.00', titulo: 'Peritonite bacteriana espontânea' },
      { codigo: 'DB99.2', titulo: 'Síndrome hepatorrenal' },
    ],
  },
  'encefalopatia-hepatica': { cid10: ['K72.9'], cid11: [{ codigo: 'DB99.5', titulo: 'Encefalopatia hepática' }] },
  'hemorragia-varicosa': { cid10: ['I85.0'], cid11: [{ codigo: 'DA26.00', titulo: 'Variz esofágica rota' }] },
  'injuria-renal-aguda': {
    cid10: ['N17.9'],
    cid11: [{ codigo: 'GB60', titulo: 'Insuficiência renal aguda' }],
    nota: 'Na CID-11 há código por estágio: GB60.0 a GB60.2.',
  },
  hiponatremia: { cid10: ['E87.1'], cid11: [{ codigo: '5C72', titulo: 'Hiposmolalidade ou hiponatremia' }] },
  'prevencao-secundaria-avc': {
    cid10: ['I63.9', 'G45.9', 'Z86.7'],
    cid11: [
      { codigo: '8B11', titulo: 'Acidente cerebral isquêmico' },
      { codigo: '8B10', titulo: 'Ataque isquêmico transitório' },
    ],
  },
  'doenca-alzheimer': {
    cid10: ['G30.1', 'G30.0', 'G30.9', 'F00.1'],
    cid11: [
      { codigo: '8A20', titulo: 'Doença de Alzheimer' },
      { codigo: '6D80', titulo: 'Demência devida à doença de Alzheimer' },
    ],
  },
  'doenca-parkinson': { cid10: ['G20'], cid11: [{ codigo: '8A00.0', titulo: 'Doença de Parkinson' }] },
  'transtorno-bipolar': { cid10: ['F31.1', 'F31.9'], cid11: [{ codigo: '6A60', titulo: 'Transtorno bipolar tipo I' }] },
  alcool: {
    cid10: ['F10.3', 'F10.4', 'F10.2', 'E51.2'],
    cid11: [
      { codigo: '6C40.4', titulo: 'Abstinência de álcool' },
      { codigo: '6C40.2', titulo: 'Dependência de álcool' },
      { codigo: '5B5A.10', titulo: 'Encefalopatia de Wernicke' },
    ],
  },
  insonia: { cid10: ['F51.0', 'G47.0'], cid11: [{ codigo: '7A00', titulo: 'Insônia crônica' }] },
  'doenca-coronariana-cronica': {
    cid10: ['I25.1', 'I20.8', 'I20.9', 'I25.9'],
    cid11: [
      { codigo: 'BA52', titulo: 'Aterosclerose coronária' },
      { codigo: 'BA40.1', titulo: 'Angina estável' },
    ],
  },
  'tromboembolismo-pulmonar': { cid10: ['I26.9', 'I26.0'], cid11: [{ codigo: 'BB00.0', titulo: 'Tromboembolismo pulmonar agudo' }] },
  obesidade: { cid10: ['E66.0', 'E66.9', 'E66.8'], cid11: [{ codigo: '5B81.01', titulo: 'Obesidade em adultos' }] },
  // Doenças simples e hemorragia pós-parto: conferidos no navegador da OMS em 22/12/2026.
  'resfriado-comum': { cid10: ['J00'], cid11: [{ codigo: 'CA00', titulo: 'Nasofaringite aguda' }] },
  'gripe': { cid10: ['J11.1', 'J10.1'], cid11: [{ codigo: '1E32', titulo: 'Influenza por vírus não identificado' }, { codigo: '1E30', titulo: 'Influenza devida a vírus da gripe sazonal identificado' }] },
  'sinusite': { cid10: ['J01.9'], cid11: [{ codigo: 'CA01', titulo: 'Sinusite aguda' }] },
  'rinite-alergica': { cid10: ['J30.4'], cid11: [{ codigo: 'CA08.0', titulo: 'Rinite alérgica' }] },
  'conjuntivite': { cid10: ['H10.9', 'H10.0', 'H10.1'], cid11: [{ codigo: '9A60', titulo: 'Conjuntivite' }] },
  'otite-externa': { cid10: ['H60.9', 'H61.2'], cid11: [{ codigo: 'AA3Z', titulo: 'Otite externa, não especificada' }, { codigo: 'AA42', titulo: 'Cerume impactado' }] },
  'cistite': { cid10: ['N30.0'], cid11: [{ codigo: 'GC00.1', titulo: 'Cistite infecciosa' }] },
  'gastroenterite-adulto': { cid10: ['A09'], cid11: [{ codigo: '1A40', titulo: 'Gastroenterite ou colite sem especificação de agente infeccioso' }] },
  'constipacao': { cid10: ['K59.0'], cid11: [{ codigo: 'ME05.0', titulo: 'Constipação' }, { codigo: 'DD91.1', titulo: 'Constipação funcional' }] },
  'hemorroidas': { cid10: ['I84.9', 'I84.3'], cid11: [{ codigo: 'DB60', titulo: 'Hemorroidas' }] },
  'fissura-anal': { cid10: ['K60.2'], cid11: [{ codigo: 'DB50.0', titulo: 'Fissura anal' }] },
  'verminoses': { cid10: ['B82.0'], cid11: [{ codigo: '1F90.2', titulo: 'Helmintíase intestinal, não especificada' }] },
  'impetigo': { cid10: ['L01.0'], cid11: [{ codigo: '1B72', titulo: 'Impetigo' }] },
  'herpes-labial': { cid10: ['B00.1'], cid11: [{ codigo: '1F00.01', titulo: 'Herpes simples labial' }] },
  'herpes-zoster': { cid10: ['B02.9'], cid11: [{ codigo: '1E91', titulo: 'Zoster' }] },
  'micoses': { cid10: ['B35.4', 'B35.6', 'B35.3', 'B35.1', 'B36.0'], cid11: [{ codigo: '1F28', titulo: 'Dermatofitose' }, { codigo: '1F2D.0', titulo: 'Pitiríase versicolor' }] },
  'pediculose': { cid10: ['B85.0'], cid11: [{ codigo: '1G00.0', titulo: 'Pediculose da cabeça' }] },
  'assadura': { cid10: ['L22'], cid11: [{ codigo: 'EH40.10', titulo: 'Dermatite irritativa primária da área de fraldas' }] },
  'cefaleia-tensional': { cid10: ['G44.2'], cid11: [{ codigo: '8A81', titulo: 'Cefaleia tensional' }] },
  'lombalgia': { cid10: ['M54.5'], cid11: [{ codigo: 'ME84.2', titulo: 'Dor lombar' }] },
  'vertigem': { cid10: ['H81.1'], cid11: [{ codigo: 'AB31.2', titulo: 'Vertigem posicional paroxística benigna' }] },
  'afta': { cid10: ['K12.0'], cid11: [{ codigo: 'DA01.10', titulo: 'Afta oral ou ulceração semelhante a afta' }] },
  'tercol-calazio': { cid10: ['H00.0', 'H00.1'], cid11: [{ codigo: '9A01.2', titulo: 'Hordéolo' }, { codigo: '9A02.0', titulo: 'Calázio' }] },
  'hemorragia-pos-parto': { cid10: ['O72.1', 'O72.0', 'O72.2'], cid11: [{ codigo: 'JA43', titulo: 'Hemorragia pós-parto' }] },
  'urticaria': { cid10: ['L50.9', 'L50.0'], cid11: [{ codigo: 'EB00.0', titulo: 'Urticária aguda' }, { codigo: 'EB00.1', titulo: 'Urticária crônica' }] },
  'dismenorreia': { cid10: ['N94.4', 'N94.6'], cid11: [{ codigo: 'GA34.3', titulo: 'Dismenorreia' }] },
  'catapora': { cid10: ['B01.9'], cid11: [{ codigo: '1E90', titulo: 'Varicela' }] },
  'mao-pe-boca': { cid10: ['B08.4'], cid11: [{ codigo: '1F05.0', titulo: 'Estomatite vesicular por enterovírus' }] },
  'sapinho': { cid10: ['B37.0'], cid11: [{ codigo: '1F23.0', titulo: 'Candidíase do lábio ou da mucosa oral' }] },
  'dispepsia': { cid10: ['K30'], cid11: [{ codigo: 'DD90.3', titulo: 'Dispepsia funcional' }] },
  'dor-de-dente': { cid10: ['K04.0', 'K04.7', 'K02.9'], cid11: [{ codigo: 'DA09.0', titulo: 'Pulpite' }, { codigo: 'DA09.6', titulo: 'Abscesso periapical' }, { codigo: 'DA08.0', titulo: 'Cárie dentária' }] },
  'doenca-inflamatoria-pelvica': { cid10: ['N73.9', 'N70.9'], cid11: [{ codigo: 'GA05.0', titulo: 'Doença inflamatória pélvica feminina' }] },
  'ulceras-genitais': { cid10: ['A60.0', 'A57', 'A55', 'N76.6'], cid11: [{ codigo: '1A94.0', titulo: 'Infecção por herpes simples da genitália ou do trato urogenital' }, { codigo: '1A90', titulo: 'Cancro mole' }] },
  'mordeduras': { cid10: ['W54.9'], cid11: [{ codigo: 'PA75', titulo: 'Mordedura não intencional por animal' }] },
  'diverticulite': { cid10: ['K57.3', 'K57.8'], cid11: [{ codigo: 'DC80', titulo: 'Diverticulite do intestino grosso' }] },
  'sangramento-uterino': { cid10: ['N92.0', 'N93.8'], cid11: [{ codigo: 'GA20.50', titulo: 'Sangramento menstrual abundante' }] },
  'cefaleia-em-salvas': { cid10: ['G44.0'], cid11: [{ codigo: '8A82', titulo: 'Cefalalgias autonômicas trigeminais' }] },
  'dermatite-atopica': { cid10: ['L20.9'], cid11: [{ codigo: 'EA80', titulo: 'Eczema atópico' }] },
  'acne': { cid10: ['L70.0'], cid11: [{ codigo: 'ED80', titulo: 'Acne' }] },
  'bronquite-aguda': { cid10: ['J20.9'], cid11: [{ codigo: 'CA42', titulo: 'Bronquite aguda' }] },
  'hpb': { cid10: ['N40'], cid11: [{ codigo: 'GA90', titulo: 'Hiperplasia da próstata' }] },
  'incontinencia-urinaria': { cid10: ['N32.8', 'N39.3', 'N39.4'], cid11: [{ codigo: 'GC50.0', titulo: 'Bexiga hiperativa' }, { codigo: 'MF50.20', titulo: 'Incontinência de tensão ("stress")' }] },
  'dor-neuropatica': { cid10: ['G62.9', 'G63.2', 'B02.2', 'G50.0', 'M79.2'], cid11: [{ codigo: '8E43.0', titulo: 'Dor neuropática' }, { codigo: 'MG30.5', titulo: 'Dor neuropática crônica' }] },
  'queixas-gravidez': { cid10: ['O21.9', 'O21.0', 'O26.9'], cid11: [{ codigo: 'JA60', titulo: 'Vômitos excessivos na gravidez' }] },
  'parto-prematuro': { cid10: ['O60.0', 'O47.0'], cid11: [{ codigo: 'JB00.0', titulo: 'Trabalho de parto pré-termo sem parto' }] },
  'abortamento': { cid10: ['O03.9', 'O20.0', 'O03.4', 'O02.1', 'O03.0'], cid11: [{ codigo: 'JA00.0', titulo: 'Aborto espontâneo' }, { codigo: 'JA40.0', titulo: 'Ameaça de aborto' }, { codigo: 'JA03', titulo: 'Aborto retido' }] },
  'gravidez-ectopica': { cid10: ['O00.9', 'O00.1'], cid11: [{ codigo: 'JA01', titulo: 'Gravidez ectópica' }] },
  'contracepcao': { cid10: ['Z30.0'], cid11: [{ codigo: 'QA21', titulo: 'Pessoa em contato com os serviços de saúde para manejo de contracepção' }] },
  'bronquiolite': { cid10: ['J21.9', 'J21.0'], cid11: [{ codigo: 'CA41', titulo: 'Bronquiolite aguda' }] },
  'crupe': { cid10: ['J05.0', 'J04.2'], cid11: [{ codigo: 'CA06.0', titulo: 'Laringite aguda obstrutiva' }] },
  'bolsa-rota': { cid10: ['O42.9', 'O42.0', 'O42.1'], cid11: [{ codigo: 'JA89', titulo: 'Assistência prestada à mãe por ruptura prematura das membranas' }] },
  'endometriose': { cid10: ['N80.9', 'N80.3', 'N80.1'], cid11: [{ codigo: 'GA10', titulo: 'Endometriose' }] },
  'rh-negativo': { cid10: ['O36.0', 'Z29.1'], cid11: [{ codigo: 'JA86.Y', titulo: 'Assistência prestada à mãe por outros problemas fetais especificados' }] },
  'itu-repeticao': { cid10: ['N39.0', 'N30.9'], cid11: [{ codigo: 'GC08', titulo: 'Infecção do trato urinário, localização não especificada' }, { codigo: 'GC00', titulo: 'Cistite' }] },
  'dermatite-seborreica': { cid10: ['L21.9', 'L21.0', 'L21.1'], cid11: [{ codigo: 'EA81', titulo: 'Dermatite seborreica e condições relacionadas' }] },
  'dermatite-contato': { cid10: ['L25.9', 'L23.9', 'L24.9', 'L30.1'], cid11: [{ codigo: 'EK00', titulo: 'Dermatite alérgica de contato' }, { codigo: 'EK02', titulo: 'Dermatites de contato por irritantes' }] },
  'picada-inseto': { cid10: ['L28.2', 'W57.0'], cid11: [{ codigo: 'EK50.0', titulo: 'Reações cutâneas de picadas de insetos' }] },
  'febre-sem-foco': { cid10: ['R50.9'], cid11: [{ codigo: 'MG26', titulo: 'Febre de origem desconhecida ou de outra origem' }] },
  'convulsao-febril': { cid10: ['R56.0'], cid11: [{ codigo: '8A63.0', titulo: 'Crise epiléptica febril' }] },
  'pneumonia-crianca': { cid10: ['J18.9', 'J15.9'], cid11: [{ codigo: 'CA40', titulo: 'Pneumonia' }] },
  'ictericia-neonatal': { cid10: ['P59.9', 'P59.0', 'P55.0'], cid11: [{ codigo: 'KA87', titulo: 'Hiperbilirrubinemia neonatal' }] },
  'corrimento-gestacao': { cid10: ['O23.5', 'N76.0', 'B37.3'], cid11: [{ codigo: 'JA62.4', titulo: 'Infecções do trato genital na gravidez' }] },
  'mastite': { cid10: ['O91.2', 'O91.1'], cid11: [{ codigo: 'JB45', titulo: 'Infecções mamárias associadas ao parto' }] },
  'climaterio': { cid10: ['N95.1', 'N95.2'], cid11: [{ codigo: 'GA30.00', titulo: 'Estados da menopausa ou climatério feminino' }] },
  'sop': { cid10: ['E28.2'], cid11: [{ codigo: '5A80.1', titulo: 'Síndrome dos ovários policísticos' }] },
  'itu-crianca': { cid10: ['N39.0'], cid11: [{ codigo: 'GC08', titulo: 'Infecção do trato urinário, localização não especificada' }] },
  'asma-crianca': { cid10: ['J45.9', 'J46'], cid11: [{ codigo: 'CA23.30', titulo: 'Asma não especificada com exacerbação' }] },
  'alimentacao-bebe': { cid10: ['Z00.1', 'Z71.3'], cid11: [{ codigo: 'QA00.1', titulo: 'Exame de rotina de saúde da criança' }, { codigo: 'QA10', titulo: 'Contato com os serviços de saúde para aconselhamento ou supervisão dietéticos' }] },
  'furunculo-abscesso': { cid10: ['L02.9', 'L02.0'], cid11: [{ codigo: '1B75.0', titulo: 'Furúnculo' }, { codigo: '1B75.2', titulo: 'Furunculose' }] },
  'doenca-falciforme': { cid10: ['D57.0', 'D57.1'], cid11: [{ codigo: '3A51.2', titulo: 'Doença falciforme com crise' }, { codigo: '3A51.1', titulo: 'Doença falciforme sem crise' }] },
  'artrose': { cid10: ['M17.9', 'M16.9', 'M19.9'], cid11: [{ codigo: 'FA01', titulo: 'Osteoartrite do joelho' }, { codigo: 'FA00', titulo: 'Osteoartrite do quadril' }] },
  'fibromialgia': { cid10: ['M79.7'], cid11: [{ codigo: 'MG30.01', titulo: 'Dor difusa crônica' }] },
  'intestino-irritavel': { cid10: ['K58.9', 'K58.0'], cid11: [{ codigo: 'DD91.0', titulo: 'Síndrome do intestino irritável' }] },
  'batida-cabeca': { cid10: ['S06.0', 'S09.9'], cid11: [{ codigo: 'NA07.0', titulo: 'Concussão' }, { codigo: 'NA07.Z', titulo: 'Lesão intracraniana, não especificada' }] },
  'queimadura': { cid10: ['T30.0', 'T31', 'T29.0'], cid11: [{ codigo: 'NE11', titulo: 'Queimadura de região do corpo não especificada' }, { codigo: 'NE10', titulo: 'Queimaduras de múltiplas regiões do corpo' }] },
  'corte': { cid10: ['T14.1', 'S61.9', 'S01.9'], cid11: [{ codigo: 'ND56.1', titulo: 'Ferimento aberto de região não especificada do corpo' }] },
  'hernia': { cid10: ['K40.9', 'K41.9', 'K42.9', 'K40.3'], cid11: [{ codigo: 'DD51', titulo: 'Hérnia inguinal' }, { codigo: 'DD53', titulo: 'Hérnia umbilical' }] },
  'obstrucao-intestinal': { cid10: ['K56.6', 'K56.5', 'K56.2'], cid11: [{ codigo: 'DA91.Z', titulo: 'Obstrução do intestino delgado, não especificada' }, { codigo: 'DB30.Z', titulo: 'Obstrução do intestino grosso, não especificada' }] },
  'artrite-reumatoide': { cid10: ['M06.9', 'M05.9', 'M06.0'], cid11: [{ codigo: 'FA20.Z', titulo: 'Artrite reumatoide com sorologia não especificada' }, { codigo: 'FA20.0', titulo: 'Artrite reumatoide soropositiva' }] },
  'lupus': { cid10: ['M32.9', 'M32.1'], cid11: [{ codigo: '4A40.0Z', titulo: 'Lúpus eritematoso sistêmico, não especificado' }] },
  'anemia-crianca': { cid10: ['D50.9', 'D50.8'], cid11: [{ codigo: '3A00.Z', titulo: 'Anemia por deficiência de ferro, não especificada' }] },
  'entorse-tornozelo': { cid10: ['S93.4'], cid11: [{ codigo: 'ND14.7Z', titulo: 'Distensão ou entorse do tornozelo, não especificada' }] },
  'joelho-trauma': { cid10: ['S83.6', 'S83.5', 'S83.2'], cid11: [{ codigo: 'NC93.Z', titulo: 'Luxação ou distensão ou entorse das articulações ou ligamentos do joelho, não especificadas' }, { codigo: 'NC93.3Z', titulo: 'Rompimento do menisco, atual, não especificado' }] },
  'dor-ombro': { cid10: ['M75.1', 'M75.5', 'M75.0'], cid11: [{ codigo: 'FB53.1', titulo: 'Síndrome do manguito rotador' }, { codigo: 'FB53.0', titulo: 'Capsulite adesiva do ombro' }] },
  'epicondilite': { cid10: ['M77.1', 'M77.0'], cid11: [{ codigo: 'FB55.1', titulo: 'Epicondilite lateral do cotovelo' }, { codigo: 'FB55.0', titulo: 'Epicondilite medial do cotovelo' }] },
  'tunel-carpo': { cid10: ['G56.0'], cid11: [{ codigo: '8C10.0', titulo: 'Síndrome do túnel do carpo' }] },
  'fascite-plantar': { cid10: ['M72.2'], cid11: [{ codigo: 'FB40.1', titulo: 'Fasciíte plantar' }] },
  'fratura-punho': { cid10: ['S52.5', 'S62.0'], cid11: [{ codigo: 'NC32.5', titulo: 'Fratura da extremidade distal do rádio' }, { codigo: 'NC53.0', titulo: 'Fratura do osso escafoide da mão' }] },
  'fratura-quadril': { cid10: ['S72.0', 'S72.1'], cid11: [{ codigo: 'NC72.2Z', titulo: 'Fratura do colo do fêmur não especificada' }, { codigo: 'NC72.31', titulo: 'Fratura pertrocantérica do fêmur' }] },
  'olho-vermelho-grave': { cid10: ['H40.2', 'H20.0', 'H16.9', 'H11.3'], cid11: [{ codigo: '9C61.14', titulo: 'Fechamento angular agudo com bloqueio pupilar' }, { codigo: '9A96.Z', titulo: 'Uveíte anterior, não especificada' }, { codigo: '9A71', titulo: 'Ceratite infecciosa' }] },
  'olho-arranhado': { cid10: ['S05.0', 'T15.0', 'T15.1', 'T26.6'], cid11: [{ codigo: 'NA06.4', titulo: 'Lesão da conjuntiva ou abrasão da córnea sem menção de corpo estranho' }, { codigo: 'ND70.0', titulo: 'Corpo estranho na córnea' }, { codigo: 'NE00', titulo: 'Queimadura de olho ou anexos oculares' }] },
  'paralisia-facial': { cid10: ['G51.0', 'B02.2'], cid11: [{ codigo: '8B88.0', titulo: 'Paralisia de Bell' }] },
  'surdez-subita': { cid10: ['H91.2'], cid11: [{ codigo: 'AB55', titulo: 'Perda de audição súbita idiopática' }] },
  'abscesso-amigdala': { cid10: ['J36'], cid11: [{ codigo: 'CA0K.1', titulo: 'Abscesso periamigdaliano' }] },
  'corpo-estranho': { cid10: ['T16', 'T17.1', 'T18.1', 'T17.9'], cid11: [{ codigo: 'ND71', titulo: 'Corpo estranho na orelha' }, { codigo: 'ND72.1', titulo: 'Corpo estranho na narina' }, { codigo: 'ND73.1', titulo: 'Corpo estranho no esôfago' }] },
  'psoriase': { cid10: ['L40.0', 'L40.4', 'L40.9'], cid11: [{ codigo: 'EA90.0', titulo: 'Psoríase em placas' }, { codigo: 'EA90.1', titulo: 'Psoríase gutata' }] },
  'vitiligo': { cid10: ['L80'], cid11: [{ codigo: 'ED63.0', titulo: 'Vitiligo' }] },
  'cancer-pele': { cid10: ['C43.9', 'C44.9', 'L57.0'], cid11: [{ codigo: '2C30', titulo: 'Melanoma cutâneo' }, { codigo: '2C32', titulo: 'Carcinoma basocelular de pele' }, { codigo: '2C31', titulo: 'Carcinoma de células escamosas da pele' }] },
  'queda-cabelo': { cid10: ['L65.0', 'L64.9', 'L63.9'], cid11: [{ codigo: 'ED70.3', titulo: 'Eflúvio telógeno' }, { codigo: 'ED70.0', titulo: 'Alopecia de padrão masculino' }, { codigo: 'ED70.1', titulo: 'Alopecia de padrão feminino' }, { codigo: 'ED70.2', titulo: 'Alopecia areata' }] },
  'verruga-molusco': { cid10: ['B07', 'B08.1'], cid11: [{ codigo: '1E80', titulo: 'Verruga comum' }, { codigo: '1E76', titulo: 'Molusco contagioso' }] },
  'reacao-remedio-pele': { cid10: ['L27.0', 'L51.1', 'L51.2'], cid11: [{ codigo: 'EH60', titulo: 'Erupção exantemática por droga' }, { codigo: 'EH63', titulo: 'Síndrome de Stevens-Johnson ou necrólise epidérmica tóxica devida a droga' }, { codigo: 'EH65', titulo: 'Síndrome DRESS' }] },
  'parada-cardiaca': { cid10: ['I46.9', 'I46.0', 'I49.0'], cid11: [{ codigo: 'MC82.Z', titulo: 'Parada cardíaca, não especificada' }, { codigo: 'MC82.0', titulo: 'Parada cardíaca com taquicardia e fibrilação ventricular' }, { codigo: 'MC82.2', titulo: 'Parada cardíaca em assistolia' }] },
  'choque': { cid10: ['R57.9', 'R57.0', 'R57.1'], cid11: [{ codigo: 'MG40.Z', titulo: 'Choque, não especificado' }, { codigo: 'MG40.0', titulo: 'Choque cardiogênico' }, { codigo: 'MG40.1', titulo: 'Choque hipovolêmico' }] },
}

/** CID-11 de uma doença do app a partir de um código CID-10 (para mostrar os dois juntos). */
export function cid11PorCid10(codigo10: string): CodigoCid[] {
  const r: CodigoCid[] = []
  for (const c of Object.values(CID_CONDICOES)) if (c.cid10.includes(codigo10)) r.push(...c.cid11)
  return r.filter((x, i, a) => a.findIndex((y) => y.codigo === x.codigo) === i)
}
