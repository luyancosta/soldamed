import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Fonte } from '../components/Fonte'
import { IconeAlerta, IconeVoltar } from '../components/Icones'
import { num } from '../lib/numero'
import { ckdEpi2021, categoriaTfg } from '../lib/escores'
import { contas, evolucao, FONTES_FAIXAS, lerExames, linhaDaColeta, maisRecente, marca, rotuloColeta, siglaDe, textoPadronizado, type Sexo } from '../lib/exames'
import { levarRim } from '../lib/pacienteRim'
import { conferirFoto, limparOcr, separarIlegiveis } from '../lib/conferenciaFoto'
import { ErroLeitura, lerArquivos, type Lido } from '../lib/lerArquivo'

const EXEMPLO = `Data da coleta: 22/12/2026 06:10
Hemoglobina............: 10,2 g/dL      12,0 a 16,0
Hematócrito............: 31,4 %         36,0 a 46,0
Leucócitos.............: 14.300 /mm³    4.000 a 11.000
Segmentados............: 78 %   11.154 /mm³
Linfócitos.............: 14 %    2.002 /mm³
Plaquetas..............: 412.000 /mm³   150.000 a 450.000
CREATININA
Resultado: 1,62 mg/dL
Valor de referência: 0,50 a 1,10 mg/dL

21/12: Hb 10,9 Ht 33 Leuco 16.100 Cr 1,9 Ur 88 Na 133 K 5,6
EAS 21/12: leucócitos 40/campo, nitrito positivo`

