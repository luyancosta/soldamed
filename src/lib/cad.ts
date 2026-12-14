// Cálculos do tratamento inicial da CAD em adultos, conforme a Diretriz da SBD (ref. "sbd-cad").
// Somente aritmética sobre as recomendações; a decisão é sempre do médico.

export type EntradaCad = {
  pesoKg: number
  potassio?: number // mEq/L
  glicemia?: number // mg/dL
  ph?: number
}

export type PassoCad = { titulo: string; texto: string; nivel: 'ok' | 'atencao' | 'bloqueio' }

const arred = (n: number, casas = 1) => (Math.round(n * 10 ** casas) / 10 ** casas).toLocaleString('pt-BR')

export function calcularCad(e: EntradaCad): PassoCad[] {
  const passos: PassoCad[] = []
  const peso = e.pesoKg
  if (!(peso > 0)) return passos

  passos.push({
    titulo: 'Hidratação (1ª hora)',
    texto: `SF 0,9% 15–20 mL/kg = ${arred(peso * 15, 0)}–${arred(peso * 20, 0)} mL na 1ª hora (sem disfunção cardíaca ou renal). Depois, ajustar conforme eletrólitos e diurese; solução balanceada deve ser considerada.`,
    nivel: 'ok',
  })

  if (e.potassio === undefined || Number.isNaN(e.potassio)) {
    passos.push({ titulo: 'Potássio', texto: 'Dosar o potássio ANTES de iniciar a insulina.', nivel: 'atencao' })
  } else if (e.potassio < 3.3) {
    passos.push({
      titulo: 'Potássio < 3,3 mEq/L',
      texto: 'Repor potássio e ADIAR a insulina até K ≥ 3,3 mEq/L.',
      nivel: 'bloqueio',
    })
  } else {
    passos.push({
      titulo: 'Insulina',
      texto: `Insulina regular IV contínua 0,1 U/kg/h = ${arred(peso * 0.1)} U/h, sem bolus. Alvo: queda da glicemia de 50–70 mg/dL por hora.`,
      nivel: 'ok',
    })
    passos.push(
      e.potassio < 5.2
        ? {
            titulo: 'Potássio 3,3–5,2 mEq/L',
            texto: 'Com diurese adequada: KCl 10–30 mEq/h para manter K entre 4 e 5 mEq/L.',
            nivel: 'atencao',
          }
        : { titulo: 'Potássio ≥ 5,2 mEq/L', texto: 'Não repor agora; dosar de novo durante o tratamento.', nivel: 'ok' },
    )
  }

  if (e.glicemia !== undefined && !Number.isNaN(e.glicemia) && e.glicemia <= 250) {
    passos.push({
      titulo: 'Glicemia ≤ 250 mg/dL',
      texto: `Iniciar SG 5% junto com a insulina e reduzir para 0,02–0,05 U/kg/h = ${arred(peso * 0.02)}–${arred(peso * 0.05)} U/h. Não interromper a insulina.`,
      nivel: 'atencao',
    })
  }

  if (e.ph !== undefined && !Number.isNaN(e.ph)) {
    passos.push(
      e.ph < 6.9
        ? { titulo: 'pH < 6,9', texto: 'Bicarbonato pode ser considerado: 50–100 mmol diluídos em 200–400 mL de solução isotônica.', nivel: 'atencao' }
        : { titulo: 'Bicarbonato', texto: 'Não indicado de rotina (só se pH < 6,9).', nivel: 'ok' },
    )
  }
  return passos
}
