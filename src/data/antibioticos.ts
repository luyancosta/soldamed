// Antibiótico por infecção: primeira escolha, alergia, criança e rim. Os esquemas são os mesmos das outras telas do app;
// doses de hospital: HC-UFTM (sepse, 2026) e HUJB-UFCG (2023). Ajuste pelo rim: HC-UFTM (2026) e bulas.
export type Classe = 'penicilina' | 'cefalosporina' | 'carbapenemico' | 'outro'
/** Vale para depuração abaixo de `ate` (mL/min). */
type Banda = [ate: number, texto: string]
export type Droga = { nome: string; classe: Classe; rim?: Banda[]; evitarGestante?: string; inj?: string }
const Q = 'Quinolona: evitar na gravidez.'
export const DROGAS = {
  amoxicilina: { nome: 'Amoxicilina', classe: 'penicilina', rim: [[10, '500 mg, 1 vez ao dia.'], [30, 'No máximo 500 mg de 12 em 12 horas.']] },
  amoxiclav: { nome: 'Amoxicilina com clavulanato', classe: 'penicilina', rim: [[10, 'Não usar o comprimido.'], [30, '500/125 mg de 12 em 12 horas. Não usar o de 875 mg.']] },
  ampicilina: { nome: 'Ampicilina', classe: 'penicilina', inj: 'ampicilina', rim: [[30, '1 a 2 g de 8 em 8 ou de 12 em 12 horas.'], [50, '1 a 2 g de 6 em 6 ou de 8 em 8 horas.']] },
  ampisulbactam: { nome: 'Ampicilina com sulbactam', classe: 'penicilina', inj: 'ampicilina-sulbactam', rim: [[15, '1,5 a 3 g, 1 vez ao dia.'], [30, '1,5 a 3 g de 12 em 12 horas.']] },
  oxacilina: { nome: 'Oxacilina', classe: 'penicilina', inj: 'oxacilina' },
  benzatina: { nome: 'Penicilina benzatina', classe: 'penicilina', inj: 'penicilina-benzatina' },
  cristalina: { nome: 'Penicilina cristalina', classe: 'penicilina', inj: 'penicilina-cristalina', rim: [[10, '1ª dose inteira; depois metade, a cada 8 a 10 horas.'], [50, '1ª dose inteira; depois metade, a cada 4 a 5 horas.']] },
  piptazo: { nome: 'Piperacilina com tazobactam', classe: 'penicilina', inj: 'piperacilina-tazobactam', rim: [[20, '2,25 g de 8 em 8 horas.'], [40, '2,25 g de 6 em 6 horas.']] },
  cefalexina: { nome: 'Cefalexina', classe: 'cefalosporina', rim: [[30, 'A bula pede cautela e não dá o número: definir com a farmácia.']] },
  cefuroxima: { nome: 'Cefuroxima', classe: 'cefalosporina', rim: [[10, 'Mesma dose, a cada 48 horas.'], [30, 'Mesma dose, a cada 24 horas.']] },
  ceftriaxona: { nome: 'Ceftriaxona', classe: 'cefalosporina', inj: 'ceftriaxona' },
  cefotaxima: { nome: 'Cefotaxima', classe: 'cefalosporina', inj: 'cefotaxima' },
  cefepima: { nome: 'Cefepima', classe: 'cefalosporina', inj: 'cefepima', rim: [[11, '1 g, 1 vez ao dia.'], [30, '2 g, 1 vez ao dia.'], [60, '2 g de 12 em 12 horas.']] },
  meropenem: { nome: 'Meropeném', classe: 'carbapenemico', inj: 'meropenem', rim: [[10, '500 mg, 1 vez ao dia.'], [30, '500 mg de 12 em 12 horas.'], [50, '1 g de 12 em 12 horas.']] },
  azitromicina: { nome: 'Azitromicina', classe: 'outro', inj: 'azitromicina' },
  clindamicina: { nome: 'Clindamicina', classe: 'outro', inj: 'clindamicina' },
  metronidazol: { nome: 'Metronidazol', classe: 'outro', inj: 'metronidazol', rim: [[10, 'Metade da dose.']] },
  vancomicina: { nome: 'Vancomicina', classe: 'outro', inj: 'vancomicina', rim: [[20, 'Ataque igual; depois 15 a 20 mg/kg a cada 48 horas, pelo nível no sangue.'], [50, 'Ataque igual; depois 15 a 20 mg/kg a cada 24 horas, pelo nível no sangue.']] },
  gentamicina: { nome: 'Gentamicina', classe: 'outro', inj: 'gentamicina', evitarGestante: 'Gentamicina: na gravidez, só se não houver opção.', rim: [[10, '1,7 a 2 mg/kg a cada 48 horas. Prefira outro.'], [51, '1,7 a 2 mg/kg a cada 12 a 24 horas. Prefira outro.']] },
  ciprofloxacino: { nome: 'Ciprofloxacino', classe: 'outro', inj: 'ciprofloxacino', evitarGestante: Q, rim: [[30, 'Por boca, no máximo 500 mg por dia. Na veia, no máximo 400 mg por dia.'], [60, 'Por boca, no máximo 1 g por dia. Na veia, no máximo 800 mg por dia.']] },
  levofloxacino: { nome: 'Levofloxacino', classe: 'outro', inj: 'levofloxacino', evitarGestante: Q, rim: [[20, '750 mg na 1ª dose; depois 500 mg a cada 48 horas.'], [50, '750 mg a cada 48 horas.']] },
  smxtmp: { nome: 'Sulfametoxazol com trimetoprima', classe: 'outro', inj: 'sulfametoxazol-trimetoprima', evitarGestante: 'Sulfa: evitar no começo e no fim da gravidez.', rim: [[15, 'Não usar.'], [30, 'Metade da dose. Vigiar o potássio.']] },
  nitrofurantoina: { nome: 'Nitrofurantoína', classe: 'outro', evitarGestante: 'Nitrofurantoína: não depois de 37 semanas.', rim: [[60, 'Não usar: a bula contraindica.']] },
  fosfomicina: { nome: 'Fosfomicina', classe: 'outro', rim: [[10, 'Não usar.']] },
  doxiciclina: { nome: 'Doxiciclina', classe: 'outro', evitarGestante: 'Doxiciclina: não na gravidez nem abaixo de 8 anos.' },
  mupirocina: { nome: 'Mupirocina', classe: 'outro' },
} satisfies Record<string, Droga>
export type IdDroga = keyof typeof DROGAS
export type Item = { d: IdDroga; dose: string }
/** Um esquema: as drogas entram juntas. */
export type Esquema = { quando: string; itens: Item[]; dias?: string }
export type ItemPed = { d: IdDroga; dia: [number, number]; vezes: number; maxDose: number; via: string; un?: 'mg' | 'UI'; nota?: string }
export type EsquemaPed = { quando: string; itens: ItemPed[]; dias?: string }
export type Infeccao = {
  id: string; nome: string; area: string; apelidos: string
  antes?: string[]
  adulto: Esquema[]; adultoAlergia: Esquema[]
  crianca?: EsquemaPed[]; criancaAlergia?: EsquemaPed[]
  /** Quando a dose da criança tem tela própria ou não cabe aqui. */
  criancaNota?: string
  notas?: string[]
  veja?: { rota: string; nome: string }[]
  refs: string[]
}
const i = (d: IdDroga, dose: string): Item => ({ d, dose })
const e = (quando: string, itens: Item[], dias?: string): Esquema => ({ quando, itens, dias })
const k = (d: IdDroga, dia: [number, number], vezes: number, maxDose: number, via = 'por boca', nota?: string): ItemPed => ({ d, dia, vezes, maxDose, via, nota })
const p = (quando: string, itens: ItemPed[], dias?: string): EsquemaPed => ({ quando, itens, dias })
const VEIA = 'na veia'
const CEFTRI = i('ceftriaxona', '2 g na veia, 1 vez ao dia')
const METRO = i('metronidazol', '500 mg na veia de 8 em 8 horas')
const CIPRO_IV = i('ciprofloxacino', '400 mg na veia de 12 em 12 horas')
const CLINDA_IV = i('clindamicina', '600 mg na veia de 6 em 6 horas')
const CLINDA_VO = i('clindamicina', '300 mg por boca de 6 em 6 horas')
const VANCO = i('vancomicina', 'ataque de 20 a 30 mg/kg (até 3 g); depois 15 a 20 mg/kg de 12 em 12 horas')
const MERO = i('meropenem', '1 g na veia de 8 em 8 horas')
const SULFA = i('smxtmp', '800/160 mg por boca de 12 em 12 horas')
const AVISO_CARBA = 'Meropeném na anafilaxia à penicilina: reação cruzada é rara, mas comece com adrenalina ao lado e discuta com o infectologista.'

