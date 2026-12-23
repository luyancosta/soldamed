// Modelos de documentos clínicos. Nada é salvo nem enviado: o texto é montado no aparelho
// e copiado pelo usuário para o prontuário.

import { CONSENTIMENTOS } from './consentimentos'

export type CampoDoc = { id: string; rotulo: string; multilinha?: boolean; dica?: string; tipo?: 'texto' | 'checkbox' | 'escolha'; opcoes?: { valor: string; nome: string }[] }

export const GRUPOS_DOC = ['Atestados e declarações', 'Relatórios e encaminhamentos', 'Termos', 'Prontuário'] as const
export type GrupoDoc = (typeof GRUPOS_DOC)[number]

export type ModeloDoc = {
  id: string
  nome: string
  grupo: GrupoDoc
  /** Palavras de busca. */
  apelidos?: string
  /** Documento que sai assinado: mostra o botão Imprimir. */
  vias?: 1 | 2
  /** Preenche outros campos quando um campo de escolha muda. */
  aoEscolher?: (campo: string, valor: string) => Record<string, string>
  descricao: string
  campos: CampoDoc[]
  montar: (v: Record<string, string>) => string
  referencia?: string
  outrasReferencias?: string[]
  aviso?: string
}

const linha = (rotulo: string, valor?: string) => (valor && valor.trim() ? `${rotulo}: ${valor.trim()}` : '')
const bloco = (titulo: string, valor?: string) => (valor && valor.trim() ? `${titulo}\n${valor.trim()}` : '')
const juntar = (partes: string[]) => partes.filter(Boolean).join('\n\n')

const hoje = () => new Date().toLocaleDateString('pt-BR')
const t = (x?: string) => x?.trim() ?? ''

/** Campos que a Res. CFM 2.381/2024 pede em todo documento médico. */
export const PACIENTE: CampoDoc[] = [
  { id: 'paciente', rotulo: 'Nome do paciente' },
  { id: 'cpf', rotulo: 'CPF do paciente' },
  { id: 'documento', rotulo: 'Documento com foto', dica: 'Ex.: RG 1234567' },
  { id: 'responsavel', rotulo: 'Responsável legal', dica: 'Se for menor ou incapaz: nome, CPF e documento com foto' },
]
export const CAMPOS_MEDICO = ['medico', 'crm', 'rqe', 'contato', 'endereco', 'local'] as const
export const MEDICO: CampoDoc[] = [
  { id: 'medico', rotulo: 'Nome do médico' },
  { id: 'crm', rotulo: 'CRM / UF' },
  { id: 'rqe', rotulo: 'RQE', dica: 'Se for especialista' },
  { id: 'contato', rotulo: 'Telefone ou e-mail profissional' },
  { id: 'endereco', rotulo: 'Endereço profissional' },
  { id: 'local', rotulo: 'Cidade' },
]
const AVISO_DOCUMENTO = 'Desde 11/12/2026, confira documento com foto e CPF de quem foi examinado e do responsável: certidão de nascimento não basta mais, nem para criança. O que você digita fica só na tela.'
export const quem = (v: Record<string, string>) =>
  [t(v.paciente) || '______________', t(v.cpf) ? `CPF ${t(v.cpf)}` : '', t(v.documento), t(v.responsavel) ? `representado(a) por ${t(v.responsavel)}` : ''].filter(Boolean).join(', ')
export const assinatura = (v: Record<string, string>) =>
  [
    `${t(v.local) || '__________'}, ${hoje()}.`,
    '',
    '_______________________________',
    t(v.medico) || 'Nome do médico',
    `CRM ${t(v.crm) || '______'}${t(v.rqe) ? ` · RQE ${t(v.rqe)}` : ''}`,
    [t(v.endereco) || 'Endereço profissional', t(v.contato) || 'telefone ou e-mail'].join(' · '),
  ].join('\n')
const assinaPaciente = '_______________________________\nPaciente ou representante legal'
const testemunhas = (v: Record<string, string>) =>
  ['_______________________________', `Testemunha 1: ${t(v.testemunha1) || '______________'}`, '', '_______________________________', `Testemunha 2: ${t(v.testemunha2) || '______________'}`].join('\n')

