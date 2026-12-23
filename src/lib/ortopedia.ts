// Ortopedia e olhos no plantão. Fontes: regras de Ottawa (Manual MSD, 2025; WikEM), Manual MSD (fraturas, luxação,
// síndrome compartimental, olho), Ministério da Saúde (fratura do fêmur no idoso, 2018), HC-UFMG (glaucoma agudo, 2017).
import { anestesicoLocal } from './trauma'

/** Regras de Ottawa: qualquer item marcado indica radiografia. Só para trauma agudo, a partir de 2 anos. */
export const OTTAWA = [
  { nome: 'Tornozelo', itens: ['Dói ao apertar a ponta ou os 6 cm finais, atrás, do osso de fora (maléolo lateral)', 'Dói ao apertar a ponta ou os 6 cm finais, atrás, do osso de dentro (maléolo medial)', 'Não consegue dar 4 passos, nem na hora nem agora'] },
  { nome: 'Meio do pé', itens: ['Dói ao apertar o navicular (osso de dentro, na frente do tornozelo)', 'Dói ao apertar a base do 5º metatarso (osso de fora, no meio do pé)', 'Não consegue dar 4 passos, nem na hora nem agora'] },
  { nome: 'Joelho', itens: ['55 anos ou mais', 'Dói só ao apertar a patela', 'Dói ao apertar a cabeça da fíbula (fora, abaixo do joelho)', 'Não dobra o joelho até 90 graus', 'Não consegue dar 4 passos, nem na hora nem agora'] },
] as const
/** Situações em que a regra não serve: decidir pelo exame. */
export const OTTAWA_EXCECOES = ['Menos de 2 anos', 'Bêbado, confuso ou com outra dor muito forte', 'Perna sem sensibilidade (neuropatia)', 'Osso torto, ferida aberta ou pé frio']
export const raioXOttawa = (itens: number, excecoes: number) => (excecoes > 0 ? ('fora' as const) : itens > 0 ? ('sim' as const) : ('nao' as const))

/** Lidocaína a 1% dentro do ombro: 10 a 20 mL, sem passar do máximo por peso. */
export function lidocainaOmbro(pesoKg: number | undefined) {
  const a = anestesicoLocal(pesoKg)
  if (!a || pesoKg! < 30) return null
  const max = Math.floor(Math.min(20, a.lidoSem.ml1))
  return { min: Math.min(10, max), max }
}

export const COMPARTIMENTAL = ['Dor muito maior que a lesão, que o remédio não alivia', 'Dor piora ao esticar os dedos', 'Membro duro e tenso', 'Formigamento, dormência ou não mexe', 'Pálido, frio ou sem pulso (sinal tardio)']

/** Manitol a 20% na crise de glaucoma: 1 a 2 g/kg (5 a 10 mL/kg), até 500 mL. */
export function manitolGlaucoma(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 30 && pesoKg <= 200)) return null
  return [Math.round(Math.min(5 * pesoKg, 500)), Math.round(Math.min(10 * pesoKg, 500))] as const
}

export const OLHO_ALERTA = ['Dor forte, não só areia', 'Visão pior que antes', 'A luz dói de verdade', 'Pupila diferente da outra ou parada', 'Usa lente de contato', 'Bateu, furou ou caiu produto', 'Vômito, dor de cabeça ou halos nas luzes', 'Recém-nascido']