export const AREAS_ATB = ['Pulmão', 'Urina', 'Pele e osso', 'Barriga', 'Cabeça, garganta e ouvido', 'Infecção sexual e ginecologia', 'Grave ou sem foco'] as const
export const infeccoes: Infeccao[] = [
  { id: 'pneumonia', nome: 'Pneumonia', area: 'Pulmão', apelidos: 'pac pulmao tosse',
    adulto: [e('Em casa, sem outra doença', [i('amoxicilina', '500 mg por boca de 8 em 8 horas')], '5 dias'), e('Em casa, com outra doença ou antibiótico recente', [i('amoxiclav', '875/125 mg por boca de 12 em 12 horas'), i('azitromicina', '500 mg por boca, 1 vez ao dia')], '5 a 7 dias'), e('Internado', [CEFTRI, i('azitromicina', '500 mg, 1 vez ao dia')], '7 a 10 dias')],
    adultoAlergia: [e('Em casa, sem outra doença', [i('azitromicina', '500 mg por boca, 1 vez ao dia')], '5 dias'), e('Com outra doença, ou internado', [i('levofloxacino', '750 mg, 1 vez ao dia')], '5 a 7 dias')],
    crianca: [p('Em casa', [k('amoxicilina', [50, 50], 3, 1333)], '7 dias'), p('Internada', [k('ampicilina', [200, 200], 4, 2000, VEIA)]), p('Muito grave ou sem vacina', [k('ceftriaxona', [50, 100], 1, 2000, VEIA)])],
    criancaAlergia: [p('Em casa', [k('azitromicina', [10, 10], 1, 500)], '5 dias')],
    notas: ['Sem melhora em 48 a 72 horas: rever.', 'Azitromicina e levofloxacino alongam o QT.'], veja: [{ rota: '/plantao/curb65', nome: 'Internar? CURB-65' }, { rota: '/plantao/pneumonia-crianca', nome: 'Pneumonia na criança' }], refs: ['sbpt-pac-2018', 'sbp-pneumonia-2022'] },
  { id: 'aspirativa', nome: 'Pneumonia por aspiração ou abscesso no pulmão', area: 'Pulmão', apelidos: 'aspirativa broncoaspiracao engasgo',
    antes: ['Aspirou agora e está bem: observar, sem antibiótico.'],
    adulto: [e('Internado', [CEFTRI, CLINDA_IV], '7 dias; abscesso, semanas')], adultoAlergia: [e('Internado', [CLINDA_IV], '7 dias; abscesso, semanas')],
    crianca: [p('Internada', [k('ceftriaxona', [100, 100], 2, 2000, VEIA), k('clindamicina', [30, 30], 4, 600, VEIA)], '5 a 7 dias')], criancaAlergia: [p('Internada', [k('clindamicina', [30, 40], 4, 600, VEIA)], '5 a 7 dias')],
    refs: ['hcuftm-sepse-adulto-2026', 'hujb-antimicrobianos-2023'] },
  { id: 'cistite', nome: 'Cistite (infecção de urina sem febre)', area: 'Urina', apelidos: 'itu infeccao urinaria ardor',
    antes: ['Mulher com sintoma típico: tratar sem exame.', 'Homem, grávida e criança: colher urocultura antes.'],
    adulto: [e('1ª escolha', [i('fosfomicina', '3 g por boca')], 'dose única'), e('Ou', [i('nitrofurantoina', '100 mg por boca de 6 em 6 horas')], '5 dias'), e('Ou, se a resistência local é baixa', [SULFA], '3 dias'), e('Grávida', [i('cefalexina', '500 mg por boca de 6 em 6 horas')], '5 a 7 dias')],
    adultoAlergia: [e('1ª escolha, grávida também', [i('fosfomicina', '3 g por boca')], 'dose única'), e('Ou', [i('nitrofurantoina', '100 mg por boca de 6 em 6 horas')], '5 dias'), e('Ou', [SULFA], '3 dias')],
    crianca: [p('Sem febre, 3 meses ou mais', [k('cefalexina', [50, 100], 4, 500)], '5 a 7 dias')], criancaAlergia: [p('Sem febre, 3 meses ou mais', [k('smxtmp', [8, 12], 2, 160, 'por boca', 'conta pela trimetoprima')], '5 a 7 dias')],
    notas: ['Bactéria na urina sem sintoma não se trata, fora da gravidez.'], veja: [{ rota: '/doencas/itu-repeticao', nome: 'Cistite que repete' }, { rota: '/plantao/itu-crianca', nome: 'Urina na criança' }], refs: ['hcfmusp-antimicrobianos-aps-2024', 'einstein-itu-crianca'] },
  { id: 'pielonefrite', nome: 'Pielonefrite (infecção no rim)', area: 'Urina', apelidos: 'itu alta febre dor lombar urossepse',
    antes: ['Urocultura em todos.', 'Rim obstruído por pedra: desobstruir é urgência.'],
    adulto: [e('Em casa', [i('ciprofloxacino', '500 mg por boca de 12 em 12 horas')], '7 a 14 dias'), e('Ou', [i('levofloxacino', '750 mg por boca, 1 vez ao dia')], '5 a 7 dias'), e('Internado ou grávida', [CEFTRI], 'passar para boca com 48 horas sem febre; 7 a 14 dias ao todo')],
    adultoAlergia: [e('Em casa', [i('ciprofloxacino', '500 mg por boca de 12 em 12 horas')], '7 a 14 dias'), e('Internado', [CIPRO_IV], '7 a 14 dias'), e('Ou', [i('gentamicina', '5 mg/kg na veia, 1 vez ao dia')])],
    crianca: [p('Em casa', [k('cefuroxima', [30, 30], 2, 500)], '7 a 10 dias'), p('Ou', [k('amoxiclav', [50, 50], 3, 500)], '7 a 10 dias'), p('Vomita, grave ou menos de 3 meses: internar', [k('ceftriaxona', [50, 50], 1, 2000, VEIA)])],
    criancaAlergia: [p('Internar', [k('gentamicina', [5, 7], 1, 350, VEIA)], '7 a 10 dias')],
    veja: [{ rota: '/doencas/pielonefrite', nome: 'Pielonefrite' }, { rota: '/plantao/itu-crianca', nome: 'Urina na criança' }], refs: ['hcfmusp-antimicrobianos-aps-2024', 'hujb-antimicrobianos-2023', 'einstein-itu-crianca'] },
  { id: 'celulite', nome: 'Celulite e erisipela', area: 'Pele e osso', apelidos: 'perna vermelha pele infeccao',
    antes: ['Perna para cima e tratar a frieira.', 'Dor forte demais, bolha roxa ou crepitação: pensar em fasciite.'],
    adulto: [e('Em casa', [i('cefalexina', '1 g por boca de 6 em 6 horas')], '5 a 7 dias'), e('Ou', [i('amoxiclav', '500/125 mg por boca de 8 em 8 horas')], '5 a 7 dias'), e('Internado', [i('oxacilina', '2 g na veia de 4 em 4 horas')], '7 dias')],
    adultoAlergia: [e('Em casa', [CLINDA_VO], '5 a 7 dias'), e('Internado', [CLINDA_IV], '7 dias')],
    crianca: [p('Em casa', [k('cefalexina', [100, 100], 4, 1000)], '5 a 7 dias'), p('Internada', [k('oxacilina', [150, 200], 4, 2000, VEIA)], '7 dias')], criancaAlergia: [p('Internada', [k('clindamicina', [30, 40], 3, 600, VEIA)], '7 dias')],
    notas: ['O vermelho pode crescer no 1º dia: marcar a borda com caneta e rever em 48 horas.'], veja: [{ rota: '/doencas/erisipela-celulite', nome: 'Erisipela e celulite' }], refs: ['hcfmusp-antimicrobianos-aps-2024', 'hcuftm-sepse-adulto-2026'] },
  { id: 'abscesso', nome: 'Furúnculo e abscesso de pele', area: 'Pele e osso', apelidos: 'pus drenagem caroco',
    antes: ['O tratamento é drenar. Pequeno e sem febre: só isso.'],
    adulto: [e('Com vermelhidão em volta ou febre', [i('cefalexina', '1 g por boca de 6 em 6 horas')], '5 a 7 dias'), e('Falhou ou repete', [SULFA], '5 a 7 dias')], adultoAlergia: [e('Com vermelhidão ou febre', [SULFA], '5 a 7 dias'), e('Ou', [CLINDA_VO], '5 a 7 dias')],
    crianca: [p('Com vermelhidão ou febre', [k('cefalexina', [100, 100], 4, 1000)], '5 a 7 dias')], criancaAlergia: [p('Com vermelhidão ou febre', [k('smxtmp', [8, 12], 2, 160, 'por boca', 'conta pela trimetoprima')], '5 a 7 dias')],
    veja: [{ rota: '/procedimentos/drenar-abscesso', nome: 'Como drenar' }], refs: ['hcfmusp-antimicrobianos-aps-2024', 'msd-furunculo'] },
  { id: 'impetigo', nome: 'Impetigo', area: 'Pele e osso', apelidos: 'ferida crosta mel crianca',
    adulto: [e('Poucas feridas', [i('mupirocina', 'pomada, 3 vezes ao dia')], '5 a 7 dias'), e('Muitas feridas', [i('cefalexina', '250 a 500 mg por boca de 6 em 6 horas')], '7 dias')], adultoAlergia: [e('Poucas feridas', [i('mupirocina', 'pomada, 3 vezes ao dia')], '5 a 7 dias'), e('Muitas feridas', [CLINDA_VO], '7 dias')],
    crianca: [p('Muitas feridas (poucas: mupirocina na pele)', [k('cefalexina', [25, 50], 4, 500)], '7 dias')], criancaNota: 'Na alergia grave: mupirocina na pele. Muitas feridas: discutir com o pediatra.', refs: ['ms-cab28-queixas-2013', 'bula-mupirocina'] },
  { id: 'fasciite', nome: 'Fasciite necrosante', area: 'Pele e osso', apelidos: 'necrose fournier gangrena',
    antes: ['Cirurgia já. O antibiótico sozinho não resolve.'],
    adulto: [e('Agora', [i('piptazo', '4,5 g na veia de 6 em 6 horas'), VANCO])], adultoAlergia: [e('Agora', [CIPRO_IV, METRO, VANCO])], criancaNota: 'Criança: cirurgia, UTI e infectologista. A fonte não traz esquema infantil.',
    veja: [{ rota: '/plantao/fasciite', nome: 'Fasciite' }], refs: ['msd-fasciite', 'hcuftm-sepse-adulto-2026'] },
  { id: 'mordedura', nome: 'Mordida de cão ou gato', area: 'Pele e osso', apelidos: 'mordedura animal profilaxia',
    antes: ['Lavar muito. Ver raiva e tétano.', 'Arranhão raso: sem antibiótico.'],
    adulto: [e('Funda, sem infecção', [i('amoxiclav', '500/125 mg por boca de 8 em 8 horas')], '3 dias'), e('Já infectada', [i('amoxiclav', '500/125 mg por boca de 8 em 8 horas')], '5 a 7 dias')], adultoAlergia: [e('Funda ou infectada', [i('clindamicina', '300 a 450 mg por boca de 8 em 8 horas'), SULFA], '3 dias; infectada, 5 a 7')],
    crianca: [p('Funda ou infectada', [k('amoxiclav', [50, 90], 3, 500)], '3 dias; infectada, 5 a 7')], criancaNota: 'Na alergia grave, a fonte não traz a dose infantil: discutir com o pediatra.',
    veja: [{ rota: '/plantao/raiva', nome: 'Raiva' }, { rota: '/plantao/tetano', nome: 'Tétano' }], refs: ['hcfmusp-antimicrobianos-aps-2024'] },
  { id: 'pe-diabetico', nome: 'Pé diabético infectado', area: 'Pele e osso', apelidos: 'ulcera diabetes osteomielite',
    antes: ['Úlcera sem sinal de infecção: sem antibiótico.', 'Palpar pulso e tocar o osso.'],
    adulto: [e('Leve', [i('cefalexina', '1 g por boca de 6 em 6 horas')], '1 a 2 semanas'), e('Moderado', [CEFTRI, METRO], '2 a 4 semanas'), e('Grave', [i('piptazo', '4,5 g na veia de 6 em 6 horas'), VANCO], '2 a 4 semanas')], adultoAlergia: [e('Leve', [i('clindamicina', '300 a 600 mg por boca de 8 em 8 horas')], '1 a 2 semanas'), e('Moderado a grave', [i('clindamicina', '900 mg na veia de 8 em 8 horas'), CIPRO_IV], '2 a 4 semanas')],
    veja: [{ rota: '/plantao/pe-diabetico', nome: 'Pé diabético' }], refs: ['sms-sp-pe-diabetico-2022', 'sbd-pe-diabetico-2023'] },
  { id: 'artrite-septica', nome: 'Artrite séptica (pus na junta)', area: 'Pele e osso', apelidos: 'pioartrite joelho articulacao',
    antes: ['Puncionar antes do antibiótico e chamar a ortopedia para lavar.'],
    adulto: [e('Internado', [i('oxacilina', '2 g na veia de 4 em 4 horas'), i('gentamicina', '240 mg na veia, 1 vez ao dia')], '2 semanas ou mais')], adultoAlergia: [e('Internado', [VANCO, CIPRO_IV], '2 semanas ou mais')],
    crianca: [p('Internada', [k('oxacilina', [150, 200], 4, 2000, VEIA)], '10 a 14 dias ou mais')], criancaAlergia: [p('Internada', [k('clindamicina', [30, 40], 3, 600, VEIA)], '10 a 14 dias ou mais')],
    notas: ['Jovem com vida sexual ativa: pensar em gonococo e usar ceftriaxona.', 'Vancomicina com ciprofloxacino na alergia: adaptado do esquema para osso da mesma fonte.'], veja: [{ rota: '/procedimentos/artrocentese-joelho', nome: 'Punção da junta' }], refs: ['hujb-antimicrobianos-2023'] },
  { id: 'abdome', nome: 'Apendicite, diverticulite e peritonite', area: 'Barriga', apelidos: 'intra abdominal perfuracao abscesso abdome',
    antes: ['Chamar a cirurgia. Drenar ou operar é o principal.'],
    adulto: [e('Internado', [CEFTRI, METRO], '4 a 7 dias depois de resolver o foco'), e('Diverticulite leve, em casa', [i('ciprofloxacino', '500 mg por boca de 12 em 12 horas'), i('metronidazol', '500 mg por boca de 8 em 8 horas')], '7 a 14 dias'), e('Grave ou veio do hospital', [i('piptazo', '4,5 g na veia de 6 em 6 horas')])],
    adultoAlergia: [e('Internado', [CIPRO_IV, METRO], '4 a 7 dias depois de resolver o foco'), e('Diverticulite leve, em casa', [i('ciprofloxacino', '500 mg por boca de 12 em 12 horas'), i('metronidazol', '500 mg por boca de 8 em 8 horas')], '7 a 14 dias')],
    crianca: [p('Internada', [k('ceftriaxona', [50, 100], 1, 2000, VEIA), k('metronidazol', [22.5, 40], 3, 500, VEIA)], '4 a 7 dias depois de resolver o foco')], criancaNota: 'Na alergia grave, discutir com o infectologista e a cirurgia.',
    notas: ['Apendicite simples operada: só a dose antes da cirurgia.'], veja: [{ rota: '/plantao/apendicite', nome: 'Apendicite' }, { rota: '/doencas/diverticulite', nome: 'Diverticulite' }], refs: ['hcuftm-sepse-adulto-2026', 'hujb-antimicrobianos-2023', 'hc-ufmg-diverticulite-2025'] },
  { id: 'vesicula', nome: 'Colecistite e colangite', area: 'Barriga', apelidos: 'vesicula via biliar pedra ictericia',
    antes: ['Colangite: drenar a via biliar.'], adulto: [e('Internado', [CEFTRI, METRO], '4 a 7 dias depois de drenar ou operar'), e('Grave', [i('piptazo', '4,5 g na veia de 6 em 6 horas')])], adultoAlergia: [e('Internado', [CIPRO_IV, METRO], '4 a 7 dias depois de drenar ou operar')],
    veja: [{ rota: '/plantao/colecistite-colangite', nome: 'Gravidade (Tóquio)' }], refs: ['tg18-antimicrobianos', 'hcuftm-sepse-adulto-2026'] },
  { id: 'pbe', nome: 'Peritonite do cirrótico (PBE)', area: 'Barriga', apelidos: 'ascite cirrose peritonite bacteriana espontanea',
    antes: ['Mais de 250 neutrófilos no líquido: tratar.', 'Junto com albumina.'], adulto: [e('Internado', [i('ceftriaxona', '1 g na veia de 12 em 12 horas')], '5 dias')], adultoAlergia: [e('Internado', [CIPRO_IV], '5 a 7 dias')],
    veja: [{ rota: '/plantao/pbe-ascite', nome: 'PBE e albumina' }], refs: ['fmrp-pbe', 'hujb-antimicrobianos-2023'] },
  { id: 'diarreia', nome: 'Diarreia com sangue', area: 'Barriga', apelidos: 'disenteria shigella gastroenterite',
    antes: ['Só com sangue e estado geral ruim. As outras diarreias: hidratar.'], adulto: [e('Com sangue e abatido', [i('ciprofloxacino', '500 mg por boca de 12 em 12 horas')], '3 dias')], adultoAlergia: [e('Com sangue e abatido', [i('ciprofloxacino', '500 mg por boca de 12 em 12 horas')], '3 dias')],
    crianca: [p('Até 30 kg: 1º dia', [k('azitromicina', [10, 10], 1, 500)]), p('Do 2º ao 5º dia', [k('azitromicina', [5, 5], 1, 250)])], criancaAlergia: [p('Até 30 kg: 1º dia', [k('azitromicina', [10, 10], 1, 500)]), p('Do 2º ao 5º dia', [k('azitromicina', [5, 5], 1, 250)])],
    veja: [{ rota: '/plantao/desidratacao', nome: 'Hidratação' }], refs: ['ms-diarreia-2023'] },
  { id: 'garganta', nome: 'Dor de garganta bacteriana', area: 'Cabeça, garganta e ouvido', apelidos: 'amigdalite faringite estreptococo',
    antes: ['A maioria é vírus. Fazer o Centor.'],
    adulto: [e('1ª escolha', [i('amoxicilina', '500 mg por boca de 8 em 8 horas')], '10 dias'), e('Ou', [i('benzatina', '1.200.000 UI no músculo')], 'dose única')], adultoAlergia: [e('1ª escolha', [i('azitromicina', '500 mg por boca, 1 vez ao dia')], '5 dias')],
    crianca: [p('1ª escolha', [k('amoxicilina', [50, 50], 3, 500)], '10 dias')], criancaAlergia: [p('1ª escolha', [k('azitromicina', [12, 12], 1, 500)], '5 dias')],
    notas: ['Benzatina na criança: 600.000 UI abaixo de 30 kg; 1.200.000 UI de 30 kg para cima.', 'Alergia leve: cefalexina por 10 dias.'], veja: [{ rota: '/escores/centor', nome: 'Centor' }], refs: ['hcfmusp-antimicrobianos-aps-2024'] },
  { id: 'abscesso-garganta', nome: 'Abscesso ao lado da amígdala', area: 'Cabeça, garganta e ouvido', apelidos: 'periamigdaliano trismo voz abafada',
    antes: ['Drenar. Falta de ar ou babando: via aérea primeiro.'], adulto: [e('Em casa, depois de drenar', [i('amoxiclav', '875/125 mg por boca de 12 em 12 horas')], '10 a 14 dias'), e('Internado', [i('ampisulbactam', '3 g na veia de 6 em 6 horas')])], adultoAlergia: [e('Em casa, depois de drenar', [CLINDA_VO], '10 a 14 dias'), e('Internado', [i('clindamicina', '600 mg na veia de 8 em 8 horas')])],
    criancaNota: 'Criança: avaliar no hospital, com otorrino.', veja: [{ rota: '/plantao/garganta-grave', nome: 'Garganta grave' }], refs: ['sanarmed-abscesso-periamigdaliano-2026', 'wikem-abscesso-periamigdaliano'] },
  { id: 'otite', nome: 'Otite média aguda', area: 'Cabeça, garganta e ouvido', apelidos: 'dor de ouvido crianca timpano',
    antes: ['Mais de 6 meses e quadro leve: pode observar 48 a 72 horas.'], adulto: [e('1ª escolha', [i('amoxicilina', '500 mg por boca de 8 em 8 horas')], '5 a 7 dias'), e('Falhou', [i('amoxiclav', '875/125 mg por boca de 12 em 12 horas')], '7 a 10 dias')], adultoAlergia: [e('1ª escolha', [i('azitromicina', '500 mg por boca, 1 vez ao dia')], '5 dias')],
    crianca: [p('1ª escolha', [k('amoxicilina', [50, 90], 3, 500)], '10 dias se menor de 2 anos ou grave; 7 nos maiores'), p('Falhou, ou amoxicilina no último mês', [k('amoxiclav', [50, 90], 3, 500)], '10 dias')], criancaAlergia: [p('1ª escolha', [k('azitromicina', [12, 12], 1, 500)], '5 dias')],
    veja: [{ rota: '/plantao/otite-media', nome: 'Otite: observar ou tratar' }], refs: ['hcfmusp-antimicrobianos-aps-2024', 'einstein-oma-2025'] },
  { id: 'sinusite', nome: 'Sinusite bacteriana', area: 'Cabeça, garganta e ouvido', apelidos: 'rinossinusite seios da face',
    antes: ['Só depois de 10 dias, ou se piorou depois do 5º, ou se grave.'], adulto: [e('1ª escolha', [i('amoxicilina', '500 mg por boca de 8 em 8 horas')], '7 a 10 dias'), e('Antibiótico recente ou mais grave', [i('amoxiclav', '875/125 mg por boca de 12 em 12 horas')], '7 a 10 dias')], adultoAlergia: [e('1ª escolha', [i('doxiciclina', '100 mg por boca de 12 em 12 horas')], '7 dias'), e('Ou', [i('levofloxacino', '750 mg por boca, 1 vez ao dia')], '5 dias')],
    crianca: [p('1ª escolha', [k('amoxicilina', [45, 90], 3, 500)], '10 dias')], criancaNota: 'Na alergia grave, discutir com o pediatra.', notas: ['A opção para alérgico no adulto é de conhecimento geral: conferir no serviço.', 'Olho inchado, visão dupla ou dor de cabeça forte: hospital.'], veja: [{ rota: '/doencas/sinusite', nome: 'Sinusite' }], refs: ['ms-cab28-queixas-2013', 'hcfmusp-antimicrobianos-aps-2024'] },
  { id: 'dente', nome: 'Abscesso de dente', area: 'Cabeça, garganta e ouvido', apelidos: 'odontogenico dentista rosto inchado',
    antes: ['O tratamento é o dentista. Dor sem inchaço nem febre: sem antibiótico.'], adulto: [e('Com inchaço ou febre', [i('amoxicilina', '500 mg por boca de 8 em 8 horas')], 'reavaliar em 48 a 72 horas; até 7 dias')], adultoAlergia: [e('Com inchaço ou febre', [CLINDA_VO], 'reavaliar em 48 a 72 horas; até 7 dias')],
    crianca: [p('Com inchaço ou febre', [k('amoxicilina', [50, 50], 3, 500)], 'até 7 dias')], criancaNota: 'Na alergia grave, discutir com o pediatra ou o dentista.', notas: ['Não abre a boca, inchaço no pescoço ou falta de ar: hospital.'], refs: ['ms-cab28-queixas-2013', 'bula-clindamicina-oral'] },
  { id: 'uretrite', nome: 'Corrimento no homem e cervicite', area: 'Infecção sexual e ginecologia', apelidos: 'gonorreia clamidia uretrite ist',
    adulto: [e('Trata os dois de uma vez', [i('ceftriaxona', '500 mg no músculo'), i('azitromicina', '1 g por boca')], 'dose única')], adultoAlergia: [e('Dose única', [i('gentamicina', '240 mg no músculo'), i('azitromicina', '2 g por boca')], 'dose única')], criancaNota: 'Criança com infecção sexual: pensar em violência e acionar a rede de proteção.',
    notas: ['Tratar a parceria e testar HIV, sífilis e hepatites.'], veja: [{ rota: '/doencas/ist-corrimentos', nome: 'Corrimentos' }], refs: ['pcdt-ist-2022', 'einstein-orquiepididimite'] },
  { id: 'dip', nome: 'Doença inflamatória pélvica', area: 'Infecção sexual e ginecologia', apelidos: 'dip dor pelvica anexite',
    antes: ['Teste de gravidez antes.'], adulto: [e('Em casa', [i('ceftriaxona', '500 mg no músculo, 1 vez'), i('doxiciclina', '100 mg por boca de 12 em 12 horas'), i('metronidazol', '500 mg por boca de 12 em 12 horas')], '14 dias')], adultoAlergia: [e('Internar', [i('clindamicina', '900 mg na veia de 8 em 8 horas'), i('gentamicina', '5 mg/kg na veia, 1 vez ao dia')], '14 dias ao todo')], notas: ['Clindamicina com gentamicina é de conhecimento geral: conferir no serviço.'], veja: [{ rota: '/doencas/doenca-inflamatoria-pelvica', nome: 'DIP' }], refs: ['pcdt-ist-2022'] },
  { id: 'sifilis', nome: 'Sífilis', area: 'Infecção sexual e ginecologia', apelidos: 'vdrl cancro benzetacil',
    adulto: [e('Até 1 ano de doença', [i('benzatina', '2.400.000 UI no músculo')], 'dose única'), e('Mais de 1 ano, ou não se sabe', [i('benzatina', '2.400.000 UI no músculo, 1 vez por semana')], '3 semanas'), e('No sistema nervoso', [i('cristalina', '3 a 4 milhões de UI na veia de 4 em 4 horas')], '14 dias')], adultoAlergia: [e('Até 1 ano de doença', [i('doxiciclina', '100 mg por boca de 12 em 12 horas')], '15 dias'), e('Mais de 1 ano', [i('doxiciclina', '100 mg por boca de 12 em 12 horas')], '30 dias')], criancaNota: 'Sífilis congênita tem protocolo próprio.',
    notas: ['Grávida alérgica: dessensibilizar no hospital. Só a penicilina protege o bebê.'], veja: [{ rota: '/doencas/sifilis', nome: 'Sífilis' }], refs: ['pcdt-ist-2022'] },
  { id: 'mastite', nome: 'Mastite na amamentação', area: 'Infecção sexual e ginecologia', apelidos: 'mama puerperio leite',
    antes: ['Continuar amamentando e esvaziar a mama.'], adulto: [e('Em casa', [i('cefalexina', '500 mg por boca de 6 em 6 horas')], '10 dias'), e('Internada', [i('oxacilina', '2 g na veia de 4 em 4 horas')])], adultoAlergia: [e('Em casa', [CLINDA_VO], '10 dias'), e('Internada', [CLINDA_IV])], veja: [{ rota: '/doencas/mastite', nome: 'Mastite' }], refs: ['hcuftm-mastite-2025', 'huab-mastite-2023'] },
  { id: 'meningite', nome: 'Meningite bacteriana', area: 'Grave ou sem foco', apelidos: 'meningococo rigidez nuca',
    antes: ['Não esperar a punção nem a tomografia para dar a 1ª dose.', 'Dexametasona junto ou logo antes: 10 mg no adulto; 0,15 mg/kg na criança.'],
    adulto: [e('Todos', [i('ceftriaxona', '2 g na veia de 12 em 12 horas'), VANCO], '7 a 14 dias, conforme o germe'), e('Mais de 60 anos ou imunidade baixa: somar', [i('ampicilina', '2 g na veia de 4 em 4 horas')], '21 dias se Listeria')], adultoAlergia: [e('Com infectologista (cobre Listeria também)', [i('meropenem', '2 g na veia de 8 em 8 horas'), VANCO], '7 a 14 dias, conforme o germe')],
    crianca: [p('Mais de 2 meses', [k('ceftriaxona', [100, 100], 2, 2000, VEIA)], '7 a 14 dias, conforme o germe'), p('Suspeita de pneumococo resistente: somar', [k('vancomicina', [60, 60], 4, 1000, VEIA)])], criancaAlergia: [p('Com infectologista', [k('meropenem', [120, 120], 3, 2000, VEIA), k('vancomicina', [60, 60], 4, 1000, VEIA)])],
    notas: [AVISO_CARBA, 'Menos de 2 meses: ampicilina com cefotaxima.', 'Com sonolência ou convulsão: pensar em herpes e somar aciclovir.'], veja: [{ rota: '/plantao/meningite', nome: 'Meningite: conduta e contatos' }], refs: ['gvs-meningites-2024', 'einstein-meningite', 'hcrp-meningite', 'hujb-antimicrobianos-2023'] },
  { id: 'sepse', nome: 'Sepse sem foco definido', area: 'Grave ou sem foco', apelidos: 'choque septico infeccao grave',
    antes: ['Hemoculturas antes, sem atrasar.', 'Com choque ou sepse provável: antibiótico em até 1 hora.'],
    adulto: [e('Da comunidade', [i('cefepima', '2 g na veia de 8 em 8 horas'), METRO], '7 dias, com o foco resolvido'), e('Do hospital, ou muito grave', [MERO, VANCO], '7 dias, com o foco resolvido')], adultoAlergia: [e('Com infectologista', [MERO, VANCO], '7 dias, com o foco resolvido')],
    crianca: [p('Mais de 2 meses', [k('ceftriaxona', [100, 100], 2, 2000, VEIA), k('vancomicina', [60, 60], 4, 1000, VEIA)])], criancaAlergia: [p('Com infectologista', [k('meropenem', [60, 60], 3, 1000, VEIA), k('vancomicina', [60, 60], 4, 1000, VEIA)])],
    notas: [AVISO_CARBA, 'Achou o foco: trocar para o esquema dele. Cultura pronta: estreitar.', 'A 1ª dose é sempre inteira, mesmo com o rim ruim.'], veja: [{ rota: '/plantao/sepse', nome: 'Sepse: 1ª hora' }, { rota: '/crianca', nome: 'Criança pelo peso' }], refs: ['hcuftm-sepse-adulto-2026', 'ufgd-sepse-pediatria-2024'] },
  { id: 'neutropenia', nome: 'Febre na quimioterapia', area: 'Grave ou sem foco', apelidos: 'neutropenia febril cancer',
    antes: ['Antibiótico em até 1 hora.'], adulto: [e('Internado', [i('cefepima', '2 g na veia de 8 em 8 horas')]), e('Ou', [i('piptazo', '4,5 g na veia de 6 em 6 horas')]), e('Em choque', [i('meropenem', '2 g na veia de 8 em 8 horas'), VANCO])], adultoAlergia: [e('Com infectologista', [MERO, VANCO])], criancaNota: 'Criança: hemato-oncologia pediátrica já.', notas: [AVISO_CARBA], veja: [{ rota: '/plantao/neutropenia-febril', nome: 'MASCC e conduta' }], refs: ['einstein-neutropenia-febril-2023', 'ebserh-uftm-neutropenia-2025'] },
]
export const getInfeccao = (id?: string) => infeccoes.find((x) => x.id === id)
