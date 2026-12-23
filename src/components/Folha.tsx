import { useState } from 'react'

/** O texto como sai no papel: título centralizado, letra 12 e uma folha por via. Só aparece na impressão. */
export function Folha({ texto, vias = 1 }: { texto: string; vias?: number }) {
  const [titulo, ...resto] = texto.split('\n\n')
  return (
    <>
      {Array.from({ length: vias }, (_, i) => (
        <article key={i} className="folha so-impressao">
          <h2>{titulo}</h2>
          {resto.map((p, j) => <p key={j} className={p.startsWith('___') ? 'folha-assina' : undefined}>{p}</p>)}
          {vias > 1 ? <footer>{i === 0 ? '1ª via: prontuário' : '2ª via: paciente'}</footer> : null}
        </article>
      ))}
    </>
  )
}

/** Copiar e imprimir, com o aviso de "copiado". */
export function CopiarImprimir({ texto, onLimpar, imprimir = true, travado = false }: { texto: string; onLimpar?: () => void; imprimir?: boolean; travado?: boolean }) {
  const [copiado, setCopiado] = useState(false)
  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 2000)
    } catch {
      setCopiado(false)
    }
  }
  return (
    <div className="editor-barra nao-imprimir">
      {onLimpar ? <button type="button" className="botao botao-secundario" onClick={onLimpar}>Limpar</button> : null}
      <button type="button" className={`botao ${imprimir ? 'botao-secundario' : 'botao-primario'}`} onClick={copiar} disabled={travado} aria-live="polite">{copiado ? 'Copiado!' : 'Copiar texto'}</button>
      {imprimir ? <button type="button" className="botao botao-primario" onClick={() => window.print()} disabled={travado}>Imprimir</button> : null}
    </div>
  )
}
