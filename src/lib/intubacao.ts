// Sequência rápida de intubação. Fontes: HU-UFGD/Ebserh (pediatria, 2024), Manual MSD (medicamentos para a intubação),
// Secretaria da Saúde do Paraná (2021). As concentrações são as das ampolas brasileiras.

export type Linha = { nome: string; dose: string; mg: [number, number]; ml: [number, number]; apresentacao: string; nota?: string }
export const SITUACOES_IOT = ['Pressão boa', 'Choque ou pressão baixa', 'Asma ou DPOC grave', 'Trauma de crânio ou pressão alta no crânio', 'Convulsão que não para']

type Def = { nome: string; conc: number; apresentacao: string }
const D = {
  fentanil: { nome: 'Fentanil', conc: 0.05, apresentacao: '50 mcg/mL' },
  etomidato: { nome: 'Etomidato', conc: 2, apresentacao: '2 mg/mL' },
  cetamina: { nome: 'Cetamina', conc: 50, apresentacao: '50 mg/mL' },
  propofol: { nome: 'Propofol', conc: 10, apresentacao: '10 mg/mL' },
  midazolam: { nome: 'Midazolam', conc: 5, apresentacao: '5 mg/mL' },
  succinilcolina: { nome: 'Succinilcolina', conc: 10, apresentacao: 'pó diluído para 10 mg/mL (100 mg em 10 mL, ou 500 mg em 50 mL)' },
  rocuronio: { nome: 'Rocurônio', conc: 10, apresentacao: '10 mg/mL' },
} satisfies Record<string, Def>

const arred = (n: number) => (n < 1 ? Math.round(n * 100) / 100 : Math.round(n * 10) / 10)
function linha(d: Def, faixa: [number, number], peso: number, nota?: string, teto = Infinity): Linha {
  const mg = faixa.map((k) => Math.min(teto, k * peso)) as [number, number]
  const mcg = d === D.fentanil
  const f = (k: number) => String(mcg ? k * 1000 : k).replace('.', ',')
  return {
    nome: d.nome,
    dose: `${f(faixa[0])}${faixa[0] !== faixa[1] ? ` a ${f(faixa[1])}` : ''} ${mcg ? 'mcg/kg' : 'mg/kg'}`,
    mg: mg.map((x) => arred(mcg ? x * 1000 : x)) as [number, number],
    ml: mg.map((x) => arred(x / d.conc)) as [number, number],
    apresentacao: d.apresentacao,
    nota,
  }
}

/** Doses por peso. idade: 'bebe' (menos de 1 ano), 'crianca' ou 'adulto'. */
export function dosesIntubacao(pesoKg: number | undefined, situacao: number, idade: 'bebe' | 'crianca' | 'adulto') {
  if (pesoKg === undefined || !(pesoKg >= 2 && pesoKg <= 250)) return null
  const p = pesoKg
  const eto = (choque = false) => linha(D.etomidato, choque ? [0.15, 0.15] : [0.3, 0.3], p, choque ? 'Metade da dose.' : 'Mexe pouco na pressão. Evitar em insuficiência adrenal.', 60)
  const cet = (choque = false) => linha(D.cetamina, choque ? [0.5, 1] : [1, 2], p, choque ? 'Metade da dose. Pode baixar a pressão em quem está esgotado.' : 'Abre o brônquio e segura a pressão. Fazer em 1 minuto.', 200)
  const pro = (nota: string) => linha(D.propofol, idade === 'adulto' ? [1.5, 2] : [1, 3], p, nota, 200)
  const mid = linha(D.midazolam, [0.1, 0.2], p, 'Demora mais e baixa a pressão. Só se não tiver outro.', 15)
  const sedativos = [
    [eto(), cet(), pro('Baixa a pressão. Idoso: metade da dose.'), mid],
    [cet(true), eto(true)],
    [cet(), pro('Abre o brônquio, mas baixa a pressão.')],
    [eto(), cet(), pro('Só com pressão alta. Pressão baixa piora o cérebro.')],
    [pro('Também trata a convulsão. Baixa a pressão.'), mid],
  ][situacao] ?? []
  const sux = idade === 'bebe' ? 2 : 1.5
  return {
    pre: situacao === 0 || situacao === 3 ? linha(D.fentanil, [0.001, 0.003], p, 'Opcional, 3 minutos antes, devagar. Não fazer com pressão baixa.', 0.25) : null,
    sedativos,
    bloqueadores: [
      linha(D.rocuronio, [1.2, 1.2], p, `Age em 60 segundos, dura 30 a 60 minutos ou mais.${situacao === 4 ? ' Esconde a convulsão: pedir eletroencefalograma.' : ''}`),
      linha(D.succinilcolina, [sux, sux], p, 'Age em 30 a 60 segundos, dura 3 a 5 minutos.', 200),
    ],
  }
}

export const SEM_SUCCINILCOLINA = ['Potássio alto ou rim parado', 'Queimadura, esmagamento ou trauma grande há mais de 1 ou 2 dias', 'Lesão da medula, AVC com paralisia antiga ou acamado há muito tempo', 'Doença do músculo ou do nervo (distrofia, ELA, Guillain-Barré)', 'Hipertermia maligna, dele ou da família', 'Olho perfurado']

/** Tubo sem balonete e quanto entra pela boca, por idade em anos (tabela do HU-UFGD). Com balonete: 0,5 menor. */
export function tuboCrianca(anos: number | undefined) {
  if (anos === undefined || !(anos >= 0 && anos <= 16)) return null
  const t: [number, string, string][] = [[0.25, '3,0 a 3,5', '9 a 10'], [0.75, '3,5 a 4,0', '11 a 12'], [1.5, '4,0 a 4,5', '12 a 13'], [4, '4,5 a 5,0', '12 a 14'], [6, '5,0 a 5,5', '14 a 16'], [8, '5,5 a 6,0', '16 a 18'], [11, '6,0 a 6,5', '17 a 19'], [14, '6,0 a 7,0', '18 a 21'], [99, '7,0 a 7,5', '20 a 22']]
  const l = t.find(([ate]) => anos < ate)!
  return { tubo: l[1], cm: l[2] }
}

/** Peso previsto pela altura (ARDSNet) e volume corrente de 6 a 8 mL/kg. */
export function volumeCorrente(alturaCm: number | undefined, sexo: 'F' | 'M') {
  if (alturaCm === undefined || !(alturaCm >= 140 && alturaCm <= 220)) return null
  const peso = (sexo === 'M' ? 50 : 45.5) + 0.91 * (alturaCm - 152.4)
  return { peso: Math.round(peso), ml: [Math.round(6 * peso), Math.round(8 * peso)] as const }
}
