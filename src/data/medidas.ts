// Medidas não farmacológicas por problema, em linguagem de paciente, prontas para entrar na receita.
// Números e condutas vêm das referências citadas; cuidados gerais de higiene são de uso corrente.

export type Medida = {
  id: string
  nome: string
  /** Categorias do catálogo que sugerem este bloco quando há remédio delas na receita. */
  categorias: string[]
  /** Doenças (id em condicoes.ts) em que o bloco aparece. */
  doencas?: string[]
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
    doencas: ['resfriado-comum', 'gripe'],
    itens: [
      'Repouse e beba bastante líquido: água, sopas, chás mornos.',
      'Lave o nariz com soro fisiológico várias vezes ao dia.',
      'Mel pode aliviar a tosse. Nunca dê mel a menores de 1 ano.',
      'Descongestionante em gota ou spray: no máximo 3 dias, porque depois o nariz entope mais.',
      'Lave as mãos e cubra a boca ao tossir.',
    ],
    alerta: 'Procure atendimento se tiver falta de ar, febre por mais de 3 dias, confusão, muita sonolência ou piora depois de melhorar.',
    nota: 'Vitamina C começada depois dos sintomas não mostrou efeito consistente. Gestante, idoso, criança pequena e doente crônico com síndrome gripal: avaliar oseltamivir nas primeiras 48 horas.',
    referencias: ['einstein-resfriado-crianca', 'msd-resfriado', 'cochrane-vitamina-c-2013', 'ms-influenza-2023'],
  },
  {
    id: 'hipertensao',
    nome: 'Pressão alta',
    categorias: ['Hipertensão'],
    doencas: ['hipertensao'],
    itens: [
      'Sal: no máximo 5 g por dia, que é 1 colher de chá rasa contando tudo. Tire o saleiro da mesa e evite embutidos, temperos prontos e comida de pacote.',
      'Coma mais frutas, verduras, feijão, alimentos integrais e leite desnatado.',
      'Faça 150 minutos de exercício por semana (30 minutos, 5 dias), como caminhada rápida, e fortalecimento 2 vezes por semana.',
      'Se estiver acima do peso, perder 5 a 10% já baixa a pressão. Quem pesa 80 kg: 4 a 8 kg.',
      'O ideal é não beber. Se beber, no máximo 1 dose por dia para mulher e 2 para homem.',
      'Não fume, nem cigarro eletrônico.',
      'Durma de 7 a 8 horas, sempre no mesmo horário.',
      'Tome o remédio todos os dias, mesmo com a pressão boa.',
      'Para medir em casa: vá ao banheiro antes, fique 1 hora sem café, comida ou exercício, sente 5 minutos com as costas apoiadas e o braço na altura do coração, e meça 3 vezes com 1 minuto de intervalo, sem falar.',
    ],
    alerta: 'Pressão de 18 por 11 ou mais com dor no peito, falta de ar, dor de cabeça forte, confusão, visão ruim ou formigamento de um lado do corpo: ligue 192 ou vá ao pronto-socorro.',
    nota: 'Quanto cai a PA (mmHg): dieta DASH 8,7/4,5; exercício aeróbico 7,6/4,7; sal com potássio 5,9/2,2 (não usar na doença renal ou com potássio alto); respiração lenta, 6 a 10 por minuto por 15 a 20 minutos ao dia, 6,4/6,4. Doença renal ou espironolactona: não estimular potássio.',
    referencias: ['sbc-ha-2025', 'sbh-publico-2025', 'pcdt-has-2025'],
  },
  {
    id: 'diabetes',
    nome: 'Diabetes tipo 2',
    categorias: ['Diabetes'],
    doencas: ['diabetes-tipo-2'],
    itens: [
      'Corte refrigerante, suco (mesmo natural), doces, pão branco e massas de farinha branca.',
      'Coma verduras, feijão, frutas com casca e alimentos integrais todos os dias: a fibra segura o açúcar.',
      'Se estiver acima do peso, perder pelo menos 5% já ajuda. Quem pesa 80 kg: 4 kg.',
      'Faça 150 minutos de caminhada ou outro exercício por semana, sem ficar mais de 2 dias seguidos parado, e exercício de força 2 a 3 vezes por semana.',
      'Não fique muito tempo sentado: levante a cada 30 minutos.',
      'Usa insulina, glibenclamida ou gliclazida: leve balas ou açúcar quando for se exercitar.',
      'Olhe os pés todos os dias, inclusive entre os dedos. Use calçado fechado que não aperte e não ande descalço.',
      'Não fume. Evite álcool: ele pode baixar o açúcar horas depois.',
      'Durma em horário regular.',
    ],
    alerta: 'Tremor, suor frio, fome ou confusão: pode ser açúcar baixo. Tome 1 colher de sopa de açúcar em água e meça de novo em 15 minutos. Ferida no pé, vômitos que não param ou muita sonolência: procure atendimento no mesmo dia.',
    nota: 'Fibras: 14 g por 1.000 kcal, no mínimo 25 g por dia. Perda acima de 10%, mantida, pode levar à remissão. Encaminhar ao nutricionista. Exame cardiológico antes do exercício só com sintoma ou risco alto. Idoso: incluir equilíbrio.',
    referencias: ['sbd-nutricional-dm2', 'sbd-exercicio-dm2', 'pcdt-dm2-2026', 'sbd-hipoglicemia-2023'],
  },
  {
    id: 'coracao',
    nome: 'Colesterol, coração e pós-AVC',
    categorias: ['Colesterol', 'Doença coronariana', 'AVC (prevenção)', 'Obesidade'],
    doencas: ['dislipidemia', 'doenca-coronariana-cronica', 'prevencao-secundaria-avc', 'obesidade'],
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
    doencas: ['drge'],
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
    doencas: ['insonia'],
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
    doencas: ['depressao', 'ansiedade'],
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
    doencas: ['gota'],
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
    doencas: ['diarreia-aguda', 'gastroenterite-adulto'],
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
    doencas: ['dengue'],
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
    doencas: ['asma', 'dpoc'],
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
    doencas: ['enxaqueca'],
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
    doencas: ['lombalgia'],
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
    doencas: ['anemia-ferropriva'],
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
    doencas: ['fissura-anal'],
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
    doencas: ['escabiose'],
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
    doencas: ['cirrose-ascite'],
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
    doencas: ['diabetes-gestacional'],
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
    doencas: ['tercol-calazio'],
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
  {
    id: 'rinite',
    nome: 'Rinite alérgica',
    categorias: ['Rinite e urticária'],
    doencas: ['rinite-alergica'],
    itens: [
      'Lave o nariz com soro fisiológico todos os dias.',
      'Deixe o quarto arejado e com sol. Troque e lave a roupa de cama toda semana.',
      'Tire tapete, cortina pesada e bichos de pelúcia do quarto. Limpe com pano úmido, sem vassoura.',
      'Use capa contra ácaro no colchão e no travesseiro, se puder. Combata o mofo.',
      'Animais fora do quarto. Evite talco, perfume forte e fumaça de cigarro.',
      'O spray do nariz faz efeito em até 2 semanas de uso diário: não pare antes.',
    ],
    alerta: 'Procure o médico se tiver chiado no peito, falta de ar ou tosse à noite.',
    referencias: ['rmmg-rinite-2019'],
  },
  {
    id: 'sinusite',
    nome: 'Sinusite e dor de garganta',
    categorias: ['Faringite e sinusite'],
    doencas: ['sinusite', 'faringoamigdalite'],
    itens: [
      'Lave o nariz com soro fisiológico várias vezes ao dia.',
      'Beba bastante líquido e descanse.',
      'Para a garganta, gargarejo com água morna e sal.',
      'Descongestionante em gota ou spray: no máximo 3 dias.',
      'Se recebeu antibiótico, tome até o último dia, mesmo que melhore.',
    ],
    alerta: 'Procure a emergência se o olho inchar ou ficar vermelho em volta, se não conseguir abrir a boca ou engolir a saliva, ou se tiver falta de ar, dor de cabeça muito forte ou pescoço duro. Sem melhora em 3 dias de antibiótico, volte.',
    referencias: ['ms-cab28-queixas-2013'],
  },
  {
    id: 'conjuntivite',
    nome: 'Conjuntivite',
    categorias: ['Conjuntivite'],
    doencas: ['conjuntivite'],
    itens: [
      'Compressa gelada com soro fisiológico (ou água filtrada e fervida, já fria), várias vezes ao dia.',
      'Limpe a secreção com gaze e soro, uma gaze para cada olho.',
      'Lave as mãos sempre que tocar no olho. Não divida toalha, fronha nem maquiagem.',
      'Não use lente de contato até sarar.',
      'Não use colírio de outra pessoa.',
    ],
    alerta: 'Procure o oftalmologista se a visão piorar, se tiver dor forte, se a luz incomodar muito ou se não melhorar em 5 dias.',
    referencias: ['ms-cab28-queixas-2013', 'bula-tobramicina-colirio'],
  },
  {
    id: 'otite-externa',
    nome: 'Inflamação do ouvido (otite externa) e cera',
    categorias: ['Otite externa'],
    doencas: ['otite-externa'],
    itens: [
      'Não deixe entrar água no ouvido até sarar: proteja no banho e fique sem piscina e mar.',
      'Não use cotonete, grampo nem tampa de caneta.',
      'Pingue o remédio deitado de lado e fique assim por alguns minutos.',
    ],
    alerta: 'Procure atendimento se tiver febre, dor muito forte, orelha inchada ou rosto torto. Diabético: volte logo se não melhorar.',
    referencias: ['ms-cab28-queixas-2013'],
  },
  {
    id: 'constipacao',
    nome: 'Prisão de ventre e hemorroidas',
    categorias: ['Constipação', 'Doença hemorroidária'],
    doencas: ['constipacao', 'hemorroidas'],
    itens: [
      'Coma mais fibras, aumentando aos poucos: mamão, laranja com bagaço, ameixa, verduras, feijão, aveia.',
      'Beba mais água: pelo menos 2 copos a mais por dia.',
      'Sente no vaso todo dia no mesmo horário, de preferência 15 a 45 minutos depois do café da manhã.',
      'Não segure a vontade, não faça força e não fique muito tempo no vaso.',
      'Hemorroida dolorida: banho de assento com água morna.',
    ],
    alerta: 'Procure o médico se tiver sangue nas fezes, emagrecimento, vômitos, barriga inchada, ou se o intestino mudou de repente depois dos 50 anos.',
    referencias: ['msd-constipacao', 'bvs-doenca-hemorroidaria', 'msd-hemorroidas'],
  },
  {
    id: 'micose',
    nome: 'Micose de pele e frieira',
    categorias: ['Micoses de pele e unhas'],
    doencas: ['micoses'],
    itens: [
      'Seque bem a pele depois do banho, principalmente entre os dedos e na virilha.',
      'Use meia e roupa íntima de algodão. Troque de calçado, sem repetir o mesmo todo dia.',
      'Não ande descalço em banheiro coletivo e vestiário.',
      'Não divida toalha, roupa, pente nem boné. Lave a roupa de cama.',
      'Veja se alguém da casa ou o cachorro ou gato tem falha de pelo ou coceira.',
      'Continue o creme por 1 a 2 semanas depois de sumir.',
    ],
    referencias: ['telessauders-dermatofitoses-2025'],
  },
  {
    id: 'impetigo',
    nome: 'Impetigo',
    categorias: ['Impetigo'],
    doencas: ['impetigo'],
    itens: [
      'Lave as feridas com água e sabão 2 a 3 vezes ao dia e tire as crostas com cuidado. Vaselina ajuda a amolecer.',
      'Corte as unhas e não deixe coçar.',
      'Lave as mãos e separe a toalha.',
    ],
    alerta: 'Volte se não melhorar em 3 a 5 dias, se tiver febre, ou se a urina ficar escura.',
    referencias: ['ms-cab28-queixas-2013', 'bula-mupirocina'],
  },
  {
    id: 'piolho',
    nome: 'Piolho',
    categorias: ['Piolho (pediculose)'],
    doencas: ['pediculose'],
    itens: [
      'Passe pente fino com o cabelo úmido e com condicionador.',
      'Lave em água quente ou passe a ferro as roupas, toalhas e roupa de cama usadas nos últimos 2 dias.',
      'Deixe pentes e escovas em água quente por 5 a 10 minutos.',
      'Olhe a cabeça de todos da casa e trate no mesmo dia quem tiver piolho.',
      'Não use querosene, álcool nem veneno.',
    ],
    referencias: ['telessauders-pediculose'],
  },
  {
    id: 'assadura',
    nome: 'Assadura do bebê',
    categorias: ['Assadura'],
    doencas: ['assadura'],
    itens: [
      'Troque a fralda assim que sujar.',
      'Lave com água morna e seque bem as dobras, sem esfregar. Evite lenço umedecido.',
      'Passe a pomada de barreira em todas as trocas.',
      'Deixe o bebê um tempo sem fralda todos os dias.',
    ],
    alerta: 'Volte se tiver bolhas, pus, febre, pontinhos vermelhos em volta ou se não melhorar em poucos dias.',
    referencias: ['jundiai-pediatria-2024', 'sorocaba-dermatite-fraldas'],
  },
  {
    id: 'cefaleia-tensional',
    nome: 'Dor de cabeça tensional',
    categorias: [],
    doencas: ['cefaleia-tensional'],
    itens: [
      'Durma e acorde no mesmo horário.',
      'Faça exercício regular e reserve um tempo para relaxar.',
      'Anote os dias de dor e o remédio que tomou.',
      'Não tome remédio para dor em mais de 3 dias por semana: o excesso causa mais dor.',
    ],
    alerta: 'Procure a emergência se for a pior dor da vida, se começar de repente, ou se vier com febre, confusão, fraqueza ou perda de visão.',
    referencias: ['ms-cab28-queixas-2013'],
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

/** Blocos que aparecem na página de uma doença. */
export const medidasDaDoenca = (id: string) => medidas.filter((m) => m.doencas?.includes(id))
