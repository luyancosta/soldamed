// "Receita por doença": acha a doença pelo nome, pelo apelido ou pelo CID e junta o que o app já tem:
// remédios do catálogo, orientações e sinais de alarme.
import { condicoes, type Condicao } from '../data/condicoes'
import { CID_CONDICOES } from '../data/cidCondicoes'
import { daCondicao, medicamentos, SISTEMAS, type Medicamento } from '../data/medicamentos'
import { medidas, type Medida } from '../data/medidas'
import { marcasDe } from '../data/marcas'

export type Kit = { nome: string; sistema: string; cids: string[]; condicoes: Condicao[]; meds: Medicamento[]; /** Para os sintomas: dor, febre, enjoo. */ apoio: Medicamento[]; medidas: Medida[] }

/** Como as pessoas chamam. A chave é o nome no catálogo. */
const APELIDOS: Record<string, string> = {
  'Analgésicos e antitérmicos': 'dor febre analgesico antitermico mal estar cefaleia dor no corpo',
  'Gripe e resfriado': 'gripe resfriado virose respiratoria nariz escorrendo tosse ivas',
  'Nariz entupido': 'descongestionante nasal congestao nariz tapado rinite resfriado sinusite', 'Tosse': 'xarope expectorante catarro mucolitico antitussigeno tosse seca', 'Garganta irritada (alívio)': 'pastilha gargarejo irritacao rouquidao', 'Gases e má digestão': 'azia antiacido gas estufamento empachamento dispepsia queimacao antigases',
  'Hipertensão': 'pressao alta has', 'Insuficiência cardíaca': 'icc ic coracao fraco', 'Fibrilação atrial': 'fa arritmia', 'Colesterol': 'dislipidemia triglicerides ldl', 'Doença coronariana': 'angina infarto antigo dac',
  'Diabetes': 'dm dm2 acucar no sangue glicose alta', 'Tireoide': 'hipotireoidismo hipertireoidismo tsh', 'Obesidade': 'emagrecer sobrepeso',
  'Asma': 'bronquite chiado bombinha falta de ar', 'DPOC': 'enfisema bronquite cronica', 'Pneumonia': 'pac infeccao no pulmao', 'Rinite e urticária': 'alergia rinite urticaria coceira espirro',
  'Cistite não complicada (mulher)': 'infeccao de urina itu ardencia para urinar disuria', 'Pielonefrite': 'infeccao de urina itu infeccao no rim', 'Infecção urinária de repetição': 'itu de repeticao', 'IST (corrimentos)': 'ist dst gonorreia clamidia uretrite cervicite tricomoniase corrimento',
  'Faringite e sinusite': 'dor de garganta amigdalite faringoamigdalite sinusite', 'Verminoses': 'verme lombriga parasitose oxiuro', 'Giardíase e amebíase': 'giardia ameba', 'Influenza': 'gripe tamiflu', 'Úlceras genitais': 'herpes genital cancro', 'Doença inflamatória pélvica': 'dip', 'Mordeduras': 'mordida cachorro gato',
  'Refluxo (DRGE)': 'azia queimacao no estomago gastrite dispepsia h pylori', 'Náuseas e vômitos': 'enjoo vomito gastroenterite virose', 'Cólica abdominal': 'dor de barriga colica', 'Diarreia aguda': 'gastroenterite geca virose intestinal desarranjo', 'Constipação': 'prisao de ventre intestino preso', 'Doença hemorroidária': 'hemorroida', 'Intestino irritável': 'sii colon irritavel',
  'Enxaqueca': 'migranea dor de cabeca', 'Epilepsia': 'convulsao crise epileptica', 'AVC (prevenção)': 'derrame ait', 'Demência': 'alzheimer', 'Vertigem': 'tontura labirintite vppb', 'Dor neuropática': 'neuropatia ciatica neuralgia', 'Paralisia facial': 'paralisia de bell boca torta',
  'Depressão': 'tristeza', 'Ansiedade': 'panico tag', 'Álcool': 'alcoolismo etilismo abstinencia', 'Insônia': 'dormir sono',
  'Queixas da gravidez': 'gestante enjoo azia', 'Contracepção': 'anticoncepcional pilula', 'Contracepção de emergência': 'pilula do dia seguinte', 'Cólica menstrual': 'dismenorreia', 'Ovário policístico': 'sop', 'Climatério e menopausa': 'fogacho calorao',
  'Anemia ferropriva': 'falta de ferro anemia', 'Anemia na criança': 'falta de ferro anemia', 'Trombose venosa (TVP)': 'tvp trombose na perna', 'Embolia pulmonar (TEP)': 'tep', 'Artrose': 'desgaste joelho', 'Gota': 'acido urico', 'Dor e inflamação': 'dor lombar lombalgia torcicolo tendinite contratura dor muscular', 'Túnel do carpo': 'dormencia na mao',
}
/** O que vem primeiro na lista, quando a ordem do catálogo não é a do resumo da doença. */
const PRIMEIRO: Record<string, string[]> = {
  'Faringite e sinusite': ['amoxicilina-500-garganta'], 'Depressão': ['sertralina-50', 'fluoxetina-20', 'escitalopram-10'], 'Gota': ['colchicina-05'], 'Paralisia facial': ['prednisona-20-bell', 'lagrima-artificial'], 'Bipolar': ['litio-300'],
  'IST (corrimentos)': ['ceftriaxona-500-im', 'azitromicina-500-ist', 'doxiciclina-100-clamidia'], 'Dermatite de contato': ['dexametasona-creme-contato'], 'Vertigem': ['dimenidrinato-50'], 'Prurido': ['dexclorfeniramina-2'],
}
const DOR = ['dipirona-500', 'paracetamol-750']
const APOIO: Record<string, string[]> = {
  'Faringite e sinusite': [...DOR, 'soro-nasal', 'benzidamina-pastilha'], 'Pneumonia': DOR, 'Influenza': [...DOR, 'soro-nasal'], 'Pielonefrite': [...DOR, 'ondansetrona-8'], 'Cistite não complicada (mulher)': DOR, 'Erisipela e celulite': DOR, 'Herpes-zóster': [...DOR, 'amitriptilina-25'], 'Mordeduras': DOR,
  'Doença inflamatória pélvica': [...DOR, 'ondansetrona-8'], 'Diverticulite': ['paracetamol-750', 'ondansetrona-8'], 'Cólica abdominal': ['dipirona-500'], 'Diarreia aguda': ['ondansetrona-8', 'dipirona-500'], 'Náuseas e vômitos': ['sro-sache'], 'Enxaqueca': ['metoclopramida-10'],
  'Dor e inflamação': ['dipirona-1g', 'paracetamol-750', 'omeprazol-20'], 'Úlceras genitais': DOR, 'Mastite': ['dipirona-500'], 'Cólica menstrual': ['dipirona-500'], 'Afta': ['paracetamol-750'], 'Anemia falciforme': ['paracetamol-750'], 'Gota': ['dipirona-1g'],
}
const porIds = (ids: string[] = []) => ids.flatMap((id) => medicamentos.filter((m) => m.id === id))
const normal = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export const KITS: Kit[] = SISTEMAS.flatMap((s) =>
  s.condicoes.map((nome) => {
    const cs = condicoes.filter((d) => d.catalogo === nome)
    const daLista = medicamentos.filter((m) => daCondicao(m, nome))
    const frente = porIds(PRIMEIRO[nome]).filter((m) => daLista.includes(m))
    const meds = [...frente, ...daLista.filter((m) => !frente.includes(m))]
    return { nome, sistema: s.nome, cids: [...new Set(cs.flatMap((c) => CID_CONDICOES[c.id]?.cid10 ?? []))], condicoes: cs, meds, apoio: porIds(APOIO[nome]).filter((m) => !meds.includes(m)), medidas: medidas.filter((m) => m.categorias.includes(nome) || cs.some((c) => m.doencas?.includes(c.id))) }
  }),
).filter((k) => k.meds.length)

