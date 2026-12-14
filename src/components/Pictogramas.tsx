import type { Medicamento, Periodo } from '../data/medicamentos'

const fundo: Record<Periodo, string> = { manha: '#FFF6DD', tarde: '#FDE7D6', noite: '#E4E6F2' }
const nome: Record<Periodo, string> = { manha: 'Manhã', tarde: 'Tarde', noite: 'Noite' }

function Sol() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="8" fill="#F2B21B" />
      <g stroke="#F2B21B" strokeWidth="3" strokeLinecap="round">
        <path d="M20 4v5M20 31v5M4 20h5M31 20h5M8.7 8.7l3.5 3.5M27.8 27.8l3.5 3.5M8.7 31.3l3.5-3.5M27.8 12.2l3.5-3.5" />
      </g>
    </svg>
  )
}
function SolPoente() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M10 26a10 10 0 0 1 20 0z" fill="#E07A2E" />
      <path d="M4 30h32" stroke="#E07A2E" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
function Lua() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" aria-hidden="true">
      <path d="M26 6a14 14 0 1 0 8 22A12 12 0 0 1 26 6z" fill="#3B4A8C" />
    </svg>
  )
}
function Comprimido() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" aria-hidden="true">
      <ellipse cx="20" cy="20" rx="14" ry="10" fill="#FFFFFF" stroke="#1A1A17" strokeWidth="2.5" />
      <path d="M10 26l20-12" stroke="#1A1A17" strokeWidth="2.5" />
    </svg>
  )
}
function Calendario() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="6" y="9" width="28" height="25" rx="4" stroke="#1F4D3A" strokeWidth="2.5" />
      <path d="M6 16h28M13 5v7M27 5v7" stroke="#1F4D3A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M14 25l4 4 8-8" stroke="#1F4D3A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const icone: Record<Periodo, () => React.JSX.Element> = { manha: Sol, tarde: SolPoente, noite: Lua }

export function Pictogramas({ med }: { med: Medicamento }) {
  return (
    <div className="pictos">
      {med.periodos.map((p) => {
        const I = icone[p]
        return (
          <div key={p} className="picto" style={{ background: fundo[p] }}>
            <I />
            {nome[p]}
          </div>
        )
      })}
      <div className="picto" style={{ background: '#F3F0EA' }}>
        <Comprimido />
        {med.comprimidos} {med.comprimidos === 1 ? 'comprimido' : 'comprimidos'}
      </div>
      {med.continuo ? (
        <div className="picto" style={{ background: '#E3EDE6' }}>
          <Calendario />
          Todo dia
        </div>
      ) : null}
    </div>
  )
}
