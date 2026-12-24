// Emergência da criança pelo peso: junta numa tela só as doses das telas do plantão (mesmas funções, mesmos números)
// e acrescenta choque, taquicardia, bradicardia, hipoglicemia e potássio alto. Tudo na veia ou no osso, salvo quando dito.
import { cargaChoque, dosesParadaCrianca } from './parada'
import { dosesIntubacao, tuboCrianca } from './intubacao'
import { dosesAsmaCrianca, dosesConvulsao, dosesCrupe } from './pediatria'
import { dosesHerniacao } from './trauma'
import { doseAdrenalina, doseGlucagon, naloxonaPediatrica } from './urgencias'

export type Linha = { nome: string; conta: string; valor: string; como?: string }
export type Secao = { id: string; nome: string; linhas: Linha[]; passos?: string[]; veja: { rota: string; nome: string }; refs: string[] }

export const PESO = { min: 3, max: 60 }
const n = (v: number, casas = v < 1 ? 2 : 1) => v.toLocaleString('pt-BR', { maximumFractionDigits: casas })
const mgMl = (mg: number, conc: number) => `${n(mg)} mg = ${n(mg / conc)} mL`
const faixa = (a: number, b: number, un: string) => (n(a) === n(b) ? `${n(a)} ${un}` : `${n(a)} a ${n(b)} ${un}`)

/** Peso típico por idade (Manual MSD). Idade quebrada: arredonda para baixo. Abaixo de 1 ano a tabela não serve. */
const PESO_IDADE = [10, 12, 14, 16, 18, 20, 22, 25, 28, 30, 35, 40, 45, 50, 55]
export const pesoPelaIdade = (meses: number | undefined) => (meses === undefined || !(meses >= 12 && meses < 192) ? null : PESO_IDADE[Math.floor(meses / 12) - 1])
/** Peso muito longe do esperado: costuma ser erro de digitação ou meses no lugar de anos. */
export function pesoEstranho(pesoKg: number, meses: number | undefined) {
  if (meses === undefined) return false
  const t = pesoPelaIdade(meses)
  return t === null ? pesoKg > 13 : pesoKg < t * 0.6 || pesoKg > t * 2
}

/** Limites do quadro do HU-UFGD (2024), adaptado do PALS. Fora deles: alerta. */
export function limitesIdade(meses: number | undefined) {
  if (meses === undefined || !(meses >= 0 && meses < 216)) return null
  const a = meses / 12
  const fc = meses < 3 ? 205 : a < 2 ? 190 : a < 10 ? 140 : 100
  const fr = a < 1 ? 60 : a < 4 ? 40 : a < 6 ? 34 : a < 13 ? 30 : 16
  const pas = meses < 1 ? 60 : a < 1 ? 70 : a < 10 ? 70 + 2 * Math.floor(a) : 90
  return { fc, fr, pas }
}

