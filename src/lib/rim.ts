// Ajuste de dose pela função renal, para os remédios do catálogo.
// Cada regra tem fonte. Remédio sem regra aparece como "sem ajuste no app": nunca como "liberado".
// Só para adulto com creatinina estável: na lesão renal aguda a conta erra para mais.
import type { Medicamento } from '../data/medicamentos'
import { ckdEpi2021, cockcroftGault } from './escores'

export type DadosRim = { creatinina?: number; idade?: number; peso?: number; sexo?: 'F' | 'M' }
export type Rim = DadosRim & { creatinina: number; idade: number; sexo: 'F' | 'M'; tfg: number; clcr?: number }
export type Nivel = 'grave' | 'atencao' | 'ok'
export type Ajuste = { nivel: Nivel; texto: string }

type Banda = Ajuste & {
  /** Vale para valores abaixo deste número. */
  ate: number
  /** Inclui o próprio número. */
  inclui?: boolean
}
type Regra = {
  ids: string[]
  /** Qual conta a fonte usa. */
  usa: 'clcr' | 'tfg' | 'creatinina' | 'nenhuma'
  refs: string[]
  bandas?: Banda[]
  /** Texto quando nenhuma banda se aplica. */
  ok?: string
  /** Regra que depende de mais de um dado (ex.: apixabana). */
  especial?: (r: Rim) => Ajuste
}

const g = (ate: number, texto: string, inclui = false): Banda => ({ ate, nivel: 'grave', texto, inclui })
const a = (ate: number, texto: string, inclui = false): Banda => ({ ate, nivel: 'atencao', texto, inclui })
const ok = (ate: number, texto: string, inclui = false): Banda => ({ ate, nivel: 'ok', texto, inclui })

