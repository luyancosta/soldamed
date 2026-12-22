// Resumos de manejo por doença. Texto escrito para o Soldamed; números e condutas vêm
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
      { titulo: 'Metas', itens: ['PA <130/80 mmHg; se não tolerar, o menor valor tolerado.', 'Confirmar o controle com MAPA ou MRPA.'] },
    ],
    referencias: ['sbc-ha-2025'],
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
    referencias: ['pcdt-dm2-2026', 'sbd-dm2-sus'],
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
    ferramenta: { rota: '/calculadoras/hidratacao', nome: 'Calcular hidratação pediátrica' },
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
]

export const getCondicao = (id: string) => condicoes.find((c) => c.id === id)
