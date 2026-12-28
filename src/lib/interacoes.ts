// Interações entre os remédios do catálogo. Cada par foi lido na bula citada em "refs" (dez. 2026).
// Só entra o que está escrito na bula: ausência de aviso não quer dizer que a dupla é segura.
import type { Medicamento } from '../data/medicamentos'

export type Interacao = { a: string[]; b: string[]; nivel: 'grave' | 'atencao'; nome: string; texto: string; refs: string[] }

// Os grupos usam o começo do id: pega também as variações ("amoxicilina-500-garganta").
const VARFARINA = ['varfarina-5']
const DOAC = ['apixabana-5', 'rivaroxabana']
const AINE = ['ibuprofeno-600', 'ibuprofeno-400', 'naproxeno-500', 'naproxeno-sodico-550', 'diclofenaco-50', 'nimesulida-100', 'cetoprofeno', 'meloxicam-15', 'piroxicam-20', 'acido-mefenamico-500', 'cetorolaco-10-sl', 'celecoxibe-200', 'etoricoxibe-90', 'aas-500', 'flurbiprofeno-pastilha']
const DESCONGESTIONANTE = ['oximetazolina-nasal', 'nafazolina-nasal', 'paracetamol-fenilefrina-clorfeniramina']
const COM_PARACETAMOL = ['paracetamol']
const COM_DIPIRONA = ['dipirona']
const ANTIALERGICO = ['loratadina-10', 'desloratadina-5', 'fexofenadina-180', 'dexclorfeniramina-2', 'hidroxizina-25', 'prometazina-25', 'paracetamol-fenilefrina-clorfeniramina']
const REMEDIO_PRESSAO = ['anlodipino', 'enalapril-10', 'losartana-50', 'hctz-25', 'clortalidona-25', 'atenolol-50', 'propranolol', 'carvedilol-3125', 'metoprolol-succinato-25', 'hidralazina', 'metildopa', 'nifedipino', 'sacubitril-valsartana-50']
const ISRS = ['fluoxetina-20', 'sertralina-50', 'escitalopram-10']
const TRICICLICO = ['amitriptilina']
const TRIPTANO = ['sumatriptano']
const RIFAMPICINA = ['rhze', 'pqt-u-adulto']
const INDUTOR = [...RIFAMPICINA, 'carbamazepina-200', 'fenitoina-100', 'fenobarbital-100']
const IECA_BRA = ['enalapril-10', 'losartana-50', 'sacubitril-valsartana-50']
const SULFONILUREIA = ['gliclazida-mr-30', 'glibenclamida-5', 'glimepirida-1']
const BETABLOQ = ['propranolol', 'metoprolol-succinato-25', 'carvedilol-3125', 'atenolol-50']
const SEDATIVO = ['diazepam-10-saa', 'zolpidem-10', 'fenobarbital-100', 'prometazina-25', 'hidroxizina-25', 'dexclorfeniramina-2', 'dimenidrinato-50', 'ciclobenzaprina', 'amitriptilina', 'trazodona-50', 'dipirona-orfenadrina-cafeina', 'paracetamol-fenilefrina-clorfeniramina']
const METAL = ['carbonato-calcio-500', 'sulfato-ferroso-40', 'ferro-prenatal-40']
const HORMONAL = ['levonorgestrel', 'desogestrel-0075', 'noretisterona-035']
const PREDNISONA = ['prednisona']
const MTX = ['metotrexato-2-5']
const LITIO = ['litio-300']
const CIPRO = ['ciprofloxacino-500']
const AZITRO = ['azitromicina-500']

const g = (nome: string, a: string[], b: string[], texto: string, ...refs: string[]): Interacao => ({ a, b, nivel: 'grave', nome, texto, refs: refs.map((r) => `rim-${r}`) })
const at = (nome: string, a: string[], b: string[], texto: string, ...refs: string[]): Interacao => ({ ...g(nome, a, b, texto, ...refs), nivel: 'atencao' })