export const REGRAS_RIM: Regra[] = [
  // Antimicrobianos
  { ids: ['nitrofurantoina-100', 'nitrofurantoina-100-prevencao'], usa: 'clcr', refs: ['rim-nitrofurantoina'], bandas: [g(60, 'Pela bula, contraindicada abaixo de 60 mL/min: sai menos pela urina e fica mais tóxica. Escolher outro antibiótico.')] },
  { ids: ['fosfomicina-3g', 'fosfomicina-3g-prevencao'], usa: 'clcr', refs: ['rim-fosfomicina-trometamol'], bandas: [g(10, 'Contraindicada abaixo de 10 mL/min e na hemodiálise.')], ok: 'Mesma dose acima de 10 mL/min.' },
  { ids: ['ciprofloxacino-500', 'ciprofloxacino-500-diverticulite'], usa: 'clcr', refs: ['rim-ciprofloxacino'], bandas: [a(30, 'No máximo 500 mg por dia: 500 mg, 1 vez ao dia.'), ok(60, 'O máximo aqui é 1.000 mg por dia: 500 mg de 12 em 12 horas já está no limite.', true)] },
  { ids: ['sulfametoxazol-trimetoprima-800'], usa: 'clcr', refs: ['rim-sulfametoxazol-trimetoprima'], bandas: [g(15, 'Não usar abaixo de 15 mL/min.'), a(30, 'Metade da dose. Acompanhar o potássio, que pode subir.', true)] },
  { ids: ['amoxicilina-500', 'amoxicilina-500-garganta'], usa: 'clcr', refs: ['rim-amoxicilina'], bandas: [a(10, 'No máximo 500 mg, 1 vez ao dia.'), a(30, 'No máximo 500 mg, 2 vezes ao dia (de 12 em 12 horas).', true)] },
  { ids: ['amoxicilina-clavulanato-875', 'amoxicilina-clavulanato-875-abscesso'], usa: 'clcr', refs: ['rim-amoxicilina-clavulanato-de-potassio', 'hc-uftm-ajuste-renal-2026'], bandas: [g(10, 'A bula não recomenda o comprimido abaixo de 10 mL/min. No hospital, o HC-UFTM usa a forma na veia, 500 mg de amoxicilina 1 vez ao dia.'), a(30, 'Trocar o comprimido de 875 mg pelo de 500/125 mg, de 12 em 12 horas.', true)] },
  { ids: ['amoxicilina-clavulanato-500', 'amoxicilina-clavulanato-500-mordedura'], usa: 'clcr', refs: ['rim-amoxicilina-clavulanato-de-potassio', 'hc-uftm-ajuste-renal-2026'], bandas: [g(10, 'A bula não recomenda o comprimido abaixo de 10 mL/min. No hospital, o HC-UFTM usa a forma na veia, 500 mg de amoxicilina 1 vez ao dia.'), a(30, '500/125 mg de 12 em 12 horas (em vez de 8 em 8).', true)] },
  { ids: ['cefalexina-500', 'cefalexina-500-pele', 'cefalexina-500-mastite', 'cefalexina-500-abscesso'], usa: 'clcr', refs: ['rim-cefalexina'], bandas: [a(30, 'A bula brasileira pede cautela e avisa que a dose segura pode ser menor que a usual, mas não dá o número. Definir com o serviço e reavaliar de perto.')] },
  { ids: ['cefuroxima-500'], usa: 'clcr', refs: ['rim-axetilcefuroxima'], bandas: [a(10, 'Mesma dose, a cada 48 horas.'), a(30, 'Mesma dose, a cada 24 horas.')] },
  { ids: ['azitromicina-500', 'azitromicina-500-ist', 'ceftriaxona-500-im', 'clindamicina-300-abscesso'], usa: 'nenhuma', refs: ['hc-uftm-ajuste-renal-2026', 'riosaude-ajuste-renal-2025'], ok: 'Sem ajuste pelo rim.' },
  { ids: ['doxiciclina-100', 'doxiciclina-100-clamidia', 'doxiciclina-100-dip', 'doxiciclina-100-lgv', 'doxiciclina-100-acne'], usa: 'nenhuma', refs: ['rim-doxiciclina'], ok: 'Sem ajuste: a meia-vida não muda de forma importante.' },
  { ids: ['metronidazol-250', 'metronidazol-250-dip', 'metronidazol-250-diverticulite'], usa: 'clcr', refs: ['riosaude-ajuste-renal-2025', 'hc-uftm-ajuste-renal-2026'], bandas: [a(10, 'Metade da dose.')] },
  { ids: ['fluconazol-150'], usa: 'nenhuma', refs: ['rim-fluconazol'], ok: 'Dose única: sem ajuste. Se for repetir as doses com clearance de 50 ou menos, usar metade.' },
  { ids: ['aciclovir-800'], usa: 'clcr', refs: ['rim-aciclovir'], bandas: [a(10, '800 mg de 12 em 12 horas.'), a(25, '800 mg, 3 a 4 vezes ao dia (perto de 8 em 8 horas).', true)] },
  { ids: ['aciclovir-200', 'aciclovir-200-herpes-genital'], usa: 'clcr', refs: ['rim-aciclovir'], bandas: [a(10, '200 mg de 12 em 12 horas.')] },
  { ids: ['oseltamivir-75'], usa: 'clcr', refs: ['rim-fosfato-de-oseltamivir'], bandas: [a(10, 'A bula não define a dose fora da diálise. Discutir com o serviço de referência.'), a(30, '30 mg, 1 vez ao dia, por 5 dias.', true), a(60, '30 mg de 12 em 12 horas, por 5 dias.', true)] },
  { ids: ['tdf-3tc-300-300'], usa: 'tfg', refs: ['pcdt-pep-2024', 'rim-fumarato-de-tenofovir-desoproxila'], bandas: [g(60, 'Não usar esta combinação com TFG abaixo de 60. Na PEP, a troca é zidovudina com lamivudina.')] },
  { ids: ['tdf-ftc-300-200'], usa: 'clcr', refs: ['pcdt-prep-2025', 'rim-fumarato-de-tenofovir-desoproxila'], bandas: [g(60, 'A PrEP com tenofovir exige clearance de 60 mL/min ou mais.')] },
  { ids: ['tenofovir-300-hbv'], usa: 'clcr', refs: ['rim-fumarato-de-tenofovir-desoproxila'], bandas: [g(10, 'Fora da diálise, não há dados abaixo de 10 mL/min.'), a(30, '300 mg a cada 72 a 96 horas.'), a(50, '300 mg a cada 48 horas.')] },
  { ids: ['sofosbuvir-400'], usa: 'tfg', refs: ['rim-sofosbuvir', 'pcdt-hepatite-c-2026'], bandas: [a(30, 'A bula não define dose abaixo de 30. Encaminhar ao serviço de referência antes de tratar.')] },
  { ids: ['terbinafina-250'], usa: 'clcr', refs: ['rim-cloridrato-de-terbinafina'], bandas: [a(60, 'A bula não recomenda o comprimido na insuficiência renal, por falta de estudos. Preferir o creme, se der.')] },

  // Diabetes
  { ids: ['metformina-850'], usa: 'tfg', refs: ['sbd-dm2-sus', 'rim-cloridrato-de-metformina'], bandas: [g(30, 'Contraindicada com TFG abaixo de 30, pelo risco de acidose láctica. Suspender.'), a(45, 'No máximo 1.000 mg por dia. A receita de 850 mg, 2 vezes ao dia, passa disso: trocar por 500 mg, 2 vezes ao dia.'), a(60, 'A bula já limita a 1.000 mg por dia de 30 a 59; a SBD manda reduzir só abaixo de 45. Acompanhar a função renal.')] },
  { ids: ['metformina-500'], usa: 'tfg', refs: ['sbd-dm2-sus', 'rim-cloridrato-de-metformina'], bandas: [g(30, 'Contraindicada com TFG abaixo de 30, pelo risco de acidose láctica. Suspender.'), a(60, 'No máximo 1.000 mg por dia (pela SBD, abaixo de 45; pela bula, já abaixo de 60).')] },
  { ids: ['gliclazida-mr-30'], usa: 'clcr', refs: ['rim-gliclazida'], bandas: [g(30, 'Pela bula, contraindicada na insuficiência renal grave: recomenda insulina.')] },
  { ids: ['glibenclamida-5'], usa: 'tfg', refs: ['sbd-dm2-sus'], bandas: [g(30, 'Contraindicada com TFG abaixo de 30.')] },
  { ids: ['glimepirida-1'], usa: 'clcr', refs: ['bula-glimepirida'], bandas: [g(30, 'Contraindicada na insuficiência renal grave.'), a(60, 'Começar com 1 mg e subir devagar: mais risco de hipoglicemia.')] },
  { ids: ['dapagliflozina-10'], usa: 'tfg', refs: ['pcdt-drc-cp56-2026', 'rim-dapagliflozina'], bandas: [a(25, 'Não começar abaixo de 25, por falta de dados. Quem já usa pode manter até a diálise ou o transplante.'), ok(45, 'Mesma dose. Nesta faixa quase não baixa a glicemia; o ganho é proteger o rim e o coração.')], ok: 'Mesma dose.' },

  // Coração e pressão
  { ids: ['enalapril-10'], usa: 'clcr', refs: ['rim-maleato-de-enalapril', 'pcdt-drc-cp56-2026'], bandas: [a(10, 'Em diálise: 2,5 mg só nos dias da sessão.', true), a(30, 'Começar com 2,5 a 5 mg por dia. Conferir potássio e creatinina em 2 a 4 semanas.', true), a(80, 'Começar com 5 a 10 mg por dia (a receita padrão, 10 mg 2 vezes ao dia, é o dobro). Conferir potássio e creatinina em 2 a 4 semanas.')] },
  { ids: ['losartana-50'], usa: 'nenhuma', refs: ['pcdt-drc-cp56-2026'], ok: 'Mesma dose. Conferir potássio e creatinina em 2 a 4 semanas.' },
  { ids: ['sacubitril-valsartana-50'], usa: 'tfg', refs: ['rim-sacubitril-valsartana'], bandas: [g(15, 'Não recomendado na doença renal terminal: sem estudos.'), a(30, 'Pode começar com esta dose (24/26 mg, 2 vezes ao dia), com cuidado: mais risco de pressão baixa. Vigiar potássio.'), ok(60, 'Esta já é a dose de começo indicada (24/26 mg, 2 vezes ao dia).')] },
  { ids: ['espironolactona-25', 'espironolactona-100'], usa: 'clcr', refs: ['hu-univasf-doses-guia', 'rim-espironolactona'], bandas: [g(30, 'Não recomendada abaixo de 30 mL/min: risco de potássio alto.'), a(50, 'Começar com 12,5 mg por dia. Dosar potássio e creatinina antes e depois.', true)] },
  { ids: ['hctz-25'], usa: 'clcr', refs: ['rim-hidroclorotiazida'], bandas: [g(30, 'Pela bula, contraindicada abaixo de 30 mL/min.')] },
  { ids: ['clortalidona-25'], usa: 'clcr', refs: ['rim-clortalidona'], bandas: [g(30, 'Pela bula, contraindicada abaixo de 30 mL/min, faixa em que também perde o efeito diurético.')] },
  { ids: ['atenolol-50'], usa: 'clcr', refs: ['rim-atenolol'], bandas: [a(15, '25 mg por dia, ou 50 mg em dias alternados. Em hemodiálise, 50 mg depois de cada sessão.'), a(35, 'No máximo 50 mg por dia.', true)] },
  { ids: ['sinvastatina-40'], usa: 'clcr', refs: ['rim-sinvastatina'], bandas: [a(30, 'Pensar bem antes de passar de 10 mg por dia.')] },
  { ids: ['trimetazidina-35'], usa: 'clcr', refs: ['rim-dicloridrato-de-trimetazidina'], bandas: [g(30, 'Contraindicada abaixo de 30 mL/min.'), a(60, '1 comprimido de 35 mg por dia, no café da manhã.', true)] },
  {
    ids: ['apixabana-5'], usa: 'clcr', refs: ['rim-apixabana'],
    especial: (r) => {
      const c = r.clcr!
      if (c < 15) return { nivel: 'grave', texto: 'Não recomendada abaixo de 15 mL/min nem em diálise: faltam dados.' }
      const tem = [r.idade >= 80 && '80 anos ou mais', r.peso! <= 60 && '60 kg ou menos', r.creatinina >= 1.5 && 'creatinina de 1,5 ou mais'].filter(Boolean)
      if (tem.length >= 2) return { nivel: 'atencao', texto: `Na fibrilação atrial, reduzir para 2,5 mg de 12 em 12 horas: tem ${tem.length} dos 3 critérios (${tem.join(', ')}).${c < 30 ? ' Usar com cautela abaixo de 30 mL/min.' : ''}` }
      if (c < 30) return { nivel: 'atencao', texto: 'Usar com cautela de 15 a 29 mL/min. A bula brasileira mantém 5 mg de 12 em 12 horas quando não há 2 dos 3 critérios (80 anos ou mais, 60 kg ou menos, creatinina de 1,5 ou mais).' }
      return { nivel: 'ok', texto: 'Mesma dose: não tem 2 dos 3 critérios para reduzir.' }
    },
  },
  { ids: ['rivaroxabana-20'], usa: 'clcr', refs: ['rim-rivaroxabana'], bandas: [g(15, 'Não recomendada abaixo de 15 mL/min.'), a(30, 'Na fibrilação atrial, 15 mg 1 vez ao dia, com cautela. Na trombose, considerar 15 mg se o risco de sangrar for maior que o de nova trombose.'), a(50, 'Na fibrilação atrial, 15 mg 1 vez ao dia. Na trombose, considerar 15 mg se o risco de sangrar for maior que o de nova trombose.')] },
  { ids: ['rivaroxabana-15'], usa: 'clcr', refs: ['rim-rivaroxabana'], bandas: [g(15, 'Não recomendada abaixo de 15 mL/min.'), a(30, 'A dose das 3 primeiras semanas não muda, mas o nível no sangue sobe: usar com cautela.')], ok: 'Mesma dose nas 3 primeiras semanas.' },

  // Dor, gota e reumatologia
  { ids: ['ibuprofeno-600', 'ibuprofeno-400'], usa: 'clcr', refs: ['rim-ibuprofeno', 'pcdt-drc-cp56-2026'], bandas: [g(30, 'Contraindicado na insuficiência renal grave.'), a(60, 'Evitar anti-inflamatório na doença renal crônica: pode piorar o rim.')] },
  { ids: ['naproxeno-500', 'naproxeno-sodico-550'], usa: 'clcr', refs: ['rim-naproxeno', 'pcdt-drc-cp56-2026'], bandas: [g(30, 'Contraindicado abaixo de 30 mL/min.'), a(60, 'Evitar anti-inflamatório na doença renal crônica: pode piorar o rim.')] },
  { ids: ['diclofenaco-50'], usa: 'tfg', refs: ['rim-diclofenaco-sodico', 'pcdt-drc-cp56-2026'], bandas: [g(15, 'Contraindicado com TFG abaixo de 15.'), a(60, 'Evitar anti-inflamatório na doença renal crônica: pode piorar o rim.')] },
  { ids: ['nimesulida-100'], usa: 'clcr', refs: ['bula-nimesulida', 'pcdt-drc-cp56-2026'], bandas: [g(30, 'Contraindicada na insuficiência renal grave.'), a(60, 'Evitar anti-inflamatório na doença renal crônica: pode piorar o rim.')] },
  { ids: ['cetoprofeno-50', 'cetoprofeno-200'], usa: 'clcr', refs: ['bula-cetoprofeno', 'pcdt-drc-cp56-2026'], bandas: [g(30, 'Contraindicado na insuficiência renal grave.'), a(60, 'Evitar anti-inflamatório na doença renal crônica: pode piorar o rim.')] },
  { ids: ['meloxicam-15'], usa: 'clcr', refs: ['bula-meloxicam', 'pcdt-drc-cp56-2026'], bandas: [g(30, 'Contraindicado na insuficiência renal grave sem diálise. Em hemodiálise, no máximo 7,5 mg por dia.'), a(60, 'Evitar anti-inflamatório na doença renal crônica: pode piorar o rim.')] },
  { ids: ['piroxicam-20'], usa: 'clcr', refs: ['bula-piroxicam', 'pcdt-drc-cp56-2026'], bandas: [g(30, 'Contraindicado na insuficiência renal grave.'), a(60, 'Evitar anti-inflamatório na doença renal crônica: pode piorar o rim.')] },
  { ids: ['acido-mefenamico-500'], usa: 'clcr', refs: ['bula-acido-mefenamico', 'pcdt-drc-cp56-2026'], bandas: [g(60, 'Pela bula, contraindicado com a função do rim alterada.')] },
  { ids: ['cetorolaco-10-sl'], usa: 'clcr', refs: ['bula-cetorolaco', 'pcdt-drc-cp56-2026'], bandas: [g(30, 'Não usar: anti-inflamatório com rim muito doente pode piorar de vez.'), a(60, 'Evitar. Se for indispensável, no máximo 40 mg por dia e por poucos dias.')] },
  { ids: ['celecoxibe-200'], usa: 'clcr', refs: ['bula-celecoxibe', 'pcdt-drc-cp56-2026'], bandas: [g(30, 'Não usar: coxibe também piora o rim.'), a(60, 'Evitar anti-inflamatório na doença renal crônica: pode piorar o rim.')] },
  { ids: ['etoricoxibe-90'], usa: 'clcr', refs: ['bula-etoricoxibe', 'pcdt-drc-cp56-2026'], bandas: [g(30, 'Não usar: coxibe também piora o rim.'), a(60, 'Evitar anti-inflamatório na doença renal crônica: pode piorar o rim.')] },
  { ids: ['aas-500', 'flurbiprofeno-pastilha'], usa: 'clcr', refs: ['cff-algoritmos', 'pcdt-drc-cp56-2026'], bandas: [g(30, 'Não usar em dose para dor.'), a(60, 'Evitar anti-inflamatório na doença renal crônica: pode piorar o rim.')] },
  { ids: ['antiacido-aluminio-magnesio-simeticona', 'leite-de-magnesia'], usa: 'clcr', refs: ['cff-algoritmos'], bandas: [g(30, 'Não usar: alumínio e magnésio acumulam no sangue.'), a(60, 'Evitar uso repetido: alumínio e magnésio podem acumular.')] },
  { ids: ['fexofenadina-180'], usa: 'nenhuma', refs: ['bula-fexofenadina'], ok: 'Mesma dose: a bula não pede ajuste.' },
  { ids: ['tramadol-50'], usa: 'clcr', refs: ['rim-cloridrato-de-tramadol'], bandas: [a(30, 'Aumentar o intervalo entre as doses: demora mais a sair do corpo. Não usar a forma de liberação prolongada.')] },
  { ids: ['colchicina-05'], usa: 'tfg', refs: ['rim-colchicina', 'rbmfc-gota-2017'], bandas: [g(15, 'Contraindicada com TFG abaixo de 15.'), g(30, 'Evitar. A revisão usada no app manda não usar abaixo de 30; a bula admite, de 15 a 29, 0,5 mg a cada 2 ou 3 dias.'), a(60, '0,5 mg, 1 vez ao dia. O esquema de crise da receita padrão passa disso.')] },
  { ids: ['alopurinol-100'], usa: 'clcr', refs: ['rim-alopurinol', 'hu-univasf-doses-guia'], bandas: [a(10, 'No máximo 100 mg por dia, ou 100 mg com mais de 1 dia de intervalo.'), a(20, 'No máximo 200 mg por dia.', true)], ok: 'Começar com 100 mg e subir devagar.' },
  { ids: ['metotrexato-2-5'], usa: 'clcr', refs: ['rim-metotrexato', 'pcdt-artrite-reumatoide-2026'], bandas: [g(30, 'Não usar abaixo de 30 mL/min.'), a(60, 'A bula manda reduzir a dose na insuficiência renal, sem dar o número. Vigiar hemograma e função renal de perto.')] },
  { ids: ['hidroxicloroquina-400'], usa: 'clcr', refs: ['pcdt-lupus-2022', 'rim-hidroxicloroquina'], bandas: [a(50, 'Pode precisar de dose menor. Rim doente aumenta o risco para a retina: não pular o exame de olho.')] },
  { ids: ['alendronato-70'], usa: 'clcr', refs: ['rim-alendronato-de-sodio'], bandas: [g(35, 'Não recomendado abaixo de 35 mL/min.')] },

  // Neurologia e psiquiatria
  { ids: ['gabapentina-300'], usa: 'clcr', refs: ['rim-gabapentina'], bandas: [a(15, 'De 150 a 300 mg por dia, no total (150 mg por dia = 300 mg em dias alternados).'), a(30, 'De 150 a 600 mg por dia, no total (150 mg por dia = 300 mg em dias alternados).'), a(50, 'De 300 a 900 mg por dia, no total, em 3 tomadas.'), a(80, 'De 600 a 1.800 mg por dia, no total, em 3 tomadas.')] },
  { ids: ['pramipexol-0125'], usa: 'clcr', refs: ['rim-dicloridrato-de-pramipexol'], bandas: [a(20, 'Começar com 0,125 mg, 1 vez ao dia. Máximo de 1,5 mg por dia.'), a(50, 'Começar com 0,125 mg, 2 vezes ao dia. Máximo de 2,25 mg por dia.', true)] },
  { ids: ['memantina-10'], usa: 'clcr', refs: ['pcdt-alzheimer-2025', 'rim-cloridrato-de-memantina'], bandas: [g(5, 'Não usar abaixo de 5 mL/min.'), a(30, 'No máximo 10 mg por dia.'), a(50, 'Ficar em 10 mg por dia. Se tolerar bem por 7 dias, pode subir até 20 mg.')] },
  { ids: ['donepezila-5'], usa: 'nenhuma', refs: ['rim-cloridrato-de-donepezila'], ok: 'Mesma dose.' },
  { ids: ['litio-300'], usa: 'clcr', refs: ['rim-carbonato-de-litio', 'hu-univasf-doses-guia'], bandas: [g(30, 'Não usar na insuficiência renal grave: risco de intoxicação.'), a(50, 'Usar 50 a 75% da dose e medir a litemia com mais frequência.', true)] },
  { ids: ['duloxetina-30'], usa: 'clcr', refs: ['rim-cloridrato-de-duloxetina'], bandas: [g(30, 'Não recomendada abaixo de 30 mL/min. Se o benefício justificar, não passar de 30 mg por dia no começo.')] },
  { ids: ['escitalopram-10'], usa: 'clcr', refs: ['rim-oxalato-de-escitalopram'], bandas: [a(30, 'Usar com cautela.')], ok: 'Mesma dose.' },
  { ids: ['fenobarbital-100'], usa: 'clcr', refs: ['rim-fenobarbital'], bandas: [a(30, 'A bula manda reduzir a dose, sem dar o número. Vigiar sonolência.')] },

  // Estômago, alergia e outros
  { ids: ['metoclopramida-10'], usa: 'clcr', refs: ['rim-cloridrato-de-metoclopramida'], bandas: [a(15, 'Um quarto da dose diária (reduzir 75%).', true), a(60, 'Metade da dose diária.', true)] },
  { ids: ['bromoprida-10'], usa: 'clcr', refs: ['rim-bromoprida'], bandas: [a(40, 'Começar com cerca de metade da dose.')] },
  { ids: ['domperidona-10'], usa: 'creatinina', refs: ['rim-domperidona'], especial: (r) => (r.creatinina > 6 ? { nivel: 'atencao', texto: 'Creatinina acima de 6: tomar só 1 ou 2 vezes ao dia, e pode ser preciso reduzir a dose.' } : { nivel: 'ok', texto: 'Mesma dose.' }) },
  { ids: ['ondansetrona-8'], usa: 'nenhuma', refs: ['rim-cloridrato-de-ondansetrona'], ok: 'Mesma dose.' },
  { ids: ['loratadina-10'], usa: 'clcr', refs: ['rim-claritin'], bandas: [a(30, 'Começar com 10 mg em dias alternados.')] },
  { ids: ['tansulosina-04'], usa: 'clcr', refs: ['rim-cloridrato-de-tansulosina'], bandas: [a(10, 'Sem estudos abaixo de 10 mL/min: usar com cautela.')], ok: 'Mesma dose.' },
  { ids: ['acetazolamida-250'], usa: 'tfg', refs: ['rim-acetazolamida'], bandas: [g(10, 'Contraindicada com TFG abaixo de 10.'), a(60, 'Metade da dose, ou a mesma dose de 12 em 12 horas.')] },
  {
    ids: ['acido-tranexamico-250'], usa: 'creatinina', refs: ['rim-hemoblock'],
    especial: ({ creatinina: c }) =>
      c > 5.7 ? { nivel: 'atencao', texto: 'Metade da dose, 1 vez ao dia (creatinina acima de 5,7).' }
        : c > 2.8 ? { nivel: 'atencao', texto: 'Mesma dose, só 1 vez ao dia (creatinina de 2,8 a 5,7).' }
          : c >= 1.4 ? { nivel: 'atencao', texto: 'Mesma dose, 2 vezes ao dia, de 12 em 12 horas (creatinina de 1,4 a 2,8).' }
            : { nivel: 'ok', texto: 'Mesma dose.' },
  },
]