export function emergenciaCrianca(pesoKg: number | undefined, meses?: number): Secao[] | null {
  if (pesoKg === undefined || !(pesoKg >= PESO.min && pesoKg <= PESO.max)) return null
  const p = pesoKg
  const anos = meses === undefined ? undefined : meses / 12
  const par = dosesParadaCrianca(p)!
  const conv = dosesConvulsao(p)!
  const crupe = dosesCrupe(p)!
  const asma = dosesAsmaCrianca(p, anos)
  const hern = dosesHerniacao(p)!
  const tubo = tuboCrianca(anos)
  const iot = dosesIntubacao(p, 0, anos === undefined || anos >= 1 ? 'crianca' : 'bebe')!
  const iotChoque = dosesIntubacao(p, 1, 'crianca')!
  const adolescente = anos !== undefined && anos >= 12
  const im = doseAdrenalina(p, !adolescente)!
  const naloxona = naloxonaPediatrica(p)!
  const j = ([a, b]: [number, number]) => (a === b ? `${a} J` : `${a} a ${b} J`)
  const bolus = Math.min(500, 10 * p)
  const adeno1 = Math.min(6, 0.1 * p)
  const adeno2 = Math.min(12, 0.2 * p)
  const amio = Math.min(300, 5 * p)
  const atropina = Math.min(0.5, Math.max(0.1, 0.02 * p))
  const glicoseG = Math.min(25, 0.5 * p)
  const calcioMl = [Math.min(20, 0.5 * p), Math.min(20, p)]
  const ceftriaxona = Math.min(2000, 50 * p)
  const drogaIot = (l: { nome: string; dose: string; mg: [number, number]; ml: [number, number]; apresentacao: string }, un = 'mg', como?: string): Linha => ({ nome: l.nome, conta: l.dose, valor: `${faixa(l.mg[0], l.mg[1], un)} = ${faixa(l.ml[0], l.ml[1], 'mL')}`, como: [l.apresentacao, como].filter(Boolean).join('. ') })

  return [
    {
      id: 'parada', nome: 'Parada',
      linhas: [
        { nome: 'Adrenalina diluída', conta: '0,01 mg/kg, a cada 3 a 5 minutos', valor: `${n(par.adrenalina.mg, 2)} mg = ${n(par.adrenalina.ml)} mL`, como: '1 ampola (1 mL) + 9 mL de soro. Lavar com soro.' },
        { nome: 'Choque', conta: '2 J/kg, depois 4, depois 4 a 10', valor: `${j(cargaChoque(0, p))}, depois ${j(cargaChoque(1, p))}, depois ${j(cargaChoque(2, p))}`, como: 'Só em fibrilação ventricular ou taquicardia sem pulso.' },
        { nome: 'Amiodarona', conta: '5 mg/kg, depois do 3º choque', valor: `${n(par.amiodarona.mg, 0)} mg = ${n(par.amiodarona.ml)} mL`, como: 'Ampola de 50 mg/mL. Pode repetir até 2 vezes.' },
        { nome: 'Ou lidocaína', conta: '1 mg/kg', valor: `${n(par.lidocaina.mg, 0)} mg = ${n(par.lidocaina.ml)} mL`, como: 'A 2%, sem vasoconstritor.' },
      ],
      passos: ['100 a 120 compressões por minuto. Duas pessoas: 15 por 2. Sozinho: 30 por 2.', 'Sem choque a dar: adrenalina o quanto antes.'],
      veja: { rota: '/plantao/parada', nome: 'Parada com relógio' }, refs: ['aha-pals-algoritmo-2025', 'msd-rcp-crianca'],
    },
    {
      id: 'convulsao', nome: 'Convulsão com mais de 5 minutos',
      linhas: [
        { nome: 'Midazolam na veia ou no músculo', conta: '0,2 mg/kg, até 10 mg', valor: mgMl(conv.midazolamIvIm.mg, 5), como: 'Ampola de 5 mg/mL (15 mg em 3 mL). Existe a de 1 mg/mL: ler o rótulo.' },
        { nome: 'Midazolam no nariz', conta: '0,3 mg/kg, até 10 mg', valor: mgMl(conv.midazolamNasal.mg, 5), como: 'Metade em cada narina.' },
        { nome: 'Ou diazepam na veia', conta: '0,2 mg/kg, até 10 mg', valor: mgMl(conv.diazepamIv.mg, 5), como: 'Puro, devagar. Nunca no músculo.' },
        { nome: 'Depois de 2 doses: fenitoína', conta: '20 mg/kg em 20 minutos, até 1.500 mg', valor: mgMl(conv.fenitoinaMg, 50), como: `Em ${n(Math.max(20, Math.ceil(conv.fenitoinaMg / 50) * 10), 0)} mL ou mais, só de soro fisiológico. Com monitor.` },
        { nome: 'Ou fenobarbital', conta: '20 mg/kg em 20 minutos, até 1.000 mg', valor: mgMl(conv.fenobarbitalMg, 100), como: 'Ampola de 100 mg/mL. Pode parar de respirar.' },
      ],
      passos: ['Oxigênio, de lado, glicemia na hora.', 'Não parou em 5 minutos: repetir o primeiro remédio 1 vez, não mais.', 'Já toma fenitoína: 5 mg/kg em vez de 20.'],
      veja: { rota: '/plantao/convulsao-febril', nome: 'Convulsão com febre' }, refs: ['einstein-crise-epileptica-pediatria', 'hupe-injetaveis-2025'],
    },
    {
      id: 'intubacao', nome: 'Intubação',
      linhas: [
        drogaIot(iot.sedativos.find((s) => s.nome === 'Cetamina')!, 'mg', 'Em 1 minuto'),
        { ...drogaIot(iotChoque.sedativos.find((s) => s.nome === 'Cetamina')!), nome: 'Cetamina, se em choque' },
        drogaIot(iot.sedativos.find((s) => s.nome === 'Etomidato')!, 'mg', 'Evitar na sepse'),
        drogaIot(iot.bloqueadores.find((s) => s.nome === 'Rocurônio')!),
        ...(anos === undefined ? [] : [drogaIot(iot.bloqueadores.find((s) => s.nome === 'Succinilcolina')!)]),
        ...(tubo ? [{ nome: 'Tubo sem balonete', conta: 'pela idade', valor: `${tubo.tubo}, até ${tubo.cm} cm nos lábios`, como: 'Com balonete: meio número menor. Ter um acima e um abaixo.' }] : []),
      ],
      passos: ['Um sedativo e um bloqueador. Aspirador, máscara e tubo prontos antes.', 'Em choque: soro e adrenalina antes do tubo.', ...(anos === undefined ? ['Preencha a idade para ver o tubo e a succinilcolina.'] : ['Succinilcolina não: potássio alto, queimado, esmagado ou doença do músculo.'])],
      veja: { rota: '/plantao/intubacao', nome: 'Intubação completa' }, refs: ['ufgd-sri-pediatria-2024'],
    },
    {
      id: 'choque', nome: 'Choque e sepse',
      linhas: [
        { nome: 'Ringer ou soro fisiológico', conta: '10 mL/kg, até 500 mL', valor: `${n(bolus, 0)} mL`, como: 'Pressão baixa: em 10 minutos. Pressão normal: em 20. Reavaliar antes de repetir.' },
        { nome: 'Limite na 1ª hora', conta: adolescente ? '30 mL/kg' : '40 mL/kg', valor: `${n((adolescente ? 30 : 40) * p, 0)} mL`, como: 'Fígado cresceu ou pulmão encheu: parar o soro.' },
        { nome: 'Adrenalina em bomba', conta: '0,05 a 0,1 mcg/kg/min', valor: `${n((0.05 * p * 60) / 16)} a ${n((0.1 * p * 60) / 16)} mL/h`, como: '2 ampolas (2 mg) + 120 mL de soro = 16 mcg/mL. Pode começar em veia boa do braço.' },
        { nome: 'Ou noradrenalina, se quente e pressão baixa', conta: '0,05 a 0,1 mcg/kg/min', valor: `${n((0.05 * p * 60) / 8)} a ${n((0.1 * p * 60) / 8)} mL/h`, como: '1 mL (1 mg de base) + 130 mL de glicosado = 8 mcg/mL.' },
        { nome: 'Ceftriaxona', conta: '50 mg/kg por dose, até 2 g', valor: `${n(ceftriaxona, 0)} mg`, como: meses !== undefined && meses < 2 ? 'Menos de 2 meses: não. Usar ampicilina com cefotaxima.' : 'Na 1ª hora. De 12 em 12 horas se pode ser meningite. Longe de cálcio e Ringer.' },
        { nome: 'Hidrocortisona, se não responde à droga', conta: '1 a 2 mg/kg, até 100 mg', valor: faixa(Math.min(100, p), Math.min(100, 2 * p), 'mg'), como: 'Ou logo, se usa corticoide sempre ou tem doença da suprarrenal.' },
      ],
      passos: ['Sem veia em 5 minutos: intraóssea.', 'Hemocultura antes do antibiótico, sem atrasar.', 'Coração ou rim doente: 5 mL/kg por vez. Cetoacidose, dengue e desnutrição grave têm regra própria.'],
      veja: { rota: '/plantao/drogas-bomba', nome: 'Drogas em bomba' }, refs: ['hcufmg-sepse-pediatria-2025', 'ufgd-sepse-pediatria-2024', 'gvs-meningites-2024'],
    },
    {
      id: 'anafilaxia', nome: 'Anafilaxia',
      linhas: [
        { nome: 'Adrenalina pura, no músculo da coxa', conta: `0,01 mg/kg, até ${adolescente ? '0,5' : '0,3'} mg`, valor: `${n(im.mg, 2)} mg = ${n(im.ml, 2)} mL`, como: 'Já, antes de tudo. Repetir em 5 a 15 minutos.' },
        { nome: 'Soro fisiológico', conta: '5 a 10 mL/kg em 5 minutos', valor: faixa(Math.round(5 * p), Math.round(10 * p), 'mL') },
        { nome: 'Chiado: salbutamol com espaçador', conta: '1 jato a cada 2 kg, até 10', valor: `${Math.max(1, Math.min(10, Math.round(p / 2)))} jatos`, como: 'A cada 20 minutos.' },
      ],
      passos: ['Deitar com as pernas para cima. Não sentar de repente.', 'Corticoide e antialérgico não substituem a adrenalina.'],
      veja: { rota: '/plantao/anafilaxia', nome: 'Anafilaxia' }, refs: ['consenso-alergia-alimentar-2018'],
    },
    {
      id: 'taquicardia', nome: 'Coração muito rápido, com pulso',
      linhas: [
        { nome: 'Adenosina, 1ª dose', conta: '0,1 mg/kg, até 6 mg', valor: `${n(adeno1, 2)} mg = ${n(adeno1 / 3, 2)} mL`, como: 'Ampola de 3 mg/mL. Num tranco só, com 5 a 10 mL de soro logo atrás.' },
        { nome: 'Adenosina, 2ª dose', conta: '0,2 mg/kg, até 12 mg', valor: `${n(adeno2, 2)} mg = ${n(adeno2 / 3, 2)} mL` },
        { nome: 'Em choque: cardioversão', conta: '0,5 a 1 J/kg; não foi, 2 J/kg', valor: `${faixa(0.5 * p, p, 'J')}; depois ${n(2 * p, 0)} J`, como: 'Botão SINC ligado. Sedar, sem atrasar.' },
        { nome: 'Não resolveu: amiodarona', conta: '5 mg/kg em 1 hora, até 300 mg', valor: mgMl(amio, 50), como: 'Só em soro glicosado, com o cardiologista.' },
      ],
      passos: ['Parece taquicardia supraventricular: 220 ou mais no bebê, 180 ou mais na criança.', 'Abaixo disso, quase sempre é febre, dor ou falta de volume: tratar a causa.', 'Estável: gelo no rosto (sem tapar o nariz) ou assoprar com força, antes da adenosina.', 'QRS largo: tratar como taquicardia ventricular.'],
      veja: { rota: '/plantao/arritmias', nome: 'Arritmias (adulto)' }, refs: ['afya-taquicardia-ped-2025'],
    },
    {
      id: 'bradicardia', nome: 'Coração lento, com pulso',
      linhas: [
        { nome: 'Adrenalina diluída', conta: '0,01 mg/kg, a cada 3 a 5 minutos', valor: `${n(par.adrenalina.mg, 2)} mg = ${n(par.adrenalina.ml)} mL`, como: '1 ampola (1 mL) + 9 mL de soro.' },
        { nome: 'Atropina, se reflexo vagal ou bloqueio', conta: '0,02 mg/kg, de 0,1 a 0,5 mg', valor: `${n(atropina, 2)} mg = ${n(atropina / 0.25)} mL`, como: 'Ampola de 0,25 mg/mL. Pode repetir 1 vez.' },
      ],
      passos: ['Na criança, quase sempre é falta de oxigênio: ventilar primeiro.', 'Abaixo de 60 e mal perfundida, mesmo ventilando: comprimir o tórax.'],
      veja: { rota: '/plantao/parada', nome: 'Parada com relógio' }, refs: ['aha-pals-bradicardia-2025'],
    },
    {
      id: 'hipoglicemia', nome: 'Glicose baixa',
      linhas: [
        { nome: 'Glicose a 10%', conta: '5 mL/kg (0,5 g/kg), até 25 g', valor: `${n(glicoseG * 10, 0)} mL`, como: 'A mais segura para a veia. Devagar, 2 a 3 mL por minuto.' },
        { nome: 'Ou glicose a 25%', conta: '2 mL/kg', valor: `${n(glicoseG * 4, 0)} mL`, como: `${n(glicoseG * 2)} mL de glicose 50% + ${n(glicoseG * 2)} mL de água para injeção. Veia boa.` },
        { nome: 'Sem veia, no diabético: glucagon', conta: '0,5 mg abaixo de 25 kg; 1 mg acima', valor: `${n(doseGlucagon(p)!)} mg`, como: 'No músculo ou embaixo da pele.' },
      ],
      passos: ['Tratar abaixo de 70. Repetir a glicemia em 15 a 30 minutos.', 'Nunca glicose a 50% pura na criança.', 'Depois, soro com glicose correndo, senão cai de novo.'],
      veja: { rota: '/plantao/hipoglicemia', nome: 'Hipoglicemia' }, refs: ['hcufmg-sepse-pediatria-2025', 'einstein-crise-epileptica-pediatria', 'msd-hipoglicemia'],
    },
    {
      id: 'asma', nome: 'Asma grave',
      linhas: asma
        ? [
            { nome: 'Salbutamol com espaçador', conta: 'a cada 20 minutos, 3 vezes', valor: asma.salbutamolGrave },
            { nome: 'Ipratrópio inalado', conta: 'junto, na 1ª hora', valor: `${asma.ipratropioMcg} mcg` },
            { nome: 'Prednisolona por boca', conta: '1 a 2 mg/kg', valor: `${faixa(asma.prednisolonaMg[0], asma.prednisolonaMg[1], 'mg')} = ${faixa(asma.prednisolonaMl[0], asma.prednisolonaMl[1], 'mL')}`, como: 'Xarope de 3 mg/mL.' },
            { nome: 'Ou hidrocortisona', conta: '2 a 4 mg/kg', valor: faixa(asma.hidrocortisonaMg[0], asma.hidrocortisonaMg[1], 'mg') },
            { nome: 'Sulfato de magnésio', conta: '25 a 75 mg/kg em 20 minutos, até 2 g', valor: `${n(asma.magnesioMg[0], 0)} a ${n(asma.magnesioMg[1], 0)} mg = ${faixa(asma.magnesioMl[0], asma.magnesioMl[1], 'mL')}`, como: 'Ampola a 50%, sempre diluída. Vigiar a pressão.' },
          ]
        : [],
      passos: asma ? ['Oxigênio para saturação de 94 a 98%.', 'Peito mudo ou sonolência: está parando.'] : ['Preencha a idade. Vale a partir de 5 kg.', 'Bebê com chiado: pensar em bronquiolite.'],
      veja: { rota: '/plantao/asma-crianca', nome: 'Asma na criança' }, refs: ['sorocaba-asma-pediatria-2024'],
    },
    {
      id: 'crupe', nome: 'Crupe grave (tosse de cachorro)',
      linhas: [
        { nome: 'Adrenalina pura na nebulização', conta: '0,5 mL/kg, até 5 mL', valor: `${n(crupe.adrenalinaMl)} mL`, como: 'Só inalada. Observar por 4 horas.' },
        { nome: 'Dexametasona', conta: '0,6 mg/kg, dose única, até 10 mg', valor: mgMl(crupe.dexaMg, 4), como: 'Por boca, músculo ou veia. Ampola de 4 mg/mL.' },
      ],
      passos: ['Deixar no colo, sem chorar.', 'Babando e com febre alta: pode ser epiglotite. Não olhar a garganta.'],
      veja: { rota: '/plantao/crupe', nome: 'Crupe' }, refs: ['einstein-laringite-2022'],
    },
    {
      id: 'potassio', nome: 'Potássio alto com ECG alterado',
      linhas: [
        { nome: 'Gluconato de cálcio a 10%', conta: '0,5 a 1 mL/kg em 5 a 30 minutos, até 20 mL', valor: faixa(calcioMl[0], calcioMl[1], 'mL'), como: 'Com monitor. Caiu o pulso: parar. Longe do bicarbonato.' },
        { nome: 'Insulina regular com glicose', conta: '0,1 UI/kg + 5 mL/kg de glicose a 10%', valor: `${n(0.1 * p)} UI + ${n(5 * p, 0)} mL`, como: 'Em 30 minutos. Glicemia de hora em hora.' },
        { nome: 'Salbutamol na nebulização', conta: '0,05 mL/kg da solução de 5 mg/mL', valor: `${n(0.05 * p, 2)} mL`, como: 'Completar com soro fisiológico.' },
        { nome: 'Bicarbonato a 8,4%, se acidose', conta: '1 mEq/kg em 30 minutos', valor: `${n(p)} mL`, como: 'Diluir em volume igual.' },
      ],
      passos: ['Repetir o exame: sangue hemolisado engana. Com ECG alterado, não esperar.', 'Acima de 7 ou sem urinar: chamar a nefrologia para diálise.'],
      veja: { rota: '/plantao/hipercalemia', nome: 'Hipercalemia (adulto)' }, refs: ['garrahan-ira-2012'],
    },
    {
      id: 'cranio', nome: 'Pressão alta no crânio',
      linhas: [
        { nome: 'Salina a 3%', conta: '2 a 5 mL/kg em 10 a 20 minutos', valor: `${hern.salina3Ml[0]} a ${hern.salina3Ml[1]} mL`, como: 'Melhor se a pressão está baixa.' },
        { nome: 'Ou manitol a 20%', conta: '0,5 a 1 g/kg', valor: `${hern.manitolMl[0]} a ${hern.manitolMl[1]} mL`, como: 'Não com pressão baixa.' },
      ],
      passos: ['Pupila que dilatou, pulso caindo e pressão subindo: tratar já e chamar o neurocirurgião.', 'Cabeceira a 30 graus, cabeça reta.'],
      veja: { rota: '/plantao/trauma-cranio', nome: 'Trauma de crânio' }, refs: ['fiocruz-tce-crianca-2026', 'hc-uftm-cad-pediatrica-2024'],
    },
    {
      id: 'opioide', nome: 'Intoxicação por opioide',
      linhas: [{ nome: 'Naloxona', conta: '0,1 mg/kg; acima de 20 kg, 2 mg', valor: mgMl(naloxona, 0.4), como: 'Ampola de 0,4 mg/mL. Repetir em 2 a 3 minutos.' }],
      passos: ['Ventilar antes. Dura menos que o opioide: vigiar.', 'CIATox: 0800 722 6001.'],
      veja: { rota: '/plantao/opioides', nome: 'Opioides' }, refs: ['bula-naloxona'],
    },
  ]
}

const maiuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
/** A folha para deixar no leito: título e um bloco por emergência. */
export function folhaDoLeito(secoes: Secao[], pesoKg: number, idade: string) {
  return [
    `Emergência da criança: ${n(pesoKg)} kg${idade ? `, ${idade}` : ''}`,
    ...secoes.filter((s) => s.linhas.length).map((s) => `${s.nome.toUpperCase()}\n${s.linhas.map((l) => `${l.nome}: ${l.valor}. ${maiuscula(l.conta)}.${l.como ? ` ${l.como.replace(/\.$/, '')}.` : ''}`).join('\n')}`),
    'Conferir peso, ampola e conta com outra pessoa antes de aplicar. Material de estudo e apoio: não substitui a avaliação médica.',
  ].join('\n\n')
}
