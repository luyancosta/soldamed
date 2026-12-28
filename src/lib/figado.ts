// Ajuste de dose pela função do fígado (Child-Pugh), para os remédios do catálogo.
// As bulas falam em insuficiência hepática leve, moderada e grave: aqui, A, B e C.
// Remédio sem regra aparece como "sem ajuste no app": nunca como "liberado".
import type { Medicamento } from '../data/medicamentos'
import type { Nivel } from './rim'

export type Classe = 'A' | 'B' | 'C'
export const NOME_CLASSE: Record<Classe, string> = { A: 'leve', B: 'moderada', C: 'grave' }

export const CHILD: { id: string; nome: string; opcoes: [string, string, string] }[] = [
  { id: 'bili', nome: 'Bilirrubina total', opcoes: ['Abaixo de 2', '2 a 3', 'Acima de 3'] },
  { id: 'alb', nome: 'Albumina', opcoes: ['Acima de 3,5', '2,8 a 3,5', 'Abaixo de 2,8'] },
  { id: 'inr', nome: 'INR', opcoes: ['Abaixo de 1,7', '1,7 a 2,3', 'Acima de 2,3'] },
  { id: 'ascite', nome: 'Ascite', opcoes: ['Sem ascite', 'Controlada', 'Refratária'] },
  { id: 'enc', nome: 'Encefalopatia', opcoes: ['Sem encefalopatia', 'Grau 1 ou 2', 'Grau 3 ou 4'] },
]
/** Cada item vale 1, 2 ou 3. Falta algum? Não calcula. */
export function childPugh(respostas: (number | null)[]): { pontos: number; classe: Classe } | null {
  if (respostas.length !== CHILD.length || respostas.some((r) => r === null || r < 0 || r > 2)) return null
  const pontos = respostas.reduce<number>((s, r) => s + (r ?? 0) + 1, 0)
  return { pontos, classe: pontos <= 6 ? 'A' : pontos <= 9 ? 'B' : 'C' }
}

type Regra = { ids: string[]; refs: string[]; /** Vale para as três classes. */ todas?: [Nivel, string]; A?: [Nivel, string]; B?: [Nivel, string]; C?: [Nivel, string] }
const g = (t: string): [Nivel, string] => ['grave', t]
const a = (t: string): [Nivel, string] => ['atencao', t]
const ok = (t = 'Mesma dose.'): [Nivel, string] => ['ok', t]
const SEM_DADO_C = a('A bula não tem dados na insuficiência hepática grave: usar com cautela.')

