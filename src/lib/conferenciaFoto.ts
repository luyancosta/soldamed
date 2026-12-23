// Exame lido de foto: acha os números que podem ter saído errados, antes de a pessoa usar.
// Aqui nada é corrigido no chute. Só se arruma o que não muda valor (unidade, espaço) e se aponta o resto.
import { siglaDe, type Coleta, type Leitura } from './exames'

const NUM = String.raw`\d+(?:[.,]\d+)*`

/** Arruma o que o reconhecimento de letras costuma estragar sem mexer em número. */
export function limparOcr(t: string): string {
  return t
    .split('\n')
    .map((l) =>
      l
        .replace(/[|¦]/g, ' ')
        .replace(/^\s*[^\s\d]{1,2}\s+(?=(?:Paciente|Nome|Pedido|Coleta|Data|M[ée]dico|Conv[êe]nio)\b)/i, '') // sujeira da borda
        .replace(/(\d)\s+9\/d[lL1I]\b/g, '$1 g/dL')
        .replace(/\/m[mM]{1,2}[³?*'"]?(?![\w])/g, '/mm³')
        .replace(/\bm[gq]\/d[1I]\b/g, 'mg/dL')
        .replace(new RegExp(`(${NUM})\\s?t?[aà]\\s?(?=\\d)`, 'g'), '$1 a ')
        .replace(/[ \t]{3,}/g, '   ')
        .trimEnd(),
    )
    .filter((l, i, a) => l.trim() || a[i - 1]?.trim())
    .join('\n')
}

/** Número com letra no meio ("7I1UL"): não dá para saber o valor. */
const EMBOLADO = /(?<![\p{L}\d.,/^])\d+(?:[.,]\d+)?(?![ahxe]\d|mm\d|m\d)[\p{L}]{1,2}\d/u
export function separarIlegiveis(t: string): { texto: string; ilegiveis: string[] } {
  const ilegiveis: string[] = []
  const texto = t.split('\n').filter((l) => {
    if (!EMBOLADO.test(l) || !/\p{L}{3}/u.test(l)) return true
    ilegiveis.push(l.replace(/\s+/g, ' ').trim())
    return false
  }).join('\n')
  return { texto, ilegiveis }
}

const casas = (s: string) => { const m = /[.,](\d+)$/.exec(s); return !m ? 0 : /^\d{1,3}(?:\.\d{3})+$/.test(s) ? 0 : m[1].length }
const RE_FAIXA = new RegExp(`(?:(${NUM})\\s*(?:a|-|–)\\s*(${NUM})|(?:at[ée]|inferior a|menor que|superior a|maior que|<|>)\\s*(${NUM}))\\s*[^\\d]*$`, 'i')

/** Valor com casas decimais diferentes das da referência ao lado: vírgula perdida ou número a mais. */
export function casasEstranhas(t: string): string[] {
  return t.split('\n').flatMap((l) => {
    const f = RE_FAIXA.exec(l)
    if (!f) return []
    const refs = [f[1], f[2], f[3]].filter((x): x is string => Boolean(x))
    const v = new RegExp(`\\p{L}[^\\d]*?(${NUM})`, 'u').exec(l.slice(0, f.index))
    if (!v || new Set(refs.map(casas)).size > 1 || casas(v[1]) === casas(refs[0])) return []
    return [v[1]]
  })
}

const perto = (a: number, b: number, tol: number) => Math.abs(a - b) <= Math.abs(b) * tol

/** Contas que o próprio laudo permite: se não fecham, algum número foi lido errado. */
export function contasQueNaoFecham(c: Coleta): string[] {
  const v = (id: string) => c.valores.find((x) => x.id === id && !x.porcento)?.n
  const saida: string[] = []
  const hb = v('hb'), ht = v('ht'), hm = v('hm'), vcm = v('vcm'), hcm = v('hcm'), chcm = v('chcm'), bt = v('bt'), bd = v('bd'), bi = v('bi')
  if (ht && hm && vcm && !perto(vcm, (ht * 10) / hm, 0.04)) saida.push('Ht, Hm e VCM não combinam entre si')
  if (hb && hm && hcm && !perto(hcm, (hb * 10) / hm, 0.04)) saida.push('Hb, Hm e HCM não combinam entre si')
  if (hb && ht && chcm && !perto(chcm, (hb * 100) / ht, 0.04)) saida.push('Hb, Ht e CHCM não combinam entre si')
  if (hb && ht && !(ht / hb > 2.4 && ht / hb < 3.8)) saida.push('Hb e Ht não combinam entre si')
  if (bt && bd !== undefined && bi !== undefined && Math.abs(bt - bd - bi) > 0.1 + bt * 0.05) saida.push('as bilirrubinas não somam')
  const dif = c.valores.filter((x) => x.porcento && ['bast', 'seg', 'neut', 'linf', 'atip', 'mono', 'eos', 'baso', 'meta', 'mielo'].includes(x.id) && !(x.id === 'neut' && c.valores.some((y) => y.id === 'seg')))
  const soma = dif.reduce((s, x) => s + (x.n ?? 0), 0)
  if (dif.length >= 3 && (soma < 96 || soma > 104)) saida.push(`os leucócitos somam ${Math.round(soma)}%, e não 100%: falta um ou foi lido errado`)
  return saida
}

export type Conferencia = { valores: string[]; contas: string[]; ilegiveis: string[] }
/** Junta tudo: o que olhar primeiro na imagem. */
export function conferirFoto(texto: string, leitura: Leitura, duvidas: string[], ilegiveis: string[]): Conferencia {
  const estranhas = new Set(casasEstranhas(texto))
  const incertas = duvidas.flatMap((d) => [...d.matchAll(new RegExp(NUM, 'g'))].map((m) => m[0]))
  const valores = leitura.coletas.flatMap((c) => c.valores.filter((v) => {
    const n = /\d+(?:[.,]\d+)*/.exec(v.texto)?.[0]
    return n !== undefined && (estranhas.has(n) || incertas.includes(n))
  }).map((v) => `${siglaDe(v.id)} ${v.texto}`))
  return { valores: [...new Set(valores)], contas: [...new Set(leitura.coletas.flatMap(contasQueNaoFecham))], ilegiveis }
}
