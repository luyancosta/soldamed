import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { IconeAlerta, IconeVoltar } from '../components/Icones'
import { organizarTexto } from '../lib/textoMedico'

const EXEMPLO = 'homem 45a com dor no peito ha 2h, irradiando pro braço esquerdo, suor frio, sem falta de ar. hipertenso, fumante, toma losartana 50mg. nega alergias. pa 15x9 fc 98 sat 97% aa. mv+ s/ra, brnf 2t s/s. ecg sem supra. solicito troponina, observação'

/** Escreve do jeito de falar e recebe o texto separado em partes, em termos médicos. Tudo no aparelho. */
export function Texto() {
  const [entrada, setEntrada] = useState('')
  const [porExtenso, setPorExtenso] = useState(true)
  const [editado, setEditado] = useState<string | null>(null)
  const [copiado, setCopiado] = useState(false)
  const r = useMemo(() => organizarTexto(entrada, { porExtenso }), [entrada, porExtenso])
  const saida = editado ?? r.texto
  async function copiar() {
    try { await navigator.clipboard.writeText(saida); setCopiado(true); setTimeout(() => setCopiado(false), 2000) } catch { setCopiado(false) }
  }
  return (
    <>
      <div className="topo">
        <Link to="/" className="voltar" aria-label="Voltar"><IconeVoltar /></Link>
        <h1>Escrever prontuário</h1>
      </div>
      <main className="conteudo">
        <div className="duas-colunas">
          <div className="coluna">
            <label className="cartao" style={{ gap: 8 }}>
              <b>Escreva do seu jeito</b>
              <textarea className="campo" rows={9} value={entrada} placeholder="Ex.: mulher 32 anos, dor para urinar há 3 dias, não tem febre. PA 12x8, abdome flácido…" onChange={(e) => { setEntrada(e.target.value); setEditado(null) }} />
              <small className="texto-2">Para ditar, use o microfone do teclado do celular. Não precisa separar: o app põe cada coisa no lugar. Se preferir, use rótulos como HDA:, EF: e CD:.</small>
            </label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
              <button type="button" className="chip" aria-pressed={porExtenso} onClick={() => { setPorExtenso(!porExtenso); setEditado(null) }}>Siglas por extenso</button>
              {entrada ? <button type="button" className="botao-link" onClick={() => { setEntrada(''); setEditado(null) }}>Limpar</button> : <button type="button" className="botao-link" onClick={() => setEntrada(EXEMPLO)}>Ver um exemplo</button>}
            </div>
            <small className="texto-2">O texto fica só nesta tela: não é salvo nem enviado, e some quando você sai.</small>
          </div>
          <div className="coluna">
            {r.texto ? (
              <>
                <label className="cartao" style={{ gap: 8 }}>
                  <b>Texto para o prontuário (editável)</b>
                  <textarea className="campo" rows={14} value={saida} onChange={(e) => setEditado(e.target.value)} />
                </label>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="button" className="botao botao-primario" style={{ flex: 1 }} onClick={copiar} aria-live="polite">{copiado ? 'Copiado!' : 'Copiar'}</button>
                  {editado !== null ? <button type="button" className="botao botao-discreto" onClick={() => setEditado(null)}>Desfazer edição</button> : null}
                </div>
                {r.faltou.length ? (
                  <div className="aviso aviso-pequi"><IconeAlerta cor="var(--alerta)" /><div><b>Não achei no seu texto:</b> {r.faltou.join(', ')}. O app não preenche: acrescente se avaliou.</div></div>
                ) : null}
                {r.mudancas.length ? (
                  <details className="cartao" style={{ display: 'block' }} open>
                    <summary style={{ fontWeight: 700 }}>O que troquei ({r.mudancas.length})</summary>
                    <ul className="trocas">{r.mudancas.map(([a, b]) => <li key={a + b}><span>{a}</span> → <b>{b}</b></li>)}</ul>
                  </details>
                ) : null}
              </>
            ) : (
              <div className="cartao" style={{ gap: 8 }}>
                <b>O que sai aqui</b>
                <span className="texto-2" style={{ fontSize: 'var(--fs-sm)' }}>Identificação, história, antecedentes, remédios, alergias, exame físico com os sinais vitais, exames, hipótese e conduta. O app só organiza e troca palavras: não acrescenta sintoma, exame nem conduta.</span>
                <Link to="/anamnese" className="botao-link">Prefere perguntas prontas? Anamnese guiada →</Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
