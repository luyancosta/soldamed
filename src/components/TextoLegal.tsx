import type { ReactNode } from 'react'

export type SecaoLegal = { titulo: string; itens: ReactNode[] }

/** Página de texto legal: seções numeradas, leitura em largura confortável. */
export function TextoLegal({ secoes, rodape }: { secoes: SecaoLegal[]; rodape?: ReactNode }) {
  return (
    <div className="leitura" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--e-4)' }}>
      {secoes.map((s, i) => (
        <section key={s.titulo} className="cartao" style={{ gap: 8 }}>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 18 }}>
            {i + 1}. {s.titulo}
          </h2>
          {s.itens.map((t, j) => (
            <p key={j} style={{ margin: 0, fontSize: 'var(--fs-md)', lineHeight: 1.55, color: 'var(--texto-corpo)' }}>{t}</p>
          ))}
        </section>
      ))}
      {rodape}
    </div>
  )
}
