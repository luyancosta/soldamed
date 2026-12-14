import { useSyncExternalStore } from 'react'
import { assinar, listar, versaoAtual, type Colecao, type Registro } from './armazenamento'
import { assinarSync, estadoSync } from './sync'

/** Lista uma coleção e re-renderiza quando ela muda. */
export function useColecao<T>(colecao: Colecao): Registro<T>[] {
  useSyncExternalStore(assinar, versaoAtual)
  return listar<T>(colecao)
}

export function useSync() {
  return useSyncExternalStore(assinarSync, estadoSync)
}
