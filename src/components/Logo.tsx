/** Soldadinho-do-araripe pousado na chapada, com sol em forma de cruz médica. */
export function Logo({ tamanho = 36, titulo }: { tamanho?: number; titulo?: string }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 120 120"
      role={titulo ? 'img' : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
    >
      <rect width="120" height="120" rx="28" fill="#FAF6EE" />
      <circle cx="86" cy="34" r="15" fill="#F2B21B" />
      <rect x="83.5" y="25" width="5" height="18" rx="1.5" fill="#FAF6EE" />
      <rect x="77" y="31.5" width="18" height="5" rx="1.5" fill="#FAF6EE" />
      <path d="M0 92 L20 79 L100 79 L120 92 L120 120 L0 120 Z" fill="#1F4D3A" />
      <path d="M0 120 L0 100 L14 93 L106 93 L120 100 L120 120 Z" fill="#163A2C" />
      <path d="M20 79 L100 79" stroke="#F2B21B" strokeWidth="2.5" />
      <path d="M55 70 L53 79 M62 70 L62 79" stroke="#1A1A17" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M72 62 L99 71 L96 76 L70 69 Z" fill="#1A1A17" />
      <ellipse cx="57" cy="61" rx="20" ry="13" fill="#FFFFFF" stroke="#1A1A17" strokeWidth="2" />
      <path d="M48 57 C58 50 73 52 80 60 C72 69 59 71 50 66 Z" fill="#1A1A17" />
      <circle cx="40" cy="47" r="10.5" fill="#FFFFFF" stroke="#1A1A17" strokeWidth="2" />
      <path d="M30 47 L22 50 L30 52 Z" fill="#1A1A17" />
      <path d="M29 45 C25 34 35 27 46 31 C53 34 55 41 52 47 C48 42 42 40 35 43 Z" fill="#D7262E" />
      <path d="M48 38 C55 41 59 47 61 52 L55 54 C53 49 49 45 45 43 Z" fill="#D7262E" />
      <circle cx="37.5" cy="47.5" r="1.8" fill="#1A1A17" />
    </svg>
  )
}

export function Marca() {
  return (
    <div className="marca">
      <Logo />
      <div>
        solda<span>med</span>
      </div>
    </div>
  )
}
