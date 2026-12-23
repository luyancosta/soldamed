// Lê exames de PDF ou foto dentro do aparelho. O arquivo não sai daqui: nem o PDF, nem a imagem, nem o texto.
// As bibliotecas (pdf.js e Tesseract) são pesadas e só baixam quando a pessoa escolhe um arquivo.
// PDF com texto é lido direto, sem risco de trocar número. Foto e PDF escaneado passam por
// reconhecimento de letras, que erra: por isso a tela mostra a imagem e pede conferência.

export type Lido = {
  texto: string
  /** Alguma parte veio de imagem: os números precisam ser conferidos. */
  deImagem: boolean
  /** Números que o reconhecimento leu com pouca certeza. */
  duvidas: string[]
  /** Imagens para conferir (endereços locais, revogar ao limpar). */
  previas: string[]
}
export class ErroLeitura extends Error {}
export const LIMITE_MB = 25
export const LIMITE_PAGINAS = 15

const ehPdf = (f: File) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name)
const ehImagem = (f: File) => f.type.startsWith('image/') || /\.(jpe?g|png|webp|heic|heif|bmp)$/i.test(f.name)

// ---------------------------------------------------------------- PDF com texto

export type PedacoPdf = { texto: string; x: number; y: number; largura: number; altura: number }
/** Junta os pedaços soltos do PDF em linhas, de cima para baixo e da esquerda para a direita. */
export function linhasDoPdf(pedacos: PedacoPdf[]): string {
  const uteis = pedacos.filter((p) => p.texto.trim()).sort((a, b) => b.y - a.y || a.x - b.x)
  const linhas: { y: number; altura: number; itens: PedacoPdf[] }[] = []
  for (const p of uteis) {
    const l = linhas.find((x) => Math.abs(x.y - p.y) <= Math.max(1.5, Math.min(x.altura, p.altura) * 0.45))
    if (l) l.itens.push(p)
    else linhas.push({ y: p.y, altura: p.altura || 8, itens: [p] })
  }
  return linhas
    .sort((a, b) => b.y - a.y)
    .map((l) => {
      let s = '', fim = -Infinity
      for (const p of l.itens.sort((a, b) => a.x - b.x)) {
        const letra = Math.max(1, p.largura / Math.max(1, p.texto.length))
        const vao = p.x - fim
        // Colado é a mesma palavra ("10" + ",2"); vão grande é outra coluna.
        s += !s || vao < letra * 0.25 ? p.texto : vao > letra * 3 ? `   ${p.texto}` : ` ${p.texto}`
        fim = p.x + p.largura
      }
      return s.replace(/\s+$/, '')
    })
    .join('\n')
}