export const INTERACOES: Interacao[] = [
  // Sangramento
  g('Varfarina + sulfametoxazol-trimetoprima', VARFARINA, ['sulfametoxazol'], 'o INR sobe e pode sangrar. Escolher outro antibiótico ou repetir o INR em poucos dias.', 'varfarina-sodica'),
  g('Varfarina + metronidazol', VARFARINA, ['metronidazol'], 'o INR sobe e pode sangrar. Se não houver troca, medir o INR cedo e reduzir a varfarina.', 'varfarina-sodica', 'metronidazol'),
  g('Varfarina + antifúngico (fluconazol, miconazol)', VARFARINA, ['fluconazol-150', 'miconazol-creme-vaginal'], 'o INR sobe, até com o creme vaginal de miconazol. Medir o INR cedo.', 'varfarina-sodica', 'fluconazol'),
  g('Varfarina + ciprofloxacino', VARFARINA, CIPRO, 'o INR sobe. Medir o INR nos primeiros dias.', 'varfarina-sodica'),
  g('Anticoagulante + anti-inflamatório', [...VARFARINA, ...DOAC], AINE, 'risco alto de sangrar. Trocar por paracetamol ou dipirona.', 'varfarina-sodica', 'apixabana', 'rivaroxabana'),
  at('Varfarina + alopurinol', VARFARINA, ['alopurinol-100'], 'o efeito da varfarina pode aumentar. Vigiar o INR.', 'varfarina-sodica'),
  at('Varfarina + remédio da tireoide', VARFARINA, ['metimazol-10', 'propiltiouracila-100', 'levotiroxina-50'], 'mudar o tratamento da tireoide muda o INR. Vigiar mais de perto.', 'varfarina-sodica', 'levotiroxina-sodica'),
  g('Varfarina + indutor (rifampicina, carbamazepina, barbitúrico)', VARFARINA, [...RIFAMPICINA, 'carbamazepina-200', 'fenobarbital-100'], 'a varfarina perde efeito. Ajustar pelo INR ao começar e ao parar.', 'varfarina-sodica'),
  g('Apixabana ou rivaroxabana + indutor (rifampicina, carbamazepina, fenitoína)', DOAC, INDUTOR, 'o anticoagulante perde efeito e pode falhar. Evitar juntos.', 'apixabana', 'rivaroxabana'),
  at('Anticoagulante ou antiagregante + antidepressivo', [...VARFARINA, ...DOAC, 'aas-100', 'clopidogrel-75'], [...ISRS, 'duloxetina-30', 'trazodona-50'], 'mais risco de sangrar. Orientar os sinais e pensar em protetor gástrico.', 'cloridrato-de-sertralina', 'oxalato-de-escitalopram', 'cloridrato-de-duloxetina', 'bissulfato-de-clopidogrel'),
  at('Anti-inflamatório + antidepressivo', AINE, [...ISRS, 'duloxetina-30'], 'mais risco de sangramento digestivo.', 'cloridrato-de-fluoxetina', 'cloridrato-de-duloxetina'),
  g('Anti-inflamatório + AAS ou clopidogrel', AINE, ['aas-100', 'clopidogrel-75'], 'mais sangramento digestivo. Preferir paracetamol ou dipirona.', 'ibuprofeno', 'bissulfato-de-clopidogrel'),
  g('Dois anti-inflamatórios', AINE, AINE, 'não somam alívio e aumentam úlcera e lesão renal. Deixar um só.', 'ibuprofeno'),
  at('Corticoide + anti-inflamatório ou AAS', PREDNISONA, [...AINE, 'aas-100'], 'mais úlcera e sangramento digestivo. Evitar ou proteger o estômago.', 'prednisona'),
  g('Clopidogrel + omeprazol', ['clopidogrel-75'], ['omeprazol-20'], 'o omeprazol reduz o efeito do clopidogrel. Trocar por outro protetor, como o pantoprazol.', 'bissulfato-de-clopidogrel', 'omeprazol'),
  // Rim, potássio e pressão
  g('Lítio + anti-inflamatório', LITIO, AINE, 'a litemia sobe e pode intoxicar. Usar paracetamol ou dipirona.', 'carbonato-de-litio'),
  g('Lítio + clortalidona ou furosemida', LITIO, ['clortalidona-25', 'furosemida-40'], 'a litemia sobe e pode intoxicar. Evitar ou reduzir a dose e repetir a litemia.', 'clortalidona', 'furosemida'),
  g('Lítio + sacubitril-valsartana', LITIO, ['sacubitril-valsartana-50'], 'a litemia pode subir. Evitar ou dosar a litemia de perto.', 'carbonato-de-litio', 'sacubitril-valsartana'),
  g('Lítio + metronidazol', LITIO, ['metronidazol'], 'a litemia sobe. Dosar lítio e creatinina durante o uso.', 'metronidazol'),
  at('Anti-inflamatório + IECA, BRA ou diurético', AINE, [...IECA_BRA, 'hctz-25', 'clortalidona-25', 'furosemida-40', 'espironolactona'], 'a pressão sobe e o rim pode piorar, mais ainda em idoso. Evitar ou usar por poucos dias.', 'losartana-potassica', 'maleato-de-enalapril', 'furosemida'),
  g('Sulfametoxazol-trimetoprima + IECA, BRA ou espironolactona', ['sulfametoxazol'], [...IECA_BRA, 'espironolactona'], 'o potássio pode subir muito, sobretudo em idoso. Trocar o antibiótico ou dosar o potássio em poucos dias.', 'sulfametoxazol-trimetoprima'),
  at('Alopurinol + IECA', ['alopurinol-100'], ['enalapril-10'], 'mais risco de reação alérgica, sobretudo com rim doente. Orientar a parar se tiver manchas ou febre.', 'alopurinol'),
  at('Dois alfabloqueadores (tansulosina + doxazosina)', ['tansulosina-04'], ['doxazosina-2'], 'a pressão pode cair ao levantar. Deixar um só.', 'cloridrato-de-tansulosina'),
  // Coração
  g('Verapamil + betabloqueador', ['verapamil-80'], BETABLOQ, 'risco de bradicardia grave, bloqueio e queda da pressão. Não associar sem cardiologista.', 'atenolol', 'carvedilol', 'cloridrato-de-propranolol'),
  at('Propafenona + betabloqueador', ['propafenona-300'], ['propranolol', 'metoprolol-succinato-25'], 'o nível do betabloqueador sobe. Usar dose menor e vigiar a frequência.', 'cloridrato-de-propafenona'),
  at('Sinvastatina + anlodipino', ['sinvastatina-40'], ['anlodipino-5'], 'não passar de 40 mg de sinvastatina; se precisar de mais, trocar a estatina.', 'sinvastatina'),
  g('Sinvastatina + verapamil', ['sinvastatina-40'], ['verapamil-80'], 'mais risco de lesão muscular. Trocar a estatina ou reduzir a dose conforme a bula.', 'sinvastatina', 'cloridrato-de-verapamil'),
  at('Atorvastatina + verapamil', ['atorvastatina-40'], ['verapamil-80'], 'o nível da atorvastatina pode subir. Orientar a avisar se tiver dor muscular.', 'cloridrato-de-verapamil'),
  at('Estatina + fluconazol', ['sinvastatina-40', 'atorvastatina-40'], ['fluconazol-150'], 'mais risco de lesão muscular. Orientar a parar e avisar se tiver dor muscular.', 'fluconazol', 'sinvastatina'),
  at('Colchicina + estatina', ['colchicina-05'], ['sinvastatina-40', 'atorvastatina-40'], 'somam risco de lesão muscular. Orientar a parar e avisar se tiver dor ou fraqueza.', 'colchicina', 'sinvastatina'),
  g('Colchicina + verapamil ou fluconazol', ['colchicina-05'], ['verapamil-80', 'fluconazol-150'], 'a colchicina acumula e já causou morte. Reduzir muito a dose ou escolher outro.', 'colchicina', 'cloridrato-de-verapamil'),
  at('Colchicina + azitromicina', ['colchicina-05'], AZITRO, 'o nível da colchicina pode subir. Vigiar diarreia e fraqueza.', 'azitromicina'),
  // QT
  at('Remédios que alongam o QT', ['escitalopram-10', 'hidroxicloroquina-400'], ['ondansetrona-8', 'domperidona-10', ...AZITRO], 'somam risco de arritmia. Fazer ECG se houver doença cardíaca, idoso ou potássio baixo.', 'oxalato-de-escitalopram', 'hidroxicloroquina', 'cloridrato-de-ondansetrona', 'azitromicina'),
  at('Hidroxicloroquina + escitalopram', ['hidroxicloroquina-400'], ['escitalopram-10'], 'os dois alongam o QT. Fazer ECG antes e durante.', 'hidroxicloroquina', 'oxalato-de-escitalopram'),
  at('Azitromicina, ondansetrona e domperidona juntas', AZITRO, ['ondansetrona-8', 'domperidona-10'], 'somam risco de arritmia. Fazer ECG em quem tem doença cardíaca.', 'azitromicina', 'cloridrato-de-ondansetrona', 'domperidona'),
  // Serotonina, convulsão e sedação
  g('Tramadol + antidepressivo', ['tramadol-50'], [...ISRS, 'duloxetina-30', ...TRICICLICO, 'trazodona-50'], 'risco de convulsão e de síndrome serotoninérgica. Preferir outro analgésico.', 'cloridrato-de-tramadol', 'cloridrato-de-sertralina'),
  g('Ciclobenzaprina + tramadol ou antidepressivo', ['ciclobenzaprina'], ['tramadol-50', ...ISRS, 'duloxetina-30', ...TRICICLICO], 'risco de síndrome serotoninérgica e muita sonolência.', 'cloridrato-de-ciclobenzaprina'),
  at('Triptano + antidepressivo', TRIPTANO, [...ISRS, 'duloxetina-30'], 'raramente causa síndrome serotoninérgica. Orientar a procurar ajuda se tiver tremor, agitação ou febre.', 'succinato-de-sumatriptana', 'cloridrato-de-duloxetina'),
  at('Metoclopramida + antidepressivo', ['metoclopramida-10'], [...ISRS, 'duloxetina-30'], 'mais risco de síndrome serotoninérgica e de movimentos involuntários.', 'cloridrato-de-metoclopramida'),
  at('Ondansetrona + tramadol', ['ondansetrona-8'], ['tramadol-50'], 'o tramadol pode aliviar menos e há risco serotoninérgico.', 'cloridrato-de-ondansetrona'),
  g('Metoclopramida + remédio do Parkinson', ['metoclopramida-10', 'bromoprida-10'], ['levodopa-carbidopa-250-25', 'pramipexol-0125'], 'um anula o outro e piora o Parkinson: contraindicado.', 'cloridrato-de-metoclopramida'),
  g('Tramadol + sedativo', ['tramadol-50'], ['diazepam-10-saa', 'zolpidem-10', 'gabapentina-300', 'fenobarbital-100', 'ciclobenzaprina'], 'pode deprimir a respiração. Evitar; se for preciso, menor dose e menor tempo.', 'diazepam', 'hemitartarato-de-zolpidem', 'gabapentina'),
  at('Dois remédios que dão sono', SEDATIVO, SEDATIVO, 'sonolência, queda e acidente. Orientar a não dirigir nem beber; no idoso, evitar.', 'cloridrato-de-prometazina', 'dimenidrinato', 'cloridrato-de-ciclobenzaprina'),
  at('Gabapentina + sedativo', ['gabapentina-300'], ['diazepam-10-saa', 'zolpidem-10', 'fenobarbital-100'], 'somam sono e risco respiratório. Menor dose possível.', 'gabapentina'),
  at('Donepezila + anticolinérgico', ['donepezila-5'], ['oxibutinina-5', ...TRICICLICO, 'butilbrometo-10', 'prometazina-25', 'dexclorfeniramina-2', 'hidroxizina-25', 'dimenidrinato-50', 'ciclobenzaprina'], 'um anula o outro e a confusão piora. Trocar o anticolinérgico.', 'cloridrato-de-donepezila'),
  at('Carbamazepina + tramadol', ['carbamazepina-200'], ['tramadol-50'], 'o tramadol alivia menos e o risco de convulsão aumenta.', 'cloridrato-de-tramadol'),
  g('Fenitoína + fluconazol', ['fenitoina-100'], ['fluconazol-150'], 'a fenitoína acumula e intoxica. Dosar o nível.', 'fenitoina', 'fluconazol'),
  at('Fenitoína + ácido valproico', ['fenitoina-100'], ['valproato-250'], 'mexem no nível um do outro. Dosar os dois.', 'fenitoina'),
  // Diabetes e tireoide
  g('Sulfonilureia + antibiótico ou antifúngico', SULFONILUREIA, ['fluconazol-150', 'miconazol-creme-vaginal', ...CIPRO, 'sulfametoxazol'], 'risco de hipoglicemia. Medir a glicemia mais vezes durante o tratamento; com gliclazida, o miconazol é contraindicado.', 'gliclazida', 'glimepirida', 'glibenclamida'),
  at('Semaglutida ou tirzepatida + sulfonilureia ou insulina', ['semaglutida-24', 'tirzepatida-25'], [...SULFONILUREIA, 'insulina-nph-10'], 'risco de hipoglicemia. Pensar em reduzir a sulfonilureia ou a insulina.', 'semaglutida'),
  at('Betabloqueador + insulina ou sulfonilureia', BETABLOQ, [...SULFONILUREIA, 'insulina-nph-10'], 'pode esconder os sinais da hipoglicemia. Orientar a medir se sentir suor ou fraqueza.', 'carvedilol'),
  at('Corticoide + remédio do diabetes', PREDNISONA, [...SULFONILUREIA, 'insulina-nph-10', 'metformina'], 'a glicemia sobe. Medir mais vezes e ajustar o tratamento.', 'prednisona'),
  at('Levotiroxina + cálcio ou ferro', ['levotiroxina-50'], METAL, 'o cálcio e o ferro impedem a absorção. Separar o máximo possível (na prática, 4 horas).', 'levotiroxina-sodica'),
  g('Dolutegravir + metformina', ['dolutegravir-50'], ['metformina'], 'a metformina sobe no sangue. Rever a dose da metformina ao começar e ao parar.', 'dolutegravir-sodico'),
  // Antimicrobianos e absorção
  g('Ciprofloxacino + cálcio ou ferro', CIPRO, METAL, 'o antibiótico não é absorvido. Tomar 2 horas antes ou 6 horas depois.', 'ciprofloxacino'),
  at('Doxiciclina + cálcio ou ferro', ['doxiciclina-100'], METAL, 'o antibiótico é menos absorvido. Separar os horários.', 'doxiciclina'),
  at('Dolutegravir + cálcio ou ferro', ['dolutegravir-50'], METAL, 'tomar o dolutegravir 2 horas antes ou 6 horas depois, ou todos juntos com comida.', 'dolutegravir-sodico'),
  g('Dolutegravir + carbamazepina, fenitoína ou fenobarbital', ['dolutegravir-50'], ['carbamazepina-200', 'fenitoina-100', 'fenobarbital-100'], 'o dolutegravir perde efeito e o vírus pode criar resistência. Trocar o anticonvulsivante ou falar com a referência em HIV.', 'dolutegravir-sodico'),
  at('Alendronato + cálcio ou ferro', ['alendronato-70'], METAL, 'tomar o alendronato em jejum e os outros depois, no mesmo dia, nunca juntos.', 'alendronato-de-sodio'),
  at('Ferro + cálcio', ['sulfato-ferroso-40', 'ferro-prenatal-40'], ['carbonato-calcio-500'], 'o cálcio atrapalha o ferro. Tomar em horários diferentes.', 'sulfato-ferroso'),
  at('Alopurinol + amoxicilina', ['alopurinol-100'], ['amoxicilina'], 'mais alergia de pele. Orientar a parar e avisar se tiver manchas.', 'amoxicilina'),
  at('Corticoide + rifampicina', PREDNISONA, RIFAMPICINA, 'o corticoide perde efeito. Pode ser preciso ajustar a dose.', 'prednisona'),
  g('Anticoncepcional hormonal + indutor (rifampicina, carbamazepina, fenitoína, barbitúrico)', HORMONAL, INDUTOR, 'o anticoncepcional pode falhar. Usar DIU ou outro método.', 'carbamazepina', 'levonorgestrel'),
  // Remédios de farmácia que se somam sem a pessoa perceber
  g('Dois remédios com paracetamol', COM_PARACETAMOL, COM_PARACETAMOL, 'antigripal e remédio de dor de cabeça já trazem paracetamol. Somar passa da dose e agride o fígado: deixar um só.', 'paracetamol'),
  g('Dois remédios com dipirona', COM_DIPIRONA, COM_DIPIRONA, 'relaxante muscular e remédio de enxaqueca já trazem dipirona. Deixar um só.', 'dipirona'),
  { nivel: 'atencao', nome: 'Dois antialérgicos', a: ANTIALERGICO, b: ANTIALERGICO, texto: 'não melhora o efeito e aumenta o sono e a boca seca. Deixar um só.', refs: ['bula-loratadina', 'bula-dexclorfeniramina'] },
  { nivel: 'atencao', nome: 'Descongestionante + remédio de pressão', a: DESCONGESTIONANTE, b: REMEDIO_PRESSAO, texto: 'o descongestionante sobe a pressão, e a bula contraindica em hipertenso sem avaliação. Preferir soro nasal.', refs: ['bula-oximetazolina', 'bula-nafazolina'] },
  { nivel: 'atencao', nome: 'Descongestionante + antidepressivo tricíclico', a: DESCONGESTIONANTE, b: TRICICLICO, texto: 'a pressão pode subir. Preferir soro nasal.', refs: ['bula-oximetazolina', 'bula-nafazolina'] },
  { nivel: 'atencao', nome: 'Fexofenadina + antiácido', a: ['fexofenadina-180'], b: ['antiacido-aluminio-magnesio-simeticona', 'leite-de-magnesia'], texto: 'o antiácido atrapalha a absorção. Separar 2 horas.', refs: ['bula-fexofenadina'] },
  // Metotrexato
  g('Metotrexato + anti-inflamatório', MTX, AINE, 'há casos graves de intoxicação. Evitar, sobretudo com rim doente; se usar, hemograma e creatinina de perto.', 'metotrexato'),
  at('Metotrexato + omeprazol ou pantoprazol', MTX, ['omeprazol-20', 'pantoprazol-40'], 'o metotrexato pode acumular. Importa mais em dose alta.', 'metotrexato', 'omeprazol'),
]

