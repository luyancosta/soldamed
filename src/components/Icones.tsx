type P = { cor?: string; tamanho?: number }

const base = (cor: string, tamanho: number, largura = 2) => ({
  width: tamanho,
  height: tamanho,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: cor,
  strokeWidth: largura,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
})

export const IconeCasa = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><path d="M3 11l9-7 9 7v9H3z" /></svg>
)
export const IconeReceita = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><path d="M6 3h9l4 4v14H6z" /><path d="M9 11h6M9 15h6M9 7h3" /></svg>
)
export const IconePulso = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho, 2.2)}><path d="M3 12h4l2-6 4 12 2-6h6" /></svg>
)
export const IconeLivro = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><path d="M12 6.5C10.5 5.2 8 4.5 4 4.5v14c4 0 6.5.7 8 2 1.5-1.3 4-2 8-2v-14c-4 0-6.5.7-8 2z" /><path d="M12 6.5v14" /></svg>
)
export const IconeBusca = ({ cor = 'currentColor', tamanho = 18 }: P) => (
  <svg {...base(cor, tamanho)}><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
)
export const IconeVoltar = ({ cor = 'currentColor', tamanho = 20 }: P) => (
  <svg {...base(cor, tamanho, 2.2)}><path d="M15 6l-6 6 6 6" /></svg>
)
export const IconeSeta = ({ cor = 'currentColor', tamanho = 20 }: P) => (
  <svg {...base(cor, tamanho, 2.2)}><path d="M9 6l6 6-6 6" /></svg>
)
export const IconeCalculadora = ({ cor = 'currentColor', tamanho = 26 }: P) => (
  <svg {...base(cor, tamanho)}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 11h2M12 11h2M8 15h2M12 15h2M8 18h2M12 18h4" /></svg>
)
export const IconeDocumento = ({ cor = 'currentColor', tamanho = 26 }: P) => (
  <svg {...base(cor, tamanho)}><path d="M4 4h16v16H4z" /><path d="M8 9h8M8 13h8M8 17h5" /></svg>
)
export const IconePessoa = ({ cor = 'currentColor', tamanho = 26 }: P) => (
  <svg {...base(cor, tamanho)}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>
)
export const IconeAlerta = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)} style={{ flexShrink: 0 }}><path d="M12 3l9 16H3z" /><path d="M12 10v4M12 17h0" /></svg>
)
export const IconeFluxo = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><rect x="8" y="3" width="8" height="5" rx="1.5" /><rect x="2.5" y="16" width="8" height="5" rx="1.5" /><rect x="13.5" y="16" width="8" height="5" rx="1.5" /><path d="M12 8v4M6.5 16v-2a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v2" /></svg>
)
export const IconeCheck = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho, 2.2)} style={{ flexShrink: 0 }}><path d="M5 12l5 5 9-10" /></svg>
)
export const IconeCartoes = ({ cor = 'currentColor', tamanho = 24 }: P) => (
  <svg {...base(cor, tamanho)}><rect x="3" y="6" width="14" height="12" rx="2" /><path d="M7 3h12a2 2 0 0 1 2 2v10" /></svg>
)

export const IconeEstetoscopio = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><path d="M6 3v6a4 4 0 0 0 8 0V3" /><path d="M10 13v2a5 5 0 0 0 10 0v-2" /><circle cx="20" cy="11" r="2" /></svg>
)
export const IconeMarcador = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><path d="M6 3h12v18l-6-4-6 4z" /></svg>
)
export const IconeRaio = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>
)
export const IconeCapsula = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" /><path d="m8.5 8.5 7 7" /></svg>
)
export const IconeSeringa = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><path d="M18 2l4 4M17 7l2.5-2.5M14 5l5 5-9.5 9.5H4.5v-5zM10 9l2 2M7.5 11.5l2 2M4.5 19.5L2 22" /></svg>
)
export const IconeTexto = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><path d="M4 6h16M4 10h16M4 14h10M4 18h7" /></svg>
)
export const IconeEngrenagem = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></svg>
)
export const IconeMenu = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><path d="M4 6h16M4 12h16M4 18h16" /></svg>
)
export const IconeFechar = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho)}><path d="M6 6l12 12M18 6L6 18" /></svg>
)
export const IconeRecolher = ({ cor = 'currentColor', tamanho = 20 }: P) => (
  <svg {...base(cor, tamanho)}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v16M15 10l-2 2 2 2" /></svg>
)
