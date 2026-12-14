// Modelos de texto prontos (estilo "bloco de notas"): o usuário edita, completa os ___ e copia.
// Nada digitado aqui é salvo nem enviado. Só os modelos que a pessoa grava em "Meus modelos"
// ficam no aparelho (ver lib/meusModelos.ts), e o app pede para não pôr dados de paciente neles.
// {{DATA}} é trocado pela data de hoje ao abrir o modelo.

export type AreaTexto = 'Clínica' | 'Cirurgia' | 'Obstetrícia' | 'Pediatria'

export type ModeloTexto = {
  id: string
  nome: string
  area: AreaTexto
  descricao: string
  texto: string
  referencia?: string
}

export const AREAS_TEXTO: AreaTexto[] = ['Clínica', 'Cirurgia', 'Obstetrícia', 'Pediatria']

// Exame físico normal reaproveitado (adulto)
const EF_ADULTO = `ECT: BEG, LOTE, CORADO, HIDRATADO, ANICTÉRICO, ACIANÓTICO, AFEBRIL AO TOQUE, EUPNEICO EM AR AMBIENTE
ACV: RCR EM 2T, BNF, SEM SOPROS. TEC < 3 S. PULSOS PERIFÉRICOS PALPÁVEIS E SIMÉTRICOS
AR: MV+ EM AHTX, SEM RA
ABD: PLANO, FLÁCIDO, RHA+, INDOLOR À PALPAÇÃO, SEM VISCEROMEGALIAS, BLUMBERG NEGATIVO
EXT: LIVRES, SEM EDEMA, PANTURRILHAS LIVRES
NEURO: ECG 15, PUPILAS ISOCÓRICAS E FOTORREAGENTES, SEM DÉFICIT FOCAL, SEM SINAIS DE IRRITAÇÃO MENÍNGEA`

const SSVV = `PA ___ mmHg | FC ___ bpm | FR ___ irpm | SatO2 ___% (AA / O2 ___ L/min) | TAX ___ °C | HGT ___ mg/dL`

