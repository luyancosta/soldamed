// Tabelas de consulta rápida: calendário vacinal da criança e da gestante, rotina do pré-natal.
// Mudam com frequência: cada bloco aponta para a referência e a data em que foi conferido.

export type LinhaVacina = { idade: string; vacinas: string[] }

/** Criança (0–9 anos), Calendário Nacional 2026 (ref. "pni-2026"). */
export const VACINAS_CRIANCA: LinhaVacina[] = [
  { idade: 'Ao nascer', vacinas: ['BCG (dose única)', 'Hepatite B (dose única)'] },
  { idade: '2 meses', vacinas: ['Penta (1ª)', 'VIP (1ª)', 'Rotavírus (1ª)', 'Pneumocócica: VPC20 (1ª)'] },
  { idade: '3 meses', vacinas: ['Meningocócica C (1ª)'] },
  { idade: '4 meses', vacinas: ['Penta (2ª)', 'VIP (2ª)', 'Rotavírus (2ª)', 'Pneumocócica: VPC10 (2ª), na transição'] },
  { idade: '5 meses', vacinas: ['Meningocócica C (2ª)'] },
  { idade: '6 meses', vacinas: ['Penta (3ª)', 'VIP (3ª)', 'Influenza (1ª vez: 2 doses com 30 dias)', 'Covid-19 (1ª)'] },
  { idade: '7 meses', vacinas: ['Covid-19 (2ª)'] },
  { idade: '9 meses', vacinas: ['Covid-19 (3ª, Comirnaty)', 'Febre amarela (1ª)'] },
  { idade: '12 meses', vacinas: ['Pneumocócica: VPC20 (reforço)', 'Meningocócica ACWY (reforço)', 'Tríplice viral (1ª)'] },
  { idade: '15 meses', vacinas: ['DTP (1º reforço)', 'VIP (1º reforço)', 'Tríplice viral (2ª)', 'Varicela (1ª)', 'Hepatite A (dose única)'] },
  { idade: '4 anos', vacinas: ['DTP (2º reforço)', 'VIP (2º reforço)', 'Varicela (2ª)', 'Febre amarela (reforço)'] },
  { idade: '9 anos', vacinas: ['HPV4 (dose única, de 9 a 14 anos)'] },
]

export const NOTAS_VACINA_CRIANCA = [
  'Rotavírus tem idade máxima: 1ª dose até 11 meses e 29 dias.',
  'Influenza anual dos 6 meses aos 5 anos, 11 meses e 29 dias.',
  'A partir de 7 anos, reforços de difteria e tétano com dT a cada 10 anos.',
  'Pneumocócica em transição da VPC10 para a VPC20: seguir o imunizante disponível na sala de vacina.',
]

/** Gestante (ref. "caderneta-gestante-2026"). */
export const VACINAS_GESTANTE: LinhaVacina[] = [
  { idade: 'Qualquer fase', vacinas: ['Hepatite B: iniciar ou completar 3 doses se incompleto', 'Influenza: 1 dose por temporada', 'Covid-19: 1 dose em cada gestação (6 meses após a última dose)'] },
  { idade: 'A partir de 20 semanas', vacinas: ['dTpa: em toda gestação, mesmo se já tomada antes'] },
  { idade: 'A partir de 28 semanas', vacinas: ['VSR: dose única em cada gestação'] },
]

export type BlocoPrenatal = { momento: string; itens: string[] }

/** Exames do pré-natal de risco habitual (ref. "caderneta-gestante-2026"). */
export const PRENATAL: BlocoPrenatal[] = [
  {
    momento: '1ª consulta / 1º trimestre',
    itens: [
      'Hemograma',
      'Tipagem ABO e Rh (Coombs indireto se Rh negativo)',
      'Eletroforese de hemoglobina',
      'Glicemia de jejum (TOTG 75 g se já passou de 24 semanas)',
      'Testes rápidos ou sorologias: sífilis, HIV, hepatite B, hepatite C',
      'HTLV',
      'Toxoplasmose IgG e IgM',
      'Urina tipo I e urocultura com antibiograma',
      'USG obstétrica, idealmente entre 7 e 12 semanas',
      'Chagas (se suspeita) e malária (área endêmica)',
    ],
  },
  {
    momento: '2º trimestre',
    itens: ['TOTG 75 g, preferencialmente entre 24 e 28 semanas', 'Coombs indireto se Rh negativo', 'Toxoplasmose se IgG não reagente'],
  },
  {
    momento: '3º trimestre',
    itens: ['Hemograma', 'Glicemia de jejum', 'Coombs indireto se Rh negativo', 'Sífilis e HIV', 'Toxoplasmose se IgG não reagente', 'Urina tipo I e urocultura'],
  },
]

export const CONSULTAS_PRENATAL = 'Mínimo de 7 consultas, alternando médico(a) e enfermeiro(a): mensais até 28 semanas, quinzenais de 28 a 36 e semanais de 37 a 42. No puerpério, pelo menos 2 consultas (1ª semana e por volta de 30 dias).'
