// Modelos de documentos clínicos. Nada é salvo nem enviado: o texto é montado no aparelho
// e copiado pelo usuário para o prontuário.

export type CampoDoc = { id: string; rotulo: string; multilinha?: boolean; dica?: string; tipo?: 'texto' | 'checkbox' }

export type ModeloDoc = {
  id: string
  nome: string
  descricao: string
  campos: CampoDoc[]
  montar: (v: Record<string, string>) => string
  referencia?: string
  aviso?: string
}

const linha = (rotulo: string, valor?: string) => (valor && valor.trim() ? `${rotulo}: ${valor.trim()}` : '')
const bloco = (titulo: string, valor?: string) => (valor && valor.trim() ? `${titulo}\n${valor.trim()}` : '')
const juntar = (partes: string[]) => partes.filter(Boolean).join('\n\n')

const hoje = () => new Date().toLocaleDateString('pt-BR')

export const modelos: ModeloDoc[] = [
  {
    id: 'admissao',
    nome: 'Admissão',
    descricao: 'Anamnese e exame de entrada na enfermaria',
    campos: [
      { id: 'id', rotulo: 'Identificação', dica: 'Idade, sexo, procedência. Use iniciais, não o nome.' },
      { id: 'qp', rotulo: 'Queixa principal' },
      { id: 'hda', rotulo: 'HDA', multilinha: true },
      { id: 'antecedentes', rotulo: 'Antecedentes pessoais', multilinha: true },
      { id: 'medicacoes', rotulo: 'Medicações em uso', multilinha: true },
      { id: 'alergias', rotulo: 'Alergias' },
      { id: 'habitos', rotulo: 'Hábitos de vida' },
      { id: 'exame', rotulo: 'Exame físico', multilinha: true, dica: 'Sinais vitais, geral, AR, ACV, abdome, neuro, extremidades' },
      { id: 'exames', rotulo: 'Exames complementares', multilinha: true },
      { id: 'hipoteses', rotulo: 'Hipóteses diagnósticas', multilinha: true },
      { id: 'conduta', rotulo: 'Conduta', multilinha: true },
    ],
    montar: (v) =>
      juntar([
        `ADMISSÃO — ${hoje()}`,
        linha('ID', v.id),
        linha('QP', v.qp),
        bloco('HDA', v.hda),
        bloco('ANTECEDENTES', v.antecedentes),
        bloco('MEDICAÇÕES EM USO', v.medicacoes),
        linha('ALERGIAS', v.alergias || 'Nega'),
        linha('HÁBITOS', v.habitos),
        bloco('EXAME FÍSICO', v.exame),
        bloco('EXAMES', v.exames),
        bloco('HIPÓTESES DIAGNÓSTICAS', v.hipoteses),
        bloco('CONDUTA', v.conduta),
      ]),
  },
  {
    id: 'soap',
    nome: 'Evolução SOAP',
    descricao: 'Evolução diária: subjetivo, objetivo, avaliação, plano',
    campos: [
      { id: 'dih', rotulo: 'Dia de internação / ATB', dica: 'Ex.: DIH 3 · D2 ceftriaxona' },
      { id: 's', rotulo: 'S — Subjetivo', multilinha: true },
      { id: 'o', rotulo: 'O — Objetivo', multilinha: true, dica: 'Sinais vitais, exame, balanço, exames do dia' },
      { id: 'a', rotulo: 'A — Avaliação', multilinha: true },
      { id: 'p', rotulo: 'P — Plano', multilinha: true },
    ],
    montar: (v) =>
      juntar([`EVOLUÇÃO — ${hoje()}${v.dih ? ` · ${v.dih}` : ''}`, bloco('S:', v.s), bloco('O:', v.o), bloco('A:', v.a), bloco('P:', v.p)]),
  },
  {
    id: 'sbar',
    nome: 'Passagem de plantão (SBAR)',
    descricao: 'Situação, histórico, avaliação, recomendação',
    campos: [
      { id: 'leito', rotulo: 'Leito / identificação curta', dica: 'Ex.: Leito 12, M, 67a' },
      { id: 's', rotulo: 'S — Situação', multilinha: true },
      { id: 'b', rotulo: 'B — Histórico (background)', multilinha: true },
      { id: 'a', rotulo: 'A — Avaliação', multilinha: true },
      { id: 'r', rotulo: 'R — Recomendação / pendências', multilinha: true },
    ],
    montar: (v) =>
      juntar([`PASSAGEM DE PLANTÃO — ${hoje()}${v.leito ? ` · ${v.leito}` : ''}`, bloco('S:', v.s), bloco('B:', v.b), bloco('A:', v.a), bloco('R:', v.r)]),
  },
  {
    id: 'alta',
    nome: 'Sumário de alta',
    descricao: 'Resumo da internação e orientações',
    campos: [
      { id: 'periodo', rotulo: 'Período de internação', dica: 'Ex.: 02/12 a 09/12/2026' },
      { id: 'diagnosticos', rotulo: 'Diagnósticos', multilinha: true },
      { id: 'resumo', rotulo: 'Resumo da evolução', multilinha: true },
      { id: 'procedimentos', rotulo: 'Procedimentos e exames relevantes', multilinha: true },
      { id: 'prescricao', rotulo: 'Prescrição de alta', multilinha: true },
      { id: 'orientacoes', rotulo: 'Orientações e sinais de alerta', multilinha: true },
      { id: 'seguimento', rotulo: 'Seguimento', dica: 'Ex.: retorno na UBS em 7 dias com exames' },
    ],
    montar: (v) =>
      juntar([
        `SUMÁRIO DE ALTA — ${hoje()}`,
        linha('Período', v.periodo),
        bloco('DIAGNÓSTICOS', v.diagnosticos),
        bloco('EVOLUÇÃO', v.resumo),
        bloco('PROCEDIMENTOS / EXAMES', v.procedimentos),
        bloco('PRESCRIÇÃO DE ALTA', v.prescricao),
        bloco('ORIENTAÇÕES', v.orientacoes),
        linha('SEGUIMENTO', v.seguimento),
      ]),
  },
  {
    id: 'atestado',
    nome: 'Atestado de afastamento',
    descricao: 'Conforme Res. CFM 2.381/2024 e 2.382/2024',
    referencia: 'cfm-2381-2024',
    aviso: 'O atestado exige identificação do paciente. Os dados ficam só na tela e somem ao sair.',
    campos: [
      { id: 'paciente', rotulo: 'Nome do paciente' },
      { id: 'cpf', rotulo: 'CPF do paciente', dica: 'Quando houver' },
      { id: 'dias', rotulo: 'Dias de afastamento' },
      { id: 'autorizaCid', rotulo: 'Paciente autorizou expressamente incluir o CID', tipo: 'checkbox' },
      { id: 'cid', rotulo: 'CID', dica: 'Só aparece no texto com a autorização marcada' },
      { id: 'medico', rotulo: 'Nome do médico' },
      { id: 'crm', rotulo: 'CRM / UF' },
      { id: 'rqe', rotulo: 'RQE', dica: 'Quando houver' },
      { id: 'endereco', rotulo: 'Endereço profissional' },
      { id: 'local', rotulo: 'Cidade' },
    ],
    montar: (v) => {
      const dias = v.dias?.trim() || '___'
      const cid = v.autorizaCid === 'sim' && v.cid?.trim() ? `\nCID: ${v.cid.trim()} (incluído com autorização expressa do paciente).` : ''
      return juntar([
        'ATESTADO MÉDICO',
        `Atesto, para os devidos fins, que ${v.paciente?.trim() || '______________'}${v.cpf?.trim() ? `, CPF ${v.cpf.trim()},` : ''} foi atendido(a) por mim nesta data e necessita de ${dias} dia(s) de afastamento de suas atividades a partir de ${hoje()}.${cid}`,
        `${v.local?.trim() || '__________'}, ${hoje()}.`,
        [
          '_______________________________',
          v.medico?.trim() || 'Nome do médico',
          `CRM ${v.crm?.trim() || '______'}${v.rqe?.trim() ? ` · RQE ${v.rqe.trim()}` : ''}`,
          v.endereco?.trim() || 'Endereço profissional',
        ].join('\n'),
      ])
    },
  },
]

export const getModelo = (id: string) => modelos.find((m) => m.id === id)
