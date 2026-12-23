export const num = (s: string) => (s.trim() === '' ? undefined : Number(s.replace(',', '.')))

/** Para campos que passam de mil (mL, mg, mUI/mL, células): "2.000" e "1.000,5" usam o ponto como milhar.
 * Não usar em peso ou creatinina, onde "1.250" pode ser 1,25. */
export const numMilhar = (s: string) =>
  /^[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(s.trim()) ? num(s.trim().replaceAll('.', '')) : num(s)
