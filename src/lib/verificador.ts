import { principioAtivo, type Medicamento } from '../data/medicamentos'

export type Alerta = { nivel: 'grave' | 'atencao'; texto: string }

const IECA = new Set(['enalapril-10'])
const BRA = new Set(['losartana-50'])
const INRA = new Set(['sacubitril-valsartana-50'])
/** Classes em que dois itens juntos costumam ser duplicidade terapêutica. */
const CLASSES: { nome: string; ids: Set<string> }[] = [
  { nome: 'duas estatinas', ids: new Set(['sinvastatina-40', 'atorvastatina-40']) },
  { nome: 'duas sulfonilureias', ids: new Set(['gliclazida-mr-30', 'glibenclamida-5', 'glimepirida-1']) },
  { nome: 'dois anticoagulantes', ids: new Set(['apixabana-5', 'rivaroxabana-20', 'rivaroxabana-15', 'varfarina-5']) },
  { nome: 'dois remédios com tenofovir', ids: new Set(['tdf-3tc-300-300', 'tdf-ftc-300-200', 'tenofovir-300-hbv']) },
  { nome: 'dois betabloqueadores', ids: new Set(['carvedilol-3125', 'metoprolol-succinato-25', 'atenolol-50', 'propranolol-40', 'propranolol-40-varizes']) },
  { nome: 'dois betalactâmicos orais', ids: new Set(['amoxicilina-500', 'amoxicilina-clavulanato-875']) },
  { nome: 'dois antibióticos para cistite', ids: new Set(['fosfomicina-3g', 'nitrofurantoina-100']) },
  { nome: 'dois antidepressivos ISRS', ids: new Set(['fluoxetina-20', 'sertralina-50', 'escitalopram-10']) },
  { nome: 'dois anticonvulsivantes iniciados juntos (preferir monoterapia)', ids: new Set(['carbamazepina-200', 'valproato-250']) },
  { nome: 'dois sedativos (benzodiazepínico e zolpidem)', ids: new Set(['diazepam-10-saa', 'zolpidem-10']) },
  { nome: 'dois agonistas de GLP-1 (não associar)', ids: new Set(['semaglutida-24', 'tirzepatida-25']) },
  { nome: 'dois diuréticos tiazídicos', ids: new Set(['hctz-25', 'clortalidona-25']) },
  { nome: 'dois protetores de estômago (omeprazol e pantoprazol)', ids: new Set(['omeprazol-20', 'pantoprazol-40']) },
  { nome: 'dois remédios para enjoo da mesma classe', ids: new Set(['metoclopramida-10', 'bromoprida-10', 'domperidona-10']) },
]
const MEXEM_POTASSIO = new Set(['enalapril-10', 'losartana-50', 'hctz-25', 'espironolactona-25', 'sacubitril-valsartana-50'])

