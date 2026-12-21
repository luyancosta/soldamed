import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export type ItemTema = { id: string; nome: string; grupo?: string }

const normalizar = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

/** Lista de temas recolhível: mostra só o tema aberto; ao tocar, abre o filtro e os temas por grupo. */
export function MenuTemas({ itens, atual, base, rotulo, extras = [] }: {
  itens: ItemTema[]
  atual: string
  base: string
  rotulo: string
  extras?: { nome: string; para: string }[]
}) {
  const [aberto, setAberto] = useState(false)
  const [filtro, setFiltro] = useState('')
  const painel = useId()
  const botao = useRef<HTMLButtonElement>(null)
  const nomeAtual = itens.find((i) => i.id === atual)?.nome ?? itens[0]?.nome ?? ''
  useEffect(() => {
    setAberto(false)
    setFiltro('')
  }, [atual])
  const f = normalizar(filtro.trim())
  const visiveis = itens.filter((i) => !f || normalizar(i.nome).includes(f) || normalizar(i.grupo ?? '').includes(f))
  const grupos = [...new Set(visiveis.map((i) => i.grupo ?? ''))]
  const fechar = () => {
    setAberto(false)
    botao.current?.focus()
  }
  return (
    <div className="menu-temas">
      <button ref={botao} type="button" className="menu-temas-botao" aria-expanded={aberto} aria-controls={painel} onClick={() => setAberto((a) => !a)}>
        <span className="menu-temas-rotulo">{rotulo}</span>
        <b>{nomeAtual}</b>
        <span className="menu-temas-acao">{aberto ? 'Fechar' : `Ver todos (${itens.length})`}</span>
      </button>
      {aberto ? (
        <div id={painel} className="menu-temas-painel" onKeyDown={(e) => { if (e.key === 'Escape') fechar() }}>
          {itens.length > 12 ? (
            <input type="search" className="menu-temas-filtro" placeholder="Filtrar temas" aria-label={`Filtrar ${rotulo.toLowerCase()}`} value={filtro} onChange={(e) => setFiltro(e.target.value)} />
          ) : null}
          {grupos.map((g) => (
            <div key={g || 'todos'} className="menu-temas-bloco">
              {g ? <div className="menu-temas-grupo">{g}</div> : null}
              <nav className="chips" aria-label={g || rotulo}>
                {visiveis.filter((i) => (i.grupo ?? '') === g).map((i) => (
                  <Link key={i.id} to={`${base}/${i.id}`} className="chip chip-claro" aria-current={i.id === atual ? 'page' : undefined} onClick={() => setAberto(false)}>
                    {i.nome}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
          {visiveis.length === 0 ? <p className="menu-temas-vazio">Nenhum tema com “{filtro.trim()}”.</p> : null}
          {extras.length && !f ? (
            <nav className="chips" aria-label="Em outras seções">
              {extras.map((x) => (
                <Link key={x.para} to={x.para} className="chip chip-claro">{x.nome} ↗</Link>
              ))}
            </nav>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
