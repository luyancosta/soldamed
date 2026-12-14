// ATENÇÃO: conteúdo de exemplo para o MVP. Todo item precisa de revisão médica
// antes de uso clínico real. Cada item aponta para uma referência em referencias.json.

export type Periodo = 'manha' | 'tarde' | 'noite'

export type Medicamento = {
  id: string
  nome: string
  categoria: string
  /** Outras condições do catálogo em que o mesmo remédio aparece. */
  outras?: string[]
  quantidade: string
  posologia: string
  periodos: Periodo[]
  comprimidos: number
  continuo: boolean
  /** Forma da unidade nos pictogramas (padrão: comprimido). */
  unidade?: 'comprimido' | 'cápsula' | 'jato' | 'sachê' | 'inalação' | 'unidade de insulina'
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
    outras: ['Doença renal crônica'],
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
    outras: ['Doença renal crônica'],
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
      doseUsual: 'Começar com 500 ou 850 mg 1x/dia e subir após 5–7 dias; máximo 2.550 mg/dia (850 mg 3x/dia).',
      atencao: 'Tomar com as refeições reduz náusea e diarreia. TFG 30–45: no máximo 1 g/dia; TFG <30: suspender. Suspender na internação, sepse ou contraste.',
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
      doseUsual: 'Começar com 500 mg 1x/dia e subir após 5–7 dias conforme a tolerância; máximo 2.550 mg/dia. Há metformina XR 500 mg na Farmácia Popular se houver intolerância.',
      atencao: 'Tomar com a refeição. TFG 30–45: no máximo 1 g/dia; TFG <30: suspender.',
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
      atencao: 'Maior risco de hipoglicemia que a gliclazida. Não recomendada a partir de 60 anos; contraindicada se TFG <30. Ensinar a regra dos 15.',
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
  // ---------- Insuficiência cardíaca (ICFEr: quatro pilares) ----------
  {
    id: 'carvedilol-3125',
    nome: 'Carvedilol 3,125 mg',
    categoria: 'Insuficiência cardíaca',
    quantidade: '60 comp/mês',
    posologia: 'Tomar 1 comprimido de manhã e 1 à noite, todos os dias (uso contínuo). Não parar por conta própria.',
    periodos: ['manha', 'noite'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Betabloqueador (um dos quatro pilares da ICFEr).',
      doseUsual: 'Início 3,125 mg 2x/dia; aumentar aos poucos, se tolerado, até o alvo de 50 mg 2x/dia (alvos em até 8 semanas).',
      atencao: 'Começar com o paciente compensado (sem congestão importante). Tontura, FC <50 ou piora da falta de ar: reavaliar.',
    },
    referencia: 'sbc-ic-2026',
  },
  {
    id: 'espironolactona-25',
    nome: 'Espironolactona 25 mg',
    categoria: 'Insuficiência cardíaca',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido pela manhã, todos os dias (uso contínuo).',
    periodos: ['manha'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Antagonista mineralocorticoide (pilar da ICFEr; também na ICFEp sintomática).',
      doseUsual: 'Início 25 mg/dia; alvo 25–50 mg/dia.',
      atencao: 'Pedir potássio e creatinina antes e após iniciar. Na ICFEp, usar se TFG >25 e K <5,0. Evitar suplemento de potássio junto.',
    },
    referencia: 'sbc-ic-2026',
  },
  {
    id: 'dapagliflozina-10',
    nome: 'Dapagliflozina 10 mg',
    categoria: 'Insuficiência cardíaca',
    outras: ['Diabetes', 'Doença renal crônica'],
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido pela manhã, todos os dias (uso contínuo).',
    periodos: ['manha'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Inibidor de SGLT2 (pilar da ICFEr e ICFEp; protege o rim na DRC).',
      doseUsual: '10 mg 1x/dia (dose inicial = dose-alvo). Não iniciar se TFG <25. No SUS: IC, DRC (TFG 25–75 com IECA/BRA) e DM2 com DCV ou alto risco (ver PCDT).',
      atencao: 'Orientar higiene íntima (infecção genital). Suspender em jejum prolongado, cirurgia ou doença aguda grave (risco de cetoacidose).',
    },
    referencia: 'sbc-ic-2026',
  },
  {
    id: 'sacubitril-valsartana-50',
    nome: 'Sacubitril-valsartana 50 mg (24/26 mg)',
    categoria: 'Insuficiência cardíaca',
    quantidade: '60 comp/mês',
    posologia: 'Tomar 1 comprimido de manhã e 1 à noite, todos os dias (uso contínuo).',
    periodos: ['manha', 'noite'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Inibidor da neprilisina e do receptor de angiotensina (INRA).',
      doseUsual: 'Início 50 mg (24/26) 2x/dia; alvo 200 mg (97/103) 2x/dia.',
      atencao: 'Indicado para quem segue sintomático com IECA/BRA. Suspender o IECA 36 horas antes da 1ª dose. Não associar a IECA nem a BRA.',
    },
    referencia: 'sbc-ic-2026',
  },
  {
    id: 'metoprolol-succinato-25',
    nome: 'Succinato de metoprolol 25 mg',
    categoria: 'Insuficiência cardíaca',
    outras: ['Fibrilação atrial'],
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido por dia, sempre no mesmo horário (uso contínuo). Não partir nem mastigar.',
    periodos: ['manha'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Betabloqueador de liberação prolongada (ICFEr; controle de frequência na FA).',
      doseUsual: 'IC: início 25 mg/dia, alvo 200 mg/dia. FA: 50–400 mg/dia (succinato), buscando FC <80 bpm.',
      atencao: 'Não parar de repente. FC <50, tontura ou desmaio: reavaliar.',
    },
    referencia: 'sbc-ic-2026',
  },
  // ---------- Fibrilação atrial (anticoagulação) ----------
  {
    id: 'apixabana-5',
    nome: 'Apixabana 5 mg',
    categoria: 'Fibrilação atrial',
    quantidade: '60 comp/mês',
    posologia: 'Tomar 1 comprimido de manhã e 1 à noite, a cada 12 horas, todos os dias (uso contínuo). Não pular doses.',
    periodos: ['manha', 'noite'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Anticoagulante oral direto (inibidor do fator Xa).',
      doseUsual: '5 mg 2x/dia; 2,5 mg 2x/dia se 2 de 3: idade ≥80 anos, peso ≤60 kg, creatinina ≥1,5 mg/dL.',
      atencao: 'Anticoagular se CHA2DS2-VA ≥2 (1: individualizar). Avaliar sangramento, função renal e interações. Avisar antes de procedimentos.',
    },
    referencia: 'sbc-fa-2025',
  },
  {
    id: 'rivaroxabana-20',
    nome: 'Rivaroxabana 20 mg',
    categoria: 'Fibrilação atrial',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido por dia, sempre no mesmo horário (uso contínuo). Não pular doses.',
    periodos: ['noite'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Anticoagulante oral direto (inibidor do fator Xa).',
      doseUsual: '20 mg 1x/dia; 15 mg 1x/dia se clearance de creatinina 15–49 mL/min.',
      atencao: 'Anticoagular se CHA2DS2-VA ≥2 (1: individualizar). Conferir função renal ao menos 1x/ano. Sangramento: procurar atendimento.',
    },
    referencia: 'sbc-fa-2025',
  },
  // ---------- Diabetes (insulina) ----------
  {
    id: 'insulina-nph-10',
    nome: 'Insulina NPH 100 UI/mL',
    categoria: 'Diabetes',
    quantidade: '1 frasco ou caneta',
    posologia: 'Aplicar 10 unidades na barriga ou na coxa às 22 h, todos os dias. Medir a glicemia em jejum e trazer as anotações.',
    periodos: ['noite'],
    comprimidos: 10,
    continuo: true,
    unidade: 'unidade de insulina',
    porque: {
      classe: 'Insulina basal humana (início da insulinização no DM2).',
      doseUsual: 'Início 10 U ou 0,1–0,2 U/kg perto das 22 h, mantendo a metformina. Aumentar 2 U a cada 3 dias até a glicemia de jejum ficar entre 80 e 130 mg/dL. Jejum <70 ou hipoglicemia à noite: reduzir 2–4 U. Dose basal máxima ~0,5 U/kg/dia.',
      atencao: 'Ensinar técnica de aplicação, rodízio de locais e a regra dos 15 para hipoglicemia. Pode reduzir a sulfonilureia da noite.',
    },
    referencia: 'pcdt-dm2-2026',
  },
  // ---------- Tireoide ----------
  {
    id: 'levotiroxina-50',
    nome: 'Levotiroxina 50 mcg',
    categoria: 'Tireoide',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido em jejum, só com água, 1 hora antes do café da manhã, todos os dias (uso contínuo). Usar sempre a mesma marca.',
    periodos: ['manha'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Hormônio tireoidiano (reposição no hipotireoidismo).',
      doseUsual: 'Dose plena em adulto jovem ~1,2–1,7 mcg/kg/dia; idosos e cardiopatas começam baixo (ex.: 25–50 mcg) e sobem devagar. Dosar TSH 6–8 semanas após cada ajuste.',
      atencao: 'Não tomar junto com cálcio, ferro ou antiácidos (separar horas). Palpitação ou dor no peito ao aumentar: reavaliar.',
    },
    referencia: 'amb-hipotireoidismo',
  },
  {
    id: 'metimazol-10',
    nome: 'Metimazol 10 mg',
    categoria: 'Tireoide',
    quantidade: '30 comp/mês',
    posologia: 'Tomar 1 comprimido por dia, sempre no mesmo horário.',
    periodos: ['manha'],
    comprimidos: 1,
    continuo: true,
    porque: {
      classe: 'Antitireoidiano (doença de Graves e bócio tóxico).',
      doseUsual: '10 mg/dia nos casos leves; 20–30 mg/dia nos mais graves, reduzindo para a menor dose que mantenha o paciente eutireoideo.',
      atencao: 'Febre ou dor de garganta: suspender e pedir hemograma na hora (agranulocitose). No 1º trimestre da gestação, preferir propiltiouracil.',
    },
    referencia: 'sbem-hipertireoidismo-2013',
  },
]

