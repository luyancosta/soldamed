// Medidas não farmacológicas por problema, em linguagem de paciente, prontas para entrar na receita.
// Cada bloco só traz o que está nas referências citadas.

export type Medida = {
  id: string
  nome: string
  /** Categorias do catálogo que sugerem este bloco quando há remédio delas na receita. */
  categorias: string[]
  itens: string[]
  /** Quando procurar atendimento (entra no fim do texto). */
  alerta?: string
  /** Nota só para o médico (não vai para a receita). */
  nota?: string
  referencias: string[]
}

export const medidas: Medida[] = [
  {
    id: 'gripe',
    nome: 'Gripe e resfriado',
    categorias: ['Gripe e resfriado', 'Influenza'],
    itens: [
      'Repouse e beba bastante líquido: água, sopas, chás mornos.',
      'Lave o nariz com soro fisiológico várias vezes ao dia.',
      'Mel pode aliviar a tosse. Nunca dê mel a menores de 1 ano.',
      'Descongestionante em gota ou spray: no máximo 3 a 5 dias, porque depois o nariz entope mais.',
      'Lave as mãos e cubra a boca ao tossir.',
    ],
    alerta: 'Procure atendimento se tiver falta de ar, febre por mais de 3 dias, confusão, muita sonolência ou piora depois de melhorar.',
    nota: 'Vitamina C começada depois dos sintomas não mostrou efeito consistente. Gestante, idoso, criança pequena e doente crônico com síndrome gripal: avaliar oseltamivir nas primeiras 48 horas.',
    referencias: ['einstein-resfriado-crianca', 'msd-resfriado', 'cochrane-vitamina-c-2013', 'ms-influenza-2023'],
  },
  {
    id: 'coracao',
    nome: 'Pressão, diabetes, colesterol e coração',
    categorias: ['Hipertensão', 'Diabetes', 'Colesterol', 'Doença coronariana', 'AVC (prevenção)', 'Obesidade'],
    itens: [
      'Faça atividade física: pelo menos 150 minutos por semana (30 minutos, 5 dias), começando devagar.',
      'Reduza o sal.',
      'Se estiver acima do peso, emagreça aos poucos.',
      'Não fume.',
      'Reduza o álcool: ele não protege o coração.',
    ],
    alerta: 'Procure a emergência se tiver dor no peito, falta de ar, fraqueza de um lado do corpo ou fala enrolada.',
    nota: 'Depois de infarto ou AVC, o exercício deve ser liberado e, de preferência, supervisionado (reabilitação).',
    referencias: ['sbc-scc-2025', 'abn-reabilitacao-avc-2022'],
  },
  {
    id: 'refluxo',
    nome: 'Refluxo',
    categorias: ['Refluxo (DRGE)'],
    itens: [
      'Não deite nas 2 a 3 horas depois de comer.',
      'Levante a cabeceira da cama.',
      'Se estiver acima do peso, emagreça.',
      'Pare de fumar e reduza o álcool.',
      'Tome o remédio do estômago 30 minutos antes do café da manhã.',
    ],
    alerta: 'Procure o médico se tiver dificuldade ou dor para engolir, vômito com sangue, fezes pretas ou perda de peso.',
    referencias: ['fbg-drge-2024'],
  },
  {
    id: 'insonia',
    nome: 'Insônia',
    categorias: ['Insônia'],
    itens: [
      'Use a cama só para dormir. Se não dormir, levante e volte quando tiver sono.',
      'Deite e acorde sempre no mesmo horário, inclusive no fim de semana.',
      'Evite café, energético e álcool à noite.',
      'Anote o horário em que dormiu e acordou (diário do sono) e traga na consulta.',
    ],
    nota: 'O tratamento de 1ª linha é a terapia cognitivo-comportamental para insônia. Higiene do sono sozinha não basta.',
    referencias: ['abs-insonia-2023'],
  },
  {
    id: 'ansiedade-depressao',
    nome: 'Ansiedade e depressão',
    categorias: ['Depressão', 'Ansiedade'],
    itens: [
      'Mantenha atividade física regular e horário para dormir.',
      'Fique perto de pessoas em quem você confia e conte como está se sentindo.',
      'Na crise de ansiedade, respire devagar, enchendo a barriga. A crise passa.',
      'Evite álcool.',
      'O remédio leva de 2 a 6 semanas para fazer efeito. Não pare por conta própria.',
    ],
    alerta: 'Se pensar em se machucar ou em morrer, procure ajuda na hora: CVV 188 (24 horas, gratuito), SAMU 192 ou a emergência mais próxima.',
    nota: 'Depressão leve: psicoeducação, atividade física, sono, rede de apoio e psicoterapia por pelo menos 6 semanas antes do antidepressivo.',
    referencias: ['ms-linha-depressao-2022', 'ms-linha-ansiedade', 'ms-linha-ansiedade-crise'],
  },
  {
    id: 'gota',
    nome: 'Gota',
    categorias: ['Gota'],
    itens: [
      'Na crise: gelo no local por 20 minutos, 3 vezes ao dia, e repouso da articulação.',
      'Evite álcool, sobretudo cerveja.',
      'Reduza carne vermelha, vísceras, frutos do mar, refrigerante e bebidas açucaradas.',
      'Se estiver acima do peso, emagreça e faça exercício fora da crise.',
    ],
    referencias: ['rbmfc-gota-2017', 'telessauders-gota'],
  },
  {
    id: 'diarreia',
    nome: 'Diarreia',
    categorias: ['Diarreia aguda'],
    itens: [
      'Tome soro de reidratação depois de cada evacuação: menor de 1 ano, 50 a 100 mL; de 1 a 10 anos, 100 a 200 mL; acima disso, o quanto aceitar.',
      'Continue comendo normalmente. O bebê deve continuar mamando.',
      'Não use refrigerante, suco adoçado nem chá com açúcar no lugar do soro.',
      'Lave as mãos depois do banheiro e antes de comer.',
    ],
    alerta: 'Procure atendimento se houver sangue nas fezes, vômito que não para, muita sede, pouca urina, olhos fundos, moleza ou sonolência.',
    referencias: ['ms-diarreia-2023'],
  },
  {
    id: 'dengue',
    nome: 'Dengue (grupo A)',
    categorias: ['Dengue'],
    itens: [
      'Beba muito líquido: adulto, 60 mL por kg por dia (70 kg = 4,2 litros), sendo um terço soro de reidratação.',
      'Repouse.',
      'Não tome AAS, ibuprofeno, diclofenaco nem outro anti-inflamatório.',
      'Volte ao serviço no dia em que a febre baixar ou no 5º dia.',
    ],
    alerta: 'Volte na hora se tiver dor forte na barriga, vômitos que não param, sangramento, tontura ao levantar, sonolência ou irritação.',
    referencias: ['ms-dengue-2024'],
  },
  {
    id: 'asma-dpoc',
    nome: 'Asma e DPOC',
    categorias: ['Asma', 'DPOC'],
    itens: [
      'Pare de fumar e fique longe da fumaça.',
      'Use a bombinha sempre com o espaçador.',
      'Enxágue a boca e cuspa a água depois da bombinha com corticoide.',
      'Lave o espaçador por dentro a cada 2 semanas com água e 3 gotas de detergente.',
    ],
    alerta: 'Procure a emergência se não conseguir falar uma frase inteira, se os lábios ficarem roxos ou se a bombinha de alívio não resolver.',
    referencias: ['ms-asma-tecnica-inalatoria', 'pcdt-dpoc-2025'],
  },
  {
    id: 'enxaqueca',
    nome: 'Enxaqueca',
    categorias: ['Enxaqueca'],
    itens: [
      'Na crise, fique num quarto escuro e silencioso.',
      'Tome o remédio logo no começo da dor.',
      'Anote os dias de dor e quantos remédios tomou, e traga na consulta.',
    ],
    alerta: 'Procure a emergência se for a pior dor da vida, se começar de repente, ou se vier com febre, confusão, fraqueza ou perda de visão.',
    nota: 'Evitar opioide: risco de dependência e de cronificar a dor.',
    referencias: ['abn-sbce-cefaleia-urgencia', 'sbce-crise-2016'],
  },
  {
    id: 'lombalgia',
    nome: 'Dor nas costas',
    categorias: ['Dor e inflamação'],
    itens: [
      'Continue se movimentando e volte às atividades aos poucos. Ficar de cama atrapalha.',
      'Evite carregar peso enquanto estiver com dor forte.',
      'A maioria melhora em até 6 semanas.',
    ],
    alerta: 'Procure a emergência se perder força na perna, se perder o controle da urina ou das fezes, se ficar sem sensibilidade entre as pernas ou se tiver febre.',
    referencias: ['sbn-lombalgia-2025', 'curitiba-lombalgia-2022'],
  },
  {
    id: 'anemia',
    nome: 'Anemia (como tomar o ferro)',
    categorias: ['Anemia ferropriva', 'Pré-natal (suplementos)'],
    itens: [
      'Tome o ferro 1 hora antes ou 2 horas depois das refeições, com água ou suco de laranja.',
      'Não tome junto com leite, café, chá, cálcio ou antiácido.',
      'Se der enjoo, pode tomar junto da comida.',
      'As fezes ficam escuras: é esperado.',
    ],
    referencias: ['pcdt-anemia-ferro-2014'],
  },
  {
    id: 'fissura',
    nome: 'Fissura anal',
    categorias: ['Fissura anal'],
    itens: [
      'Banho de assento com água morna por 10 a 15 minutos, 2 a 4 vezes ao dia e depois de evacuar.',
      'Coma mais fibras (frutas, verduras, feijão, aveia): 20 a 35 g por dia.',
      'Beba bastante água e não segure a vontade de evacuar.',
    ],
    referencias: ['telessaude-fissura-2018'],
  },
  {
    id: 'escabiose',
    nome: 'Escabiose (sarna)',
    categorias: ['Escabiose'],
    itens: [
      'Todos da casa e os contatos próximos devem tratar no mesmo dia, mesmo sem coceira.',
      'No dia do tratamento, troque e lave as roupas de uso, de cama e as toalhas.',
    ],
    referencias: ['telessauders-escabiose'],
  },
  {
    id: 'cirrose',
    nome: 'Cirrose com ascite',
    categorias: ['Cirrose'],
    itens: [
      'Comida com pouco sal: cerca de 2 g de sódio por dia (uma colher de chá rasa de sal, contando tudo).',
      'Não beba álcool.',
      'Não corte a carne, o feijão nem os ovos, a não ser que o médico peça.',
      'Não tome anti-inflamatório.',
    ],
    alerta: 'Procure a emergência se vomitar sangue, tiver fezes pretas, febre, dor na barriga ou confusão.',
    referencias: ['sbh-ascite', 'hu-ufgd-ira-cirrose-2023'],
  },
  {
    id: 'diabetes-gestacional',
    nome: 'Diabetes na gravidez',
    categorias: [],
    itens: [
      'Siga a orientação de alimentação da equipe do pré-natal.',
      'Faça atividade física leve, como caminhada, se o pré-natal liberar.',
      'Meça a glicose em jejum e depois das refeições e anote.',
      'Metas: jejum abaixo de 95; 1 hora depois de comer abaixo de 140; 2 horas depois abaixo de 120.',
    ],
    referencias: ['opas-dmg-2017', 'sbd-dmg'],
  },
  {
    id: 'tercol',
    nome: 'Terçol e calázio',
    categorias: [],
    itens: [
      'Compressa morna na pálpebra por 5 a 10 minutos, 2 ou 3 vezes ao dia.',
      'Não esprema.',
    ],
    alerta: 'Procure atendimento se o inchaço se espalhar pela pálpebra, se tiver febre ou se a visão piorar.',
    referencias: ['msd-calazio'],
  },
  {
    id: 'queimadura-solar',
    nome: 'Queimadura de sol',
    categorias: [],
    itens: [
      'Compressas frias e loção à base de água ou de aloe vera.',
      'Não passe vaselina nem estoure as bolhas.',
      'Evite o sol do meio do dia; use chapéu, roupa que cubra e protetor solar.',
    ],
    alerta: 'Procure atendimento se tiver muitas bolhas, febre, calafrios ou fraqueza.',
    referencias: ['msd-queimadura-solar'],
  },
]

/** Texto que entra nas orientações da receita. */
export const textoMedida = (m: Medida) =>
  [`${m.nome}:`, ...m.itens.map((i) => `- ${i}`), ...(m.alerta ? [`- ${m.alerta}`] : [])].join('\n')

/** Blocos sugeridos pelas categorias dos remédios da receita, depois os demais. */
export function ordenarMedidas(categorias: Set<string>): { sugeridas: Medida[]; outras: Medida[] } {
  const sugeridas = medidas.filter((m) => m.categorias.some((c) => categorias.has(c)))
  return { sugeridas, outras: medidas.filter((m) => !sugeridas.includes(m)) }
}
