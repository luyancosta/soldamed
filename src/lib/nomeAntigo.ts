// O app se chamava "Soldamed" até a versão 0.30.0. Quem já usava tem registros guardados no
// aparelho com o nome antigo: aqui eles passam para o nome novo, uma vez, antes de a tela abrir.
// Não apagar este arquivo: quem ficar meses sem abrir o app ainda vai precisar dele.
const ANTIGO = 'soldamed.'
export const PREFIXO = 'plantaofacil.'

export function trocarNome(caixa: Storage | undefined | null) {
  try {
    if (!caixa) return
    const chaves = Array.from({ length: caixa.length }, (_, i) => caixa.key(i)).filter((k): k is string => Boolean(k?.startsWith(ANTIGO)))
    for (const k of chaves) {
      const nova = PREFIXO + k.slice(ANTIGO.length)
      // Se já houver algo com o nome novo, não mexe em nenhum dos dois: nada se perde.
      if (caixa.getItem(nova) !== null) continue
      caixa.setItem(nova, caixa.getItem(k) ?? '')
      caixa.removeItem(k)
    }
  } catch {
    /* sem armazenamento: não há o que trocar */
  }
}

const caixa = (nome: 'localStorage' | 'sessionStorage') => {
  try { return globalThis[nome] } catch { return null }
}
trocarNome(caixa('localStorage'))
trocarNome(caixa('sessionStorage'))
