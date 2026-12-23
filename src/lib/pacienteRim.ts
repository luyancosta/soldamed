// Leva a creatinina da tela de exames para a receita, uma vez só.
// Fica em memória e é apagado assim que a receita lê: não sobra dado de um paciente para o próximo.
export type LevaRim = { creatinina: string; idade: string; sexo: '' | 'F' | 'M'; dataExame: string }

let guardado: LevaRim | null = null
export const levarRim = (d: LevaRim) => { guardado = d }
export function pegarRim(): LevaRim | null {
  const d = guardado
  // Depois da montagem da tela: o modo de desenvolvimento do React monta duas vezes.
  if (d) setTimeout(() => { guardado = null }, 0)
  return d
}
