// Agrupa os protocolos do Modo plantão por área, para o menu recolhível.
export const GRUPOS_PLANTAO: [string, string[]][] = [
  ['Emergências gerais', ['parada', 'intubacao', 'drogas-bomba', 'crianca-peso', 'engasgo', 'sepse', 'anafilaxia', 'reacao-grave-remedio', 'crise-adrenal', 'falciforme']],
  ['Trauma e ortopedia', ['trauma', 'trauma-cranio', 'queimadura', 'sutura', 'fraturas', 'fratura-exposta', 'luxacao', 'entorse']],
  ['Hemotransfusão', ['hemocomponentes', 'reacao-transfusional', 'transfusao-macica']],
  ['Cardiovascular', ['dor-toracica', 'iam-supra', 'iam-sem-supra', 'arritmias', 'bradicardia', 'fibrilacao-atrial', 'eap', 'pericardite', 'disseccao-aorta', 'crise-hipertensiva', 'tep']],
  ['Neurologia', ['avc', 'ait', 'hemorragia-cerebral', 'hsa', 'paralisia-facial', 'enxaqueca']],
  ['Infecções', ['curb65', 'meningite', 'neutropenia-febril', 'dengue-grave', 'leptospirose', 'pe-diabetico', 'fasciite', 'raiva', 'tetano']],
  ['Endócrino e eletrólitos', ['cad', 'ehh', 'hipoglicemia', 'insulina-hospitalar', 'hipercalemia', 'hipocalemia', 'hiponatremia', 'hipernatremia', 'hipocalcemia', 'hipercalcemia', 'magnesio']],
  ['Respiratório', ['asma', 'dpoc', 'pneumotorax']],
  ['Abdome e urologia', ['hda-varicosa', 'hda-nao-varicosa', 'hdb', 'pancreatite', 'colecistite-colangite', 'encefalopatia-hepatica', 'pbe-ascite', 'apendicite', 'obstrucao-intestinal', 'isquemia-mesenterica', 'colica-nefretica', 'torcao-testicular', 'orquiepididimite']],
  ['Intoxicações e animais peçonhentos', ['paracetamol', 'organofosforados', 'opioides', 'benzodiazepinicos', 'cocaina', 'intoxicacao-alcoolica', 'abstinencia', 'snm', 'serotoninergica', 'ofidismo', 'escorpionismo', 'araneismo']],
  ['Psiquiatria', ['agitacao', 'crise-panico', 'acatisia']],
  ['Ginecologia e obstetrícia', ['partograma', 'cardiotocografia', 'parto-prematuro', 'bolsa-rota', 'hemorragia-pos-parto', 'pre-eclampsia', 'sangramento-gestacao', 'contracepcao']],
  ['Pediatria', ['reanimacao-neonatal', 'asma-crianca', 'itu-crianca', 'febre-sem-foco', 'convulsao-febril', 'desidratacao', 'pneumonia-crianca', 'bronquiolite', 'crupe', 'ictericia', 'cad-pediatrica', 'otite-media']],
  ['Olhos', ['olho-vermelho', 'olho-trauma', 'calazio-hordeolo']],
  ['Ouvido, nariz e garganta', ['vertigem-aguda', 'surdez-subita', 'garganta-grave', 'epistaxe']],
  ['Consultório', ['lombalgia', 'queimadura-solar']],
]

/** Itens do menu na ordem dos grupos; protocolo sem grupo vai para "Outros", no fim. */
export function itensAgrupados<T extends { id: string }>(abas: T[]): (T & { grupo: string })[] {
  const porId = new Map(abas.map((a) => [a.id, a]))
  const usados = new Set<string>()
  const saida: (T & { grupo: string })[] = []
  for (const [grupo, ids] of GRUPOS_PLANTAO)
    for (const id of ids) {
      const a = porId.get(id)
      if (a && !usados.has(id)) {
        saida.push({ ...a, grupo })
        usados.add(id)
      }
    }
  for (const a of abas) if (!usados.has(a.id)) saida.push({ ...a, grupo: 'Outros' })
  return saida
}
