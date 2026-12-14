import { useState } from 'react'

export const num = (s: string) => (s.trim() === '' ? undefined : Number(s.replace(',', '.')))
export const fmt = (n: number, casas = 1) =>
  Number.isFinite(n) ? n.toLocaleString('pt-BR', { maximumFractionDigits: casas }) : '—'

export function useConjunto() {
  const [s, set] = useState<Set<number>>(new Set())
  const alternar = (i: number) => {
    const n = new Set(s)
    if (n.has(i)) n.delete(i)
    else n.add(i)
    set(n)
  }
  return [s, alternar] as const
}

export function Checklist({ itens, marcados, alternar }: { itens: string[]; marcados: Set<number>; alternar: (i: number) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {itens.map((t, i) => (
        <button key={t} className="criterio" aria-pressed={marcados.has(i)} onClick={() => alternar(i)}>
          <span className="letra">{marcados.has(i) ? '✓' : i + 1}</span>
          <span style={{ flex: 1, fontSize: 14 }}>{t}</span>
        </button>
      ))}
    </div>
  )
}

export function Campo({ rotulo, valor, onChange, unidade }: { rotulo: string; valor: string; onChange: (v: string) => void; unidade: string }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13, fontWeight: 600 }}>
      {rotulo}
      <span className="busca" style={{ background: '#fff', border: '1px solid #DCD3C2' }}>
        <input inputMode="decimal" value={valor} onChange={(e) => onChange(e.target.value)} aria-label={rotulo} />
        <span style={{ color: '#5E584D', fontWeight: 500 }}>{unidade}</span>
      </span>
    </label>
  )
}

/** Grupo de opções exclusivas (pontuação 0..n-1 ou valor fixo por opção). */
export function Opcoes({ titulo, opcoes, valor, onChange }: { titulo: string; opcoes: string[]; valor: number | null; onChange: (i: number) => void }) {
  return (
    <fieldset style={{ border: 0, padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <legend className="rotulo" style={{ marginBottom: 6 }}>{titulo}</legend>
      {opcoes.map((o, i) => (
        <button key={o} type="button" className="criterio" aria-pressed={valor === i} onClick={() => onChange(i)} style={{ minHeight: 46 }}>
          <span style={{ flex: 1, fontSize: 14 }}>{o}</span>
        </button>
      ))}
    </fieldset>
  )
}

export function Sexo({ valor, onChange }: { valor: 'F' | 'M'; onChange: (v: 'F' | 'M') => void }) {
  return (
    <div className="abas" role="radiogroup" aria-label="Sexo">
      <button role="radio" aria-checked={valor === 'F'} aria-selected={valor === 'F'} onClick={() => onChange('F')}>Feminino</button>
      <button role="radio" aria-checked={valor === 'M'} aria-selected={valor === 'M'} onClick={() => onChange('M')}>Masculino</button>
    </div>
  )
}
