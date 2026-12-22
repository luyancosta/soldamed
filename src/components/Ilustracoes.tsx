// Ilustrações dos folhetos para o paciente. Traço simples, cores da marca, sem texto
// essencial dentro do desenho (o texto fica ao lado, para leitores de tela e impressão).

const T = '#1A1A17'
const V = '#1F4D3A'
const R = '#D7262E'
const P = '#F2B21B'
const C = '#FAF6EE'
const A = '#4A7BB7'

type Props = { tamanho?: number }
const Base = ({ tamanho = 96, children }: Props & { children: React.ReactNode }) => (
  <svg width={tamanho} height={tamanho * 0.75} viewBox="0 0 120 90" aria-hidden="true" fill="none" stroke={T} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
)

const Relogio = ({ x, y, r = 22, texto }: { x: number; y: number; r?: number; texto: string }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#fff" />
    <path d={`M${x} ${y} V${y - r + 7} M${x} ${y} L${x + r * 0.45} ${y + r * 0.2}`} />
    <text x={x} y={y + r + 14} fontSize="13" fontWeight="700" textAnchor="middle" fill={T} stroke="none" fontFamily="Inter, sans-serif">{texto}</text>
  </g>
)

export const ilustracoes: Record<string, (p: Props) => React.JSX.Element> = {
  glicosimetro: (p) => (
    <Base {...p}>
      <rect x="30" y="18" width="44" height="62" rx="10" fill="#fff" />
      <rect x="38" y="26" width="28" height="18" rx="3" fill={V} />
      <path d="M74 40 H96" />
      <path d="M100 30 C96 38 92 42 92 46 a8 8 0 0 0 16 0 C108 42 104 38 100 30 Z" fill={R} />
    </Base>
  ),
  acucar: (p) => (
    <Base {...p}>
      <path d="M22 34 H62 L56 80 H28 Z" fill="#E8F1F8" />
      <path d="M26 46 H58" stroke={A} />
      <ellipse cx="88" cy="38" rx="16" ry="9" fill="#fff" />
      <path d="M78 34 q10 -8 20 0" stroke="none" fill="#fff" />
      <circle cx="84" cy="36" r="2" fill={T} stroke="none" />
      <circle cx="90" cy="34" r="2" fill={T} stroke="none" />
      <circle cx="94" cy="38" r="2" fill={T} stroke="none" />
      <path d="M74 44 L60 70" />
    </Base>
  ),
  relogio15: (p) => (
    <Base {...p}>
      <Relogio x={60} y={38} r={26} texto="15 min" />
    </Base>
  ),
  relogio30s: (p) => (
    <Base {...p}>
      <Relogio x={60} y={38} r={26} texto="30 segundos" />
    </Base>
  ),
  repetir: (p) => (
    <Base {...p}>
      <path d="M36 30 a26 26 0 1 1 -4 30" />
      <path d="M26 22 L36 30 L28 40" />
      <circle cx="60" cy="45" r="10" fill={P} />
    </Base>
  ),
  lanche: (p) => (
    <Base {...p}>
      <ellipse cx="60" cy="66" rx="44" ry="12" fill="#fff" />
      <path d="M34 60 q0 -26 26 -26 q26 0 26 26 Z" fill={P} />
      <path d="M44 50 q6 -4 12 0 M64 46 q6 -4 12 0" />
    </Base>
  ),
  emergencia: (p) => (
    <Base {...p}>
      <rect x="40" y="10" width="40" height="70" rx="8" fill="#fff" />
      <path d="M52 18 H68" />
      <rect x="47" y="34" width="26" height="22" rx="4" fill={R} stroke="none" />
      <path d="M60 39 V51 M54 45 H66" stroke="#fff" />
    </Base>
  ),
  maos: (p) => (
    <Base {...p}>
      <path d="M30 70 q-6 -20 6 -34 l10 -12 q4 -4 8 0 l-4 14 h24 q8 0 8 8 v20 q0 10 -10 10 h-32 Z" fill="#F7D9C4" />
      <path d="M90 14 c-4 8 -6 10 -6 14 a6 6 0 0 0 12 0 c0 -4 -2 -6 -6 -14Z M104 30 c-3 6 -5 8 -5 11 a5 5 0 0 0 10 0 c0 -3 -2 -5 -5 -11Z" fill="#BFD9F0" />
    </Base>
  ),
  caneta: (p) => (
    <Base {...p}>
      <rect x="12" y="38" width="72" height="16" rx="8" fill="#fff" />
      <rect x="20" y="40" width="22" height="12" rx="3" fill={V} stroke="none" />
      <path d="M84 46 H96 M96 42 V50 M96 46 H112" />
      <path d="M84 40 L90 40 L90 52 L84 52" fill={P} />
    </Base>
  ),
  agitar: (p) => (
    <Base {...p}>
      <rect x="34" y="38" width="52" height="16" rx="8" fill="#fff" transform="rotate(-15 60 46)" />
      <path d="M22 26 q-6 20 0 40 M98 26 q6 20 0 40 M14 32 q-4 14 0 28 M106 32 q4 14 0 28" />
    </Base>
  ),
  dose: (p) => (
    <Base {...p}>
      <rect x="10" y="34" width="70" height="22" rx="11" fill="#fff" />
      <circle cx="94" cy="45" r="14" fill={P} />
      <path d="M94 37 V45 L100 49" />
      <rect x="40" y="38" width="22" height="14" rx="3" fill={C} />
    </Base>
  ),
  aplicar90: (p) => (
    <Base {...p}>
      <path d="M8 66 H112" />
      <path d="M8 66 q52 14 104 0" fill="#F7D9C4" />
      <rect x="52" y="8" width="16" height="44" rx="8" fill="#fff" />
      <path d="M60 52 V66" />
      <path d="M78 66 a18 18 0 0 0 -18 -18" stroke={V} />
      <text x="88" y="50" fontSize="13" fontWeight="700" fill={V} stroke="none" fontFamily="Inter, sans-serif">90°</text>
    </Base>
  ),
  contar10: (p) => (
    <Base {...p}>
      <Relogio x={60} y={36} r={24} texto="10 segundos" />
    </Base>
  ),
  locais: (p) => (
    <Base {...p}>
      <circle cx="60" cy="14" r="9" fill="#F7D9C4" />
      <path d="M44 26 h32 l6 30 h-8 l-2 -20 v50 h-8 v-28 h-8 v28 h-8 v-50 l-2 20 h-8 Z" fill="#F7D9C4" />
      <circle cx="60" cy="44" r="4" fill={R} stroke="none" />
      <circle cx="40" cy="40" r="3.5" fill={R} stroke="none" />
      <circle cx="80" cy="40" r="3.5" fill={R} stroke="none" />
      <circle cx="54" cy="68" r="3.5" fill={R} stroke="none" />
      <circle cx="66" cy="68" r="3.5" fill={R} stroke="none" />
    </Base>
  ),
  descarte: (p) => (
    <Base {...p}>
      <path d="M36 28 H84 L80 82 H40 Z" fill={P} />
      <rect x="32" y="20" width="56" height="10" rx="3" fill="#fff" />
      <path d="M52 50 l16 16 M68 50 l-16 16" stroke={T} />
    </Base>
  ),
  espacador: (p) => (
    <Base {...p}>
      <path d="M20 36 L60 30 L60 62 L20 56 Z" fill="#E8F1F8" />
      <path d="M60 38 H80 V54 H60" fill="#fff" />
      <rect x="80" y="20" width="16" height="36" rx="6" fill={P} />
      <path d="M8 40 V52 H20" />
    </Base>
  ),
  expirar: (p) => (
    <Base {...p}>
      <circle cx="40" cy="45" r="26" fill="#F7D9C4" />
      <circle cx="34" cy="38" r="2.5" fill={T} stroke="none" />
      <circle cx="54" cy="52" r="4" fill="#fff" />
      <path d="M68 46 h28 M72 36 h18 M72 56 h18" stroke={A} />
    </Base>
  ),
  inspirar: (p) => (
    <Base {...p}>
      <circle cx="30" cy="45" r="22" fill="#F7D9C4" />
      <path d="M52 40 L86 34 L86 58 L52 52 Z" fill="#E8F1F8" />
      <rect x="86" y="24" width="14" height="30" rx="5" fill={P} />
      <path d="M80 46 H58 M64 40 L58 46 L64 52" stroke={A} />
    </Base>
  ),
  enxaguar: (p) => (
    <Base {...p}>
      <path d="M30 24 H70 L64 82 H36 Z" fill="#E8F1F8" />
      <path d="M33 40 H67" stroke={A} />
      <path d="M84 30 q10 10 0 20 q-10 10 0 20" stroke={A} />
    </Base>
  ),
  febre: (p) => (
    <Base {...p}>
      <rect x="52" y="10" width="16" height="54" rx="8" fill="#fff" />
      <circle cx="60" cy="70" r="12" fill={R} />
      <path d="M60 64 V26" stroke={R} strokeWidth="5" />
    </Base>
  ),
  falta_ar: (p) => (
    <Base {...p}>
      <path d="M34 20 q-14 0 -14 22 q0 26 18 26 q10 0 14 -10 V24 q0 -4 -18 -4Z M86 20 q14 0 14 22 q0 26 -18 26 q-10 0 -14 -10 V24 q0 -4 18 -4Z" fill="#F4C7C3" />
      <path d="M60 10 V44" />
    </Base>
  ),
  dor_peito: (p) => (
    <Base {...p}>
      <path d="M60 78 C20 52 20 22 42 18 C52 16 58 24 60 30 C62 24 68 16 78 18 C100 22 100 52 60 78 Z" fill={R} />
      <path d="M48 40 L58 48 L52 54 L66 64" stroke="#fff" />
    </Base>
  ),
  sangramento: (p) => (
    <Base {...p}>
      <path d="M60 12 C48 32 38 44 38 58 a22 22 0 0 0 44 0 C82 44 72 32 60 12 Z" fill={R} />
    </Base>
  ),
  confusao: (p) => (
    <Base {...p}>
      <circle cx="60" cy="48" r="28" fill="#F7D9C4" />
      <path d="M44 26 q4 -10 12 -4 q6 -10 14 0 q8 -6 10 6" />
      <path d="M48 44 l6 4 M54 44 l-6 4 M66 44 l6 4 M72 44 l-6 4" />
      <path d="M50 62 q10 -6 20 0" />
    </Base>
  ),
  vomito: (p) => (
    <Base {...p}>
      <circle cx="44" cy="44" r="26" fill="#C9E4C5" />
      <circle cx="38" cy="38" r="2.5" fill={T} stroke="none" />
      <ellipse cx="60" cy="52" rx="7" ry="5" fill="#fff" />
      <path d="M72 50 q14 4 20 16 M74 56 q10 6 12 16" stroke={V} />
    </Base>
  ),
}
