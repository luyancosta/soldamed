// Folhetos de orientação ao paciente, em linguagem simples, com ilustração em cada passo.
// Conteúdo de exemplo: revisar com a equipe antes do uso real.

export type Passo = { ilustracao: string; texto: string }
export type Folheto = {
  id: string
  titulo: string
  subtitulo: string
  passos: Passo[]
  atencao?: string
  referencia: string
}

export const folhetos: Folheto[] = [
  {
    id: 'hipoglicemia',
    titulo: 'Açúcar baixo no sangue (hipoglicemia)',
    subtitulo: 'Tremor, suor frio, fome forte, tontura ou confusão podem ser açúcar baixo.',
    passos: [
      { ilustracao: 'glicosimetro', texto: 'Se puder, meça o açúcar no dedo. Abaixo de 70 é açúcar baixo. Se não tiver aparelho, não espere: siga para o próximo passo.' },
      { ilustracao: 'acucar', texto: 'Tome 1 colher de sopa de açúcar em meio copo de água, ou 1 copo de suco de laranja, ou 150 mL de refrigerante comum (não diet).' },
      { ilustracao: 'relogio15', texto: 'Espere 15 minutos e meça de novo.' },
      { ilustracao: 'repetir', texto: 'Se ainda estiver abaixo de 70, repita o açúcar e espere mais 15 minutos.' },
      { ilustracao: 'lanche', texto: 'Quando melhorar, faça um lanche ou refeição em até 1 hora.' },
      { ilustracao: 'emergencia', texto: 'Se a pessoa desmaiar ou não conseguir engolir: deite de lado e ligue 192 (SAMU).' },
    ],
    atencao: 'Abaixo de 54, use o dobro: 2 colheres de açúcar.',
    referencia: 'sbd-hipoglicemia-2023',
  },
  {
    id: 'insulina-caneta',
    titulo: 'Como aplicar insulina com caneta',
    subtitulo: 'Use sempre uma agulha nova.',
    passos: [
      { ilustracao: 'maos', texto: 'Lave e seque as mãos.' },
      { ilustracao: 'agitar', texto: 'Se a insulina for leitosa (NPH ou mistura), role e vire a caneta 20 vezes, devagar, até ficar branca por igual.' },
      { ilustracao: 'caneta', texto: 'Coloque uma agulha nova. Teste: marque 2 unidades e aperte com a agulha para cima até sair uma gota.' },
      { ilustracao: 'dose', texto: 'Gire o botão até a dose que o médico passou.' },
      { ilustracao: 'aplicar90', texto: 'Com agulha de 4 mm, espete reto na pele (90°). Em crianças pequenas ou pessoas muito magras, faça uma prega com dois dedos.' },
      { ilustracao: 'contar10', texto: 'Aperte o botão até o fim e conte 10 segundos antes de tirar a agulha.' },
      { ilustracao: 'locais', texto: 'Troque o local a cada aplicação: barriga, coxas, braços ou nádegas. Não aplique onde a pele está dura ou com caroço.' },
      { ilustracao: 'descarte', texto: 'Tire a agulha e jogue em um pote duro com tampa (ex.: garrafa de amaciante). Leve à unidade de saúde quando encher.' },
    ],
    atencao: 'A caneta em uso pode ficar fora da geladeira, longe do sol e do calor, pelo tempo que diz a bula. As canetas reserva ficam na geladeira, nunca no congelador.',
    referencia: 'sbd-insulina-tecnica',
  },
  {
    id: 'bombinha',
    titulo: 'Como usar a bombinha com espaçador',
    subtitulo: 'O espaçador ajuda o remédio a chegar no pulmão.',
    passos: [
      { ilustracao: 'agitar', texto: 'Tire a tampa e agite bem a bombinha.' },
      { ilustracao: 'espacador', texto: 'Encaixe a bombinha em pé (formato de L) no espaçador.' },
      { ilustracao: 'expirar', texto: 'Sentado ou em pé, com as costas retas, solte todo o ar dos pulmões.' },
      { ilustracao: 'inspirar', texto: 'Coloque o bocal na boca, feche bem os lábios, aperte a bombinha 1 vez e puxe o ar devagar e fundo.' },
      { ilustracao: 'contar10', texto: 'Tire da boca e segure o ar por 10 segundos (ou o quanto aguentar).' },
      { ilustracao: 'relogio30s', texto: 'Se o médico passou mais de 1 jato, espere 30 segundos e repita tudo.' },
      { ilustracao: 'enxaguar', texto: 'Depois, enxágue a boca e faça gargarejo com água. Cuspa a água.' },
    ],
    atencao: 'Com máscara (crianças pequenas e idosos): encoste bem a máscara no nariz e na boca, aperte 1 jato e respire normalmente por cerca de 20 segundos. A cada 2 semanas, lave o espaçador por dentro com água e 3 gotas de detergente e deixe secar sozinho.',
    referencia: 'ms-asma-tecnica-inalatoria',
  },
]

/** Sinais de alerta que o médico pode marcar no folheto de alta. */
export const SINAIS_ALERTA: { id: string; ilustracao: string; texto: string }[] = [
  { id: 'febre', ilustracao: 'febre', texto: 'Febre (38 °C ou mais) que não passa' },
  { id: 'ar', ilustracao: 'falta_ar', texto: 'Falta de ar ou cansaço para respirar' },
  { id: 'peito', ilustracao: 'dor_peito', texto: 'Dor ou aperto no peito' },
  { id: 'sangue', ilustracao: 'sangramento', texto: 'Sangramento que não para' },
  { id: 'confusao', ilustracao: 'confusao', texto: 'Confusão, sonolência forte ou desmaio' },
  { id: 'vomito', ilustracao: 'vomito', texto: 'Vômitos que não deixam beber água ou tomar o remédio' },
]
