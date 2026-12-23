import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Modo = 'didatico' | 'rapido'

const ModoCtx = createContext<{ modo: Modo; setModo: (m: Modo) => void }>({
  modo: 'didatico',
  setModo: () => {},
})

function lerModo(): Modo {
  try {
    return localStorage.getItem('plantaofacil.modo') === 'rapido' ? 'rapido' : 'didatico'
  } catch {
    return 'didatico'
  }
}

export function ModoProvider({ children }: { children: ReactNode }) {
  const [modo, setModo] = useState<Modo>(lerModo)
  useEffect(() => {
    try {
      localStorage.setItem('plantaofacil.modo', modo)
    } catch {
      /* armazenamento indisponível: segue só em memória */
    }
  }, [modo])
  return <ModoCtx.Provider value={{ modo, setModo }}>{children}</ModoCtx.Provider>
}

export const useModo = () => useContext(ModoCtx)