export const kitPorNome = (nome: string | null) => KITS.find((k) => k.nome === nome)

const EH_CID = /^[a-z]\d{2}(?:\.?\d)?$/
/** Nome do catálogo, nome da doença, apelido ou código CID-10. */
export function buscarKits(consulta: string, limite = 6): Kit[] {
  const q = normal(consulta).trim()
  if (q.length < 2) return []
  if (EH_CID.test(q)) {
    const c = q.replace('.', '')
    return KITS.filter((k) => k.cids.some((x) => { const y = normal(x).replace('.', ''); return y.startsWith(c) || c.startsWith(y) })).slice(0, limite)
  }
  const palavras = q.split(/\s+/).filter((p) => p.length > 1 && !['de', 'da', 'do', 'na', 'no', 'em', 'para', 'com'].includes(p))
  if (!palavras.length) return []
  return KITS.map((k) => {
    const nome = normal(k.nome), doencas = normal(k.condicoes.map((c) => c.nome).join(' ')), apelidos = ` ${APELIDOS[k.nome] ?? ''} `
    let pontos = 0
    for (const p of palavras) {
      const achou = nome.startsWith(p) ? 6 : new RegExp(`(^|[^a-z])${p.replace(/[^a-z0-9]/g, '')}`).test(nome) ? 5 : apelidos.includes(` ${p}`) ? 4 : new RegExp(`(^|[^a-z])${p.replace(/[^a-z0-9]/g, '')}`).test(doencas) ? 3 : 0
      if (!achou) return { k, pontos: 0 }
      pontos += achou
    }
    return { k, pontos }
  }).filter((x) => x.pontos).sort((x, y) => y.pontos - x.pontos).slice(0, limite).map((x) => x.k)
}