export const textos: ModeloTexto[] = [
  // ───────────────────────── CLÍNICA ─────────────────────────
  {
    id: 'anamnese-completa',
    nome: 'Anamnese completa',
    area: 'Clínica',
    descricao: 'Admissão com interrogatório sistemático, antecedentes e exame completo',
    texto: `#ADMISSÃO CLÍNICA — {{DATA}} ___h

#ID: ___ ANOS, SEXO ___, NATURAL E PROCEDENTE DE ___, PROFISSÃO ___
#FONTE: PACIENTE / ACOMPANHANTE ___ (CONFIABILIDADE ___)

#QP: ___ HÁ ___

#HDA:
___

#ISDA (INTERROGATÓRIO SISTEMÁTICO):
- GERAL: NEGA FEBRE, PERDA DE PESO, SUDORESE NOTURNA
- CARDIOVASCULAR: NEGA DOR TORÁCICA, DISPNEIA, PALPITAÇÕES, EDEMA
- RESPIRATÓRIO: NEGA TOSSE, EXPECTORAÇÃO, HEMOPTISE
- GASTROINTESTINAL: NEGA NÁUSEAS, VÔMITOS, ALTERAÇÃO DO HÁBITO INTESTINAL, MELENA
- GENITURINÁRIO: NEGA DISÚRIA, POLACIÚRIA, HEMATÚRIA
- NEUROLÓGICO: NEGA CEFALEIA, SÍNCOPE, CONVULSÕES, DÉFICITS
- OSTEOMUSCULAR / PELE: ___

#ANTECEDENTES PESSOAIS:
- COMORBIDADES: ___
- INTERNAÇÕES / CIRURGIAS PRÉVIAS: ___
- TRANSFUSÕES: ___
- VACINAÇÃO: ___
- GO (SE APLICÁVEL): G_P_A_ | DUM ___ | MÉTODO CONTRACEPTIVO ___

#MUC (MEDICAÇÕES DE USO CONTÍNUO):
- ___

#ALERGIAS: ___

#ANTECEDENTES FAMILIARES: ___

#HÁBITOS DE VIDA:
- TABAGISMO: ___ (___ ANOS-MAÇO) | ETILISMO: ___ | OUTRAS SUBSTÂNCIAS: ___
- ATIVIDADE FÍSICA: ___ | ALIMENTAÇÃO: ___

#CONDIÇÕES SOCIOECONÔMICAS: ___

#EXAME FÍSICO:
SSVV: ${SSVV}
PESO ___ kg | ALTURA ___ m | IMC ___ kg/m²
${EF_ADULTO}

#EXAMES LABORATORIAIS:
___

#EXAMES DE IMAGEM / ECG:
___

#HIPÓTESES DIAGNÓSTICAS:
1. ___
2. ___

#CONDUTA:
- DIETA: ___
- ___
- PROFILAXIA DE TEV: ___ (AVALIAR RISCO)
- EXAMES SOLICITADOS: ___
- EXPLICO HIPÓTESES DIAGNÓSTICAS E PLANO TERAPÊUTICO AO PACIENTE / ACOMPANHANTE, QUE DEMONSTRA COMPREENSÃO E CONSENTE`,
  },
  {
    id: 'evolucao-clinica',
    nome: 'Evolução de enfermaria clínica',
    area: 'Clínica',
    descricao: 'Evolução diária com dispositivos, balanço, exames e plano por problema',
    texto: `#EVOLUÇÃO CLÍNICA — {{DATA}} | ___º DIH

#ID: ___ ANOS, SEXO ___
#ADM: ___/___ (MOTIVO: ___)

#HD:
1. ___
2. ___

#COMORBIDADES: ___
#ALERGIAS: ___
#MUC: ___

#ATB EM USO: ___ (D___ — INÍCIO ___/___) | CULTURAS: ___
#DISPOSITIVOS: AVP ___ | CVC ___ (D___) | SVD ___ (D___) | SNE ___
#PROFILAXIAS: TEV ___ | LESÃO POR PRESSÃO ___

#EVOLUÇÃO (S):
PACIENTE ___, REFERE ___. NEGA ___. ACEITANDO DIETA ___. DIURESE E EVACUAÇÕES ___.

#PARÂMETROS DAS ÚLTIMAS 24H:
PA ___-___ mmHg | FC ___-___ bpm | FR ___-___ irpm | SatO2 ___-___% | TAX ___-___ °C | HGT ___-___ mg/dL
DIURESE ___ mL | BH ___ mL | EVACUAÇÕES ___

#EXAME FÍSICO:
${EF_ADULTO}

#EXAMES LABORATORIAIS (___/___ → ___/___):
HB ___ | HT ___ | LEUCO ___ | PLAQ ___ | UR ___ | CR ___ | NA ___ | K ___ | PCR ___
___

#EXAMES DE IMAGEM:
___

#AVALIAÇÃO E PLANO POR PROBLEMA:
1. ___: ___
2. ___: ___

#CONDUTA:
- ___
- PENDÊNCIAS: ___
- COMUNICAR PLANTONISTA SE INTERCORRÊNCIAS`,
  },
  {
    id: 'pronto-socorro',
    nome: 'Atendimento no pronto-socorro',
    area: 'Clínica',
    descricao: 'Ficha de emergência com classificação de risco, reavaliação e desfecho',
    texto: `#ATENDIMENTO PS — {{DATA}} ___h | CLASSIFICAÇÃO DE RISCO: ___

#ID: ___ ANOS, SEXO ___
#QP: ___ HÁ ___

#HDA:
___

#COMORBIDADES: ___ | #MUC: ___ | #ALERGIAS: ___

#EXAME FÍSICO:
SSVV: ${SSVV}
${EF_ADULTO}

#HD: ___

#CONDUTA INICIAL:
- ___
- EXAMES: ___

#REAVALIAÇÃO (___h):
PACIENTE ___. SSVV: ___. EXAMES: ___

#DESFECHO: ALTA COM ORIENTAÇÕES / OBSERVAÇÃO / INTERNAÇÃO EM ___ / TRANSFERÊNCIA PARA ___
- ORIENTO SINAIS DE ALARME E RETORNO IMEDIATO SE PIORA
- ENCAMINHO PARA SEGUIMENTO EM ___`,
  },
  {
    id: 'intercorrencia',
    nome: 'Intercorrência de plantão',
    area: 'Clínica',
    descricao: 'Registro de chamado da enfermagem, avaliação, conduta e reavaliação',
    texto: `#INTERCORRÊNCIA — {{DATA}} ___h

CHAMADO PELA EQUIPE DE ENFERMAGEM DEVIDO A ___.
PACIENTE INTERNADO(A) POR ___, ___º DIH.

#AO EXAME:
SSVV: ${SSVV}
___

#IMPRESSÃO: ___

#CONDUTA:
- ___
- EXAMES SOLICITADOS: ___
- COMUNICADO AO MÉDICO ASSISTENTE / ROTINA: ___

#REAVALIAÇÃO (___h): ___`,
  },
  {
    id: 'consulta-ambulatorial',
    nome: 'Consulta ambulatorial / UBS (SOAP)',
    area: 'Clínica',
    descricao: 'Consulta de seguimento: subjetivo, objetivo, avaliação e plano',
    texto: `#CONSULTA — {{DATA}}

#ID: ___ ANOS, SEXO ___ | MOTIVO: ___ / SEGUIMENTO DE ___

S: ___
- ADESÃO AO TRATAMENTO: ___ | EFEITOS ADVERSOS: ___
- MUC: ___

O:
${SSVV}
PESO ___ kg | IMC ___ kg/m² | CA ___ cm
___
EXAMES TRAZIDOS (___/___): ___

A:
1. ___ (CONTROLADO / NÃO CONTROLADO)
2. ___

P:
- ___
- EXAMES: ___
- RASTREIOS / VACINAS EM DIA: ___
- RETORNO EM ___`,
  },
  {
    id: 'alta-clinica',
    nome: 'Resumo de alta clínica',
    area: 'Clínica',
    descricao: 'Resumo de internação para a alta e a contrarreferência',
    texto: `#RESUMO DE ALTA — {{DATA}}

PACIENTE ___ ANOS, SEXO ___, ADMITIDO(A) EM ___/___ POR ___.
DURANTE A INTERNAÇÃO: ___
PROCEDIMENTOS / EXAMES RELEVANTES: ___
EVOLUI CLÍNICA E HEMODINAMICAMENTE ESTÁVEL, ___. RECEBE ALTA HOSPITALAR.

#DIAGNÓSTICOS DE ALTA:
1. ___

#PRESCRIÇÃO DE ALTA:
1. ___

#ORIENTAÇÕES:
- SINAIS DE ALARME PARA RETORNO IMEDIATO: ___
- SEGUIMENTO: UBS / AMBULATÓRIO DE ___ EM ___ DIAS, COM ___`,
  },
  {
    id: 'obito',
    nome: 'Constatação de óbito',
    area: 'Clínica',
    descricao: 'Registro do exame de constatação e das comunicações',
    texto: `#CONSTATAÇÃO DE ÓBITO — {{DATA}} ___h

CHAMADO PARA AVALIAR PACIENTE INTERNADO(A) POR ___.
AO EXAME: AUSÊNCIA DE PULSOS CENTRAIS, AUSÊNCIA DE BULHAS CARDÍACAS E DE MURMÚRIO VESICULAR À AUSCULTA, APNEIA, PUPILAS MIDRIÁTICAS E ARREATIVAS, AUSÊNCIA DE RESPOSTA A ESTÍMULOS.
CONSTATADO ÓBITO ÀS ___h.

- FAMÍLIA COMUNICADA (___) ÀS ___h
- DECLARAÇÃO DE ÓBITO: EMITIDA / ENCAMINHADO AO SVO / IML (MOTIVO: ___)
- CAUSAS (PARTE I E II DA DO): ___`,
  },

  // ───────────────────────── CIRURGIA ─────────────────────────
  {
    id: 'evolucao-cirurgica',
    nome: 'Evolução de enfermaria cirúrgica',
    area: 'Cirurgia',
    descricao: 'Pós-operatório com ferida, drenos, dieta, dor e eliminações',
    texto: `#EVOLUÇÃO CLÍNICA CIRÚRGICA — {{DATA}} | ___º DIH | ___º DPO

#ID: ___ ANOS, SEXO ___
#ADM: ___/___

#HD: ___
#CIRURGIA: ___ EM ___/___ (ACHADOS: ___)

#COMORBIDADES: ___
#ALERGIAS: ___
#MUC: ___

#ATB EM USO: ___ (D___) | PROFILÁTICO / TERAPÊUTICO
#PROFILAXIA DE TEV: ___
#DRENOS / SONDAS: ___ (DÉBITO ___ mL/24h, ASPECTO ___)

#EVOLUÇÃO:
PACIENTE ___, REFERE DOR EVA ___/10, ___. DIETA ___ COM BOA / MÁ ACEITAÇÃO. NÁUSEAS / VÔMITOS: ___. FLATOS ___, EVACUAÇÃO ___, DIURESE ___. DEAMBULANDO: ___.

#EXAME FÍSICO:
ECT: BEG, LOTE, CORADO, HIDRATADO, ANICTÉRICO, ACIANÓTICO, AFEBRIL, EUPNEICO
ACV: RCR EM 2T, BNF, SEM SOPROS
AR: MV+ EM AHTX, SEM RA
ABD: ___, FLÁCIDO, RHA ___, DOLOROSO À PALPAÇÃO PERI-INCISIONAL, SEM SINAIS DE PERITONITE
FERIDA OPERATÓRIA: ÍNTEGRA, SECA, SEM HIPEREMIA, SECREÇÃO OU DEISCÊNCIA
EXT: LIVRES, SEM EDEMA, PANTURRILHAS LIVRES
NEURO: ECG 15, SEM DÉFICIT FOCAL

#PARÂMETROS DAS ÚLTIMAS 24H:
PA ___-___ mmHg | FC ___-___ bpm | FR ___-___ irpm | SatO2 ___-___% | TAX ___-___ °C | HGT ___
DIURESE ___ mL | BH ___ mL

#EXAMES LABORATORIAIS:
___

#EXAMES DE IMAGEM:
___

#CONDUTA:
- DIETA: ___ (PROGREDIR CONFORME ACEITAÇÃO)
- ANALGESIA: ___
- ESTÍMULO À DEAMBULAÇÃO E FISIOTERAPIA RESPIRATÓRIA
- CURATIVO: ___
- DRENO: ___ (RETIRAR SE ___)
- PREVISÃO DE ALTA: ___`,
  },
  {
    id: 'pre-operatorio',
    nome: 'Avaliação pré-operatória',
    area: 'Cirurgia',
    descricao: 'Checagem antes da cirurgia: risco, jejum, exames, reserva e consentimento',
    texto: `#AVALIAÇÃO PRÉ-OPERATÓRIA — {{DATA}}

#ID: ___ ANOS, SEXO ___ | PESO ___ kg
#DIAGNÓSTICO: ___
#CIRURGIA PROPOSTA: ___ (ELETIVA / URGÊNCIA) | DATA ___/___

#COMORBIDADES: ___
#MUC: ___ (SUSPENDER / MANTER: ___)
#ANTICOAGULANTES / ANTIAGREGANTES: ___ (ÚLTIMA DOSE ___)
#ALERGIAS: ___
#CIRURGIAS / ANESTESIAS PRÉVIAS E INTERCORRÊNCIAS: ___
#VIA AÉREA / CAPACIDADE FUNCIONAL: ___

#EXAME FÍSICO:
SSVV: ${SSVV}
${EF_ADULTO}

#EXAMES PRÉ-OPERATÓRIOS: ___
#RISCO: ASA ___ | RISCO CARDIOVASCULAR ___

#CHECAGEM:
- JEJUM DESDE ___h
- TERMO DE CONSENTIMENTO ASSINADO: ___
- RESERVA DE HEMOCOMPONENTES: ___
- ANTIBIOTICOPROFILAXIA: ___
- LATERALIDADE MARCADA: ___
- AVALIAÇÃO DA ANESTESIOLOGIA: ___`,
  },

  // ───────────────────────── OBSTETRÍCIA ─────────────────────────
  {
    id: 'triagem-obstetrica',
    nome: 'Triagem obstétrica',
    area: 'Obstetrícia',
    descricao: 'Atendimento na emergência obstétrica com exame completo e conduta',
    texto: `#TRIAGEM OBSTÉTRICA — {{DATA}} ___h

G___P___A___ (PN ___ / PC ___)
IG PELA DUM (___/___/___): ___S___D
IG PELA USG (___/___/___, ___S___D): ___S___D

#QP: ___

#COMORBIDADES: ___
#EM USO: ___
#ALERGIAS: ___
#TABAGISMO / ETILISMO / DROGAS: ___

#PRÉ-NATAL: ___ CONSULTAS | TS ___ | SOROLOGIAS ___ (SÍFILIS, HIV, HEPATITES) | GBS ___
#MOVIMENTAÇÃO FETAL: ___ | PERDAS VAGINAIS: ___ (LÍQUIDO / SANGUE)

#AO EXAME:
ECT: BEG, CORADA, HIDRATADA, LOTE, AFEBRIL
SSVV: PA ___ mmHg | FC ___ bpm | TAX ___ °C
ABD: GRAVÍDICO, AFU ___ cm, TÔNUS UTERINO FISIOLÓGICO, ESTÁTICA ___
DINÂMICA UTERINA: ___ EM 10 MIN
BCF: ___ bpm
ESPECULAR (SE INDICADO): ___
TV: ___ (COLO ___, DILATAÇÃO ___ cm, APAGAMENTO ___%, ALTURA ___ DE LEE, BOLSA ___)
MMII: EDEMA ___/4+, PANTURRILHAS LIVRES

#HD: GESTAÇÃO TÓPICA DE ___S___D + ___

#CONDUTA:
- ___
- ORIENTO HIPÓTESE DIAGNÓSTICA E PLANO PROPOSTO — DEMONSTRA COMPREENSÃO E CONSENTE
- RETORNO IMEDIATO SE CONTRAÇÕES REGULARES, PERDA DE LÍQUIDO, SANGRAMENTO, REDUÇÃO DA MOVIMENTAÇÃO FETAL, CEFALEIA, ESCOTOMAS OU DOR EPIGÁSTRICA
- MANTER ACOMPANHAMENTO PRÉ-NATAL`,
  },
  {
    id: 'pre-parto',
    nome: 'Evolução pré-parto',
    area: 'Obstetrícia',
    descricao: 'Gestante internada: vigilância, indução e trabalho de parto',
    texto: `#EVOLUÇÃO PRÉ-PARTO — {{DATA}} ___h

G___P___A___
IG PELA DUM (___/___/___): ___S___D
IG PELA USG (___/___/___, ___S___D): ___S___D

#HD: GESTAÇÃO TÓPICA DE ___S___D + ___
#ADMISSÃO: ___/___ ___h
#EM USO: ___
#PRÉ-NATAL: ___ CONSULTAS | TS ___ | SOROLOGIAS ___ | GBS ___
#COMORBIDADES: ___ | #ALERGIAS: ___
#TABAGISMO / ETILISMO / DROGAS: ___

#EXAMES LABORATORIAIS: ___
#EXAMES DE IMAGEM: ___
#INDUÇÃO (SE HOUVER): MÉTODO ___ INICIADO ___/___ ___h | DOSE / ETAPA ATUAL ___

#EVOLUÇÃO:
PACIENTE CLINICAMENTE ESTÁVEL. NEGA CEFALEIA, ESCOTOMAS, DOR EPIGÁSTRICA, PERDAS VAGINAIS E SANGRAMENTO. REFERE MOVIMENTAÇÃO FETAL PRESENTE E ___ CONTRAÇÕES. DIURESE E EVACUAÇÕES PRESENTES.

#AO EXAME:
ECT: BEG, CORADA, HIDRATADA, LOTE
SSVV: PA ___ mmHg | FC ___ bpm | TAX ___ °C
ABD: GRAVÍDICO, TÔNUS UTERINO FISIOLÓGICO
DINÂMICA UTERINA: ___ EM 10 MIN
BCF: ___ bpm
TV: ___ (DILATAÇÃO ___ cm, APAGAMENTO ___%, ALTURA ___, BOLSA ___)
MMII: EDEMA ___/4+, PANTURRILHAS LIVRES, HOMANS E BANDEIRA NEGATIVOS

#CONDUTA:
- VIGILÂNCIA MATERNO-FETAL
- ___
- ORIENTO HIPÓTESE DIAGNÓSTICA E PLANO PROPOSTO — DEMONSTRA COMPREENSÃO E CONSENTE
- ORIENTO PARTO VAGINAL X CESÁREA, VANTAGENS, DESVANTAGENS E RISCOS, E MÉTODOS DE INDUÇÃO (MISOPROSTOL, SONDA DE FOLEY/KRAUSE, AMNIOTOMIA, OCITOCINA EV) — DEMONSTRA COMPREENSÃO E CONSENTE`,
  },
  {
    id: 'descricao-parto-vaginal',
    nome: 'Descrição de parto vaginal',
    area: 'Obstetrícia',
    descricao: 'Nascimento, terceiro período, revisão do canal e cuidados imediatos',
    referencia: 'ms-parto-normal-2017',
    texto: `#DESCRIÇÃO DE PARTO VAGINAL — {{DATA}}

GESTANTE EVOLUI PARA PARTO VAGINAL EM POSIÇÃO ___, ÀS ___h. ANALGESIA: ___.
RN ÚNICO, VIVO, ___ (APRESENTAÇÃO), SEXO ___, ___ CIRCULAR DE CORDÃO, COM BOA VITALIDADE (APGAR ___/___, PELA PEDIATRIA). LÍQUIDO AMNIÓTICO ___.
REALIZADO CONTATO PELE A PELE IMEDIATO E CLAMPEAMENTO OPORTUNO DO CORDÃO (APÓS ___ MIN).
ADMINISTRADA OCITOCINA 10 UI IM APÓS O NASCIMENTO. DEQUITAÇÃO ___ ÀS ___h, PLACENTA ÍNTEGRA E MEMBRANAS APARENTEMENTE COMPLETAS.
REVISÃO DO CANAL DE PARTO: ___ (SEM LACERAÇÕES / LACERAÇÃO DE ___º GRAU EM ___). ANESTESIA LOCAL COM ___. RAFIA COM FIO ___.
PERDA SANGUÍNEA ESTIMADA: ___ mL. ÚTERO CONTRAÍDO AO FINAL.
PUÉRPERA ORIENTADA SOBRE CUIDADOS PÓS-PARTO E AMAMENTAÇÃO.

#CONDUTA:
- ENCAMINHAR AO ALOJAMENTO CONJUNTO
- VIGIAR SANGRAMENTO TRANSVAGINAL E TÔNUS UTERINO
- ___`,
  },
  {
    id: 'puerperio-vaginal',
    nome: 'Evolução de puerpério — parto vaginal',
    area: 'Obstetrícia',
    descricao: 'Alojamento conjunto após parto vaginal',
    texto: `#EVOLUÇÃO PUERPÉRIO — {{DATA}}

G___P___A___ — PARTO VAGINAL EM ___/___ ÀS ___h | IG ___S___D
ALERGIAS: ___ | COMORBIDADES: ___
TS MATERNO: ___ (SE RH NEGATIVO: COOMBS INDIRETO ___ / TS DO RN ___ / IMUNOGLOBULINA ANTI-D ___)
SOROLOGIAS DO PARTO: ___

#HD: PUERPÉRIO IMEDIATO — ___º DIA PÓS-PARTO VAGINAL
#EM USO: ___

PACIENTE NEGA QUEIXAS. NEGA CEFALEIA, FEBRE E SANGRAMENTO AUMENTADO. DIURESE, EVACUAÇÕES, APETITE E DEAMBULAÇÃO PRESENTES. AMAMENTAÇÃO: ___.

#AO EXAME:
ECT: BEG, LOTE, CORADA, HIDRATADA, AFEBRIL
SSVV: PA ___ mmHg | FC ___ bpm | TAX ___ °C
MAMAS: LACTANTES, SEM SINAIS FLOGÍSTICOS, SEM FISSURAS
ACV: RCR EM 2T, BNF, SEM SOPROS
ABD: SEMIGLOBOSO, FLÁCIDO, RHA+, ÚTERO CONTRAÍDO ___ (INFRAUMBILICAL)
GU: LÓQUIOS ___ EM QUANTIDADE FISIOLÓGICA, SEM ODOR. PERÍNEO ___ (RAFIA ÍNTEGRA, SEM EDEMA OU HEMATOMA)
MMII: SEM EDEMA, SEM SINAIS DE TVP

#CONDUTA:
- ___
- ALTA HOSPITALAR / MANTER EM ALOJAMENTO CONJUNTO
- ORIENTO AMAMENTAÇÃO, CUIDADOS COM O PERÍNEO, PLANEJAMENTO REPRODUTIVO E SINAIS DE ALARME (FEBRE, SANGRAMENTO AUMENTADO, LÓQUIOS FÉTIDOS, CEFALEIA, DOR OU INCHAÇO NAS PERNAS)
- CONSULTA PUERPERAL NA UBS EM ___ DIAS`,
  },
  {
    id: 'puerperio-cesarea',
    nome: 'Evolução de puerpério — cesárea',
    area: 'Obstetrícia',
    descricao: 'Pós-operatório de cesárea no alojamento conjunto',
    texto: `#EVOLUÇÃO PUERPÉRIO — {{DATA}}

G___P___A___ — CESÁREA EM ___/___ ÀS ___h (INDICAÇÃO: ___) | IG ___S___D
ALERGIAS: ___ | COMORBIDADES: ___
TS MATERNO: ___ (SE RH NEGATIVO: COOMBS INDIRETO ___ / TS DO RN ___ / IMUNOGLOBULINA ANTI-D ___)
SOROLOGIAS DO PARTO: ___

#HD: PUERPÉRIO IMEDIATO — ___º DPO DE CESÁREA
#EM USO: ___ (ATB: ___)

PACIENTE NEGA QUEIXAS. DOR EVA ___/10. FLATOS ___, DIURESE, APETITE E DEAMBULAÇÃO PRESENTES. AMAMENTAÇÃO: ___.

#AO EXAME:
ECT: BEG, LOTE, CORADA, HIDRATADA, AFEBRIL
SSVV: PA ___ mmHg | FC ___ bpm | TAX ___ °C
MAMAS: LACTANTES, SEM SINAIS FLOGÍSTICOS, SEM FISSURAS
ACV: RCR EM 2T, BNF, SEM SOPROS
ABD: SEMIGLOBOSO, FLÁCIDO, RHA+, ÚTERO CONTRAÍDO ___ (INFRAUMBILICAL)
FERIDA OPERATÓRIA: ÍNTEGRA, SECA, SEM SINAIS FLOGÍSTICOS
GU: LÓQUIOS ___ EM QUANTIDADE FISIOLÓGICA, SEM ODOR
MMII: SEM EDEMA, SEM SINAIS DE TVP

#CONDUTA:
- ___
- ALTA HOSPITALAR / MANTER EM ALOJAMENTO CONJUNTO
- ORIENTO CUIDADOS COM A FERIDA OPERATÓRIA, AMAMENTAÇÃO, PLANEJAMENTO REPRODUTIVO E SINAIS DE ALARME (FEBRE, SECREÇÃO NA FERIDA, SANGRAMENTO AUMENTADO, CEFALEIA, DOR OU INCHAÇO NAS PERNAS)
- RETIRADA DE PONTOS / REVISÃO NA UBS EM ___ DIAS`,
  },
  {
    id: 'alta-parto',
    nome: 'Resumo de alta — parto',
    area: 'Obstetrícia',
    descricao: 'Dois resumos prontos: parto vaginal e cesárea',
    texto: `#RESUMO DE ALTA — PARTO VAGINAL
PACIENTE G___P___A___ DEU ENTRADA NO SERVIÇO EM ___/___ COM IG DE ___S___D EM ___ E EVOLUIU COM PARTO VAGINAL EM ___/___, SEM DISTÓCIAS E SEM INTERCORRÊNCIAS. RN ___, APGAR ___/___, PESO ___ g. PACIENTE EVOLUI CLÍNICA E HEMODINAMICAMENTE ESTÁVEL EM ALOJAMENTO CONJUNTO. RECEBE ALTA SEM QUEIXAS, COM SINAIS VITAIS ESTÁVEIS E ORIENTAÇÕES DE RETORNO.

______________________________________________

#RESUMO DE ALTA — CESÁREA
PACIENTE G___P___A___ DEU ENTRADA NO SERVIÇO EM ___/___ E FOI SUBMETIDA A CESÁREA EM ___/___ COM IG DE ___S___D DEVIDO A ___. PROCEDIMENTO SEM INTERCORRÊNCIAS. RN ___, APGAR ___/___, PESO ___ g. PACIENTE EVOLUI CLÍNICA E HEMODINAMICAMENTE ESTÁVEL EM ALOJAMENTO CONJUNTO. RECEBE ALTA SEM QUEIXAS, COM SINAIS VITAIS ESTÁVEIS E ORIENTAÇÕES DE RETORNO.`,
  },
  {
    id: 'abortamento',
    nome: 'Abortamento — evolução e alta',
    area: 'Obstetrícia',
    descricao: 'Evolução pós-esvaziamento uterino e resumo de alta',
    texto: `#EVOLUÇÃO ABORTAMENTO — {{DATA}}

G___P___A___ — IG ___S___D
COMORBIDADES: ___ | ALERGIAS: ___
TS: ___ (SE RH NEGATIVO: IMUNOGLOBULINA ANTI-D ___)

#HD: ABORTAMENTO ___ (INCOMPLETO / RETIDO / GESTAÇÃO ANEMBRIONADA) — PÓS-___ (AMIU / CURETAGEM)
#EM USO: ___

PACIENTE ADMITIDA EM ___/___ PROCEDENTE DE ___ COM ___. REALIZADO ___ (PREPARO DE COLO COM ___ E) ___ NESTE SERVIÇO EM ___/___, SEM INTERCORRÊNCIAS. MATERIAL ENVIADO PARA ANATOMOPATOLÓGICO: ___. HOJE EVOLUI SEM QUEIXAS, COM DIURESE, DEAMBULAÇÃO E APETITE PRESENTES.

#AO EXAME:
ECT: BEG, LOTE, CORADA, HIDRATADA, AFEBRIL
SSVV: PA ___ mmHg | FC ___ bpm | TAX ___ °C
ACV: RCR EM 2T, BNF, SEM SOPROS
AR: MV+ EM AHTX, SEM RA
ABD: FLÁCIDO, RHA+, INDOLOR, ÚTERO ___
GU: SANGRAMENTO ___ EM PEQUENA QUANTIDADE, SEM ODOR
MMII: SEM SINAIS DE TVP

#CONDUTA:
- ALTA HOSPITALAR
- ORIENTO PLANEJAMENTO REPRODUTIVO E SINAIS DE ALARME (FEBRE, DOR, SANGRAMENTO AUMENTADO, SECREÇÃO FÉTIDA)
- RETORNO À UBS EM ___ DIAS / RESULTADO DO ANATOMOPATOLÓGICO

______________________________________________

#RESUMO DE ALTA — ABORTAMENTO
PACIENTE G___P___A___ DEU ENTRADA NO SERVIÇO EM ___/___ COM QUEIXA DE ___ E USG TRANSVAGINAL EVIDENCIANDO ___. REALIZADO ___ EM ___/___, PROCEDIMENTO SEM INTERCORRÊNCIAS. PACIENTE EVOLUI CLÍNICA E HEMODINAMICAMENTE ESTÁVEL EM LEITO DE ENFERMARIA. RECEBE ALTA SEM QUEIXAS E COM SINAIS VITAIS ESTÁVEIS.`,
  },
  {
    id: 'pnar',
    nome: 'Pré-natal de alto risco (PNAR)',
    area: 'Obstetrícia',
    descricao: 'Consulta no ambulatório de alto risco com exames por trimestre e vacinas',
    referencia: 'caderneta-gestante-2026',
    texto: `#PRÉ-NATAL DE ALTO RISCO — {{DATA}}

GESTAÇÃO TÓPICA DE ___S___D (USG ___/___/___ COM ___S___D) | G___P___A___ | CS ___
ENCAMINHADA AO PNAR DEVIDO A ___

#QUEIXAS: ___. NEGA PERDAS VAGINAIS E SANGRAMENTO. MOVIMENTAÇÃO FETAL ___.
#EM USO: ___

#GESTAÇÕES ANTERIORES: ___ (VIA DE PARTO, IG, INTERCORRÊNCIAS)
#COMORBIDADES MATERNAS: ___
#CIRURGIAS: ___
#ANTECEDENTES PATERNOS: ___
#HISTÓRIA FAMILIAR DE MALFORMAÇÃO / CARDIOPATIA CONGÊNITA: ___
#TABAGISMO: ___ | ETILISMO: ___ | OUTRAS SUBSTÂNCIAS: ___
#ALERGIAS: ___

#EXAMES DE IMAGEM:
- USG 1º TRIMESTRE / MORFOLÓGICA (___/___): ___
- USG MORFOLÓGICA 2º TRIMESTRE (___/___): ___
- ECOCARDIOGRAMA FETAL (___/___): ___
- USG OBSTÉTRICA / DOPPLER (___/___): ___

#EXAMES LABORATORIAIS:
- 1º TRIMESTRE (___/___): TS ___ | HB/HT ___ | GJ ___ | SÍFILIS ___ | HIV ___ | HBsAg ___ | HCV ___ | TOXO ___ | EAS/URO ___
- 2º TRIMESTRE (___/___): TOTG 75 g ___ | ___
- 3º TRIMESTRE (___/___): SÍFILIS ___ | HIV ___ | HBsAg ___ | HB/HT ___ | ___

#VACINAS: dTpa ___ | INFLUENZA ___ | HEPATITE B ___ | VSR ___ | COVID-19 ___

#AO EXAME:
BEG, EUPNEICA | PA ___ mmHg | PESO ___ kg (GANHO ___ kg)
AFU ___ cm | BCF ___ bpm | DU ___ | TÔNUS FISIOLÓGICO | TV: ___
MMII: EDEMA ___/4+

#CONDUTA:
- ___
- EXAMES SOLICITADOS: ___
- ORIENTAÇÕES SOBRE PRÉ-NATAL DE ALTO RISCO E SINAIS DE ALARME
- MANTER ACOMPANHAMENTO CONCOMITANTE NA UBS DE ORIGEM
- RETORNO EM ___ SEMANAS`,
  },

  // ───────────────────────── PEDIATRIA ─────────────────────────
  {
    id: 'admissao-pediatrica',
    nome: 'Admissão em enfermaria pediátrica',
    area: 'Pediatria',
    descricao: 'Anamnese pediátrica com gestação, nascimento, vacinas e desenvolvimento',
    texto: `#ADMISSÃO PEDIÁTRICA — {{DATA}} | ___º DIH

#ID: ___ (IDADE), SEXO ___ | PESO ___ kg | ESTATURA ___ cm | PROCEDENTE DE ___
#INFORMANTE: ___ (GENITORA / RESPONSÁVEL)

#QP: ___ HÁ ___

#HDA (___/___/2026):
___

#ANTECEDENTES GESTACIONAIS E NEONATAIS: PRÉ-NATAL ___ | PARTO ___ COM ___S | PESO AO NASCER ___ g | APGAR ___/___ | INTERCORRÊNCIAS NEONATAIS ___
#ALIMENTAÇÃO: ___ (ALEITAMENTO MATERNO ___ / FÓRMULA / DIETA DA FAMÍLIA)
#VACINAÇÃO: ___ (CADERNETA CONFERIDA: SIM / NÃO)
#DESENVOLVIMENTO NEUROPSICOMOTOR: ___
#ANTECEDENTES PATOLÓGICOS: ___ | INTERNAÇÕES PRÉVIAS: ___
#ALERGIAS: ___
#ANTECEDENTES FAMILIARES: ___
#CONDIÇÕES DE MORADIA / CRECHE / CONTACTANTES: ___

#EM USO DE: ___ (D___)

#AO EXAME FÍSICO:
SSVV: FC ___ bpm | FR ___ irpm | SatO2 ___% | TAX ___ °C | PA ___ mmHg | HGT ___
ECT: BEG, ATIVO E REATIVO, CORADO, HIDRATADO, ANICTÉRICO, ACIANÓTICO, AFEBRIL, EUPNEICO, TEC < 2 S
OROFARINGE: SEM ALTERAÇÕES
OTOSCOPIA: SEM ALTERAÇÕES
ACV: RCR EM 2T, BNF, SEM SOPROS, PULSOS CHEIOS
AR: MV+ EM AHTX, SEM RA, SEM ESFORÇO RESPIRATÓRIO
ABD: FLÁCIDO, RHA+, INDOLOR, SEM VISCEROMEGALIAS
EXT: BEM PERFUNDIDAS, SEM EDEMA
NEURO: ATIVO, SEM SINAIS DE IRRITAÇÃO MENÍNGEA, FONTANELA ___ (SE APLICÁVEL)
PELE: ___

#EXAMES COMPLEMENTARES: ___

#HD: ___

#CONDUTA:
- DIETA: ___ + ACOMPANHAMENTO DA NUTRIÇÃO
- HIDROELETROLÍTICO: ___
- INFECCIOSO: ___
- RESPIRATÓRIO: ___
- SINTOMÁTICOS (DOSE POR kg): ___
- EXAMES: ___
- SUPORTE: AOS CUIDADOS DA ENFERMAGEM PEDIÁTRICA. COMUNICAR PLANTONISTA SE INTERCORRÊNCIAS
- EXPLICO HIPÓTESES DIAGNÓSTICAS E CONDUTA À GENITORA / RESPONSÁVEL, QUE DEMONSTRA COMPREENSÃO E CONSENTE`,
  },
  {
    id: 'evolucao-pediatrica',
    nome: 'Evolução pediátrica',
    area: 'Pediatria',
    descricao: 'Evolução diária com peso, aceitação, balanço e plano por sistema',
    texto: `#EVOLUÇÃO PEDIÁTRICA — {{DATA}} | ___º DIH

#ID: ___ (IDADE) | PESO ___ kg (ADMISSÃO ___ kg)
#HD: ___
#EM USO: ___ (ATB D___)
#ALERGIAS: ___

#EVOLUÇÃO:
PACIENTE EM LEITO DE ENFERMARIA ACOMPANHADO(A) DE ___, EM ___ ESTADO GERAL, ___ EM AR AMBIENTE / O2 ___ L/min, ___. ACEITANDO ___ DA DIETA VIA ORAL. DIURESE ___ E EVACUAÇÕES ___. RESPONSÁVEL REFERE ___.

#PARÂMETROS DAS ÚLTIMAS 24H:
FC ___-___ bpm | FR ___-___ irpm | SatO2 ___-___% | TAX ___-___ °C | PICOS FEBRIS: ___
DIURESE ___ mL (___ mL/kg/h) | BH ___ mL

#AO EXAME FÍSICO:
ECT: BEG, ATIVO E REATIVO, CORADO, HIDRATADO, ANICTÉRICO, ACIANÓTICO, AFEBRIL, EUPNEICO, TEC < 2 S
ACV: RCR EM 2T, BNF, SEM SOPROS
AR: MV+ EM AHTX, SEM RA, SEM ESFORÇO RESPIRATÓRIO
ABD: FLÁCIDO, RHA+, INDOLOR, SEM VISCEROMEGALIAS
NEURO: ATIVO, SEM SINAIS DE IRRITAÇÃO MENÍNGEA

#EXAMES: ___

#CONDUTA:
- DIETA: ___
- HIDROELETROLÍTICO: ___
- INFECCIOSO: ___
- RESPIRATÓRIO: ___
- SINTOMÁTICOS: ___
- PREVISÃO DE ALTA: ___
- EXPLICO EVOLUÇÃO E CONDUTA AO RESPONSÁVEL, QUE COMPREENDE E CONSENTE`,
  },
  {
    id: 'puericultura',
    nome: 'Consulta de puericultura',
    area: 'Pediatria',
    descricao: 'Consulta de rotina da criança: crescimento, desenvolvimento, vacinas e orientações',
    referencia: 'pni-2026',
    texto: `#PUERICULTURA — {{DATA}}

#ID: ___ (IDADE), SEXO ___ | ACOMPANHANTE: ___
#QUEIXAS: ___

#ALIMENTAÇÃO: ___ (ALEITAMENTO MATERNO EXCLUSIVO / COMPLEMENTADO / INTRODUÇÃO ALIMENTAR)
#SONO: ___ | #ELIMINAÇÕES: ___
#VACINAÇÃO: ___ (CADERNETA CONFERIDA, PENDENTES: ___)
#SUPLEMENTAÇÃO: FERRO ___ | VITAMINA ___
#DESENVOLVIMENTO (MARCOS DA CADERNETA): ___
#TRIAGENS NEONATAIS: PEZINHO ___ | ORELHINHA ___ | OLHINHO ___ | CORAÇÃOZINHO ___

#AO EXAME:
PESO ___ kg (P/I ___) | ESTATURA ___ cm (E/I ___) | IMC ___ (IMC/I ___) | PC ___ cm (PC/I ___)
FC ___ bpm | FR ___ irpm | TAX ___ °C
ECT: BEG, ATIVO E REATIVO, CORADO, HIDRATADO, ANICTÉRICO
FONTANELA ANTERIOR: ___ | OLHOS: REFLEXO VERMELHO ___ | OROFARINGE: ___ | OTOSCOPIA: ___
ACV: RCR EM 2T, BNF, SEM SOPROS, PULSOS FEMORAIS PALPÁVEIS
AR: MV+ EM AHTX, SEM RA
ABD: FLÁCIDO, SEM VISCEROMEGALIAS, COTO / CICATRIZ UMBILICAL ___
GENITÁLIA: ___ | QUADRIL: ORTOLANI / BARLOW ___
PELE: ___ | NEURO: ___

#AVALIAÇÃO: CRESCIMENTO ___ | DESENVOLVIMENTO ___

#CONDUTA:
- VACINAS DO DIA: ___
- ORIENTAÇÕES: ALIMENTAÇÃO, SONO SEGURO (BARRIGA PARA CIMA), PREVENÇÃO DE ACIDENTES, ESTÍMULO AO DESENVOLVIMENTO
- RETORNO EM ___`,
  },
]

export const getTexto = (id: string) => textos.find((t) => t.id === id)

export const preencherData = (texto: string, data = new Date().toLocaleDateString('pt-BR')) => texto.split('{{DATA}}').join(data)

/** Posição do próximo "___" a partir do cursor (volta ao início se não houver mais). */
export function proximoCampo(texto: string, desde: number): { inicio: number; fim: number } | null {
  let i = texto.indexOf('___', desde)
  if (i < 0) i = texto.indexOf('___')
  if (i < 0) return null
  let fim = i
  while (texto[fim] === '_') fim++
  return { inicio: i, fim }
}
