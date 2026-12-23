import { useEffect, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { alternarFavorito, assinarFavoritos, lerFavoritos, SEM_FAVORITO } from '../lib/favoritos'

export const useFavoritos = () => useSyncExternalStore(assinarFavoritos, lerFavoritos)

const Estrela = ({ cheia }: { cheia: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill={cheia ? 'var(--pequi)' : 'none'} stroke={cheia ? 'var(--pequi)' : 'currentColor'} strokeWidth="1.8" strokeLinejoin="round"><path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z" /></svg>
)

/** Estrela no canto do título de cada tela. */
export function BotaoFavorito() {
  const { pathname } = useLocation()
  const favoritos = useFavoritos()
  const [topo, setTopo] = useState<Element | null>(null)
  const [cheio, setCheio] = useState(false)
  // O título é da própria tela: procura de novo a cada troca de página.
  useEffect(() => { setCheio(false); const t = setTimeout(() => setTopo(document.querySelector('.topo, .hero-titulo')), 0); return () => clearTimeout(t) }, [pathname])
  if (!topo || !topo.isConnected || SEM_FAVORITO.includes(pathname)) return null
  const fixo = favoritos.some((f) => f.rota === pathname)
  return createPortal(
    <button type="button" className="favorito nao-imprimir" aria-pressed={fixo} aria-label={fixo ? 'Tirar dos favoritos' : 'Fixar nos favoritos'} title={cheio ? 'Limite de favoritos' : fixo ? 'Tirar dos favoritos' : 'Fixar no início'} onClick={() => setCheio(!alternarFavorito(pathname, topo.querySelector('h1')?.textContent ?? ''))}>
      <Estrela cheia={fixo} />
    </button>,
    topo,
  )
}

/** Lista no início. Sem favorito, não ocupa espaço. */
export function MeusFavoritos() {
  const favoritos = useFavoritos()
  if (!favoritos.length) return null
  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }} aria-label="Favoritos">
      <div className="rotulo">Favoritos</div>
      <div className="chips">
        {favoritos.map((f) => (
          <span key={f.rota} className="favorito-item">
            <Link to={f.rota}>{f.nome.split(':')[0]}</Link>
            <button type="button" aria-label={`Tirar ${f.nome} dos favoritos`} onClick={() => alternarFavorito(f.rota)}>×</button>
          </span>
        ))}
      </div>
    </section>
  )
}