export function Exames() {
  const [texto, setTexto] = useState('')
  const [sexo, setSexo] = useState<'' | Sexo>('')
  const [idade, setIdade] = useState('')
  const [setas, setSetas] = useState(true)
  const [copiado, setCopiado] = useState('')
  const navegar = useNavigate()
  const previas = useRef<string[]>([])
  const soltar = () => { previas.current.forEach((u) => URL.revokeObjectURL(u)); previas.current = [] }
  useEffect(() => soltar, [])

  async function escolher(e: React.ChangeEvent<HTMLInputElement>) {
    const arquivos = [...(e.target.files ?? [])]
    e.target.value = ''
    if (!arquivos.length || lendo) return
    setErro('')
    setLendo('Abrindo o arquivo…')
    try {
      const r = await lerArquivos(arquivos, setLendo)
      soltar()
      previas.current = r.previas
      setLido(r)
      setConferido(!r.deImagem)
      setTexto(r.deImagem ? limparOcr(r.texto) : r.texto)
    } catch (x) {
      setErro(x instanceof ErroLeitura ? x.message : 'Não consegui ler o arquivo.')
    }
    setLendo('')
  }
  function limpar() { soltar(); setLido(null); setConferido(false); setErro(''); setTexto('') }

  // Arquivo: tudo em memória; as imagens somem ao limpar ou sair.
  const [lendo, setLendo] = useState('')
  const [erro, setErro] = useState('')
  const [lido, setLido] = useState<Lido | null>(null)
  const [conferido, setConferido] = useState(false)
  const deImagem = Boolean(lido?.deImagem)
  const travado = deImagem && !conferido
  // Linha com número embolado sai da leitura e vai para a lista de conferir.
  const separado = useMemo(() => (deImagem ? separarIlegiveis(texto) : { texto, ilegiveis: [] }), [texto, deImagem])
  const leitura = useMemo(() => lerExames(separado.texto), [separado])
  const conferencia = useMemo(() => (deImagem ? conferirFoto(separado.texto, leitura, lido?.duvidas ?? [], separado.ilegiveis) : null), [deImagem, separado, leitura, lido])
  const op = { setas, sexo: sexo || undefined }
  const saida = textoPadronizado(leitura, op)
  const linhasEvolucao = useMemo(() => (leitura.coletas.length > 1 ? evolucao(leitura) : []), [leitura])
  const cr = maisRecente(leitura, 'cr')
  const anos = num(idade)
  const tfg = cr && sexo && anos ? ckdEpi2021(cr.valor.n!, anos, sexo) : NaN

  async function copiar(t: string, qual: string) {
    try {
      await navigator.clipboard.writeText(t)
      setCopiado(qual)
      setTimeout(() => setCopiado(''), 2000)
    } catch {
      setCopiado('')
    }
  }

  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Ler exames</h1>
      </div>
      <main className="conteudo">
        <div className="aviso aviso-verde"><IconeAlerta cor="var(--verde)" /><div>Escolha o PDF, tire uma foto do laudo ou cole o texto. O app lê aqui mesmo, no aparelho: nada é salvo nem enviado, e o nome do paciente não entra no texto pronto.</div></div>

        <div className="duas-colunas">
          <div className="coluna">
            <div className="exames-arquivo">
              <label className="botao botao-primario" aria-disabled={Boolean(lendo)}>
                PDF ou foto
                <input type="file" accept="application/pdf,image/*" multiple disabled={Boolean(lendo)} onChange={escolher} />
              </label>
              <label className="botao botao-secundario so-celular" aria-disabled={Boolean(lendo)}>
                Tirar foto
                <input type="file" accept="image/*" capture="environment" disabled={Boolean(lendo)} onChange={escolher} />
              </label>
            </div>
            {lendo ? <div className="aviso aviso-verde" role="status"><span className="girando" aria-hidden="true" /><div>{lendo}</div></div> : null}
            {erro ? <div className="aviso aviso-vermelho" role="alert"><IconeAlerta cor="var(--vermelho-escuro)" /><div>{erro}</div></div> : null}
            {lido?.deImagem ? (
              <section className="cartao" style={{ gap: 10 }} aria-label="Conferir com a imagem">
                <b>Confira com a imagem</b>
                <span style={{ fontSize: 'var(--fs-sm)' }}>A leitura de foto pode trocar número ou perder a vírgula. Compare cada valor antes de usar e corrija no texto abaixo.</span>
                {conferencia && (conferencia.valores.length || conferencia.contas.length || conferencia.ilegiveis.length) ? (
                  <div className="aviso aviso-pequi">
                    <IconeAlerta cor="var(--alerta-icone)" />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {conferencia.valores.length ? <span><b>Olhe primeiro:</b> {conferencia.valores.join(' · ')}</span> : null}
                      {conferencia.contas.length ? <span><b>Contas que não fecham:</b> {conferencia.contas.join('; ')}.</span> : null}
                      {conferencia.ilegiveis.length ? <span><b>Não consegui ler, corrija no texto:</b> {conferencia.ilegiveis.join(' · ')}</span> : null}
                    </div>
                  </div>
                ) : null}
                <div className="exames-previas">{lido.previas.map((u, i) => <a key={u} href={u} target="_blank" rel="noreferrer"><img src={u} alt={`Imagem ${i + 1} do laudo; toque para ampliar`} /></a>)}</div>
                <label className="entrar-aceite"><input type="checkbox" checked={conferido} onChange={(e) => setConferido(e.target.checked)} /><span>Conferi os números com a imagem</span></label>
              </section>
            ) : null}
            <label className="cartao" style={{ gap: 8 }}>
              <b>Texto dos exames</b>
              <textarea className="campo exames-texto" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Ou cole aqui…" aria-label="Texto dos exames" spellCheck={false} />
            </label>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {texto ? <button className="botao botao-discreto" onClick={limpar}>Limpar</button> : <button className="botao botao-secundario" onClick={() => setTexto(EXEMPLO)}>Ver um exemplo</button>}
            </div>
            <div className="cartao" style={{ gap: 10 }}>
              <b>Sexo e idade (opcional)</b>
              <div className="chips" role="group" aria-label="Sexo">
                <button type="button" className="chip" aria-pressed={sexo === 'F'} onClick={() => setSexo(sexo === 'F' ? '' : 'F')}>Feminino</button>
                <button type="button" className="chip" aria-pressed={sexo === 'M'} onClick={() => setSexo(sexo === 'M' ? '' : 'M')}>Masculino</button>
              </div>
              <label>Idade<input className="campo" style={{ marginTop: 4 }} inputMode="numeric" value={idade} onChange={(e) => setIdade(e.target.value)} aria-label="Idade em anos" placeholder="anos" /></label>
              <small className="texto-2">O sexo acerta a marcação de hemoglobina, creatinina e outros. Com a idade, o app também calcula a função renal.</small>
            </div>
          </div>

          <div className="coluna">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
              <h2 className="titulo-secao">Padronizado</h2>
              <button type="button" className="chip" aria-pressed={setas} onClick={() => setSetas(!setas)}>↑↓ nos alterados</button>
            </div>

            {!leitura.coletas.length ? (
              <div className="cartao" style={{ textAlign: 'center', padding: 'var(--e-6) var(--e-5)' }}>
                <span className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>{texto.trim() ? 'Não reconheci nenhum exame neste texto. Confira se o nome do exame veio junto do resultado.' : 'O texto pronto aparece aqui: uma linha por data de coleta, sempre na mesma ordem.'}</span>
              </div>
            ) : (
              <>
                {travado ? <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta-icone)" /><div>Veio de imagem. Marque “Conferi os números com a imagem” para liberar o botão de copiar.</div></div> : null}
                {leitura.coletas.map((c, i) => {
                  const linha = linhaDaColeta(c, leitura.coletas, op)
                  const extras = contas(c)
                  return (
                    <div key={`${c.data}${c.hora}${i}`} className="cartao exames-linha" style={{ gap: 8 }}>
                      <p>{linha.split(' | ').map((t, j) => <span key={j}>{j ? ' | ' : ''}<span className={t.length <= 24 ? 'junto' : undefined}>{t}</span></span>)}</p>
                      {extras.length ? <small className="texto-2">{extras.map((x) => `${x.nome}: ${x.texto}`).join(' · ')}</small> : null}
                      {leitura.coletas.length > 1 ? <button className="botao-link" style={{ alignSelf: 'flex-start' }} disabled={travado} onClick={() => copiar(linha, String(i))}>{copiado === String(i) ? 'Copiado!' : 'Copiar só esta'}</button> : null}
                    </div>
                  )
                })}
                <button className="botao botao-primario" disabled={travado} onClick={() => copiar(saida, 'tudo')} aria-live="polite">{copiado === 'tudo' ? 'Copiado!' : leitura.coletas.length > 1 ? 'Copiar tudo' : 'Copiar'}</button>
              </>
            )}

            {leitura.conferir.length ? (
              <div className="aviso aviso-vermelho" role="alert">
                <IconeAlerta cor="var(--vermelho-escuro)" />
                <div><b>Confira no laudo:</b>
                  <ul style={{ margin: '4px 0 0', paddingLeft: 18 }}>{leitura.conferir.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </div>
            ) : null}
            {leitura.coletas.length && leitura.naoLidas.length ? (
              <details className="cartao" style={{ display: 'block' }} open={leitura.naoLidas.length <= 4}>
                <summary style={{ fontWeight: 700 }}>Ficou de fora: {leitura.naoLidas.length} {leitura.naoLidas.length === 1 ? 'trecho' : 'trechos'}</summary>
                <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 'var(--fs-sm)' }}>{leitura.naoLidas.map((x) => <li key={x}>{x}</li>)}</ul>
                <small className="texto-2">Tem número, mas não reconheci o exame. Se importar, acrescente à mão.</small>
              </details>
            ) : null}

            {linhasEvolucao.length ? (
              <details className="cartao" style={{ display: 'block' }} open>
                <summary style={{ fontWeight: 700 }}>Evolução</summary>
                <div style={{ overflowX: 'auto', marginTop: 8 }}>
                  <table className="exames-tabela">
                    <thead><tr><th scope="col">Exame</th>{leitura.coletas.map((c, i) => <th key={i} scope="col">{rotuloColeta(c, leitura.coletas)}</th>)}</tr></thead>
                    <tbody>
                      {linhasEvolucao.map((l) => (
                        <tr key={l.id}>
                          <th scope="row">{siglaDe(l.id)}</th>
                          {l.valores.map((v, i) => {
                            const m = v ? marca(v, sexo || undefined) : null
                            return <td key={i} className={m ? `ex-${m}` : undefined}>{v ? `${v.texto}${m === 'alto' ? '↑' : m === 'baixo' ? '↓' : ''}` : '–'}</td>
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            ) : null}

            {cr ? (
              <div className="cartao" style={{ gap: 8 }}>
                <b>Função renal</b>
                <span style={{ fontSize: 'var(--fs-sm)' }}>
                  Creatinina {cr.valor.texto} ({rotuloColeta(cr.coleta, leitura.coletas)}).{' '}
                  {Number.isFinite(tfg) ? <>TFG <b>{Math.round(tfg)}</b> mL/min/1,73 m² (CKD-EPI 2021): {categoriaTfg(tfg)}.</> : 'Informe sexo e idade (adulto) para calcular a TFG.'}
                </span>
                <button className="botao botao-secundario" disabled={travado} onClick={() => { levarRim({ creatinina: cr.valor.texto.replace(/[<>]/, ''), idade, sexo, dataExame: rotuloColeta(cr.coleta, leitura.coletas) }); navegar('/prescricao') }}>Ajustar a receita por esta creatinina</button>
                <Fonte id="sbn-tfg-2024" />
              </div>
            ) : null}

            <details className="cartao" style={{ display: 'block', fontSize: 'var(--fs-sm)' }}>
              <summary style={{ fontWeight: 700 }}>Como o app marca ↑ e ↓</summary>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8, lineHeight: 1.45 }}>
                <span>Vale primeiro a faixa que veio no próprio laudo. Sem ela, o app usa faixas de adulto: hemograma da Pesquisa Nacional de Saúde e bioquímica de um hospital universitário. Sódio, potássio e magnésio seguem os cortes dos protocolos do app.</span>
                <span>Sem marcação: PCR, troponina, lactato, D-dímero, CK, DHL, fosfatase alcalina, TSH, coagulação e outros que mudam muito de um laboratório para outro. Eles só ganham seta se o laudo trouxer a faixa.</span>
                <span>Leucócitos: a pesquisa brasileira achou limite de baixo perto de 2.600 a 2.800; muitos laboratórios usam 4.000. Não vale para criança nem gestante.</span>
                {FONTES_FAIXAS.map((f) => <Fonte key={f} id={f} />)}
              </div>
            </details>
          </div>
        </div>
      </main>
    </>
  )
}
