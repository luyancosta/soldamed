// Revisão espaçada no estilo SM-2 (o algoritmo por trás de Anki/SuperMemo), simplificado.

export type EstadoCartao = {
  repeticoes: number
  intervalo: number // dias
  facilidade: number
  proxima: string // AAAA-MM-DD
}

export type Resposta = 0 | 1 | 2 | 3 // Errei, Difícil, Bom, Fácil
export const ROTULOS_RESPOSTA = ['Errei', 'Difícil', 'Bom', 'Fácil'] as const

export const hojeISO = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export function somarDiasISO(iso: string, dias: number): string {
  const [a, m, d] = iso.split('-').map(Number)
  const dt = new Date(a, m - 1, d + dias)
  return hojeISO(dt)
}

export const estadoInicial = (hoje: string): EstadoCartao => ({ repeticoes: 0, intervalo: 0, facilidade: 2.5, proxima: hoje })

export function responder(e: EstadoCartao, r: Resposta, hoje: string): EstadoCartao {
  let { repeticoes, intervalo, facilidade } = e
  if (r === 0) {
    repeticoes = 0
    intervalo = 0
    facilidade = Math.max(1.3, facilidade - 0.2)
  } else if (r === 1) {
    intervalo = Math.max(1, Math.round(intervalo * 1.2))
    facilidade = Math.max(1.3, facilidade - 0.15)
    repeticoes++
  } else {
    if (repeticoes === 0) intervalo = 1
    else if (repeticoes === 1) intervalo = 3
    else intervalo = Math.round(intervalo * facilidade)
    if (r === 3) {
      intervalo = Math.max(intervalo + 1, Math.round(intervalo * 1.3))
      facilidade += 0.15
    }
    repeticoes++
  }
  return { repeticoes, intervalo, facilidade: Math.round(facilidade * 100) / 100, proxima: somarDiasISO(hoje, intervalo) }
}

export const estaPendente = (e: EstadoCartao | undefined, hoje: string) => !e || e.proxima <= hoje
