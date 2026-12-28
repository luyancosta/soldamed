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

function Capsula() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" aria-hidden="true">
      <rect x="6" y="13" width="28" height="14" rx="7" fill="#FFFFFF" stroke="#1A1A17" strokeWidth="2.5" />
      <path d="M20 13v14" stroke="#1A1A17" strokeWidth="2.5" />
      <path d="M13 13h7v14h-7a7 7 0 0 1 0-14z" fill="#D7262E" />
    </svg>
  )
}
function Bombinha() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="17" y="4" width="10" height="20" rx="3" stroke="#1A1A17" strokeWidth="2.5" />
      <path d="M12 22h15v8a4 4 0 0 1-4 4h-7a4 4 0 0 1-4-4z" stroke="#1A1A17" strokeWidth="2.5" fill="#FFFFFF" />
      <path d="M6 27h6" stroke="#1F4D3A" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
function Sache() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M9 8h22v24H9z" fill="#FFFFFF" stroke="#1A1A17" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M9 13h22" stroke="#1A1A17" strokeWidth="2.5" strokeDasharray="3 2" />
    </svg>
  )
}
function Relogio() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="14" stroke="#1F4D3A" strokeWidth="2.5" />
      <path d="M20 11v9l6 4" stroke="#1F4D3A" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
function SePrecisar() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 5l16 28H4z" fill="#F2B21B" stroke="#1A1A17" strokeWidth="2" strokeLinejoin="round" />
      <path d="M20 15v8" stroke="#1A1A17" strokeWidth="3" strokeLinecap="round" />
      <circle cx="20" cy="28" r="1.8" fill="#1A1A17" />
    </svg>
  )
}

function Seringa() {
  return (
    <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M27 6l7 7M30.5 9.5L13 27l-4-4L26.5 5.5" stroke="#1A1A17" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M11 25l-6 6M17 17l3 3M21 13l3 3" stroke="#1A1A17" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

const UNIDADE = {
  comprimido: ['comprimido', 'comprimidos', Comprimido],
  'cápsula': ['cápsula', 'cápsulas', Capsula],
  jato: ['jato', 'jatos', Bombinha],
  'inalação': ['inalação', 'inalações', Bombinha],
  'sachê': ['sachê', 'sachês', Sache],
  'unidade de insulina': ['unidade', 'unidades', Seringa],
  ampola: ['ampola', 'ampolas', Seringa],
  'aplicação': ['aplicação', 'aplicações', Sache],
  'dose': ['dose', 'doses', Sache],
  'medida de 5 mL': ['medida de 5 mL', 'medidas de 5 mL', Sache],
  'medida de 10 mL': ['medida de 10 mL', 'medidas de 10 mL', Sache],
  'medida de 15 mL': ['medida de 15 mL', 'medidas de 15 mL', Sache],
  'pastilha': ['pastilha', 'pastilhas', Comprimido],
  'supositório': ['supositório', 'supositórios', Capsula],
  'medida de 30 mL': ['medida de 30 mL', 'medidas de 30 mL', Sache],
} as const

/** "1 comprimido", "4 jatos"… */
export function rotuloUnidade(med: Medicamento) {
  const [um, varios] = UNIDADE[med.unidade ?? 'comprimido']
  const n = med.comprimidos === 0.5 ? '½' : String(med.comprimidos).replace('.', ',')
  return `${n} ${med.comprimidos <= 1 ? um : varios}`
}

const icone: Record<Periodo, () => React.JSX.Element> = { manha: Sol, tarde: SolPoente, noite: Lua }

export function Pictogramas({ med }: { med: Medicamento }) {
  const Unidade = UNIDADE[med.unidade ?? 'comprimido'][2]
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
      {med.seNecessario ? (
        <div className="picto" style={{ background: '#FFF3D1' }}>
          <SePrecisar />
          Se precisar
        </div>
      ) : null}
      {med.intervaloHoras ? (
        <div className="picto" style={{ background: '#E3EDE6' }}>
          <Relogio />
          De {med.intervaloHoras} em {med.intervaloHoras} h
        </div>
      ) : null}
      <div className="picto" style={{ background: '#F3F0EA' }}>
        <Unidade />
        {rotuloUnidade(med)}
      </div>
      {med.dias ? (
        <div className="picto" style={{ background: '#E3EDE6' }}>
          <Calendario />
          {med.dias === 1 ? 'Dose única' : `Por ${med.dias} dias`}
        </div>
      ) : null}
      {med.continuo ? (
        <div className="picto" style={{ background: '#E3EDE6' }}>
          <Calendario />
          {med.semanal ? '1 vez por semana' : 'Todo dia'}
        </div>
      ) : null}
    </div>
  )
}
