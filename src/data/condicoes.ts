// Resumos de manejo por doença. Texto escrito para o Plantão + Fácil; números e condutas vêm
// das diretrizes brasileiras citadas. O Harrison serve só de roteiro (o que não pode faltar).
// Todo resumo precisa de revisão médica antes de uso clínico real.

export type Secao = { titulo: string; itens: string[] }

export type Condicao = {
  id: string
  nome: string
  /** id do sistema em SISTEMAS (medicamentos.ts) */
  sistema: string
  /** Nome da condição no catálogo de remédios, quando houver. */
  catalogo?: string
  resumo: string
  secoes: Secao[]
  referencias: string[]
  /** Capítulo do Harrison (20ª ed.) usado como roteiro de estudo. */
  harrison?: string
  /** Calculadora ou protocolo do app ligado a esta doença. */
  ferramenta?: { rota: string; nome: string }
}

export const condicoes: Condicao[] = [
  {
    id: 'hipertensao',
    nome: 'Hipertensão arterial',
    sistema: 'cardio',
    catalogo: 'Hipertensão',
    resumo: 'Meta de PA abaixo de 130/80 mmHg para todos; a maioria começa com dois remédios em dose baixa.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'PA de consultório ≥140 e/ou ≥90 mmHg em duas ocasiões.',
          'Confirmar e acompanhar com MAPA ou MRPA.',
          'Pré-hipertensão: 120–139 e/ou 80–89 mmHg.',
        ],
      },
      {
        titulo: 'Avaliação inicial',
        itens: [
          'Pesquisar fatores de risco, lesão de órgão-alvo, doença cardiovascular e DRC no diagnóstico e pelo menos 1 vez por ano.',
          'Estimar o risco cardiovascular com o escore PREVENT.',
        ],
      },
      {
        titulo: 'Quando tratar',
        itens: [
          'Mudança de estilo de vida para todos com PA ≥120/80 mmHg.',
          'PA ≥140/90: começar remédio.',
          'PA 130–139/80–89 com alto risco cardiovascular: remédio se não atingir a meta após 3 meses de medidas não medicamentosas.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Maioria: associação de dois remédios em dose baixa, de preferência num comprimido só.',
          'Monoterapia: pré-hipertensão de alto risco, estágio 1 de baixo risco, frágeis, ≥80 anos ou hipotensão ortostática sintomática.',
          'Classes preferenciais: tiazídico (ou similar), IECA ou BRA, e bloqueador de canal de cálcio.',
          'Betabloqueador só com indicação própria (IC, FA, doença coronariana).',
          'Nunca associar IECA com BRA.',
        ],
      },
      {
        titulo: 'Medidas não medicamentosas (quanto cai a PA)',
        itens: [
          'Para todos com PA ≥120/80, com ou sem remédio.',
          'Dieta DASH (frutas, verduras, feijão, integrais, leite magro): −8,7/−4,5 mmHg.',
          'Exercício aeróbico moderado, 150 min por semana: −7,6/−4,7. Isométrico: −4,3/−5,0. Fortalecimento 2 vezes por semana: −2,6/−2,1.',
          'Sódio até 2 g por dia (5 g de sal, 1 colher de chá). Trocar por sal com potássio: −5,9/−2,2; não usar na doença renal nem com potássio alto.',
          'Potássio na comida: pelo menos 3,5 g por dia (−4,8/−3,0), com a mesma ressalva.',
          'Peso: perder 5 a 10%, buscando IMC abaixo de 25.',
          'Respiração lenta, 6 a 10 por minuto, 15 a 20 minutos por dia: −6,4/−6,4.',
          'Álcool: até 1 dose por dia para mulher e 2 para homem (SBC/SBH). O PCDT do Ministério é mais rígido: não há dose segura.',
          'Não fumar, nem cigarro eletrônico. Sono de 7 a 8 horas; investigar apneia. Café até 3 a 4 xícaras por dia.',
        ],
      },
      {
        titulo: 'Metas',
        itens: [
          'PA <130/80 mmHg; se não tolerar, o menor valor tolerado.',
          'Confirmar o controle com MAPA ou MRPA.',
          'O PCDT do Ministério (julho de 2025) vai por etapas: primeiro <140/90 e, se tolerar, 130/80. Idoso frágil: 140–149/70–79. O app segue a diretriz da SBC/SBH/SBN, de setembro de 2025.',
        ],
      },
      {
        titulo: 'Seguimento (PCDT)',
        itens: [
          'Consulta mensal até chegar à meta; depois, a cada 6 meses.',
          'Todo ano ou a cada 2 anos: lipídios, glicemia ou HbA1c, creatinina, potássio, urina e ECG.',
          'Pessoa preta em monoterapia: tiazídico primeiro, em vez de IECA ou BRA.',
        ],
      },
    ],
    referencias: ['sbc-ha-2025', 'pcdt-has-2025'],
    harrison: 'cap. 271 (Doença vascular hipertensiva)',
  },
  {
    id: 'insuficiencia-cardiaca',
    nome: 'Insuficiência cardíaca',
    sistema: 'cardio',
    catalogo: 'Insuficiência cardíaca',
    resumo: 'Na ICFEr, quatro remédios juntos, chegando às doses-alvo em até 8 semanas. Na descompensação, furosemida venosa na primeira hora.',
    secoes: [
      {
        titulo: 'Classificação (diretriz 2026)',
        itens: [
          'ICFEr: FEVE <50% (a antiga "levemente reduzida", 41–49%, agora é tratada como ICFEr).',
          'ICFEp: FEVE ≥50%.',
          'ICFEm (melhorada): FEVE basal <40% que sobe 10 pontos ou mais e fica ≥40%.',
        ],
      },
      {
        titulo: 'ICFEr: os quatro pilares',
        itens: [
          '1. IECA, BRA ou sacubitril-valsartana (INRA). IECA é a primeira escolha; INRA se seguir sintomático. Na troca de IECA por INRA, esperar 36 horas.',
          '2. Betabloqueador: bisoprolol, carvedilol ou succinato de metoprolol.',
          '3. Antagonista mineralocorticoide: espironolactona ou eplerenona.',
          '4. iSGLT2: dapagliflozina ou empagliflozina, com ou sem diabetes.',
          'Começar juntos ou em etapas rápidas; doses-alvo de preferência em até 8 semanas.',
        ],
      },
      {
        titulo: 'Doses iniciais → alvo',
        itens: [
          'Enalapril 2,5 mg 2x/dia → 10–20 mg 2x/dia.',
          'Captopril 6,25 mg 3x/dia → 50 mg 3x/dia.',
          'Losartana 25–50 mg/dia → 100–150 mg/dia.',
          'Sacubitril-valsartana 50 mg 2x/dia → 200 mg 2x/dia.',
          'Carvedilol 3,125 mg 2x/dia → 50 mg 2x/dia.',
          'Bisoprolol 1,25 mg/dia → 10 mg/dia.',
          'Succinato de metoprolol 25 mg/dia → 200 mg/dia.',
          'Espironolactona 25 mg/dia → 25–50 mg/dia.',
          'Dapagliflozina ou empagliflozina 10 mg/dia (dose única).',
          'Opções: ivabradina 5 → 7,5 mg 2x/dia; hidralazina + isossorbida 25/20 → 100/40 mg 3x/dia.',
        ],
      },
      {
        titulo: 'ICFEp',
        itens: [
          'iSGLT2 nos sintomáticos.',
          'Espironolactona ou finerenona se TFG >25 e potássio <5,0.',
          'Diurético de alça para aliviar a congestão.',
          'Obesidade (IMC ≥30): perda de peso, exercício e, se indicado, semaglutida ou tirzepatida.',
        ],
      },
      {
        titulo: 'IC descompensada (pronto-socorro)',
        itens: [
          'Avaliar na primeira hora e procurar o fator de piora: coronária, hipertensão, arritmia, problema mecânico, pulmonar, infecção, tamponamento.',
          'Quente e úmido: furosemida IV na primeira hora (+ vasodilatador em casos selecionados).',
          'Frio e úmido: diurético + nitroprussiato se PAS >90; dobutamina se PAS <90 ou choque.',
          'Furosemida: 20–40 mg IV se nunca usou; se já usa, 1–2 vezes a dose oral diária em bólus.',
          'Em 6 horas, esperar diurese >100–150 mL/h. Se não vier, dobrar a dose. Teto: 400–600 mg/dia.',
          'Hipervolemia: associar acetazolamida 500 mg/dia já na admissão. Congestão refratária: hidroclorotiazida 50–100 mg/dia.',
          'Meta na internação: diurese de 3–4 L/24 h, com restrição hídrica de 2 L/24 h.',
        ],
      },
      {
        titulo: 'Antes da alta',
        itens: ['Iniciar e titular os quatro pilares.', 'Ferro IV se houver deficiência de ferro.', 'Retorno em 7 a 14 dias.'],
      },
    ],
    referencias: ['sbc-ic-2026'],
    harrison: 'caps. 252 e 253 (Insuficiência cardíaca)',
  },
  {
    id: 'fibrilacao-atrial',
    nome: 'Fibrilação atrial',
    sistema: 'cardio',
    catalogo: 'Fibrilação atrial',
    resumo: 'Decidir a anticoagulação pelo CHA2DS2-VA e controlar a frequência abaixo de 80 bpm.',
    secoes: [
      {
        titulo: 'Risco de AVC: CHA2DS2-VA',
        itens: [
          'IC (1), hipertensão (1), idade ≥75 (2), diabetes (1), AVC/AIT/embolia prévios (2), doença vascular (1), idade 65–74 (1). O sexo não pontua mais.',
          '≥2 pontos: anticoagular. 1 ponto: decidir caso a caso. 0: não anticoagular.',
        ],
      },
      {
        titulo: 'Anticoagulantes',
        itens: [
          'Apixabana 5 mg 2x/dia; 2,5 mg 2x/dia se 2 de 3: ≥80 anos, ≤60 kg, creatinina ≥1,5 mg/dL.',
          'Rivaroxabana 20 mg 1x/dia; 15 mg se clearance de creatinina 15–49 mL/min.',
          'Dabigatrana 150 mg 2x/dia; 110 mg 2x/dia se ≥80 anos, uso de verapamil ou alto risco de sangramento.',
          'Edoxabana 60 mg 1x/dia; 30 mg se TFG 15–50, peso ≤60 kg ou certos inibidores (dronedarona, ciclosporina, eritromicina, cetoconazol).',
          'Varfarina: INR 2,0–3,0, com mais de 70% do tempo na faixa.',
        ],
      },
      {
        titulo: 'Controle de frequência',
        itens: [
          'Alvo: FC de repouso <80 bpm (até <110 bpm é aceitável se assintomático).',
          'Opções orais: betabloqueador (metoprolol, bisoprolol, carvedilol, atenolol), diltiazem ou verapamil, digoxina 0,125–0,25 mg/dia; amiodarona em casos selecionados.',
          'Agudo IV: metoprolol 2,5–5 mg em bólus (até 4 doses); amiodarona 300 mg em 30–60 min, depois 900–1.200 mg em 24 h.',
        ],
      },
      {
        titulo: 'Cardioversão',
        itens: [
          'FA com menos de 24 h: pode cardioverter com anticoagulação no momento (DOAC, enoxaparina 1 mg/kg ou heparina).',
          '24 h ou mais (ou tempo desconhecido): ecocardiograma transesofágico ou 3 semanas de anticoagulação antes.',
          'Depois: anticoagular por pelo menos 4 semanas; manter indefinidamente se CHA2DS2-VA ≥2.',
        ],
      },
    ],
    referencias: ['sbc-fa-2025'],
    harrison: 'cap. 246 (Fibrilação atrial)',
  },
  {
    id: 'dislipidemia',
    nome: 'Dislipidemia',
    sistema: 'cardio',
    catalogo: 'Colesterol',
    resumo: 'A meta de LDL depende do risco: de <115 (baixo) até <40 mg/dL (extremo).',
    secoes: [
      {
        titulo: 'Exames',
        itens: ['Perfil lipídico sem jejum; repetir em jejum só se triglicérides >440 mg/dL.', 'Estratificar o risco com o escore PREVENT.'],
      },
      {
        titulo: 'Metas de LDL',
        itens: ['Baixo risco: <115 mg/dL.', 'Intermediário: <100.', 'Alto: <70.', 'Muito alto: <50.', 'Extremo: <40.'],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Moderada intensidade (reduz LDL 30–50%): sinvastatina 20–40, atorvastatina 10–20, rosuvastatina 5–10 mg.',
          'Alta intensidade (≥50%): atorvastatina 40–80, rosuvastatina 20–40 mg.',
          'Risco baixo e intermediário: reduzir o LDL em pelo menos 30%. Risco alto em diante: pelo menos 50%, com estatina de alta potência ou estatina + ezetimiba.',
          'Ezetimiba sozinha reduz o LDL em cerca de 18–20%.',
          'Sinvastatina 80 mg é proscrita (risco muscular).',
        ],
      },
    ],
    referencias: ['sbc-dislipidemia'],
    harrison: 'cap. 400 (Distúrbios do metabolismo das lipoproteínas)',
  },
  {
    id: 'diabetes-tipo-2',
    nome: 'Diabetes tipo 2',
    sistema: 'endocrino',
    catalogo: 'Diabetes',
    resumo: 'Meta de HbA1c ≤7% na maioria. Metformina primeiro; sulfonilureia, dapagliflozina e insulina conforme a resposta. Insulina NPH começa com 10 U à noite.',
    secoes: [
      {
        titulo: 'Diagnóstico (adultos)',
        itens: [
          'Glicemia de jejum ≥126 mg/dL; HbA1c ≥6,5%; TOTG de 1 h ≥209 ou de 2 h ≥200 mg/dL; glicemia ao acaso ≥200 com sintomas.',
          'Sem sintomas: confirmar com 2 exames alterados (mesmo teste em dias diferentes ou dois testes na mesma amostra).',
          'Pré-diabetes: jejum 100–125, HbA1c 5,7–6,4%.',
          'Rastrear todos a partir de 35 anos, ou antes se sobrepeso com fator de risco.',
        ],
      },
      {
        titulo: 'Metas',
        itens: [
          'HbA1c ≤7%; glicemia de jejum 80–130; 2 h após comer <180 mg/dL.',
          'Idoso saudável: HbA1c <7,5%. Idoso comprometido: <8,0%. Muito comprometido: evitar sintomas de hiper e hipoglicemia.',
        ],
      },
      {
        titulo: 'Medidas não medicamentosas',
        itens: [
          'Peso: perder pelo menos 5% no excesso de peso (SBD). Acima de 10%, mantido, pode levar à remissão (PCDT).',
          'Comida: cortar carboidrato simples e refinado e bebida com açúcar, inclusive suco. Fibras: 14 g por 1.000 kcal, no mínimo 25 g por dia. Evitar ultraprocessados e reduzir carne vermelha e sal.',
          'Exercício: aeróbico 150 min por semana, sem ficar mais de 2 dias seguidos parado, + força 2 a 3 vezes por semana em dias alternados (5 ou mais exercícios, 10 a 15 repetições).',
          'Levantar da cadeira a cada 30 minutos (SBD) ou, no máximo, a cada 1 hora por 5 minutos (PCDT).',
          'Exame cardiológico antes do exercício: só com sintoma ou risco alto.',
          'Usa insulina ou sulfonilureia: levar açúcar rápido no exercício. Álcool pode causar hipoglicemia horas depois.',
          'Retinopatia: evitar carga alta e prender a respiração. Pés: olhar todo dia e usar calçado que não aperte.',
          'Parar de fumar é prioridade. Dormir em horário regular; investigar apneia do sono.',
        ],
      },
      {
        titulo: 'Tratamento oral (SUS)',
        itens: [
          'Metformina: 500 ou 850 mg 1x/dia com a refeição, subir após 5–7 dias; máximo 2.550 mg/dia. TFG 30–45: até 1 g/dia; <30: suspender.',
          'HbA1c inicial >7,5%: já pode começar com dois remédios.',
          'Sulfonilureia: gliclazida MR 30–120 mg/dia é a preferida; glibenclamida 5–20 mg/dia (evitar a partir de 60 anos).',
          'Dapagliflozina 10 mg na 2ª intensificação: ≥40 anos com doença cardiovascular, ou homem ≥55 / mulher ≥60 com hipertensão, dislipidemia ou tabagismo. Não iniciar se TFG <25.',
          'Cada remédio acrescentado reduz a HbA1c em cerca de 0,5–1,5%.',
        ],
      },
      {
        titulo: 'Insulina',
        itens: [
          'Indicar se não controla com orais, ou já de início se HbA1c >9%, glicemia ≥300 ou sintomas (poliúria, polidipsia, perda de peso).',
          'NPH perto das 22 h: 10 U ou 0,1–0,2 U/kg. Aumentar 2 U a cada 3 dias até jejum 80–130. Jejum <70 ou hipoglicemia noturna: reduzir 2–4 U.',
          'Dose basal acima de 0,5 U/kg/dia sugere excesso de basal: rever o esquema.',
          'Jejum na meta e HbA1c alta: dividir a NPH (2/3 de manhã, 1/3 à noite) ou acrescentar insulina rápida na refeição com maior glicemia (3–4 U).',
          'Glargina (≥70 anos, pela NT 169/2026): de NPH 1x/dia, trocar 1:1; de NPH 2x/dia, reduzir 20% e dar 1x/dia.',
        ],
      },
      {
        titulo: 'Hipoglicemia',
        itens: [
          'Nível 1 (54–69 mg/dL): 15 g de carboidrato rápido e medir de novo em 15 minutos.',
          'Nível 2 (<54) e consciente: 30 g.',
          'Nível 3 (alteração grave da consciência): emergência.',
        ],
      },
      {
        titulo: 'Seguimento',
        itens: [
          'Consulta a cada 6 meses na meta; a cada 3 meses fora da meta ou após mudança.',
          'HbA1c a cada 6 meses (3 se fora da meta). Lipídios, creatinina/TFG, RAC urinária, pé diabético e fundo de olho: ao diagnóstico e 1x por ano.',
          'Encaminhar ao endocrinologista se sem controle com basal ≥0,75 U/kg/dia, se precisar de insulina rápida, ou com complicações.',
        ],
      },
    ],
    referencias: ['pcdt-dm2-2026', 'sbd-dm2-sus', 'sbd-nutricional-dm2', 'sbd-exercicio-dm2'],
    harrison: 'caps. 396–398 (Diabetes melito)',
  },
  {
    id: 'hipotireoidismo',
    nome: 'Hipotireoidismo',
    sistema: 'endocrino',
    catalogo: 'Tireoide',
    resumo: 'Levotiroxina em jejum, mesma marca sempre, e TSH 6–8 semanas após cada ajuste.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Primário: TSH alto com T4 livre baixo.',
          'Subclínico: TSH alto com T4 livre normal; repetir antes de decidir.',
          'Central: TSH normal ou baixo com T4 livre baixo; acompanhar pelo T4 livre, não pelo TSH.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Dose plena abaixo de 60 anos: 1,6–1,8 mcg/kg/dia, pelo peso ideal.',
          'Idoso frágil e coronariopata: começar com 12,5–25 mcg/dia e subir a cada 15–30 dias.',
          'Tomar em jejum, só com água, longe de cálcio, ferro e antiácidos.',
          'Subclínico: tratar quando o TSH persiste acima de 10 mU/L.',
        ],
      },
      { titulo: 'Seguimento', itens: ['TSH 6–8 semanas após iniciar ou mudar a dose; depois, 1 vez por ano.'] },
    ],
    referencias: ['sbem-hipotireoidismo-2013', 'sms-sp-hipotireoidismo-2024'],
    harrison: 'cap. 376 (Hipotireoidismo)',
  },
  {
    id: 'hipertireoidismo',
    nome: 'Hipertireoidismo (doença de Graves)',
    sistema: 'endocrino',
    catalogo: 'Tireoide',
    resumo: 'Metimazol é a droga de escolha; propiltiouracil no 1º trimestre da gestação.',
    secoes: [
      {
        titulo: 'Antitireoidianos',
        itens: [
          'Metimazol 10 mg/dia nos casos leves; 20–30 mg/dia nos mais graves (até 60 mg/dia nos muito graves). Depois, a menor dose que mantenha o paciente eutireoideo.',
          'Gestação: propiltiouracil 200–400 mg/dia em 3 tomadas no 1º trimestre; metimazol no 2º e 3º trimestres e na amamentação.',
        ],
      },
      {
        titulo: 'Sinais de alarme',
        itens: ['Febre ou dor de garganta em uso de antitireoidiano: suspender e pedir hemograma na hora (agranulocitose).'],
      },
    ],
    referencias: ['sbem-hipertireoidismo-2013', 'telessauders-hipertireoidismo-2016'],
    harrison: 'cap. 377 (Hipertireoidismo)',
  },
  {
    id: 'doenca-renal-cronica',
    nome: 'Doença renal crônica',
    sistema: 'nefro',
    catalogo: 'Doença renal crônica',
    resumo: 'Estadiar por TFG e albuminúria, bloquear o sistema renina-angiotensina e associar iSGLT2.',
    secoes: [
      {
        titulo: 'Diagnóstico e estadiamento',
        itens: [
          'TFG <60 mL/min/1,73 m² e/ou albuminúria (RAC) >30 mg/g por mais de 3 meses.',
          'Calcular a TFG pela CKD-EPI 2021 (calculadora do app) e pedir a relação albumina/creatinina urinária.',
        ],
      },
      {
        titulo: 'Para frear a progressão',
        itens: [
          'IECA ou BRA (nunca os dois juntos).',
          'Dapagliflozina 10 mg/dia: no SUS, TFG 25–75, já em uso de IECA ou BRA, e diabetes ou RAC >300 mg/g.',
          'Suspender a dapagliflozina ao iniciar diálise ou após transplante.',
          'Controlar a PA (meta <130/80) e ajustar a dose dos remédios pela TFG.',
        ],
      },
    ],
    referencias: ['pcdt-drc-2024', 'sbn-tfg-2024', 'sbc-ha-2025'],
    harrison: 'cap. 305 (Doença renal crônica)',
  },
  // ===================== ÁREA 2: PNEUMO E INFECTO =====================
  {
    id: 'asma',
    nome: 'Asma',
    sistema: 'respiratorio',
    catalogo: 'Asma',
    resumo: 'Budesonida-formoterol é o remédio de alívio preferido em todas as etapas; nunca tratar só com salbutamol.',
    secoes: [
      {
        titulo: 'Tratamento por etapas (PCDT 2026)',
        itens: [
          'Etapas 1–2 (leve): budesonida-formoterol 6/200, 1 inalação quando houver sintomas. Alternativa: corticoide inalatório em dose baixa + salbutamol de resgate.',
          'Etapa 3: 1 inalação 1–2x/dia + 1 a mais se sintomas.',
          'Etapas 4–5: 2 inalações 2x/dia + 1 a mais se sintomas; etapa 5 com especialista.',
          'Máximo de 12 inalações de budesonida-formoterol por dia.',
        ],
      },
      {
        titulo: 'Crise',
        itens: [
          'Leve a moderada: salbutamol 100 mcg, 4 a 10 jatos com espaçador a cada 20 minutos na 1ª hora.',
          'Sem melhora, fala entrecortada, SpO2 baixa ou sonolência: tratar como grave e encaminhar.',
        ],
      },
      {
        titulo: 'Em toda consulta',
        itens: ['Conferir técnica inalatória e adesão antes de subir de etapa.', 'Precisar de resgate muitas vezes por semana indica controle ruim.'],
      },
    ],
    referencias: ['pcdt-asma-2026'],
    harrison: 'cap. 281 (Asma)',
  },
  {
    id: 'dpoc',
    nome: 'DPOC',
    sistema: 'respiratorio',
    catalogo: 'DPOC',
    resumo: 'Confirmar com espirometria (VEF1/CVF <0,7 pós-broncodilatador). LAMA+LABA nos grupos B e E; exacerbação com prednisona 40 mg por 5 dias.',
    secoes: [
      {
        titulo: 'Diagnóstico e classificação',
        itens: [
          'Espirometria: VEF1/CVF pós-broncodilatador <0,7 (entre 0,6 e 0,8, repetir).',
          'Grupo A: poucos sintomas (mMRC 0–1 ou CAT <10) e no máximo 1 exacerbação moderada sem internação no ano.',
          'Grupo B: mais sintomas (mMRC ≥2 ou CAT ≥10), mesmo perfil de exacerbações.',
          'Grupo E: ≥1 exacerbação com internação ou ≥2 moderadas no ano.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Parar de fumar é a medida mais importante.',
          'Grupo A: broncodilatador de curta ação se necessário (salbutamol 2–4 jatos); LABA se sintomas frequentes.',
          'Grupos B e E: umeclidínio + vilanterol 62,5/25 mcg 1x/dia.',
          'Corticoide inalatório só com eosinófilos ≥300/µL (considerar entre 100 e 300 se exacerbações persistem); evitar se <100 ou pneumonia prévia. Nunca sozinho.',
          'Terapia tripla em dose fixa para exacerbadores graves, conforme o PCDT.',
        ],
      },
      {
        titulo: 'Exacerbação',
        itens: [
          'Prednisona ou prednisolona 40 mg/dia por 5 dias (hidrocortisona 200 mg IV 6/6h se não puder via oral).',
          'Antibiótico só quando indicado, conforme gravidade e, se possível, microbiologia.',
        ],
      },
      {
        titulo: 'Oxigênio e vacinas',
        itens: [
          'O2 domiciliar: PaO2 <55 mmHg ou SpO2 <88% em 2 medidas em 3 semanas (ou 55–60 / 88% com hipertensão pulmonar, edema ou hematócrito >55%). Pelo menos 15 h/dia.',
          'Influenza todo ano; pneumocócicas 13 e 23 conforme o PCDT.',
        ],
      },
    ],
    referencias: ['pcdt-dpoc-2025'],
    harrison: 'cap. 286 (DPOC)',
  },
  {
    id: 'pneumonia',
    nome: 'Pneumonia adquirida na comunidade',
    sistema: 'respiratorio',
    catalogo: 'Pneumonia',
    resumo: 'CURB-65 0–1 e SpO2 ≥92%: tratar em casa com amoxicilina ou macrolídeo por 5 dias. Internou: ceftriaxona + macrolídeo.',
    secoes: [
      {
        titulo: 'Onde tratar',
        itens: [
          'CURB-65: confusão, ureia >50 mg/dL, FR >30, PAS <90 ou PAD <60, idade ≥65 (1 ponto cada). Calculadora no Plantão.',
          'Ambulatorial: CURB-65 0–1 (ou CRB-65 0), SpO2 ≥92%, aceita via oral e tem condições sociais.',
        ],
      },
      {
        titulo: 'Antibiótico empírico',
        itens: [
          'Hígido, sem antibiótico recente: amoxicilina 500 mg 8/8h ou azitromicina 500 mg 1x/dia, 5 dias.',
          'Com comorbidade ou antibiótico recente: amoxicilina-clavulanato (ou cefalosporina) + macrolídeo, ou quinolona respiratória, 5–7 dias.',
          'Enfermaria: ceftriaxona + macrolídeo (ou amoxicilina-clavulanato + macrolídeo), 7–10 dias.',
          'UTI: betalactâmico IV + macrolídeo IV, o mais cedo possível.',
        ],
      },
      {
        titulo: 'Outros pontos',
        itens: [
          'Corticoide adjuvante na PAC grave (sobretudo com PCR >150 mg/L); não no ambulatório.',
          'Reavaliar em 48–72 h; sem melhora, rever diagnóstico e complicações (derrame, abscesso, TB).',
        ],
      },
    ],
    referencias: ['sbpt-pac-2018'],
    harrison: 'cap. 121 (Pneumonia)',
  },
  {
    id: 'sifilis',
    nome: 'Sífilis adquirida',
    sistema: 'infeccoes',
    catalogo: 'Sífilis',
    resumo: 'Penicilina benzatina 2,4 milhões UI: dose única na sífilis recente, 3 doses semanais na tardia. Tratar as parcerias.',
    secoes: [
      {
        titulo: 'Tratamento',
        itens: [
          'Recente (primária, secundária, latente ≤1 ano): benzilpenicilina benzatina 2,4 milhões UI IM, dose única (1,2 milhão em cada glúteo).',
          'Tardia (latente >1 ano, duração ignorada, terciária): 2,4 milhões UI por semana por 3 semanas. Intervalo máximo de 14 dias (7 na gestante), senão reinicia.',
          'Alternativa fora da gestação: doxiciclina 100 mg 12/12h por 15 dias (recente) ou 30 dias (tardia).',
          'Neurossífilis: penicilina cristalina 18–24 milhões UI/dia por 14 dias (internado).',
          'Gestante: só penicilina benzatina previne a sífilis congênita.',
        ],
      },
      {
        titulo: 'Parcerias e seguimento',
        itens: [
          'Parcerias dos últimos 90 dias: 2,4 milhões UI dose única, mesmo sem sintomas ou com teste negativo.',
          'VDRL a cada 3 meses (mensal na gestante) até 12 meses.',
          'Resposta: queda de 2 diluições em 6 meses (recente) ou 12 meses (tardia). Retratar se não cair, se subir 2 diluições ou se voltarem os sintomas.',
        ],
      },
    ],
    referencias: ['pcdt-ist-2022'],
    harrison: 'cap. 177 (Sífilis)',
  },
  {
    id: 'ist-corrimentos',
    nome: 'IST: corrimentos e cervicite',
    sistema: 'infeccoes',
    catalogo: 'IST (corrimentos)',
    resumo: 'Corrimento uretral ou cervicite: ceftriaxona 500 mg IM + azitromicina 1 g VO. Vaginose: metronidazol 7 dias.',
    secoes: [
      {
        titulo: 'Uretrite e cervicite',
        itens: [
          'Gonorreia não complicada: ceftriaxona 500 mg IM + azitromicina 1 g VO, dose única.',
          'Clamídia: azitromicina 1 g dose única ou doxiciclina 100 mg 12/12h por 7 dias (não na gestante).',
          'Sem agente definido: ceftriaxona 500 mg IM + doxiciclina 7 dias.',
        ],
      },
      {
        titulo: 'Corrimento vaginal',
        itens: [
          'Vaginose bacteriana: metronidazol 500 mg 12/12h por 7 dias (ou gel vaginal 5 noites).',
          'Candidíase: miconazol creme 2% 7 noites; ou fluconazol 150 mg dose única.',
          'Tricomoníase: metronidazol 2 g dose única ou 500 mg 12/12h por 7 dias; tratar a parceria.',
        ],
      },
      {
        titulo: 'Sempre',
        itens: ['Oferecer testes para HIV, sífilis e hepatites B e C.', 'Tratar parcerias nas IST (vaginose e candidíase não são IST).'],
      },
    ],
    referencias: ['pcdt-ist-2022'],
    harrison: 'cap. 131 (IST: abordagem clínica)',
  },
  {
    id: 'tuberculose',
    nome: 'Tuberculose',
    sistema: 'infeccoes',
    catalogo: 'Tuberculose',
    resumo: 'Esquema básico 2RHZE/4RH por 6 meses, com dose pelo peso; teste de HIV e tratamento observado para todos.',
    secoes: [
      {
        titulo: 'Esquema básico (≥10 anos)',
        itens: [
          'Fase intensiva, 2 meses, RHZE 150/75/400/275 mg: 20–35 kg, 2 comprimidos; 36–50 kg, 3; 51–70 kg, 4; >70 kg, 5.',
          'Manutenção, 4 meses, RH: 20–35 kg, 1 de 300/150; 36–50 kg, 1 de 300/150 + 1 de 150/75; 51–70 kg, 2 de 300/150; >70 kg, 2 de 300/150 + 1 de 150/75.',
          'Meningoencefálica ou osteoarticular: 12 meses (2 + 10).',
        ],
      },
      {
        titulo: 'Acompanhamento',
        itens: [
          'Consulta mensal (retorno em 15 dias no início); baciloscopia mensal.',
          'Função hepática no início e em 15 dias; teste de HIV no diagnóstico.',
          'Tratamento diretamente observado oferecido a todos. Notificar e avaliar contatos.',
        ],
      },
    ],
    referencias: ['ms-tb-2019'],
    harrison: 'cap. 173 (Tuberculose)',
  },
  {
    id: 'dengue',
    nome: 'Dengue',
    sistema: 'infeccoes',
    catalogo: 'Dengue',
    resumo: 'Classificar em A, B, C ou D e hidratar de acordo. Paracetamol ou dipirona; nunca AINE, AAS ou corticoide.',
    secoes: [
      {
        titulo: 'Sinais de alarme',
        itens: [
          'Dor abdominal intensa e contínua; vômitos persistentes; acúmulo de líquidos; hipotensão postural ou lipotimia; hepatomegalia >2 cm; sangramento de mucosa; letargia ou irritabilidade; hematócrito subindo.',
          'Atenção maior na queda da febre (3º ao 7º dia): é quando começa a fase crítica.',
        ],
      },
      {
        titulo: 'Grupos e conduta',
        itens: [
          'A (sem alarme, sem comorbidade): hidratação oral em casa; retorno no dia em que a febre baixar ou no 5º dia.',
          'B (sangramento de pele, comorbidade ou condição especial): hemograma com resultado em até 2–4 h; hidratação oral; reavaliação diária até 48 h após a febre.',
          'C (sinal de alarme): SF 0,9% 10 mL/kg na 1ª hora, reavaliar; até 3 fases de 20 mL/kg em 2 h; depois 25 mL/kg em 6 h e 25 mL/kg em 8 h. Internar ≥48 h.',
          'D (choque, sangramento grave ou disfunção de órgão): SF 0,9% 20 mL/kg em até 20 minutos, até 3 vezes; reavaliar a cada 15–30 min, de preferência em UTI.',
        ],
      },
      {
        titulo: 'Hidratação oral',
        itens: [
          'Adulto: 60 mL/kg/dia, 1/3 em soro de reidratação oral (mais no início).',
          'Criança <13 anos: até 10 kg 130 mL/kg/dia; 10–20 kg 100; >20 kg 80 (1/3 em SRO). Calculadora em Calculadoras.',
        ],
      },
      {
        titulo: 'Alta (todos os critérios)',
        itens: ['48 h estável sem choque; 24 h sem febre; melhora clínica; hematócrito normal e estável por 24 h; plaquetas subindo.'],
      },
    ],
    referencias: ['ms-dengue-2024', 'sbp-febre-2025'],
    harrison: 'cap. 204 (Infecções virais transmitidas por artrópodes)',
  },
  // ───────── Área 3: gastro, neuro e psiquiatria ─────────
  {
    id: 'drge',
    nome: 'Doença do refluxo gastroesofágico (DRGE)',
    sistema: 'gastro',
    catalogo: 'Refluxo (DRGE)',
    resumo: 'Pirose e regurgitação típicas, sem sinais de alarme: tratar com IBP em dose padrão por 4–8 semanas e orientar medidas caso a caso. Endoscopia se alarme ou falha.',
    secoes: [
      {
        titulo: 'Quando investigar antes de tratar',
        itens: [
          'Sinais de alarme: disfagia, odinofagia, perda de peso, sangramento digestivo, anemia, vômitos persistentes. Com qualquer um, pedir endoscopia digestiva alta.',
          'Sintomas atípicos (tosse crônica, rouquidão, dor torácica) exigem afastar outras causas antes de atribuir ao refluxo; dor torácica: descartar causa cardíaca primeiro.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Medidas individualizadas: perder peso se sobrepeso, elevar a cabeceira, não deitar 2–3 h após comer, parar de fumar e reduzir álcool.',
          'IBP em dose padrão 1x/dia (omeprazol 20 mg), 30 min antes do café, por 4–8 semanas.',
          'Sem resposta em 4 semanas: confirmar adesão e horário; pode-se dobrar a dose, mas o ganho é pouco comprovado.',
          'Esofagite erosiva: a vonoprazana (P-CAB) é opção preferível pela diretriz.',
          'Manutenção: contínua (dose plena ou meia dose) ou sob demanda, decidida caso a caso. Recaída é comum após parar.',
        ],
      },
      {
        titulo: 'Uso prolongado de IBP',
        itens: [
          'Não há risco grave definitivamente comprovado; usar a menor dose eficaz e reavaliar a indicação.',
          'Mais atenção em idosos, imunossuprimidos e em quem tem risco ósseo, renal ou de deficiência de ferro, B12 ou magnésio.',
        ],
      },
      {
        titulo: 'Quando encaminhar para cirurgia',
        itens: ['Esofagite grave (Los Angeles C/D), hérnia hiatal sintomática >5 cm, refratariedade ou efeito adverso ao IBP. Não operar só por sintoma extraesofágico.'],
      },
    ],
    referencias: ['fbg-drge-2024', 'amb-drge-diagnostico-2011'],
    harrison: 'cap. 316 (Doenças do esôfago)',
  },
  {
    id: 'helicobacter-pylori',
    nome: 'Infecção por Helicobacter pylori',
    sistema: 'gastro',
    resumo: 'Tratar toda infecção confirmada. A resistência à claritromicina mudou o padrão: 1ª linha preferida é a quádrupla com bismuto por 10–14 dias, e o controle de cura é obrigatório.',
    secoes: [
      {
        titulo: 'Quem testar e tratar',
        itens: [
          'Úlcera péptica, gastrite crônica, linfoma MALT, lesões pré-malignas e após ressecção de câncer gástrico.',
          'Parentes de 1º grau de pessoa com câncer gástrico; uso prolongado de AAS ou antiagregante; anemia ferropriva sem causa ou PTI; DRGE em uso crônico de antissecretor; antes de cirurgia bariátrica.',
          'Dispepsia não investigada, até 45 anos e sem sinais de alarme: estratégia "testar e tratar".',
        ],
      },
      {
        titulo: '1ª linha (14 dias, de preferência)',
        itens: [
          'Quádrupla com bismuto (preferida, 10–14 dias): subcitrato de bismuto 240 mg 12/12h + tetraciclina 500 mg 6/6h + metronidazol 400–500 mg 6/6h + IBP dose padrão 12/12h (ou vonoprazana 20 mg 12/12h).',
          'Tríplice IBP + amoxicilina + claritromicina: só se a resistência local à claritromicina for <15% ou a sensibilidade estiver confirmada.',
          'Sem bismuto disponível: dupla em alta dose por 14 dias, amoxicilina 3–4 g/dia (750 mg–1 g 3 a 4x/dia) + IBP em alta dose ou vonoprazana 20 mg 12/12h.',
        ],
      },
      {
        titulo: 'Falha e alergia',
        itens: [
          'Nunca repetir o esquema que falhou. 2ª linha: quádrupla com bismuto, ou amoxicilina + levofloxacino + bismuto + IBP/P-CAB por 14 dias.',
          'Resgate: rifabutina 150 mg 12/12h + amoxicilina 1 g 12/12h + IBP/P-CAB 12/12h por 14 dias.',
          'Alergia à penicilina: quádrupla com bismuto é a 1ª opção.',
          'Probióticos só como adjuvantes, nunca sozinhos.',
        ],
      },
      {
        titulo: 'Controle de cura',
        itens: [
          'Teste respiratório com ureia marcada (padrão-ouro não invasivo) ou outro método validado.',
          'Preparo: suspender IBP e P-CAB 14 dias antes, e antibiótico e bismuto 4 semanas antes. Antiácido e alginato não precisam ser suspensos.',
        ],
      },
    ],
    referencias: ['consenso-hp-2026'],
    harrison: 'cap. 158 (Infecções por Helicobacter pylori)',
  },
  {
    id: 'enxaqueca',
    nome: 'Enxaqueca (migrânea)',
    sistema: 'neuro',
    catalogo: 'Enxaqueca',
    resumo: 'Tratar a crise cedo, com analgésico simples nas leves e triptano nas moderadas a fortes. Profilaxia se ≥3 crises por mês ou crises incapacitantes. Sempre procurar sinais de alarme de cefaleia secundária.',
    secoes: [
      {
        titulo: 'Sinais de alarme (investigar)',
        itens: [
          'Cefaleia súbita ("a pior da vida"), nova após os 50 anos, com mudança de padrão, febre ou rigidez de nuca, déficit focal, crise convulsiva, papiledema, piora com a posição, imunossupressão ou câncer.',
        ],
      },
      {
        titulo: 'Crise em casa',
        itens: [
          'Leve a moderada: dipirona 1–2 g ou paracetamol 1 g (máx. 4 g/dia), de preferência no início da dor. Antiemético (metoclopramida ou domperidona) ajuda mesmo sem náusea.',
          'Moderada a forte: sumatriptano 50 mg VO (100 mg se resposta insuficiente), pode repetir após 2 h; máx. 200 mg/dia. Rizatriptano 10 mg (máx. 30 mg/dia) é alternativa.',
          'Triptano é contraindicado em doença coronariana, AVC isquêmico, aura de tronco, hemiplégica ou prolongada, e junto com ergóticos.',
          'Evitar opioides (codeína, tramadol): risco de dependência e cronificação. Meperidina: não usar.',
        ],
      },
      {
        titulo: 'Abuso de analgésico',
        itens: ['Analgésico em excesso cronifica a dor. Registrar as crises em diário e discutir automedicação em toda consulta.'],
      },
      {
        titulo: 'Profilaxia',
        itens: [
          'Indicar com ≥3 crises/mês por ≥3 meses, incapacidade importante, falha do tratamento da crise ou subtipos especiais de aura.',
          'Nível A: propranolol (80–160 mg/dia), metoprolol, topiramato (50–200 mg/dia), valproato, amitriptilina (25 mg) e anticorpos anti-CGRP.',
          'Avaliar cada esquema por 2–3 meses. Se funcionar, manter pelo menos 6 meses; retirar devagar.',
        ],
      },
      {
        titulo: 'Gestação',
        itens: [
          'Paracetamol é a opção de base. Ibuprofeno ou naproxeno só no 1º e 2º trimestres, nunca no 3º.',
          'Crise forte com vômitos: metoclopramida 10 mg ou ondansetrona 8 mg EV. Triptano se o benefício superar o risco. Ergóticos proibidos.',
        ],
      },
    ],
    referencias: ['sbce-crise-2016', 'sbce-profilaxia-2022'],
    harrison: 'caps. 13 (Cefaleia) e 422 (Migrânea e outras cefaleias primárias)',
  },
  {
    id: 'epilepsia',
    nome: 'Epilepsia',
    sistema: 'neuro',
    catalogo: 'Epilepsia',
    resumo: 'Monoterapia com o fármaco certo para o tipo de crise, iniciada em dose baixa e aumentada aos poucos. Cuidado especial com valproato em mulheres em idade fértil. No plantão, crise prolongada ou crises seguidas sem recuperar a consciência pedem o protocolo de estado de mal.',
    secoes: [
      {
        titulo: 'Escolha do fármaco (PCDT)',
        itens: [
          'Crise focal: carbamazepina, fenitoína ou valproato. Idoso: lamotrigina ou gabapentina.',
          'Crise generalizada tônico-clônica: valproato segue como 1ª escolha.',
          'Ausência típica: etossuximida. Mioclônica: clonazepam (sozinho ou associado).',
        ],
      },
      {
        titulo: 'Doses de adulto (início → máximo)',
        itens: [
          'Carbamazepina: 200 mg/dia, +200 mg por semana, até 1.800 mg/dia.',
          'Ácido valproico: 250 mg/dia, +250 mg a cada 3 dias, até 3.000 mg/dia.',
          'Fenitoína: 100 mg/dia, +100 mg por semana, até 500 mg/dia.',
          'Fenobarbital: 50 mg/dia, +50 mg por semana, até 300 mg/dia.',
          'Lamotrigina: 25 mg/dia por 2 semanas, 50 mg/dia por 2 semanas, depois +50–100 mg a cada 1–2 semanas, até 500 mg/dia.',
          'Topiramato: 25 mg/dia, +25–50 mg por semana, até 400 mg/dia.',
          'Levetiracetam (adjuvante na crise focal; mioclônica juvenil): 1.000 mg/dia em 2 tomadas, +1.000 mg/dia a cada 2–4 semanas, até 3.000 mg/dia.',
        ],
      },
      {
        titulo: 'Mulher em idade fértil',
        itens: [
          'Decisão compartilhada. Evitar valproato sempre que possível; se inevitável, a menor dose eficaz (de preferência até 500–600 mg/dia).',
          'Quem planeja engravidar deve ajustar o tratamento bem antes da concepção, com o menor número de fármacos.',
          'Carbamazepina, fenitoína e fenobarbital reduzem o efeito do anticoncepcional oral: considerar DIU.',
        ],
      },
      {
        titulo: 'Estado de mal epiléptico (plantão)',
        itens: [
          'ABC, glicemia capilar, acesso venoso e monitorização.',
          '1ª linha: diazepam EV 5–10 mg, repetir se preciso, máx. 20 mg, a no máximo 5 mg/min.',
          '2ª linha: fenitoína EV 15–20 mg/kg (≤50 mg/min, com monitor de ECG e PA) ou fenobarbital EV 15 mg/kg.',
          'Sem resposta em 30 minutos: UTI, anestesia geral (midazolam, propofol ou tiopental) com EEG contínuo.',
        ],
      },
    ],
    referencias: ['pcdt-epilepsia-2018'],
    harrison: 'cap. 418 (Convulsões e epilepsia)',
  },
  {
    id: 'depressao',
    nome: 'Depressão',
    sistema: 'psiquiatria',
    catalogo: 'Depressão',
    resumo: 'Classificar a gravidade e avaliar risco de suicídio em toda consulta. Leve: medidas não farmacológicas primeiro. Moderada a grave: antidepressivo (ISRS na maioria) com psicoterapia, mantido 6–9 meses após a resposta.',
    secoes: [
      {
        titulo: 'Avaliação',
        itens: [
          'Rastreio com PHQ-9 (há calculadora no app). Gravidade pelo número de sintomas, intensidade e prejuízo funcional.',
          'Perguntar sempre sobre ideação suicida, plano e tentativas. Afastar transtorno bipolar (episódio de euforia prévio) antes de iniciar antidepressivo.',
          'Investigar causas clínicas e uso de álcool e outras substâncias.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Leve: psicoeducação, atividade física, sono, rede de apoio e psicoterapia por pelo menos 6 semanas; antidepressivo se persistir ou se houver episódio prévio moderado/grave.',
          'Moderada ou grave: antidepressivo, de preferência com psicoterapia.',
          'Doses (início → faixa/dia): fluoxetina 10–20 → 20–80 mg; sertralina 25 → 50–200 mg; escitalopram 5–10 → 10–20 mg; citalopram 10–20 → 20–40 mg; amitriptilina 25 → 75–300 mg; nortriptilina 10 → 25–100 mg (mínima efetiva 75 mg).',
          'Gestante: fluoxetina ou sertralina; evitar paroxetina. Idoso: evitar amitriptilina e clomipramina, e esperar 8 a 12 semanas antes de concluir falha.',
          'Consultas semanais nas primeiras semanas. Sem resposta após 4–8 semanas em dose adequada e com boa adesão: aumentar a dose, associar ou trocar.',
          'Tricíclico: ECG antes se dose alta (amitriptilina ≥100 mg ou nortriptilina ≥62,5 mg/dia) ou se houver risco cardíaco.',
        ],
      },
      {
        titulo: 'Duração',
        itens: [
          'Fase aguda 2–3 meses; continuação 4–9 meses. Manter a dose eficaz por 6–9 meses após a remissão e retirar aos poucos, em cerca de 4 semanas.',
          'Alto risco de recorrência (≥3 episódios, sintomas residuais, recaída anterior ao parar): pelo menos 2 anos.',
        ],
      },
      {
        titulo: 'Quando encaminhar',
        itens: [
          'Ideação suicida persistente; sintomas psicóticos; episódios graves prévios (tentativa, internação); uso grave de substâncias; falha de duas estratégias por ≥8 semanas cada.',
          'Risco iminente de suicídio é urgência: não deixar a pessoa sozinha e acionar o serviço de emergência ou o CAPS.',
        ],
      },
    ],
    referencias: ['ms-linha-depressao-2022', 'telessauders-depressao'],
    harrison: 'cap. 444 (Transtornos psiquiátricos)',
  },
  {
    id: 'ansiedade',
    nome: 'Ansiedade generalizada e pânico',
    sistema: 'psiquiatria',
    catalogo: 'Ansiedade',
    resumo: 'Terapia cognitivo-comportamental e ISRS são a base. Benzodiazepínico é 2ª linha e exige cautela pelo risco de dependência. Manter o remédio pelo menos 1 ano após a remissão.',
    secoes: [
      {
        titulo: 'Avaliação',
        itens: [
          'Rastreio com GAD-7 (há calculadora no app). Afastar causas clínicas (tireoide, arritmia, substâncias, cafeína) e depressão associada.',
          'Pânico: crises súbitas de medo intenso com sintomas físicos, preocupação com novas crises e evitação.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'TAG: TCC; 1ª linha ISRS (sertralina, escitalopram, paroxetina, citalopram) ou IRSN (venlafaxina, duloxetina).',
          'Pânico: TCC é 1ª linha; ISRS (fluoxetina, sertralina, paroxetina, escitalopram) ou venlafaxina.',
          'Doses (início → faixa/dia): sertralina 25 → 50–200 mg; escitalopram 5–10 → 10–20 mg; fluoxetina 10–20 → 20–80 mg; paroxetina 10 → 20–60 mg.',
          'Benzodiazepínicos: 2ª linha, com cautela, pelo risco de dependência. Se associar no início, por até cerca de 3 semanas, enquanto o ISRS não faz efeito.',
          'Fobia só de desempenho (falar em público): propranolol 20–80 mg, 30 minutos antes. Não trata a ansiedade em si.',
        ],
      },
      {
        titulo: 'Seguimento e duração',
        itens: [
          'Retorno 1 semana após iniciar, reavaliar em 4 semanas e, depois da remissão, mensalmente.',
          'Manter pelo menos 1 ano após a remissão (geralmente 1–2 anos) e retirar aos poucos, nunca de forma abrupta.',
        ],
      },
      {
        titulo: 'Quando encaminhar',
        itens: ['Falha de duas estratégias eficazes por ≥8 semanas; uso grave de substâncias; ideação suicida persistente.'],
      },
    ],
    referencias: ['ms-linha-ansiedade', 'telessauders-ansiedade'],
    harrison: 'cap. 444 (Transtornos psiquiátricos)',
  },
  // ───────── Área 4: pediatria e GO clínica ─────────
  {
    id: 'otite-media-aguda',
    nome: 'Otite média aguda (criança)',
    sistema: 'pediatria',
    resumo: 'O diagnóstico é pela otoscopia, e o abaulamento da membrana timpânica é o sinal mais confiável. Antibiótico sempre abaixo de 6 meses; acima disso, só com critérios de gravidade. Nos demais casos, analgesia e reavaliação em 48–72 h.',
    secoes: [
      {
        titulo: 'Quando dar antibiótico',
        itens: [
          'Menor de 6 meses: sempre.',
          '6 a 24 meses: otorreia, otalgia intensa (>48 h ou de início rápido), doença bilateral, mau estado geral, toxemia, condição predisponente ou temperatura axilar >39 °C.',
          'Acima de 24 meses: os mesmos critérios, exceto a febre.',
          'Sem critério: analgésico, antitérmico e lavagem nasal com soro, e reavaliar em 48–72 h (observação vigiada).',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          '1ª escolha: amoxicilina 50–90 mg/kg/dia, de 8/8h (máx. 500 mg/dose pelo guia).',
          'Alternativa: amoxicilina-clavulanato 50–90 mg/kg/dia (de amoxicilina), de 8/8h, se falha ou uso recente de amoxicilina.',
          'Alergia a betalactâmico: azitromicina 12 mg/kg/dia, 1x/dia, por 5 dias (máx. 500 mg/dia).',
          'Dor: tratar sempre, com paracetamol, dipirona ou ibuprofeno na dose por peso (calculadora de antitérmicos).',
        ],
      },
    ],
    referencias: ['hcfmusp-antimicrobianos-aps-2024'],
    ferramenta: { rota: '/calculadoras/antibioticos', nome: 'Calcular antibiótico por peso' },
  },
  {
    id: 'faringoamigdalite',
    nome: 'Faringoamigdalite aguda',
    sistema: 'pediatria',
    catalogo: 'Faringite e sinusite',
    resumo: 'A maioria é viral. Usar o escore de Centor modificado (McIsaac) para decidir; tratar a estreptocócica para prevenir febre reumática: amoxicilina por 10 dias ou penicilina benzatina em dose única.',
    secoes: [
      {
        titulo: 'Viral ou bacteriana?',
        itens: [
          'Coriza, conjuntivite, tosse ou rouquidão sugerem vírus. Exsudato purulento sozinho não prova infecção bacteriana.',
          'Centor modificado: febre >38 °C, ausência de tosse, adenomegalia cervical anterior dolorosa, exsudato ou edema amigdaliano, idade 3–14 anos (+1); ≥45 anos (−1).',
        ],
      },
      {
        titulo: 'Tratamento da estreptocócica',
        itens: [
          'Criança: amoxicilina 50 mg/kg/dia de 8/8h (máx. 500 mg/dose) por 10 dias.',
          'Adulto: amoxicilina 500 mg de 8/8h por 10 dias.',
          'Dose única IM (boa opção se a adesão for duvidosa): penicilina benzatina 600.000 UI até 30 kg; 1.200.000 UI a partir de 30 kg.',
          'Alergia à penicilina: cefalexina (se a alergia não for anafilática) ou azitromicina 12 mg/kg/dia por 5 dias (adulto 500 mg/dia).',
        ],
      },
    ],
    referencias: ['hcfmusp-antimicrobianos-aps-2024'],
    ferramenta: { rota: '/calculadoras/antibioticos', nome: 'Calcular antibiótico por peso' },
  },
  {
    id: 'diarreia-aguda',
    nome: 'Diarreia aguda e desidratação (criança)',
    sistema: 'pediatria',
    resumo: 'Avaliar o grau de desidratação e escolher o plano A, B ou C. Soro de reidratação oral e zinco são a base; antibiótico só na disenteria com comprometimento do estado geral.',
    secoes: [
      {
        titulo: 'Qual plano',
        itens: [
          'Contar os sinais: irritado, olhos fundos, sede com avidez, sem lágrimas, boca seca, prega que volta devagar. Dois ou mais: plano B.',
          'Dois ou mais, com pelo menos um destes: letárgico ou inconsciente, não consegue beber, pulso fraco. É plano C.',
          'Na dúvida, usar o plano mais grave. Volumes pelo peso: tela do Plantão.',
        ],
      },
      {
        titulo: 'Plano A (sem desidratação, em casa)',
        itens: [
          'Manter a alimentação e o aleitamento. SRO após cada evacuação: <1 ano 50–100 mL; 1–10 anos 100–200 mL; >10 anos o quanto aceitar.',
          'Zinco 1x/dia por 10–14 dias: 10 mg/dia até 6 meses; 20 mg/dia de 6 meses a 5 anos.',
          'Não usar refrigerante nem chá ou suco adoçado. Ensinar os sinais de desidratação e de alarme.',
        ],
      },
      {
        titulo: 'Plano B (com desidratação, na unidade)',
        itens: [
          'SRO 50–100 mL/kg em 4–6 horas, em pequenas quantidades e com frequência, reavaliando até sumirem os sinais de desidratação.',
          'Vômitos persistentes: ondansetrona VO (6 meses–2 anos 2 mg; 2–10 anos 4 mg; >10 anos 8 mg).',
        ],
      },
      {
        titulo: 'Plano C (desidratação grave, EV)',
        itens: [
          'Expansão com SF 0,9% ou Ringer lactato: <1 ano 30 mL/kg em 1 h + 70 mL/kg em 5 h; >1 ano 30 mL/kg em 30 min + 70 mL/kg em 2,5 h.',
          'Recém-nascido e cardiopata grave <5 anos: 10 mL/kg, com velocidade ajustada à clínica.',
          'Depois: manutenção (Holliday-Segar, SG 5% + SF 0,9% 4:1) + reposição de perdas (começar com 50 mL/kg/dia); KCl 10% 2 mL para cada 100 mL da manutenção.',
        ],
      },
      {
        titulo: 'Remédios',
        itens: [
          'Antibiótico só na disenteria com comprometimento do estado geral ou cólera grave: até 10 anos/30 kg, azitromicina 10 mg/kg no 1º dia e 5 mg/kg por mais 4 dias, ou ceftriaxona 50 mg/kg IM 1x/dia por 3–5 dias. Acima de 10 anos/30 kg e adultos: ciprofloxacino 500 mg 12/12h por 3 dias. Reavaliar em 2 dias.',
          'Antidiarreico (loperamida) não deve ser usado.',
          'Metoclopramida é proibida em menores de 18 anos (Anvisa). Antiparasitário só em casos específicos.',
          'Probióticos com cepas estudadas (ex.: Saccharomyces boulardii) encurtam a diarreia em cerca de 1 dia.',
        ],
      },
    ],
    referencias: ['ms-diarreia-2023', 'sbp-diarreia-2023'],
    ferramenta: { rota: '/plantao/desidratacao', nome: 'Escolher o plano e calcular' },
  },
  {
    id: 'pre-eclampsia',
    nome: 'Pré-eclâmpsia',
    sistema: 'gestacao',
    catalogo: 'Hipertensão na gestação',
    resumo: 'Hipertensão após 20 semanas com proteinúria ou disfunção de órgão-alvo. Com sinais de gravidade, sulfato de magnésio; PA ≥160/110, baixar em 15–25% com nifedipino VO ou hidralazina EV. AAS e cálcio previnem nas gestantes de risco.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'PA ≥140/90 mmHg após 20 semanas + proteinúria (≥300 mg/24 h, proteína/creatinina ≥0,3 ou ≥2+ na fita).',
          'Ou, sem proteinúria, disfunção de órgão-alvo: plaquetas <150.000, TGO/TGP >40, creatinina >1,0, edema pulmonar, sintomas de iminência de eclâmpsia.',
        ],
      },
      {
        titulo: 'Sinais de gravidade',
        itens: [
          'PA ≥160/110 persistente após 15 min; HELLP (hemólise, enzimas hepáticas altas, plaquetas <100.000); oligúria (<500 mL/24 h); creatinina ≥1,0; dor torácica ou edema pulmonar.',
          'Iminência de eclâmpsia: cefaleia, escotomas, visão turva, dor epigástrica ou em hipocôndrio direito, hiper-reflexia.',
        ],
      },
      {
        titulo: 'Sulfato de magnésio',
        itens: [
          'Zuspan: 4 g EV lento (≈15–20 min) + 1 g/h em bomba (2 g/h se continuar sintomática).',
          'Pritchard: 4 g EV + 10 g IM (5 g em cada glúteo), depois 5 g IM a cada 4 h.',
          'Manter 24 h após o parto ou após a última convulsão. Antes de cada dose: reflexo patelar presente, FR ≥16 irpm e diurese ≥25 mL/h.',
          'Creatinina ≥1,0: metade da manutenção. Intoxicação: gluconato de cálcio 10% 10 mL (1 g) EV lento.',
        ],
      },
      {
        titulo: 'Crise hipertensiva (≥160/110)',
        itens: [
          'Nifedipino 10 mg VO (ação rápida, não retard), repetir a cada 20 min se preciso, máx. 30 mg.',
          'Ou hidralazina 5 mg EV, repetir a cada 20 min, máx. 30 mg.',
          'Meta: reduzir 15–25%, chegando a 140–150/90–100 mmHg, sem quedas bruscas.',
        ],
      },
      {
        titulo: 'Manutenção e prevenção',
        itens: [
          'Manutenção VO: metildopa 750–2.000 mg/dia; nifedipino retard 20–120 mg/dia; anlodipino 5–20 mg/dia.',
          'Prevenção em gestante de risco: AAS 100 mg à noite (início de preferência antes de 16 semanas, até 36 semanas) + carbonato de cálcio 1–2 g/dia. Suspender os dois se a pré-eclâmpsia for confirmada.',
        ],
      },
      {
        titulo: 'Quando interromper a gestação',
        itens: [
          'Sem sinais de gravidade: conduta expectante até 37 semanas.',
          'Com gravidade: resolver se HELLP, eclâmpsia refratária, descolamento de placenta, hipertensão refratária a 3 drogas, edema pulmonar, insuficiência renal ou comprometimento fetal.',
          '23–34 semanas estável: expectante com corticoide (betametasona 12 mg IM 24/24h, 2 doses) e MgSO4 para neuroproteção se o parto for antes de 32 semanas.',
        ],
      },
    ],
    referencias: ['rbehg-pe-2023'],
    ferramenta: { rota: '/plantao/pre-eclampsia', nome: 'Protocolo no Plantão' },
  },
  {
    id: 'diabetes-gestacional',
    nome: 'Diabetes gestacional',
    sistema: 'gestacao',
    resumo: 'Glicemia de jejum na 1ª consulta e TOTG 75 g entre 24 e 28 semanas se o jejum for <92. Tratar com dieta e atividade física; sem atingir as metas, insulina é a 1ª escolha.',
    secoes: [
      {
        titulo: 'Rastreamento e diagnóstico',
        itens: [
          'Glicemia de jejum na 1ª consulta: ≥126 mg/dL = diabetes prévio; 92–125 = diabetes gestacional; <92 → TOTG 75 g com 24–28 semanas.',
          'TOTG 75 g: diabetes gestacional se jejum ≥92, 1 h ≥180 ou 2 h ≥153 mg/dL (basta um valor).',
          'Pré-natal iniciado após 20 semanas: fazer o TOTG o quanto antes.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Metas: jejum <95, 1 h pós-refeição <140 e 2 h <120 mg/dL.',
          '1º: orientação nutricional, atividade física e glicemia capilar (jejum e pós-prandiais).',
          'Sem metas com essas medidas: tratamento farmacológico. Insulina é a 1ª escolha: dose total inicial de 0,3 a 1,0 UI/kg/dia, conforme a idade gestacional e a gravidade (SBD 2026; o Ministério da Saúde usa 0,5). Metformina é alternativa: 500 mg 1 ou 2x/dia, até 2.500 mg/dia.',
        ],
      },
      {
        titulo: 'Depois do parto',
        itens: ['Reavaliar 6–8 semanas após o parto, de preferência com TOTG 75 g. Risco alto de diabetes tipo 2 ao longo da vida.'],
      },
    ],
    referencias: ['opas-dmg-2017', 'sbd-dmg'],
  },
  {
    id: 'itu-gestacao',
    nome: 'Infecção urinária e bacteriúria na gestação',
    sistema: 'gestacao',
    catalogo: 'ITU na gestação',
    resumo: 'Pedir urocultura na 1ª consulta de pré-natal. Bacteriúria assintomática deve ser tratada na gestante (diferente da não gestante), guiada pelo antibiograma, com urocultura de controle.',
    secoes: [
      {
        titulo: 'Rastreio',
        itens: [
          'Urocultura na 1ª consulta. Positiva: tratar conforme antibiograma, mesmo sem sintomas.',
          'Controle: nova urocultura após o tratamento; se continuar positiva, tratar de novo. No alto risco, repetir 2 semanas após terminar.',
        ],
      },
      {
        titulo: 'Tratamento empírico (ajustar pelo antibiograma)',
        itens: [
          'Cefalexina 500 mg VO 6/6h por 5–7 dias.',
          'Amoxicilina 500 mg VO 8/8h por 5–7 dias.',
          'Fosfomicina 3 g VO em dose única.',
          'ITU de repetição na gestação: profilaxia com cefalexina 250 mg/dia.',
        ],
      },
      {
        titulo: 'Atenção',
        itens: ['Febre, dor lombar ou Giordano positivo sugerem pielonefrite: avaliação hospitalar e antibiótico EV.'],
      },
    ],
    referencias: ['hcfmusp-antimicrobianos-aps-2024'],
  },
  // ───────── Área 5: hemato, reumato, pele e urgências clínicas ─────────
  {
    id: 'anemia-ferropriva',
    nome: 'Anemia ferropriva',
    sistema: 'hemato',
    catalogo: 'Anemia ferropriva',
    resumo: 'Confirmar com hemograma e ferritina e sempre procurar a causa. Sulfato ferroso VO (adulto 120 mg/dia de ferro elementar; criança 3–6 mg/kg/dia), mantido 6 meses após a hemoglobina normalizar.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Anemia se Hb (g/dL) abaixo de: homem 13; mulher 12; gestante 11; criança de 6 a 59 meses 11; de 5 a 11 anos 11,5; de 12 a 14 anos 12.',
          'Ferritina <30 ng/mL, sem inflamação, sugere deficiência de ferro (o corte de 15 é específico, mas pouco sensível).',
          'Com inflamação, infecção, câncer ou doença hepática: dividir a ferritina por 3; resultado ≤20 sugere deficiência associada.',
        ],
      },
      {
        titulo: 'Procurar a causa',
        itens: [
          'Homem e mulher após a menopausa: investigar sangramento, principalmente para afastar câncer colorretal.',
          'Mulher em idade fértil: perdas menstruais e gestação. Criança: dieta pobre em ferro.',
          'Sem resposta após 8 semanas de tratamento correto: pesquisar H. pylori e outras causas de má absorção.',
        ],
      },
      {
        titulo: 'Ferro oral',
        itens: [
          'Sulfato ferroso: comprimido com 40 mg de ferro elementar; solução 25 mg/mL; xarope 5 mg/mL.',
          'Adulto: 120 mg/dia de ferro elementar (3 comprimidos). Criança: 3–6 mg/kg/dia (máx. 60 mg/dia). Gestante: 60–200 mg/dia + ácido fólico 400 mcg/dia.',
          'Tomar 1 h antes ou 2 h depois das refeições, com água ou suco de laranja; se der enjoo, pode tomar junto da refeição.',
          'Separar de antiácidos, IBP, cálcio, leite, café e chá. Fezes escuras são esperadas.',
        ],
      },
      {
        titulo: 'Resposta e duração',
        itens: [
          'A Hb sobe até cerca de 2 g/dL em 3 semanas e normaliza em 6 a 8 semanas, se não houver perda contínua.',
          'Manter por 6 meses depois que a Hb normalizar, para repor o estoque.',
          'Hb a cada 8 semanas e ferritina a cada 3 meses durante o tratamento.',
        ],
      },
      {
        titulo: 'Ferro venoso',
        itens: [
          'Intolerância ou falha do ferro oral, doença inflamatória intestinal, cirurgia bariátrica, diálise.',
          'Sacarato de hidróxido férrico. Déficit (mg) = (Hb desejada − Hb atual) × peso (kg) × 2,4 + 500.',
          'Até 300 mg por dose, infundido em 30 min, com intervalo mínimo de 48 h, em ambiente hospitalar.',
        ],
      },
    ],
    referencias: ['pcdt-anemia-ferro-2014'],
    harrison: 'cap. 93 (Anemia ferropriva e outras anemias hipoproliferativas)',
  },
  {
    id: 'trombose-venosa-profunda',
    nome: 'Trombose venosa profunda',
    sistema: 'hemato',
    catalogo: 'Trombose venosa (TVP)',
    resumo: 'Escore de Wells com D-dímero para decidir o ultrassom. A maioria trata em casa com anticoagulante oral direto. Provocada por fator transitório: 3 a 6 meses; não provocada: por tempo indefinido.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Wells de baixa probabilidade com D-dímero negativo: TVP excluída, sem ultrassom.',
          'Acima de 50 anos, o corte do D-dímero pode ser ajustado pela idade (idade × 10).',
          'Alta probabilidade ou D-dímero positivo: ultrassom com Doppler. Se negativo com suspeita alta, repetir em 3 a 7 dias.',
          'TVP distal (abaixo do joelho) progride para segmento proximal em até 20%: manejo semelhante ao da proximal.',
        ],
      },
      {
        titulo: 'Anticoagulante oral direto (preferido)',
        itens: [
          'Rivaroxabana 15 mg 12/12h por 21 dias, depois 20 mg 1x/dia. Não precisa de heparina antes.',
          'Apixabana 10 mg 12/12h na fase inicial (7 dias pela bula), depois 5 mg 12/12h. Não precisa de heparina antes.',
          'Edoxabana 60 mg/dia ou dabigatrana 150 mg 12/12h, sempre depois de pelo menos 5 dias de heparina.',
          'Edoxabana 30 mg se ClCr 15–50, peso ≤60 kg ou inibidor de P-gp. Não usar DOAC com ClCr <15 (dabigatrana: <30).',
        ],
      },
      {
        titulo: 'Heparina e varfarina',
        itens: [
          'Heparina não fracionada EV: 80 U/kg em bólus + 18 U/kg/h, ajustando para TTPa 1,5 a 2,5 vezes o basal.',
          'Varfarina desde o 1º dia, junto com a heparina por pelo menos 5 dias, até INR 2–3 em 2 dias seguidos. Nunca começar só com varfarina.',
          'Meta de INR: 2 a 3.',
        ],
      },
      {
        titulo: 'Duração',
        itens: [
          'Provocada por fator transitório (cirurgia, imobilização): 3 a 6 meses.',
          'Não provocada: tempo indefinido; após a fase inicial pode-se usar dose reduzida (rivaroxabana 10 mg/dia ou apixabana 2,5 mg 12/12h).',
          'Recorrente ou com fator de risco persistente: tempo indefinido.',
        ],
      },
      {
        titulo: 'Onde tratar',
        itens: [
          'TVP não complicada: em casa, de preferência com DOAC, exceto se alto risco de sangramento.',
          'Filtro de veia cava só se houver contraindicação formal à anticoagulação; não colocar em quem já está anticoagulado.',
        ],
      },
    ],
    referencias: ['sbacv-tev'],
    harrison: 'cap. 273 (Trombose venosa profunda e tromboembolismo pulmonar)',
  },
  {
    id: 'gota',
    nome: 'Gota',
    sistema: 'reumato',
    catalogo: 'Gota',
    resumo: 'Na crise, colchicina em dose baixa, AINE ou prednisona, o quanto antes. Fora da crise, alopurinol começando em 100 mg, com profilaxia, até o ácido úrico ficar abaixo de 6 mg/dL.',
    secoes: [
      {
        titulo: 'Crise',
        itens: [
          'Colchicina: 1 mg + 0,5 mg 1 hora depois; após 12 h, 0,5 mg 3x/dia até melhorar. Começar nas primeiras 12–36 h. TFG <50: metade da dose; TFG <30: não usar.',
          'Ou AINE: naproxeno 500 mg 12/12h ou indometacina 50 mg 8/8h (evitar na doença renal).',
          'Ou prednisona 30–35 mg/dia por 5 dias.',
          'Uma ou duas articulações: corticoide intra-articular, depois de afastar artrite séptica.',
          'Gelo local por 20 min, 3x/dia, e repouso da articulação.',
        ],
      },
      {
        titulo: 'Quando baixar o ácido úrico',
        itens: [
          'Tofos, 2 ou mais crises por ano, litíase urinária ou DRC estágio 2 a 5.',
          'Considerar já após a 1ª crise se <40 anos, ácido úrico >8 mg/dL ou comorbidades (hipertensão, doença coronária, IC, insuficiência renal).',
          'Não iniciar durante a crise (esperar 2 a 4 semanas). Quem já usa alopurinol não deve parar na crise.',
        ],
      },
      {
        titulo: 'Alopurinol',
        itens: [
          '100 mg/dia, subindo 100 mg a cada 2–4 semanas até a meta; máximo de 800 mg/dia.',
          'Doença renal crônica grave: começar com 50 mg e subir 50 mg a cada 3–5 semanas.',
          'Meta: ácido úrico <6 mg/dL; <5 mg/dL se houver tofos.',
          'Ácido úrico, hemograma e transaminases mensais no início; depois, ácido úrico a cada 6 meses.',
        ],
      },
      {
        titulo: 'Profilaxia ao iniciar o alopurinol',
        itens: [
          'Colchicina 0,5–1 mg/dia (alternativas: naproxeno 250 mg 12/12h ou prednisona ≤10 mg/dia).',
          'Manter por pelo menos 6 meses e por 3 meses após atingir a meta.',
        ],
      },
      {
        titulo: 'Estilo de vida',
        itens: ['Perder peso e fazer exercício; reduzir carnes, vísceras, frutos do mar, refrigerantes e bebidas açucaradas; evitar álcool, sobretudo cerveja.'],
      },
    ],
    referencias: ['rbmfc-gota-2017', 'telessauders-gota', 'sbr-sbpc-urato-2024'],
    harrison: 'cap. 365 (Gota e outras artropatias associadas a cristais)',
  },
  {
    id: 'osteoporose',
    nome: 'Osteoporose',
    sistema: 'reumato',
    catalogo: 'Osteoporose',
    resumo: 'Diagnóstico por T-score ≤−2,5 ou fratura por fragilidade. Cálcio e vitamina D com alendronato 70 mg por semana; reavaliar após 5 anos.',
    secoes: [
      {
        titulo: 'Diagnóstico (PCDT 2025)',
        itens: [
          'T-score ≤−2,5 na coluna, colo femoral, quadril total ou rádio, em mulher pós-menopausa ou homem >50 anos.',
          'Fratura por fragilidade (trauma mínimo), independentemente do T-score.',
          'T-score entre −1,0 e −2,49 com risco no FRAX acima do limiar de intervenção.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Cálcio: 500–1.400 mg/dia de cálcio elementar, no máximo 500 mg por tomada.',
          'Vitamina D: 800–1.000 UI/dia ou 7.000 UI/semana; a partir de 60 anos, até 2.000 UI/dia (14.000 UI/semana).',
          'Preferencial: alendronato 70 mg 1x/semana (ou 10 mg/dia) ou risedronato 35 mg 1x/semana.',
          'Intolerância ou dificuldade de engolir: ácido zoledrônico 5 mg EV 1x/ano.',
          'Raloxifeno 60 mg/dia só em casos restritos. Osteoporose grave com falha: romosozumabe 210 mg SC por mês, por 12 meses, seguido de bisfosfonato.',
        ],
      },
      {
        titulo: 'Como tomar o alendronato',
        itens: [
          'Em jejum, pelo menos 30 min antes do café e de outros remédios, com um copo de água (200 mL).',
          'Ficar sentado ou em pé por 30 a 60 minutos depois.',
          'Não usar com ClCr <35 mL/min, hipocalcemia, gestação, amamentação ou se não conseguir ficar sentado. Na DRC estágios 4 e 5, o PCDT não indica tratamento medicamentoso.',
        ],
      },
      {
        titulo: 'Duração e seguimento',
        itens: [
          'Bisfosfonato oral por 5 anos; EV por 3 anos. Alto risco (T-score <−3,0 ou fraturas): até 10 anos (oral) ou 6 (EV).',
          'Após 5 anos de oral, pode-se fazer pausa de 1 a 2 anos (risco de fratura atípica de fêmur e osteonecrose de mandíbula).',
          'Densitometria a cada 1 a 2 anos até estabilizar, sempre no mesmo aparelho.',
        ],
      },
    ],
    referencias: ['pcdt-osteoporose-2025'],
    harrison: 'cap. 404 (Osteoporose)',
  },
  {
    id: 'escabiose',
    nome: 'Escabiose (sarna)',
    sistema: 'pele',
    catalogo: 'Escabiose',
    resumo: 'Permetrina 5% no corpo todo, repetida após 7 dias. Ivermectina 200 mcg/kg é alternativa. Tratar todos os contatos ao mesmo tempo, mesmo sem coceira.',
    secoes: [
      {
        titulo: 'Tratamento',
        itens: [
          'Permetrina 5% (1ª escolha, acima de 2 meses): aplicar do pescoço para baixo, à noite, incluindo entre os dedos, sob as unhas e as dobras; retirar no banho. Repetir após 7 dias.',
          'Ivermectina 0,2 mg/kg (200 mcg/kg) VO em dose única, repetida após 7 a 14 dias, quando o tópico não puder ser usado. Comprimido de 6 mg na Rename.',
          'Ivermectina não é indicada para crianças com menos de 15 kg nem na gestação (bula).',
        ],
      },
      {
        titulo: 'Escabiose crostosa',
        itens: ['Sempre tópico + oral: permetrina a cada 2 a 3 dias por 1 a 2 semanas + ivermectina 0,2 mg/kg nos dias 1, 2 e 8 (casos mais intensos: 5 ou 7 doses).'],
      },
      {
        titulo: 'Contatos e ambiente',
        itens: [
          'Tratar ao mesmo tempo os contatos da casa e parcerias sexuais, mesmo sem sintomas.',
          'Lavar roupas de cama e de uso pessoal usadas nos últimos dias.',
        ],
      },
    ],
    referencias: ['telessauders-escabiose'],
    harrison: 'cap. 452 (Infestações por ectoparasitas e lesões por artrópodes)',
  },
  {
    id: 'erisipela-celulite',
    nome: 'Erisipela e celulite',
    sistema: 'pele',
    catalogo: 'Erisipela e celulite',
    resumo: 'Diagnóstico clínico; na dúvida, tratar como celulite. Cefalexina ou amoxicilina-clavulanato por 5 a 7 dias, elevando o membro e tratando a porta de entrada.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Erisipela: placa vermelha com borda elevada e bem delimitada. Celulite: bordas mal definidas e mais profunda.',
          'Marcar a borda com caneta para acompanhar a evolução.',
        ],
      },
      {
        titulo: 'Internar se',
        itens: ['Sinais de sepse ou choque, progressão rápida, dor desproporcional ao exame ou sinais de infecção necrotizante: internação e avaliação cirúrgica imediatas.'],
      },
      {
        titulo: 'Antibiótico (5 a 7 dias)',
        itens: [
          'Adulto: cefalexina 1 g VO 6/6h ou amoxicilina-clavulanato 500/125 mg VO 8/8h.',
          'Criança: cefalexina 100 mg/kg/dia de 6/6h (máx. 1 g/dose) ou amoxicilina-clavulanato 50–90 mg/kg/dia de 8/8h.',
        ],
      },
      {
        titulo: 'Medidas gerais',
        itens: [
          'Elevar o membro acometido.',
          'Procurar e tratar a porta de entrada: frieira (tinea pedis), onicomicose, feridas.',
          'Controlar diabetes, insuficiência venosa, edema e eczema.',
        ],
      },
    ],
    referencias: ['hcfmusp-antimicrobianos-aps-2024'],
    ferramenta: { rota: '/calculadoras/antibioticos', nome: 'Calcular antibiótico por peso (criança)' },
    harrison: 'cap. 124 (Infecções da pele, dos músculos e dos tecidos moles)',
  },
  {
    id: 'anafilaxia',
    nome: 'Anafilaxia',
    sistema: 'urgencia',
    resumo: 'Adrenalina IM na coxa é o primeiro e mais importante remédio, sem esperar: 0,01 mg/kg (máx. 0,5 mg no adulto e 0,3 mg na criança), repetindo a cada 5 a 15 minutos. Anti-histamínico e corticoide são só complementos.',
    secoes: [
      {
        titulo: 'Reconhecer',
        itens: [
          'Reação aguda, de minutos a poucas horas após a exposição, com pele ou mucosas (urticária, angioedema) e falta de ar, chiado, queda da PA ou vômitos intensos.',
          'Exposição a alérgeno conhecido seguida de queda da PA, broncoespasmo ou edema de laringe também é anafilaxia, mesmo sem lesão de pele.',
        ],
      },
      {
        titulo: 'Conduta imediata',
        itens: [
          'Adrenalina 1 mg/mL IM na face anterolateral da coxa: adulto e adolescente 0,2–0,5 mg; criança 0,01 mg/kg (0,01 mL/kg), máx. 0,3 mg. Repetir a cada 5–15 min se preciso.',
          'Deitar com as pernas elevadas; não deixar levantar ou sentar de repente.',
          'Oxigênio por cateter ou máscara.',
          'Acesso venoso e volume: adulto 1–2 L de SF 0,9% ou Ringer rápido; criança 5–10 mL/kg nos primeiros 5 min e 30 mL/kg na 1ª hora.',
        ],
      },
      {
        titulo: 'Complementos',
        itens: [
          'Broncoespasmo: salbutamol 100 mcg com espaçador, adulto 4–8 jatos a cada 20 min; criança 1 jato a cada 2 kg (máx. 10).',
          'Difenidramina 25–50 mg EV (criança 1 mg/kg, máx. 50 mg): alivia a pele, não trata o choque.',
          'Corticoide (metilprednisolona 1–2 mg/kg/dia EV ou prednisona 0,5–1 mg/kg/dia VO): papel incerto, pode reduzir reação bifásica.',
        ],
      },
      {
        titulo: 'Sem resposta',
        itens: ['Hipotensão que não melhora com volume e várias doses IM: adrenalina EV em infusão, só em ambiente monitorizado (UTI ou sala de emergência).'],
      },
      {
        titulo: 'Na alta',
        itens: [
          'Plano de ação por escrito e encaminhamento ao alergista para investigar a causa.',
          'Quando indicado, adrenalina autoinjetável: 0,15 mg (7,5–25 kg) ou 0,3 mg (≥25 kg).',
        ],
      },
    ],
    referencias: ['consenso-alergia-alimentar-2018'],
    ferramenta: { rota: '/plantao/anafilaxia', nome: 'Calcular adrenalina no Plantão' },
    harrison: 'cap. 346 (Anafilaxia)',
  },
  {
    id: 'hipercalemia',
    nome: 'Hipercalemia',
    sistema: 'urgencia',
    resumo: 'K >6,5 mEq/L ou alteração no ECG é urgência: gluconato de cálcio se o ECG estiver alterado, insulina com glicose e beta-2 para levar o potássio para dentro da célula, e retirar o excesso. Afastar pseudo-hipercalemia.',
    secoes: [
      {
        titulo: 'Quando é urgência',
        itens: [
          'Sintomas, alteração no ECG (T apiculada, QRS alargado), arritmia ou K >6,5 mEq/L.',
          'K >5,5 mEq/L com insuficiência renal, oligúria, lise celular, sangramento digestivo ou cirurgia de urgência.',
        ],
      },
      {
        titulo: '1. Proteger o coração (ECG alterado)',
        itens: [
          'Gluconato de cálcio 10% 10–20 mL em 100 mL de SF ou SG 5%, em 2–5 min (em 30 min se usa digitálico).',
          'Com K >6,5 mEq/L, o protocolo da Ebserh (HUAC-UFCG, 2024) indica cálcio mesmo com ECG normal.',
          'Repetir após 5 min se o ECG continuar alterado. Não baixa o potássio; efeito de 30 a 60 min.',
        ],
      },
      {
        titulo: '2. Levar o potássio para dentro da célula',
        itens: [
          'Insulina regular 10 UI + 100 mL de glicose 50% (ou 500 mL de SG 10%) EV em 10–30 min, até de 4/4h. Glicemia >250 mg/dL: insulina sem glicose. Glicemia capilar a cada 4–6 h.',
          'Salbutamol 10 a 20 mg nebulizado em 15 min (2 a 4 mL da solução de 5 mg/mL + 4 mL de SF), sempre junto com a insulina. A dose de asma (10 gotas, cerca de 2,5 mg) é pouca aqui.',
          'Bicarbonato de sódio 8,4% 1 mEq/kg EV em 15–20 min só se houver acidose metabólica.',
        ],
      },
      {
        titulo: '3. Retirar o excesso',
        itens: [
          'Furosemida 40–80 mg EV, se hipervolemia ou hipertensão.',
          'Poliestirenossulfonato de cálcio 15–30 g VO a cada 4–6 h (não usar em íleo, obstrução ou pós-operatório).',
          'Onde houver: ciclossilicato de zircônio sódico 10 g VO 3x/dia (HC-UFMG).',
          'Diálise se refratária ou em DRC terminal.',
        ],
      },
      {
        titulo: 'Também',
        itens: [
          'Suspender IECA, BRA, espironolactona e outros poupadores de potássio, AINE, betabloqueador não seletivo, digital, heparina e trimetoprim.',
          'Pseudo-hipercalemia (assintomático, ECG normal, sem causa): repetir a coleta sem garrote; pensar em hemólise, plaquetas >1 milhão ou leucócitos >100 mil.',
        ],
      },
    ],
    referencias: ['huac-hipercalemia-2024', 'afya-hipercalemia-2022', 'hcufmg-ciclossilicato-2025', 'hgec-potassio-2020'],
    ferramenta: { rota: '/plantao/hipercalemia', nome: 'Protocolo no Plantão' },
    harrison: 'cap. 49 (Distúrbios hidreletrolíticos)',
  },
  // ───────── Área 6A: infectologia no Brasil ─────────
  {
    id: 'hiv-profilaxias',
    nome: 'HIV: PEP e PrEP',
    sistema: 'infeccoes',
    catalogo: 'HIV: PEP e PrEP',
    resumo: 'PEP: começar o quanto antes, em até 72 h, com tenofovir/lamivudina + dolutegravir por 28 dias. PrEP: tenofovir/entricitabina diária (ou 2+1+1 para quem tem indicação), a partir de 15 anos e 35 kg, com ClCr ≥60.',
    secoes: [
      {
        titulo: 'PEP: quando indicar',
        itens: [
          'Quatro perguntas, todas com "sim": o material é de risco? A exposição é de risco? Chegou em até 72 h? A pessoa exposta é não reagente no teste rápido de HIV?',
          'Fazer teste rápido de HIV antes. Pesquisar também sífilis, hepatites B e C e gravidez.',
        ],
      },
      {
        titulo: 'PEP: esquema (28 dias)',
        itens: [
          'Preferencial, inclusive na gestante: tenofovir/lamivudina (TDF/3TC) 300/300 mg 1x/dia + dolutegravir 50 mg 1x/dia.',
          'Sem tenofovir: zidovudina/lamivudina 300/150 mg 12/12h + dolutegravir.',
          'Sem dolutegravir: TDF/3TC + darunavir 800 mg + ritonavir 100 mg 1x/dia.',
          'Com rifampicina, carbamazepina, fenitoína ou fenobarbital: dolutegravir 50 mg de 12/12h.',
          'Dispensar o tratamento inteiro. Repetir o teste de HIV em 30 dias e na consulta de 12 semanas.',
        ],
      },
      {
        titulo: 'PEP: hepatite B e IST',
        itens: [
          'HBsAg não reagente e suscetível: vacina contra hepatite B, de preferência nas primeiras 24 h; imunoglobulina (0,06 mL/kg IM) em situações específicas, como violência sexual.',
          'Violência sexual: penicilina benzatina 2,4 milhões UI, ceftriaxona 500 mg IM + azitromicina 1 g, e metronidazol (não no 1º trimestre). Oferecer anticoncepção de emergência.',
        ],
      },
      {
        titulo: 'PrEP',
        itens: [
          'Para pessoas a partir de 15 anos e ≥35 kg, sexualmente ativas e com maior vulnerabilidade ao HIV.',
          'Tenofovir/entricitabina (TDF/FTC) 300/200 mg. Diária: 2 comprimidos no 1º dia e depois 1 por dia.',
          'Proteção: em 7 dias para mulheres cis, pessoas trans designadas femininas e quem usa estradiol; em 2 h para os demais.',
          'Sob demanda (2+1+1): 2 comprimidos de 2 a 24 h antes, 1 após 24 h e 1 após 48 h. Só para homens cis, pessoas não binárias designadas masculinas e mulheres trans ou travestis sem estradiol, com relações menos de 2 vezes por semana.',
          'Contraindicações: HIV reagente ou ClCr <60 mL/min. Creatinina obrigatória a partir de 30 anos ou com fator de risco.',
          'Primeira dispensação para 30 dias; depois, consultas a cada 4 meses com teste de HIV e de IST.',
          'Para parar: manter 7 dias (mulheres cis e uso de estradiol) ou 2 dias (demais) após a última exposição.',
        ],
      },
    ],
    referencias: ['pcdt-pep-2024', 'pcdt-prep-2025'],
    harrison: 'cap. 197 (Doenças causadas pelo HIV)',
  },
  {
    id: 'hiv-tratamento',
    nome: 'HIV: tratamento inicial',
    sistema: 'infeccoes',
    catalogo: 'HIV: tratamento',
    resumo: 'Iniciar a TARV no mesmo dia ou em até 7 dias, sem esperar CD4 e carga viral, com tenofovir/lamivudina + dolutegravir. Carga viral em 8 semanas; meta indetectável.',
    secoes: [
      {
        titulo: 'Quando e com o quê',
        itens: [
          'No mesmo dia do diagnóstico ou em até 7 dias, qualquer que seja o CD4.',
          'Preferencial: tenofovir/lamivudina 300/300 mg + dolutegravir 50 mg, 1x/dia.',
          'Sem dolutegravir: darunavir/ritonavir ou efavirenz.',
          'TFGe <60: não usar tenofovir; usar abacavir (só se HLA-B*5701 negativo) ou zidovudina.',
        ],
      },
      {
        titulo: 'Tuberculose e meningites',
        itens: [
          'Com tuberculose: dolutegravir 50 mg de 12/12h, até 15 dias após terminar o tratamento da TB. A rifampicina contraindica os inibidores de protease.',
          'Meningite tuberculosa ou criptocócica: iniciar a TARV entre 4 e 6 semanas após o tratamento da infecção.',
        ],
      },
      {
        titulo: 'Exames e seguimento',
        itens: [
          'Iniciais: CD4, carga viral, hemograma, função renal e hepática, glicemia, lipídios, sífilis, hepatites virais, toxoplasmose, Chagas e radiografia de tórax.',
          'CD4 <200 ou doença avançada: LF-LAM e antígeno criptocócico (CrAg).',
          'Prova tuberculínica ou IGRA se CD4 >350; com CD4 <350, avaliar tratamento preventivo da TB sem exigir o teste.',
          'Carga viral 8 semanas após iniciar ou trocar o esquema; depois, a cada 6 meses. Falha virológica: carga viral confirmada >200 cópias/mL.',
        ],
      },
      {
        titulo: 'Profilaxia de infecções oportunistas',
        itens: [
          'Pneumocistose, se CD4 <200, candidíase oral ou febre há mais de 2 semanas: sulfametoxazol-trimetoprima 800/160 mg 3x/semana. Alternativa: dapsona 100 mg/dia.',
          'Toxoplasmose, se CD4 <100: sulfametoxazol-trimetoprima 800/160 mg 1x/dia (já cobre a pneumocistose).',
          'Micobactéria não tuberculosa (MAC), se CD4 <50 e sem TARV: azitromicina 1.250–1.500 mg 1x/semana.',
          'Suspender com boa resposta à TARV e CD4 >200 por mais de 3 meses.',
        ],
      },
      {
        titulo: 'Pneumocistose: tratamento',
        itens: [
          'Sulfametoxazol-trimetoprima, 15–20 mg/kg/dia de trimetoprima, divididos de 6/6h ou 8/8h, por 21 dias (IV se PaO2 <70 mmHg).',
          'PaO2 <70 mmHg em ar ambiente: prednisona 40 mg de 12/12h por 5 dias, depois reduzir à metade a cada 5 dias, até 21 dias.',
        ],
      },
      {
        titulo: 'Terapia dupla (lamivudina 300 mg + dolutegravir 50 mg)',
        itens: [
          'É troca para quem já está indetectável, nunca esquema inicial. Exige todos: carga viral ≤50 há 12 meses ou mais, boa adesão, sem falha nem resistência prévia, sem hepatite B (e vacinado), sem tuberculose, não gestante e TFGe >30.',
          'Indicada quando há risco renal, osteopenia ou osteoporose. Comprimido combinado no SUS: a partir de 40 anos, ou de 12 a 17 anos com mais de 40 kg.',
        ],
      },
    ],
    referencias: ['pcdt-hiv-2024', 'pcdt-hiv-modulo2-2024', 'ms-nt-91-2025-hiv-dupla'],
    harrison: 'cap. 197 (Doenças causadas pelo HIV)',
  },
  {
    id: 'hepatite-b',
    nome: 'Hepatite B crônica',
    sistema: 'infeccoes',
    catalogo: 'Hepatite B',
    resumo: 'Tratar com HBV-DNA ≥2.000 UI/mL e ALT alta, cirrose, fibrose avançada e outras situações do PCDT. Tenofovir (TDF) 300 mg/dia é a 1ª escolha, inclusive na gestação.',
    secoes: [
      {
        titulo: 'Quem tratar',
        itens: [
          'HBV-DNA ≥2.000 UI/mL e ALT ≥52 U/L (homem) ou ≥37 U/L (mulher), em 2 dosagens com 3 meses de intervalo.',
          'HBV-DNA ≥2.000 com ALT normal: tratar se a elastografia mostrar >9 kPa.',
          'Cirrose ou fibrose avançada, qualquer carga viral.',
          'Também: HBeAg reagente após os 30 anos, história familiar de hepatocarcinoma, coinfecção com HIV, HCV ou HDV, imunossupressão ou quimioterapia e gestante com carga viral alta.',
        ],
      },
      {
        titulo: 'Medicamentos',
        itens: [
          'Tenofovir (TDF) 300 mg 1x/dia, com ou sem comida. Corrigir a dose se ClCr <50.',
          'Entecavir 0,5 mg/dia em jejum quando o TDF deve ser evitado (1 mg na cirrose descompensada). Não usar na gestação, na amamentação nem após uso de lamivudina.',
          'Tenofovir alafenamida (TAF) 25 mg/dia quando nem TDF nem entecavir puderem ser usados.',
        ],
      },
      {
        titulo: 'Recém-nascido de mãe HBsAg reagente',
        itens: ['Vacina contra hepatite B e imunoglobulina (IGHAHB) nas primeiras 12 horas, em locais diferentes.'],
      },
    ],
    referencias: ['pcdt-hepatite-b-2023'],
    harrison: 'cap. 334 (Hepatite crônica)',
  },
  {
    id: 'hepatite-c',
    nome: 'Hepatite C',
    sistema: 'infeccoes',
    catalogo: 'Hepatite C',
    resumo: 'Todos com HCV-RNA detectável devem ser tratados. Sem cirrose (APRI <1): sofosbuvir + daclatasvir por 12 semanas, na própria APS. Cura confirmada por HCV-RNA indetectável 12 semanas após o fim.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Anti-HCV é o rastreio. Se reagente, confirmar com HCV-RNA.',
          'APRI = (AST ÷ limite superior da AST) ÷ plaquetas (×10⁹/L) × 100. APRI <1 afasta doença avançada; ≥2 sugere cirrose.',
          'Genotipagem não é mais necessária.',
        ],
      },
      {
        titulo: 'Tratamento (PCDT 2026)',
        itens: [
          'APRI <1 e sem cirrose: sofosbuvir 400 mg + daclatasvir 60 mg, 1 comprimido de cada 1x/dia, por 12 semanas.',
          'APRI ≥1 ou cirrose compensada (Child A): sofosbuvir/velpatasvir 1 comprimido 1x/dia por 12 semanas.',
          'Cirrose descompensada (Child B ou C): sofosbuvir/velpatasvir por 24 semanas.',
          'Falha: sofosbuvir/velpatasvir/voxilaprevir por 12 semanas, no especialista.',
          'Antes de iniciar: beta-hCG (a gestação contraindica) e conferir interações medicamentosas.',
        ],
      },
      {
        titulo: 'Onde tratar',
        itens: [
          'APS: APRI <1, sem cirrose, sem coinfecção HIV ou HBV, não gestante, ≥18 anos, ClCr ≥30.',
          'Encaminhar: coinfecção, gestação, <18 anos, ClCr <30, quimioterapia, transplante, hepatocarcinoma, uso de amiodarona ou certos anticonvulsivantes, falha prévia.',
        ],
      },
    ],
    referencias: ['pcdt-hepatite-c-2026'],
    harrison: 'cap. 334 (Hepatite crônica)',
  },
  {
    id: 'hanseniase',
    nome: 'Hanseníase',
    sistema: 'infeccoes',
    catalogo: 'Hanseníase',
    resumo: 'Diagnóstico clínico pelos sinais cardinais. PQT-U para todos: 6 meses na paucibacilar e 12 na multibacilar, com dose mensal supervisionada. Examinar todos os contatos.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Sinais cardinais: lesão de pele com alteração de sensibilidade (térmica, dolorosa ou tátil); nervo periférico espessado com alteração sensitiva, motora ou autonômica; bacilo na baciloscopia ou biópsia.',
          'Paucibacilar (PB): 1 a 5 lesões e baciloscopia negativa. Multibacilar (MB): mais de 5 lesões ou baciloscopia positiva. Na dúvida, tratar como MB.',
        ],
      },
      {
        titulo: 'PQT-U',
        itens: [
          'Adulto >50 kg, dose mensal supervisionada: rifampicina 600 mg + clofazimina 300 mg + dapsona 100 mg.',
          'Adulto >50 kg, dose diária em casa: clofazimina 50 mg + dapsona 100 mg.',
          '30 a 50 kg (cartela infantil): mensal rifampicina 450 mg + clofazimina 150 mg + dapsona 50 mg; diária clofazimina 50 mg em dias alternados + dapsona 50 mg.',
          'Duração: PB 6 meses; MB 12 meses.',
          'Gestação e amamentação não contraindicam a PQT-U. A rifampicina reduz o efeito do anticoncepcional oral.',
        ],
      },
      {
        titulo: 'Reações hansênicas',
        itens: [
          'Tipo 1 (reação reversa): prednisona 1 mg/kg/dia, reduzindo devagar ao longo de pelo menos 6 meses. Fazer profilaxia de estrongiloidíase (albendazol 400 mg/dia por 3 dias ou ivermectina 200 mcg/kg).',
          'Tipo 2 (eritema nodoso): talidomida 100–400 mg/dia (só ≥18 anos; é teratogênica). Corticoide se neurite, orquite ou episclerite. Com talidomida + corticoide, associar AAS 100 mg/dia.',
        ],
      },
    ],
    referencias: ['pcdt-hanseniase-2022'],
    harrison: 'cap. 174 (Hanseníase)',
  },
  {
    id: 'leishmaniose-visceral',
    nome: 'Leishmaniose visceral (calazar)',
    sistema: 'infeccoes',
    resumo: 'Febre prolongada, hepatoesplenomegalia e citopenias em área endêmica. Antimoniato de meglumina é a 1ª escolha na maioria; anfotericina B lipossomal para gestantes, imunossuprimidos e casos graves.',
    secoes: [
      {
        titulo: 'Suspeitar',
        itens: [
          'Febre há mais de 2 semanas, esplenomegalia e emagrecimento, com anemia, leucopenia ou plaquetopenia, em quem vive ou viajou para área endêmica.',
          'Diagnóstico: teste rápido imunocromatográfico, RIFI ou exame parasitológico (aspirado de medula). Testar HIV em todos.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Antimoniato de N-metil glucamina: 20 mg de Sb+5/kg/dia EV ou IM, por 20 a 40 dias; máximo de 3 ampolas/dia. Monitorar ECG, enzimas hepáticas, função renal, amilase e lipase.',
          'Não usar o antimonial com QTc >450 ms, insuficiência cardíaca, HIV ou imunossupressão.',
          'Anfotericina B lipossomal: 3 mg/kg/dia por 7 dias ou 4 mg/kg/dia por 5 dias, para gestantes e quem tem critério de tratamento hospitalar. Monitorar função renal, potássio e magnésio.',
          'Notificação compulsória.',
        ],
      },
    ],
    referencias: ['ms-leishmaniose-visceral'],
    harrison: 'cap. 221 (Leishmaniose)',
  },
  {
    id: 'pielonefrite',
    nome: 'Pielonefrite aguda',
    sistema: 'infeccoes',
    catalogo: 'Pielonefrite',
    resumo: 'ITU com febre ou Giordano positivo. Urocultura sempre. Sem critério de internação: ciprofloxacino VO; internar na sepse, sem via oral ou com suspeita de obstrução.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Sintomas urinários com febre, dor lombar ou Giordano positivo.',
          'Urina I e urocultura em todos, antes do antibiótico. Ajustar pelo antibiograma.',
          'Homem com ITU: examinar a próstata e considerar uretrite.',
        ],
      },
      {
        titulo: 'Internar se',
        itens: ['Sepse (dar a 1ª dose e seguir o protocolo de sepse), febre alta persistente ou dor intensa, impossibilidade de via oral, suspeita de obstrução urinária ou gestante.'],
      },
      {
        titulo: 'Antibiótico empírico',
        itens: [
          'Ambulatorial: ciprofloxacino 500 mg VO 12/12h, ou levofloxacino 500–750 mg 1x/dia.',
          'Hospitalar: ceftriaxona 1 g EV 12/12h (ou 2 g 1x/dia), ou ciprofloxacino 400 mg EV 12/12h.',
          'O guia não fixa a duração; 7 dias de fluoroquinolona é o esquema habitual, ajustando pela resposta e pela urocultura.',
          'Melhora esperada em 24–48 h. Sem melhora, reavaliar e pedir imagem para afastar obstrução ou abscesso.',
        ],
      },
    ],
    referencias: ['hcfmusp-antimicrobianos-aps-2024'],
    harrison: 'cap. 130 (Infecções do trato urinário, pielonefrite e prostatite)',
  },
  // ───────── Área 6B: fígado, rins e sódio ─────────
  {
    id: 'cirrose-ascite',
    nome: 'Cirrose: ascite, PBE e síndrome hepatorrenal',
    sistema: 'gastro',
    catalogo: 'Cirrose',
    resumo: 'Ascite: dieta com 2 g de sódio, espironolactona com ou sem furosemida, e paracentese diagnóstica em toda descompensação. PBE (neutrófilos >250/mm³): ceftriaxona + albumina. Piora renal: suspender diuréticos e nefrotóxicos e dar albumina.',
    secoes: [
      {
        titulo: 'Ascite',
        itens: [
          'Paracentese diagnóstica na internação e em toda descompensação: celularidade com diferencial e cultura em frasco de hemocultura.',
          'Dieta com cerca de 2 g de sódio por dia.',
          'Espironolactona 100 mg/dia, subindo a cada 3–5 dias até 400 mg/dia; associar furosemida 40 mg/dia (até 160 mg).',
          'Ascite tensa: paracentese de grande volume. Acima de 5 L retirados: albumina 6 a 8 g por litro (a SBH usa 8 g/L).',
        ],
      },
      {
        titulo: 'Peritonite bacteriana espontânea',
        itens: [
          'Diagnóstico: neutrófilos >250/mm³ no líquido ascítico, mesmo com cultura negativa. Na ascite hemorrágica, descontar 1 neutrófilo para cada 250 hemácias.',
          'Ceftriaxona 1 g IV 12/12h por 5 dias.',
          'Albumina 1,5 g/kg no 1º dia (máx. 150 g) e 1 g/kg no 3º dia (máx. 100 g), para prevenir síndrome hepatorrenal.',
        ],
      },
      {
        titulo: 'Piora renal no cirrótico',
        itens: [
          'IRA: creatinina +0,3 mg/dL em 48 h ou +50% em 7 dias.',
          'Suspender nefrotóxicos (AINE, aminoglicosídeo, contraste) e reduzir ou suspender diuréticos; evitar IECA e BRA. Investigar sepse e PBE e fazer ultrassom.',
          'Albumina 1 g/kg/dia por 2 dias (máx. 100 g/dia).',
          'Sem resposta, sem choque e sem doença renal estrutural: síndrome hepatorrenal. Terlipressina 0,5–1 mg IV a cada 4–6 h (subir até 12 mg/dia se a creatinina não cair 25% em 48 h, por até 14 dias) com albumina; ou noradrenalina 0,5–3 mg/h em UTI.',
        ],
      },
    ],
    referencias: ['sbh-ascite', 'sbh-manual-intensivos', 'fmrp-pbe', 'hu-ufgd-ira-cirrose-2023'],
    harrison: 'cap. 337 (Cirrose e suas complicações)',
  },
  {
    id: 'encefalopatia-hepatica',
    nome: 'Encefalopatia hepática',
    sistema: 'gastro',
    catalogo: 'Cirrose',
    resumo: 'Procurar e tratar o precipitante (infecção, sangramento, constipação, distúrbio eletrolítico, sedativos). Lactulose até 2–3 evacuações pastosas por dia. Não restringir proteína.',
    secoes: [
      {
        titulo: 'Graus (West Haven)',
        itens: [
          'I: alteração do sono, atenção reduzida, sem asterixis. II: letargia, desorientação leve, asterixis.',
          'III: confusão importante, sonolência a semiestupor. IV: coma.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Corrigir o precipitante: constipação, infecção (incluindo PBE), sangramento digestivo, desidratação, hipocalemia ou hiponatremia, diuréticos, sedativos e neurolépticos.',
          'Lactulose 30–45 mL VO 2 a 4 vezes ao dia, ajustando para 2–3 evacuações por dia. Sem via oral: enema de lactulose.',
          'Sem melhora: metronidazol 250 mg 8/8h (VO ou EV) como alternativa no protocolo.',
          'Não restringir proteína: cerca de 1,2 g/kg/dia e 35 kcal/kg/dia.',
          'Graus III e IV: UTI pelo risco de aspiração. Avaliar para transplante após episódio grave ou recorrente.',
        ],
      },
      { titulo: 'Depois', itens: ['Manter lactulose para 2–3 evacuações por dia como profilaxia secundária.'] },
    ],
    referencias: ['hc-ufmg-eh-2024'],
    harrison: 'cap. 337 (Cirrose e suas complicações)',
  },
  {
    id: 'hemorragia-varicosa',
    nome: 'Hemorragia digestiva alta varicosa',
    sistema: 'gastro',
    catalogo: 'Cirrose',
    resumo: 'Vasoativo (terlipressina) e ceftriaxona já na chegada, transfusão restritiva (Hb 7–9) e endoscopia com ligadura em até 12 h. Depois, betabloqueador não seletivo + ligadura seriada.',
    secoes: [
      {
        titulo: 'Na chegada',
        itens: [
          'Dois acessos calibrosos, reposição volêmica cuidadosa e transfusão para Hb entre 7 e 9 g/dL. O INR não guia transfusão.',
          'Terlipressina 2 mg IV, depois 1–2 mg a cada 4 h nas primeiras 48 h e 1 mg a cada 4 h, por 5 dias. Alternativas: somatostatina 250 µg + 250 µg/h; octreotida 50–100 µg + 50 µg/h.',
          'Ceftriaxona 1 g/dia por até 7 dias (preferida em cirrose avançada ou instabilidade).',
          'Prevenir encefalopatia com lactulose.',
        ],
      },
      {
        titulo: 'Endoscopia',
        itens: [
          'Idealmente nas primeiras 12 h, com ligadura elástica.',
          'Sangramento não controlado: balão de Sengstaken-Blakemore por no máximo 24 h, como ponte; TIPS de resgate onde houver.',
        ],
      },
      {
        titulo: 'Prevenção',
        itens: [
          'Primária (varizes médias ou grandes): propranolol 20–40 mg 2x/dia, ajustado até FC 55–60 bpm e PAS >90 (máx. 160 mg/dia se ascite); ou carvedilol 3,125 → 6,25 mg 2x/dia; ou ligadura.',
          'Secundária: betabloqueador não seletivo + ligadura a cada 2–4 semanas até erradicar.',
        ],
      },
    ],
    referencias: ['sbh-varizes-2017', 'hc-ufmg-eh-2024'],
    harrison: 'caps. 44 (Hemorragia digestiva) e 337 (Cirrose)',
  },
  {
    id: 'injuria-renal-aguda',
    nome: 'Injúria renal aguda',
    sistema: 'nefro',
    resumo: 'Critério KDIGO: creatinina +0,3 mg/dL em 48 h, ≥1,5x em 7 dias ou diurese <0,5 mL/kg/h por 6 h. Procurar causa pré-renal, renal ou pós-renal, suspender nefrotóxicos e ajustar doses. Diálise de urgência para complicações refratárias.',
    secoes: [
      {
        titulo: 'Diagnóstico e estágios (KDIGO)',
        itens: [
          'Estágio 1: creatinina 1,5–1,9x o basal ou +0,3 mg/dL; diurese <0,5 mL/kg/h por 6–12 h.',
          'Estágio 2: 2–2,9x; diurese <0,5 mL/kg/h por ≥12 h.',
          'Estágio 3: 3x, creatinina ≥4 mg/dL ou diálise; diurese <0,3 mL/kg/h por ≥24 h ou anúria >12 h.',
        ],
      },
      {
        titulo: 'Causa',
        itens: [
          'Pré-renal (55–65%), renal (35–40%), pós-renal (5%). Ultrassom para afastar obstrução.',
          'Pré-renal × necrose tubular: Na urinário <10 × >20 mEq/L; FENa <1% × >2%; osmolalidade urinária >500 × ~280; sedimento normal × cilindros granulosos.',
        ],
      },
      {
        titulo: 'Conduta',
        itens: [
          'Suspender AINE e nefrotóxicos; retirar IECA/BRA; ajustar todas as doses à função renal atual (CKD-EPI não serve na IRA).',
          'Manter euvolemia: expandir se pré-renal, evitar balanço positivo.',
          'Evitar contraste iodado; se indispensável em alto risco, SF 0,9% 1 mL/kg/h 12 h antes e 12 h depois.',
          'Rabdomiólise: SF 0,9% para diurese ≥3 mL/kg/h.',
          'Monitorar potássio, acidose e diurese.',
        ],
      },
      {
        titulo: 'Diálise de urgência e internação',
        itens: [
          'Diálise: síndrome urêmica (encefalopatia, pericardite, sangramento), hipervolemia com edema pulmonar refratário, hipercalemia grave refratária, ureia >200 ou creatinina >8.',
          'Internar: estágio 2 ou 3; estágio 1 sem causa clara ou sem reversão rápida; comorbidade descompensada.',
        ],
      },
    ],
    referencias: ['hc-ufmg-lra-2026', 'hupaa-ira-2021'],
    ferramenta: { rota: '/plantao/hipercalemia', nome: 'Hipercalemia no Plantão' },
    harrison: 'cap. 304 (Lesão renal aguda)',
  },
  {
    id: 'hiponatremia',
    nome: 'Hiponatremia',
    sistema: 'urgencia',
    resumo: 'Na <135. Sintomas graves: NaCl 3% em bolus de 150 mL. Nunca subir mais de 10 mEq/L em 24 h (8 no alto risco), pelo risco de desmielinização osmótica. Fora disso, tratar pela volemia.',
    secoes: [
      {
        titulo: 'Avaliação',
        itens: [
          'Osmolalidade plasmática: afasta hiperglicemia (hiponatremia hipertônica) e pseudo-hiponatremia.',
          'Aguda (<48 h) ou crônica (≥48 h ou desconhecida). A crônica tolera menos a correção rápida.',
          'Volemia: hipovolêmica, euvolêmica (SIADH, hipotireoidismo, insuficiência adrenal) ou hipervolêmica (IC, cirrose, nefrótica).',
        ],
      },
      {
        titulo: 'Sintomas graves (convulsão, rebaixamento, vômitos)',
        itens: [
          'NaCl 3% 150 mL EV em 20 min; dosar Na e repetir até 2 vezes ou até subir 5 mEq/L. Alternativa (HC-UFMG): 100 mL a cada 10 min, até 3 doses.',
          'Hiponatremia crônica com sintomas graves: bolus de 100 mL.',
          'NaCl 3%: 850 mL de água destilada (ou SG 5%) + 150 mL de NaCl 20%.',
        ],
      },
      {
        titulo: 'Limite de correção',
        itens: [
          'Até 10 mEq/L nas primeiras 24 h e 18 mEq/L em 48 h. Parar ao chegar a 130 mEq/L.',
          'Alto risco de desmielinização (desnutrido, alcoolista, hepatopata, hipocalemia): cerca de 8 mEq/L por dia.',
          'Dosar o sódio a cada 4 a 6 horas durante a salina hipertônica.',
          'Subiu demais e o sódio inicial era <120: suspender a correção e, com o especialista, avaliar baixar o sódio: desmopressina 2–4 mcg de 8/8h ou água livre (SG 5% 3 mL/kg/h), com sódio de hora em hora.',
        ],
      },
      {
        titulo: 'Pela volemia',
        itens: [
          'Hipovolêmica: SF 0,9% até euvolemia.',
          'SIADH: restrição hídrica (~1 L/dia), NaCl oral 2–3 g/dia e, se preciso, ureia 30–90 g/dia.',
          'Hipervolêmica: tratar a doença de base (IC, cirrose) e restringir água.',
        ],
      },
    ],
    referencias: ['hcufmg-hiponatremia-2021', 'acta-hiponatremia-2018'],
    ferramenta: { rota: '/plantao/hiponatremia', nome: 'Calcular no Plantão' },
    harrison: 'cap. 49 (Distúrbios hidreletrolíticos)',
  },
  // ---------- Área 6C: neuro e psiquiatria 2 ----------
  {
    id: 'prevencao-secundaria-avc',
    nome: 'AVC isquêmico e AIT: prevenção secundária',
    sistema: 'neuro',
    catalogo: 'AVC (prevenção)',
    resumo: 'Depois de AVC isquêmico ou AIT: antiagregante (dupla por até 21 dias no AVC menor ou AIT de alto risco), anticoagulante se a causa for cardioembólica, estatina com LDL abaixo de 70, PA abaixo de 140/90 e fim do tabagismo. O risco de recorrência é maior nas primeiras semanas.',
    secoes: [
      {
        titulo: 'AIT: urgência, não ambulatório',
        itens: [
          'AIT é déficit focal que some por completo. Sem tratamento, o risco de AVC é de cerca de 10% na 1ª semana e 15% em 1 mês: investigar no mesmo dia.',
          'ABCD2 estima o risco em 7 dias: ≤4 pontos ≈ 0,4%; 5 ≈ 12%; 6 ≈ 31% (calculadora no Plantão).',
          'Investigar a causa: imagem do encéfalo, estudo de vasos do pescoço (Doppler ou angiotomografia), ECG e monitorização para fibrilação atrial, ecocardiograma, glicemia e perfil lipídico.',
        ],
      },
      {
        titulo: 'Antiagregante (causa não cardioembólica)',
        itens: [
          'Antiagregante para todos (classe I-A): AAS 100–300 mg/dia ou clopidogrel 75 mg/dia.',
          'AVC menor ou AIT de alto risco (nos estudos: NIHSS ≤3 ou ABCD2 ≥4, começando em até 24 h): AAS + clopidogrel por até 21 dias, depois um só. A Linha de Cuidado do Ministério (2020) chama de alto risco o ABCD2 de 6–7.',
          'Estenose intracraniana grave sintomática: AAS + clopidogrel por até 90 dias pode ser razoável.',
          'Não somar antiagregante ao anticoagulante sem indicação específica (ex.: stent coronário recente).',
        ],
      },
      {
        titulo: 'Fibrilação atrial e outras fontes cardioembólicas',
        itens: [
          'Anticoagular (classe I-A). DOAC é preferido à varfarina; varfarina com INR 2–3 se DOAC impossível. Doses no resumo de fibrilação atrial.',
          'Quando começar (resumo TelessaúdeRS): AVC pequeno logo; moderado após 5–7 dias; extenso após cerca de 2 semanas, sempre afastando sangramento na imagem.',
          'O estudo ELAN (2023) testou DOAC mais cedo, sem aumento de sangramento: até 48 h no AVC leve ou moderado e no 6º ou 7º dia no extenso. Decidir com a neurologia.',
          'A diretriz da SBC (2025) não fixa o dia no AVC isquêmico. Depois de hemorragia intracraniana: esperar em geral 4 semanas ou mais e preferir DOAC.',
          'Idade avançada sozinha não contraindica anticoagulação.',
        ],
      },
      {
        titulo: 'Fatores de risco',
        itens: [
          'Estatina independentemente do LDL basal, preferindo alta potência (atorvastatina 40–80 mg ou rosuvastatina 20–40 mg); meta LDL <70 mg/dL.',
          'PA alvo abaixo de 140/90 mmHg depois da fase aguda; qualquer classe serve, betabloqueador é menos favorecido.',
          'Diabetes: metformina e mudança de estilo de vida; somar agonista de GLP-1 para reduzir eventos vasculares.',
          'Parar de fumar, reduzir álcool e sal; exercício supervisionado além da reabilitação.',
        ],
      },
      {
        titulo: 'Carótida e forame oval',
        itens: [
          'Estenose carotídea sintomática ≥70%: endarterectomia, de preferência nas 2 primeiras semanas. 50–69%: individualizar. <50%: tratamento clínico.',
          'AVC criptogênico em <60 anos com forame oval patente grande ou shunt importante: discutir fechamento com a cardiologia.',
        ],
      },
    ],
    referencias: ['abn-reabilitacao-avc-2022', 'ms-linha-avc-2020', 'telessauders-avc-2016', 'afya-elan-avc-fa-2023', 'sbc-fa-2025'],
    harrison: 'caps. 419 (Doenças cerebrovasculares) e 420 (AVC isquêmico)',
    ferramenta: { rota: '/plantao/ait', nome: 'ABCD2 do AIT' },
  },
  {
    id: 'doenca-alzheimer',
    nome: 'Demência: doença de Alzheimer',
    sistema: 'neuro',
    catalogo: 'Demência',
    resumo: 'Diagnóstico clínico com informante, exame cognitivo, imagem e exames para causas reversíveis (B12, TSH). Anticolinesterásico na fase leve a moderada, memantina na moderada a grave; donepezila serve da leve à grave e pode somar com memantina.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Anamnese com o paciente e um informante; exame cognitivo breve (MEEM) e estadiamento pela CDR.',
          'Tomografia ou, de preferência, ressonância para afastar outras causas, sobretudo doença cerebrovascular.',
          'Exames para causas tratáveis: vitamina B12 e TSH, entre outros. Rever remédios que pioram a cognição (anticolinérgicos, benzodiazepínicos).',
          'Biomarcadores (líquor, PET) não estão disponíveis no SUS.',
        ],
      },
      {
        titulo: 'Remédios (PCDT 2025)',
        itens: [
          'Donepezila: 5 mg/dia, subir para 10 mg após 4–6 semanas. Leve, moderada e grave.',
          'Galantamina LP: 8 mg/dia por 4 semanas, depois 16 mg (máx. 24 mg). Leve a moderada. Máx. 16 mg se insuficiência renal ou hepática moderada.',
          'Rivastigmina: 3 mg/dia, +3 mg a cada 2 semanas até 12 mg/dia, com as refeições. Adesivo: 4,6 mg/24 h por 4 semanas, depois 9,5 mg/24 h.',
          'Memantina: 5 mg/dia, +5 mg por semana até 20 mg/dia (10 mg 2x) na 4ª semana. Moderada e grave. ClCr 5–29: máx. 10 mg/dia.',
          'Grave (CDR 3): memantina ou donepezila, sozinhas ou juntas.',
        ],
      },
      {
        titulo: 'Cuidados com anticolinesterásicos',
        itens: [
          'Contraindicados em bradicardia sintomática, BAV de 2º ou 3º grau, doença do nó sinusal, insuficiência cardíaca grave e asma ou DPOC grave descompensadas.',
          'Efeitos comuns: náusea, diarreia, perda de peso, bradicardia, síncope. Atenção a úlcera péptica e convulsões.',
        ],
      },
      {
        titulo: 'Seguimento e suspensão',
        itens: [
          'Reavaliar em 3–4 meses e depois a cada 6 meses com MEEM, CDR e efeitos adversos.',
          'Suspender anticolinesterásico sem benefício após 6 meses ou intolerância (pode trocar dentro da classe).',
        ],
      },
      {
        titulo: 'Sintomas comportamentais',
        itens: [
          'Cerca de 90% terão algum (agitação, apatia, depressão, psicose). Começar sem remédio: achar o gatilho (dor, infecção, constipação, ambiente), treinar o cuidador, rotina e atividades.',
          'Remédio para esses sintomas pode piorar desfechos: usar só quando o não farmacológico falhar, na menor dose e por pouco tempo.',
          'Cuidar do cuidador: psicoeducação e terapia cognitivo-comportamental.',
        ],
      },
    ],
    referencias: ['pcdt-alzheimer-2025'],
    harrison: 'caps. 25 (Demência) e 423 (Doença de Alzheimer)',
  },
  {
    id: 'doenca-parkinson',
    nome: 'Doença de Parkinson',
    sistema: 'neuro',
    catalogo: 'Parkinson',
    resumo: 'Bradicinesia com tremor de repouso ou rigidez, sem sinais de alarme. Começar com levodopa (sempre a escolha acima de 70 anos ou com déficit cognitivo), pramipexol ou rasagilina. Na psicose, clozapina; nunca haloperidol.',
    secoes: [
      {
        titulo: 'Diagnóstico (MDS)',
        itens: [
          'Parkinsonismo = bradicinesia + tremor de repouso e/ou rigidez. Boa resposta à levodopa reforça o diagnóstico.',
          'Sinais de alarme (pensar em parkinsonismo atípico ou secundário): piora rápida com cadeira de rodas em 5 anos, quedas precoces, disfunção bulbar ou autonômica grave precoce, sinais piramidais, quadro simétrico desde o início.',
          'Sempre revisar remédios que causam parkinsonismo: metoclopramida, haloperidol e outros antipsicóticos, flunarizina, cinarizina.',
        ],
      },
      {
        titulo: 'Tratamento inicial (PCDT 2025)',
        itens: [
          'Levodopa + carbidopa: começar com 250/25 mg/dia divididos em pelo menos 2 tomadas; máx. 2.000 mg/dia de levodopa. Levodopa + benserazida: 200/50 mg/dia; dose média eficaz 600–750 mg/dia.',
          'Pramipexol: 0,375 mg/dia em 3 tomadas, subir a cada 5–7 dias até no máx. 4,5 mg/dia. Preferido em mais jovens (menos complicação motora).',
          'Rasagilina 1 mg/dia: opção inicial; não associar a fluoxetina ou fluvoxamina.',
          'Mais de 70 anos, comorbidades ou déficit cognitivo: levodopa.',
        ],
      },
      {
        titulo: 'Fase avançada',
        itens: [
          'Flutuação (wearing-off): fracionar a levodopa ou associar entacapona 200 mg em cada dose (máx. 2 g/dia).',
          'Discinesia: amantadina 100 mg 12/12h (até 200–400 mg/dia); não suspender de forma abrupta.',
          'Biperideno e triexifenidil: só para tremor em jovens; evitar em idosos (confusão, retenção urinária).',
        ],
      },
      {
        titulo: 'Efeitos adversos e psicose',
        itens: [
          'Agonista dopaminérgico: perguntar sobre jogo, compras e sexualidade compulsivos (transtorno do controle de impulsos), sonolência súbita, alucinações e hipotensão postural.',
          'Psicose: reduzir antes os remédios menos essenciais; se persistir, clozapina 12,5 mg/dia (média 25–37,5 mg, habitualmente até 50 mg), com hemograma semanal por 18 semanas e depois mensal.',
          'Antipsicóticos típicos (haloperidol, clorpromazina) são contraindicados; risperidona, olanzapina e outros pioram o parkinsonismo.',
        ],
      },
    ],
    referencias: ['pcdt-parkinson-2025'],
    harrison: 'cap. 427 (Doença de Parkinson)',
  },
  {
    id: 'transtorno-bipolar',
    nome: 'Transtorno bipolar',
    sistema: 'psiquiatria',
    catalogo: 'Bipolar',
    resumo: 'Mania: estabilizador de humor + antipsicótico (1ª escolha lítio + risperidona). Depressão bipolar: monoterapia com lítio, quetiapina ou lamotrigina; antidepressivo nunca sozinho. Lítio é a base da manutenção, com litemia e exames de rotina.',
    secoes: [
      {
        titulo: 'Quando pensar',
        itens: [
          'Todo paciente com depressão deve ser perguntado sobre episódio prévio de euforia ou irritabilidade com menos sono, aceleração e gastos ou riscos excessivos.',
          'Avaliar risco de suicídio, uso de álcool e outras substâncias, e causas clínicas (tireoide, corticoide, estimulantes).',
        ],
      },
      {
        titulo: 'Mania ou episódio misto',
        itens: [
          'Estabilizador + antipsicótico. 1º: lítio + risperidona. 2º: valproato + olanzapina. 3º: carbamazepina + haloperidol, ou quetiapina. Clozapina após falha de 2 combinações.',
          'Reavaliar a resposta em 2 semanas. Agitação: preferir via oral; IM se necessário, com dose menor em idosos.',
        ],
      },
      {
        titulo: 'Depressão bipolar',
        itens: [
          'Monoterapia: 1º lítio, 2º quetiapina (300–600 mg/dia), 3º lamotrigina.',
          'Fluoxetina só associada (olanzapina, lítio ou valproato), nunca sozinha; vigiar virada maníaca. Retirar o antidepressivo 6–8 semanas após a remissão.',
        ],
      },
      {
        titulo: 'Doses e níveis (PCDT)',
        itens: [
          'Lítio: 300 mg à noite, +300 mg a cada 2 dias até 900 mg, depois ajustar (máx. 1.800 mg). Litemia 0,6–1,2 mEq/L, 12 h após a última dose e 5–7 dias após dose estável. Acima de 1,5 já há risco de toxicidade.',
          'Valproato: 250 mg à noite, +250 mg a cada 2 dias até 750 mg (máx. 2.000 mg); nível 50–125 mcg/mL.',
          'Lamotrigina: 25 mg/dia, +25 mg a cada 2 semanas; 100 mg na 5ª semana; alvo 100–200 mg (máx. 300 mg). Subir devagar reduz o risco de exantema grave.',
          'Risperidona 1–6 mg; olanzapina 5–20 mg; quetiapina 600–800 mg na mania.',
        ],
      },
      {
        titulo: 'Exames',
        itens: [
          'Antes de tudo: peso, altura, cintura, PA, glicemia, perfil lipídico e hemograma.',
          'Lítio: TSH, creatinina e ureia antes; depois creatinina, ureia, TSH, cálcio e litemia periódicos.',
          'Valproato: função hepática, hemograma e nível sérico. Antipsicótico: glicemia, lipídios, peso e PA aos 3, 6 e 12 meses.',
          'Toxicidade do lítio: tremor grosseiro, vômitos, diarreia, ataxia, confusão. Desidratação, AINE, IECA/BRA e tiazídico elevam a litemia.',
        ],
      },
      {
        titulo: 'Mulher em idade fértil',
        itens: [
          'Valproato é teratogênico e absolutamente contraindicado na gestação. Carbamazepina: contraindicada no 1º trimestre. Lítio: contraindicação relativa.',
          'Orientar contracepção e pedir teste de gravidez se houver dúvida.',
        ],
      },
    ],
    referencias: ['pcdt-tab-2016'],
    harrison: 'cap. 444 (Transtornos psiquiátricos)',
  },
  {
    id: 'alcool',
    nome: 'Álcool: abstinência e dependência',
    sistema: 'psiquiatria',
    catalogo: 'Álcool',
    resumo: 'Na abstinência, classificar pela CIWA-Ar: até 15 e sem complicações prévias pode tratar em casa com diazepam por 4 dias; grave, interna. Tiamina para todos, antes de glicose. Depois da desintoxicação, naltrexona ajuda a manter a abstinência.',
    secoes: [
      {
        titulo: 'Abstinência: gravidade (CIWA-Ar)',
        itens: [
          'Leve até 9; moderada 10–19; grave 20 ou mais. Convulsão e delirium tremens são as formas mais graves (calculadora no Plantão).',
          'Ambulatorial se CIWA-Ar ≤15 e sem: abstinência prévia com convulsão ou delirium, cirrose descompensada, gestação, uso atual de benzodiazepínico, psicose, ideação suicida ou incapacidade de tomar remédio por via oral.',
        ],
      },
      {
        titulo: 'Tratamento em casa (HC-UFMG)',
        itens: [
          'Diazepam 10 mg: 6/6h no 1º dia, 8/8h no 2º, 12/12h no 3º e à noite no 4º (o protocolo prevê 5 doses extras se necessário).',
          'Tiamina 300 mg/dia VO + complexo B. Reavaliar nos primeiros dias e orientar a família a levar à emergência se piorar (confusão, tremor intenso, convulsão).',
        ],
      },
      {
        titulo: 'Internado',
        itens: [
          'Benzodiazepínico guiado por sintomas: medicar quando CIWA-Ar >8. Diazepam 5–10 mg VO repetido até sedação leve, com despertar fácil. EV em convulsão, delirium ou sem via oral.',
          'Convulsão na abstinência (Ministério da Saúde): diazepam 10 mg EV, até de hora em hora, máximo de 50 mg.',
          'Hepatopatia grave ou idoso frágil: lorazepam (meia-vida curta).',
          'Refratário a altas doses: fenobarbital, em ambiente monitorado. Delirium tremens de difícil controle: haloperidol 5 mg IM como adjuvante ao benzodiazepínico.',
          'Tiamina 300 mg parenteral nos primeiros dias, antes de soro glicosado. Repor potássio, magnésio e fósforo; hidratar.',
        ],
      },
      {
        titulo: 'Encefalopatia de Wernicke',
        itens: [
          'Suspeitar com confusão, ataxia ou oftalmoplegia; a tríade completa é incomum, então não esperar os três sinais. É emergência.',
          'Tiamina 1,5 g/dia parenteral por 3–5 dias.',
        ],
      },
      {
        titulo: 'Dependência: manter a abstinência',
        itens: [
          'Rastrear com AUDIT e fazer intervenção breve; casos moderados a graves, articular com CAPS AD.',
          'Naltrexona 50 mg/dia VO por até 12 semanas (pode repetir ciclo). Não usar com opioide (7–10 dias sem opioide antes), em hepatite aguda ou insuficiência hepática, gestação ou amamentação.',
          'Antes da naltrexona: TGO, TGP, GGT e sorologias para hepatite; >2x o normal contraindica. Repetir enzimas todo mês.',
        ],
      },
    ],
    referencias: ['ms-linha-alcool-2021', 'hcufmg-saa-2023', 'hcfmb-sarad-2025', 'sms-sp-naltrexona-2026'],
    harrison: 'cap. 445 (Álcool e transtornos por uso de álcool)',
    ferramenta: { rota: '/plantao/abstinencia', nome: 'CIWA-Ar (abstinência)' },
  },
  {
    id: 'insonia',
    nome: 'Insônia crônica',
    sistema: 'psiquiatria',
    catalogo: 'Insônia',
    resumo: 'Dificuldade de iniciar ou manter o sono 3 ou mais noites por semana por 3 meses, com prejuízo de dia. Primeira linha é a terapia cognitivo-comportamental para insônia (TCC-I). Remédio por pouco tempo; benzodiazepínico e quetiapina não são recomendados.',
    secoes: [
      {
        titulo: 'Avaliação',
        itens: [
          'Diagnóstico clínico; diário do sono ajuda. Investigar depressão, ansiedade, dor, noctúria, apneia do sono, pernas inquietas, álcool, cafeína e remédios (corticoide, estimulantes, ISRS à noite).',
          'Polissonografia não é rotina: pedir se suspeita de apneia ou outro distúrbio do sono, falha do tratamento ou percepção muito distorcida do sono.',
        ],
      },
      {
        titulo: 'TCC-I (padrão-ouro)',
        itens: [
          'Multicomponente: restrição do tempo de cama, controle de estímulos (cama só para dormir; levantar se não dormir), reestruturação de crenças sobre o sono, relaxamento e higiene do sono.',
          'Funciona presencial ou on-line. Higiene do sono sozinha não basta.',
        ],
      },
      {
        titulo: 'Remédios recomendados (ABS 2023)',
        itens: [
          'Dificuldade para iniciar o sono: zolpidem (até 4 semanas, de preferência intermitente; retirar aos poucos). Idoso: 5 mg. Exige Notificação de Receita B (azul) desde 2024.',
          'Dificuldade para manter o sono: trazodona 25–150 mg ou doxepina 3–6 mg perto de deitar; zolpidem de liberação controlada.',
          'Também recomendados: zopiclona (idoso 3,75 mg), eszopiclona (idoso ≤2 mg) e antagonistas de orexina (daridorexanto, lemborexanto, suvorexanto).',
          'Melatonina: só para insônia inicial no idoso.',
        ],
      },
      {
        titulo: 'Não recomendados',
        itens: [
          'Benzodiazepínicos, anti-histamínicos (prometazina, hidroxizina, difenidramina), valeriana, passiflora e canabinoides.',
          'Quetiapina só se outro transtorno psiquiátrico justificar. Mirtazapina sem consenso; pode ajudar com depressão associada.',
          'Trazodona: evitar na gestação, amamentação e em menores de 18 anos.',
        ],
      },
    ],
    referencias: ['abs-insonia-2023'],
    harrison: 'cap. 27 (Distúrbios do sono)',
  },
  // ---------- Área 6D: cardio e pulmão 2 ----------
  {
    id: 'doenca-coronariana-cronica',
    nome: 'Doença coronariana crônica',
    sistema: 'cardio',
    catalogo: 'Doença coronariana',
    resumo: 'Angina estável ou doença coronariana já conhecida. Base do tratamento: AAS, estatina de alta intensidade com LDL abaixo de 50, antianginoso (betabloqueador e/ou bloqueador de canal de cálcio) e nitrato sublingual para a crise. PA abaixo de 130/80, sem fumo e com reabilitação.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Angina típica: desconforto que dura minutos, vem com esforço ou emoção e alivia com repouso ou nitrato. Dor súbita e fugaz, ou contínua por horas, tem pouca chance de ser coronariana.',
          'A probabilidade pré-teste guia a investigação: abaixo de 5%, em geral não testar; 15–85%, teste funcional (ergométrico, cintilografia, eco de estresse) ou anatômico (angiotomografia); acima de 85%, diagnóstico clínico.',
          'Dor em repouso, prolongada ou que piora rápido é síndrome coronariana aguda: emergência (ver Dor torácica no Plantão).',
        ],
      },
      {
        titulo: 'Prevenir eventos',
        itens: [
          'AAS 75–100 mg/dia. Após stent: AAS + clopidogrel por cerca de 6 meses (3 se alto risco de sangramento), depois um só.',
          'Estatina de alta intensidade (atorvastatina 40–80 mg, rosuvastatina 20–40 mg): LDL <50 mg/dL e queda >50%; <40 se novo evento em 2 anos. Somar ezetimiba se não atingir.',
          'IECA (ou BRA) se hipertensão, FEVE <40%, diabetes ou DRC.',
          'Diabetes: preferir iSGLT2 ou agonista de GLP-1, que reduzem eventos.',
          'Colchicina 0,5 mg/dia: reservar ao alto risco apesar da terapia otimizada (muitas interações).',
          'Rivaroxabana 2,5 mg 12/12h + AAS: opção na alta carga isquêmica, pesando o sangramento.',
        ],
      },
      {
        titulo: 'Aliviar a angina',
        itens: [
          'Betabloqueador (alvo FC de repouso 55–60) e/ou bloqueador de canal de cálcio; escolha individual e combinação precoce. Não somar betabloqueador a verapamil ou diltiazem.',
          'Crise: dinitrato de isossorbida sublingual, sentado, repetindo a cada 5 min até 15 mg em 15 min. Se não passar: emergência.',
          'Nitrato de longa ação: deixar 10–14 h por dia sem nitrato (evita tolerância). Nunca com sildenafila ou tadalafila.',
          'Trimetazidina 35 mg 12/12h (TFG <60: 1x/dia; <30: não usar). Ivabradina 5 mg 12/12h (máx. 7,5) só se ritmo sinusal com FC ≥70. Ranolazina 500 mg 12/12h (até 1.000), vigiar QTc.',
          'Angina vasoespástica: bloqueador de canal de cálcio; evitar betabloqueador.',
        ],
      },
      {
        titulo: 'Estilo de vida e prevenção',
        itens: [
          'Reabilitação cardíaca e exercício (classe I-A): ≥150 min/semana de aeróbico moderado + resistido.',
          'Parar de fumar; álcool não protege o coração. Peso: cintura <102 cm (homem) e <88 cm (mulher).',
          'PA alvo <130/80 mmHg, evitando abaixo de 120/70.',
          'Vacinas: influenza anual e pneumocócica.',
        ],
      },
      {
        titulo: 'Quando revascularizar',
        itens: [
          'Angina limitante apesar do tratamento clínico otimizado.',
          'Lesão de tronco, doença multiarterial extensa ou FEVE ≤35% elegível a cirurgia: encaminhar ao cardiologista (cirurgia costuma ser preferida nos casos complexos).',
        ],
      },
    ],
    referencias: ['sbc-scc-2025', 'sbc-dislipidemia'],
    harrison: 'cap. 267 (Cardiopatia isquêmica)',
  },
  {
    id: 'tromboembolismo-pulmonar',
    nome: 'Tromboembolismo pulmonar (TEP)',
    sistema: 'hemato',
    catalogo: 'Embolia pulmonar (TEP)',
    resumo: 'Wells e D-dímero decidem quem vai para a angiotomografia. Estratificar pelo choque, ventrículo direito e troponina. Estável: anticoagulante oral direto por pelo menos 3 meses, muitas vezes em casa. Choque: trombólise.',
    secoes: [
      {
        titulo: 'Suspeita e diagnóstico',
        itens: [
          'Wells: sinais de TVP 3; TEP como hipótese mais provável 3; FC >100 1,5; cirurgia ou imobilização recente 1,5; TEV prévio 1,5; hemoptise 1; câncer 1 (calculadora no Plantão).',
          'Baixa (0–1) ou intermediária (2–6): D-dímero. Normal (<500 ng/mL, ou idade × 10 acima de 50 anos) exclui TEP.',
          'Alta probabilidade (≥7) ou D-dímero alterado: angiotomografia de tórax. Contraste contraindicado: cintilografia V/Q.',
          'Instável: ecocardiograma à beira do leito; VD normal praticamente afasta TEP como causa do choque.',
        ],
      },
      {
        titulo: 'Gravidade',
        itens: [
          'Alto risco: hipotensão sustentada (>15 min) ou necessidade de vasopressor.',
          'Intermediário-alto: disfunção de VD na imagem + troponina ou BNP elevados (mortalidade precoce ≈ 9%). Intermediário-baixo: só um dos dois.',
          'Baixo risco: sem nenhum, com suporte social e acesso garantido ao retorno → pode tratar em casa.',
        ],
      },
      {
        titulo: 'Anticoagulação',
        itens: [
          'DOAC é preferido à varfarina (recomendação forte): rivaroxabana 15 mg 12/12h por 21 dias e depois 20 mg/dia, ou apixabana 10 mg 12/12h por 7 dias e depois 5 mg 12/12h, sem heparina antes.',
          'Não usar DOAC na síndrome antifosfolípide (varfarina, INR 2–3), na gestação ou amamentação (heparina de baixo peso) e com ClCr ≤30 (exceto apixabana).',
          'Câncer ativo: DOAC é preferido à heparina de baixo peso; mínimo de 6 meses.',
          'Instável ou candidato a trombólise: começar com heparina não fracionada.',
        ],
      },
      {
        titulo: 'Trombólise',
        itens: [
          'Alto risco (choque): trombólise sistêmica, alteplase 100 mg EV em 2 h. Contraindicada ou sem resposta: embolectomia.',
          'Intermediário-alto: não trombolisar de rotina; monitorizar e trombolisar se descompensar.',
        ],
      },
      {
        titulo: 'Duração',
        itens: [
          'Fator transitório maior (cirurgia, trauma, imobilização): 3 meses.',
          'Não provocado: estender por tempo indefinido após 3 meses, reavaliando o risco de sangramento; dose reduzida é alternativa (rivaroxabana 10 mg/dia ou apixabana 2,5 mg 12/12h).',
        ],
      },
    ],
    referencias: ['sbpt-tep-2025', 'ufc-tep-2017', 'sbacv-tev'],
    harrison: 'cap. 273 (Trombose venosa profunda e tromboembolismo pulmonar)',
    ferramenta: { rota: '/plantao/tep', nome: 'Wells para TEP' },
  },
  {
    id: 'obesidade',
    nome: 'Obesidade',
    sistema: 'endocrino',
    catalogo: 'Obesidade',
    resumo: 'Doença crônica. Remédio junto com mudança de estilo de vida desde o início se IMC ≥30, ou ≥27 com complicação. Preferir alta potência (semaglutida 2,4 mg ou tirzepatida). Meta clínica: perder pelo menos 10%. Nenhum remédio para obesidade está no SUS.',
    secoes: [
      {
        titulo: 'Avaliação',
        itens: [
          'IMC: 25–29,9 sobrepeso; 30–34,9 grau I; 35–39,9 grau II; ≥40 grau III. Medir também a cintura: relação cintura/altura >0,5 indica excesso de gordura (calculadora em Calculadoras).',
          'Buscar complicações: pré-diabetes e diabetes, hipertensão, dislipidemia, apneia do sono, esteatose (DHGM), artrose, DRC, doença cardiovascular.',
          'Revisar remédios que engordam e causas secundárias quando houver pista clínica.',
        ],
      },
      {
        titulo: 'Quando usar remédio (ABESO 2026)',
        itens: [
          'IMC ≥30, ou ≥27 com complicação da adiposidade, ou cintura/altura >0,5 com complicação.',
          'Sempre junto com dieta e atividade física, desde o início; não precisa “tentar só estilo de vida” antes.',
          'Contraindicado na gestação, amamentação ou em quem tenta engravidar.',
        ],
      },
      {
        titulo: 'Escolha do remédio',
        itens: [
          'Alta potência (perda ≥10% além do placebo), preferidas: semaglutida 2,4 mg/semana e tirzepatida.',
          'Baixa a média: liraglutida 3 mg/dia, naltrexona + bupropiona, sibutramina. Muito baixa: orlistate 120 mg 3x/dia.',
          'DCV aterosclerótica sem diabetes: semaglutida 2,4 mg; sem acesso a ela, liraglutida ou tirzepatida. Sibutramina não é recomendada na DCV nem no diabetes tipo 2 com fator de risco cardiovascular. IC com FE preservada: semaglutida ou tirzepatida. Pré-diabetes: metformina, orlistate ou um GLP-1.',
          'Não usar fórmulas manipuladas, nem associar dois GLP-1, nem sibutramina com naltrexona + bupropiona.',
        ],
      },
      {
        titulo: 'Seguimento',
        itens: [
          'Reavaliar todo mês nos 3 primeiros meses. Sem perda de ≥5% em 12 semanas na dose tolerada: considerar trocar.',
          'Manter o tratamento a longo prazo, de preferência com o mesmo remédio; parar costuma trazer o peso de volta.',
          'GLP-1: subir a dose devagar (náusea, vômitos, constipação). Pela bula, não usar com história pessoal ou familiar de carcinoma medular de tireoide ou NEM 2.',
          'Obesidade grave sem resposta ao tratamento clínico: discutir cirurgia bariátrica pelos critérios do CFM.',
        ],
      },
      {
        titulo: 'No SUS',
        itens: [
          'A Conitec decidiu em 2025 não incorporar liraglutida nem semaglutida para obesidade; o cuidado no SUS segue com equipe multiprofissional e cirurgia bariátrica nos critérios.',
        ],
      },
    ],
    referencias: ['abeso-farmaco-2026', 'conitec-glp1-obesidade-2025', 'sbc-scc-2025'],
    harrison: 'caps. 394 e 395 (Obesidade)',
    ferramenta: { rota: '/calculadoras/peso', nome: 'IMC e cintura/altura' },
  },
  // ───────── Doenças simples do dia a dia ─────────
  {
    id: 'resfriado-comum',
    nome: 'Resfriado comum',
    sistema: 'respiratorio',
    catalogo: 'Gripe e resfriado',
    resumo: 'Viral e passa sozinho. Lavagem nasal, líquidos e antitérmico. Catarro verde não quer dizer bactéria: sem antibiótico.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Coriza, nariz entupido, espirros, dor de garganta e tosse, com febre baixa ou ausente.',
          'Pior nos 3 primeiros dias; melhora entre o 7º e o 10º. A tosse pode durar alguns dias a mais.',
          'Secreção espessa e esverdeada pode aparecer sem ser infecção bacteriana.',
        ],
      },
      {
        titulo: 'Não é só resfriado se',
        itens: [
          'Febre de início súbito com tosse ou dor de garganta: pensar em gripe (síndrome gripal) e em covid-19.',
          'Mais de 10 dias, ou piora depois do 5º dia: pensar em sinusite bacteriana.',
          'Coceira no nariz e espirros em salva, sem febre, que se repetem: pensar em rinite alérgica.',
          'Falta de ar, saturação abaixo de 95% ou prostração: avaliar pneumonia e internação.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Dipirona ou paracetamol se dor ou febre.',
          'Soro fisiológico no nariz, líquidos e repouso.',
          'Mel alivia a tosse, só acima de 1 ano.',
          'Descongestionante nasal: no máximo 3 dias, nunca em lactente.',
        ],
      },
      {
        titulo: 'O que não ajuda',
        itens: [
          'Antibiótico, corticoide e mucolítico.',
          'Anti-histamínico em quem não é alérgico.',
          'Vitamina C começada depois dos sintomas. O Ministério não vê benefício; a Cochrane mostra encurtamento pequeno só em quem já tomava todo dia.',
          'Anti-inflamatório não é de rotina.',
        ],
      },
    ],
    referencias: ['ms-cab28-queixas-2013', 'msd-resfriado', 'einstein-resfriado-crianca', 'cochrane-vitamina-c-2013'],
  },
  {
    id: 'gripe',
    nome: 'Gripe (influenza)',
    sistema: 'infeccoes',
    catalogo: 'Influenza',
    resumo: 'Febre súbita com tosse ou dor de garganta. Oseltamivir em até 48 horas para quem tem fator de risco ou sinal de gravidade, sem esperar exame.',
    secoes: [
      {
        titulo: 'Quando suspeitar',
        itens: [
          'Síndrome gripal: febre (mesmo só referida) com tosse ou dor de garganta, há até 5 dias, sem outro diagnóstico.',
          'Não precisa de exame para tratar. Covid-19 dá o mesmo quadro: testar conforme a rede.',
        ],
      },
      {
        titulo: 'Quem recebe oseltamivir',
        itens: [
          'Todo caso grave (falta de ar, saturação abaixo de 95%, desconforto respiratório).',
          'Fator de risco: menor de 2 anos, maior de 60, gestante e puérpera, doença crônica, diabetes, imunodepressão, obesidade grau III, síndrome de Down, indígena aldeado, menor de 19 anos em uso prolongado de AAS.',
          'Gestante e puérpera: tratar mesmo vacinada e sem sinal de agravamento.',
        ],
      },
      {
        titulo: 'Dose (5 dias, de 12 em 12 horas)',
        itens: [
          'Adulto: 75 mg.',
          'Criança acima de 1 ano: até 15 kg, 30 mg; de 15 a 23 kg, 45 mg; de 23 a 40 kg, 60 mg; acima de 40 kg, 75 mg.',
          'De 0 a 8 meses: 3 mg/kg. De 9 a 11 meses: 3,5 mg/kg.',
          'Ajustar na insuficiência renal.',
        ],
      },
      {
        titulo: 'Mandar para o hospital',
        itens: [
          'Adulto: sonolência ou confusão, mais de 30 respirações por minuto, PAS abaixo de 90 ou PAD abaixo de 60.',
          'Criança: cianose, batimento de asa de nariz, tiragem, letargia, não consegue beber ou mamar, desidratação. Respiração acima de 50 por minuto (2 a 11 meses) ou de 40 (1 a 5 anos).',
        ],
      },
      {
        titulo: 'Cuidados',
        itens: [
          'Dipirona ou paracetamol. Não dar AAS a menor de 19 anos (síndrome de Reye).',
          'Transmite de 1 dia antes até o 7º dia; criança, até o 14º. Ficar em casa e usar máscara.',
        ],
      },
    ],
    referencias: ['ms-influenza-2023', 'ms-cab28-queixas-2013'],
  },
  {
    id: 'sinusite',
    nome: 'Sinusite aguda (rinossinusite)',
    sistema: 'respiratorio',
    catalogo: 'Faringite e sinusite',
    resumo: 'Quase sempre é viral. Pensar em bactéria se passar de 10 dias, se piorar depois do 5º dia ou se for grave. Amoxicilina é a 1ª escolha. Não pedir raio-X.',
    secoes: [
      {
        titulo: 'Quando é bacteriana',
        itens: [
          'Sintomas por mais de 10 dias sem melhora, ou piora depois do 5º dia.',
          'Grave: febre de 39 °C ou mais com secreção purulenta e dor facial.',
          'Peso na face que piora ao abaixar a cabeça e dor nos dentes de cima ajudam, mas nenhum sinal sozinho separa vírus de bactéria.',
          'Diagnóstico clínico. Imagem só se houver suspeita de complicação ou falha do tratamento.',
        ],
      },
      {
        titulo: 'Tratamento de base (todos)',
        itens: [
          'Lavagem nasal com soro, líquidos, dipirona ou paracetamol.',
          'Descongestionante nasal por no máximo 3 dias.',
          'Corticoide nasal ajuda pouco; vale mais em quem tem rinite alérgica.',
        ],
      },
      {
        titulo: 'Antibiótico, só na bacteriana',
        itens: [
          'Adulto: amoxicilina 500 mg de 8 em 8 horas (faixa de 1,5 a 4 g por dia).',
          'Criança: amoxicilina 45 a 90 mg/kg/dia.',
          'Usou antibiótico nas últimas 4 a 6 semanas, quadro moderado a grave, ou criança menor de 2 anos ou de creche: amoxicilina com clavulanato.',
          'Em média 10 a 14 dias. Sem melhora em 72 horas: reavaliar.',
        ],
      },
      {
        titulo: 'Hospital na hora se',
        itens: [
          'Inchaço ou vermelhidão em volta do olho, visão alterada.',
          'Dor de cabeça intensa com irritabilidade, rigidez de nuca ou toxemia.',
        ],
      },
    ],
    referencias: ['ms-cab28-queixas-2013', 'hcfmusp-antimicrobianos-aps-2024', 'bula-mometasona-nasal'],
    ferramenta: { rota: '/calculadoras/antibioticos', nome: 'Calcular antibiótico por peso' },
  },
  {
    id: 'rinite-alergica',
    nome: 'Rinite alérgica',
    sistema: 'respiratorio',
    catalogo: 'Rinite e urticária',
    resumo: 'Espirros em salva, coriza clara, coceira e nariz entupido. Corticoide nasal todo dia nos casos persistentes; anti-histamínico de 2ª geração nos leves. Perguntar sempre sobre asma.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Clínico: espirros em salva, coriza clara, coceira no nariz e obstrução, com história pessoal ou familiar de alergia.',
          'No exame: cornetos pálidos e inchados, olheiras, prega no dorso do nariz.',
        ],
      },
      {
        titulo: 'Classificação',
        itens: [
          'Intermitente: menos de 4 dias por semana ou menos de 4 semanas. Persistente: 4 dias ou mais por semana e mais de 4 semanas.',
          'Leve: não atrapalha o sono nem as atividades. Moderada a grave: atrapalha.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Lavagem nasal com soro para todos.',
          'Leve ou intermitente: loratadina 10 mg por dia. Evitar os que dão sono (dexclorfeniramina, prometazina) no dia a dia.',
          'Persistente ou moderada a grave: mometasona 2 jatos em cada narina 1 vez ao dia; de 2 a 11 anos, 1 jato. O efeito máximo pode levar 14 dias: não desistir antes.',
          'Jato apontado para fora, longe do septo, para não sangrar.',
          'Descongestionante nasal: não usar em menor de 6 anos, nem todo dia (vicia o nariz).',
        ],
      },
      {
        titulo: 'Atenção',
        itens: [
          'Perguntar chiado e tosse à noite: rinite e asma andam juntas.',
          'Sem controle com corticoide nasal bem usado: alergista ou otorrino (imunoterapia).',
        ],
      },
    ],
    referencias: ['rmmg-rinite-2019', 'bula-mometasona-nasal', 'bula-loratadina', 'ms-cab28-queixas-2013'],
  },
  {
    id: 'conjuntivite',
    nome: 'Conjuntivite',
    sistema: 'olho-ouvido-boca',
    catalogo: 'Conjuntivite',
    resumo: 'Viral: lacrimeja muito, compressa gelada. Bacteriana: muito pus, colírio de antibiótico por 7 dias. Alérgica: coça muito. Dor forte ou visão ruim não é conjuntivite: oftalmologista.',
    secoes: [
      {
        titulo: 'Qual é',
        itens: [
          'Viral: muito lacrimejamento, pouca secreção, pálpebra inchada. Dura até cerca de 15 dias.',
          'Bacteriana: muita secreção com pus. Dura cerca de 3 a 5 dias.',
          'Alérgica: coceira intensa, secreção clara em fios.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Viral: compressa gelada com soro fisiológico. Sem melhora em 5 dias: oftalmologista.',
          'Bacteriana: limpar com soro e colírio de tobramicina por 7 dias.',
          'Alérgica: compressa gelada e olopatadina 0,1% de 12 em 12 horas.',
          'Nunca colírio com corticoide ou anestésico para levar para casa.',
        ],
      },
      {
        titulo: 'Oftalmologista com urgência se',
        itens: [
          'Dor forte, visão pior, pupila alterada, olho duro ou vômitos (glaucoma agudo).',
          'Trauma, produto químico (lavar na hora, com muita água), usuário de lente de contato com dor.',
          'Recém-nascido com secreção no olho: pode ser gonorreia ou clamídia, internar.',
        ],
      },
      {
        titulo: 'Não confundir',
        itens: [
          'Hemorragia subconjuntival: mancha vermelha viva, sem dor nem secreção. Some sozinha. Medir a pressão.',
        ],
      },
    ],
    referencias: ['ms-cab28-queixas-2013', 'bula-tobramicina-colirio', 'bula-olopatadina'],
    ferramenta: { rota: '/plantao/olho-vermelho', nome: 'Será que é só conjuntivite?' },
  },
  {
    id: 'otite-externa',
    nome: 'Otite externa e cerume',
    sistema: 'olho-ouvido-boca',
    catalogo: 'Otite externa',
    resumo: 'Dor que piora ao mexer na orelha ou apertar o trago. Gotas com antibiótico por 7 dias, ouvido seco e sem cotonete. Idoso, diabético ou imunodeprimido com dor intensa: otite maligna.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Dor ao puxar a orelha, apertar o trago ou mastigar; ouvido tampado; canal inchado e vermelho, às vezes com pus.',
          'Muito comum depois de piscina, mar ou cotonete.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Gotas de antibiótico com corticoide: 3 gotas 2 vezes ao dia por 7 dias. Não usar com o tímpano perfurado.',
          'Dipirona ou paracetamol para a dor.',
          'Fungo (coceira, massa branca ou preta): limpeza e antifúngico tópico por cerca de 21 dias.',
          'Antibiótico por via oral só com febre, celulite da orelha ou gânglio doloroso.',
        ],
      },
      {
        titulo: 'Encaminhar com urgência',
        itens: [
          'Dor muito intensa, febre, paralisia facial, ou paciente imunodeprimido: otite externa maligna.',
          'Pilha pequena no ouvido: retirar na hora (queima e perfura).',
        ],
      },
      {
        titulo: 'Cerume',
        itens: [
          'Ouvido tampado e audição abafada, raramente com dor. Retirar no serviço, com o tímpano íntegro. Nunca com cotonete.',
        ],
      },
    ],
    referencias: ['ms-cab28-queixas-2013', 'bula-ciprofloxacino-hidrocortisona'],
  },
  {
    id: 'cistite',
    nome: 'Cistite na mulher (não complicada)',
    sistema: 'infeccoes',
    catalogo: 'Cistite não complicada (mulher)',
    resumo: 'Ardor ao urinar, urinar toda hora e dor no baixo ventre, sem febre: tratar sem exame. Fosfomicina em dose única ou nitrofurantoína por 5 dias.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Ardor, urina frequente, dor acima do púbis, às vezes sangue. Febre é rara.',
          'Mulher com quadro típico e sem complicação: não precisa de exame.',
          'Corrimento ou coceira junto: pensar em vaginite ou infecção sexualmente transmissível.',
        ],
      },
      {
        titulo: 'Pedir urina e urocultura em',
        itens: [
          'Gestante, homem, idoso, diabético, imunodeprimido, sonda vesical, falha do tratamento.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Fosfomicina 3 g em dose única, ou nitrofurantoína 100 mg de 6 em 6 horas por 5 dias.',
          'Sulfametoxazol + trimetoprima 800/160 mg de 12 em 12 horas por 3 dias, se não houver alergia e a resistência local for baixa (menos de 20%).',
          'O caderno do Ministério (2013) ainda cita norfloxacino. O guia do HC-FMUSP com a Anvisa (2024) é mais novo e é o que o app segue.',
          'Homem: sempre com urocultura e 7 dias.',
        ],
      },
      {
        titulo: 'É pielonefrite se',
        itens: [
          'Febre, dor nas costas, náusea ou vômito, Giordano positivo.',
        ],
      },
    ],
    referencias: ['hcfmusp-antimicrobianos-aps-2024', 'ms-cab28-queixas-2013', 'bula-sulfametoxazol-trimetoprima'],
  },
  {
    id: 'gastroenterite-adulto',
    nome: 'Diarreia aguda no adulto (gastroenterite)',
    sistema: 'gastro',
    catalogo: 'Diarreia aguda',
    resumo: 'Quase sempre viral e passa sozinha. Soro de reidratação e comida normal. Antibiótico só com sangue nas fezes e mau estado geral.',
    secoes: [
      {
        titulo: 'Avaliar',
        itens: [
          'Aguda: menos de 14 dias. Perguntar sangue, febre, vômitos, antibiótico recente, outros casos.',
          'Sede, boca seca, olhos fundos, pouca urina, pulso rápido: desidratação.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Sem desidratação: soro de reidratação após cada evacuação, à vontade, e manter a comida.',
          'Com desidratação: soro por via oral no serviço, 50 a 100 mL/kg em 4 a 6 horas, reavaliando.',
          'Choque, vômito que não para ou alteração da consciência: soro na veia.',
          'Remédio para cortar a diarreia não deve ser usado de rotina, e nunca com sangue ou febre alta.',
        ],
      },
      {
        titulo: 'Antibiótico',
        itens: [
          'Só com sangue nas fezes e comprometimento do estado geral: ciprofloxacino 500 mg de 12 em 12 horas por 3 dias. Reavaliar em 2 dias.',
          'Giárdia: secnidazol 2 g em dose única.',
        ],
      },
      {
        titulo: 'Hospital se',
        itens: [
          'Sinais de choque, vômitos incoercíveis, sangue em grande quantidade ou fezes pretas, idoso frágil que não bebe.',
        ],
      },
    ],
    referencias: ['ms-diarreia-2023', 'ms-cab28-queixas-2013'],
  },
  {
    id: 'constipacao',
    nome: 'Prisão de ventre (constipação)',
    sistema: 'gastro',
    catalogo: 'Constipação',
    resumo: 'Rever remédios que prendem o intestino, aumentar fibras e água, horário fixo para evacuar. Se não bastar, macrogol. Sangue, emagrecimento ou início recente no idoso: investigar.',
    secoes: [
      {
        titulo: 'O que é',
        itens: [
          'Dor ou esforço para evacuar, fezes duras ou sensação de não esvaziar. Evacuar de 3 vezes ao dia a 2 ou 3 vezes por semana é normal.',
        ],
      },
      {
        titulo: 'Causas a rever',
        itens: [
          'Remédios: opioide, ferro, cálcio, anti-histamínico, antidepressivo tricíclico, antiespasmódico, verapamil e outros bloqueadores de cálcio.',
          'Hipotireoidismo, diabetes, cálcio alto, Parkinson.',
        ],
      },
      {
        titulo: 'Sinais de alerta',
        itens: [
          'Sangue nas fezes, perda de peso, vômitos, barriga distendida, dor forte, ou início recente no idoso.',
          'Investigar com hemograma, TSH, glicemia, cálcio e colonoscopia.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Fibras: 15 a 20 g por dia, aumentando aos poucos, com cerca de 500 mL a mais de líquido.',
          'Sentar no vaso no mesmo horário, 15 a 45 minutos depois do café da manhã.',
          'Sem resposta: macrogol 17 g por dia. Bisacodil só de resgate.',
          'Fezes presas no reto: enema e, se preciso, retirada manual com anestésico em gel.',
        ],
      },
    ],
    referencias: ['msd-constipacao', 'bula-macrogol'],
  },
  {
    id: 'hemorroidas',
    nome: 'Hemorroidas',
    sistema: 'gastro',
    catalogo: 'Doença hemorroidária',
    resumo: 'Sangue vivo no papel, sem dor. Fibras, água e não fazer força. Dor forte é trombose ou fissura. Nunca culpar a hemorroida sem examinar.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Interna: sangue vivo ao evacuar, em geral sem dor.',
          'Externa com trombose: caroço roxo, muito doloroso, de início súbito.',
          'Dor cortante ao evacuar: pensar em fissura anal.',
        ],
      },
      {
        titulo: 'Graus da interna',
        itens: [
          'I: não sai. II: sai e volta sozinha. III: volta só com a mão. IV: não volta.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Fibras (20 a 35 g por dia), água, não segurar a vontade, pouco tempo no vaso.',
          'Banho de assento morno alivia, embora a evidência seja fraca.',
          'Crise: diosmina com hesperidina por 7 dias, analgésico comum.',
          'Graus I a III que não melhoram: ligadura elástica. Grau IV ou externa volumosa: cirurgia.',
        ],
      },
      {
        titulo: 'Investigar',
        itens: [
          'Examinar sempre (toque e anuscopia). Sangramento com idade de rastreamento, anemia, perda de peso ou mudança do hábito: colonoscopia.',
        ],
      },
    ],
    referencias: ['bvs-doenca-hemorroidaria', 'msd-hemorroidas', 'afya-hemorroidas-aga-2026', 'bula-diosmina-hesperidina'],
  },
  {
    id: 'fissura-anal',
    nome: 'Fissura anal',
    sistema: 'gastro',
    catalogo: 'Fissura anal',
    resumo: 'Dor cortante ao evacuar, com um risco de sangue. Banho de assento, fibras e pomada de diltiazem por 8 semanas.',
    secoes: [
      {
        titulo: 'Tratamento',
        itens: [
          'Banho de assento morno por 10 a 15 minutos, 2 a 4 vezes ao dia e depois de evacuar.',
          'Fibras 20 a 35 g por dia e, se preciso, laxativo osmótico.',
          'Diltiazem 2% manipulado, 3 vezes ao dia por 8 semanas (1ª escolha), ou nifedipino 0,2 a 0,3%.',
        ],
      },
      {
        titulo: 'Encaminhar',
        itens: [
          'Sem melhora em 8 semanas: proctologista.',
          'Fissura fora da linha média, múltipla ou com emagrecimento: investigar doença de Crohn, infecção ou câncer.',
        ],
      },
    ],
    referencias: ['telessaude-fissura-2018'],
  },
  {
    id: 'verminoses',
    nome: 'Verminoses (parasitoses intestinais)',
    sistema: 'infeccoes',
    catalogo: 'Verminoses',
    resumo: 'Albendazol 400 mg em dose única resolve a maioria. Estrongiloidíase e teníase, 3 dias; giárdia, secnidazol ou 5 dias de albendazol.',
    secoes: [
      {
        titulo: 'Tratamento (adulto e criança acima de 2 anos)',
        itens: [
          'Lombriga, ancilostomídeo, tricuríase e oxiúro: albendazol 400 mg em dose única. No oxiúro, repetir em 2 a 4 semanas e tratar a casa.',
          'Teníase e estrongiloidíase: albendazol 400 mg por dia por 3 dias.',
          'Giardíase: secnidazol 2 g em dose única no adulto, ou albendazol 400 mg por dia por 5 dias.',
          'Gestante: não usar albendazol no 1º trimestre.',
        ],
      },
      {
        titulo: 'Lembrar',
        itens: [
          'Antes de corticoide em dose alta ou imunossupressor: tratar estrongiloidíase, que pode disseminar e matar.',
          'Anemia ferropriva sem causa: pensar em ancilostomídeo.',
          'Coceira anal à noite: oxiúro.',
        ],
      },
      {
        titulo: 'Prevenção',
        itens: [
          'Lavar as mãos e os alimentos, beber água filtrada ou fervida, andar calçado, cortar as unhas.',
        ],
      },
    ],
    referencias: ['sp-albendazol-2025', 'ms-cab28-queixas-2013'],
  },
  {
    id: 'impetigo',
    nome: 'Impetigo',
    sistema: 'pele',
    catalogo: 'Impetigo',
    resumo: 'Crostas cor de mel no rosto da criança. Limpar com água e sabão e usar mupirocina. Muitas lesões ou febre: antibiótico por via oral.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Bolhinhas que rompem e formam crosta amarelada, no rosto e nos braços e pernas.',
          'Forma bolhosa: bolhas moles, por estafilococo.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Lavar com água e sabão 2 a 3 vezes ao dia e tirar as crostas (vaselina ajuda a amolecer).',
          'Poucas lesões: mupirocina 3 vezes ao dia, por no máximo 10 dias.',
          'Muitas lesões ou mau estado geral: cefalexina por 7 dias. Adulto, 250 a 500 mg de 6 em 6 horas; criança, 25 a 50 mg/kg/dia.',
          'Alternativa em dose única: penicilina benzatina, 1.200.000 UI no adulto e 50.000 UI/kg abaixo de 27 kg (máximo de 900.000).',
        ],
      },
      {
        titulo: 'Reavaliar',
        itens: [
          'Sem melhora em 3 a 5 dias, febre, ou urina escura e inchaço semanas depois (glomerulonefrite).',
        ],
      },
    ],
    referencias: ['ms-cab28-queixas-2013', 'bula-mupirocina'],
  },
  {
    id: 'herpes-labial',
    nome: 'Herpes labial',
    sistema: 'pele',
    catalogo: 'Herpes simples (labial e genital)',
    resumo: 'Bolhinhas agrupadas que ardem, no lábio. Aciclovir comprimido nas primeiras 72 horas. Pomada ajuda pouco. Perto do olho: oftalmologista.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Ardor ou formigamento, depois bolhinhas agrupadas, que viram feridas e crostas.',
          '1º episódio na criança: gengivoestomatite, com febre, feridas na boca e dificuldade para comer.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Começar em até 72 horas. Aciclovir 200 mg 5 vezes ao dia: 5 dias na recorrência, 7 a 10 dias no 1º episódio.',
          'O creme é pouco eficaz.',
          'Crises muito frequentes: discutir supressão (o Ministério cita 400 mg por dia).',
        ],
      },
      {
        titulo: 'Alerta',
        itens: [
          'Lesão no olho, recém-nascido, imunodeprimido, eczema extenso ou lesões espalhadas: avaliação urgente.',
          'Não beijar bebês nem dividir copo e batom enquanto houver ferida.',
        ],
      },
    ],
    referencias: ['ms-cab28-queixas-2013', 'bula-aciclovir-hsv'],
  },
  {
    id: 'herpes-zoster',
    nome: 'Herpes-zóster (cobreiro)',
    sistema: 'pele',
    catalogo: 'Herpes-zóster',
    resumo: 'Dor em queimação e bolhas de um lado só do corpo, em faixa. Aciclovir 800 mg 5 vezes ao dia por 7 dias, em até 72 horas.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Dor ou queimação alguns dias antes, depois bolhas agrupadas em faixa, sem passar da linha média.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Aciclovir 800 mg 5 vezes ao dia por 7 dias, de preferência nas primeiras 24 horas e até 72 horas das lesões: reduz a dor que fica depois.',
          'Imunodeprimido ou doença disseminada: aciclovir na veia, internado.',
          'Dor: dipirona ou paracetamol; se for forte, opioide fraco por pouco tempo. Dor que persiste depois das lesões: ver Dor neuropática na prescrição.',
        ],
      },
      {
        titulo: 'Urgência',
        itens: [
          'Testa, pálpebra ou ponta do nariz: risco para o olho, oftalmologista no mesmo dia.',
          'Paralisia facial com bolhas no ouvido, ou lesões em vários lugares.',
          'Paciente jovem ou com quadro extenso: oferecer teste de HIV.',
        ],
      },
      {
        titulo: 'Contágio',
        itens: [
          'Passa catapora a quem nunca teve. Cobrir as lesões e evitar gestante, bebê e imunodeprimido até secar.',
        ],
      },
    ],
    referencias: ['ms-herpes-zoster-2026'],
  },
  {
    id: 'micoses',
    nome: 'Micoses de pele: tinha, frieira, pano branco',
    sistema: 'pele',
    catalogo: 'Micoses de pele e unhas',
    resumo: 'Creme antifúngico 2 vezes ao dia, continuando 1 a 2 semanas depois de sumir. Couro cabeludo e unha precisam de comprimido. Nistatina não serve para tinha.',
    secoes: [
      {
        titulo: 'Tinha do corpo e da virilha',
        itens: [
          'Placa que cresce em anel, com borda elevada que descama e coça. Na virilha, em geral poupa o escroto.',
          'Miconazol 2%, clotrimazol 1% ou terbinafina 1%, 2 vezes ao dia, até sumir e por mais 1 a 2 semanas (2 a 6 semanas no total).',
          'Extensa ou falha do creme: terbinafina 250 mg por dia, 1 a 3 semanas.',
        ],
      },
      {
        titulo: 'Frieira (tinha do pé)',
        itens: [
          'Fissura e descamação entre os dedos. Mesmo creme, 1 a 2 vezes ao dia, por até 6 semanas.',
          'Falha: terbinafina 250 mg por dia por 2 semanas.',
          'É porta de entrada de erisipela: tratar sempre no diabético.',
        ],
      },
      {
        titulo: 'Couro cabeludo (criança)',
        itens: [
          'Falha de cabelo com descamação e pontos pretos. Sempre por via oral: griseofulvina 20 a 25 mg/kg/dia por 6 a 12 semanas, ou terbinafina por peso a partir de 4 anos.',
          'Pode voltar à escola depois de começar o comprimido.',
        ],
      },
      {
        titulo: 'Pano branco (pitiríase versicolor)',
        itens: [
          'Manchas claras ou escuras que descamam ao esticar a pele. Creme azólico 1 a 2 vezes ao dia por 1 a 4 semanas.',
          'Extensa: fluconazol 300 mg 1 vez por semana por 2 a 4 semanas. Terbinafina oral não funciona.',
          'A cor da pele demora meses para voltar: não é falha.',
        ],
      },
      {
        titulo: 'Unha',
        itens: [
          'Terbinafina 250 mg por dia: mão, 6 semanas; pé, 12 semanas. Confirmar com exame micológico antes. Não usar em doença do fígado.',
        ],
      },
      {
        titulo: 'Evitar',
        itens: [
          'Pomada com corticoide: mascara e espalha a tinha.',
          'Cetoconazol por via oral: lesão no fígado.',
        ],
      },
    ],
    referencias: ['telessauders-dermatofitoses-2025', 'telessauders-pitiriase', 'bula-terbinafina'],
  },
  {
    id: 'pediculose',
    nome: 'Piolho (pediculose)',
    sistema: 'pediatria',
    catalogo: 'Piolho (pediculose)',
    resumo: 'Permetrina 1% por 10 minutos, pente fino e repetir no 9º dia. Tratar quem tem piolho vivo em casa no mesmo dia.',
    secoes: [
      {
        titulo: 'Tratamento',
        itens: [
          'Permetrina 1% loção: deixar 10 minutos e enxaguar com água morna. Não lavar a cabeça por 24 a 48 horas. Repetir no 9º dia.',
          'Pode a partir de 2 meses de idade e na gravidez.',
          'Pente fino com o cabelo úmido e condicionador.',
          'Falha com uso certo: ivermectina 200 mcg/kg por via oral, repetir em 7 dias (não usar abaixo de 15 kg nem na gestação).',
        ],
      },
      {
        titulo: 'Casa e escola',
        itens: [
          'Lavar em água quente ou passar a ferro as roupas, toalhas e roupa de cama dos últimos 2 dias.',
          'Pentes e escovas em água quente por 5 a 10 minutos.',
          'Lêndea vazia não precisa de novo tratamento. Não é motivo para afastar da escola depois de tratar.',
        ],
      },
    ],
    referencias: ['telessauders-pediculose'],
  },
  {
    id: 'assadura',
    nome: 'Assadura (dermatite de fralda)',
    sistema: 'pediatria',
    catalogo: 'Assadura',
    resumo: 'Trocar mais a fralda, lavar com água, secar bem e usar óxido de zinco em todas as trocas. Se pega as dobras e tem pontinhos em volta, é cândida: juntar miconazol creme.',
    secoes: [
      {
        titulo: 'Irritativa',
        itens: [
          'Vermelhidão nas áreas de contato, poupando as dobras.',
          'Água morna a cada troca, secar sem esfregar, camada grossa de óxido de zinco em todas as trocas.',
          'Deixar um tempo sem fralda todo dia.',
        ],
      },
      {
        titulo: 'Por cândida',
        itens: [
          'Vermelho vivo, pega as dobras e tem lesões satélites (pontinhos em volta). Comum depois de antibiótico.',
          'Miconazol creme 2 a 3 vezes ao dia por 7 a 10 dias, antes da pomada de barreira. Alternativa: nistatina creme. Olhar a boca: pode ter sapinho.',
        ],
      },
      {
        titulo: 'Reavaliar',
        itens: [
          'Bolhas, pus, febre, sangramento ou sem melhora em poucos dias.',
        ],
      },
    ],
    referencias: ['jundiai-pediatria-2024', 'sorocaba-dermatite-fraldas'],
  },
  {
    id: 'cefaleia-tensional',
    nome: 'Dor de cabeça tensional',
    sistema: 'neuro',
    catalogo: 'Analgésicos e antitérmicos',
    resumo: 'Aperto dos dois lados, leve a moderado, sem náusea e sem piorar ao andar. Analgésico comum, no máximo 3 dias por semana, e tratar sono e estresse.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Dor em aperto ou peso, dos dois lados, leve a moderada, que não impede as atividades.',
          'Latejante, de um lado, com náusea ou incômodo com luz: ver Enxaqueca.',
        ],
      },
      {
        titulo: 'Sinais de alerta',
        itens: [
          'Dor súbita e muito forte, ou a pior da vida.',
          'Febre com rigidez de nuca, convulsão, confusão ou alteração no exame neurológico.',
          'Começo depois dos 50 anos, piora progressiva ou mudança do padrão.',
          'Sempre do mesmo lado, trauma, câncer, HIV ou gestação.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Dipirona ou paracetamol, 500 mg a 1 g por dose. Alternativa: ibuprofeno.',
          'Limitar analgésico a 3 dias por semana: mais que isso causa dor de cabeça por excesso de remédio.',
          'Sem opioide.',
        ],
      },
      {
        titulo: 'Prevenir',
        itens: [
          'Exercício regular, horário de sono, relaxamento e diário da dor.',
          'Dor em muitos dias do mês: discutir amitriptilina em dose baixa, à noite.',
        ],
      },
    ],
    referencias: ['ms-cab28-queixas-2013', 'abn-sbce-cefaleia-urgencia'],
  },
  {
    id: 'lombalgia',
    nome: 'Dor nas costas (lombalgia aguda)',
    sistema: 'reumato',
    catalogo: 'Dor e inflamação',
    resumo: 'Sem sinal de alerta não precisa de exame de imagem. Manter-se ativo, dipirona ou paracetamol e anti-inflamatório por pouco tempo. Melhora em até 6 semanas.',
    secoes: [
      {
        titulo: 'Sinais de alerta',
        itens: [
          'Perda de força progressiva, retenção ou perda de urina ou fezes, dormência entre as pernas: cauda equina, ressonância urgente.',
          'Febre, imunodepressão, droga na veia: infecção.',
          'Câncer, emagrecimento, dor noturna; trauma, osteoporose, corticoide; idade acima de 70 anos.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Continuar as atividades: repouso na cama atrapalha.',
          'Dipirona ou paracetamol. Anti-inflamatório pelo menor tempo, evitando em idoso, hipertenso descontrolado, doença renal ou do coração.',
          'Relaxante muscular por poucos dias; dá sono.',
          'Opioide fraco por pouco tempo, só se nada resolver.',
        ],
      },
      {
        titulo: 'Imagem',
        itens: [
          'Não pedir de rotina. Pedir com sinal de alerta ou sem melhora em 6 a 8 semanas.',
        ],
      },
    ],
    referencias: ['sbn-lombalgia-2025', 'curitiba-lombalgia-2022'],
    ferramenta: { rota: '/plantao/lombalgia', nome: 'Abrir no Plantão' },
  },
  {
    id: 'vertigem',
    nome: 'Vertigem e tontura',
    sistema: 'neuro',
    catalogo: 'Vertigem',
    resumo: 'Tudo roda por segundos ao virar na cama: vertigem posicional, resolve com manobra e não com remédio. Vertigem com sinal neurológico ou sem conseguir andar é AVC até prova em contrário.',
    secoes: [
      {
        titulo: 'Periférica ou central',
        itens: [
          'Periférica: nistagmo horizontal, que diminui ao fixar o olhar; consegue andar; muita náusea; pode ter zumbido ou surdez.',
          'Central: nistagmo vertical, que não diminui ao fixar; não consegue ficar em pé; visão dupla, fala enrolada, fraqueza.',
        ],
      },
      {
        titulo: 'As três mais comuns',
        itens: [
          'Posicional (VPPB): segundos, ao virar na cama ou olhar para cima. Dix-Hallpike positivo. Tratar com a manobra de Epley.',
          'Neurite vestibular: dias seguidos, de início agudo, sem surdez.',
          'Ménière: crises de horas, com zumbido, ouvido cheio e perda de audição.',
        ],
      },
      {
        titulo: 'Remédio',
        itens: [
          'Dimenidrinato 50 mg por poucos dias, só na crise. Usar por muito tempo atrasa a recuperação.',
          'Idoso: evitar, pelo risco de confusão e queda.',
          'Reabilitação vestibular ajuda muito nas que persistem.',
        ],
      },
      {
        titulo: 'Tontura que não roda',
        itens: [
          'Medir a pressão deitado e em pé (queda de 20 mmHg na sistólica), glicemia, ritmo cardíaco, e rever remédios de pressão.',
        ],
      },
      {
        titulo: 'Emergência',
        itens: [
          'Início súbito com sinal neurológico, dor de cabeça nova na nuca ou incapacidade de andar.',
        ],
      },
    ],
    referencias: ['ms-cab28-queixas-2013', 'sanarmed-neurite-vestibular-2026'],
    ferramenta: { rota: '/plantao/vertigem-aguda', nome: 'É AVC? Exame HINTS' },
  },
  {
    id: 'afta',
    nome: 'Afta',
    sistema: 'olho-ouvido-boca',
    catalogo: 'Afta',
    resumo: 'Cura sozinha em 7 a 15 dias. Triancinolona em pasta à noite alivia. Passou de 15 dias: investigar câncer de boca.',
    secoes: [
      {
        titulo: 'Tratamento',
        itens: [
          'Triancinolona em pasta (orabase): camada fina, sem esfregar, à noite.',
          'Lidocaína gel para a dor antes de comer. Boa higiene da boca; evitar comida ácida, dura ou muito quente.',
          'Não usar corticoide se houver suspeita de herpes, sapinho ou infecção.',
        ],
      },
      {
        titulo: 'Investigar',
        itens: [
          'Ferida que não cura em 15 dias, endurecida ou em fumante: biópsia.',
          'Aftas grandes e repetidas: ferro, B12, folato, HIV, doença celíaca, Crohn e Behçet (feridas genitais ou olho vermelho).',
        ],
      },
    ],
    referencias: ['ms-cab28-queixas-2013', 'bula-triancinolona-orabase'],
  },
  {
    id: 'tercol-calazio',
    nome: 'Terçol e calázio',
    sistema: 'olho-ouvido-boca',
    resumo: 'Compressa morna 5 a 10 minutos, 2 ou 3 vezes ao dia. Não espremer. Pálpebra toda vermelha com febre é celulite.',
    secoes: [
      {
        titulo: 'Diferença',
        itens: [
          'Terçol (hordéolo): caroço doloroso e vermelho na borda da pálpebra.',
          'Calázio: caroço mais fundo, sem dor.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Compressa morna. A maioria melhora sozinha.',
          'Pomada de antibiótico em geral não resolve.',
          'Persistente ou grande: oftalmologista para drenagem ou infiltração.',
        ],
      },
      {
        titulo: 'Alerta',
        itens: [
          'Inchaço que se espalha pela pálpebra: antibiótico por via oral. Dor ao mexer o olho, visão pior ou olho saltado: hospital.',
          'Calázio que volta sempre no mesmo lugar: biópsia.',
        ],
      },
    ],
    referencias: ['msd-calazio'],
    ferramenta: { rota: '/plantao/calazio-hordeolo', nome: 'Abrir no Plantão' },
  },
  {
    id: 'hemorragia-pos-parto',
    nome: 'Hemorragia pós-parto',
    sistema: 'gestacao',
    resumo: '500 mL, ou 300 mL com pulso, pressão ou índice de choque alterado. Massagem, ocitocina e ácido tranexâmico ao mesmo tempo, na 1ª hora.',
    secoes: [
      {
        titulo: 'Reconhecer',
        itens: [
          'Perda medida de 500 mL ou mais, ou de 300 mL com sinal anormal, em 24 horas.',
          'Índice de choque (pulso ÷ PAS) de 0,9 ou mais já é alterado.',
        ],
      },
      {
        titulo: 'Os 4 Ts',
        itens: [
          'Tônus (cerca de 70%), trauma, tecido e trombina.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Massagem bimanual, dois acessos, sonda vesical e exames.',
          'Ocitocina 5 UI IV em 3 minutos + 20 a 40 UI em 500 mL de soro; ácido tranexâmico 1 g IV em 10 minutos, nas primeiras 3 horas.',
          'Metilergometrina 0,2 mg IM (nunca em hipertensa); misoprostol 800 mcg retal.',
          'Balão, traje antichoque e cirurgia se não parar.',
        ],
      },
      {
        titulo: 'Prevenir',
        itens: [
          'Ocitocina 10 UI IM logo após o nascimento, em todo parto.',
        ],
      },
    ],
    referencias: ['fiocruz-hpp-2025', 'ms-zero-morte-materna-2017', 'hcufmg-hpp-2024'],
    ferramenta: { rota: '/plantao/hemorragia-pos-parto', nome: 'Abrir no Plantão' },
  },
  {
    id: 'urticaria',
    nome: 'Urticária',
    sistema: 'pele',
    catalogo: 'Rinite e urticária',
    resumo: 'Placas que coçam e somem em menos de 24 horas. Loratadina todo dia por 4 a 6 semanas, não só quando aparece. Falta de ar, vômito ou tontura junto é anafilaxia.',
    secoes: [
      {
        titulo: 'Primeiro: é anafilaxia?',
        itens: [
          'Urticária com falta de ar, chiado, rouquidão, vômitos, dor abdominal, tontura ou desmaio: adrenalina IM na hora (tela Anafilaxia).',
          'Urticária sozinha não precisa de adrenalina.',
        ],
      },
      {
        titulo: 'Quadro',
        itens: [
          'Placas elevadas, com muita coceira, que mudam de lugar e somem em até 24 horas.',
          'Aguda: menos de 6 semanas. Causas: virose, remédio, alimento, picada. Muitas vezes não se acha a causa.',
          'Lesão que fica no mesmo lugar por mais de 24 horas, dói ou deixa mancha: pensar em vasculite. Circular com caneta e rever no dia seguinte.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Loratadina 10 mg 1 vez ao dia, todos os dias, por 4 a 6 semanas. De 2 a 5 anos: 5 mg.',
          'Sem controle: aumentar o de 2ª geração para 2 a 4 vezes a dose (uso fora da bula).',
          'Coceira que não deixa dormir: dexclorfeniramina 2 mg à noite. Evitar em idoso.',
          'Angioedema ou lesões que persistem: prednisona 20 a 60 mg por dia por 3 a 10 dias; criança, prednisolona 0,5 a 1 mg/kg/dia por 3 a 7 dias.',
          'Suspender o gatilho e evitar anti-inflamatório, AAS e álcool, que pioram.',
        ],
      },
      {
        titulo: 'Mais de 6 semanas (crônica)',
        itens: [
          'Não é alergia. Pedir hemograma, VSG, função renal e hepática e TSH, e encaminhar ao alergista ou dermatologista.',
        ],
      },
    ],
    referencias: ['telessauders-urticaria', 'asbai-urticaria-2025'],
    ferramenta: { rota: '/plantao/anafilaxia', nome: 'Anafilaxia no Plantão' },
  },
  {
    id: 'dismenorreia',
    nome: 'Cólica menstrual (dismenorreia)',
    sistema: 'gestacao',
    catalogo: 'Cólica menstrual',
    resumo: 'Anti-inflamatório desde a véspera ou o primeiro sinal, por 3 dias. Quer evitar gravidez: anticoncepcional. Sem melhora em 3 meses, pensar em endometriose.',
    secoes: [
      {
        titulo: 'Primária',
        itens: [
          'Cólica no baixo ventre que vai para as costas e coxas, pior nos dias 1 e 2, por 8 a 72 horas.',
          'Começa meses depois da 1ª menstruação. Pode dar enjoo, diarreia e dor de cabeça. Exame normal.',
        ],
      },
      {
        titulo: 'Suspeitar de causa secundária',
        itens: [
          'Começou mais de 2 anos depois da menarca, piora com o tempo ou dói fora da menstruação.',
          'Dor na relação ou ao evacuar, dificuldade de engravidar: endometriose.',
          'Atraso menstrual ou sangramento anormal: fazer teste de gravidez.',
          'Corrimento, febre: doença inflamatória pélvica. Dor desde a 1ª menstruação: malformação.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Ibuprofeno 600 mg de 8 em 8 horas, com comida, começando na véspera ou no primeiro sinal, por 3 dias.',
          'Alternativa: butilbrometo de escopolamina, ou dipirona se não puder usar anti-inflamatório.',
          'Anticoncepcional combinado (melhor sem pausa) ou DIU hormonal: 1ª escolha em quem também quer evitar gravidez.',
          'DIU de cobre pode piorar a cólica.',
        ],
      },
      {
        titulo: 'Reavaliar',
        itens: [
          'Sem melhora em 3 meses: exame ginecológico e ultrassom transvaginal.',
        ],
      },
    ],
    referencias: ['rbgo-dismenorreia-2020', 'bula-ibuprofeno'],
  },
  {
    id: 'catapora',
    nome: 'Catapora (varicela)',
    sistema: 'pediatria',
    resumo: 'Bolhas, feridas e crostas ao mesmo tempo, com coceira. Antitérmico e anti-histamínico. Nunca AAS. Em casa até tudo virar crosta. Aciclovir para quem tem risco.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Febre e manchas que viram bolhas e depois crostas, em ondas: lesões de várias fases no mesmo lugar.',
          'Transmite de 1 a 2 dias antes das manchas até todas virarem crosta. Incubação de 10 a 21 dias.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Dipirona ou paracetamol, e anti-histamínico por via oral para a coceira. Cortar as unhas.',
          'Não usar AAS (síndrome de Reye). Evitar também ibuprofeno, ligado a infecção grave da pele.',
          'Ferida com pus ou vermelhidão que cresce: antibiótico para estafilococo e estreptococo.',
        ],
      },
      {
        titulo: 'Aciclovir',
        itens: [
          'Para quem tem risco: adolescente e adulto, doença crônica de pele ou pulmão, uso prolongado de AAS ou de corticoide. De preferência nas primeiras 24 horas.',
          'Adulto: 800 mg 5 vezes ao dia por 7 dias.',
          'Criança: 20 mg/kg por dose, 5 vezes ao dia, por 5 dias. O guia do Ministério imprime máximo de 800 mg por dia, que não fecha com essa conta; o teto usual é de 800 mg por dose. Confirmar antes de prescrever.',
          'Imunodeprimido, recém-nascido ou caso grave: internar, aciclovir IV 10 mg/kg de 8 em 8 horas.',
        ],
      },
      {
        titulo: 'Contatos',
        itens: [
          'Vacina de bloqueio até 120 horas do contato.',
          'Gestante sem imunidade, imunodeprimido, menor de 9 meses e recém-nascido de mãe com catapora perto do parto: imunoglobulina até 96 horas, 125 UI para cada 10 kg (máximo de 625).',
        ],
      },
      {
        titulo: 'Alerta',
        itens: [
          'Falta de ar, sonolência, vômitos que não param, desequilíbrio ao andar, febre que volta depois de baixar.',
          'Notificar caso grave, óbito e surto.',
        ],
      },
    ],
    referencias: ['ms-gvs-varicela', 'ms-herpes-zoster-2026'],
  },
  {
    id: 'mao-pe-boca',
    nome: 'Doença mão-pé-boca',
    sistema: 'pediatria',
    resumo: 'Febre, feridas na boca e bolinhas nas mãos e nos pés. Passa sozinha em 5 a 7 dias. O risco é a criança parar de beber.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Menor de 5 anos. Febre baixa e dor de garganta; 1 a 2 dias depois, feridas na boca e manchas ou bolhas em palmas, plantas e nádegas.',
          'Em geral não coça. Semanas depois, pode descamar e soltar a unha: é benigno.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Dipirona ou paracetamol. Não há antiviral.',
          'Líquidos frios e alimentos moles. Manter a amamentação.',
          'Não usar antibiótico nem corticoide.',
        ],
      },
      {
        titulo: 'Contágio',
        itens: [
          'Pega por saliva, secreção, bolhas e fezes; nas fezes o vírus sai por semanas.',
          'Afastar até sumirem a febre e os sintomas (5 a 7 dias) ou até as bolhas secarem. Lavar as mãos depois de trocar fraldas; limpar brinquedos.',
          'Surto em creche: notificar.',
        ],
      },
      {
        titulo: 'Hospital se',
        itens: [
          'Não bebe, urina pouco, sonolência, vômitos, febre por mais de 3 dias, tremores ou dificuldade para andar.',
        ],
      },
    ],
    referencias: ['telessauders-mao-pe-boca', 'ses-rs-mao-pe-boca-2024'],
  },
  {
    id: 'sapinho',
    nome: 'Sapinho (candidíase oral)',
    sistema: 'pediatria',
    catalogo: 'Sapinho (candidíase oral)',
    resumo: 'Placas brancas na boca que não saem ao limpar. Nistatina 4 vezes ao dia por 7 a 14 dias, tratando a mãe junto. No adulto sem motivo, pedir teste de HIV.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Placas brancas na língua e na bochecha, que sangram ao raspar. Leite sai fácil com gaze; sapinho não.',
          'No bebê é comum. Olhar também a assadura.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Nistatina 100.000 UI/mL: 1 a 2 mL em cada canto da boca, 4 vezes ao dia, por 7 a 14 dias, depois das mamadas.',
          'Mãe que amamenta: miconazol creme nas mamas depois de cada mamada, durante o tratamento do bebê. Limpar antes da próxima.',
          'Ferver bico, chupeta e mamadeira.',
        ],
      },
      {
        titulo: 'Adulto',
        itens: [
          'Usa bombinha com corticoide: espaçador e enxaguar a boca. Prótese: tirar à noite e limpar.',
          'Sem explicação: teste de HIV e glicemia. Dor para engolir: candidíase do esôfago.',
        ],
      },
    ],
    referencias: ['jundiai-pediatria-2024'],
  },
  {
    id: 'dispepsia',
    nome: 'Gastrite e má digestão (dispepsia)',
    sistema: 'gastro',
    catalogo: 'Refluxo (DRGE)',
    resumo: 'Queimação ou estufamento no alto da barriga. Procurar sinal de alarme, parar anti-inflamatório, tratar H. pylori e usar omeprazol por 4 a 8 semanas. Lembrar do coração.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Dor ou queimação na boca do estômago, estufamento, saciedade precoce.',
          'Se o principal for azia que sobe: ver Refluxo.',
        ],
      },
      {
        titulo: 'Não deixar passar',
        itens: [
          'Dor de início súbito, com suor ou falta de ar, ou em quem tem risco cardíaco: ECG, pode ser infarto.',
          'Dor à direita depois de comida gordurosa: vesícula. Dor que vai para as costas: pâncreas.',
        ],
      },
      {
        titulo: 'Endoscopia',
        itens: [
          'Sinal de alarme: perda de peso, sangramento, anemia, vômito recorrente, dificuldade ou dor para engolir, câncer gástrico na família.',
          'Sintoma novo em pessoa mais velha: o corte varia de 45 a 60 anos conforme a fonte.',
        ],
      },
      {
        titulo: 'Sem alarme',
        itens: [
          'Suspender anti-inflamatório e AAS sem indicação; reduzir álcool e cigarro.',
          'Testar e tratar H. pylori (ver o resumo).',
          'Omeprazol 20 mg por dia, 30 minutos antes do café, por 4 a 8 semanas. Depois, tentar parar.',
          '"Gastrite" na endoscopia é comum e nem sempre explica a dor.',
        ],
      },
    ],
    referencias: ['msd-dispepsia', 'usp-dispepsia-funcional'],
  },
  {
    id: 'dor-de-dente',
    nome: 'Dor de dente e abscesso dentário',
    sistema: 'olho-ouvido-boca',
    resumo: 'Remédio alivia, quem resolve é o dentista. Antibiótico só com inchaço, febre ou trismo. Inchaço no assoalho da boca ou no pescoço é emergência.',
    secoes: [
      {
        titulo: 'Qual é',
        itens: [
          'Dói só com frio, doce ou pressão: cárie ou pulpite reversível.',
          'Dói sozinha, contínua, pior à noite: pulpite irreversível.',
          'Dor ao morder, dente "crescido", inchaço ou pus: abscesso.',
          'Dor forte 1 a 2 dias depois de extrair: alveolite.',
        ],
      },
      {
        titulo: 'No plantão',
        itens: [
          'Paracetamol 750 mg de 6 em 6 horas (máximo de 4 g por dia) ou dipirona; ibuprofeno se não houver contraindicação.',
          'Bochecho com água morna e sal. Nunca aspirina no dente: queima a gengiva.',
          'Com inchaço, febre ou dificuldade para abrir a boca: amoxicilina 500 mg de 8 em 8 horas e reavaliar em 48 a 72 horas.',
          'Encaminhar ao dentista em 24 a 48 horas em todos os casos.',
        ],
      },
      {
        titulo: 'Emergência',
        itens: [
          'Inchaço no assoalho da boca ou no pescoço, dificuldade para engolir ou respirar, língua empurrada para cima (angina de Ludwig).',
          'Inchaço que chega ao olho, febre alta ou toxemia.',
        ],
      },
    ],
    referencias: ['ms-cab28-queixas-2013'],
  },
  {
    id: 'doenca-inflamatoria-pelvica',
    nome: 'Doença inflamatória pélvica (DIP)',
    sistema: 'gestacao',
    catalogo: 'Doença inflamatória pélvica',
    resumo: 'Dor no baixo ventre com dor ao mexer o colo: tratar já. Ceftriaxona 500 mg IM + doxiciclina + metronidazol por 14 dias. Gestante ou grave: internar.',
    secoes: [
      {
        titulo: 'Suspeitar',
        itens: [
          'Dor no baixo ventre, dor à palpação dos anexos e à mobilização do colo.',
          'Ajudam: febre, corrimento, massa pélvica, leucocitose, PCR alta.',
          'Sempre: teste de gravidez (gravidez ectópica) e pensar em apendicite.',
        ],
      },
      {
        titulo: 'Tratamento em casa (PCDT)',
        itens: [
          'Ceftriaxona 500 mg IM em dose única + doxiciclina 100 mg de 12 em 12 horas por 14 dias + metronidazol 500 mg de 12 em 12 horas por 14 dias.',
          'Rever em até 72 horas. DIU não precisa ser retirado.',
        ],
      },
      {
        titulo: 'Internar',
        itens: [
          'Abscesso tubo-ovariano, gestação, sem melhora em 72 horas, vômitos, estado geral ruim ou dúvida com emergência cirúrgica.',
        ],
      },
      {
        titulo: 'Parcerias',
        itens: [
          'Dos últimos 2 meses, mesmo sem sintoma: ceftriaxona 500 mg IM + azitromicina 1 g. Sem relação até o fim do tratamento.',
          'Oferecer testes de HIV, sífilis e hepatites B e C.',
        ],
      },
    ],
    referencias: ['pcdt-ist-2022'],
  },
  {
    id: 'ulceras-genitais',
    nome: 'Úlceras genitais',
    sistema: 'infeccoes',
    catalogo: 'Úlceras genitais',
    resumo: 'Dolorosa com bolhinhas: herpes. Única, limpa e sem dor: sífilis. Dolorosa e com pus: cancroide. Na dúvida, tratar sífilis e cancroide no mesmo dia.',
    secoes: [
      {
        titulo: 'Como separar',
        itens: [
          'Herpes: várias bolhinhas que viram feridas dolorosas e voltam.',
          'Sífilis primária: ferida única, sem dor, fundo limpo, borda dura.',
          'Cancroide: feridas dolorosas, fundo sujo, íngua que supura.',
          'Linfogranuloma: feridinha que passa despercebida e íngua grande que drena por vários furos.',
          'Donovanose: ferida que cresce devagar, vermelho vivo, sangra fácil, sem íngua.',
        ],
      },
      {
        titulo: 'Tratamento (PCDT)',
        itens: [
          'Herpes, 1º episódio: aciclovir 400 mg 3 vezes ao dia por 7 a 10 dias; recidiva, 5 dias.',
          'Sífilis recente: penicilina benzatina 2,4 milhões UI IM em dose única.',
          'Cancroide: azitromicina 1 g em dose única.',
          'Linfogranuloma: doxiciclina 100 mg de 12 em 12 horas por 21 dias.',
          'Donovanose: azitromicina 1 g por semana por 3 semanas ou mais.',
        ],
      },
      {
        titulo: 'Sem laboratório',
        itens: [
          'Sem bolhinhas: tratar sífilis e cancroide.',
          'Mais de 4 semanas de ferida: incluir donovanose e fazer biópsia.',
        ],
      },
      {
        titulo: 'Sempre',
        itens: [
          'Testes de HIV, sífilis e hepatites, notificar quando couber, chamar as parcerias, preservativo e vacinas (hepatite B e HPV).',
        ],
      },
    ],
    referencias: ['pcdt-ist-2022'],
  },
  {
    id: 'mordeduras',
    nome: 'Mordedura de cão e gato',
    sistema: 'urgencia',
    catalogo: 'Mordeduras',
    resumo: 'Lavar muito com água e sabão. Pensar em três coisas: raiva, tétano e infecção. Gato e ferida profunda na mão infectam mais.',
    secoes: [
      {
        titulo: 'Na hora',
        itens: [
          'Lavar com água corrente e sabão, irrigar com soro. Não fechar ferida profunda, da mão ou infectada; no rosto, avaliar sutura.',
          'Ver tendão, nervo, articulação e corpo estranho.',
        ],
      },
      {
        titulo: 'Antibiótico',
        itens: [
          'Superficial: não precisa.',
          'Profunda sem infecção: amoxicilina com clavulanato 500/125 mg de 8 em 8 horas por 3 dias.',
          'Com infecção: mesma dose por 5 a 7 dias. Criança: 50 a 90 mg/kg/dia.',
          'Alergia à penicilina: clindamicina 300 a 450 mg de 8 em 8 horas + sulfametoxazol com trimetoprima 800/160 mg de 12 em 12 horas.',
        ],
      },
      {
        titulo: 'Raiva e tétano',
        itens: [
          'Raiva: observar cão ou gato por 10 dias; vacina e soro conforme a gravidade e o animal (tela Raiva).',
          'Tétano: conforme as doses de vacina (tela Tétano).',
        ],
      },
      {
        titulo: 'Hospital',
        itens: [
          'Mão com inchaço ou dor ao mexer, articulação, febre, ferida extensa, imunodeprimido ou sem baço.',
        ],
      },
    ],
    referencias: ['hcfmusp-antimicrobianos-aps-2024'],
    ferramenta: { rota: '/plantao/raiva', nome: 'Raiva: vacina e soro' },
  },
  {
    id: 'diverticulite',
    nome: 'Diverticulite aguda',
    sistema: 'gastro',
    catalogo: 'Diverticulite',
    resumo: 'Dor no lado esquerdo do baixo ventre com febre. Tomografia confirma. Sem complicação: tratar em casa. Colonoscopia só depois de 6 semanas.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Dor contínua na fossa ilíaca esquerda, febre, mudança do intestino, leucocitose.',
          'Tomografia com contraste confirma e procura abscesso ou perfuração.',
        ],
      },
      {
        titulo: 'Não complicada, em casa',
        itens: [
          'Ciprofloxacino 500 mg de 12 em 12 horas + metronidazol 500 mg de 8 em 8 horas, por 7 a 14 dias (o HC-UFMG usa 10 a 14).',
          'Alternativa: amoxicilina com clavulanato.',
          'Dieta líquida nos primeiros 2 dias, avançando conforme a melhora. Paracetamol para a dor; evitar anti-inflamatório.',
          'Rever em 48 a 72 horas.',
        ],
      },
      {
        titulo: 'Internar',
        itens: [
          'Abscesso, perfuração, obstrução, peritonite, sepse, vômitos, imunodeprimido, comorbidade importante, ou sem melhora.',
        ],
      },
      {
        titulo: 'Depois',
        itens: [
          'Colonoscopia cerca de 6 semanas após a crise, para afastar câncer. Nunca durante a crise.',
          'Fibras, água, exercício, parar de fumar.',
        ],
      },
    ],
    referencias: ['hc-ufmg-diverticulite-2025', 'acta-diverticulite'],
  },
  {
    id: 'sangramento-uterino',
    nome: 'Sangramento uterino aumentado',
    sistema: 'gestacao',
    catalogo: 'Sangramento menstrual aumentado',
    resumo: 'Primeiro: teste de gravidez e estabilidade. Depois, a causa. Anti-inflamatório, ácido tranexâmico ou hormônio controlam; repor ferro.',
    secoes: [
      {
        titulo: 'Primeiro',
        itens: [
          'Beta-hCG em toda mulher em idade fértil. Pulso e pressão: instável vai para o pronto-socorro.',
          'Exame especular: de onde vem o sangue?',
          'Hemograma; TSH, plaquetas e coagulação conforme a história.',
        ],
      },
      {
        titulo: 'Causas',
        itens: [
          'Estruturais: pólipo, adenomiose, mioma, câncer ou hiperplasia.',
          'Não estruturais: coagulopatia (adolescente com fluxo intenso desde a menarca), falta de ovulação, remédio (anticoagulante, hormônio), DIU, infecção.',
          'Depois da menopausa: ultrassom transvaginal e biópsia do endométrio, sempre.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Anti-inflamatório durante a menstruação: reduz o fluxo em 30 a 50%.',
          'Ácido tranexâmico 500 mg de 8 em 8 horas por 3 a 4 dias, só na menstruação. Não usar com trombose.',
          'Anticoncepcional combinado (se não houver contraindicação) ou medroxiprogesterona 10 mg por dia por 10 a 12 dias no ciclo sem ovulação.',
          'DIU hormonal: bom resultado a longo prazo.',
          'Anemia: ferro.',
        ],
      },
      {
        titulo: 'Encaminhar',
        itens: [
          'Falha do tratamento, massa pélvica, mais de 45 anos com sangramento novo, ou suspeita de câncer.',
        ],
      },
    ],
    referencias: ['ms-cab28-queixas-2013', 'bula-acido-tranexamico'],
  },
  {
    id: 'cefaleia-em-salvas',
    nome: 'Cefaleia em salvas',
    sistema: 'neuro',
    catalogo: 'Cefaleia em salvas',
    resumo: 'Dor atroz em volta de um olho, por 15 minutos a 3 horas, com olho vermelho e lacrimejando. Oxigênio a 100% e sumatriptano subcutâneo. Verapamil previne.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Dor muito forte, sempre de um lado, ao redor do olho, com lacrimejamento, nariz escorrendo, pálpebra caída. A pessoa não para quieta.',
          'Vem em salvas: todo dia, muitas vezes na mesma hora, por semanas. Mais em homens.',
        ],
      },
      {
        titulo: 'Crise',
        itens: [
          'Oxigênio a 100% por máscara não reinalante.',
          'Sumatriptano 6 mg SC; repetir depois de 1 hora se preciso (máximo de 12 mg por dia). Não usar com doença coronariana ou AVC. A bula é para enxaqueca.',
          'Analgésico comum e opioide não resolvem.',
        ],
      },
      {
        titulo: 'Prevenção na salva',
        itens: [
          'Verapamil 80 mg de 8 em 8 horas, com ECG antes e ao aumentar.',
          'Ponte: prednisona 60 mg por dia, em curso curto com redução.',
          'Evitar álcool no período das crises.',
        ],
      },
      {
        titulo: 'Investigar',
        itens: [
          '1ª crise: neurologista e ressonância. Dor súbita explosiva, febre ou déficit: emergência.',
        ],
      },
    ],
    referencias: ['msd-cefaleia-salvas', 'bula-sumatriptano-sc', 'bula-verapamil'],
  },
  {
    id: 'dermatite-atopica',
    nome: 'Dermatite atópica (eczema)',
    sistema: 'pele',
    catalogo: 'Dermatite atópica',
    resumo: 'Hidratar muito, todos os dias, é metade do tratamento. Na crise, corticoide tópico: hidrocortisona no rosto e dobras, dexametasona ou mometasona no corpo. Tacrolimo para manter e para o rosto.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Coceira há 12 meses, pele seca, que vai e volta, em dobras (no bebê, rosto e face externa dos membros), com asma ou rinite na pessoa ou na família.',
          'Leve: coceira 0 a 3 de 10. Moderada: 4 a 6. Grave: 7 a 10, com sono e rotina prejudicados.',
        ],
      },
      {
        titulo: 'Base, sempre',
        itens: [
          'Banho de 5 a 10 minutos, água morna para fria (27 a 30 °C), pouco sabonete suave.',
          'Hidratante 2 vezes ao dia ou mais e logo depois do banho. Por semana: 100 g no bebê, 150 a 200 g na criança, 250 g no adulto.',
          'Roupa de algodão, sem lã; ambiente fresco; sem amaciante.',
        ],
      },
      {
        titulo: 'Crise: corticoide tópico',
        itens: [
          'Rosto, dobras e bebê: hidrocortisona 1%, 2 a 3 vezes ao dia; ao melhorar, 1 vez. Abaixo de 4 anos, no máximo 3 semanas.',
          'Corpo: dexametasona 0,1%, 1 a 3 vezes ao dia por menos de 30 dias, ou mometasona 0,1%, 1 vez ao dia, a partir de 2 anos.',
          'Passar até a pele ficar lisa, não parar no primeiro dia de melhora.',
        ],
      },
      {
        titulo: 'Tacrolimo e manutenção',
        itens: [
          '0,03% de 2 a 15 anos; 0,1% a partir de 16. 2 vezes ao dia até sumir. Não usar abaixo de 2 anos. Pode arder nos primeiros dias.',
          '4 crises ou mais por ano: tacrolimo ou dexametasona 2 vezes por semana nas áreas de sempre.',
        ],
      },
      {
        titulo: 'Infecção',
        itens: [
          'Crosta amarela, pus, dor ou piora rápida: tratar com antibiótico e suspender o corticoide no local até controlar.',
          'Bolhinhas iguais, com furinho no centro e febre: eczema herpético. Aciclovir e hospital.',
        ],
      },
      {
        titulo: 'Encaminhar',
        itens: [
          'Dúvida no diagnóstico, moderada a grave sem resposta, uso contínuo de corticoide, suspeita de alergia alimentar ou de contato.',
          'Na falha: metotrexato ou ciclosporina; depois, upadacitinibe (12 a 17 anos) ou dupilumabe (6 meses a 11 anos), no SUS.',
          'Corticoide por via oral ou injetável não é tratamento: a doença volta pior.',
        ],
      },
    ],
    referencias: ['pcdt-dermatite-atopica-2025'],
  },
  {
    id: 'acne',
    nome: 'Acne',
    sistema: 'pele',
    catalogo: 'Acne',
    resumo: 'Adapaleno com peróxido de benzoíla à noite, por pelo menos 12 semanas. Inflamada moderada: somar doxiciclina por até 3 meses. Nodular ou com cicatriz: isotretinoína.',
    secoes: [
      {
        titulo: 'Classificar',
        itens: [
          'Comedoniana: cravos. Papulopustulosa: bolinhas vermelhas e com pus. Nodular ou conglobata: caroços, abscessos, cicatriz.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Qualquer grau: adapaleno 0,1% com peróxido de benzoíla, 1 vez ao dia, à noite, no rosto todo. Leva 12 semanas; depois, manter.',
          'Inflamada moderada a grave: somar doxiciclina 100 mg por dia, por 8 a 12 semanas. Só a partir de 12 anos.',
          'Nunca antibiótico sozinho, nem tópico nem oral: cria resistência. Tópico (clindamicina), no máximo 8 semanas.',
          'Grave, com cicatriz ou sem resposta: isotretinoína, 120 a 150 mg/kg no total, com dermatologista.',
        ],
      },
      {
        titulo: 'Mulher',
        itens: [
          'Piora antes da menstruação, pelos, ciclo irregular: pensar em ovário policístico. Anticoncepcional combinado ajuda, se puder usar estrogênio.',
          'Gestante: não usar adapaleno, tretinoína, doxiciclina nem isotretinoína. Peróxido de benzoíla ou ácido azelaico.',
          'Isotretinoína: teste de gravidez e anticoncepção obrigatórios, por malformação grave.',
        ],
      },
      {
        titulo: 'Encaminhar',
        itens: [
          'Nodular, cicatriz, falha após 3 meses, sofrimento importante, ou acne súbita com febre e dor nas juntas (fulminante: urgência).',
        ],
      },
    ],
    referencias: ['bvs-acne-revisao', 'gpnotebook-acne', 'jundiai-dermatologia-2024', 'ms-isotretinoina-2015'],
  },
  {
    id: 'bronquite-aguda',
    nome: 'Bronquite aguda (tosse depois do resfriado)',
    sistema: 'respiratorio',
    resumo: 'Tosse que fica 2 a 3 semanas depois de um resfriado, com pulmão limpo e saturação normal. É viral: sem antibiótico. Raio-X só com sinal de pneumonia.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Tosse, com ou sem catarro, depois de resfriado. Catarro amarelo não quer dizer bactéria.',
          '80% melhoram em 2 semanas; o resto pode levar até 8.',
        ],
      },
      {
        titulo: 'Pedir raio-X se',
        itens: [
          'Febre alta, respiração rápida, saturação baixa, confusão ou ausculta alterada.',
          'Idoso: pedir com mais facilidade, pode ter pneumonia sem febre.',
          'Piorou depois de melhorar, ou tosse há mais de 8 semanas.',
          'Tosse há 3 semanas ou mais: pesquisar tuberculose.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Líquidos, mel (acima de 1 ano), paracetamol.',
          'Salbutamol por alguns dias só se houver chiado.',
          'Antibiótico não é indicado. Exceção: coqueluche.',
          'Xarope para tosse: só se não deixa dormir; o efeito é pequeno.',
        ],
      },
      {
        titulo: 'Pensar em outra coisa',
        itens: [
          'Coqueluche: tosse em crises, guincho ou vômito depois de tossir, há mais de 10 a 14 dias: azitromicina e notificar.',
          'Asma ou DPOC: tratar como crise. IECA (enalapril, captopril), refluxo e sinusite também dão tosse que não passa.',
        ],
      },
    ],
    referencias: ['msd-bronquite-aguda'],
  },
  {
    id: 'hpb',
    nome: 'Próstata aumentada (HPB)',
    sistema: 'urologia',
    catalogo: 'Hiperplasia prostática (HPB)',
    resumo: 'Jato fraco, levantar à noite e urgência. Medir pelo IPSS. Alfabloqueador alivia em dias; finasterida encolhe a próstata grande em meses. Retenção é urgência.',
    secoes: [
      {
        titulo: 'Avaliar',
        itens: [
          'Sintomas: jato fraco ou que para, esforço, gotejamento, urgência, levantar à noite. IPSS na calculadora.',
          'Toque retal, urina, creatinina. PSA conversado com o paciente, sem infecção urinária.',
          'Ultrassom com resíduo: até 100 mL é normal.',
          'Rever remédios que pioram: descongestionante, antialérgico, antidepressivo tricíclico, diurético à noite.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Leve (IPSS até 7): medidas e acompanhamento.',
          'Moderado ou grave: tansulosina 0,4 mg depois do café, ou doxazosina 2 mg à noite (cuidado com a pressão ao levantar).',
          'Próstata grande (acima de cerca de 40 g): somar finasterida 5 mg. Demora 6 meses e reduz o PSA pela metade: dobrar o valor ao interpretar.',
          'Vai operar catarata: avisar o oftalmologista antes de usar alfabloqueador.',
        ],
      },
      {
        titulo: 'Encaminhar',
        itens: [
          'Retenção urinária: sonda e urgência.',
          'Prioridade: PSA acima de 10, toque suspeito, hidronefrose, creatinina subindo, resíduo acima de 300 mL, IPSS de 20 ou mais.',
          'Também: infecção de repetição, sangue na urina, cálculo na bexiga, falha do remédio.',
        ],
      },
    ],
    referencias: ['jundiai-urologia-2023', 'bula-tansulosina', 'bula-finasterida'],
    ferramenta: { rota: '/calculadoras/ipss', nome: 'Calcular o IPSS' },
  },
  {
    id: 'incontinencia-urinaria',
    nome: 'Incontinência urinária e bexiga hiperativa',
    sistema: 'urologia',
    catalogo: 'Bexiga hiperativa e incontinência',
    resumo: 'Perde ao tossir: esforço. Perde porque não segura: urgência. Exercício do assoalho pélvico e treino da bexiga vêm antes de qualquer remédio.',
    secoes: [
      {
        titulo: 'Qual tipo',
        itens: [
          'Esforço: perde ao tossir, espirrar, pular. Urgência (bexiga hiperativa): vontade súbita, mais de 8 idas por dia, levanta à noite. Mista: as duas.',
          'Pedir urina para afastar infecção, glicemia, resíduo no ultrassom (normal abaixo de 50 mL). Diário miccional por 3 dias.',
          'Rever diurético, sedativo, IECA (tosse), prisão de ventre.',
        ],
      },
      {
        titulo: 'Tratar primeiro',
        itens: [
          'Exercícios do assoalho pélvico, de preferência com fisioterapeuta.',
          'Treino da bexiga: horário fixo para urinar, aumentando o intervalo aos poucos.',
          'Perder 5% do peso, reduzir café e álcool, tratar a prisão de ventre.',
          'Mulher depois da menopausa: estrogênio vaginal pode ajudar.',
        ],
      },
      {
        titulo: 'Remédio na urgência',
        itens: [
          'Oxibutinina ou mirabegrona só depois das medidas. O PCDT do Ministério não recomenda e o SUS não fornece: reduzem menos de 1 episódio por dia.',
          'Oxibutinina em idoso: risco de confusão, queda e retenção. Evitar.',
        ],
      },
      {
        titulo: 'Encaminhar',
        itens: [
          'Sem melhora em 3 meses, sangue na urina, dor, prolapso, infecção de repetição, cirurgia ou radioterapia prévia, sinal neurológico.',
          'Perda súbita com fraqueza nas pernas ou dormência entre elas: emergência.',
        ],
      },
    ],
    referencias: ['pcdt-incontinencia-2020', 'hcufmg-incontinencia', 'bula-oxibutinina'],
  },
  {
    id: 'dor-neuropatica',
    nome: 'Dor neuropática',
    sistema: 'neuro',
    catalogo: 'Dor neuropática',
    resumo: 'Queimação, choque e formigamento, com alteração da sensibilidade. Analgésico comum não resolve. Amitriptilina à noite ou gabapentina, subindo devagar.',
    secoes: [
      {
        titulo: 'Reconhecer',
        itens: [
          'Queimação, choque, agulhada, formigamento, frio doloroso; dor ao toque leve.',
          'DN4 com 4 pontos ou mais de 10 sugere dor neuropática.',
          'Causas: diabetes, herpes-zóster, hérnia de disco, hanseníase, HIV, álcool, falta de B12, quimioterapia, neuralgia do trigêmeo.',
        ],
      },
      {
        titulo: 'Tratamento (PCDT)',
        itens: [
          'Amitriptilina 25 mg à noite, subindo até 100 mg (máximo de 150). Idoso: 10 a 50 mg; preferir nortriptilina.',
          'Gabapentina: começar com 300 mg e subir até 900 a 3.600 mg por dia, ajustando pelo rim.',
          'Neuralgia do trigêmeo: carbamazepina 200 mg, começando com 1 a 2 comprimidos por dia, até 3 a 4 vezes ao dia (máximo de 1.200 mg).',
          'Dar tempo: 2 a 4 semanas na dose certa. Melhorar 30% já é resposta.',
          'Pregabalina e duloxetina funcionam, mas não estão no SUS para isso.',
        ],
      },
      {
        titulo: 'Cuidados',
        itens: [
          'Amitriptilina: ECG antes em cardiopata ou idoso; não usar com glaucoma de ângulo fechado, retenção urinária ou bloqueio cardíaco.',
          'Gabapentina: sono e tontura; não somar com opioide ou benzodiazepínico.',
          'Opioide só em último caso, por pouco tempo.',
        ],
      },
      {
        titulo: 'Junto',
        itens: [
          'Controlar a glicemia, repor B12, exercício, sono e cuidado com os pés.',
        ],
      },
    ],
    referencias: ['pcdt-dor-cronica-2024', 'bula-gabapentina'],
  },
  {
    id: 'queixas-gravidez',
    nome: 'Queixas comuns da gravidez',
    sistema: 'gestacao',
    catalogo: 'Queixas da gravidez',
    resumo: 'Enjoo, azia, prisão de ventre, câimbra e inchaço são comuns e melhoram com medidas simples. Inchaço com pressão alta e vômito com perda de peso não são normais.',
    secoes: [
      {
        titulo: 'Enjoo e vômito',
        itens: [
          'Comer pouco a cada 2 a 3 horas, seco ao acordar, evitar fritura e cheiro forte. Gengibre 250 mg 4 vezes ao dia.',
          'Dimenidrinato com piridoxina (Dramin B6) 50 mg a cada 4 a 6 horas, máximo de 400 mg por dia. Dá sono.',
          'Se não bastar: metoclopramida 5 a 10 mg 3 vezes ao dia, por até 5 dias. Ondansetrona 4 a 8 mg se falhar, de preferência depois de 10 semanas.',
          'Perde peso, não segura líquido ou tem cetona na urina: hiperêmese, internar. Tiamina antes da glicose.',
        ],
      },
      {
        titulo: 'Azia',
        itens: [
          'Comer menos por vez, não deitar depois de comer, elevar a cabeceira.',
          'Antiácido de alumínio ou magnésio depois das refeições. Não usar bicarbonato. Se persistir, omeprazol.',
        ],
      },
      {
        titulo: 'Prisão de ventre e hemorroida',
        itens: [
          'Fibras, água, caminhada. Compressa ou banho de assento morno.',
        ],
      },
      {
        titulo: 'Câimbra, dor nas costas, inchaço',
        itens: [
          'Câimbra: massagem, calor e puxar o pé para cima.',
          'Dor nas costas: postura, cinta, hidroginástica, paracetamol. Evitar anti-inflamatório, principalmente a partir de 20 semanas; no 3º trimestre é proibido.',
          'Inchaço nas pernas: deitar de lado, elevar as pernas, meia elástica. Sem diurético e sem dieta sem sal.',
        ],
      },
      {
        titulo: 'Dor de cabeça e tontura',
        itens: [
          'Medir a pressão sempre. Paracetamol 500 a 750 mg.',
          'Tontura: não ficar em jejum, levantar devagar, não deitar de costas no fim da gravidez.',
        ],
      },
      {
        titulo: 'Vir na hora',
        itens: [
          'Sangramento, perda de líquido, bebê mexendo menos, contrações regulares antes da hora.',
          'Dor de cabeça forte, vista embaçada, dor na boca do estômago, pressão de 140/90 ou mais.',
          'Febre, ardor ao urinar com dor nas costas, uma perna inchada e dolorida.',
        ],
      },
    ],
    referencias: ['ufrj-queixas-gestacao', 'bula-dimenidrinato', 'bula-metoclopramida'],
  },
  {
    id: 'parto-prematuro',
    nome: 'Trabalho de parto prematuro',
    sistema: 'gestacao',
    resumo: 'Contração regular com colo mudando entre 22 e 37 semanas. Abaixo de 34: corticoide, segurar 48 horas com nifedipino e penicilina. Abaixo de 32 e nascendo: sulfato de magnésio.',
    secoes: [
      {
        titulo: 'Confirmar',
        itens: [
          'Contrações regulares com colo apagado mais de 80% ou dilatação de 2 cm ou mais. Contração sem mudança do colo é falso trabalho de parto.',
          'Exame especular (bolsa rota?), cultura para estreptococo B, hemograma, urina e urocultura, ultrassom com medida do colo.',
          'Procurar a causa: infecção urinária, vaginal, corioamnionite, descolamento de placenta.',
        ],
      },
      {
        titulo: 'O que fazer',
        itens: [
          'Doses e o que cabe em cada idade gestacional: tela no Plantão.',
          'Transferir para onde há UTI neonatal, com o bebê ainda na barriga.',
        ],
      },
      {
        titulo: 'Prevenir',
        itens: [
          'Colo de 25 mm ou menos no 2º trimestre, ou parto prematuro antes: progesterona vaginal 100 a 200 mg por dia até 36 semanas.',
          'Incompetência do colo: cerclagem entre 12 e 14 semanas.',
          'Repouso na cama e hidratação não previnem.',
        ],
      },
    ],
    referencias: ['huab-parto-prematuro-2021', 'febrasgo-parto-prematuro'],
    ferramenta: { rota: '/plantao/parto-prematuro', nome: 'Abrir no Plantão' },
  },
  {
    id: 'abortamento',
    nome: 'Abortamento',
    sistema: 'gestacao',
    resumo: 'Sangramento antes de 20 semanas: ver estabilidade, colo e ultrassom. Colo fechado com batimento: ameaça. Febre com sangramento: infectado, antibiótico e esvaziar.',
    secoes: [
      {
        titulo: 'Primeiro',
        itens: [
          'Pulso, pressão, exame especular, toque, tipo sanguíneo e Rh, beta-hCG, hemograma e ultrassom transvaginal.',
          'Sem gravidez no útero no ultrassom: é ectópica até prova em contrário.',
        ],
      },
      {
        titulo: 'Formas e conduta',
        itens: [
          'Ameaça, inevitável, incompleto, completo, retido e infectado: conduta e doses na tela do Plantão.',
        ],
      },
      {
        titulo: 'Inviável no ultrassom',
        itens: [
          'Embrião de 7 mm ou mais sem batimento, ou saco acima de 25 mm sem embrião. Abaixo disso, repetir em 10 a 14 dias.',
        ],
      },
      {
        titulo: 'Sempre',
        itens: [
          'Rh negativo com Coombs indireto negativo: imunoglobulina anti-D 300 mcg IM, até 72 horas.',
          'Acolher, sem julgar nem culpar. Oferecer anticoncepção antes da alta; o DIU pode ser colocado logo após o esvaziamento, se não houver infecção.',
          'Material para anatomopatológico. Retorno se febre, dor forte ou sangramento aumentar.',
        ],
      },
    ],
    referencias: ['hcuftm-abortamento-2026', 'fiocruz-doenca-hemolitica-2022'],
    ferramenta: { rota: '/plantao/sangramento-gestacao', nome: 'Abrir no Plantão' },
  },
  {
    id: 'gravidez-ectopica',
    nome: 'Gravidez ectópica',
    sistema: 'gestacao',
    resumo: 'Atraso, dor e sangramento com beta-hCG positivo e útero vazio. Instável ou rota: cirurgia já. Estável e pequena: metotrexato 50 mg/m².',
    secoes: [
      {
        titulo: 'Suspeitar',
        itens: [
          'Atraso menstrual, dor de um lado e sangramento escuro. Menos da metade tem os três.',
          'Risco: ectópica anterior, doença inflamatória pélvica, cirurgia na trompa, DIU, fertilização, fumo.',
          'Desmaio, dor no ombro, barriga dura: rota.',
        ],
      },
      {
        titulo: 'Diagnóstico',
        itens: [
          'Beta-hCG acima de 1.500 e útero vazio no ultrassom transvaginal.',
          'Beta-hCG que não dobra em cerca de 48 horas.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Rota, instável ou sem condição para remédio: cirurgia.',
          'Metotrexato 50 mg/m² IM: estável, massa até 3,5 a 4 cm, sem batimento, beta-hCG abaixo de 5.000, hemograma, rim e fígado normais, e que possa voltar.',
          'Expectante: beta-hCG abaixo de 1.000 e caindo, massa menor que 3 cm.',
          'Dose, controle nos dias 4 e 7 e contraindicações: tela do Plantão.',
        ],
      },
      {
        titulo: 'Sempre',
        itens: [
          'Rh negativo com Coombs indireto negativo: imunoglobulina anti-D 300 mcg IM, até 72 horas.',
        ],
      },
    ],
    referencias: ['hcufmg-ectopica-2022', 'fiocruz-doenca-hemolitica-2022'],
    ferramenta: { rota: '/plantao/sangramento-gestacao', nome: 'Abrir no Plantão' },
  },
  {
    id: 'contracepcao',
    nome: 'Anticoncepção: escolher o método',
    sistema: 'gestacao',
    catalogo: 'Contracepção',
    resumo: 'Perguntar o que ela quer e conferir se pode usar estrogênio. Enxaqueca com aura, trombose, pressão alta, fumo depois dos 35 e pós-parto: sem estrogênio.',
    secoes: [
      {
        titulo: 'Eficácia no uso real',
        itens: [
          'DIU hormonal 99,8%; implante 99,5%; DIU de cobre 99,4%.',
          'Injetável trimestral 97%; mensal 93%.',
          'Pílula, adesivo e anel 91%. Preservativo 87%.',
          'Só o preservativo protege de infecção sexualmente transmissível.',
        ],
      },
      {
        titulo: 'Pode usar estrogênio?',
        itens: [
          'Conferir na tela do Plantão. Medir a pressão antes de prescrever. Exame ginecológico e exames de sangue não são obrigatórios.',
        ],
      },
      {
        titulo: 'Esqueceu a pílula combinada',
        itens: [
          'Até 48 horas da última: tomar assim que lembrar e seguir.',
          'Duas ou mais: tomar a última esquecida, seguir a cartela e usar preservativo por 7 dias. Se foi na 1ª semana e houve relação, contracepção de emergência. Se foi na 3ª, emendar a próxima cartela sem pausa.',
        ],
      },
      {
        titulo: 'Depois do parto',
        itens: [
          'Amamentando: DIU, implante, pílula só de progestagênio ou injetável trimestral (depois de 6 semanas). Sem estrogênio até 6 meses.',
          'DIU: até 10 minutos depois da placenta ou nas primeiras 48 horas; passou disso, depois de 4 semanas. Implante: a partir de 24 horas do parto.',
        ],
      },
      {
        titulo: 'Emergência',
        itens: [
          'Levonorgestrel 1,5 mg em dose única ou DIU de cobre, em até 5 dias. Quanto antes, melhor.',
        ],
      },
    ],
    referencias: ['einstein-contracepcao-2024', 'medway-contracepcao', 'ms-nt-31-2026-larc', 'bula-medroxiprogesterona', 'ms-nt-222-2025-contracepcao'],
    ferramenta: { rota: '/plantao/contracepcao', nome: 'Pode usar estrogênio?' },
  },
  {
    id: 'bronquiolite',
    nome: 'Bronquiolite viral aguda',
    sistema: 'pediatria',
    resumo: 'Menor de 2 anos com resfriado que vira chiado e cansaço entre o 3º e o 5º dia. Tratamento é suporte: nariz limpo, líquido e oxigênio se a saturação for de 92% ou menos. Sem salbutamol, corticoide ou antibiótico de rotina.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Começa com coriza; o peito aperta entre o 3º e o 5º dia. O diagnóstico é clínico, sem raio-X nem exame de sangue de rotina.',
          'Respiração rápida: mais de 60 por minuto abaixo de 2 meses, mais de 50 de 2 meses a 1 ano, mais de 40 depois de 1 ano.',
        ],
      },
      {
        titulo: 'Gravidade',
        itens: [
          'Leve: saturação acima de 92%, mama bem, sem esforço.',
          'Moderada: 90 a 92%, tiragem moderada, irritado.',
          'Grave: abaixo de 90%, gemência, batimento de asa do nariz, letargia, apneia ou não mama.',
        ],
      },
      {
        titulo: 'Internar',
        itens: [
          'Apneia, saturação abaixo de 92% que persiste, desconforto, desidratação, mamando menos ou idade abaixo de 2 meses.',
          'Pesar: prematuro, cardiopata, doença pulmonar, imunodeficiência, síndrome de Down, família sem condição de vigiar ou longe do hospital.',
        ],
      },
      {
        titulo: 'O que funciona',
        itens: [
          'Soro no nariz e aspiração suave, antes de mamar. Mamadas pequenas e frequentes; se não der, sonda. Soro na veia só se desidratado, nunca hipotônico.',
          'Oxigênio com saturação de 92% ou menos. Alto fluxo na moderada e grave.',
        ],
      },
      {
        titulo: 'O que não usar',
        itens: [
          'Salbutamol, adrenalina, ipratrópio e montelucaste.',
          'De rotina: corticoide, salina hipertônica, antibiótico, fisioterapia respiratória.',
        ],
      },
      {
        titulo: 'Prevenir',
        itens: [
          'Gestante: vacina contra o vírus sincicial a partir de 28 semanas, dose única.',
          'Nirsevimabe, dose única: prematuro até 36 semanas e 6 dias, e criança até 23 meses com cardiopatia grave, displasia broncopulmonar, imunodepressão, Down, fibrose cística, doença neuromuscular ou malformação de via aérea.',
          'Mãos limpas, aleitamento, ninguém fumando perto.',
        ],
      },
    ],
    referencias: ['ms-bronquiolite-2026'],
    ferramenta: { rota: '/plantao/bronquiolite', nome: 'Classificar no Plantão' },
  },
  {
    id: 'crupe',
    nome: 'Crupe (laringite viral)',
    sistema: 'pediatria',
    resumo: 'Tosse de cachorro, rouquidão e chiado ao puxar o ar, de 6 meses a 3 anos, pior à noite. Dexametasona 0,6 mg/kg em dose única para todos. Estridor com agitação: adrenalina inalatória e observar 4 horas.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Resfriado por 1 a 2 dias, depois tosse de cachorro, rouquidão e estridor. Piora à noite e melhora de manhã.',
          'Diagnóstico clínico. Raio-X só na dúvida.',
        ],
      },
      {
        titulo: 'Não é crupe se',
        itens: [
          'Toxemia, baba, dor forte para engolir, criança sentada para a frente: epiglotite. Não examinar a garganta à força; chamar anestesista e otorrino.',
          'Engasgo súbito sem febre: corpo estranho.',
          'Piora rápida com febre alta depois do crupe: traqueíte bacteriana.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Dexametasona 0,6 mg/kg, dose única, máximo de 10 mg, por boca, músculo ou veia.',
          'Estridor em repouso com agitação: somar adrenalina inalatória e observar por 4 horas, porque o efeito passa em 2 horas.',
          'Manter a criança calma, no colo. Oxigênio se a saturação ficar abaixo de 92%.',
        ],
      },
      {
        titulo: 'Não ajuda',
        itens: [
          'Antibiótico e umidificador.',
        ],
      },
      {
        titulo: 'Alta e retorno',
        itens: [
          'Alta sem desconforto e com saturação boa.',
          'Voltar se tiver falta de ar, estridor em repouso, prostração ou febre por mais de 72 horas.',
        ],
      },
    ],
    referencias: ['einstein-laringite-2022', 'msd-crupe'],
    ferramenta: { rota: '/plantao/crupe', nome: 'Calcular as doses' },
  },
  {
    id: 'bolsa-rota',
    nome: 'Bolsa rota antes do parto (amniorrexe prematura)',
    sistema: 'gestacao',
    resumo: 'Perda de líquido antes das contrações. Não fazer toque abaixo de 37 semanas. De 24 a 34: internar, esperar, antibiótico e corticoide. A partir de 34, ou com infecção em qualquer idade: resolver.',
    secoes: [
      {
        titulo: 'Confirmar',
        itens: [
          'Exame especular: líquido saindo pelo colo ou no fundo da vagina. Pedir para tossir.',
          'Teste de cristalização ou pH vaginal acima de 6,5. Sêmen, urina, sangue e vaginose dão falso positivo.',
          'Na dúvida, teste rápido de proteína (AmniSure ou IGFBP-1).',
          'Abaixo de 37 semanas não fazer toque: aumenta a infecção.',
        ],
      },
      {
        titulo: 'O que fazer',
        itens: [
          'Conduta e doses por idade gestacional, e critérios de infecção: tela no Plantão.',
        ],
      },
      {
        titulo: 'Vigiar quem espera',
        itens: [
          'Hemograma e proteína C reativa a cada 3 dias, cardiotocografia todo dia depois de 30 semanas, ultrassom com Doppler toda semana.',
          'Febre, útero dolorido, secreção com mau cheiro, coração da mãe ou do bebê acelerado: infecção. Resolver.',
        ],
      },
      {
        titulo: 'Ensinar',
        itens: [
          'Líquido claro que molha a roupa ou escorre na perna, com ou sem dor: ir à maternidade na hora, mesmo sem contração.',
        ],
      },
    ],
    referencias: ['hcuftm-rpmo-2026', 'hcufmg-rotura-2024', 'einstein-rpmo'],
    ferramenta: { rota: '/plantao/bolsa-rota', nome: 'Abrir no Plantão' },
  },
  {
    id: 'endometriose',
    nome: 'Endometriose',
    sistema: 'gestacao',
    catalogo: 'Endometriose',
    resumo: 'Cólica forte que piora com os anos, dor na relação, ao evacuar ou urinar, dificuldade de engravidar. Exame normal não descarta. Pode tratar sem laparoscopia: anticoncepcional ou progestagênio contínuo.',
    secoes: [
      {
        titulo: 'Suspeitar',
        itens: [
          'Cólica que atrapalha a vida, dor pélvica por mais de 6 meses, dor profunda na relação, dor ao evacuar ou urinar na menstruação, infertilidade, cansaço.',
          'Mais raro: dor no ombro, tosse com sangue ou dor em cicatriz que vem com a menstruação.',
        ],
      },
      {
        titulo: 'Exames',
        itens: [
          'Ultrassom transvaginal com preparo intestinal ou ressonância: confirmam e planejam cirurgia. Normais não excluem: cerca de 70% são superficiais e podem não aparecer.',
          'Não pedir CA-125.',
          'Laparoscopia só para quem vai precisar de análogo de GnRH, danazol ou cirurgia.',
        ],
      },
      {
        titulo: '1ª linha (pode começar sem confirmar)',
        itens: [
          'Dor há mais de 6 meses sem melhora com anti-inflamatório, com outras causas afastadas.',
          'Etinilestradiol 0,03 mg + levonorgestrel 0,15 mg, se puder usar estrogênio.',
          'Desogestrel 0,075 mg por dia sem pausa; medroxiprogesterona 10 mg VO 3 vezes ao dia ou 150 mg IM a cada 12 a 13 semanas.',
          'DIU hormonal: se não puder usar ou não aderir ao combinado.',
          'Dienogeste 2 mg: tem bula para isso, mas não foi incorporado ao SUS (2025).',
        ],
      },
      {
        titulo: 'Encaminhar ao ginecologista',
        itens: [
          'Sem melhora em 6 meses. 2ª linha: goserrelina 3,6 mg SC por mês, ou similar, por até 6 meses, com reposição hormonal junto; ou danazol.',
          'Cirurgia: sintoma grave sem resposta, endometrioma acima de 4 cm ou crescendo, intestino ou ureter obstruído, infertilidade.',
          'Quer engravidar: hormônio não aumenta a chance. Não atrasar o encaminhamento.',
        ],
      },
      {
        titulo: 'Acompanhar',
        itens: [
          'Densitometria depois de 12 meses de medroxiprogesterona, desogestrel ou análogo de GnRH, conforme o caso.',
        ],
      },
    ],
    referencias: ['pcdt-endometriose-2026', 'conitec-dienogeste-2025', 'bula-dienogeste'],
  },
  {
    id: 'rh-negativo',
    nome: 'Gestante Rh negativo',
    sistema: 'gestacao',
    resumo: 'Rh negativo com Coombs indireto negativo: anti-D 300 mcg com 28 semanas, depois do parto se o bebê for Rh positivo, e em todo sangramento ou perda. De preferência em até 72 horas.',
    secoes: [
      {
        titulo: 'No pré-natal',
        itens: [
          'Tipo sanguíneo, Rh e Coombs indireto na 1ª consulta. Pedir o Rh do pai.',
          'Coombs negativo: repetir a cada 4 semanas a partir de 24 semanas.',
          'Coombs positivo sem ter tomado anti-D: já sensibilizada. Encaminhar ao alto risco; o anti-D não ajuda mais.',
        ],
      },
      {
        titulo: 'Anti-D 300 mcg IM',
        itens: [
          'Entre 28 e 34 semanas.',
          'Depois do parto, se o bebê for Rh positivo. Passou de 72 horas: ainda vale fazer até 28 dias.',
          'Abortamento, ameaça com sangramento, ectópica, mola, sangramento na gravidez, amniocentese, versão externa, morte fetal.',
        ],
      },
      {
        titulo: 'Cuidado',
        itens: [
          'Depois do anti-D o Coombs pode ficar positivo fraco por algumas semanas. Anotar a data no cartão.',
          'Se o bebê nascer Rh negativo, não precisa da dose do pós-parto.',
        ],
      },
    ],
    referencias: ['febrasgo-isoimunizacao', 'fiocruz-doenca-hemolitica-2022'],
  },
  {
    id: 'itu-repeticao',
    nome: 'Infecção urinária de repetição (mulher)',
    sistema: 'infeccoes',
    catalogo: 'Infecção urinária de repetição',
    resumo: '2 em 6 meses ou 3 em 1 ano, com urocultura. Primeiro hábitos; na pós-menopausa, estrogênio vaginal. Se continuar: nitrofurantoína à noite ou depois da relação, ou fosfomicina a cada 10 dias, por 6 a 12 meses.',
    secoes: [
      {
        titulo: 'Confirmar',
        itens: [
          'Urocultura em cada episódio. Sem sintoma, não pedir nem tratar, a não ser na gravidez ou antes de cirurgia urológica.',
          'Ultrassom e cistoscopia só com suspeita de cálculo, obstrução ou tumor.',
        ],
      },
      {
        titulo: 'Sem antibiótico',
        itens: [
          'Beber mais água, não segurar a urina, urinar depois da relação, limpar da frente para trás, sem ducha. A prova é fraca, mas o risco é nenhum.',
          'Pós-menopausa: estriol creme vaginal 0,5 mg por dia por 2 semanas, depois 2 vezes por semana; ou promestrieno 10 mg por dia por 20 dias, depois 2 vezes por semana. Teve câncer de mama: decidir com o oncologista.',
          'Cranberry e vacina oral OM-89: prova insuficiente, conversar. D-manose, probiótico e metenamina: as sociedades brasileiras não recomendam.',
        ],
      },
      {
        titulo: 'Com antibiótico, por 6 a 12 meses',
        itens: [
          'Nitrofurantoína 100 mg à noite; ou 100 mg só depois da relação, se as crises vêm com ela.',
          'Fosfomicina 3 g a cada 10 dias.',
          'Não usar ciprofloxacino nem norfloxacino para prevenir. Trocar de antibiótico de tempos em tempos não ajuda.',
          'Protege só enquanto usa. Nitrofurantoína por muito tempo pode dar inflamação no pulmão: tosse ou falta de ar, parar. Evitar com rim ruim e em idosa.',
        ],
      },
      {
        titulo: 'Gestante',
        itens: [
          '2ª cistite na gravidez, ou 1ª em quem já tinha repetição: prevenir até o parto com cefalexina 250 a 500 mg ou nitrofurantoína 100 mg à noite (não depois de 37 semanas).',
        ],
      },
    ],
    referencias: ['sbi-febrasgo-sbu-itu-2020'],
  },
  {
    id: 'dermatite-seborreica',
    nome: 'Dermatite seborreica e caspa',
    sistema: 'pele',
    catalogo: 'Dermatite seborreica',
    resumo: 'Descamação gordurosa e vermelha no couro cabeludo, sobrancelha, canto do nariz, atrás da orelha e no peito. Xampu de cetoconazol 2 vezes por semana e creme na pele. Volta: é controle, não cura.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Caspa, escama amarelada, coceira leve. Piora no frio, com estresse e com cansaço.',
          'Bebê: aparece nas primeiras semanas de vida, no couro cabeludo, rosto e fralda, e some sozinha em semanas ou meses.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Couro cabeludo: xampu de cetoconazol 2 vezes por semana, por 6 semanas.',
          'Rosto, atrás da orelha e peito: cetoconazol creme 1 vez ao dia, por até 2 semanas.',
          'Voltou: repetir o mesmo esquema.',
          'Lavar com água morna para fria.',
        ],
      },
      {
        titulo: 'Pensar em outra coisa',
        itens: [
          'Placa grossa e bem marcada que passa da linha do cabelo, cotovelo e joelho: psoríase.',
          'Falha no cabelo com pelos quebrados na criança: micose, precisa de comprimido.',
          'Muito extensa ou que não responde: oferecer teste de HIV.',
        ],
      },
    ],
    referencias: ['jundiai-dermatologia-2024'],
  },
  {
    id: 'dermatite-contato',
    nome: 'Dermatite de contato',
    sistema: 'pele',
    catalogo: 'Dermatite de contato',
    resumo: 'Vermelhidão e coceira no formato do que encostou: brinco, relógio, luva, esmalte, produto de limpeza. O tratamento é tirar a causa. Corticoide em creme por 1 a 2 semanas.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Irritativa: arde, vem logo, comum em quem lava muito (mãos). Alérgica: coça, vem 1 a 3 dias depois, pode passar do lugar.',
          'Perguntar: trabalho, produtos novos, bijuteria, esmalte, tinta de cabelo, planta, pomada (neomicina).',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Achar e afastar a causa. Sem isso, volta.',
          'Dexametasona creme, camada fina, 2 vezes ao dia: melhora em 1 a 2 semanas; na crônica, até 1 mês.',
          'Lesão molhada: compressa de soro fisiológico antes do creme. Não usar pomada em lesão molhada nem nas dobras.',
          'Muito extensa: prednisona 20 mg de manhã por cerca de 1 semana. Cuidado com diabetes, pressão alta, glaucoma e gastrite.',
        ],
      },
      {
        titulo: 'Mãos',
        itens: [
          'Luva de algodão por baixo da luva impermeável. Alergia ao látex: luva de vinil. Hidratante depois de lavar.',
          'Bolhinhas nas palmas e nos lados dos dedos: eczema disidrótico. Mesmo tratamento; procurar micose no pé.',
        ],
      },
      {
        titulo: 'Infectou ou não melhora',
        itens: [
          'Pus ou crosta amarela: cefalexina por 7 a 10 dias.',
          'Causa não encontrada ou sem melhora: dermatologista, para teste de contato.',
        ],
      },
    ],
    referencias: ['jundiai-dermatologia-2024'],
  },
  {
    id: 'picada-inseto',
    nome: 'Picada de inseto (prurigo estrófulo)',
    sistema: 'pele',
    catalogo: 'Picada de inseto',
    resumo: 'Bolinhas que coçam muito, em grupo ou em fila, principalmente de 2 a 10 anos. Duram até 2 semanas. Compressa fria, corticoide em creme e anti-histamínico. O principal é evitar a picada.',
    secoes: [
      {
        titulo: 'Quadro',
        itens: [
          'Pápula vermelha com um pontinho no meio, às vezes bolha. Mosquito: área exposta. Pulga: tronco. Percevejo: tronco, rosto e pálpebra.',
          'Raro antes de 6 meses de vida.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Compressa fria. Corticoide em creme de média potência na lesão por poucos dias.',
          'Anti-histamínico por boca se a coceira atrapalha.',
          'Pus ou crosta amarela: tratar como impetigo.',
        ],
      },
      {
        titulo: 'Emergência',
        itens: [
          'Falta de ar, inchaço no rosto ou na língua, vômito, tontura ou placas pelo corpo depois da picada: anafilaxia. Adrenalina IM já.',
          'Escorpião, aranha, muitas ferroadas de abelha: ver o Plantão.',
        ],
      },
      {
        titulo: 'Repelente por idade',
        itens: [
          'Menos de 3 meses: não usar, só tela e roupa.',
          '3 a 6 meses: icaridina, só se não der para evitar.',
          '6 meses a 2 anos: icaridina ou IR3535, 1 vez ao dia.',
          '2 a 7 anos: infantil, até 2 vezes ao dia. De 7 anos em diante: até 3 vezes.',
        ],
      },
    ],
    referencias: ['sbp-prurigo-2022', 'sbp-repelentes-2025'],
  },
  {
    id: 'febre-sem-foco',
    nome: 'Febre sem foco na criança (até 3 anos)',
    sistema: 'pediatria',
    resumo: 'Febre há menos de 7 dias, exame normal. Quem decide é a idade: recém-nascido interna sempre; de 1 a 3 meses, exames; de 3 meses a 3 anos com 39 °C ou mais, urina. Com cara de doente, em qualquer idade, é sepse.',
    secoes: [
      {
        titulo: 'Antes de chamar de sem foco',
        itens: [
          'Tirar toda a roupa. Ver ouvido, garganta, pele, pescoço, moleira, juntas e barriga.',
          'Cartão de vacina na mão: pneumococo, meningococo e Haemophilus.',
          'Conferir se está bem: olha, mama, chora forte, perfusão boa.',
        ],
      },
      {
        titulo: 'Por idade',
        itens: [
          'Até 28 dias: internar, exames com líquor e antibiótico na veia.',
          '1 a 3 meses: hemograma, hemocultura, proteína C reativa, procalcitonina, urina e urocultura. Alterado: internar. Líquor: pesar, sobretudo abaixo de 2 meses.',
          '3 a 36 meses com 39 °C ou mais: urina e urocultura por sonda. Vacina incompleta: somar hemograma e hemocultura.',
          'Doses por peso: tela do Plantão.',
        ],
      },
      {
        titulo: 'Em casa',
        itens: [
          'Só se está bem, com exames bons e família que volta. Reavaliar todo dia até sair a cultura.',
          'Antitérmico é para conforto, não para zerar a febre.',
        ],
      },
      {
        titulo: 'Voltar na hora',
        itens: [
          'Moleza, gemência, não mama, manchas roxas, falta de ar, convulsão, vômito sem parar ou febre por mais de 3 dias.',
        ],
      },
    ],
    referencias: ['einstein-fssl-2022', 'sbp-febre-2025'],
    ferramenta: { rota: '/plantao/febre-sem-foco', nome: 'Conduta e doses' },
  },
  {
    id: 'convulsao-febril',
    nome: 'Convulsão febril',
    sistema: 'pediatria',
    resumo: 'De 6 meses a 5 anos, com febre e sem infecção no cérebro. Quase sempre para sozinha em menos de 5 minutos. Passou de 5: benzodiazepínico. Crise simples não precisa de exame nem de remédio contínuo.',
    secoes: [
      {
        titulo: 'Classificar',
        itens: [
          'Simples: corpo todo, menos de 15 minutos, uma vez em 24 horas.',
          'Complexa: um lado só, 15 minutos ou mais, ou repetiu em 24 horas.',
          'Antes de 6 meses ou depois de 5 anos: não é convulsão febril até provar.',
        ],
      },
      {
        titulo: 'Na crise',
        itens: [
          'Deitar de lado, nada na boca, oxigênio, glicemia e marcar o tempo.',
          'Mais de 5 minutos: midazolam ou diazepam. Doses por peso no Plantão.',
        ],
      },
      {
        titulo: 'Depois',
        itens: [
          'Simples e já acordou bem: procurar a causa da febre, só isso. Sem eletroencefalograma nem tomografia.',
          'Punção lombar: moleira tensa, nuca dura, sonolento, manchas, convulsão depois de vários dias de febre, vacina incompleta ou já tomando antibiótico.',
          'Sonolência por mais de 1 hora ou sinal de um lado só: investigar.',
        ],
      },
      {
        titulo: 'Contar para a família',
        itens: [
          'Assusta, mas não deixa sequela. Volta em 2 a 3 de cada 10 crianças, mais se a primeira foi antes de 1 ano.',
          'Risco de epilepsia: 2 a 6%, pouco acima das outras crianças.',
          'Antitérmico alivia, mas não evita outra crise.',
          'Remédio todo dia não é indicado na crise simples.',
        ],
      },
    ],
    referencias: ['msd-crise-febril', 'einstein-crise-epileptica-pediatria'],
    ferramenta: { rota: '/plantao/convulsao-febril', nome: 'Doses por peso' },
  },
  {
    id: 'pneumonia-crianca',
    nome: 'Pneumonia na criança',
    sistema: 'pediatria',
    resumo: 'Tosse com respiração rápida para a idade. Sem tiragem e bebendo: amoxicilina em casa e ver de novo em 48 a 72 horas. Tiragem, saturação abaixo de 92% ou menor de 2 meses: internar.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Respiração rápida: 60 ou mais abaixo de 2 meses; 50 ou mais até 1 ano; 40 ou mais de 1 a 5 anos. Contar em 1 minuto, com a criança calma e sem febre.',
          'Raio-X não é de rotina para tratar em casa. Pedir se interna, se há dúvida, se não melhora ou se suspeita de derrame.',
        ],
      },
      {
        titulo: 'Internar',
        itens: [
          'Menos de 2 meses, tiragem embaixo das costelas, saturação abaixo de 92%, gemência, não bebe, vomita tudo, sonolento, doença de base, derrame ou abscesso.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Em casa: amoxicilina 50 mg/kg por dia, dividida de 8 em 8 ou de 12 em 12 horas, por 7 dias. O Einstein usa 90 mg/kg por dia.',
          'Internado: ampicilina ou penicilina cristalina. Doses no Plantão.',
          'Azitromicina só se o quadro for atípico: maior de 5 anos, tosse seca que se arrasta, estado geral bom.',
        ],
      },
      {
        titulo: 'Não melhorou em 48 a 72 horas',
        itens: [
          'Raio-X ou ultrassom: derrame, empiema, abscesso.',
          'Conferir se tomou certo. Pensar em vírus, germe atípico, tuberculose, corpo estranho e asma.',
        ],
      },
    ],
    referencias: ['sbp-pneumonia-2022', 'einstein-pneumonia-crianca'],
    ferramenta: { rota: '/plantao/pneumonia-crianca', nome: 'Classificar e calcular' },
  },
  {
    id: 'ictericia-neonatal',
    nome: 'Icterícia do recém-nascido',
    sistema: 'pediatria',
    resumo: 'Amarelo nas primeiras 24 horas é sempre doença. Depois, a conduta depende da bilirrubina, da idade em horas e da idade gestacional. Mais de 14 dias, xixi escuro ou cocô branco: colestase, investigar já.',
    secoes: [
      {
        titulo: 'Quem preocupa',
        itens: [
          'Icterícia antes de 24 a 36 horas, mãe O ou Rh negativo, 35 a 37 semanas, irmão que fez fototerapia, cefalo-hematoma, perdeu mais de 7% do peso, mama mal.',
          'Olhar não basta: a cor engana. Amarelo abaixo do mamilo, dosar.',
        ],
      },
      {
        titulo: 'Exames',
        itens: [
          'Bilirrubina total e frações, hemograma com reticulócitos, tipo sanguíneo da mãe e do bebê, Coombs direto. Dirigir o resto: G-6-PD, pezinho (hipotireoidismo).',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Fototerapia e exsanguineotransfusão pela tabela da SBP: tela do Plantão calcula.',
          'Olhos cobertos, fralda pequena, temperatura a cada 3 horas, mamar à vontade. Aparelho a no máximo 30 cm.',
          'Letargia, choro agudo, corpo arqueado, não mama: encefalopatia. Exsanguineotransfusão na hora.',
        ],
      },
      {
        titulo: 'Colestase',
        itens: [
          'Bilirrubina direta acima de 1 mg/dL é sempre doença. Cocô claro ou xixi escuro com 2 semanas ou mais: encaminhar com urgência. Atresia de vias biliares se opera antes de 6 semanas de vida.',
        ],
      },
      {
        titulo: 'Alta',
        itens: [
          'Depois de 48 horas de vida, com retorno em 48 a 72 horas. Primeira consulta até o 5º dia.',
          'Banho de sol não trata icterícia.',
        ],
      },
    ],
    referencias: ['sbp-hiperbilirrubinemia-2021', 'jundiai-ictericia-2023'],
    ferramenta: { rota: '/plantao/ictericia', nome: 'Calcular pela tabela' },
  },
  {
    id: 'corrimento-gestacao',
    nome: 'Corrimento na gestação',
    sistema: 'gestacao',
    catalogo: 'Corrimento na gestação',
    resumo: 'Corrimento claro e sem cheiro é normal na gravidez. Coceira com grumo branco: candidíase, só creme. Cheiro de peixe: vaginose, metronidazol por 7 dias. Líquido que escorre: pensar em bolsa rota.',
    secoes: [
      {
        titulo: 'Reconhecer',
        itens: [
          'Candidíase: coceira forte, vermelhidão, grumo branco. pH abaixo de 4,5.',
          'Vaginose: cinza, cheiro de peixe, pior depois da relação, quase sem coceira. pH acima de 4,5.',
          'Tricomoníase: amarelo-esverdeado, com bolhas, ardor.',
          'Líquido claro e aguado que molha a roupa: bolsa rota. Sangue: ver o Plantão.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Candidíase: miconazol creme vaginal 2% por 7 noites, ou nistatina 100.000 UI por 14 noites. Fluconazol por boca: não.',
          'Vaginose com sintoma: metronidazol 500 mg de 12 em 12 horas por 7 dias. A Febrasgo prefere por boca. Pode em qualquer trimestre.',
          'Tricomoníase: metronidazol 500 mg de 12 em 12 horas por 7 dias, ou 2 g de uma vez. Tratar a parceria.',
          'Probiótico não está liberado na gestação. Ducha, nunca.',
        ],
      },
      {
        titulo: 'Lembrar',
        itens: [
          'Vaginose aumenta o risco de parto prematuro e bolsa rota.',
          'Oferecer testes de HIV, sífilis e hepatites.',
          'Candidíase que não para: pedir glicemia.',
        ],
      },
    ],
    referencias: ['ms-ist-corrimento-ress-2021', 'febrasgo-vulvovaginites-gestacao-2024', 'pcdt-ist-2022'],
  },
  {
    id: 'mastite',
    nome: 'Mastite e mama empedrada',
    sistema: 'gestacao',
    catalogo: 'Mastite',
    resumo: 'Mama quente, vermelha e dura de um lado, com febre e corpo mole: mastite. Continuar amamentando e esvaziar é o principal. Cefalexina por 10 dias. Caroço que flutua: abscesso, ultrassom e punção.',
    secoes: [
      {
        titulo: 'Diferenciar',
        itens: [
          'Mama empedrada: as duas cheias, duras, sem febre alta, na 1ª semana. Massagem leve, ordenha e mamar mais.',
          'Ducto entupido: caroço dolorido, sem febre.',
          'Mastite: um lado, vermelho, quente, febre, dor no corpo.',
          'Vermelhidão que não melhora com antibiótico, pele de casca de laranja: câncer inflamatório. Encaminhar.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Continuar amamentando, inclusive nesse peito. Se doer muito, ordenhar. O leite não faz mal ao bebê.',
          'Cefalexina 500 mg de 6 em 6 horas por 10 dias. O HC-UFTM (2025) usa 1 g por dose. Alternativa: amoxicilina com clavulanato 500/125 mg de 8 em 8 horas.',
          'Ibuprofeno ou paracetamol, repouso e líquidos. Corrigir a pega.',
          'Compressa: as fontes divergem. Fria é aceita por alguns serviços; quente, não.',
        ],
      },
      {
        titulo: 'Internar',
        itens: [
          'Sepse, abscesso grande, repetição, sem melhora em 48 horas ou sem condição de tratar em casa: oxacilina 2 g IV de 4 em 4 horas, ou clindamicina 600 mg IV de 6 em 6.',
        ],
      },
      {
        titulo: 'Abscesso',
        itens: [
          'Punção com agulha guiada por ultrassom. Cirurgia se passar de 5 cm, pele necrosada ou não resolver.',
          'Pode continuar amamentando no outro peito e, se o corte for longe do mamilo, no mesmo.',
        ],
      },
    ],
    referencias: ['hcuftm-mastite-2025', 'huab-mastite-2023'],
  },
  {
    id: 'climaterio',
    nome: 'Climatério e menopausa',
    sistema: 'gestacao',
    catalogo: 'Climatério e menopausa',
    resumo: '12 meses sem menstruar, em média aos 51 anos. Diagnóstico clínico: acima de 40 anos não precisa dosar hormônio. Fogacho que atrapalha, menos de 60 anos e sem contraindicação: estradiol, com progestagênio se tem útero.',
    secoes: [
      {
        titulo: 'Avaliar',
        itens: [
          'Fogacho, suor à noite, sono, humor, secura, dor na relação, perda de urina.',
          'Sangrou depois de 12 meses sem menstruar: ultrassom transvaginal e investigar câncer de endométrio.',
          'Pressão, glicemia, colesterol, mamografia e preventivo em dia. Fratura de risco: densitometria.',
          'Ainda pode engravidar até completar 12 meses sem menstruar.',
        ],
      },
      {
        titulo: 'Terapia hormonal: quando',
        itens: [
          'Fogacho moderado a intenso ou sintoma vaginal que persiste, com menos de 60 anos ou até 10 anos da menopausa.',
          'Não usar para prevenir infarto ou demência.',
        ],
      },
      {
        titulo: 'Terapia hormonal: não',
        itens: [
          'Câncer de mama ou de endométrio, sangramento sem causa, trombose, infarto, AVC, doença grave do fígado.',
          'Com cuidado: enxaqueca com aura, lúpus, mioma grande, pedra na vesícula.',
        ],
      },
      {
        titulo: 'Terapia hormonal: como',
        itens: [
          'Sem útero: valerato de estradiol 1 mg por dia.',
          'Com útero: somar sempre progestagênio (noretisterona 0,35 mg por dia, progesterona micronizada 100 a 200 mg à noite, ou DIU hormonal). Estrogênio sozinho dá câncer de endométrio.',
          'Obesa ou com triglicerídeo alto: preferir adesivo ou gel.',
          'Menor dose que funciona. Rever a cada 6 a 12 meses.',
        ],
      },
      {
        titulo: 'Sem hormônio',
        itens: [
          'Só secura: estriol creme vaginal, hidratante e lubrificante. Não precisa de progestagênio.',
          'Fluoxetina 20 mg por dia. Usa tamoxifeno: evitar paroxetina e fluoxetina, que cortam o efeito; preferir venlafaxina.',
          'Exercício, ambiente fresco, menos álcool e café, parar de fumar.',
        ],
      },
    ],
    referencias: ['ms-nt-72-2026-menopausa', 'smssp-terapia-hormonal-2025'],
  },
  {
    id: 'sop',
    nome: 'Síndrome dos ovários policísticos (SOP)',
    sistema: 'gestacao',
    catalogo: 'Ovário policístico',
    resumo: 'Dois de três: menstruação falha (9 ou menos por ano), sinal de hormônio masculino, ovário policístico no ultrassom. Adolescente precisa dos três. Perder 5 a 10% do peso e anticoncepcional são a base.',
    secoes: [
      {
        titulo: 'Critérios',
        itens: [
          '1. Nove menstruações ou menos em um ano.',
          '2. Acne, pelos ou queda de cabelo de padrão masculino, ou testosterona, androstenediona ou SDHEA altos.',
          '3. Mais de 12 folículos em um ovário, ou volume de 10 cm³ ou mais.',
          'Adulta: 2 dos 3. Adolescente (de 2 anos após a primeira menstruação até 19 anos): os 3.',
        ],
      },
      {
        titulo: 'Afastar antes',
        itens: [
          'Gravidez, TSH, prolactina, 17-hidroxiprogesterona e FSH.',
          'Pelo que surgiu rápido, voz grossa ou testosterona muito alta: tumor. Endocrinologista.',
        ],
      },
      {
        titulo: 'Risco metabólico',
        itens: [
          'Pressão, cintura, glicemia de jejum (curva de 75 g se obesa ou com família diabética), colesterol e triglicerídeos. Repetir todo ano.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Todas: exercício, alimentação e perder 5 a 10% do peso, que já melhora a ovulação.',
          'Não quer engravidar: etinilestradiol 0,03 mg + levonorgestrel 0,15 mg por 21 dias, se puder estrogênio.',
          'Não pode ou não quer: medroxiprogesterona 10 mg por dia por 10 a 12 dias do mês, para proteger o útero.',
          'Metabólico: metformina 500 mg no jantar, subindo até 2.550 mg por dia.',
          'Pelo moderado a grave: ciproterona 50 mg por dia por 21 dias, sempre com anticoncepção. Pelo leva 6 a 12 meses para melhorar.',
        ],
      },
      {
        titulo: 'Quer engravidar',
        itens: [
          'Suspender o anticoncepcional e o antiandrogênio, perder peso, ácido fólico. Encaminhar para induzir a ovulação.',
        ],
      },
    ],
    referencias: ['pcdt-sop-2019'],
  },
  {
    id: 'itu-crianca',
    nome: 'Infecção urinária na criança',
    sistema: 'pediatria',
    resumo: 'Febre sem foco em menor de 2 a 3 anos: pensar em urina. Colher por sonda ou jato médio, não por saco. Menor de 3 meses: internar. Com febre: cefuroxima ou amoxicilina com clavulanato por 7 a 10 dias. Sem febre: cefalexina.',
    secoes: [
      {
        titulo: 'Suspeitar',
        itens: [
          'Bebê: febre, vômito, não ganha peso, choro ao urinar. Criança maior: ardor, urgência, dor na barriga, volta a molhar a roupa.',
        ],
      },
      {
        titulo: 'Colher certo',
        itens: [
          'Sem controle do xixi: sonda ou aparar o jato (clean catch). Com controle: jato médio.',
          'Saco coletor só em último caso: positivo não confirma, negativo ajuda a descartar.',
          'Vale como positivo: acima de 100.000 no jato médio, 50.000 na sonda e qualquer crescimento acima de 1.000 na punção.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Colher a cultura antes, começar sem esperar o resultado. Doses pelo peso no Plantão.',
          'Com febre: 7 a 10 dias. Sem febre: 5 a 7 dias.',
          'Internar: menor de 3 meses, vomita tudo, toxemia, imunodeprimido, falha do tratamento em casa.',
        ],
      },
      {
        titulo: 'Depois',
        itens: [
          'Ultrassom de rins e vias urinárias depois do 1º episódio com febre em menor de 2 anos, ou na hora se não melhora em 48 horas.',
          'Uretrocistografia: ultrassom alterado, germe diferente ou repetição.',
          'Tratar prisão de ventre e ensinar a urinar a cada 3 horas, sem pressa. É a melhor prevenção.',
        ],
      },
    ],
    referencias: ['einstein-itu-crianca', 'sbp-itu-2021'],
    ferramenta: { rota: '/plantao/itu-crianca', nome: 'Decidir e calcular' },
  },
  {
    id: 'asma-crianca',
    nome: 'Crise de asma na criança',
    sistema: 'pediatria',
    resumo: 'Salbutamol com espaçador, 3 vezes na primeira hora. Corticoide por boca já no começo. Grave: somar ipratrópio, oxigênio e, se não cede, magnésio na veia. Sem melhora em 3 a 4 horas: internar.',
    secoes: [
      {
        titulo: 'É grave se',
        itens: [
          'Saturação abaixo de 92%, fala palavra por palavra ou não mama, tiragem importante, agitado ou sonolento. Peito que não chia mais: parada à vista.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Doses pelo peso e pela idade na tela do Plantão.',
          'Bombinha com espaçador funciona igual ou melhor que nebulização. Menor de 4 anos: com máscara.',
          'Corticoide por boca age como na veia. 3 a 5 dias, sem desmame.',
          'Raio-X, antibiótico e aminofilina: não de rotina.',
        ],
      },
      {
        titulo: 'Alta',
        itens: [
          'Bem por 1 hora depois do último salbutamol, saturação boa em ar ambiente.',
          'Sair com corticoide inalatório ou budesonida-formoterol, técnica conferida, plano por escrito e retorno em 1 a 2 dias.',
        ],
      },
      {
        titulo: 'Menor de 2 anos que chia',
        itens: [
          '1º episódio com coriza: bronquiolite. Não é asma e não responde a salbutamol.',
        ],
      },
    ],
    referencias: ['sorocaba-asma-pediatria-2024', 'pcdt-asma-2026', 'ms-linha-asma'],
    ferramenta: { rota: '/plantao/asma-crianca', nome: 'Calcular as doses' },
  },
  {
    id: 'alimentacao-bebe',
    nome: 'Introdução alimentar e comida do bebê (até 2 anos)',
    sistema: 'pediatria',
    resumo: 'Só peito até 6 meses, sem água nem chá. Aos 6 meses, comida de verdade amassada com garfo, com carne ou ovo e feijão. Sem açúcar e sem ultraprocessado até 2 anos.',
    secoes: [
      {
        titulo: 'Até 6 meses',
        itens: [
          'Só leite materno, quando o bebê quiser. Sem peito: fórmula infantil. Leite de vaca puro antes de 1 ano dá anemia.',
        ],
      },
      {
        titulo: 'Aos 6 meses',
        itens: [
          'Peito, 2 frutas e 1 refeição (almoço), 2 a 3 colheres de sopa. Água nos intervalos, em copo.',
          'Amassar com garfo. Não bater no liquidificador nem peneirar.',
          'No prato: arroz ou raiz, feijão, legume ou verdura, e carne, frango, peixe ou ovo inteiro bem cozido.',
        ],
      },
      {
        titulo: 'De 7 meses a 1 ano',
        itens: [
          'Peito, 2 frutas, almoço e jantar. De 3 a 4 colheres aos 7 e 8 meses; 4 a 5 dos 9 aos 11, em pedaços pequenos.',
        ],
      },
      {
        titulo: 'De 1 a 2 anos',
        itens: [
          'Comida da família, com pouco sal. Café, lanche, almoço, lanche e jantar, e peito.',
          'Peixe, ovo e amendoim em pasta não precisam ser atrasados: isso não previne alergia.',
        ],
      },
      {
        titulo: 'Não dar',
        itens: [
          'Mel antes de 1 ano: botulismo. Açúcar, suco de caixa, biscoito, iogurte com sabor e embutido antes de 2 anos.',
          'Uva inteira, pipoca, amendoim inteiro, salsicha em rodela: engasgo.',
        ],
      },
      {
        titulo: 'Suplementos',
        itens: [
          'Ferro dos 6 aos 24 meses, pelo programa do Ministério: 10 a 12,5 mg por dia, em 2 ciclos de 3 meses (aos 6 e aos 12 meses). Prematuro ou baixo peso: mais cedo, com o pediatra.',
          'Vitamina D: 400 UI por dia no 1º ano e 600 no 2º (SBP).',
        ],
      },
    ],
    referencias: ['ms-guia-alimentar-2anos', 'sesmg-alimentacao-bebe-2023'],
  },
  {
    id: 'furunculo-abscesso',
    nome: 'Furúnculo e abscesso de pele',
    sistema: 'pele',
    catalogo: 'Furúnculo e abscesso',
    resumo: 'Tem pus: drenar. Isso cura a maioria. Pequeno e duro: compressa morna até amolecer. Antibiótico se há vermelhidão em volta, febre, é grande, no rosto, ou a pessoa é diabética ou imunodeprimida.',
    secoes: [
      {
        titulo: 'Diferenciar',
        itens: [
          'Furúnculo: caroço dolorido em volta de um pelo, com ponta de pus. Antraz: vários juntos, comum na nuca do diabético.',
          'Abscesso: coleção que flutua. Na dúvida, ultrassom.',
          'Caroços que voltam na axila e na virilha, com túneis: hidradenite.',
          'Perto do ânus: cirurgião, no mesmo dia.',
        ],
      },
      {
        titulo: 'Drenar',
        itens: [
          'Anestesiar em volta, cortar no ponto que flutua, no sentido das linhas da pele, esvaziar e desfazer as lojas. Curativo todo dia.',
          'Pus para cultura se for grande, repetido ou sem melhora.',
          'Rosto entre o nariz e o lábio, mama, mão, pescoço e virilha: com especialista. Nunca espremer.',
        ],
      },
      {
        titulo: 'Antibiótico',
        itens: [
          'Cefalexina 1 g de 6 em 6 horas por 5 a 7 dias.',
          'Falhou, repete ou cultura com estafilococo resistente: sulfametoxazol com trimetoprima 800/160 mg de 12 em 12 horas.',
          'Febre alta, dor desproporcional, pele roxa ou piora rápida: emergência, pensar em infecção necrosante.',
        ],
      },
      {
        titulo: 'Sempre voltando',
        itens: [
          'Glicemia e HIV. Toalha e lençol próprios, lavados com água quente; não dividir lâmina.',
          'Limpar o estafilococo do nariz: mupirocina 2 vezes ao dia por 5 dias, com banho de clorexidina. Tratar a casa junto, se mais gente tem.',
        ],
      },
    ],
    referencias: ['msd-furunculo', 'hcfmusp-antimicrobianos-aps-2024'],
  },
  {
    id: 'doenca-falciforme',
    nome: 'Doença falciforme',
    sistema: 'hemato',
    catalogo: 'Anemia falciforme',
    resumo: 'Dor, febre, falta de ar e palidez súbita são emergência. Dor: analgesia forte logo na chegada. Febre: ceftriaxona sem esperar exame. Todos: vacinas, penicilina até 5 anos, ácido fólico e hidroxiureia.',
    secoes: [
      {
        titulo: 'Emergências',
        itens: [
          'Dor, febre, síndrome torácica, sequestro do baço, crise aplástica, AVC e priapismo: conduta e doses no Plantão.',
          'Hemoglobina de 6 a 9 é o normal de quem tem SS. Não transfundir pelo número, comparar com o de sempre.',
        ],
      },
      {
        titulo: 'Base do tratamento',
        itens: [
          'Hidroxiureia: SS e S-beta zero a partir de 9 meses, mesmo sem sintoma; outros tipos, a partir de 2 anos. Começar com 15 mg/kg por dia e subir 5 mg/kg a cada 4 semanas, até 35. Hemograma a cada 2 semanas até acertar a dose.',
          'Suspender por um tempo: neutrófilos abaixo de 1.500, plaquetas abaixo de 80.000. Parar 3 meses antes de engravidar.',
          'Ácido fólico 5 mg, 3 vezes por semana.',
        ],
      },
      {
        titulo: 'Prevenir infecção',
        itens: [
          'Penicilina V de 12 em 12 horas: 125 mg até 3 anos ou 15 kg; 250 mg acima disso. Ou benzatina IM a cada 4 semanas: 300.000 UI até 10 kg, 600.000 de 10 a 20, 1.200.000 acima. Até os 5 anos.',
          'Vacinas: pneumococo, meningococo, Haemophilus, influenza todo ano.',
        ],
      },
      {
        titulo: 'Vigiar',
        itens: [
          'Doppler transcraniano todo ano, dos 2 aos 16 anos: previne AVC.',
          'Olhos todo ano a partir dos 10 anos. Rim, coração, quadril e úlcera de perna.',
          'Notificar: é de notificação compulsória desde 2023.',
          'Ensinar a palpar o baço e a ir ao hospital com febre.',
        ],
      },
    ],
    referencias: ['pcdt-falciforme-2024', 'rbps-falciforme-emergencia'],
    ferramenta: { rota: '/plantao/falciforme', nome: 'Crise: conduta e doses' },
  },
  {
    id: 'artrose',
    nome: 'Artrose (osteoartrite)',
    sistema: 'reumato',
    catalogo: 'Artrose',
    resumo: 'Dor que piora com o uso e melhora com repouso, rigidez de menos de 30 minutos, depois dos 45 anos. Exercício e perder peso são o tratamento. Paracetamol ou dipirona; anti-inflamatório por pouco tempo.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Clínico. Raio-X em pé, de frente e perfil, ajuda. Ressonância e exame de sangue, não.',
          'Junta quente e muito inchada: puncionar. Pensar em infecção ou gota.',
          'Rigidez por mais de 1 hora, punhos e dedos: artrite reumatoide.',
        ],
      },
      {
        titulo: 'Tratamento que funciona',
        itens: [
          'Exercício de força e aeróbico, em casa ou com fisioterapeuta. A dor no começo não quer dizer lesão.',
          'Perder 5% do peso ou mais, se estiver acima.',
          'Bengala na mão do lado oposto ao da dor. Órtese e TENS podem ajudar.',
        ],
      },
      {
        titulo: 'Remédio',
        itens: [
          'Paracetamol 500 a 1.000 mg de 6 em 6 ou 8 em 8 horas, ou dipirona.',
          'Não bastou: ibuprofeno 400 mg de 8 em 8 horas ou naproxeno 250 a 500 mg 2 vezes ao dia, na menor dose e pelo menor tempo. Mais de 5 dias ou risco: omeprazol junto.',
          'Idoso, rim ruim, coração, úlcera, anticoagulante: evitar anti-inflamatório por boca.',
        ],
      },
      {
        titulo: 'O Ministério não recomenda',
        itens: [
          'Glicosamina, condroitina, infiltração de ácido hialurônico e artroscopia para limpar a junta.',
          'Infiltração de corticoide também não. Outras sociedades aceitam para alívio curto, na crise.',
        ],
      },
      {
        titulo: 'Encaminhar',
        itens: [
          'Dor forte ou limitação que persiste apesar do tratamento: prótese. Não esperar perder a marcha.',
        ],
      },
    ],
    referencias: ['ms-osteoartrite-joelho-2018'],
  },
  {
    id: 'fibromialgia',
    nome: 'Fibromialgia',
    sistema: 'reumato',
    catalogo: 'Fibromialgia',
    resumo: 'Dor no corpo todo há mais de 3 meses, sono que não descansa, cansaço e memória ruim, com exame normal. Exercício é o tratamento mais forte. Amitriptilina, duloxetina ou ciclobenzaprina à noite ajudam.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Clínico: dor espalhada por 3 meses ou mais, com fadiga, sono ruim e queixas de memória. Os pontos dolorosos não são mais exigidos.',
          'Exames só para afastar outra causa: hemograma, PCR, TSH, CPK, vitamina D se há risco.',
          'Junta inchada, febre, perda de peso ou fraqueza de verdade: não é só fibromialgia.',
        ],
      },
      {
        titulo: 'Primeiro',
        itens: [
          'Explicar: a dor é real, o sistema de dor está sensível demais. Não deforma nem paralisa.',
          'Exercício aeróbico leve, começando com 5 a 10 minutos e subindo. Força e alongamento também.',
          'Sono, terapia cognitivo-comportamental e tratar ansiedade e depressão.',
        ],
      },
      {
        titulo: 'Remédio (Sociedade de Reumatologia, 2025)',
        itens: [
          'Amitriptilina 25 a 50 mg à noite.',
          'Duloxetina 30 mg por dia por 1 semana, depois 60. Boa se tem depressão ou ansiedade.',
          'Ciclobenzaprina 5 a 10 mg à noite, para o sono.',
          'Pregabalina: subir até 300 a 450 mg por dia. Duloxetina e pregabalina não estão no SUS para isso.',
          'Um de cada vez, por 4 a 6 semanas na dose certa.',
        ],
      },
      {
        titulo: 'Não usar',
        itens: [
          'Opioide forte: piora. Corticoide e anti-inflamatório: não funcionam para a fibromialgia.',
          'Tramadol, canabidiol, clonazepam e zolpidem: sem prova suficiente e com risco.',
        ],
      },
    ],
    referencias: ['sbr-fibromialgia-2025', 'msd-fibromialgia'],
  },
  {
    id: 'intestino-irritavel',
    nome: 'Síndrome do intestino irritável',
    sistema: 'gastro',
    catalogo: 'Intestino irritável',
    resumo: 'Dor de barriga ligada à evacuação, com diarreia, prisão de ventre ou os dois, há mais de 6 meses e sem sinal de alarme. Diagnóstico pela história. Fibra solúvel, exercício e antiespasmódico.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Dor pelo menos 1 vez por semana nos últimos 3 meses, que muda com a evacuação, a frequência ou a forma das fezes.',
          'Pedir: hemograma, PCR e sorologia para doença celíaca. Diarreia: calprotectina fecal.',
          'Exames normais e sem alarme: parar aí e explicar.',
        ],
      },
      {
        titulo: 'Sinais de alarme: colonoscopia',
        itens: [
          'Sangue nas fezes, anemia, emagrecimento, acorda à noite para evacuar, começou depois dos 45 a 50 anos, câncer de intestino ou doença de Crohn na família, massa na barriga.',
          'Mulher com barriga inchada que não passa: ultrassom e pensar em ovário.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Psyllium 3 a 4 g por dia, subindo devagar, com água. Farelo de trigo piora.',
          'Dor: butilbrometo de escopolamina ou outro antiespasmódico, antes das refeições.',
          'Preso: macrogol. Solto: loperamida, só quando precisar.',
          'Dor que continua: amitriptilina 10 mg à noite, até 30 a 50. Melhor no tipo com diarreia.',
          'Dieta com poucos FODMAPs: por 4 a 6 semanas, com nutricionista, e depois voltar os alimentos um a um.',
        ],
      },
      {
        titulo: 'Não fazer',
        itens: [
          'Cortar glúten sem doença celíaca, exame de intolerância por IgG, opioide.',
          'Reavaliar em 3 meses e trocar o que não funcionou.',
        ],
      },
    ],
    referencias: ['intramed-sii'],
  },
  {
    id: 'batida-cabeca',
    nome: 'Batida na cabeça e concussão',
    sistema: 'urgencia',
    resumo: 'A maioria vai para casa sem tomografia. A tela do Plantão diz quem precisa. Usa anticoagulante: tomografia mesmo estando bem.',
    secoes: [
      {
        titulo: 'O que perguntar',
        itens: [
          'Hora e tipo de batida, altura da queda, desmaio, vômito, convulsão, dor de cabeça, memória.',
          'Remédio: anticoagulante e clopidogrel mudam a conduta.',
          'Glasgow na chegada e de novo depois de 2 horas.',
        ],
      },
      {
        titulo: 'Procurar no exame',
        itens: [
          'Fratura da base: olho de guaxinim, roxo atrás da orelha, sangue ou líquido claro no ouvido ou no nariz.',
          'Afundamento, pupila, força, pescoço.',
          'Bebê: palpar toda a cabeça e a moleira.',
        ],
      },
      {
        titulo: 'Concussão',
        itens: [
          'Tomografia normal, com dor de cabeça, tontura, lentidão ou esquecimento.',
          'Repouso relativo por 1 a 2 dias, depois voltar aos poucos. Esporte só sem sintoma e liberado por médico.',
          'Outra batida antes de sarar é perigosa.',
        ],
      },
      {
        titulo: 'Pode ir para casa',
        itens: [
          'Glasgow 15, sem critério de tomografia ou com tomografia normal, e alguém para observar.',
          'Entregar por escrito os sinais de alarme.',
        ],
      },
      {
        titulo: 'Lembrar de violência',
        itens: [
          'Criança pequena com história que não combina, mudança de versão ou demora em trazer: tomografia mesmo no trauma leve, internar e notificar.',
        ],
      },
    ],
    referencias: ['bjihs-tce-leve-2026', 'einstein-tce-2024', 'fiocruz-tce-crianca-2026'],
    ferramenta: { rota: '/plantao/trauma-cranio', nome: 'Precisa de tomografia?' },
  },
  {
    id: 'queimadura',
    nome: 'Queimadura',
    sistema: 'urgencia',
    catalogo: 'Queimadura',
    resumo: 'Esfriar com água corrente, tirar anéis e cobrir com pano limpo. Pequena e superficial: limpar, curativo e analgesia. Acima de 20% do corpo no adulto ou 10% na criança: soro na veia e centro de queimados.',
    secoes: [
      {
        titulo: 'Profundidade',
        itens: [
          '1º grau: vermelho, dói, sem bolha. Descama em 4 a 6 dias. Não entra na conta da área.',
          '2º superficial: bolha com fundo rosa, úmido, dói muito. Fecha em 7 a 21 dias.',
          '2º profundo: fundo branco, seco, dói menos. Pode precisar de enxerto.',
          '3º grau: placa branca ou preta, dura, sem dor. Precisa de enxerto.',
        ],
      },
      {
        titulo: 'Área',
        itens: [
          'A palma da mão do paciente, com os dedos, vale 1%.',
          'Regra dos nove no adulto: cabeça 9, cada braço 9, frente do tronco 18, costas 18, cada perna 18, genitais 1.',
        ],
      },
      {
        titulo: 'Tratar em casa',
        itens: [
          'Pequena, superficial, fora das áreas especiais.',
          'Lavar com água e clorexidina a 2%, ou sabão neutro.',
          'Sulfadiazina de prata a 1% e curativo fechado. No rosto e no períneo, sem cobrir.',
          'Dipirona ou paracetamol. Conferir a vacina do tétano.',
          'Antibiótico por boca para prevenir: não.',
        ],
      },
      {
        titulo: 'Centro de queimados',
        itens: [
          '2º grau acima de 20% no adulto, ou de 10% na criança e em maiores de 50 anos. 3º grau de qualquer tamanho.',
          'Rosto, olhos, mãos, pés, períneo ou grande articulação.',
          'Elétrica, química, por fumaça, ou que dá a volta no membro ou no tórax.',
          'Outra doença, trauma junto, maus-tratos ou tentativa de suicídio.',
        ],
      },
      {
        titulo: 'Casos especiais',
        itens: [
          'Elétrica: monitor cardíaco por 24 a 48 horas, CPK, vigiar urina escura e síndrome compartimental. Internar.',
          'Química: tirar a roupa, escovar o pó e lavar com água corrente por 30 minutos ou mais.',
        ],
      },
    ],
    referencias: ['ms-queimaduras-2012', 'sbq-queimaduras-2026'],
    ferramenta: { rota: '/plantao/queimadura', nome: 'Calcular o soro do queimado' },
  },
  {
    id: 'corte',
    nome: 'Corte e ferida',
    sistema: 'urgencia',
    resumo: 'Testar nervo, tendão e vaso antes de anestesiar. Lavar bastante é o que mais evita infecção. Fechar em até 6 a 8 horas; no rosto e no couro cabeludo, em até 12 a 24.',
    secoes: [
      {
        titulo: 'Antes de anestesiar',
        itens: [
          'Sensibilidade, força contra resistência, pulso e enchimento capilar depois do corte.',
          'Vidro ou metal: raio-X. Perto de articulação: pode ter entrado.',
        ],
      },
      {
        titulo: 'Limpar',
        itens: [
          'Soro sob pressão: seringa de 20 mL com agulha grossa, 100 a 300 mL ou mais, até ficar limpo.',
          'Tirar o que está morto ou sujo. Não esfregar com escova.',
        ],
      },
      {
        titulo: 'Não fechar de primeira',
        itens: [
          'Furo profundo, arma de fogo de alta velocidade, mordida pequena em mão ou pé, ferida infectada ou suja e velha.',
          'Deixar aberta com curativo úmido e reavaliar em 3 a 5 dias para fechar.',
        ],
      },
      {
        titulo: 'Antibiótico',
        itens: [
          'Corte simples e limpo: não precisa.',
          'Usar em mordida de mão ou pé, mordida humana, osso, tendão ou articulação à mostra e ferida muito suja.',
          'Tétano sempre: ver a tela.',
        ],
      },
      {
        titulo: 'Chamar o especialista',
        itens: [
          'Tendão, nervo, articulação ou vaso grande.',
          'Borda do lábio, pálpebra, cartilagem da orelha, perda de pele, corte profundo na mão.',
        ],
      },
    ],
    referencias: ['msd-laceracoes'],
    ferramenta: { rota: '/plantao/sutura', nome: 'Sutura: anestésico, fio e pontos' },
  },
  {
    id: 'hernia',
    nome: 'Hérnia inguinal, femoral e umbilical',
    sistema: 'gastro',
    resumo: 'Diagnóstico pelo exame, em pé e tossindo. Homem com sintoma e toda mulher com hérnia na virilha: operar. Dura, dolorida e que não volta: urgência.',
    secoes: [
      {
        titulo: 'Exame',
        itens: [
          'Em pé, tossir ou fazer força. Palpar a virilha, abaixo dela, o umbigo e as cicatrizes.',
          'Dúvida: ultrassom. Continua a dúvida: ressonância.',
          'Massa firme que não volta pode ser linfonodo. No escroto: hidrocele, varicocele ou tumor.',
        ],
      },
      {
        titulo: 'Quando operar',
        itens: [
          'Homem com sintoma: sim. Sem sintoma ou com muito risco cirúrgico: pode observar, mas cerca de 70% acabam operando.',
          'Mulher: operar mesmo sem sintoma. A femoral é mais comum nelas e estrangula mais.',
          'Gestante: observar. Caroço na virilha costuma ser variz do ligamento redondo: ultrassom com Doppler.',
          'Tela é recomendada no adulto.',
        ],
      },
      {
        titulo: 'Encarcerada (não volta)',
        itens: [
          'Sem sinal grave: analgesia, cabeceira baixa e pressão leve e contínua.',
          'Voltou ou não: avaliação do cirurgião no mesmo atendimento.',
        ],
      },
      {
        titulo: 'Estrangulada: cirurgia já',
        itens: [
          'Dor que só piora, vômito, barriga inchada, pele vermelha ou roxa, febre.',
          'Não empurrar de volta: jejum, soro, antibiótico e centro cirúrgico.',
        ],
      },
      {
        titulo: 'Criança',
        itens: [
          'Umbilical: raramente complica e quase sempre fecha sozinha. Muito grande: operar depois dos 2 anos.',
          'Inguinal: não fecha sozinha. Encaminhar logo, porque no bebê encarcera mais.',
        ],
      },
    ],
    referencias: ['sbh-hernia-2019', 'msd-hernias-parede'],
    ferramenta: { rota: '/plantao/obstrucao-intestinal', nome: 'Vômito e barriga inchada: obstrução' },
  },
  {
    id: 'obstrucao-intestinal',
    nome: 'Obstrução intestinal',
    sistema: 'gastro',
    resumo: 'Cólica, vômito, barriga inchada e parada de gases e fezes. Cirurgia abdominal antes: pensar em aderência. Dor contínua e forte: estrangulamento, operar.',
    secoes: [
      {
        titulo: 'Causas',
        itens: [
          'Intestino delgado: aderência, hérnia, tumor.',
          'Intestino grosso: câncer, volvo, diverticulite, fecaloma.',
          'Bebê: volvo, invaginação, atresia. Criança: bolo de áscaris.',
        ],
      },
      {
        titulo: 'Delgado ou grosso',
        itens: [
          'Delgado: vômito cedo, cólica em volta do umbigo. Pode ter diarreia se for parcial.',
          'Grosso: barriga incha aos poucos, para de evacuar, vômito só tarde.',
        ],
      },
      {
        titulo: 'Exames',
        itens: [
          'Tomografia com contraste: mostra o lugar, a causa e o sofrimento da alça.',
          'Raio-X em pé e deitado: alças largas e níveis. Grão de café: volvo.',
          'Sódio, potássio, creatinina, hemograma, lactato. Exame normal não afasta isquemia.',
        ],
      },
      {
        titulo: 'Não esquecer',
        itens: [
          'Olhar todas as hérnias, principalmente a femoral, e fazer toque retal.',
          'Sem ponto de obstrução: íleo por potássio baixo, opioide, infecção ou pós-operatório.',
        ],
      },
      {
        titulo: 'Tratamento',
        itens: [
          'Jejum, sonda nasogástrica aberta, soro, corrigir potássio, sonda vesical e cirurgião junto.',
          'Parcial por aderência, sem sinal grave: tratar assim por até 48 horas (3 dias no máximo). Cerca de 85% das parciais do delgado resolvem.',
          'Volvo de sigmoide sem necrose: descomprimir por endoscopia e operar depois, porque volta.',
        ],
      },
    ],
    referencias: ['msd-obstrucao-intestinal', 'ufu-abdome-obstrutivo-2026'],
    ferramenta: { rota: '/plantao/obstrucao-intestinal', nome: 'Obstrução intestinal no plantão' },
  },
  {
    id: 'artrite-reumatoide',
    nome: 'Artrite reumatoide',
    sistema: 'reumato',
    catalogo: 'Artrite reumatoide',
    resumo: 'Mãos e punhos inchados dos dois lados, com rigidez de manhã por mais de 30 minutos, há 6 semanas ou mais. Metotrexato cedo, 1 vez por SEMANA, com ácido fólico.',
    secoes: [
      {
        titulo: 'Suspeitar e encaminhar',
        itens: [
          '3 ou mais articulações inchadas, rigidez de manhã por mais de 30 minutos, ou dor ao apertar os dedos da mão ou do pé.',
          'Encaminhar logo ao reumatologista. A atenção primária pode começar o metotrexato enquanto espera, se os exames estão normais.',
        ],
      },
      {
        titulo: 'Diagnóstico',
        itens: [
          'Critérios de 2010: 6 pontos ou mais (calculadora).',
          'Fator reumatoide, anti-CCP, VHS, PCR. Fator negativo não afasta.',
          'Raio-X de mãos e pés.',
          'Menos de 6 semanas: pensar em vírus (chikungunya, parvovírus, hepatite).',
        ],
      },
      {
        titulo: '1ª etapa',
        itens: [
          'Metotrexato 7,5 a 25 mg 1 vez por semana, por boca ou injeção.',
          'Ácido fólico 5 mg 1 vez por semana, 36 horas depois do metotrexato.',
          'Não pode ou não tolera: leflunomida 20 mg por dia, sulfassalazina 1 a 3 g por dia ou hidroxicloroquina.',
          'Ponte: prednisona em dose baixa (até 10 mg por dia) por menos de 3 meses.',
        ],
      },
      {
        titulo: 'Meta',
        itens: [
          'Remissão ou atividade baixa. Rever a cada 1 a 3 meses no começo.',
          '3 meses de dose cheia sem atingir a meta: mudar. Falhou com 2 esquemas: biológico ou inibidor de JAK.',
          'Antes de biológico: raio-X de tórax e PPD ou IGRA. PPD de 5 mm ou mais: tratar a tuberculose latente e esperar 4 semanas.',
        ],
      },
      {
        titulo: 'Segurança do metotrexato',
        itens: [
          'Não usar: gestação, amamentação, clearance abaixo de 30, transaminase 3 vezes acima do normal ou mais.',
          'Hemograma, creatinina e transaminases a cada 2 a 4 semanas por 3 meses, a cada 8 a 12 até 6 meses, depois a cada 12.',
          'Tomar todo dia por engano pode matar: escrever o dia da semana na receita.',
        ],
      },
    ],
    referencias: ['pcdt-artrite-reumatoide-2026'],
    ferramenta: { rota: '/calculadoras/artrite-reumatoide', nome: 'Pontuar os critérios' },
  },
  {
    id: 'lupus',
    nome: 'Lúpus',
    sistema: 'reumato',
    catalogo: 'Lúpus',
    resumo: 'Mulher jovem com mancha que piora no sol, dor articular, queda de cabelo, anemia ou proteína na urina. Hidroxicloroquina para todos, até 5 mg/kg por dia. Sempre olhar o rim.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Porta de entrada: FAN de 1:80 ou mais, em algum momento. FAN positivo sozinho não é lúpus.',
          'Critérios de 2019: 10 pontos ou mais (calculadora).',
          'Pedir hemograma, creatinina, urina com proteinúria, C3, C4, anti-DNA, anti-Sm, antifosfolípides, Coombs.',
        ],
      },
      {
        titulo: 'Base do tratamento',
        itens: [
          'Hidroxicloroquina até 5 mg/kg por dia do peso real. Exame de olho no começo e depois todo ano.',
          'Prednisona na menor dose e pelo menor tempo. Manutenção abaixo de 7,5 mg por dia.',
          'Para poupar corticoide: azatioprina, metotrexato ou micofenolato, com o reumatologista.',
        ],
      },
      {
        titulo: 'Rim',
        itens: [
          'Proteína na urina de 0,5 g por dia ou mais, sangue na urina ou creatinina subindo: biópsia sempre que possível.',
          'IECA ou BRA para todos com proteinúria, pressão abaixo de 130/80.',
          'Indução com corticoide e ciclofosfamida ou micofenolato.',
        ],
      },
      {
        titulo: 'Grave: internar',
        itens: [
          'Rim piorando rápido, convulsão ou psicose, sangramento com plaqueta baixa, anemia hemolítica, falta de ar ou sangue no pulmão, miocardite.',
          'Metilprednisolona 250 a 1.000 mg IV por dia por 3 dias, com o especialista.',
          'Febre: procurar infecção antes de chamar de atividade.',
        ],
      },
      {
        titulo: 'Gravidez e pílula',
        itens: [
          'Engravidar só com 6 meses ou mais de doença controlada. Manter a hidroxicloroquina.',
          'Evitar estrogênio: usar DIU ou progestagênio.',
          'Anti-Ro positivo: ecocardiograma fetal a partir de 16 semanas.',
        ],
      },
      {
        titulo: 'Lúpus por remédio',
        itens: [
          'Hidralazina, procainamida e anti-TNF. Melhora ao parar.',
        ],
      },
    ],
    referencias: ['pcdt-lupus-2022'],
    ferramenta: { rota: '/calculadoras/lupus', nome: 'Pontuar os critérios' },
  },
  {
    id: 'anemia-crianca',
    nome: 'Anemia por falta de ferro na criança',
    sistema: 'pediatria',
    catalogo: 'Anemia na criança',
    resumo: 'Ferro 3 a 6 mg/kg por dia por 3 a 6 meses. Hemograma em 30 a 45 dias: tem que subir 1 g/dL ou mais. Prevenção: 2 ciclos de 3 meses, aos 6 e aos 12 meses.',
    secoes: [
      {
        titulo: 'É anemia se a hemoglobina está abaixo de',
        itens: [
          '6 meses a 5 anos: 11 g/dL.',
          '5 a 11 anos: 11,5. 12 a 14 anos: 12.',
        ],
      },
      {
        titulo: 'Pensar nela',
        itens: [
          'Prematuro, baixo peso, muito leite de vaca, pouca carne, sem suplemento.',
          'Palidez, cansaço, irritação, vontade de comer terra ou gelo.',
          'Exames: hemograma com hemácia pequena e RDW alto, ferritina baixa. Ferritina sobe com infecção: pedir PCR junto.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          '3 a 6 mg/kg por dia de ferro elementar (até 60 mg por dia), por 3 a 6 meses.',
          'Gotas de 25 mg/mL: criança de 10 kg toma de 1,2 a 2,4 mL por dia. Conferir a concentração no rótulo, muda entre marcas.',
          'Longe do leite, com fruta ácida. Dente pode manchar: escovar depois.',
        ],
      },
      {
        titulo: 'Não subiu',
        itens: [
          'Conferir se está tomando e a dose.',
          'Pensar em talassemia (hemácia muito pequena com RDW normal), infecção, doença celíaca, verminose e sangramento.',
        ],
      },
      {
        titulo: 'Prevenir',
        itens: [
          'A termo e com peso bom: 10 a 12,5 mg por dia por 3 meses, aos 6 e aos 12 meses de idade, com 3 meses de pausa entre eles.',
          'Prematuro: a partir de 1 mês, 2 a 4 mg/kg por dia conforme o peso ao nascer. Dos 12 aos 24 meses, 1 mg/kg por dia.',
          'Criança saudável que come e cresce bem: a SBP deixou de pedir exame de rotina em 2026.',
        ],
      },
      {
        titulo: 'Hospital',
        itens: [
          'Muito pálida, com falta de ar, coração acelerado, sonolenta ou sem mamar.',
        ],
      },
    ],
    referencias: ['sbp-ferro-2026', 'pcdt-anemia-ferro-2014'],
  },
  {
    id: 'entorse-tornozelo',
    nome: 'Entorse de tornozelo',
    sistema: 'reumato',
    catalogo: 'Dor e inflamação',
    resumo: 'Usar a regra de Ottawa antes do raio-X. Gelo, compressão, elevação e tornozeleira. Pisar cedo, conforme a dor. Fisioterapia evita que vire crônico.',
    secoes: [
      {
        titulo: 'Graus',
        itens: [
          '1: dor e inchaço pequenos, anda. Melhora em dias.',
          '2: inchado e roxo, anda com dor. Dias a semanas.',
          '3: muito inchado, instável, não pisa. 6 a 8 semanas.',
          'O teste da gaveta é melhor depois de alguns dias, com menos inchaço.',
        ],
      },
      {
        titulo: 'Não esquecer',
        itens: [
          'Palpar a base do 5º osso do pé e a fíbula até o joelho: fratura longe do tornozelo.',
          'Tendão de Aquiles: apertar a panturrilha e ver se o pé mexe.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Gelo com pano por 10 a 15 minutos, a cada 4 a 6 horas, por 3 dias. Faixa e perna para cima.',
          'Dipirona ou paracetamol. Anti-inflamatório por 3 a 7 dias se não bastar.',
          'Grau 1: tornozeleira rígida e exercício em casa.',
          'Grau 2 e 3: bota ou tala no começo, fisioterapia a partir da 3ª semana, e tornozeleira até completar 6 semanas.',
        ],
      },
      {
        titulo: 'Voltar ao esporte',
        itens: [
          'Correr e pular em um pé só, sem dor. Tornozeleira no esporte até 12 semanas.',
        ],
      },
      {
        titulo: 'Encaminhar',
        itens: [
          'Fratura, tornozelo solto ou suspeita de rotura completa: ortopedia na urgência.',
          'Dói com 6 semanas: ressonância. Dói e incha há 6 meses, mesmo tratando: ortopedista.',
        ],
      },
    ],
    referencias: ['msd-entorse-tornozelo', 'einstein-entorse-2023', 'telessauders-ortopedia-2026'],
    ferramenta: { rota: '/plantao/entorse', nome: 'Precisa de raio-X?' },
  },
  {
    id: 'joelho-trauma',
    nome: 'Joelho: menisco e ligamento',
    sistema: 'reumato',
    catalogo: 'Dor e inflamação',
    resumo: 'Inchou em até 2 horas: sangue na articulação, pensar em ligamento cruzado ou fratura. Joelho que trava e não estica: menisco. Raio-X pela regra de Ottawa.',
    secoes: [
      {
        titulo: 'História',
        itens: [
          'Estalo na hora, inchaço rápido e joelho que falseia: cruzado anterior.',
          'Inchaço no dia seguinte, dor na linha do joelho, trava: menisco.',
          'Pancada de lado: ligamento colateral.',
        ],
      },
      {
        titulo: 'Exame',
        itens: [
          'Lachman (joelho a 30 graus) e gaveta anterior (90 graus): cruzado anterior.',
          'Forçar para dentro e para fora a 30 graus: colaterais.',
          'McMurray com dor ou estalo: menisco.',
          'Levantar a perna esticada: se não consegue, rotura do tendão ou fratura da patela.',
        ],
      },
      {
        titulo: 'No começo',
        itens: [
          'Gelo, faixa, perna para cima, muletas se não pisa.',
          'Instável ou impossível de examinar: imobilizador e rever em 1 semana.',
          'Fortalecer a coxa cedo.',
        ],
      },
      {
        titulo: 'Ortopedista',
        itens: [
          'Joelho travado, cruzado em pessoa de 18 a 35 anos ou muito ativa, mais de um ligamento, menisco com cruzado: não esperar.',
          'Menisco sem travar: tratar por 6 semanas e encaminhar se não melhorar.',
        ],
      },
      {
        titulo: 'Emergência',
        itens: [
          'Joelho que saiu do lugar, mesmo que tenha voltado: ver pulso e circulação, risco de lesão da artéria.',
          'Quente, inchado e com febre: puncionar, pensar em infecção.',
        ],
      },
    ],
    referencias: ['telessauders-ortopedia-2026', 'wikem-joelho'],
    ferramenta: { rota: '/plantao/entorse', nome: 'Precisa de raio-X?' },
  },
  {
    id: 'dor-ombro',
    nome: 'Dor no ombro',
    sistema: 'reumato',
    catalogo: 'Dor e inflamação',
    resumo: 'Dói ao levantar o braço e à noite: manguito ou bursa. Duro para todos os lados: ombro congelado. A maioria melhora com exercício por 12 semanas, sem imagem no começo.',
    secoes: [
      {
        titulo: 'Qual é',
        itens: [
          'Manguito e bursite: dor entre 60 e 120 graus, dorme mal do lado. Mexe passivo sem limite.',
          'Rotura completa: fraqueza para rodar para fora ou para segurar o braço levantado, principalmente depois de queda.',
          'Ombro congelado: perde movimento passivo, sobretudo rodar para fora. Mais em diabético e doença da tireoide.',
          'Dor que desce do pescoço para a mão: coluna.',
        ],
      },
      {
        titulo: 'Pode vir de fora do ombro',
        itens: [
          'Coração, vesícula, pulmão e gravidez ectópica: examinar o ombro. Se mexe normal, procurar outra causa.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Evitar levantar peso e trabalhar com o braço acima da cabeça. Não imobilizar.',
          'Fisioterapia por 12 semanas ou mais: é o que mais resolve.',
          'Anti-inflamatório na menor dose. Não pode: dipirona ou paracetamol.',
          'Sem melhora em 6 a 8 semanas de fisioterapia: infiltração.',
        ],
      },
      {
        titulo: 'Ortopedista',
        itens: [
          'Rotura completa com perda de função. Parcial que não melhora em 3 meses.',
          'Bursite por mais de 2 meses. Dor por mais de 6 meses. Ombro congelado que não melhora em 6 a 12 meses.',
        ],
      },
      {
        titulo: 'Emergência',
        itens: [
          'Luxação, fratura, articulação quente com febre.',
        ],
      },
    ],
    referencias: ['telessauders-ortopedia-2026'],
    ferramenta: { rota: '/plantao/luxacao', nome: 'Ombro fora do lugar' },
  },
  {
    id: 'epicondilite',
    nome: 'Dor no cotovelo (epicondilite)',
    sistema: 'reumato',
    catalogo: 'Dor e inflamação',
    resumo: 'Dor do lado de fora do cotovelo ao pegar ou torcer (de dentro, mais raro). Mudar o esforço e exercitar por 12 semanas. Infiltração só depois disso.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Dor ao apertar o osso do lado de fora e ao levantar o punho contra a mão do examinador.',
          'Do lado de dentro: dói ao dobrar o punho. Ver o nervo ulnar (formiga o dedo mínimo).',
          'Não precisa de imagem no começo.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Ajustar o trabalho e o esporte. Afastar se for preciso.',
          'Fisioterapia por pelo menos 12 semanas.',
          'Cinta de cotovelo ou órtese por 3 a 6 semanas.',
          'Anti-inflamatório por 2 a 4 semanas, na menor dose, ou em gel.',
          'Sem melhora em 8 semanas de fisioterapia: infiltração.',
        ],
      },
      {
        titulo: 'Encaminhar',
        itens: [
          'Dor por mais de 6 meses tratando. Formigamento do ulnar por 3 a 6 meses, fraqueza ou músculo afinando.',
          'Estalo com força e bola no braço (rotura do bíceps): emergência.',
        ],
      },
    ],
    referencias: ['telessauders-ortopedia-2026'],
  },
  {
    id: 'tunel-carpo',
    nome: 'Síndrome do túnel do carpo',
    sistema: 'reumato',
    catalogo: 'Túnel do carpo',
    resumo: 'Formiga polegar, indicador e médio, piora à noite e melhora sacudindo a mão. Órtese de punho para dormir. Fraqueza ou polegar afinando: cirurgia.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Tinel (bater no punho) e Phalen (dobrar o punho por 1 minuto).',
          'Dedo mínimo poupado. Se formiga também, pensar no ulnar ou na coluna.',
          'Procurar: gravidez, hipotireoidismo, diabetes, artrite reumatoide, trabalho repetitivo.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Órtese rígida com punho reto, principalmente à noite.',
          'Fisioterapia e pausa no trabalho repetitivo.',
          'Prednisona 20 mg de manhã por 14 dias, ou infiltração feita por quem tem treino.',
          'Na gravidez: órtese. Costuma sumir depois do parto.',
        ],
      },
      {
        titulo: 'Encaminhar',
        itens: [
          'Perda de força ou da massa do polegar.',
          'Dormência contínua por 3 meses. Sem melhora em 6 meses.',
          'Eletroneuromiografia com lesão grave do mediano.',
        ],
      },
    ],
    referencias: ['telessauders-ortopedia-2026'],
  },
  {
    id: 'fascite-plantar',
    nome: 'Dor no calcanhar (fascite plantar)',
    sistema: 'reumato',
    catalogo: 'Dor e inflamação',
    resumo: 'Dor embaixo do calcanhar nos primeiros passos da manhã, que melhora em 5 a 10 minutos. Alongar todo dia e palmilha. Demora meses, mas quase sempre resolve sem cirurgia.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Dor ao apertar o calcanhar por dentro, com o pé para cima.',
          'Esporão no raio-X não é a causa: nem precisa pedir.',
          'Pensar em outra coisa: dor à noite, os dois lados com rigidez nas costas, formigamento, atleta com dor ao apertar o osso dos lados (fratura de estresse).',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Alongar a panturrilha e a sola do pé todo dia.',
          'Palmilha com apoio do arco e calcanhar macio. Não andar descalço.',
          'Tala noturna ajuda. Gelo rolando uma garrafa gelada.',
          'Perder peso, trocar corrida por bicicleta ou natação.',
          'Anti-inflamatório por pouco tempo.',
        ],
      },
      {
        titulo: 'Cuidado',
        itens: [
          'Infiltração repetida pode romper a fáscia e afinar o coxim do calcanhar.',
        ],
      },
      {
        titulo: 'Ortopedista',
        itens: [
          'Sem melhora em 6 meses tratando direito.',
        ],
      },
    ],
    referencias: ['msd-fascite-plantar', 'telessauders-ortopedia-2026'],
  },
  {
    id: 'fratura-punho',
    nome: 'Fratura de punho e escafoide',
    sistema: 'urgencia',
    resumo: 'Queda sobre a mão. Punho torto: rádio distal, reduzir e imobilizar. Dor na base do polegar com raio-X normal: tratar como escafoide e repetir a imagem.',
    secoes: [
      {
        titulo: 'Rádio distal (Colles)',
        itens: [
          'Punho em dorso de garfo. Testar o nervo mediano: ponta do indicador e juntar polegar com mínimo.',
          'Raio-X de frente e perfil.',
          'Reduzir com analgesia ou bloqueio do hematoma. Tala com o punho estendido de 15 a 30 graus.',
          'Ortopedista em 1 semana. Exposta, dentro da articulação, encurtada ou que não reduz: cirurgia.',
        ],
      },
      {
        titulo: 'Escafoide',
        itens: [
          'Dor na tabaqueira anatômica ou ao empurrar o polegar.',
          'Raio-X inicial mostra só cerca de 70%.',
          'Suspeita com raio-X normal: tala incluindo o polegar e reexaminar em 1 semana, com nova imagem se ainda doer.',
          'Sem desvio: gesso por 6 a 8 semanas. Sem tratar, o osso morre e o punho desgasta.',
        ],
      },
      {
        titulo: 'Todo dia, em casa',
        itens: [
          'Mexer dedos, cotovelo e ombro. Mão para cima.',
        ],
      },
      {
        titulo: 'Depois dos 50 anos',
        itens: [
          'Fratura por queda da própria altura é sinal de osteoporose: investigar e tratar.',
        ],
      },
    ],
    referencias: ['msd-radio-distal', 'msd-escafoide'],
    ferramenta: { rota: '/plantao/fraturas', nome: 'Fraturas no plantão' },
  },
  {
    id: 'fratura-quadril',
    nome: 'Fratura de quadril no idoso',
    sistema: 'urgencia',
    catalogo: 'Osteoporose',
    resumo: 'Caiu, dói a virilha e não levanta a perna, que fica curta e rodada para fora. Operar em até 48 horas. Bloqueio do nervo femoral dói menos e confunde menos que opioide.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'Raio-X de bacia, perfil do quadril e frente com 10 graus de rotação interna.',
          'Normal e continua com dor para pisar: ressonância, ou tomografia nas primeiras 24 horas.',
          'Perguntar por que caiu: desmaio, remédio, infecção, AVC. Quanto tempo ficou no chão (CPK).',
        ],
      },
      {
        titulo: 'Na chegada',
        itens: [
          'Dipirona ou paracetamol e bloqueio do nervo femoral cedo. Rever a dor em 30 a 60 minutos.',
          'Evitar anti-inflamatório. Opioide só com metade da dose.',
          'Não colocar tração.',
          'Heparina de baixo peso já na admissão. Parar 12 horas antes da cirurgia e voltar 12 horas depois.',
        ],
      },
      {
        titulo: 'Cirurgia',
        itens: [
          'Até 48 horas da fratura. AAS e clopidogrel não atrasam.',
          'Cefazolina 2 g IV até 60 minutos antes.',
          'Transfundir em torno de 7 g/dL; com doença do coração, limite mais alto.',
        ],
      },
      {
        titulo: 'Depois',
        itens: [
          'Sentar e andar com ajuda em até 48 horas.',
          'Prevenir trombose por 28 a 30 dias depois da alta.',
          'Prevenir confusão, ferida de pressão, prisão de ventre e desnutrição.',
        ],
      },
      {
        titulo: 'Nova fratura',
        itens: [
          'É osteoporose, mesmo sem densitometria: cálcio, vitamina D e bisfosfonato (não com clearance de 30 ou menos).',
          'Rever remédio que derruba, visão, tapete e banheiro.',
        ],
      },
    ],
    referencias: ['ms-fratura-femur-idoso-2018'],
    ferramenta: { rota: '/plantao/fraturas', nome: 'Fraturas no plantão' },
  },
  {
    id: 'olho-vermelho-grave',
    nome: 'Olho vermelho que não é conjuntivite',
    sistema: 'olho-ouvido-boca',
    catalogo: 'Glaucoma agudo',
    resumo: 'Dor de verdade, visão pior, luz que incomoda ou pupila diferente: oftalmologista no mesmo dia. Pensar em glaucoma agudo, uveíte, ceratite e herpes.',
    secoes: [
      {
        titulo: 'Glaucoma agudo',
        itens: [
          'Dor forte, dor de cabeça, vômito, halos nas luzes. Córnea embaçada, pupila média e parada, olho duro.',
          'É confundido com enxaqueca e virose. Começar o tratamento na hora (tela do Plantão).',
        ],
      },
      {
        titulo: 'Uveíte anterior',
        itens: [
          'Dor com a luz, vermelho em volta da íris, pupila pequena ou irregular.',
          'Oftalmologista em até 24 horas. Procurar doença reumática, toxoplasmose, sífilis, tuberculose.',
        ],
      },
      {
        titulo: 'Ceratite e úlcera de córnea',
        itens: [
          'Sensação de areia, dor, mancha branca. Lente de contato é o maior risco.',
          'Tirar a lente, não tampar o olho, oftalmologista no mesmo dia.',
        ],
      },
      {
        titulo: 'Herpes',
        itens: [
          'Desenho em ramo na fluoresceína: herpes simples. Bolhas na testa e na ponta do nariz: zóster.',
          'Colírio de corticoide sem diagnóstico pode cegar.',
        ],
      },
      {
        titulo: 'Sem urgência',
        itens: [
          'Hemorragia subconjuntival: mancha viva, sem dor, visão normal. Some em 2 semanas. Medir a pressão e ver anticoagulante.',
          'Episclerite: vermelho em um pedaço só, pouco incômodo.',
        ],
      },
      {
        titulo: 'Dica',
        itens: [
          'Pingou anestésico e a dor sumiu: o problema é na córnea. Não sumiu: uveíte, glaucoma ou esclerite.',
        ],
      },
    ],
    referencias: ['msd-olho-vermelho', 'hcufmg-glaucoma-agudo-2017', 'msd-glaucoma-agudo'],
    ferramenta: { rota: '/plantao/olho-vermelho', nome: 'Olho vermelho no plantão' },
  },
  {
    id: 'olho-arranhado',
    nome: 'Arranhão e corpo estranho no olho',
    sistema: 'olho-ouvido-boca',
    catalogo: 'Arranhão no olho',
    resumo: 'Virar a pálpebra, corar com fluoresceína e tirar com cotonete úmido. Antibiótico e analgésico por boca. Sem tampão, sem corticoide e sem anestésico para casa.',
    secoes: [
      {
        titulo: 'Exame',
        itens: [
          'Medir a visão antes. Uma gota de anestésico ajuda a examinar.',
          'Riscos verticais na córnea: cisco preso embaixo da pálpebra de cima.',
          'Perguntar: martelo, esmeril, furadeira, explosão. Risco de ter entrado no olho.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Lavar ou tirar com cotonete úmido. Encravado, com ferrugem ou no centro: oftalmologista.',
          'Colírio ou pomada de antibiótico até fechar, em geral 1 a 3 dias.',
          'Dipirona, paracetamol ou anti-inflamatório por boca.',
          'Usa lente de contato: cobrir Pseudomonas (ciprofloxacino 0,3%) e oftalmologista no mesmo dia.',
        ],
      },
      {
        titulo: 'Não fazer',
        itens: [
          'Tampar o olho: não alivia e aumenta infecção.',
          'Anestésico para casa: impede de fechar. Corticoide: piora fungo e herpes.',
        ],
      },
      {
        titulo: 'Rever',
        itens: [
          'Oftalmologista em 1 a 2 dias. Lente só depois de curado.',
        ],
      },
      {
        titulo: 'Emergência',
        itens: [
          'Pupila deformada, líquido saindo, visão muito ruim ou objeto espetado: proteger sem apertar e encaminhar.',
          'Produto químico: lavar já, por 30 minutos ou mais.',
        ],
      },
    ],
    referencias: ['msd-abrasao-corneana', 'msd-queimadura-ocular'],
    ferramenta: { rota: '/plantao/olho-trauma', nome: 'Trauma no olho no plantão' },
  },
  {
    id: 'paralisia-facial',
    nome: 'Paralisia facial (Bell)',
    sistema: 'neuro',
    catalogo: 'Paralisia facial',
    resumo: 'Não franze a testa e não fecha o olho do mesmo lado: é periférica. Prednisona nos 3 primeiros dias e cuidado com o olho. Se a testa mexe normal, é central: pensar em AVC.',
    secoes: [
      {
        titulo: 'Central ou periférica',
        itens: [
          'Periférica: metade inteira do rosto parada, com a testa.',
          'Central: só a boca torta, com a testa e o olho funcionando. Seguir como AVC.',
          'Fraqueza no braço ou na perna, fala enrolada ou visão dupla nunca é Bell.',
        ],
      },
      {
        titulo: 'Procurar a causa',
        itens: [
          'Bolhas no ouvido ou na boca, com dor: zóster (Ramsay Hunt).',
          'Otite com pus, dor atrás da orelha, trauma de crânio ou caroço na parótida: otorrino.',
          'Os 2 lados, ou piora devagar por semanas: não é Bell. Pedir ressonância.',
          'Diabetes, HIV e sífilis: testar. Lyme e sarcoidose, se a história combinar.',
          'Mancha na pele sem sensibilidade: hanseníase.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Prednisona 60 mg de manhã por 5 dias, diminuindo 10 mg por dia até completar 10 dias. Começar em até 72 horas.',
          'Olho: lágrima artificial de dia, pomada e fita para fechar à noite. Dor ou olho vermelho: oftalmologista no mesmo dia.',
          'Antiviral junto: só no Ramsay Hunt ou se a paralisia for completa. Nos outros, não muda o resultado.',
          'Criança: quase todas melhoram sozinhas. O corticoide é decisão caso a caso, 1 mg/kg por dia.',
        ],
      },
      {
        titulo: 'Evolução',
        itens: [
          'Piora até 3 dias e começa a voltar em 3 semanas. Cerca de 7 em cada 10 ficam bons.',
          'Nenhuma melhora em 3 semanas, ou incompleta em 3 meses: neurologista ou otorrino e ressonância.',
          'Fisioterapia com mímica no espelho. Não usar choque elétrico no rosto.',
        ],
      },
    ],
    referencias: ['msd-paralisia-facial', 'afya-paralisia-facial-2026'],
    ferramenta: { rota: '/plantao/paralisia-facial', nome: 'Paralisia facial no plantão' },
  },
  {
    id: 'surdez-subita',
    nome: 'Surdez súbita',
    sistema: 'olho-ouvido-boca',
    catalogo: 'Surdez súbita',
    resumo: 'Perdeu a audição de um ouvido em até 3 dias, com zumbido, e a otoscopia é normal: urgência. Começar prednisona no mesmo dia e audiometria o quanto antes.',
    secoes: [
      {
        titulo: 'Não confundir',
        itens: [
          'Otoscopia primeiro: rolha de cera e otite são a causa mais comum de ouvido tampado.',
          'Diapasão na testa (Weber): na surdez súbita o som vai para o ouvido bom. Na cera e na otite, vai para o ouvido ruim.',
          'A audiometria confirma: perda de 30 dB ou mais em 3 frequências seguidas.',
        ],
      },
      {
        titulo: 'Alerta',
        itens: [
          'Vertigem forte, visão dupla, fraqueza ou rosto torto junto: AVC. Emergência.',
          'Depois de mergulho, esforço ou trauma: fístula. Repouso e otorrino.',
          'Os 2 ouvidos: remédio que faz mal ao ouvido, meningite, doença autoimune ou sífilis.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Prednisona 1 mg/kg por dia, até 60 mg, por 7 a 14 dias, e reduzir em 5 dias.',
          'Funciona melhor nas 2 primeiras semanas. Não esperar a audiometria nem o otorrino.',
          'Diabetes ou pressão difíceis de controlar: corticoide aplicado dentro do ouvido, pelo otorrino.',
          'Antiviral não ajuda.',
        ],
      },
      {
        titulo: 'Seguir',
        itens: [
          'Otorrino em poucos dias. Audiometria no começo, em 1 semana e em 6 meses.',
          'Ressonância com contraste para todos os casos de um lado só: procurar tumor do nervo.',
          'Cerca de metade volta ao normal. Quem não volta: aparelho auditivo.',
        ],
      },
    ],
    referencias: ['hcufmg-surdez-subita-2020', 'msd-surdez-subita'],
    ferramenta: { rota: '/plantao/surdez-subita', nome: 'Dose por peso' },
  },
  {
    id: 'abscesso-amigdala',
    nome: 'Abscesso da amígdala (periamigdaliano)',
    sistema: 'olho-ouvido-boca',
    catalogo: 'Abscesso da amígdala',
    resumo: 'Dor de garganta de um lado só, boca que não abre, voz abafada e úvula empurrada. Drenar, dar antibiótico que cubra anaeróbio e uma dose de corticoide.',
    secoes: [
      {
        titulo: 'Reconhecer',
        itens: [
          'Amigdalite que piora de um lado, dor que vai para o ouvido, baba e mau hálito.',
          'Céu da boca abaulado, amígdala empurrada para o meio. A úvula pode não desviar.',
          'Só inchaço, sem pus (celulite): não abaúla tanto. Na dúvida, puncionar ou ultrassom.',
        ],
      },
      {
        titulo: 'Tomografia do pescoço com contraste',
        itens: [
          'Boca não abre para examinar, punção sem pus, pescoço duro ou inchado, ou sem melhora.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Punção com agulha ou corte, por quem tem treino. Confirma e trata.',
          'Amoxicilina com clavulanato 875 mg de 12 em 12 horas por 10 a 14 dias. Alergia: clindamicina 300 mg de 6 em 6 horas.',
          'Dexametasona 10 mg, dose única: menos dor e volta a engolir antes.',
          'Soro se não bebe. Dipirona ou anti-inflamatório.',
        ],
      },
      {
        titulo: 'Internar',
        itens: [
          'Falta de ar, desidratado, não engole o remédio, sepse, diabético descompensado, imunossuprimido ou infecção se espalhando.',
        ],
      },
      {
        titulo: 'Depois',
        itens: [
          'Rever em 24 a 48 horas.',
          'Repetiu, ou tem amigdalite de repetição: otorrino para tirar as amígdalas.',
          'Adulto fumante com amígdala que continua grande: investigar câncer.',
        ],
      },
    ],
    referencias: ['sanarmed-abscesso-periamigdaliano-2026', 'wikem-abscesso-periamigdaliano'],
    ferramenta: { rota: '/plantao/garganta-grave', nome: 'Garganta grave no plantão' },
  },
  {
    id: 'corpo-estranho',
    nome: 'Corpo estranho: ouvido, nariz e engolido',
    sistema: 'urgencia',
    resumo: 'Bateria é emergência em qualquer lugar: ouvido, nariz ou esôfago. Grão não se lava, inseto se mata antes. Secreção fedida de um lado só do nariz na criança é objeto até prova em contrário.',
    secoes: [
      {
        titulo: 'Ouvido',
        itens: [
          'Inseto vivo: óleo mineral ou lidocaína a 2%, se o tímpano não está furado. Depois tirar.',
          'Grão ou semente: não lavar, incha. Bateria: não lavar, queima.',
          'Bolinha lisa: gancho por trás, não pinça (empurra). Não deu em 1 ou 2 tentativas: otorrino.',
        ],
      },
      {
        titulo: 'Nariz',
        itens: [
          'Beijo da mãe: tampar a narina livre e soprar firme na boca da criança.',
          'Gancho por trás do objeto, com a criança bem segura. Nunca empurrar para trás.',
          'Bateria, ou ímã nas 2 narinas: tirar na hora, fura o septo.',
        ],
      },
      {
        titulo: 'Engolido',
        itens: [
          'Raio-X de frente e de lado, do pescoço ao abdome. Bateria tem duplo contorno; moeda, não.',
          'Bateria no esôfago: endoscopia em menos de 2 horas.',
          'Moeda no esôfago: retirar já se baba ou tem dor; sem sintoma, pode esperar até 24 horas.',
          'Moeda no estômago: quase sempre sai sozinha.',
          '2 ou mais ímãs: retirar mesmo sem sintoma, grudam e furam o intestino.',
        ],
      },
      {
        titulo: 'Aspirado',
        itens: [
          'Engasgo e depois tosse ou chiado de um lado só. Raio-X normal não afasta. Broncoscopia.',
        ],
      },
      {
        titulo: 'Sempre',
        itens: [
          'Olhar a outra narina e os dois ouvidos: costuma ter mais de um.',
        ],
      },
    ],
    referencias: ['afya-baterias-2026', 'wikem-corpo-estranho-crianca', 'msd-corpo-estranho-ouvido', 'wikem-corpo-estranho-nariz'],
    ferramenta: { rota: '/plantao/engasgo', nome: 'Engasgo e corpo estranho' },
  },
  {
    id: 'psoriase',
    nome: 'Psoríase',
    sistema: 'pele',
    catalogo: 'Psoríase',
    resumo: 'Placa vermelha com escama grossa e branca em cotovelo, joelho, lombar e couro cabeludo. Leve trata no posto, com pomada e hidratante. Nunca dar corticoide por boca: ao parar, piora muito.',
    secoes: [
      {
        titulo: 'Diagnóstico',
        itens: [
          'É pelo exame. Biópsia só na dúvida.',
          'Unha com furinhos ou descolada. Em gotas: jovem, depois de dor de garganta.',
          'Perguntar sempre por dor nas juntas e rigidez de manhã: até 3 em cada 10 têm artrite.',
        ],
      },
      {
        titulo: 'Leve ou grave',
        itens: [
          'Leve: até 10% do corpo (a palma da mão com os dedos vale 1%), PASI até 10 e DLQI até 10.',
          'Moderada a grave: passa disso, ou pega 2 unhas ou mais, ou mão, pé e genital que não melhoram em 3 meses de pomada.',
        ],
      },
      {
        titulo: 'Tratar a leve',
        itens: [
          'Hidratante com ureia 5 a 20%, todo dia, para sempre.',
          'Corpo: clobetasol 0,05% por menos de 30 dias, até 50 g por semana. Depois, 2 vezes por semana.',
          'Calcipotriol 2 vezes ao dia, até 100 g por semana. Junto com o corticoide funciona melhor que sozinho.',
          'Rosto e dobras: dexametasona 0,1%, por pouco tempo.',
          'Escama grossa: ácido salicílico 5%, 1 vez ao dia. Não passar junto com o calcipotriol.',
          'Couro cabeludo: clobetasol em solução.',
        ],
      },
      {
        titulo: 'O que piora',
        itens: [
          'Betabloqueador, lítio, antimalárico, IECA, anti-inflamatório e corticoide por boca.',
          'Cigarro, álcool, peso, estresse e machucar a pele.',
        ],
      },
      {
        titulo: 'Dermatologista',
        itens: [
          'Moderada a grave, ou sem resposta: fototerapia, depois metotrexato, acitretina ou ciclosporina, e biológico.',
          'Gestante com forma grave: fototerapia UVB. Metotrexato e acitretina são proibidos.',
        ],
      },
      {
        titulo: 'Emergência',
        itens: [
          'Corpo quase todo vermelho e descamando, ou bolinhas de pus com febre.',
        ],
      },
      {
        titulo: 'Não esquecer',
        itens: [
          'Pressão, glicose, colesterol, peso e humor: o risco do coração é maior.',
        ],
      },
    ],
    referencias: ['pcdt-psoriase-2021'],
  },
  {
    id: 'vitiligo',
    nome: 'Vitiligo',
    sistema: 'pele',
    catalogo: 'Vitiligo',
    resumo: 'Mancha branca como leite, de borda nítida, sem escama e com sensibilidade normal. Não pega. Quanto antes tratar, melhor: rosto responde bem, mão e pé respondem pouco.',
    secoes: [
      {
        titulo: 'Antes de tudo',
        itens: [
          'Testar a sensibilidade da mancha. Não sente calor, dor ou tato: é hanseníase.',
          'Com escama fina: pano branco. Criança, mancha mal definida no rosto: pitiríase alba.',
        ],
      },
      {
        titulo: 'Avaliar',
        itens: [
          'Está crescendo? Mancha nova onde machucou ou em confete: ativo.',
          'TSH: doença da tireoide é comum junto.',
          'Perguntar como a pessoa está se sentindo: pesa muito no humor e no convívio.',
        ],
      },
      {
        titulo: 'Tratar',
        itens: [
          'Poucas manchas, no corpo: clobetasol 0,05% por até 8 semanas, depois trocar por outro. Sem cor nova em 3 meses: parar.',
          'Rosto, pescoço, dobras e criança: tacrolimo 2 vezes ao dia (0,03% de 2 a 15 anos; 0,1% depois). Não afina a pele. Uso fora da bula.',
          'Muitas manchas: fototerapia UVB, pelo menos 6 meses.',
          'Avançando rápido: dermatologista, para corticoide por boca só 2 dias por semana.',
          'Parado há 1 ano e sem resposta: enxerto.',
          'Ruxolitinibe creme foi aprovado nos Estados Unidos e na Europa a partir de 12 anos. Conferir o registro no Brasil.',
        ],
      },
      {
        titulo: 'Cuidar',
        itens: [
          'Protetor solar: a mancha queima fácil. Maquiagem corretiva se a pessoa quiser.',
          'Evitar machucar a pele.',
        ],
      },
    ],
    referencias: ['sbd-vitiligo-2020'],
  },
  {
    id: 'cancer-pele',
    nome: 'Câncer de pele e pinta suspeita',
    sistema: 'pele',
    resumo: 'Pinta que muda, ou ferida que não fecha em 4 semanas: suspeitar. Não queimar, não raspar e não congelar. Encaminhar com prioridade ou tirar inteira para biópsia.',
    secoes: [
      {
        titulo: 'Pinta: ABCDE',
        itens: [
          'A: metades diferentes. B: borda irregular. C: mais de uma cor. D: maior que 5 a 6 mm. E: está mudando.',
          'Patinho feio: a pinta diferente de todas as outras.',
          'Mudou, coça ou sangra vale mais que o tamanho.',
          'Olhar a sola do pé, a palma e as unhas: na pele negra o melanoma aparece mais aí. Faixa escura nova na unha, que pega a cutícula.',
        ],
      },
      {
        titulo: 'Outros tipos',
        itens: [
          'Basocelular: bolinha brilhante com vasinhos, ferida no meio, no rosto. O mais comum, quase não espalha.',
          'Espinocelular: caroço ou ferida com casca, dói ou sangra, em pele de sol, lábio, orelha, ou em cicatriz de queimadura e úlcera antiga. Pode espalhar.',
          'Queratose actínica: aspereza em pele de sol. É o estágio antes do câncer: tratar.',
        ],
      },
      {
        titulo: 'Biópsia da pinta suspeita',
        itens: [
          'Tirar a lesão inteira, com 1 a 2 mm de pele em volta e gordura embaixo.',
          'Raspar e curetar são proibidos: perde a medida da espessura, que define o tratamento.',
          'Grande, no rosto, na palma ou na unha: deixar para o dermatologista.',
          'Tudo que tirar da pele vai para o patologista, com a hipótese escrita.',
        ],
      },
      {
        titulo: 'Encaminhar',
        itens: [
          'Todo suspeito, com prioridade e foto. Não esperar a biópsia se não dá para fazer aí.',
          'Palpar os gânglios da região.',
        ],
      },
      {
        titulo: 'Quem tem mais risco',
        itens: [
          'Pele clara, queimadura de sol na infância, mais de 50 pintas, caso na família, transplantado e quem trabalha no sol.',
        ],
      },
    ],
    referencias: ['ms-ddt-melanoma-resumido-2023', 'jundiai-dermatologia-2024'],
  },
  {
    id: 'queda-cabelo',
    nome: 'Queda de cabelo',
    sistema: 'pele',
    catalogo: 'Queda de cabelo',
    resumo: 'Caindo muito e de repente: eflúvio, procurar o que houve 2 a 3 meses antes. Afinando devagar no topo: calvície. Falha redonda e lisa: alopecia areata.',
    secoes: [
      {
        titulo: 'Olhar o couro cabeludo',
        itens: [
          'Escama, pus, dor ou pelo quebrado em criança: micose. Precisa de antifúngico por boca.',
          'Pele lisa, sem os furinhos dos fios: cicatricial. Encaminhar logo, não volta.',
          'Falha na testa e nas laterais de quem prende muito: tração. Soltar o cabelo.',
          'Sobrancelha caindo: hanseníase, sífilis, tireoide.',
        ],
      },
      {
        titulo: 'Teste da tração',
        itens: [
          'Puxar de leve uns 50 fios, sem lavar desde a véspera. Saíram 6 ou mais: eflúvio.',
        ],
      },
      {
        titulo: 'Eflúvio',
        itens: [
          'Causas: parto, febre, COVID, cirurgia, emagrecimento, estresse, tireoide, falta de ferro, remédio (anticoagulante, propranolol, lítio, isotretinoína, captopril).',
          'Exames: hemograma, ferritina, TSH, B12 e VDRL.',
          'Tratar a causa e acalmar: não fica careca. Volta em cerca de 6 meses. Ferritina: buscar mais de 60.',
        ],
      },
      {
        titulo: 'Calvície',
        itens: [
          'Minoxidil no couro cabeludo, para sempre: parou, volta a cair. Resultado em 8 a 12 meses. Pode cair mais no começo.',
          'Homem: finasterida 1 mg por dia. Avisar sobre libido, ereção e humor.',
          'Mulher: menstruação irregular, pelo no rosto ou acne forte: pedir testosterona, SDHEA, 17-hidroxiprogesterona e prolactina.',
          'Finasterida é proibida para gestante.',
        ],
      },
      {
        titulo: 'Alopecia areata',
        itens: [
          'Dexametasona creme 2 vezes ao dia por 60 a 90 dias. Boa parte volta sozinha em até 1 ano.',
          'Mais da metade da cabeça, ou sem resposta em 90 dias: dermatologista.',
        ],
      },
    ],
    referencias: ['telessauders-queda-cabelo', 'jundiai-dermatologia-2024', 'msd-alopecia'],
  },
  {
    id: 'verruga-molusco',
    nome: 'Verruga e molusco contagioso',
    sistema: 'pele',
    catalogo: 'Verruga e molusco',
    resumo: 'As duas são vírus e somem sozinhas, em meses ou anos. Tratar se dói, incomoda ou está espalhando. Na criança, não machucar por algo que passa.',
    secoes: [
      {
        titulo: 'Diferença',
        itens: [
          'Verruga: áspera, com pontinhos pretos quando raspa. Mão, dedo, joelho e sola.',
          'Molusco: bolinha lisa e brilhante com furinho no meio. Tronco, axila e dobras. Mais em quem tem pele seca.',
          'Calo não tem pontinhos pretos e dói ao apertar de frente. Verruga da sola dói ao apertar dos lados.',
        ],
      },
      {
        titulo: 'Verruga',
        itens: [
          'Ácido salicílico com ácido láctico: 1 vez ao dia, por 1 a 3 meses. Amolecer em água morna e lixar antes.',
          'Não usar no rosto, no genital nem em pinta. Diabético com pé sem sensibilidade: não usar no pé.',
          'Não melhorou: congelar com nitrogênio líquido. Evitar em criança pequena, dói.',
        ],
      },
      {
        titulo: 'Molusco',
        itens: [
          'Esperar é a primeira opção. Costuma sumir em meses, às vezes até 2 anos.',
          'Se quer tratar: hidróxido de potássio 5% com cotonete, 1 vez ao dia até formar casquinha.',
          'Tirar com cureta só em casos escolhidos.',
          'Perto do olho: oftalmologista ou dermatologista.',
          'Criança pode ir à escola e à piscina. Cobrir as lesões.',
        ],
      },
      {
        titulo: 'Pensar em outra coisa',
        itens: [
          'Muitas ou gigantes em adulto: testar HIV.',
          'No genital do adulto: é IST, investigar as outras. Em criança: avaliar com cuidado, pensar em violência.',
          'Verruga de adulto que sangra, fere ou cresce rápido: biópsia.',
        ],
      },
      {
        titulo: 'Dermatologista',
        itens: [
          'Molusco sem melhora em 6 meses. Verruga que resiste a 3 meses de tratamento.',
        ],
      },
    ],
    referencias: ['jundiai-dermatologia-2024', 'msd-verrugas', 'msd-molusco'],
  },
  {
    id: 'reacao-remedio-pele',
    nome: 'Reação a remédio na pele',
    sistema: 'pele',
    catalogo: 'Alergia a remédio (pele)',
    resumo: 'Manchinhas que coçam 1 a 2 semanas depois do remédio: parar e tratar a coceira. Pele que dói, bolha, ferida na boca, rosto inchado ou febre: grave, internar.',
    secoes: [
      {
        titulo: 'Reação simples',
        itens: [
          'Manchas vermelhas que coçam, no tronco primeiro, sem ferida na boca. Também urticária, em horas.',
          'Parar o remédio. Anti-histamínico e corticoide creme. Passa em 1 a 2 semanas.',
          'Avisar o que é sinal de piora e rever em 2 dias.',
        ],
      },
      {
        titulo: 'As graves',
        itens: [
          'Stevens-Johnson e NET: 1 a 3 semanas depois. Febre, pele que dói, alvo escuro, bolha, ferida em boca, olho e genital.',
          'DRESS: 2 a 6 semanas depois. Febre, mancha em mais da metade do corpo, rosto inchado, gânglios, eosinófilos altos e hepatite.',
          'Pustulose: em até 48 horas. Pele vermelha com bolinhas de pus e febre.',
        ],
      },
      {
        titulo: 'Remédios que mais causam',
        itens: [
          'Alopurinol, sulfa, carbamazepina, fenitoína, fenobarbital, lamotrigina, amoxicilina, nevirapina e anti-inflamatório (piroxicam, meloxicam).',
        ],
      },
      {
        titulo: 'Depois da grave',
        itens: [
          'Nunca mais usar o remédio nem os parecidos. Escrever na caderneta e no prontuário.',
          'Reação a carbamazepina, fenitoína, fenobarbital ou lamotrigina: não trocar uma pela outra.',
          'Notificar no VigiMed, da Anvisa.',
        ],
      },
    ],
    referencias: ['intramed-farmacodermias-2023', 'msd-ssj-net'],
    ferramenta: { rota: '/plantao/reacao-grave-remedio', nome: 'É grave? Conferir no plantão' },
  },
  {
    id: 'parada-cardiaca',
    nome: 'Parada cardíaca',
    sistema: 'urgencia',
    resumo: 'Comprimir forte e rápido, chocar cedo e achar a causa. Assistolia e AESP: adrenalina logo. FV e TV sem pulso: choque primeiro, adrenalina depois do 2º.',
    secoes: [
      {
        titulo: 'Reconhecer',
        itens: [
          'Não responde e não respira, ou só dá suspiros. Pulso por no máximo 10 segundos.',
          'Na dúvida, comprimir.',
        ],
      },
      {
        titulo: 'Compressão boa',
        itens: [
          '100 a 120 por minuto, 5 a 6 cm, soltando todo o peito.',
          'Pausa de menos de 10 segundos. Trocar quem comprime a cada 2 minutos.',
          '30 para 2. Com tubo: sem pausa, ventilar a cada 6 segundos.',
        ],
      },
      {
        titulo: 'Remédio',
        itens: [
          'Adrenalina 1 mg a cada 3 a 5 minutos.',
          'FV ou TV que não sai depois do 3º choque: amiodarona 300 mg, depois 150 mg. Ou lidocaína.',
          'Cálcio, bicarbonato e magnésio: só com motivo.',
        ],
      },
      {
        titulo: 'Causas',
        itens: [
          'Falta de volume, de oxigênio, acidose, potássio, frio.',
          'Pneumotórax, tamponamento, toxina, embolia pulmonar, infarto.',
        ],
      },
      {
        titulo: 'Voltou o pulso',
        itens: [
          'Pressão média de 65 ou mais, saturação de 90 a 98%, PaCO2 de 35 a 45.',
          'Eletrocardiograma na hora. Supra: cateterismo.',
          'Não acorda: 32 a 37,5 °C por 36 horas ou mais, sem febre. Prognóstico só depois de 72 horas.',
        ],
      },
      {
        titulo: 'Família',
        itens: [
          'Falar logo, em lugar reservado, com a palavra certa: morreu, parou. Deixar perguntar.',
        ],
      },
    ],
    referencias: ['aha-destaques-2025', 'afya-acls-2025', 'aha-pals-algoritmo-2025'],
    ferramenta: { rota: '/plantao/parada', nome: 'Parada guiada, com cronômetro' },
  },
  {
    id: 'choque',
    nome: 'Choque',
    sistema: 'urgencia',
    resumo: 'Falta sangue nos órgãos. A pressão pode ainda estar normal: olhar a perfusão, o lactato e a urina. Achar o tipo, porque o tratamento muda.',
    secoes: [
      {
        titulo: 'Reconhecer cedo',
        itens: [
          'Pele fria e manchada, enchimento capilar acima de 3 segundos, confusão, urina abaixo de 0,5 mL/kg por hora.',
          'Lactato acima de 2. Frequência maior que a sistólica: grave.',
          'Jovem e gestante mantêm a pressão até o fim.',
        ],
      },
      {
        titulo: 'Qual tipo',
        itens: [
          'Frio, jugular vazia: falta de volume ou sangramento.',
          'Frio, jugular cheia, pulmão molhado: coração.',
          'Frio, jugular cheia, pulmão limpo: embolia, tamponamento, pneumotórax.',
          'Quente: sepse, anafilaxia, lesão da medula, insuficiência adrenal.',
          'Ultrassom ajuda: coração, veia cava, pulmão, barriga.',
        ],
      },
      {
        titulo: 'Começar',
        itens: [
          'Oxigênio, 2 acessos, exames com lactato e eletrocardiograma.',
          'Soro em porções de 250 a 500 mL, reexaminando depois de cada uma. Coração fraco: menos.',
          'Noradrenalina cedo, mesmo em veia do braço, se a pressão média está abaixo de 65.',
          'Tratar a causa ao mesmo tempo: antibiótico, sangue, dreno, cateterismo.',
        ],
      },
      {
        titulo: 'Acompanhar',
        itens: [
          'Enchimento capilar, lactato a cada 2 horas, urina, consciência.',
          'Não melhora: rever o tipo de choque, sangramento escondido, potássio, cálcio e adrenal.',
        ],
      },
    ],
    referencias: ['incor-preparo-2021', 'incor-noradrenalina-2023'],
    ferramenta: { rota: '/plantao/drogas-bomba', nome: 'Drogas em bomba e tipos de choque' },
  },
]

export const getCondicao = (id: string) => condicoes.find((c) => c.id === id)