async function lerPdf(f: File, aviso: (t: string) => void, ocr: Reconhecedor): Promise<Lido> {
  const [pdfjs, { default: trabalhador }] = await Promise.all([import('pdfjs-dist/legacy/build/pdf.min.mjs'), import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url')])
  pdfjs.GlobalWorkerOptions.workerSrc = trabalhador
  let doc
  try {
    doc = await pdfjs.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise
  } catch (e) {
    if ((e as Error).name === 'PasswordException') throw new ErroLeitura('Este PDF tem senha. Abra no celular, tire um print e escolha a imagem.')
    throw new ErroLeitura('Não consegui abrir este PDF. O arquivo pode estar incompleto.')
  }
  const saida: Lido = { texto: '', deImagem: false, duvidas: [], previas: [] }
  try {
    if (doc.numPages > LIMITE_PAGINAS) throw new ErroLeitura(`O PDF tem ${doc.numPages} páginas. O limite é ${LIMITE_PAGINAS}: separe as páginas dos exames.`)
    const partes: string[] = []
    for (let n = 1; n <= doc.numPages; n++) {
      aviso(`Lendo a página ${n} de ${doc.numPages}…`)
      const pagina = await doc.getPage(n)
      const conteudo = await pagina.getTextContent()
      const pedacos: PedacoPdf[] = conteudo.items.flatMap((i) => ('str' in i ? [{ texto: i.str, x: i.transform[4], y: i.transform[5], largura: i.width, altura: i.height }] : []))
      const texto = linhasDoPdf(pedacos)
      if (texto.replace(/\s/g, '').length >= 40) { partes.push(texto); continue }
      // Página sem texto: é imagem escaneada.
      const base = pagina.getViewport({ scale: 1 })
      const vista = pagina.getViewport({ scale: Math.min(3, 2000 / base.width) })
      const tela = document.createElement('canvas')
      tela.width = Math.round(vista.width); tela.height = Math.round(vista.height)
      await pagina.render({ canvas: tela, viewport: vista }).promise
      const r = await ocr.ler(tela, (p) => aviso(`Lendo a imagem da página ${n} de ${doc.numPages}… ${p}%`))
      saida.deImagem = true
      partes.push(r.texto); saida.duvidas.push(...r.duvidas); saida.previas.push(await previa(tela))
    }
    saida.texto = partes.join('\n\n')
  } finally {
    void doc.loadingTask.destroy()
  }
  return saida
}

// ---------------------------------------------------------------- foto

const previa = (c: HTMLCanvasElement) => new Promise<string>((ok) => c.toBlob((b) => ok(b ? URL.createObjectURL(b) : ''), 'image/jpeg', 0.85))

/** Acerta sombra e contraste: divide cada ponto pelo claro do papel em volta. */
export function clarear(cinza: Uint8ClampedArray, largura: number, altura: number, bloco = Math.max(16, Math.round(largura / 40))): Uint8ClampedArray {
  const cw = Math.ceil(largura / bloco), ch = Math.ceil(altura / bloco)
  const fundo = new Float32Array(cw * ch)
  const h = new Uint32Array(256)
  for (let by = 0; by < ch; by++) for (let bx = 0; bx < cw; bx++) {
    h.fill(0)
    let n = 0
    for (let y = by * bloco; y < Math.min(altura, (by + 1) * bloco); y += 2) for (let x = bx * bloco; x < Math.min(largura, (bx + 1) * bloco); x += 2) { h[cinza[y * largura + x]]++; n++ }
    // O papel é o tom claro que domina o bloco (percentil 80).
    let soma = 0, v = 255
    while (v > 0 && (soma += h[v]) < n * 0.2) v--
    fundo[by * cw + bx] = Math.max(40, v)
  }
  const saida = new Uint8ClampedArray(cinza.length)
  for (let y = 0; y < altura; y++) {
    const fy = Math.min(ch - 1.001, Math.max(0, y / bloco - 0.5)), y0 = Math.floor(fy), dy = fy - y0, y1 = Math.min(ch - 1, y0 + 1)
    for (let x = 0; x < largura; x++) {
      const fx = Math.min(cw - 1.001, Math.max(0, x / bloco - 0.5)), x0 = Math.floor(fx), dx = fx - x0, x1 = Math.min(cw - 1, x0 + 1)
      const f = (fundo[y0 * cw + x0] * (1 - dx) + fundo[y0 * cw + x1] * dx) * (1 - dy) + (fundo[y1 * cw + x0] * (1 - dx) + fundo[y1 * cw + x1] * dx) * dy
      saida[y * largura + x] = (cinza[y * largura + x] / f) * 245
    }
  }
  return saida
}

function preparar(origem: CanvasImageSource, w: number, h: number): HTMLCanvasElement {
  // Letra pequena precisa de tamanho; celular antigo trava com imagem grande demais.
  const alvo = Math.min(2400, Math.max(1800, w)), escala = Math.min(alvo / w, Math.sqrt(9_000_000 / (w * h)))
  const c = document.createElement('canvas')
  c.width = Math.round(w * escala); c.height = Math.round(h * escala)
  const x = c.getContext('2d', { willReadFrequently: true })!
  x.imageSmoothingQuality = 'high'
  x.drawImage(origem, 0, 0, c.width, c.height)
  const img = x.getImageData(0, 0, c.width, c.height), d = img.data
  const cinza = new Uint8ClampedArray(c.width * c.height)
  for (let i = 0; i < cinza.length; i++) cinza[i] = d[i * 4] * 0.299 + d[i * 4 + 1] * 0.587 + d[i * 4 + 2] * 0.114
  const claro = clarear(cinza, c.width, c.height)
  for (let i = 0; i < claro.length; i++) d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = claro[i]
  x.putImageData(img, 0, 0)
  return c
}

type Reconhecedor = { ler: (c: HTMLCanvasElement, progresso: (p: number) => void) => Promise<{ texto: string; duvidas: string[] }>; fechar: () => Promise<void> }

/** Um só reconhecedor por leva de arquivos; abre na primeira imagem. */
function criarReconhecedor(aviso: (t: string) => void): Reconhecedor {
  type Trabalhador = Awaited<ReturnType<(typeof import('tesseract.js'))['createWorker']>>
  let aberto: Promise<Trabalhador> | null = null
  let progresso: (p: number) => void = () => {}
  const abrir = async () => {
    aviso('Preparando a leitura de imagem (só demora na primeira vez)…')
    const [{ createWorker, PSM }, w, simd, comum, lingua, { simd: temSimd }] = await Promise.all([
      import('tesseract.js'), import('tesseract.js/dist/worker.min.js?url'), import('tesseract.js-core/tesseract-core-simd-lstm.wasm.js?url'), import('tesseract.js-core/tesseract-core-lstm.wasm.js?url'),
      import('@tesseract.js-data/por/4.0.0_best_int/por.traineddata.gz?url'), import('wasm-feature-detect'),
    ])
    const absoluto = (u: string) => new URL(u, document.baseURI).href
    // O Tesseract monta o endereço "pasta/por.traineddata.gz"; com o "?", o resto do nome vira parâmetro e o arquivo do próprio app é usado.
    const criar = createWorker('por', 1, {
      langPath: `${absoluto(lingua.default)}?arquivo=`,
      workerPath: absoluto(w.default), workerBlobURL: false, corePath: absoluto((await temSimd()) ? simd.default : comum.default), cacheMethod: 'none',
      logger: (m) => { if (m.status === 'recognizing text') progresso(Math.round(m.progress * 100)) },
    })
    // Sem isto, uma falha dentro do reconhecedor deixaria a tela esperando para sempre.
    const t = await Promise.race([criar, new Promise<never>((_, nao) => setTimeout(() => nao(new Error('demorou')), 90_000))])
    await t.setParameters({ tessedit_pageseg_mode: PSM.SINGLE_BLOCK, preserve_interword_spaces: '1', user_defined_dpi: '200' })
    return t
  }
  return {
    async ler(c, p) {
      progresso = p
      const t = await (aberto ??= abrir())
      const { data } = await t.recognize(preparar(c, c.width, c.height), { rotateAuto: true }, { text: true, blocks: true })
      const palavras = (data.blocks ?? []).flatMap((b) => b.paragraphs.flatMap((x) => x.lines.flatMap((l) => l.words)))
      return { texto: data.text, duvidas: [...new Set(palavras.filter((x) => /\d/.test(x.text) && x.confidence < 75).map((x) => x.text.trim()))] }
    },
    async fechar() { try { await (await aberto)?.terminate() } catch { /* não chegou a abrir */ } },
  }
}

async function lerFoto(f: File, aviso: (t: string) => void, ocr: Reconhecedor): Promise<Lido> {
  let img: ImageBitmap
  try { img = await createImageBitmap(f, { imageOrientation: 'from-image' }) } catch { throw new ErroLeitura('Não consegui abrir esta imagem. Salve como JPG ou tire um print e escolha de novo.') }
  if (img.width < 300 || img.height < 80) throw new ErroLeitura('A imagem é pequena demais para ler. Tire a foto mais de perto.')
  const c = document.createElement('canvas')
  const e = Math.min(1, Math.sqrt(12_000_000 / (img.width * img.height)))
  c.width = Math.round(img.width * e); c.height = Math.round(img.height * e)
  c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
  img.close()
  const r = await ocr.ler(c, (p) => aviso(`Lendo a foto… ${p}%`))
  return { texto: r.texto, deImagem: true, duvidas: r.duvidas, previas: [await previa(c)] }
}

/** Lê um ou mais arquivos, na ordem escolhida. */
export async function lerArquivos(arquivos: File[], aviso: (t: string) => void): Promise<Lido> {
  const total: Lido = { texto: '', deImagem: false, duvidas: [], previas: [] }
  const ocr = criarReconhecedor(aviso)
  try {
    for (const f of arquivos) {
      if (f.size > LIMITE_MB * 1024 * 1024) throw new ErroLeitura(`"${f.name}" passa de ${LIMITE_MB} MB.`)
      if (!ehPdf(f) && !ehImagem(f)) throw new ErroLeitura(`"${f.name}" não é PDF nem imagem.`)
      const r = ehPdf(f) ? await lerPdf(f, aviso, ocr) : await lerFoto(f, aviso, ocr)
      total.texto += (total.texto ? '\n\n' : '') + r.texto.trim()
      total.deImagem ||= r.deImagem
      total.duvidas.push(...r.duvidas); total.previas.push(...r.previas.filter(Boolean))
    }
  } catch (e) {
    total.previas.forEach((u) => URL.revokeObjectURL(u))
    if (e instanceof ErroLeitura) throw e
    throw new ErroLeitura('Não consegui abrir o leitor. Na primeira vez ele precisa de internet: confira a conexão, recarregue a página e tente de novo.')
  } finally {
    await ocr.fechar()
  }
  if (!total.texto.trim()) throw new ErroLeitura('Não achei texto no arquivo. Tire a foto mais de perto, reta e com luz.')
  return total
}
