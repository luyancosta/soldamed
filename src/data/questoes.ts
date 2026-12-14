// Banco de questões autorais, escritas a partir das fontes já usadas no app.
// Cada questão aponta para a referência que sustenta a resposta.

export type Questao = {
  id: string
  tema: string
  enunciado: string
  alternativas: string[]
  correta: number
  comentario: string
  referencia: string
}

export const questoes: Questao[] = [
  {
    id: 'ha-prehipertensao',
    tema: 'Cardiologia',
    enunciado: 'Pela Diretriz Brasileira de Hipertensão Arterial de 2025, uma PA de consultório de 132/84 mmHg, confirmada, é classificada como:',
    alternativas: ['PA normal', 'Pré-hipertensão', 'Hipertensão estágio 1', 'Hipertensão estágio 2'],
    correta: 1,
    comentario: 'Pré-hipertensão vai de PAS 120–139 e/ou PAD 80–89 mmHg. Hipertensão começa em 140/90 mmHg.',
    referencia: 'sbc-ha-2025',
  },
  {
    id: 'ha-meta',
    tema: 'Cardiologia',
    enunciado: 'Qual a meta pressórica geral proposta pela diretriz brasileira de 2025?',
    alternativas: ['< 140/90 mmHg', '< 135/85 mmHg', '< 130/80 mmHg', '< 120/70 mmHg'],
    correta: 2,
    comentario: 'A meta geral é < 130/80 mmHg, idealmente confirmada por medidas fora do consultório (MAPA ou MRPA).',
    referencia: 'sbc-ha-2025',
  },
  {
    id: 'cad-bicarbonato',
    tema: 'Endocrinologia',
    enunciado: 'Pela diretriz da SBD, qual valor de bicarbonato sérico entra nos critérios diagnósticos de cetoacidose diabética?',
    alternativas: ['< 22 mEq/L', '< 18 mEq/L', '< 15 mEq/L', '< 10 mEq/L'],
    correta: 2,
    comentario: 'A SBD usa pH venoso < 7,3 e/ou bicarbonato < 15 mEq/L. O consenso internacional de 2024 usa < 18; no Brasil, siga a SBD.',
    referencia: 'sbd-cad',
  },
  {
    id: 'cad-potassio',
    tema: 'Endocrinologia',
    enunciado: 'Paciente com CAD, potássio de 3,0 mEq/L. Qual a conduta em relação à insulina?',
    alternativas: ['Iniciar 0,1 U/kg/h imediatamente', 'Fazer bolus de 0,1 U/kg e depois infusão', 'Repor potássio e adiar a insulina até K ≥ 3,3', 'Iniciar insulina subcutânea'],
    correta: 2,
    comentario: 'Com K < 3,3 mEq/L, a insulina pode causar hipocalemia grave: repor e só iniciar a insulina quando K ≥ 3,3.',
    referencia: 'sbd-cad',
  },
  {
    id: 'sepse-volume',
    tema: 'Emergência',
    enunciado: 'No pacote de 1 hora do ILAS, a infusão de cristaloide 30 mL/kg está indicada para:',
    alternativas: ['Todo paciente com suspeita de sepse', 'Pacientes com hipotensão ou lactato > 2× o valor de referência', 'Apenas pacientes em UTI', 'Pacientes com febre acima de 39 °C'],
    correta: 1,
    comentario: 'O volume de 30 mL/kg é para hipotensão ou hiperlactatemia acima de 2 vezes o valor de referência. Vasopressor se a hipotensão persistir, com meta de PAM ≥ 65 mmHg.',
    referencia: 'ilas-sepse-2019',
  },
  {
    id: 'curb65-3',
    tema: 'Pneumologia',
    enunciado: 'Paciente com pneumonia, 70 anos, confuso e com ureia de 64 mg/dL. FR 22 irpm, PA 118/74 mmHg. Qual o CURB-65 e a conduta sugerida?',
    alternativas: ['1 ponto, tratamento ambulatorial', '2 pontos, considerar internação', '3 pontos, internar', '4 pontos, avaliar UTI'],
    correta: 2,
    comentario: 'Confusão (1) + ureia > 50 mg/dL (1) + idade ≥ 65 (1) = 3 pontos: internação. FR e PA não pontuam aqui.',
    referencia: 'sbpt-pac-2018',
  },
  {
    id: 'avc-dose',
    tema: 'Neurologia',
    enunciado: 'Paciente de 70 kg elegível para trombólise no AVC isquêmico. Qual a dose total de alteplase pelo PCDT?',
    alternativas: ['49 mg', '63 mg', '70 mg', '90 mg'],
    correta: 1,
    comentario: '0,9 mg/kg × 70 kg = 63 mg (máximo 90 mg), com 10% em bolus e o restante em 60 minutos.',
    referencia: 'pcdt-avci-2023',
  },
  {
    id: 'avc-inr',
    tema: 'Neurologia',
    enunciado: 'Qual destes achados contraindica a trombólise IV no AVC isquêmico, pelo PCDT?',
    alternativas: ['INR de 1,4', 'Plaquetas de 140.000/µL', 'INR de 2,0', 'Glicemia de 180 mg/dL'],
    correta: 2,
    comentario: 'INR > 1,7 é contraindicação. Plaquetas só contraindicam abaixo de 100.000/µL.',
    referencia: 'pcdt-avci-2023',
  },
  {
    id: 'dor-ecg',
    tema: 'Cardiologia',
    enunciado: 'Pela diretriz brasileira de dor torácica de 2025, em quanto tempo o ECG deve ser feito e avaliado por médico após a abertura do protocolo?',
    alternativas: ['5 minutos', '10 minutos', '30 minutos', '60 minutos'],
    correta: 1,
    comentario: 'Até 10 minutos. E um ECG isolado detecta menos da metade dos IAM: seriar.',
    referencia: 'sbc-dor-toracica-2025',
  },
  {
    id: 'atestado-cid',
    tema: 'Ética e documentos',
    enunciado: 'Sobre o CID no atestado médico, segundo as resoluções do CFM vigentes:',
    alternativas: ['É obrigatório em todo atestado', 'Só pode constar com autorização do paciente ou representante legal', 'Nunca pode constar', 'É obrigatório quando o afastamento passa de 3 dias'],
    correta: 1,
    comentario: 'O CID só aparece com autorização do paciente (Res. CFM 2.381/2024 e 2.382/2024, que substituíram a 1.658/2002).',
    referencia: 'cfm-2381-2024',
  },
  {
    id: 'febre-neonato',
    tema: 'Pediatria',
    enunciado: 'Recém-nascido de 20 dias com febre. Qual antitérmico é o único recomendado nessa idade, segundo a SBP?',
    alternativas: ['Dipirona', 'Ibuprofeno', 'Paracetamol', 'Ácido acetilsalicílico'],
    correta: 2,
    comentario: 'Em menores de 1 mês, só paracetamol. AAS é contraindicado em crianças (síndrome de Reye).',
    referencia: 'sbp-febre-2021',
  },
  {
    id: 'hipo-nivel2',
    tema: 'Endocrinologia',
    enunciado: 'Pessoa consciente com glicemia capilar de 48 mg/dL. Quanto carboidrato de absorção rápida oferecer, pela orientação da SBD?',
    alternativas: ['15 g', '30 g', '50 g', 'Nada pela boca, só glucagon'],
    correta: 1,
    comentario: 'Abaixo de 54 mg/dL (nível 2) usa-se o dobro: 30 g, e reavalia em 15 minutos.',
    referencia: 'sbd-hipoglicemia-2023',
  },
  {
    id: 'gestante-dtpa',
    tema: 'Ginecologia e obstetrícia',
    enunciado: 'Gestante que tomou dTpa na gravidez anterior. Na gestação atual, a dTpa deve ser:',
    alternativas: ['Dispensada', 'Aplicada a partir de 20 semanas', 'Aplicada só no puerpério', 'Aplicada só se o reforço tiver mais de 10 anos'],
    correta: 1,
    comentario: 'A dTpa é aplicada em toda gestação, a partir da 20ª semana, mesmo que já tenha sido tomada antes.',
    referencia: 'caderneta-gestante-2026',
  },
  {
    id: 'tfg-raca',
    tema: 'Nefrologia',
    enunciado: 'Qual equação a SBN recomenda para estimar a TFG a partir da creatinina?',
    alternativas: ['MDRD com correção por raça', 'CKD-EPI 2009 com correção por raça', 'CKD-EPI 2021, sem raça', 'Cockcroft-Gault ajustada à superfície corporal'],
    correta: 2,
    comentario: 'A CKD-EPI 2021 retirou a correção por raça. Cockcroft-Gault segue útil para ajuste de dose de muitos fármacos.',
    referencia: 'sbn-tfg-2024',
  },
]

export const TEMAS = [...new Set(questoes.map((q) => q.tema))]