/** Regras simples de checagem. Cada regra nova precisa de referência e revisão médica. */
export function verificarPrescricao(itens: Medicamento[]): Alerta[] {
  const ids = new Set(itens.map((m) => m.id))
  const alertas: Alerta[] = []
  const temIeca = [...ids].some((id) => IECA.has(id))
  const temBra = [...ids].some((id) => BRA.has(id))
  if (temIeca && temBra)
    alertas.push({ nivel: 'grave', texto: 'IECA + BRA juntos: associação não recomendada (risco de hipercalemia e lesão renal).' })
  const temInra = [...ids].some((id) => INRA.has(id))
  if (temInra && (temIeca || temBra))
    alertas.push({ nivel: 'grave', texto: 'Sacubitril-valsartana não se associa a IECA nem a BRA. Na troca, suspender o IECA 36 horas antes.' })
  if (ids.has('espironolactona-25') && (temIeca || temBra || temInra))
    alertas.push({ nivel: 'atencao', texto: 'Espironolactona com IECA/BRA/INRA: risco de hipercalemia. Pedir potássio e creatinina antes e depois de iniciar.' })
  const repetidos = itens.filter((m, i) => itens.findIndex((x) => x.id === m.id) !== i)
  if (repetidos.length) alertas.push({ nivel: 'grave', texto: `Medicamento repetido: ${repetidos[0].nome}.` })
  else {
    const mesmoAtivo = itens.find((m, i) => itens.findIndex((x) => principioAtivo(x) === principioAtivo(m)) !== i)
    if (mesmoAtivo)
      alertas.push({ nivel: 'grave', texto: `Mesmo princípio ativo em duas apresentações (${principioAtivo(mesmoAtivo)}): somar as doses ou deixar uma só.` })
  }
  for (const c of CLASSES)
    if (itens.filter((m) => c.ids.has(m.id)).length > 1)
      alertas.push({ nivel: 'grave', texto: `Duplicidade terapêutica: ${c.nome} na mesma receita.` })
  if (ids.has('doxiciclina-100'))
    alertas.push({ nivel: 'atencao', texto: 'Doxiciclina é contraindicada na gestação: confirmar que não há gravidez.' })
  if (ids.has('rhze-150-75-400-275') && ids.has('dolutegravir-50'))
    alertas.push({ nivel: 'grave', texto: 'Rifampicina + dolutegravir: o dolutegravir deve ser 50 mg de 12/12h durante a TB e até 15 dias após.' })
  if (ids.has('pqt-u-adulto'))
    alertas.push({ nivel: 'atencao', texto: 'PQT-U tem rifampicina: reduz o efeito do anticoncepcional hormonal; orientar método alternativo.' })
  const comLacuna = itens.filter((m) => m.posologia.includes('____'))
  if (comLacuna.length)
    alertas.push({ nivel: 'atencao', texto: `Preencher a lacuna (____) antes de imprimir: ${comLacuna.map((m) => m.nome).join(', ')}.` })
  if (ids.has('metotrexato-2-5')) {
    alertas.push({ nivel: 'atencao', texto: 'Metotrexato é 1 vez por SEMANA: escrever o dia na receita. Proibido na gestação e na amamentação: confirmar anticoncepção.' })
    if (!ids.has('acido-folico-5-mtx')) alertas.push({ nivel: 'atencao', texto: 'Metotrexato sem ácido fólico na receita: somar 5 mg por semana, 36 horas depois.' })
    if (itens.some((m) => /^sulfametoxazol/i.test(m.nome)))
      alertas.push({ nivel: 'grave', texto: 'Metotrexato + sulfametoxazol com trimetoprima: risco de falência da medula. Escolher outro antibiótico.' })
  }
  if (ids.has('ciprofloxacino-500'))
    alertas.push({ nivel: 'atencao', texto: 'Ciprofloxacino: não usar na gestação; separar de leite, antiácidos, cálcio e ferro.' })
  if (ids.has('rhze-150-75-400-275'))
    alertas.push({ nivel: 'atencao', texto: 'Rifampicina reduz o efeito de anticoncepcional hormonal, varfarina e outros remédios: revisar interações.' })
  if (ids.has('valproato-250'))
    alertas.push({ nivel: 'atencao', texto: 'Ácido valproico: evitar em mulher em idade fértil (risco de malformações). Se inevitável, menor dose eficaz.' })
  if (ids.has('carbamazepina-200'))
    alertas.push({ nivel: 'atencao', texto: 'Carbamazepina reduz o efeito de anticoncepcional hormonal: orientar método alternativo (ex.: DIU).' })
  if (['fluoxetina-20', 'sertralina-50', 'escitalopram-10', 'amitriptilina-25'].some((id) => ids.has(id)))
    alertas.push({ nivel: 'atencao', texto: 'Antidepressivo: avaliar risco de suicídio e afastar transtorno bipolar antes de iniciar.' })
  const antiagregante = ids.has('aas-100-avc') || ids.has('aas-100-dac') || ids.has('clopidogrel-75')
  const anticoagulante = ['apixabana-5', 'rivaroxabana-20', 'rivaroxabana-15', 'varfarina-5'].some((id) => ids.has(id))
  if (antiagregante && anticoagulante)
    alertas.push({ nivel: 'grave', texto: 'Antiagregante + anticoagulante: aumenta muito o sangramento. Só manter com indicação específica (ex.: stent recente).' })
  if (ids.has('aas-100-avc') && ids.has('clopidogrel-75'))
    alertas.push({ nivel: 'atencao', texto: 'AAS + clopidogrel no AVC/AIT: por até 21 dias. Marcar na receita a data de parar um deles.' })
  if (ids.has('litio-300')) {
    alertas.push({ nivel: 'atencao', texto: 'Lítio: pedir litemia 5–7 dias após dose estável (alvo 0,6–1,2 mEq/L), TSH, creatinina e cálcio.' })
    if (temIeca || temBra || ids.has('hctz-25'))
      alertas.push({ nivel: 'grave', texto: 'Lítio com IECA, BRA ou tiazídico: a litemia sobe e pode intoxicar. Evitar ou reduzir a dose e repetir a litemia.' })
  }
  if (ids.has('donepezila-5') && ['carvedilol-3125', 'metoprolol-succinato-25', 'propranolol-40', 'propranolol-40-varizes'].some((id) => ids.has(id)))
    alertas.push({ nivel: 'atencao', texto: 'Donepezila + betabloqueador: risco somado de bradicardia e síncope. Checar FC e ECG.' })
  const nomes = (lista: Medicamento[]) => lista.map((m) => m.nome).join(', ')
  const especiais = itens.filter((m) => m.receita === 'controle-especial')
  if (especiais.length)
    alertas.push({ nivel: 'atencao', texto: `Receita de Controle Especial em 2 vias: ${nomes(especiais)}. Saem num receituário separado; identificar o paciente com nome completo e CPF (ou passaporte).` })
  const retencao = itens.filter((m) => m.receita === 'retencao')
  if (retencao.length)
    alertas.push({ nivel: 'atencao', texto: `Receita com retenção em 2 vias: ${nomes(retencao)}. Informar idade e sexo do paciente; validade de 10 dias para antimicrobiano e 90 dias para agonista de GLP-1.` })
  const notificacaoB = itens.filter((m) => m.receita === 'notificacao-b')
  if (notificacaoB.length)
    alertas.push({ nivel: 'atencao', texto: `Notificação de Receita B (azul): ${nomes(notificacaoB)}. Talonário numerado da Vigilância Sanitária; o app não emite e esses itens não saem na impressão.` })
  if (ids.has('trimetazidina-35') && (ids.has('levodopa-carbidopa-250-25') || ids.has('pramipexol-0125')))
    alertas.push({ nivel: 'grave', texto: 'Trimetazidina é contraindicada na doença de Parkinson (piora tremor e rigidez). Trocar o antianginoso.' })
  if (ids.has('isossorbida-5-sl'))
    alertas.push({ nivel: 'atencao', texto: 'Nitrato: orientar a nunca usar junto com sildenafila, tadalafila ou vardenafila.' })
  if (ids.has('naltrexona-50'))
    alertas.push({ nivel: 'atencao', texto: 'Naltrexona: confirmar 7–10 dias sem opioide e transaminases normais antes de iniciar.' })
  if (ids.has('paracetamol-750') || ids.has('paracetamol-500'))
    alertas.push({ nivel: 'atencao', texto: 'Paracetamol: orientar a não somar com antigripais que também têm paracetamol (máx. 4 g/dia).' })
  if ([...ids].some((id) => MEXEM_POTASSIO.has(id)))
    alertas.push({ nivel: 'atencao', texto: 'Pedir potássio e creatinina no seguimento.' })
  return alertas
}

export function textoDaReceita(itens: Medicamento[]): string {
  return itens.map((m, i) => `${i + 1}) ${m.nome} ------ ${m.quantidade}\n${m.posologia}`).join('\n\n')
}
