// Parada cardíaca guiada. Fontes: AHA 2025 (destaques em português, algoritmo pediátrico) e Portal Afya (ACLS e SAVP 2025).
// A lógica recebe a hora e a lista do que já foi feito; não guarda nada do paciente.

export const CICLO_S = 120
/** Adrenalina a cada 3 a 5 minutos. */
export const ADRENALINA_S = { min: 180, max: 300 }

export type TipoEvento = 'chocavel' | 'nao-chocavel' | 'choque' | 'adrenalina' | 'antiarritmico' | 'acesso' | 'via-aerea' | 'pulso' | 'parou-de-novo' | 'encerrada'
export type Evento = { t: number; tipo: TipoEvento }
export type Parada = { inicio: number; eventos: Evento[] }

const ultimo = (p: Parada, ...tipos: TipoEvento[]) => [...p.eventos].reverse().find((e) => tipos.includes(e.tipo))
export const contar = (p: Parada, tipo: TipoEvento) => p.eventos.filter((e) => e.tipo === tipo).length

export function lerParada(p: Parada, agora: number) {
  const fase = ultimo(p, 'pulso', 'parou-de-novo', 'encerrada')
  const situacao = fase?.tipo === 'pulso' ? ('pulso' as const) : fase?.tipo === 'encerrada' ? ('encerrada' as const) : ('rcp' as const)
  const desde = fase?.tipo === 'parou-de-novo' ? fase.t : p.inicio
  const r = ultimo(p, 'chocavel', 'nao-chocavel')
  const ritmo = r && r.t >= desde ? r : undefined
  const choque = ultimo(p, 'choque')
  const chocar = ritmo?.tipo === 'chocavel' && !(choque && choque.t >= ritmo.t)
  const inicioCiclo = Math.max(desde, ritmo?.t ?? 0, choque?.t ?? 0)
  const adrenalina = ultimo(p, 'adrenalina')
  const seg = (t: number) => Math.max(0, Math.floor((agora - t) / 1000))
  return {
    situacao,
    ritmo: ritmo?.tipo as 'chocavel' | 'nao-chocavel' | undefined,
    chocar,
    total: seg(p.inicio),
    ciclo: seg(inicioCiclo),
    choques: contar(p, 'choque'),
    adrenalinas: contar(p, 'adrenalina'),
    desdeAdrenalina: adrenalina ? seg(adrenalina.t) : undefined,
    antiarritmicos: contar(p, 'antiarritmico'),
    desdeAntiarritmico: ultimo(p, 'antiarritmico') ? seg(ultimo(p, 'antiarritmico')!.t) : undefined,
  }
}

export type Passo = 'ver-ritmo' | 'chocar' | 'conferir' | 'preparar' | 'comprimir' | 'adrenalina' | 'antiarritmico' | 'acesso' | 'via-aerea'

/** O que fazer agora, do mais urgente para o menos. */
export function proximosPassos(p: Parada, agora: number, crianca = false): Passo[] {
  const e = lerParada(p, agora)
  if (e.situacao !== 'rcp') return []
  const s: Passo[] = []
  if (!e.ritmo) s.push('ver-ritmo')
  else if (e.chocar) s.push('chocar')
  else if (e.ciclo >= CICLO_S) s.push('conferir')
  else s.push('comprimir')
  const adrLivre = e.desdeAdrenalina === undefined || e.desdeAdrenalina >= ADRENALINA_S.min
  if (adrLivre && !e.chocar && (e.ritmo === 'nao-chocavel' || (e.ritmo === 'chocavel' && e.choques >= 2))) s.push('adrenalina')
  const maxAnti = crianca ? 3 : 2
  if (e.ritmo === 'chocavel' && !e.chocar && e.choques >= 3 + e.antiarritmicos && e.antiarritmicos < maxAnti && (e.desdeAntiarritmico === undefined || e.desdeAntiarritmico >= ADRENALINA_S.min)) s.push('antiarritmico')
  if (e.ritmo && !e.chocar && e.ciclo >= CICLO_S - 15 && e.ciclo < CICLO_S) s.push('preparar')
  if (e.ritmo && contar(p, 'acesso') === 0) s.push('acesso')
  if (e.total >= 240 && contar(p, 'via-aerea') === 0) s.push('via-aerea')
  return s
}