/** Sistemas e condições, na ordem em que aparecem no catálogo. */
export const SISTEMAS: { id: string; nome: string; condicoes: string[] }[] = [
  { id: 'dor', nome: 'Dor e febre', condicoes: ['Analgésicos e antitérmicos'] },
  { id: 'cardio', nome: 'Cardiovascular', condicoes: ['Hipertensão', 'Insuficiência cardíaca', 'Fibrilação atrial', 'Colesterol'] },
  { id: 'endocrino', nome: 'Endocrinologia', condicoes: ['Diabetes', 'Tireoide'] },
  { id: 'nefro', nome: 'Rins', condicoes: ['Doença renal crônica'] },
  { id: 'respiratorio', nome: 'Respiratório', condicoes: ['Asma'] },
  { id: 'infeccoes', nome: 'Infecções', condicoes: ['Cistite não complicada (mulher)'] },
]

/** O medicamento aparece nesta condição do catálogo? */
export const daCondicao = (m: Medicamento, c: string) => m.categoria === c || !!m.outras?.includes(c)

/** Princípio ativo (para o verificador achar duplicidade entre apresentações). */
export const principioAtivo = (m: Medicamento) => m.nome.split(/ \d/)[0].replace(/ MR$/, '').trim().toLowerCase()

export type ItemEnfermaria = { item: string; grupo: string; referencia?: string }

