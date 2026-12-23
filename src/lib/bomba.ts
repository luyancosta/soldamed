// Drogas em bomba: preparo, faixa e conversão para mL/h. Fontes: InCor/HCFMUSP (manual de preparo, 2021, e nota técnica 231/2023),
// HU-Univasf/Ebserh (guia de diluição, 2018), Portal Afya (milrinona e nitroprussiato).

export type Unidade = 'mcg/kg/min' | 'mcg/min' | 'UI/min' | 'mcg/kg/h' | 'mg/kg/h'
export type Droga = {
  id: string
  nome: string
  grupo: 'Sobe a pressão' | 'Força do coração' | 'Baixa a pressão' | 'Sedação'
  /** Concentração em mcg/mL (vasopressina: UI/mL). */
  preparos: { nome: string; como: string; conc: number }[]
  unidade: Unidade
  min: number
  max: number
  inicio: number
  passos: number[]
  uso: string
  cuidados: string[]
  ref: string
}

export const DROGAS: Droga[] = [
  { id: 'noradrenalina', nome: 'Noradrenalina', grupo: 'Sobe a pressão', unidade: 'mcg/kg/min', min: 0.05, max: 1, inicio: 0.1, passos: [0.05, 0.1, 0.2, 0.3, 0.5, 1], ref: 'incor-noradrenalina-2023',
    preparos: [{ nome: 'Simples', como: '4 ampolas de 4 mL (16 mg) + 234 mL de soro glicosado 5%', conc: 64 }, { nome: 'Dobrada', como: '8 ampolas de 4 mL (32 mg) + 218 mL de soro glicosado 5%', conc: 128 }],
    uso: 'Primeira escolha em quase todo choque.',
    cuidados: ['A ampola de 4 mL tem 4 mg de noradrenalina. No rótulo pode estar escrito 8 mg de hemitartarato: é a mesma coisa.', 'Dá para começar em veia boa do braço, vigiando o local, até ter o acesso central. Vazou: necrose.', 'Passou de 0,25 mcg/kg/min: juntar vasopressina e pensar em hidrocortisona.'] },
  { id: 'adrenalina', nome: 'Adrenalina', grupo: 'Sobe a pressão', unidade: 'mcg/kg/min', min: 0.05, max: 2, inicio: 0.05, passos: [0.05, 0.1, 0.2, 0.3, 0.5, 1], ref: 'incor-preparo-2021',
    preparos: [{ nome: 'Padrão', como: '4 ampolas de 1 mL (4 mg) + 246 mL de soro fisiológico ou glicosado 5%', conc: 16 }],
    uso: 'Choque anafilático, choque séptico que não responde, coração fraco com pressão baixa, bradicardia.',
    cuidados: ['Sobe o lactato e o ritmo do coração: o lactato deixa de guiar.', 'Dose alta corre muito volume neste preparo: pedir a solução concentrada do seu serviço.', 'Acesso central. Proteger da luz.'] },
  { id: 'vasopressina', nome: 'Vasopressina', grupo: 'Sobe a pressão', unidade: 'UI/min', min: 0.01, max: 0.04, inicio: 0.03, passos: [0.01, 0.02, 0.03, 0.04], ref: 'incor-preparo-2021',
    preparos: [{ nome: 'Padrão', como: '1 ampola de 1 mL (20 UI) + 99 mL de soro fisiológico ou glicosado 5%', conc: 0.2 }],
    uso: 'Junto com a noradrenalina no choque séptico. Dose fixa, não se ajusta pela pressão.',
    cuidados: ['Acima de 0,04 UI/min: falta sangue no intestino, nos dedos e no coração.', 'Acesso central. Vigiar sódio.'] },
  { id: 'dopamina', nome: 'Dopamina', grupo: 'Sobe a pressão', unidade: 'mcg/kg/min', min: 5, max: 20, inicio: 5, passos: [5, 7.5, 10, 15, 20], ref: 'incor-preparo-2021',
    preparos: [{ nome: 'Padrão', como: '5 ampolas de 10 mL (250 mg) + 200 mL de soro fisiológico ou glicosado 5%', conc: 1000 }],
    uso: 'Bradicardia com pressão baixa. No choque, só se não houver noradrenalina: dá mais arritmia.',
    cuidados: ['Veia grossa ou central: vazou, dá necrose.'] },
  { id: 'dobutamina', nome: 'Dobutamina', grupo: 'Força do coração', unidade: 'mcg/kg/min', min: 2, max: 20, inicio: 2.5, passos: [2.5, 5, 7.5, 10, 15, 20], ref: 'incor-preparo-2021',
    preparos: [{ nome: 'Simples', como: '1 ampola de 20 mL (250 mg) + 230 mL de soro fisiológico ou glicosado 5%', conc: 1000 }, { nome: 'Concentrada', como: '1 ampola de 20 mL (250 mg) + 80 mL de soro fisiológico ou glicosado 5%', conc: 2500 }],
    uso: 'Coração fraco com má perfusão. Pressão baixa: começar a noradrenalina antes ou junto.',
    cuidados: ['Pode baixar a pressão e dar arritmia.', 'Pode correr em veia grossa do braço.'] },
  { id: 'milrinona', nome: 'Milrinona', grupo: 'Força do coração', unidade: 'mcg/kg/min', min: 0.25, max: 0.75, inicio: 0.375, passos: [0.25, 0.375, 0.5, 0.625, 0.75], ref: 'afya-milrinona',
    preparos: [{ nome: 'Padrão', como: '20 mL (20 mg) + 80 mL de soro fisiológico ou glicosado 5%', conc: 200 }],
    uso: 'Coração fraco em quem usa betabloqueador ou tem pressão alta no pulmão.',
    cuidados: ['Baixa a pressão e demora horas para sair. Sem dose de ataque no choque.', 'Rim ruim: baixar. Depuração de 50: até 0,43; de 30: até 0,33; de 10: até 0,23 mcg/kg/min.', 'Não misturar com furosemida: precipita.'] },
  { id: 'nitroglicerina', nome: 'Nitroglicerina', grupo: 'Baixa a pressão', unidade: 'mcg/min', min: 5, max: 200, inicio: 10, passos: [5, 10, 20, 50, 100, 200], ref: 'univasf-diluicao-2018',
    preparos: [{ nome: 'Padrão', como: '1 ampola de 10 mL (50 mg) + 240 mL de soro glicosado 5% ou fisiológico', conc: 200 }],
    uso: 'Edema agudo de pulmão com pressão alta, dor do infarto.',
    cuidados: ['Não usar com pressão baixa, infarto do ventrículo direito, ou sildenafila nas últimas 24 horas (tadalafila, 48).', 'Frasco de vidro ou bolsa sem PVC: gruda no plástico.', 'Subir 5 a 10 mcg/min a cada 5 minutos.'] },
  { id: 'nitroprussiato', nome: 'Nitroprussiato', grupo: 'Baixa a pressão', unidade: 'mcg/kg/min', min: 0.3, max: 10, inicio: 0.5, passos: [0.3, 0.5, 1, 2, 3, 5], ref: 'univasf-diluicao-2018',
    preparos: [{ nome: 'Padrão', como: '1 frasco de 50 mg (2 mL) + 248 mL de soro glicosado 5%', conc: 200 }],
    uso: 'Emergência hipertensiva, dissecção de aorta (depois do betabloqueador).',
    cuidados: ['Proteger da luz o frasco e o equipo.', 'Conferir o rótulo: há ampola com outra quantidade.', 'Acima de 2 por muito tempo, ou rim ruim: risco de cianeto (confusão, acidose). 10 só por 10 minutos.', 'Evitar na gestação, na pressão alta do crânio e no infarto.'] },
  { id: 'fentanil', nome: 'Fentanil', grupo: 'Sedação', unidade: 'mcg/kg/h', min: 0.7, max: 10, inicio: 1, passos: [0.7, 1, 1.5, 2, 3, 5], ref: 'univasf-diluicao-2018',
    preparos: [{ nome: 'Diluído', como: '50 mL (2,5 mg) + 200 mL de soro fisiológico ou glicosado 5%', conc: 10 }, { nome: 'Puro', como: 'Sem diluir, em seringa', conc: 50 }],
    uso: 'Primeiro tirar a dor, depois sedar.',
    cuidados: ['O usual fica entre 50 e 100 mcg por hora. Acumula com os dias.'] },
  { id: 'midazolam', nome: 'Midazolam', grupo: 'Sedação', unidade: 'mg/kg/h', min: 0.02, max: 0.2, inicio: 0.05, passos: [0.02, 0.05, 0.1, 0.15, 0.2], ref: 'incor-preparo-2021',
    preparos: [{ nome: 'Padrão', como: '30 mL (150 mg) + 120 mL de soro fisiológico ou glicosado 5%', conc: 1000 }],
    uso: 'Convulsão que não para, abstinência de álcool, ou quando a pressão não aguenta propofol.',
    cuidados: ['Acumula no rim ruim, no idoso e com os dias: demora a acordar e dá mais delirium.'] },
  { id: 'propofol', nome: 'Propofol 1%', grupo: 'Sedação', unidade: 'mcg/kg/min', min: 5, max: 80, inicio: 10, passos: [5, 10, 20, 30, 50, 80], ref: 'incor-preparo-2021',
    preparos: [{ nome: 'Puro', como: 'Sem diluir (10 mg/mL). Trocar frasco e equipo a cada 12 horas', conc: 10000 }],
    uso: 'Sedação de quem vai acordar logo.',
    cuidados: ['Baixa a pressão.', 'Acima de 80 mcg/kg/min por mais de 48 horas: risco da síndrome do propofol (acidose, CPK alta, arritmia). Não usar assim em criança.'] },
  { id: 'cetamina', nome: 'Cetamina', grupo: 'Sedação', unidade: 'mg/kg/h', min: 0.05, max: 2.5, inicio: 0.2, passos: [0.05, 0.1, 0.2, 0.4, 1, 2], ref: 'incor-preparo-2021',
    preparos: [{ nome: 'Padrão', como: '10 mL (500 mg) + 240 mL de soro fisiológico ou glicosado 5%', conc: 2000 }],
    uso: 'Dor, até 0,4. Asma grave intubada, doses maiores.',
    cuidados: ['Secreção, coração acelerado e alucinação.'] },
  { id: 'dexmedetomidina', nome: 'Dexmedetomidina', grupo: 'Sedação', unidade: 'mcg/kg/h', min: 0.2, max: 1.5, inicio: 0.4, passos: [0.2, 0.4, 0.7, 1, 1.5], ref: 'incor-preparo-2021',
    preparos: [{ nome: 'Padrão', como: '1 frasco de 2 mL (200 mcg) + 48 mL de soro fisiológico ou glicosado 5%', conc: 4 }],
    uso: 'Sedação leve e desmame. Não para o respirar.',
    cuidados: ['Nunca em bolus direto. Baixa a pressão e a frequência.'] },
]

