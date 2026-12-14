// ATENÇÃO: conteúdo de exemplo para o MVP. Todo item precisa de revisão médica
// antes de uso clínico real. Cada item aponta para uma referência em referencias.json.

export type Periodo = 'manha' | 'tarde' | 'noite'

export type Medicamento = {
  id: string
  nome: string
  categoria: string
  quantidade: string
  posologia: string
  periodos: Periodo[]
  comprimidos: number
  continuo: boolean
  /** Forma da unidade nos pictogramas (padrão: comprimido). */
  unidade?: 'comprimido' | 'cápsula' | 'jato' | 'sachê' | 'inalação'
  /** Uso "se precisar" (dor, febre, falta de ar). */
  seNecessario?: boolean
  /** Intervalo entre doses, em horas (pictograma do relógio). */
  intervaloHoras?: number
  /** Duração do tratamento, em dias (pictograma do calendário). */
  dias?: number
  porque: {
    classe: string
    doseUsual: string
    atencao: string
  }
  referencia: string
}

export const medicamentos: Medicamento[] = [
  {
    id: 'losartana-50',
    nome: 'Losartana 50 mg',
    categoria: 'Hipertensão',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido pela manhã, todos os dias (uso contínuo).',
    periodos: ['manha'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Bloqueador do receptor de angiotensina (BRA).',
      doseUsual: '50 a 100 mg/dia, em 1 ou 2 tomadas.',
      atencao: 'Contraindicada na gestação. Dosar potássio e creatinina após iniciar.',
    },
    referencia: 'sbc-ha-2025',
  },
  {
    id: 'hctz-25',
    nome: 'Hidroclorotiazida 25 mg',
    categoria: 'Hipertensão',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido pela manhã, todos os dias (uso contínuo).',
    periodos: ['manha'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Diurético tiazídico.',
      doseUsual: '12,5 a 25 mg/dia, 1 tomada.',
      atencao: 'Pode reduzir potássio e sódio e elevar ácido úrico.',
    },
    referencia: 'sbc-ha-2025',
  },
  {
    id: 'anlodipino-5',
    nome: 'Anlodipino 5 mg',
    categoria: 'Hipertensão',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido à noite, todos os dias (uso contínuo).',
    periodos: ['noite'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Bloqueador dos canais de cálcio di-hidropiridínico.',
      doseUsual: '5 a 10 mg/dia, 1 tomada.',
      atencao: 'Edema de membros inferiores é efeito comum e dose-dependente.',
    },
    referencia: 'sbc-ha-2025',
  },
  {
    id: 'enalapril-10',
    nome: 'Enalapril 10 mg',
    categoria: 'Hipertensão',
    quantidade: '60 comp/mês',
    posologia: 'Tomar 1 comprimido de manhã e 1 à noite, todos os dias (uso contínuo).',
    periodos: ['manha', 'noite'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Inibidor da ECA (IECA).',
      doseUsual: '10 a 40 mg/dia, em 1 ou 2 tomadas.',
      atencao: 'Contraindicado na gestação. Tosse seca é efeito comum. Não associar a BRA.',
    },
    referencia: 'sbc-ha-2025',
  },
  {
    id: 'metformina-850',
    nome: 'Metformina 850 mg',
    categoria: 'Diabetes',
    quantidade: '60 comp/mês',
    posologia: 'Tomar 1 comprimido no café da manhã e 1 no jantar, junto com a comida, todos os dias (uso contínuo).',
    periodos: ['manha', 'noite'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Biguanida. Tratamento inicial de escolha no DM2.',
      doseUsual: 'Iniciar com dose baixa e subir aos poucos; no SUS, até 2 g/dia (comprimidos de 500 e 850 mg).',
      atencao: 'Tomar com as refeições reduz náusea e diarreia. Ajustar ou suspender conforme a função renal (ver bula).',
    },
    referencia: 'sbd-dm2-sus',
  },
  {
    id: 'metformina-500',
    nome: 'Metformina 500 mg',
    categoria: 'Diabetes',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido no jantar, junto com a comida, todos os dias (uso contínuo).',
    periodos: ['noite'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Biguanida. Dose inicial para melhorar a tolerância.',
      doseUsual: 'Aumentar aos poucos conforme a tolerância; no SUS, até 2 g/dia.',
      atencao: 'Tomar com a refeição. Ajustar ou suspender conforme a função renal (ver bula).',
    },
    referencia: 'sbd-dm2-sus',
  },
  // ---------- Dor e febre (adulto) ----------
  {
    id: 'paracetamol-750',
    nome: 'Paracetamol 750 mg',
    categoria: 'Analgésicos e antitérmicos',
    quantidade: '20 comprimidos',
    posologia: 'Tomar 1 comprimido de 6 em 6 horas, se dor ou febre. Não passar de 5 comprimidos por dia.',
    periodos: [],
    comprimidos: 1,
    continuo: false,
    seNecessario: true,
    intervaloHoras: 6,
    porque: {
      classe: 'Analgésico e antitérmico.',
      doseUsual: 'Adultos e maiores de 12 anos: 500 a 1.000 mg por dose, a cada 4 a 6 horas; máximo 4 g em 24 horas.',
      atencao: 'Não somar com outros remédios que tenham paracetamol (antigripais). Cuidado com álcool e doença do fígado.',
    },
    referencia: 'bula-paracetamol',
  },
  {
    id: 'paracetamol-500',
    nome: 'Paracetamol 500 mg',
    categoria: 'Analgésicos e antitérmicos',
    quantidade: '20 comprimidos',
    posologia: 'Tomar 1 a 2 comprimidos de 6 em 6 horas, se dor ou febre. Não passar de 8 comprimidos por dia.',
    periodos: [],
    comprimidos: 2,
    continuo: false,
    seNecessario: true,
    intervaloHoras: 6,
    porque: {
      classe: 'Analgésico e antitérmico.',
      doseUsual: 'Adultos e maiores de 12 anos: 500 a 1.000 mg por dose, a cada 4 a 6 horas; máximo 4 g em 24 horas.',
      atencao: 'Não somar com outros remédios que tenham paracetamol (antigripais). Cuidado com álcool e doença do fígado.',
    },
    referencia: 'bula-paracetamol',
  },
  {
    id: 'dipirona-500',
    nome: 'Dipirona 500 mg',
    categoria: 'Analgésicos e antitérmicos',
    quantidade: '20 comprimidos',
    posologia: 'Tomar 1 a 2 comprimidos de 6 em 6 horas, se dor ou febre. Não passar de 4 vezes por dia.',
    periodos: [],
    comprimidos: 2,
    continuo: false,
    seNecessario: true,
    intervaloHoras: 6,
    porque: {
      classe: 'Analgésico e antitérmico.',
      doseUsual: 'Adultos e maiores de 15 anos: 1 a 2 comprimidos de 500 mg até 4 vezes ao dia.',
      atencao: 'Pode baixar a pressão. Suspender e procurar atendimento se surgir febre com dor de garganta, feridas na boca ou manchas na pele.',
    },
    referencia: 'bula-dipirona',
  },
  {
    id: 'dipirona-1g',
    nome: 'Dipirona 1 g',
    categoria: 'Analgésicos e antitérmicos',
    quantidade: '10 comprimidos',
    posologia: 'Tomar 1 comprimido de 6 em 6 horas, se dor ou febre. Não passar de 4 vezes por dia.',
    periodos: [],
    comprimidos: 1,
    continuo: false,
    seNecessario: true,
    intervaloHoras: 6,
    porque: {
      classe: 'Analgésico e antitérmico.',
      doseUsual: 'Adultos e maiores de 15 anos: ½ a 1 comprimido de 1 g até 4 vezes ao dia.',
      atencao: 'Pode baixar a pressão. Suspender e procurar atendimento se surgir febre com dor de garganta, feridas na boca ou manchas na pele.',
    },
    referencia: 'bula-dipirona',
  },
  // ---------- Colesterol ----------
  {
    id: 'sinvastatina-40',
    nome: 'Sinvastatina 40 mg',
    categoria: 'Colesterol',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido à noite, todos os dias (uso contínuo).',
    periodos: ['noite'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Estatina de moderada intensidade (reduz o LDL em 30–50%).',
      doseUsual: 'Sinvastatina 20–40 mg/dia é moderada intensidade.',
      atencao: 'Dor muscular forte ou urina escura: suspender e avisar. Verificar interações (ex.: alguns antifúngicos e macrolídeos).',
    },
    referencia: 'sbc-dislipidemia',
  },
  {
    id: 'atorvastatina-40',
    nome: 'Atorvastatina 40 mg',
    categoria: 'Colesterol',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido por dia, sempre no mesmo horário (uso contínuo).',
    periodos: ['noite'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Estatina de alta intensidade (reduz o LDL em 50% ou mais).',
      doseUsual: 'Atorvastatina 40–80 mg/dia é alta intensidade; 10–20 mg é moderada.',
      atencao: 'Dor muscular forte ou urina escura: suspender e avisar.',
    },
    referencia: 'sbc-dislipidemia',
  },
  // ---------- Diabetes (sulfonilureias) ----------
  {
    id: 'gliclazida-mr-30',
    nome: 'Gliclazida MR 30 mg',
    categoria: 'Diabetes',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido no café da manhã, todos os dias (uso contínuo). Não partir nem mastigar.',
    periodos: ['manha'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Sulfonilureia de liberação modificada (preferida pela SBD entre as sulfonilureias).',
      doseUsual: '30 a 120 mg/dia, em tomada única no café da manhã.',
      atencao: 'Risco de hipoglicemia: não pular refeições. Ensinar a regra dos 15.',
    },
    referencia: 'sbd-dm2-sus',
  },
  {
    id: 'glibenclamida-5',
    nome: 'Glibenclamida 5 mg',
    categoria: 'Diabetes',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido antes do café da manhã, todos os dias (uso contínuo).',
    periodos: ['manha'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Sulfonilureia.',
      doseUsual: '2,5 a 20 mg/dia.',
      atencao: 'Maior risco de hipoglicemia que a gliclazida, sobretudo em idosos e na doença renal. Ensinar a regra dos 15.',
    },
    referencia: 'sbd-dm2-sus',
  },
  // ---------- Asma ----------
  {
    id: 'salbutamol-100',
    nome: 'Salbutamol 100 mcg spray',
    categoria: 'Asma',
    quantidade: '1 frasco',
    posologia: 'Se falta de ar ou chiado: 4 jatos com espaçador. Pode repetir a cada 20 minutos na primeira hora. Se não melhorar, procurar atendimento.',
    periodos: [],
    comprimidos: 4,
    continuo: false,
    unidade: 'jato',
    seNecessario: true,
    porque: {
      classe: 'Broncodilatador de curta ação (SABA), para alívio.',
      doseUsual: 'Na crise leve a moderada: 4 a 10 jatos de 100 mcg a cada 20 minutos na 1ª hora, com espaçador.',
      atencao: 'Precisar dele muitas vezes por semana indica asma mal controlada: rever o tratamento de manutenção.',
    },
    referencia: 'pcdt-asma-2026',
  },
  {
    id: 'budesonida-formoterol-6-200',
    nome: 'Budesonida + formoterol 6/200 mcg',
    categoria: 'Asma',
    quantidade: '1 inalador',
    posologia: 'Fazer 1 inalação se falta de ar ou chiado. Não passar de 12 inalações por dia.',
    periodos: [],
    comprimidos: 1,
    continuo: false,
    unidade: 'inalação',
    seNecessario: true,
    porque: {
      classe: 'Corticoide inalatório + broncodilatador de ação rápida e longa (formoterol).',
      doseUsual: 'Etapas 1–2: 1 inalação se necessário. Etapa 3: 1 inalação 1–2x/dia + 1 se necessário. Máximo 12 inalações/dia.',
      atencao: 'Enxaguar a boca após o uso. Na manutenção, ajustar a etapa conforme o controle.',
    },
    referencia: 'pcdt-asma-2026',
  },
  // ---------- Cistite não complicada (mulher) ----------
  {
    id: 'fosfomicina-3g',
    nome: 'Fosfomicina 3 g sachê',
    categoria: 'Cistite não complicada (mulher)',
    quantidade: '1 sachê',
    posologia: 'Dissolver 1 sachê em meio copo de água e tomar de uma vez, à noite, de bexiga vazia. Dose única.',
    periodos: ['noite'],
    comprimidos: 1,
    continuo: false,
    unidade: 'sachê',
    dias: 1,
    porque: {
      classe: 'Antibiótico em dose única para cistite não complicada.',
      doseUsual: '3 g em dose única.',
      atencao: 'Só para cistite não complicada em mulher não gestante. Febre, dor lombar ou sintomas que não melhoram: reavaliar (pielonefrite).',
    },
    referencia: 'febrasgo-itu',
  },
  {
    id: 'nitrofurantoina-100',
    nome: 'Nitrofurantoína 100 mg',
    categoria: 'Cistite não complicada (mulher)',
    quantidade: '28 cápsulas',
    posologia: 'Tomar 1 cápsula de 6 em 6 horas, por 7 dias, junto com a comida.',
    periodos: [],
    comprimidos: 1,
    continuo: false,
    unidade: 'cápsula',
    intervaloHoras: 6,
    dias: 7,
    porque: {
      classe: 'Antibiótico urinário.',
      doseUsual: '100 mg, 4 vezes ao dia, por 7 dias.',
      atencao: 'Só para cistite não complicada. Evitar na função renal reduzida (ver bula). A urina pode ficar mais escura.',
    },
    referencia: 'febrasgo-itu',
  },
]