export const REGRAS_FIGADO: Regra[] = [
  // Dor e febre
  { ids: ['paracetamol-750', 'paracetamol-500', 'paracetamol-cafeina', 'paracetamol-fenilefrina-clorfeniramina'], refs: ['rim-paracetamol'], todas: a('Fígado doente intoxica com dose menor, mais ainda com álcool. Usar pouco e por pouco tempo.'), C: g('Pela bula, não usar na doença grave do fígado.') },
  { ids: ['dipirona-500', 'dipirona-1g', 'dipirona-orfenadrina-cafeina', 'dipirona-isometepteno-cafeina'], refs: ['rim-dipirona'], todas: a('Evitar doses altas: demora mais a sair do corpo.') },
  { ids: ['ibuprofeno-600', 'ibuprofeno-400'], refs: ['rim-ibuprofeno'], todas: a('Evitar anti-inflamatório: a bula contraindica na forma grave.'), C: g('Contraindicado na insuficiência hepática grave.') },
  { ids: ['diclofenaco-50'], refs: ['rim-diclofenaco-sodico'], todas: g('Contraindicado na insuficiência hepática.') },
  { ids: ['naproxeno-500', 'naproxeno-sodico-550'], refs: ['rim-naproxeno'], todas: a('Pode ser preciso reduzir a dose na forma grave. Preferir outro analgésico.') },
  { ids: ['nimesulida-100'], refs: ['bula-nimesulida'], todas: g('Contraindicada em doença do fígado: há casos graves de lesão hepática.') },
  { ids: ['acido-mefenamico-500'], refs: ['bula-acido-mefenamico'], todas: g('Pela bula, contraindicado com a função do fígado alterada.') },
  { ids: ['cetoprofeno-50', 'cetoprofeno-200'], refs: ['bula-cetoprofeno'], todas: a('Evitar anti-inflamatório: a bula contraindica na forma grave.'), C: g('Contraindicado na insuficiência hepática grave.') },
  { ids: ['meloxicam-15'], refs: ['bula-meloxicam'], todas: a('Evitar anti-inflamatório: a bula contraindica na forma grave.'), C: g('Contraindicado na insuficiência hepática grave.') },
  { ids: ['piroxicam-20'], refs: ['bula-piroxicam'], todas: a('Evitar anti-inflamatório: a bula contraindica na forma grave.'), C: g('Contraindicado na insuficiência hepática grave.') },
  { ids: ['etoricoxibe-90'], refs: ['bula-etoricoxibe'], A: a('No máximo 60 mg por dia: este comprimido de 90 mg passa disso.'), B: g('No máximo 60 mg em dias alternados: não usar o comprimido de 90 mg.'), C: g('Não usar na insuficiência hepática grave.') },
  { ids: ['fexofenadina-180'], refs: ['bula-fexofenadina'], todas: ok('Mesma dose: a bula não pede ajuste.') },
  { ids: ['tramadol-50'], refs: ['rim-cloridrato-de-tramadol'], todas: a('Aumentar o intervalo entre as doses: demora mais a sair.'), C: a('Aumentar o intervalo entre as doses. Não usar a forma de liberação prolongada.') },
  { ids: ['ciclobenzaprina-10', 'ciclobenzaprina-5-noite'], refs: ['rim-cloridrato-de-ciclobenzaprina'], todas: g('Não recomendada na disfunção hepática, nem na leve.') },
  { ids: ['sumatriptano-50', 'sumatriptano-6-sc'], refs: ['rim-succinato-de-sumatriptana'], todas: a('Usar com cautela: a bula contraindica na forma grave.'), C: g('Contraindicado na insuficiência hepática grave.') },
  { ids: ['colchicina-05'], refs: ['rim-colchicina'], todas: a('Pode precisar de dose menor. Vigiar diarreia e hemograma.'), C: g('Contraindicada na doença hepática grave.') },
  { ids: ['alopurinol-100'], refs: ['rim-alopurinol'], todas: a('Usar dose reduzida.') },
  { ids: ['metotrexato-2-5'], refs: ['rim-metotrexato'], todas: a('Agride o fígado: reduzir a dose e rever se deve usar.'), C: g('Contraindicado na insuficiência hepática grave.') },
  { ids: ['hidroxicloroquina-400'], refs: ['rim-hidroxicloroquina'], todas: a('Cautela: pode precisar de dose menor.') },
  // Coração e pressão
  { ids: ['losartana-50'], refs: ['rim-losartana-potassica'], todas: a('Considerar dose menor.'), C: g('Contraindicada na insuficiência hepática grave.') },
  { ids: ['sacubitril-valsartana-50'], refs: ['rim-sacubitril-valsartana'], A: ok(), B: a('Com cautela, começando com 24/26 mg, 2 vezes ao dia (esta apresentação).'), C: g('Contraindicado na insuficiência hepática grave, na cirrose biliar e na colestase.') },
  { ids: ['carvedilol-3125'], refs: ['rim-carvedilol'], A: a('A bula contraindica quando a insuficiência hepática já dá sinais. Na cirrose com varizes ele é usado com esquema próprio (ver Cirrose).'), B: g('Pela bula, contraindicado na insuficiência hepática manifesta.'), C: g('Pela bula, contraindicado na insuficiência hepática manifesta.') },
  { ids: ['metoprolol-succinato-25'], refs: ['rim-succinato-de-metoprolol'], A: ok(), B: ok(), C: a('Pensar em dose menor.') },
  { ids: ['propranolol-40', 'propranolol-40-varizes'], refs: ['rim-cloridrato-de-propranolol'], todas: a('A meia-vida aumenta: escolher com cuidado a dose de começo e subir devagar.') },
  { ids: ['verapamil-80'], refs: ['rim-cloridrato-de-verapamil'], todas: a('Começar com dose reduzida (a bula cita 40 mg por tomada).') },
  { ids: ['nifedipino-retard-20'], refs: ['rim-nifedipino'], todas: a('Vigiar a pressão: pode ser preciso reduzir a dose.') },
  { ids: ['doxazosina-2'], refs: ['rim-mesilato-de-doxazosina'], todas: a('Usar com cautela: há poucos dados e o nível no sangue sobe.') },
  { ids: ['propafenona-300'], refs: ['rim-cloridrato-de-propafenona'], todas: a('Acumula com a dose padrão: reduzir e controlar com ECG.') },
  { ids: ['clortalidona-25'], refs: ['rim-clortalidona'], A: ok(), B: ok(), C: g('Contraindicada na insuficiência hepática grave.') },
  { ids: ['hctz-25'], refs: ['rim-hidroclorotiazida'], todas: a('Vigiar sódio e potássio.'), C: g('Contraindicada no distúrbio hepático grave.') },
  { ids: ['furosemida-40'], refs: ['rim-furosemida'], todas: a('Contraindicada no pré-coma e no coma hepático. Vigiar potássio e sódio, que podem precipitar encefalopatia.') },
  { ids: ['metildopa-250'], refs: ['rim-metildopa'], todas: g('Contraindicada na hepatite aguda e na cirrose ativa.') },
  { ids: ['sinvastatina-40'], refs: ['rim-sinvastatina'], todas: g('Contraindicada com doença hepática ativa ou transaminases altas sem explicação.') },
  { ids: ['atorvastatina-40'], refs: ['rim-atorvastatina-calcica'], todas: g('Contraindicada com doença hepática ativa ou transaminases acima de 3 vezes o limite sem explicação.') },
  { ids: ['apixabana-5'], refs: ['rim-apixabana'], A: a('Usar com cautela.'), B: a('Usar com cautela.'), C: g('Não recomendada na insuficiência hepática grave.') },
  { ids: ['rivaroxabana-20', 'rivaroxabana-15'], refs: ['rim-rivaroxabana'], A: a('Contraindicada se houver distúrbio de coagulação pelo fígado.'), B: g('Contraindicada no Child-Pugh B e C.'), C: g('Contraindicada no Child-Pugh B e C.') },
  { ids: ['varfarina-5'], refs: ['rim-varfarina-sodica'], todas: a('O efeito aumenta: começar com menos e medir o INR com mais frequência.') },
  { ids: ['clopidogrel-75'], refs: ['rim-bissulfato-de-clopidogrel'], A: ok(), B: ok(), C: a('Cautela: experiência limitada e risco maior de sangrar.') },
  // Diabetes
  { ids: ['metformina-850', 'metformina-500'], refs: ['rim-cloridrato-de-metformina'], todas: g('Contraindicada na insuficiência hepática: risco de acidose láctica.') },
  { ids: ['gliclazida-mr-30'], refs: ['rim-gliclazida'], todas: a('Mais risco de hipoglicemia: medir a glicemia mais vezes.'), C: g('Contraindicada na forma grave: usar insulina.') },
  { ids: ['glibenclamida-5'], refs: ['rim-glibenclamida'], todas: a('Mais risco de hipoglicemia: medir a glicemia mais vezes.'), C: g('Contraindicada na disfunção hepática grave.') },
  { ids: ['glimepirida-1'], refs: ['rim-glimepirida'], todas: a('Mais risco de hipoglicemia: medir a glicemia mais vezes.'), C: g('Na forma grave, trocar por insulina.') },
  // Estômago e intestino
  { ids: ['omeprazol-20'], refs: ['rim-omeprazol'], todas: ok('10 a 20 mg por dia costumam bastar.') },
  { ids: ['pantoprazol-40'], refs: ['rim-pantoprazol'], A: ok(), B: ok(), C: a('40 mg em dias alternados, com controle das enzimas do fígado.') },
  { ids: ['metoclopramida-10'], refs: ['rim-cloridrato-de-metoclopramida'], A: ok(), B: a('Considerar dose menor.'), C: a('Metade da dose.') },
  { ids: ['domperidona-10'], refs: ['rim-domperidona'], A: ok(), B: g('Contraindicada no Child-Pugh B e C.'), C: g('Contraindicada no Child-Pugh B e C.') },
  { ids: ['ondansetrona-8'], refs: ['rim-cloridrato-de-ondansetrona'], A: ok(), B: a('No máximo 8 mg por dia, no total.'), C: a('No máximo 8 mg por dia, no total.') },
  { ids: ['dimenidrinato-50'], refs: ['rim-dimenidrinato'], todas: a('Considerar dose menor: é muito metabolizado no fígado.') },
  { ids: ['loperamida-2'], refs: ['rim-cloridrato-de-loperamida'], todas: a('Usar com cautela.') },
  // Antimicrobianos
  { ids: ['fosfomicina-3g', 'fosfomicina-3g-prevencao'], refs: ['rim-fosfomicina-trometamol'], todas: ok('Mesma dose: quase não passa pelo fígado.') },
  { ids: ['azitromicina-500', 'azitromicina-500-ist'], refs: ['rim-azitromicina'], A: ok(), B: ok(), C: a('Usar com cautela.') },
  { ids: ['amoxicilina-clavulanato-875', 'amoxicilina-clavulanato-500', 'amoxicilina-clavulanato-875-abscesso', 'amoxicilina-clavulanato-500-mordedura'], refs: ['rim-amoxicilina-clavulanato-de-potassio'], todas: a('Com cautela, acompanhando as enzimas do fígado.') },
  { ids: ['clindamicina-300-abscesso'], refs: ['rim-cloridrato-de-clindamicina'], todas: ok() },
  { ids: ['fluconazol-150'], refs: ['rim-fluconazol'], todas: a('Usar com cautela: há casos raros de lesão grave do fígado.') },
  { ids: ['metronidazol-250', 'metronidazol-250-dip', 'metronidazol-250-diverticulite'], refs: ['rim-metronidazol'], todas: a('Cautela se houver encefalopatia hepática.') },
  { ids: ['sulfametoxazol-trimetoprima-800'], refs: ['rim-sulfametoxazol-trimetoprima'], todas: a('Usar com cautela: a bula contraindica na lesão grave do fígado.'), C: g('Contraindicado na lesão hepática grave.') },
  { ids: ['nitrofurantoina-100', 'nitrofurantoina-100-prevencao'], refs: ['rim-nitrofurantoina'], todas: a('Contraindicada em quem já teve hepatite por nitrofurantoína.') },
  { ids: ['terbinafina-250'], refs: ['rim-cloridrato-de-terbinafina'], todas: g('O comprimido é contraindicado na doença hepática crônica ou ativa.') },
  { ids: ['albendazol-400'], refs: ['rim-albendazol'], todas: a('Acompanhar as enzimas do fígado se o uso for repetido.') },
  { ids: ['oseltamivir-75'], refs: ['rim-fosfato-de-oseltamivir'], A: ok(), B: ok(), C: SEM_DADO_C },
  { ids: ['dolutegravir-50'], refs: ['rim-dolutegravir-sodico'], A: ok(), B: ok(), C: SEM_DADO_C },
  { ids: ['tenofovir-300-hbv'], refs: ['rim-fumarato-de-tenofovir-desoproxila'], todas: ok() },
  { ids: ['sofosbuvir-400'], refs: ['rim-sofosbuvir'], A: ok(), B: a('Cirrose descompensada: tratar em serviço de referência.'), C: a('Cirrose descompensada: tratar em serviço de referência.') },
  { ids: ['permetrina-5', 'permetrina-1-locao'], refs: ['rim-permetrina'], todas: ok() },
  // Neurologia e psiquiatria
  { ids: ['valproato-250'], refs: ['rim-acido-valproico'], todas: g('Contraindicado na doença hepática.') },
  { ids: ['fenobarbital-100'], refs: ['rim-fenobarbital'], todas: a('Reduzir a dose e vigiar sonolência.'), C: g('Contraindicado na insuficiência hepática grave.') },
  { ids: ['fenitoina-100'], refs: ['rim-fenitoina'], todas: a('Sobra mais remédio livre no sangue: vigiar sinais de intoxicação e, se der, dosar a fração livre.') },
  { ids: ['carbamazepina-200'], refs: ['rim-carbamazepina'], todas: a('A bula não tem dados na insuficiência hepática: usar com cautela.') },
  { ids: ['escitalopram-10'], refs: ['rim-oxalato-de-escitalopram'], todas: a('Começar com 5 mg por dia nas 2 primeiras semanas.'), C: a('Começar com 5 mg por dia e subir com cuidado redobrado.') },
  { ids: ['sertralina-50'], refs: ['rim-cloridrato-de-sertralina'], todas: a('Usar dose menor ou mais espaçada.') },
  { ids: ['fluoxetina-20'], refs: ['rim-cloridrato-de-fluoxetina'], todas: a('Usar dose menor ou mais espaçada.') },
  { ids: ['duloxetina-30'], refs: ['rim-cloridrato-de-duloxetina'], todas: g('Não recomendada na insuficiência hepática nem na cirrose.') },
  { ids: ['amitriptilina-25', 'amitriptilina-10-sii'], refs: ['rim-cloridrato-de-amitriptilina'], todas: a('Usar com cautela.') },
  { ids: ['trazodona-50'], refs: ['rim-cloridrato-de-trazodona'], todas: a('Usar com cautela.') },
  { ids: ['diazepam-10-saa'], refs: ['rim-diazepam'], todas: a('Usar a menor dose possível.'), C: g('Contraindicado na insuficiência hepática grave: pode levar à encefalopatia.') },
  { ids: ['zolpidem-10'], refs: ['rim-hemitartarato-de-zolpidem'], todas: a('5 mg ao deitar, em vez de 10 mg.') },
  { ids: ['naltrexona-50'], refs: ['rim-cloridrato-de-naltrexona'], todas: g('Contraindicada na hepatite aguda e na insuficiência hepática.') },
  { ids: ['donepezila-5'], refs: ['rim-cloridrato-de-donepezila'], A: ok(), B: ok(), C: SEM_DADO_C },
  { ids: ['memantina-10'], refs: ['rim-cloridrato-de-memantina'], A: ok(), B: ok(), C: g('Não recomendada no comprometimento hepático grave.') },
  { ids: ['pramipexol-0125'], refs: ['rim-dicloridrato-de-pramipexol'], todas: ok() },
  // Outros
  { ids: ['tansulosina-04'], refs: ['rim-cloridrato-de-tansulosina'], A: ok(), B: ok(), C: g('Contraindicada na insuficiência hepática grave.') },
  { ids: ['loratadina-10'], refs: ['rim-claritin'], todas: a('Começar com 10 mg em dias alternados.') },
  { ids: ['prometazina-25'], refs: ['rim-cloridrato-de-prometazina'], todas: a('Usar com cautela: seda mais.') },
  { ids: ['hidroxizina-25'], refs: ['rim-cloridrato-de-hidroxizina'], todas: a('Usar com cautela: seda mais.') },
  { ids: ['acetazolamida-250'], refs: ['rim-acetazolamida'], todas: g('Contraindicada na cirrose: risco de encefalopatia.') },
  { ids: ['prednisona-20', 'prednisona-20-contato', 'prednisona-5-reumato', 'prednisona-20-carpo', 'prednisona-20-bell', 'prednisona-20-surdez'], refs: ['rim-prednisona'], todas: a('Pode funcionar menos: o fígado doente transforma menos prednisona em prednisolona.') },
  { ids: ['metimazol-10'], refs: ['rim-tiamazol'], todas: ok('Sem ajuste obrigatório, mas sai mais devagar: acompanhar.') },
  { ids: ['propiltiouracila-100'], refs: ['rim-propiltiouracila'], todas: a('Pode causar hepatite: evitar com fígado já doente e parar se houver icterícia.') },
  { ids: ['dienogeste-2'], refs: ['rim-dienogeste'], todas: a('Contraindicado se já teve doença hepática grave.'), C: g('Contraindicado na doença hepática grave.') },
]

const POR_ID = new Map(REGRAS_FIGADO.flatMap((r) => r.ids.map((id) => [id, r] as const)))
export type ItemFigado = { med: Medicamento; refs: string[]; nivel: Nivel | 'sem-dado'; texto: string }
export function ajusteFigado(med: Medicamento, classe: Classe): ItemFigado {
  const r = POR_ID.get(med.id)
  const x = r?.[classe] ?? r?.todas
  if (!r || !x) return { med, refs: [], nivel: 'sem-dado', texto: 'Ainda não tenho o ajuste pelo fígado deste remédio. Conferir a bula.' }
  return { med, refs: r.refs, nivel: x[0], texto: x[1] }
}
