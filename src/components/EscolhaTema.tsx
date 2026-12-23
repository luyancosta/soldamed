import { useState } from 'react'
import { guardarTema, lerTema, TEMAS, type Tema } from '../lib/tema'

export function EscolhaTema() {
  const [tema, setTema] = useState<Tema>(lerTema)
  return (
    <div className="alternador" role="group" aria-label="Tema">
      {TEMAS.map((t) => <button key={t.id} type="button" aria-pressed={tema === t.id} onClick={() => { setTema(t.id); guardarTema(t.id) }}>{t.nome}</button>)}
    </div>
  )
}