export const modelos: ModeloDoc[] = [
  {
    id: 'admissao',
    grupo: 'Prontuário',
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
    grupo: 'Prontuário',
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
    grupo: 'Prontuário',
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
    grupo: 'Prontuário',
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
  // ------------------------------------------------ atestados e declarações
  {
    id: 'atestado',
    nome: 'Atestado de afastamento',
    grupo: 'Atestados e declarações',
    apelidos: 'atestado medico falta trabalho escola dias',
    vias: 1,
    descricao: 'Dias de repouso para o trabalho ou a escola',
    referencia: 'cfm-2381-2024',
    outrasReferencias: ['cfm-2475-2026'],
    aviso: AVISO_DOCUMENTO,
    campos: [
      ...PACIENTE,
      { id: 'dias', rotulo: 'Dias de afastamento' },
      { id: 'inicio', rotulo: 'A partir de', dica: 'Em branco: hoje' },
      { id: 'autorizaCid', rotulo: 'O paciente pediu ou autorizou incluir o CID', tipo: 'checkbox' },
      { id: 'cid', rotulo: 'CID', dica: 'Só aparece no texto com a autorização marcada' },
      ...MEDICO,
    ],
    montar: (v) => {
      const cid = v.autorizaCid === 'sim' && t(v.cid) ? `\nCID: ${t(v.cid)} (incluído com autorização expressa do paciente).` : ''
      return juntar([
        'ATESTADO MÉDICO',
        `Atesto, para os devidos fins, que ${quem(v)} foi atendido(a) por mim nesta data e necessita de ${t(v.dias) || '___'} dia(s) de afastamento de suas atividades a partir de ${t(v.inicio) || hoje()}.${cid}`,
        assinatura(v),
      ])
    },
  },
  {
    id: 'comparecimento',
    nome: 'Declaração de comparecimento',
    grupo: 'Atestados e declarações',
    apelidos: 'declaracao de horas presenca consulta exame',
    vias: 1,
    descricao: 'Prova que esteve no serviço, sem dar dias',
    referencia: 'cfm-2381-2024',
    aviso: 'Só confirma a presença e o horário. Não recomenda afastamento: se precisa de dias, use o atestado. A recepção também pode emitir.',
    campos: [
      ...PACIENTE.slice(0, 2),
      { id: 'motivo', rotulo: 'Compareceu para', dica: 'Ex.: consulta, exame, curativo' },
      { id: 'entrada', rotulo: 'Hora de chegada' },
      { id: 'saida', rotulo: 'Hora de saída' },
      ...MEDICO,
    ],
    montar: (v) =>
      juntar([
        'DECLARAÇÃO DE COMPARECIMENTO',
        `Declaro que ${quem(v)} compareceu a este serviço em ${hoje()}, das ${t(v.entrada) || '__:__'} às ${t(v.saida) || '__:__'}, para ${t(v.motivo) || 'atendimento médico'}.`,
        assinatura(v),
      ]),
  },
  {
    id: 'acompanhante',
    nome: 'Atestado de acompanhante',
    grupo: 'Atestados e declarações',
    apelidos: 'mae pai filho acompanhar crianca idoso',
    vias: 1,
    descricao: 'Para quem acompanha criança, idoso ou doente',
    referencia: 'cfm-2381-2024',
    aviso: 'A resolução pede a data e os dias de acompanhamento. A falta só é abonada nos casos previstos em lei, acordo coletivo ou regra da empresa: avise a pessoa.',
    campos: [
      { id: 'acompanhante', rotulo: 'Nome de quem acompanha' },
      { id: 'cpfAcompanhante', rotulo: 'CPF de quem acompanha' },
      { id: 'parentesco', rotulo: 'Parentesco', dica: 'Ex.: mãe' },
      ...PACIENTE.slice(0, 2),
      { id: 'dias', rotulo: 'Dias de acompanhamento', dica: 'Em branco: só hoje' },
      ...MEDICO,
    ],
    montar: (v) =>
      juntar([
        'ATESTADO DE ACOMPANHAMENTO',
        `Atesto que ${[t(v.acompanhante) || '______________', t(v.cpfAcompanhante) ? `CPF ${t(v.cpfAcompanhante)}` : '', t(v.parentesco)].filter(Boolean).join(', ')}, acompanhou ${quem(v)} em atendimento médico nesta data${t(v.dias) ? `, e que a sua presença é necessária por ${t(v.dias)} dia(s) a partir de ${hoje()}` : ''}.`,
        assinatura(v),
      ]),
  },
  {
    id: 'aptidao',
    nome: 'Atestado de saúde ou aptidão',
    grupo: 'Atestados e declarações',
    apelidos: 'aptidao fisica academia escola concurso piscina viagem aviao gestante',
    vias: 1,
    descricao: 'Academia, escola, viagem de gestante',
    referencia: 'cfm-2381-2024',
    aviso: 'Só ateste o que examinou, e registre o exame no prontuário. Não serve como exame de trabalho (ASO), que é do médico do trabalho.',
    campos: [
      ...PACIENTE,
      { id: 'finalidade', rotulo: 'Para quê', dica: 'Ex.: atividade física na escola; viagem de avião com 30 semanas' },
      { id: 'restricao', rotulo: 'Restrições', dica: 'Em branco: sem restrições ao exame de hoje' },
      { id: 'validade', rotulo: 'Validade', dica: 'Se a instituição pedir' },
      ...MEDICO,
    ],
    montar: (v) =>
      juntar([
        'ATESTADO DE SAÚDE',
        `Atesto que ${quem(v)} foi examinado(a) por mim nesta data e, no momento, encontra-se apto(a) para ${t(v.finalidade) || '______________'}, ${t(v.restricao) ? `com as seguintes restrições: ${t(v.restricao)}` : 'sem restrições ao exame clínico de hoje'}.${t(v.validade) ? `\nValidade: ${t(v.validade)}.` : ''}`,
        assinatura(v),
      ]),
  },
  // ------------------------------------------------ relatórios e encaminhamentos
  {
    id: 'relatorio',
    nome: 'Relatório médico',
    grupo: 'Relatórios e encaminhamentos',
    apelidos: 'laudo relatorio circunstanciado inss pericia plano remedio alto custo beneficio',
    vias: 1,
    descricao: 'Para INSS, plano, escola ou remédio especial',
    referencia: 'cfm-2381-2024',
    aviso: 'Descreva fatos: exame, tratamento, evolução e limitações. Dizer se a pessoa tem direito ao benefício é papel do perito, não de quem trata.',
    campos: [
      ...PACIENTE,
      { id: 'destino', rotulo: 'Para quem ou para quê', dica: 'Ex.: perícia do INSS; plano de saúde' },
      { id: 'desde', rotulo: 'Acompanho desde' },
      { id: 'historia', rotulo: 'Quadro e evolução', multilinha: true, dica: 'Começo, sintomas, exame físico, exames com data' },
      { id: 'tratamento', rotulo: 'Tratamento feito e resposta', multilinha: true },
      { id: 'limitacao', rotulo: 'Limitações hoje', multilinha: true, dica: 'O que não consegue fazer. Ex.: não levanta o braço acima do ombro' },
      { id: 'prognostico', rotulo: 'O que se espera', dica: 'Ex.: reavaliar em 60 dias' },
      { id: 'autorizaCid', rotulo: 'O paciente pediu ou autorizou incluir diagnóstico e CID', tipo: 'checkbox' },
      { id: 'cid', rotulo: 'Diagnóstico e CID', dica: 'Só aparece com a autorização marcada' },
      ...MEDICO,
    ],
    montar: (v) =>
      juntar([
        'RELATÓRIO MÉDICO',
        linha('Destino', v.destino),
        `Paciente: ${quem(v)}.${t(v.desde) ? ` Em acompanhamento comigo desde ${t(v.desde)}.` : ''}`,
        v.autorizaCid === 'sim' && t(v.cid) ? `Diagnóstico: ${t(v.cid)} (incluído com autorização expressa do paciente).` : '',
        bloco('QUADRO CLÍNICO E EVOLUÇÃO', v.historia),
        bloco('TRATAMENTO', v.tratamento),
        bloco('LIMITAÇÕES ATUAIS', v.limitacao),
        bloco('PROGNÓSTICO', v.prognostico),
        'Relatório emitido a pedido do(a) paciente.',
        assinatura(v),
      ]),
  },
  {
    id: 'encaminhamento',
    nome: 'Encaminhamento (referência)',
    grupo: 'Relatórios e encaminhamentos',
    apelidos: 'encaminhar especialista ambulatorio regulacao fisioterapia psicologia guia',
    vias: 1,
    descricao: 'Para especialista, fisioterapia ou outro serviço',
    referencia: 'cfm-2381-2024',
    aviso: 'O encaminhamento que anda na regulação tem pergunta clara, o que já foi feito e o sinal de gravidade.',
    campos: [
      ...PACIENTE,
      { id: 'especialidade', rotulo: 'Encaminho para' },
      { id: 'prioridade', rotulo: 'Prioridade', tipo: 'escolha', opcoes: [{ valor: '', nome: 'Não informar' }, { valor: 'Eletiva', nome: 'Eletiva' }, { valor: 'Prioritária', nome: 'Prioritária' }, { valor: 'Urgente', nome: 'Urgente' }] },
      { id: 'pergunta', rotulo: 'Motivo e pergunta', multilinha: true, dica: 'O que você precisa que o outro faça' },
      { id: 'historia', rotulo: 'História e exame físico', multilinha: true },
      { id: 'exames', rotulo: 'Exames com data', multilinha: true },
      { id: 'tratamento', rotulo: 'O que já foi tentado', multilinha: true, dica: 'Remédio, dose, tempo e resposta' },
      { id: 'usa', rotulo: 'Remédios em uso e alergias', multilinha: true },
      { id: 'cid', rotulo: 'Hipótese (CID se o paciente concordar)' },
      ...MEDICO,
    ],
    montar: (v) =>
      juntar([
        'ENCAMINHAMENTO MÉDICO',
        [`Para: ${t(v.especialidade) || '______________'}`, linha('Prioridade', v.prioridade)].filter(Boolean).join('\n'),
        `Paciente: ${quem(v)}.`,
        bloco('MOTIVO', v.pergunta),
        linha('HIPÓTESE', v.cid),
        bloco('HISTÓRIA E EXAME', v.historia),
        bloco('EXAMES', v.exames),
        bloco('TRATAMENTO JÁ FEITO', v.tratamento),
        bloco('EM USO / ALERGIAS', v.usa),
        'Peço, por gentileza, a contrarreferência com a conduta e o plano de seguimento.',
        assinatura(v),
      ]),
  },
  {
    id: 'contrarreferencia',
    nome: 'Contrarreferência',
    grupo: 'Relatórios e encaminhamentos',
    apelidos: 'devolver ubs posto retorno resposta encaminhamento',
    vias: 1,
    descricao: 'Devolver o paciente ao posto com o plano',
    referencia: 'cfm-2381-2024',
    campos: [
      ...PACIENTE,
      { id: 'destino', rotulo: 'Para', dica: 'Ex.: equipe da UBS' },
      { id: 'avaliacao', rotulo: 'Avaliação', multilinha: true },
      { id: 'conduta', rotulo: 'O que foi feito e receitado', multilinha: true },
      { id: 'plano', rotulo: 'O que o posto deve fazer', multilinha: true, dica: 'Exames, metas, prazo' },
      { id: 'volta', rotulo: 'Reencaminhar se', multilinha: true },
      ...MEDICO,
    ],
    montar: (v) =>
      juntar([
        'CONTRARREFERÊNCIA',
        `Para: ${t(v.destino) || 'equipe da UBS'}`,
        `Paciente: ${quem(v)}.`,
        bloco('AVALIAÇÃO', v.avaliacao),
        bloco('CONDUTA', v.conduta),
        bloco('SEGUIMENTO NA UBS', v.plano),
        bloco('REENCAMINHAR SE', v.volta),
        assinatura(v),
      ]),
  },
  {
    id: 'parecer',
    nome: 'Pedido de parecer',
    grupo: 'Relatórios e encaminhamentos',
    apelidos: 'interconsulta avaliacao especialista enfermaria',
    vias: 1,
    descricao: 'Interconsulta dentro do hospital',
    campos: [
      { id: 'id', rotulo: 'Leito e identificação curta', dica: 'Ex.: Leito 8, M, 67 anos' },
      { id: 'especialidade', rotulo: 'Para a equipe de' },
      { id: 'pressa', rotulo: 'Prazo', tipo: 'escolha', opcoes: [{ valor: 'Rotina', nome: 'Rotina' }, { valor: 'Hoje', nome: 'Hoje' }, { valor: 'Agora (avisado por telefone)', nome: 'Agora' }] },
      { id: 'pergunta', rotulo: 'Pergunta', multilinha: true, dica: 'Uma frase. Ex.: indica cateterismo nesta internação?' },
      { id: 'resumo', rotulo: 'Resumo do caso', multilinha: true },
      { id: 'exames', rotulo: 'Exames que importam', multilinha: true },
      { id: 'usa', rotulo: 'Em uso', multilinha: true, dica: 'Anticoagulante, antibiótico (dia), alergias' },
      ...MEDICO.slice(0, 2),
    ],
    montar: (v) =>
      juntar([
        `PEDIDO DE PARECER — ${t(v.especialidade).toUpperCase() || '__________'} · ${hoje()}`,
        [linha('Paciente', v.id), `Prazo: ${t(v.pressa) || 'Rotina'}`].filter(Boolean).join('\n'),
        bloco('PERGUNTA', v.pergunta),
        bloco('RESUMO', v.resumo),
        bloco('EXAMES', v.exames),
        bloco('EM USO', v.usa),
        `${t(v.medico) || 'Nome do médico'} · CRM ${t(v.crm) || '______'}`,
      ]),
  },
  {
    id: 'transferencia',
    nome: 'Pedido de vaga e transferência',
    grupo: 'Relatórios e encaminhamentos',
    apelidos: 'regulacao samu uti vaga transferir ambulancia central de leitos',
    vias: 2,
    descricao: 'Relatório para a regulação e para quem recebe',
    referencia: 'lei-15378-2026',
    aviso: 'Fale por telefone com o médico que vai receber. O registro do atendimento vai junto com o paciente: é direito dele.',
    campos: [
      ...PACIENTE,
      { id: 'recurso', rotulo: 'Precisa de', dica: 'Ex.: UTI adulto; hemodinâmica; neurocirurgia' },
      { id: 'motivo', rotulo: 'Por que aqui não dá', multilinha: true },
      { id: 'diagnostico', rotulo: 'Hipóteses' },
      { id: 'historia', rotulo: 'História com horários', multilinha: true, dica: 'Hora do início, da chegada e de cada piora' },
      { id: 'sinais', rotulo: 'Sinais vitais agora', multilinha: true, dica: 'PA, FC, FR, SpO₂ e oxigênio, glicemia, Glasgow, diurese' },
      { id: 'suporte', rotulo: 'Suporte em uso', multilinha: true, dica: 'Ventilação, droga em bomba com vazão, acessos, sondas' },
      { id: 'feito', rotulo: 'Já feito', multilinha: true, dica: 'Remédio, dose e hora' },
      { id: 'exames', rotulo: 'Exames', multilinha: true },
      { id: 'alergias', rotulo: 'Alergias' },
      { id: 'transporte', rotulo: 'Transporte', tipo: 'escolha', opcoes: [{ valor: '', nome: 'Não informar' }, { valor: 'Suporte básico', nome: 'Suporte básico' }, { valor: 'Suporte avançado, com médico', nome: 'Suporte avançado, com médico' }] },
      { id: 'aceite', rotulo: 'Quem aceitou, onde e a que horas' },
      { id: 'familia', rotulo: 'Paciente ou família informados e de acordo', tipo: 'checkbox' },
      ...MEDICO,
    ],
    montar: (v) =>
      juntar([
        `RELATÓRIO DE TRANSFERÊNCIA — ${hoje()}`,
        `Paciente: ${quem(v)}.`,
        [linha('Precisa de', v.recurso), linha('Hipóteses', v.diagnostico), linha('Alergias', v.alergias)].filter(Boolean).join('\n'),
        bloco('MOTIVO', v.motivo),
        bloco('HISTÓRIA', v.historia),
        bloco('SINAIS VITAIS', v.sinais),
        bloco('SUPORTE', v.suporte),
        bloco('JÁ FEITO', v.feito),
        bloco('EXAMES', v.exames),
        [linha('Transporte', v.transporte), linha('Aceite', v.aceite), v.familia === 'sim' ? 'Paciente ou família informados e de acordo.' : ''].filter(Boolean).join('\n'),
        assinatura(v),
      ]),
  },
  // ------------------------------------------------ termos
  {
    id: 'consentimento',
    nome: 'Termo de consentimento',
    grupo: 'Termos',
    apelidos: 'tcle consentimento informado procedimento autorizacao cirurgia puncao',
    vias: 2,
    descricao: 'Por procedimento, com riscos já escritos',
    referencia: 'cfm-rec-1-2016',
    outrasReferencias: ['lei-15378-2026'],
    aviso: 'O termo não substitui a conversa. Use um para cada procedimento, em duas vias: uma fica com o paciente. Na emergência com risco de morte, faça o necessário e registre no prontuário.',
    aoEscolher: (campo, valor): Record<string, string> => {
      const c = campo === 'modelo' ? CONSENTIMENTOS.find((x) => x.id === valor) : undefined
      return c ? { procedimento: c.nome, descricao: c.descricao, beneficios: c.beneficios, riscos: c.riscos, alternativas: c.alternativas, semfazer: c.semfazer, cuidados: c.cuidados } : {}
    },
    campos: [
      { id: 'modelo', rotulo: 'Começar com o texto de', tipo: 'escolha', dica: 'Preenche os campos abaixo; ajuste ao seu paciente', opcoes: [{ valor: '', nome: 'Em branco' }, ...CONSENTIMENTOS.map((c) => ({ valor: c.id, nome: c.nome }))] },
      ...PACIENTE,
      { id: 'procedimento', rotulo: 'Procedimento' },
      { id: 'motivo', rotulo: 'Por que foi indicado' },
      { id: 'descricao', rotulo: 'Como é feito, quanto dura e o que incomoda', multilinha: true },
      { id: 'beneficios', rotulo: 'O que se espera de bom', multilinha: true },
      { id: 'riscos', rotulo: 'Riscos', multilinha: true },
      { id: 'alternativas', rotulo: 'Outras opções', multilinha: true },
      { id: 'semfazer', rotulo: 'O que pode acontecer sem fazer', multilinha: true },
      { id: 'cuidados', rotulo: 'Cuidados depois', multilinha: true },
      ...MEDICO,
    ],
    montar: (v) =>
      juntar([
        'TERMO DE CONSENTIMENTO LIVRE E ESCLARECIDO',
        `Paciente: ${quem(v)}.`,
        [`Procedimento: ${t(v.procedimento) || '______________'}`, linha('Indicado por', v.motivo)].filter(Boolean).join('\n'),
        bloco('COMO É FEITO', v.descricao),
        bloco('O QUE SE ESPERA', v.beneficios),
        bloco('RISCOS', v.riscos),
        bloco('OUTRAS OPÇÕES', v.alternativas),
        bloco('SE NÃO FOR FEITO', v.semfazer),
        bloco('CUIDADOS DEPOIS', v.cuidados),
        'DECLARAÇÃO DO PACIENTE\nRecebi explicação clara sobre tudo o que está escrito acima, pude fazer perguntas e entendi as respostas. Sei que posso não aceitar, ou mudar de ideia a qualquer momento, sem perder o direito ao cuidado. Autorizo o procedimento.',
        assinaPaciente,
        'DECLARAÇÃO DO MÉDICO\nExpliquei o procedimento, os riscos, os benefícios e as outras opções em linguagem simples, e respondi às dúvidas.',
        assinatura(v),
      ]),
  },
  {
    id: 'recusa',
    nome: 'Termo de recusa de tratamento',
    grupo: 'Termos',
    apelidos: 'recusar exame internacao cirurgia sangue transfusao nao quer',
    vias: 2,
    descricao: 'Quando a pessoa não aceita o que foi indicado',
    referencia: 'cfm-2232-2019',
    outrasReferencias: ['lei-15378-2026'],
    aviso: 'Vale para adulto capaz, acordado e bem informado. Criança, pessoa incapaz, risco para outras pessoas ou gestante: não assine sozinho, chame a direção técnica. Com risco de morte, use duas testemunhas. Parte dessa resolução está em discussão no STF.',
    campos: [
      ...PACIENTE,
      { id: 'recusou', rotulo: 'O que recusou' },
      { id: 'motivoIndicacao', rotulo: 'Por que foi indicado', multilinha: true },
      { id: 'riscos', rotulo: 'Riscos explicados de não fazer', multilinha: true, dica: 'Escreva claro, inclusive risco de morte se houver' },
      { id: 'alternativas', rotulo: 'Opções oferecidas', multilinha: true },
      { id: 'razao', rotulo: 'Motivo dito pelo paciente' },
      { id: 'testemunha1', rotulo: 'Testemunha 1' },
      { id: 'testemunha2', rotulo: 'Testemunha 2' },
      ...MEDICO,
    ],
    montar: (v) =>
      juntar([
        'TERMO DE RECUSA DE TRATAMENTO',
        `Paciente: ${quem(v)}.`,
        `Recusou: ${t(v.recusou) || '______________'}`,
        bloco('POR QUE FOI INDICADO', v.motivoIndicacao),
        bloco('RISCOS DE NÃO FAZER', v.riscos),
        bloco('OPÇÕES OFERECIDAS', v.alternativas),
        linha('Motivo dito pelo paciente', v.razao),
        'DECLARAÇÃO DO PACIENTE\nEstou lúcido(a), recebi explicação clara, entendi os riscos acima e, mesmo assim, não aceito o que foi indicado. Sei que posso mudar de ideia a qualquer momento e voltar a ser atendido(a).',
        assinaPaciente,
        testemunhas(v),
        assinatura(v),
      ]),
  },
  {
    id: 'alta-pedido',
    nome: 'Alta a pedido',
    grupo: 'Termos',
    apelidos: 'alta a pedido evasao quer ir embora contra orientacao',
    vias: 2,
    descricao: 'Quando quer sair antes da hora',
    referencia: 'cfm-2232-2019',
    outrasReferencias: ['lei-15378-2026'],
    aviso: 'O termo não tira a responsabilidade do médico: receite, oriente e marque o retorno mesmo assim. Risco de morte iminente, criança ou pessoa sem condição de decidir: não dê a alta; chame a direção técnica.',
    campos: [
      ...PACIENTE,
      { id: 'diagnostico', rotulo: 'Situação hoje', multilinha: true },
      { id: 'riscos', rotulo: 'Riscos explicados de sair agora', multilinha: true },
      { id: 'receita', rotulo: 'Receita e orientações dadas', multilinha: true },
      { id: 'volta', rotulo: 'Voltar na hora se', multilinha: true },
      { id: 'testemunha1', rotulo: 'Testemunha 1' },
      { id: 'testemunha2', rotulo: 'Testemunha 2' },
      ...MEDICO,
    ],
    montar: (v) =>
      juntar([
        'TERMO DE ALTA A PEDIDO',
        `Paciente: ${quem(v)}.`,
        bloco('SITUAÇÃO HOJE', v.diagnostico),
        bloco('RISCOS DE SAIR AGORA', v.riscos),
        bloco('RECEITA E ORIENTAÇÕES', v.receita),
        bloco('VOLTAR NA HORA SE', v.volta),
        'DECLARAÇÃO DO PACIENTE\nEstou lúcido(a), entendi que a equipe recomenda que eu continue internado(a) ou em observação, conheço os riscos acima e decido sair. Fui informado(a) de que posso voltar a qualquer momento.',
        assinaPaciente,
        testemunhas(v),
        assinatura(v),
      ]),
  },
  {
    id: 'representante',
    nome: 'Indicação de representante',
    grupo: 'Termos',
    apelidos: 'diretivas antecipadas de vontade testamento vital paliativo familia decidir',
    vias: 2,
    descricao: 'Quem decide se o paciente não puder falar',
    referencia: 'lei-15378-2026',
    aviso: 'O paciente pode escolher quem decide por ele e escrever o que aceita ou recusa. Guarde uma via no prontuário.',
    campos: [
      ...PACIENTE,
      { id: 'representante', rotulo: 'Nome do representante' },
      { id: 'contatoRep', rotulo: 'Parentesco e telefone' },
      { id: 'aceita', rotulo: 'O que aceita', multilinha: true, dica: 'Com as palavras do paciente' },
      { id: 'recusa', rotulo: 'O que não quer', multilinha: true },
      ...MEDICO,
    ],
    montar: (v) =>
      juntar([
        'INDICAÇÃO DE REPRESENTANTE E DIRETIVAS DE VONTADE',
        `Eu, ${quem(v)}, lúcido(a) e por minha livre vontade, indico ${t(v.representante) || '______________'}${t(v.contatoRep) ? ` (${t(v.contatoRep)})` : ''} para decidir sobre os meus cuidados de saúde quando eu não puder expressar a minha vontade.`,
        bloco('ACEITO', v.aceita),
        bloco('NÃO QUERO', v.recusa),
        'Sei que posso mudar esta declaração a qualquer momento.',
        assinaPaciente,
        assinatura(v),
      ]),
  },
]

export const getModelo = (id: string) => modelos.find((m) => m.id === id)
