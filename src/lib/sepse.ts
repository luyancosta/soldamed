// Critérios do ILAS (Roteiro de implementação, 5ª ed.), ref. "ilas-sepse-2019".

export const CRITERIOS_SRIS = [
  'Temperatura > 37,8 °C ou < 35 °C',
  'FC > 90 bpm',
  'FR > 20 irpm',
  'Leucócitos > 12.000 ou < 4.000/mm³, ou > 10% de formas jovens',
]

export const DISFUNCOES_ORGANICAS = [
  'PAS ≤ 90 mmHg, PAM < 65 mmHg ou queda de PA > 40 mmHg',
  'PaO₂/FiO₂ < 300 ou O₂ para manter SpO₂ > 90%',
  'Rebaixamento do nível de consciência',
  'Creatinina > 2,0 mg/dL ou diurese < 0,5 mL/kg/h nas últimas 2 h',
  'Bilirrubina > 2 mg/dL',
  'Plaquetas < 100.000/mm³',
  'Lactato acima do valor de referência',
  'Coagulopatia: INR > 1,5 ou TTPA > 60 s',
]

export const PACOTE_1H = [
  'Coletar lactato',
  'Coletar hemoculturas ANTES do antimicrobiano',
  'Antimicrobiano de amplo espectro EV na 1ª hora',
  'Cristaloide 30 mL/kg se hipotensão ou lactato > 2× o valor de referência',
  'Vasopressor se hipotensão persistir após volume (meta PAM ≥ 65 mmHg)',
  'Nova coleta de lactato em 2–4 h se hiperlactatemia',
]

export type AvaliacaoSepse = { titulo: string; texto: string; nivel: 'baixo' | 'intermediario' | 'alto' }

export function avaliarSepse(nSris: number, nDisfuncoes: number, suspeitaInfeccao: boolean): AvaliacaoSepse {
  if (!suspeitaInfeccao)
    return { titulo: 'Sem foco infeccioso suspeito', texto: 'O protocolo de sepse vale quando há suspeita de infecção.', nivel: 'baixo' }
  if (nDisfuncoes > 0)
    return { titulo: 'Sepse provável', texto: 'Infecção suspeita + disfunção orgânica: abrir protocolo e iniciar pacote de 1 hora.', nivel: 'alto' }
  if (nSris >= 2)
    return {
      titulo: 'Triagem positiva (SRIS)',
      texto: 'Coletar exames para buscar disfunção orgânica. Com fatores de risco (idoso, imunossupressão, comorbidade grave), tratar como sepse provável.',
      nivel: 'intermediario',
    }
  return { titulo: 'Triagem negativa', texto: 'Reavaliar se o quadro mudar.', nivel: 'baixo' }
}