/** Carga do próximo choque, em joules. Adulto: 200 J no bifásico. Criança: 2, depois 4, depois 4 a 10 J/kg, até a dose do adulto. */
export function cargaChoque(choquesDados: number, pesoKg?: number): [number, number] {
  if (pesoKg === undefined) return [200, 200]
  const j = (k: number) => Math.min(200, Math.round(k * pesoKg))
  if (choquesDados === 0) return [j(2), j(2)]
  if (choquesDados === 1) return [j(4), j(4)]
  return [j(4), j(10)]
}

const r1 = (n: number) => Math.round(n * 10) / 10
const r2 = (n: number) => Math.round(n * 100) / 100

/** Doses da criança na parada. Adrenalina 1 mL + 9 mL de soro = 0,1 mg/mL. */
export function dosesParadaCrianca(pesoKg: number | undefined) {
  if (pesoKg === undefined || !(pesoKg >= 2 && pesoKg <= 60)) return null
  const adrMg = Math.min(1, 0.01 * pesoKg)
  const amio1 = Math.min(300, 5 * pesoKg)
  const amio2 = Math.min(150, 5 * pesoKg)
  return {
    adrenalina: { mg: r2(adrMg), ml: r1(adrMg * 10) },
    amiodarona: { mg: Math.round(amio1), ml: r1(amio1 / 50) },
    amiodaronaSeguinte: { mg: Math.round(amio2), ml: r1(amio2 / 50) },
    lidocaina: { mg: Math.round(pesoKg), ml: r1(pesoKg / 20) },
    soro: [Math.round(10 * pesoKg), Math.round(20 * pesoKg)] as const,
  }
}

export const relogio = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export const CAUSAS_PARADA: [string, string][] = [
  ['Hipovolemia', 'Soro rápido. Sangrando: sangue e cirurgião.'],
  ['Hipóxia', 'Oxigênio a 100%. Conferir se o tórax sobe e se o tubo está no lugar.'],
  ['Acidose (H+)', 'Ventilar bem. Bicarbonato só se já era grave antes, com potássio alto ou intoxicação por tricíclico.'],
  ['Potássio alto ou baixo', 'Alto (rim, diálise): gluconato de cálcio a 10%, 30 mL, e bicarbonato 1 mEq/kg. Baixo: potássio e magnésio.'],
  ['Hipotermia', 'Aquecer. Não encerrar com o corpo frio.'],
  ['Pneumotórax hipertensivo', 'Um lado sem ar e difícil de ventilar: agulha ou corte no 5º espaço, depois dreno.'],
  ['Tamponamento', 'Ver no ultrassom, na checagem do ritmo. Puncionar.'],
  ['Toxinas', 'Opioide: naloxona e ventilar. Tricíclico: bicarbonato. Anestésico local: emulsão lipídica.'],
  ['Embolia pulmonar', 'Suspeita forte: alteplase 50 mg em bolus e manter a RCP por mais 60 a 90 minutos.'],
  ['Infarto', 'Voltou o pulso: eletrocardiograma e cateterismo.'],
]

export const POS_PARADA = [
  'Pressão: média de 65 mmHg ou mais. Soro e noradrenalina.',
  'Oxigênio: saturação de 90 a 98%. Baixar os 100% assim que der.',
  'Ventilação: PaCO2 de 35 a 45 mmHg. Cerca de 10 por minuto, sem hiperventilar.',
  'Eletrocardiograma já. Supra, ou choque de causa cardíaca: cateterismo.',
  'Não obedece a ordens: manter a temperatura entre 32 e 37,5 °C por 36 horas ou mais. Nunca deixar ter febre.',
  'Glicose entre 70 e 180 mg/dL.',
  'Eletroencefalograma em quem não acorda. Tratar convulsão.',
  'Tomografia, ultrassom do coração e exames para achar a causa.',
  'Prognóstico neurológico só depois de 72 horas, juntando vários exames.',
]
