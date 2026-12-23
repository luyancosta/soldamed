import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { decidirPortao, EXIGIR_LOGIN } from '../lib/acesso'
import { contaDisponivel, entrouEm } from '../lib/sync'
import { useSync } from '../lib/useDados'
import { Entrar } from '../pages/Entrar'
import { Marca } from './Logo'

/** Deixa passar quem pode usar o app. Com EXIGIR_LOGIN desligado, passa todo mundo. */
export function Portao({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const s = useSync()
  const d = decidirPortao({ exigir: EXIGIR_LOGIN, disponivel: contaDisponivel, rota: pathname, leu: s.leu, temSessao: Boolean(s.sessao), perfil: s.estadoPerfil, semRede: !navigator.onLine, entrouEm: entrouEm(), agora: new Date() })
  if (d === 'livre') return children
  if (d === 'esperar') return <main className="entrar"><div className="entrar-cartao" role="status"><Marca /><p>Abrindo…</p></div></main>
  return <Entrar destino={pathname} />
}
