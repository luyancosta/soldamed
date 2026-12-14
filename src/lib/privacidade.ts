// Detecta dados que podem identificar um paciente antes de salvar no logbook.
// Não é infalível: é um lembrete. O texto da tela pede para nunca registrar identificação.

export type Achado = { tipo: string; trecho: string }

const REGRAS: { tipo: string; re: RegExp }[] = [
  { tipo: 'CPF', re: /\b\d{3}\.?\d{3}\.?\d{3}-?\d{2}\b/ },
  { tipo: 'e-mail', re: /[\w.+-]+@[\w-]+\.[\w.]+/ },
  { tipo: 'telefone', re: /(\(?\d{2}\)?\s?)?9?\d{4}-?\d{4}\b/ },
  { tipo: 'data completa (pode ser nascimento)', re: /\b\d{1,2}\/\d{1,2}\/\d{2,4}\b/ },
  { tipo: 'número longo (prontuário, CNS, registro)', re: /\b\d{7,}\b/ },
  { tipo: 'nome após "paciente", "sr." ou "sra."', re: /\b([Pp]aciente|[Ss]r\.?|[Ss]ra\.?|[Dd]ona|[Ss]eu)\s+[A-ZÁÉÍÓÚÂÊÔÃÕÇ][a-záéíóúâêôãõç]{2,}/ },
  { tipo: 'menção a prontuário ou leito com número', re: /\b(prontu[áa]rio|leito|registro)\s*(n[ºo°.]?\s*)?\d+/i },
]

export function detectarIdentificadores(texto: string): Achado[] {
  const achados: Achado[] = []
  for (const { tipo, re } of REGRAS) {
    const m = re.exec(texto)
    if (m) achados.push({ tipo, trecho: m[0] })
  }
  return achados
}