const POR_ID = new Map(REGRAS_RIM.flatMap((r) => r.ids.map((id) => [id, r] as const)))
export const regraRim = (id: string) => POR_ID.get(id)

/** Faz as contas. `null` se faltar dado, se o valor for impossível ou se for menor de 18 anos. */
export function calcularRim(d: DadosRim): Rim | null {
  const { creatinina, idade, sexo, peso } = d
  if (!creatinina || !(creatinina >= 0.1 && creatinina <= 30) || !idade || !(idade >= 18 && idade <= 120) || !sexo) return null
  const temPeso = peso !== undefined && peso >= 25 && peso <= 350
  const clcr = temPeso ? cockcroftGault(creatinina, idade, peso, sexo) : undefined
  return { creatinina, idade, sexo, peso: temPeso ? peso : undefined, tfg: ckdEpi2021(creatinina, idade, sexo), clcr }
}

export type ItemRim = { med: Medicamento; refs: string[]; conta: string } & (Ajuste | { nivel: 'falta-peso' | 'sem-dado'; texto: string })

/** O ajuste de um remédio para este rim. */
export function ajusteRim(med: Medicamento, r: Rim): ItemRim {
  const regra = POR_ID.get(med.id)
  if (!regra) return { med, refs: [], conta: '', nivel: 'sem-dado', texto: 'Ainda não tenho o ajuste pelo rim deste remédio. Conferir a bula.' }
  const base = { med, refs: regra.refs }
  if (regra.usa === 'nenhuma') return { ...base, conta: '', nivel: 'ok', texto: regra.ok ?? 'Mesma dose.' }
  if (regra.usa === 'clcr' && r.clcr === undefined) return { ...base, conta: '', nivel: 'falta-peso', texto: 'Este usa o clearance de creatinina: preencha o peso.' }
  const v = regra.usa === 'clcr' ? r.clcr! : regra.usa === 'tfg' ? r.tfg : r.creatinina
  const n = v.toFixed(v < 100 ? 1 : 0).replace('.', ',')
  const conta = regra.usa === 'clcr' ? `ClCr ${n} mL/min` : regra.usa === 'tfg' ? `TFG ${n}` : `creatinina ${n}`
  if (regra.especial) return { ...base, conta, ...regra.especial(r) }
  // Compara com o valor mostrado (1 casa), para a tela e a regra nunca discordarem.
  const x = Math.round(v * 10) / 10
  const b = regra.bandas?.find((y) => x < y.ate || (y.inclui && x === y.ate))
  return { ...base, conta, ...(b ? { nivel: b.nivel, texto: b.texto } : { nivel: 'ok' as const, texto: regra.ok ?? 'Mesma dose.' }) }
}