const casa = (id: string, grupo: string[]) => grupo.some((p) => id === p || id.startsWith(p))
/** Nomes parecidos que não são o remédio de tomar. */
const FORA = new Set(['ciprofloxacino-hidrocortisona-otologico'])

export type InteracaoAchada = Interacao & { itens: [string, string] }
export function interacoesDaReceita(meds: Medicamento[]): InteracaoAchada[] {
  const lista = meds.filter((m, i) => !FORA.has(m.id) && meds.findIndex((x) => x.id === m.id) === i)
  const saida: InteracaoAchada[] = []
  const limpo = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  /** Mostra só a bula do que está na receita (varfarina, e não as de todo anticoagulante). */
  const fontes = (refs: string[], par: [string, string]) => { const n = limpo(par.join(' ')); const x = refs.filter((r) => r.split('-').some((p) => p.length > 5 && !['cloridrato', 'succinato', 'sulfato', 'maleato', 'oxalato'].includes(p) && n.includes(p.slice(0, 8)))); return x.length ? x : refs }
  for (const r of INTERACOES) {
    let par: [string, string] | null = null
    for (const x of lista) for (const y of lista) if (!par && x.id !== y.id && casa(x.id, r.a) && casa(y.id, r.b)) par = [x.nome, y.nome]
    if (par) saida.push({ ...r, refs: fontes(r.refs, par), itens: par })
  }
  // Sonolência já dita por uma regra mais grave não se repete.
  const temSedacaoGrave = saida.some((x) => x.nome.startsWith('Tramadol + sedativo') || x.nome.startsWith('Ciclobenzaprina + tramadol'))
  return saida
    .filter((x) => !(temSedacaoGrave && x.nome === 'Dois remédios que dão sono'))
    .sort((x, y) => (x.nivel === y.nivel ? 0 : x.nivel === 'grave' ? -1 : 1))
}

