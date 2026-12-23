// Tema claro, escuro ou igual ao do aparelho. A impressão é sempre clara (index.css).
export type Tema = 'claro' | 'escuro' | 'auto'
const CHAVE = 'plantaofacil.tema'
export const TEMAS: { id: Tema; nome: string }[] = [{ id: 'claro', nome: 'Claro' }, { id: 'escuro', nome: 'Escuro' }, { id: 'auto', nome: 'Automático' }]

const doAparelho = () => (typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null)
export function lerTema(): Tema {
  try {
    const t = globalThis.localStorage?.getItem(CHAVE)
    return t === 'escuro' || t === 'auto' ? t : 'claro'
  } catch { return 'claro' }
}
export const resolver = (t: Tema, escuroNoAparelho: boolean): 'claro' | 'escuro' => (t === 'auto' ? (escuroNoAparelho ? 'escuro' : 'claro') : t)

export function aplicarTema(t: Tema = lerTema()) {
  const real = resolver(t, Boolean(doAparelho()?.matches))
  document.documentElement.dataset.tema = real
  document.documentElement.style.colorScheme = real === 'escuro' ? 'dark' : 'light'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', real === 'escuro' ? '#121715' : '#1F4D3A')
}
export function guardarTema(t: Tema) {
  try { globalThis.localStorage?.setItem(CHAVE, t) } catch { /* vale só nesta sessão */ }
  aplicarTema(t)
}
/** Chamado uma vez, antes de a tela aparecer. */
export function iniciarTema() {
  aplicarTema()
  doAparelho()?.addEventListener?.('change', () => { if (lerTema() === 'auto') aplicarTema() })
}