/** "anti-inflamatório", "antiinflamatorio" e "anti inflamatorio" são a mesma busca. */
const junto = (s: string) => normal(s).replace(/[\s-]/g, '')
const SEM_RECEITA = /^(remedios? )?(sem receita|venda livre|mips?|isentos?( de prescricao)?)( medica)?$/

/** Remédios por nome genérico, marca, classe ou doença. */
export function buscarRemedios(consulta: string, limite = 80): Medicamento[] {
  const q = normal(consulta).trim()
  if (!q) return []
  if (SEM_RECEITA.test(q)) return medicamentos.filter((m) => m.semReceita).slice(0, limite)
  const nota = (m: Medicamento) => {
    if (normal(m.nome).startsWith(q)) return 4
    if (normal(m.nome).includes(q)) return 3
    if (marcasDe(m.id).some((x) => normal(x).startsWith(q))) return 3
    if (q.length > 2 && [m.categoria, ...(m.outras ?? []), m.porque.classe].some((c) => normal(c).includes(q) || (q.length > 5 && junto(c).includes(junto(q))))) return daCondicao(m, 'Dor e inflamação') ? 1.5 : 1
    return 0
  }
  return medicamentos.map((m) => ({ m, n: nota(m) })).filter((x) => x.n).sort((x, y) => y.n - x.n).slice(0, limite).map((x) => x.m)
}

// ---------------------------------------------------------------- copiar para o prontuário

/** Via de administração, tirada do nome, da quantidade e do modo de usar do próprio item. */
export function viaDe(m: Medicamento): string {
  const t = normal(`${m.id} ${m.nome} ${m.quantidade}`), pos = normal(m.posologia)
  if (/sublingual|-sl\b/.test(t)) return 'SL'
  if (/supositorio/.test(t)) return 'retal'
  if (/pastilha|colutorio/.test(t)) return 'na boca (local)'
  if (/colirio/.test(t)) return 'ocular'
  if (/otologic/.test(t)) return 'no ouvido'
  if (/nasal/.test(t)) return 'nasal'
  if (/vaginal/.test(t)) return 'vaginal'
  if (/orabase|pasta oral/.test(t)) return 'na boca (local)'
  if (/diltiazem-2-pomada/.test(t)) return 'no ânus (local)'
  if (/insulina|caneta semanal|subcutane|semaglutida|tirzepatida/.test(t)) return 'SC'
  if (/ im\b|-im\b|benzatina|injetavel trimestral|intramuscular/.test(`${t} ${/musculo|intramuscular/.test(pos) ? 'intramuscular' : ''}`)) return 'IM'
  if (/spray|inalat|budesonida|formoterol|vilanterol|salbutamol/.test(t)) return 'inalatória'
  if (/creme|pomada|locao|gel\b|xampu|solucao capilar|solucao aquosa|para verruga|hidratante/.test(t)) return 'na pele'
  return 'VO'
}
