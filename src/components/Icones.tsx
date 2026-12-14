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
  <svg {...base(cor, tamanho)}><path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z" /><path d="M20 5h-7v15" /></svg>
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
export const IconeCheck = ({ cor = 'currentColor', tamanho = 22 }: P) => (
  <svg {...base(cor, tamanho, 2.2)} style={{ flexShrink: 0 }}><path d="M5 12l5 5 9-10" /></svg>
)
export const IconeCartoes = ({ cor = 'currentColor', tamanho = 24 }: P) => (
  <svg {...base(cor, tamanho)}><rect x="3" y="6" width="14" height="12" rx="2" /><path d="M7 3h12a2 2 0 0 1 2 2v10" /></svg>
)