/** Sistemas e condições, na ordem em que aparecem no catálogo. */
export const SISTEMAS: { id: string; nome: string; condicoes: string[] }[] = [
  { id: 'dor', nome: 'Dor e febre', condicoes: ['Analgésicos e antitérmicos'] },
  { id: 'cardio', nome: 'Cardiovascular', condicoes: ['Hipertensão', 'Colesterol'] },
  { id: 'endocrino', nome: 'Endocrinologia', condicoes: ['Diabetes'] },
  { id: 'respiratorio', nome: 'Respiratório', condicoes: ['Asma'] },
  { id: 'infeccoes', nome: 'Infecções', condicoes: ['Cistite não complicada (mulher)'] },
]

/** Princípio ativo (para o verificador achar duplicidade entre apresentações). */
export const principioAtivo = (m: Medicamento) => m.nome.split(/ \d/)[0].replace(/ MR$/, '').trim().toLowerCase()

export type ItemEnfermaria = { item: string; grupo: string; referencia?: string }

export const prescricaoEnfermariaExemplo: { titulo: string; itens: ItemEnfermaria[] } = {
  titulo: 'Exemplo: pneumonia comunitária, internação em enfermaria',
  itens: [
    { item: 'Dieta branda via oral', grupo: 'Dieta' },
    { item: 'Ceftriaxona 2 g EV 1x/dia', grupo: 'Antibiótico', referencia: 'sbpt-pac-2018' },
    { item: 'Azitromicina 500 mg VO 1x/dia', grupo: 'Antibiótico', referencia: 'sbpt-pac-2018' },
    { item: 'Enoxaparina 40 mg SC 1x/dia', grupo: 'Profilaxia de TEV', referencia: 'sbacv-tev' },
    { item: 'Dipirona 1 g EV 6/6h se dor ou febre', grupo: 'Sintomático' },
    { item: 'Sinais vitais e saturação 6/6h', grupo: 'Cuidados de enfermagem' },
  ],
}
