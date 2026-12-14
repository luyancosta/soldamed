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
]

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