// ---------------------------------------------------------------- alergias

export type Alergia = { id: string; nome: string; proibidos: string[]; cuidado?: string[]; textoCuidado?: string; troca?: string; refs: string[] }
export const ALERGIAS: Alergia[] = [
  { id: 'penicilina', nome: 'Penicilina', proibidos: ['amoxicilina', 'penicilina-benzatina'], cuidado: ['cefalexina', 'cefuroxima', 'ceftriaxona'], textoCuidado: 'pode haver reação cruzada. Não usar se a alergia à penicilina foi grave (anafilaxia, edema, bolhas)', troca: 'A troca está no resumo da doença; muitas vezes é azitromicina ou clindamicina.', refs: ['rim-amoxicilina', 'rim-axetilcefuroxima'] },
  { id: 'cefalosporina', nome: 'Cefalosporina', proibidos: ['cefalexina', 'cefuroxima', 'ceftriaxona'], cuidado: ['amoxicilina', 'penicilina-benzatina'], textoCuidado: 'a bula contraindica em alergia a betalactâmicos, que incluem as cefalosporinas', refs: ['rim-amoxicilina', 'rim-cefalexina'] },
  { id: 'dipirona', nome: 'Dipirona', proibidos: ['dipirona'], troca: 'Paracetamol costuma ser a troca.', refs: ['rim-dipirona'] },
  { id: 'aine', nome: 'Anti-inflamatório ou AAS', proibidos: ['ibuprofeno', 'naproxeno', 'diclofenaco', 'aas-100', 'aas-500', 'nimesulida', 'cetoprofeno', 'meloxicam', 'piroxicam', 'acido-mefenamico', 'cetorolaco', 'celecoxibe', 'etoricoxibe', 'flurbiprofeno', 'salicilato-bismuto'], cuidado: ['dipirona'], textoCuidado: 'quem teve broncoespasmo ou urticária com analgésico pode reagir de novo', troca: 'Para dor e febre, paracetamol costuma ser a troca.', refs: ['rim-ibuprofeno', 'rim-naproxeno', 'rim-diclofenaco-sodico', 'bula-nimesulida', 'bula-cetoprofeno'] },
  { id: 'paracetamol', nome: 'Paracetamol', proibidos: ['paracetamol'], troca: 'Dipirona costuma ser a troca.', refs: ['rim-paracetamol'] },
  { id: 'sulfa', nome: 'Sulfa', proibidos: ['sulfametoxazol', 'sulfadiazina-prata', 'celecoxibe'], cuidado: ['furosemida', 'hctz', 'clortalidona', 'acetazolamida'], textoCuidado: 'também é uma sulfonamida e a bula avisa sobre reação', refs: ['rim-sulfametoxazol-trimetoprima', 'rim-furosemida', 'rim-acetazolamida', 'bula-celecoxibe'] },
  { id: 'macrolideo', nome: 'Azitromicina ou eritromicina', proibidos: ['azitromicina'], refs: ['rim-azitromicina'] },
  { id: 'quinolona', nome: 'Ciprofloxacino ou levofloxacino', proibidos: ['ciprofloxacino'], refs: ['rim-ciprofloxacino'] },
  { id: 'imidazol', nome: 'Metronidazol', proibidos: ['metronidazol', 'secnidazol'], refs: ['rim-metronidazol'] },
  { id: 'tetraciclina', nome: 'Doxiciclina ou tetraciclina', proibidos: ['doxiciclina'], refs: ['rim-doxiciclina'] },
  { id: 'clindamicina', nome: 'Clindamicina', proibidos: ['clindamicina'], refs: ['rim-cloridrato-de-clindamicina'] },
  { id: 'ieca', nome: 'Inchaço (angioedema) com captopril ou enalapril', proibidos: ['enalapril', 'sacubitril'], cuidado: ['losartana'], textoCuidado: 'usar com vigilância: quem já teve angioedema pode ter de novo', refs: ['rim-maleato-de-enalapril', 'rim-sacubitril-valsartana', 'rim-losartana-potassica'] },
  { id: 'anticonvulsivante', nome: 'Carbamazepina, fenitoína ou fenobarbital', proibidos: ['carbamazepina', 'fenitoina', 'fenobarbital'], refs: ['rim-carbamazepina', 'rim-fenitoina'] },
  { id: 'opioide', nome: 'Tramadol ou codeína', proibidos: ['tramadol'], refs: ['rim-cloridrato-de-tramadol'] },
]

export type AvisoAlergia = { nivel: 'grave' | 'atencao'; texto: string; refs: string[] }
/** O que este remédio tem a ver com as alergias marcadas. */
export function avisosAlergia(med: Medicamento, marcadas: Set<string>): AvisoAlergia[] {
  return ALERGIAS.filter((x) => marcadas.has(x.id)).flatMap((x): AvisoAlergia[] => {
    if (x.proibidos.some((p) => med.id.startsWith(p))) return [{ nivel: 'grave', texto: `Paciente com alergia (${x.nome}): não usar.${x.troca ? ` ${x.troca}` : ''}`, refs: x.refs }]
    if (x.cuidado?.some((p) => med.id.startsWith(p))) return [{ nivel: 'atencao', texto: `Paciente com alergia (${x.nome}): ${x.textoCuidado}.`, refs: x.refs }]
    return []
  })
}