export const usaPeso = (u: Unidade) => u.includes('/kg')
/** Quanto corre por hora, em mcg (ou UI), para dose 1. */
const porHora = (u: Unidade, peso: number) => (u === 'mcg/kg/min' ? 60 * peso : u === 'mcg/kg/h' ? peso : u === 'mg/kg/h' ? 1000 * peso : 60)
export function vazaoBomba(u: Unidade, conc: number, dose: number | undefined, pesoKg: number | undefined) {
  if (dose === undefined || !(dose > 0) || (usaPeso(u) && !(pesoKg !== undefined && pesoKg >= 2 && pesoKg <= 300))) return null
  return (dose * porHora(u, pesoKg ?? 1)) / conc
}
export function doseBomba(u: Unidade, conc: number, mlH: number | undefined, pesoKg: number | undefined) {
  if (mlH === undefined || !(mlH > 0) || (usaPeso(u) && !(pesoKg !== undefined && pesoKg >= 2 && pesoKg <= 300))) return null
  return (mlH * conc) / porHora(u, pesoKg ?? 1)
}

export const CHOQUES: { nome: string; pista: string; conduta: string[] }[] = [
  { nome: 'Séptico', pista: 'Febre ou infecção, pele quente no começo.', conduta: ['Antibiótico na 1ª hora e soro.', 'Noradrenalina, média de 65 mmHg. Não esperar todo o soro.', 'Subindo: vasopressina 0,03 UI/min e hidrocortisona 200 mg por dia.', 'Coração fraco no ultrassom: dobutamina ou adrenalina.'] },
  { nome: 'Cardiogênico', pista: 'Pele fria, pulmão molhado, jugular cheia.', conduta: ['Eletrocardiograma já. Infarto: abrir a artéria.', 'Pressão baixa: noradrenalina primeiro. Depois dobutamina.', 'Soro só em pequena quantidade, se o pulmão está limpo.'] },
  { nome: 'Hemorrágico ou por falta de volume', pista: 'Trauma, sangramento, vômito e diarreia. Pele fria, jugular vazia.', conduta: ['Parar o sangramento e dar sangue cedo. Diarreia: soro.', 'Noradrenalina só como ponte, enquanto o volume entra.'] },
  { nome: 'Anafilático', pista: 'Alergia, urticária, chiado, minutos depois do contato.', conduta: ['Adrenalina no músculo, na coxa. Repetir em 5 minutos.', 'Não respondeu a 2 doses: adrenalina em bomba e soro.'] },
  { nome: 'Obstrutivo', pista: 'Jugular cheia com pulmão limpo.', conduta: ['Tratar a causa: embolia, tamponamento, pneumotórax hipertensivo.', 'Noradrenalina como ponte. Cuidado com muito soro na embolia.'] },
  { nome: 'Da medula (neurogênico)', pista: 'Trauma da coluna, pressão baixa com pulso lento e pele quente.', conduta: ['Afastar sangramento primeiro.', 'Noradrenalina. Pulso lento: atropina.'] },
]
