// Dados do médico que se repetem nos documentos e pedidos. Ficam só na memória enquanto o app está aberto:
// não vão para o armazenamento do aparelho nem para a nuvem. Dados do paciente não passam por aqui.
import { CAMPOS_MEDICO } from '../data/documentos'

type Medico = Partial<Record<(typeof CAMPOS_MEDICO)[number], string>>
let medico: Medico = {}

export const lerMedico = (): Record<string, string> => ({ ...medico }) as Record<string, string>
export function lembrarMedico(v: Record<string, string>) {
  medico = Object.fromEntries(CAMPOS_MEDICO.filter((c) => v[c]?.trim()).map((c) => [c, v[c]]))
}