export type ModeloEnfermaria = { id: string; nome: string; titulo: string; itens: ItemEnfermaria[] }

export const prescricaoEnfermariaExemplo: ModeloEnfermaria = {
  id: 'pac',
  nome: 'Pneumonia',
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

export const modelosEnfermaria: ModeloEnfermaria[] = [
  prescricaoEnfermariaExemplo,
  {
    id: 'icd',
    nome: 'IC descompensada',
    titulo: 'Exemplo: insuficiência cardíaca descompensada com congestão (quente e úmido)',
    itens: [
      { item: 'Dieta hipossódica; restrição hídrica de 2 L/24 h', grupo: 'Dieta', referencia: 'sbc-ic-2026' },
      { item: 'Furosemida EV em bólus: 20–40 mg se não usava; se já usava, 1–2 vezes a dose oral diária. Reavaliar em 6 h: sem diurese >100–150 mL/h, dobrar a dose', grupo: 'Diurético', referencia: 'sbc-ic-2026' },
      { item: 'Acetazolamida 500 mg VO 1x/dia, junto com a furosemida, se hipervolemia', grupo: 'Diurético', referencia: 'sbc-ic-2026' },
      { item: 'Enoxaparina 40 mg SC 1x/dia', grupo: 'Profilaxia de TEV', referencia: 'sbacv-tev' },
      { item: 'Peso diário em jejum, balanço hídrico e diurese (meta 3–4 L/24 h)', grupo: 'Cuidados de enfermagem', referencia: 'sbc-ic-2026' },
      { item: 'Revisar os quatro pilares (IECA/BRA/INRA, betabloqueador, espironolactona, iSGLT2) e programar retorno em 7–14 dias após a alta', grupo: 'Antes da alta', referencia: 'sbc-ic-2026' },
    ],
  },
]
