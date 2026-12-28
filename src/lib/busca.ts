import { medicamentos } from '../data/medicamentos'
import { marcasDe } from '../data/marcas'
import { modelos } from '../data/documentos'
import { flashcards } from '../data/flashcards'
import { folhetos } from '../data/folhetos'
import { condicoes } from '../data/condicoes'
import { textos } from '../data/textos'
import { fluxos } from '../data/fluxos'
import { pedidos } from '../data/pedidos'
import { procedimentos } from '../data/procedimentos'
import { injetaveis } from '../data/injetaveis'
import { infeccoes } from '../data/antibioticos'
import { escoresCentral } from '../data/escoresCentral'
import { CID_CONDICOES } from '../data/cidCondicoes'
import { referencias } from './referencias'

export type ResultadoBusca = { titulo: string; tipo: string; rota: string; termos: string }

const normalizar = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

const ITENS_FIXOS: ResultadoBusca[] = [
  { titulo: 'Emergência da criança pelo peso', tipo: 'Plantão · Emergência', rota: '/crianca', termos: 'pediatria pediatrica bebe lactente dose peso kg parada convulsao intubacao choque sepse anafilaxia adenosina taquicardia bradicardia atropina hipoglicemia crupe potassio broselow sinais vitais idade' },
  { titulo: 'Antibiótico por infecção', tipo: 'Consulta', rota: '/antibioticos', termos: 'antibiotico antimicrobiano empirico alergia penicilina escolha infeccao' },
  { titulo: 'Escores e calculadoras', tipo: 'Consulta', rota: '/escores', termos: 'escores escalas pontuacao calculadora todos' },
  { titulo: 'Injetáveis: preparo e diluição', tipo: 'Consulta', rota: '/injetaveis', termos: 'injetavel diluir reconstituir ampola soro medicacao endovenosa' },
  { titulo: 'Pode correr junto? (compatibilidade em Y)', tipo: 'Consulta', rota: '/injetaveis/junto', termos: 'compatibilidade y incompativel misturar mesma linha acesso' },
  { titulo: 'CURB-65', tipo: 'Plantão', rota: '/plantao/curb65', termos: 'pneumonia pac escore gravidade internar' },
  { titulo: 'Sepse: triagem e pacote de 1 hora', tipo: 'Plantão', rota: '/plantao/sepse', termos: 'sepse choque septico sris disfuncao organica lactato ilas antibiotico' },
  { titulo: 'Cetoacidose diabética', tipo: 'Plantão', rota: '/plantao/cad', termos: 'cad cetoacidose diabetes insulina potassio hidratacao glicemia' },
  { titulo: 'Dor torácica e escore HEART', tipo: 'Plantão', rota: '/plantao/dor-toracica', termos: 'iam infarto sca sindrome coronariana ecg troponina heart supra oclusao' },
  { titulo: 'AVC isquêmico: trombólise', tipo: 'Plantão', rota: '/plantao/avc', termos: 'avc ave acidente vascular trombolise alteplase nihss' },
  { titulo: 'Função renal (CKD-EPI 2021 e Cockcroft-Gault)', tipo: 'Calculadora', rota: '/calculadoras/renal', termos: 'tfg clearance creatinina rim drc ckd epi cockcroft' },
  { titulo: 'Escala de Coma de Glasgow', tipo: 'Calculadora', rota: '/calculadoras/glasgow', termos: 'glasgow coma consciencia neuro tce' },
  { titulo: 'Infusão contínua (mL/h)', tipo: 'Calculadora', rota: '/calculadoras/diluicao', termos: 'diluicao noradrenalina droga vasoativa bomba infusao vazao mcg' },
  { titulo: 'Idade gestacional e DPP', tipo: 'Calculadora · GO', rota: '/calculadoras/gestacao', termos: 'gestacao gravidez dum usg dpp parto naegele pre natal' },
  { titulo: 'Hidratação venosa pediátrica', tipo: 'Calculadora · Pediatria', rota: '/calculadoras/hidratacao', termos: 'holliday segar soro manutencao crianca pediatria' },
  { titulo: 'Antibióticos em pediatria', tipo: 'Calculadora · Pediatria', rota: '/calculadoras/antibioticos', termos: 'amoxicilina cefalexina azitromicina clavulanato crianca dose peso ml suspensao' },
  { titulo: 'Pré-eclâmpsia: sulfato de magnésio', tipo: 'Plantão · Obstetrícia', rota: '/plantao/pre-eclampsia', termos: 'eclampsia mgso4 zuspan pritchard hidralazina nifedipino crise hipertensiva gestante' },
  { titulo: 'Anafilaxia: dose de adrenalina', tipo: 'Plantão · Urgência', rota: '/plantao/anafilaxia', termos: 'adrenalina epinefrina choque anafilatico alergia grave reacao alergica' },
  { titulo: 'Arritmias: adenosina, verapamil e amiodarona', tipo: 'Plantão · Urgência', rota: '/plantao/arritmias', termos: 'adenosina verapamil amiodarona taquicardia supraventricular tsv taquicardia ventricular cardioversao arritmia' },
  { titulo: 'Bradicardia: atropina, dopamina e marca-passo', tipo: 'Plantão · Urgência', rota: '/plantao/bradicardia', termos: 'bradicardia bradiarritmia atropina dopamina adrenalina marcapasso transcutaneo bloqueio av bavt' },
  { titulo: 'Edema agudo de pulmão: VNI, nitrato e furosemida', tipo: 'Plantão · Urgência', rota: '/plantao/eap', termos: 'edema agudo pulmao eap insuficiencia cardiaca descompensada furosemida nitroglicerina nitroprussiato vni cpap bipap' },
  { titulo: 'Crise adrenal: hidrocortisona e volume', tipo: 'Plantão · Urgência', rota: '/plantao/crise-adrenal', termos: 'crise adrenal addisoniana insuficiencia adrenal hidrocortisona choque hiponatremia' },
  { titulo: 'Meningite bacteriana: antibiótico e quimioprofilaxia', tipo: 'Plantão · Urgência', rota: '/plantao/meningite', termos: 'meningite bacteriana ceftriaxona dexametasona rifampicina quimioprofilaxia meningococo haemophilus puncao lombar' },
  { titulo: 'IAM com supra: fibrinólise (tenecteplase)', tipo: 'Plantão · Urgência', rota: '/plantao/iam-supra', termos: 'iam infarto supra st iamcsst fibrinolise trombolise tenecteplase tnk alteplase enoxaparina clopidogrel' },
  { titulo: 'Dissecção aguda de aorta: metas e betabloqueador', tipo: 'Plantão · Urgência', rota: '/plantao/disseccao-aorta', termos: 'disseccao aorta sindrome aortica aguda metoprolol esmolol nitroprussiato stanford' },
  { titulo: 'Hipocalemia: reposição de KCl', tipo: 'Plantão · Urgência', rota: '/plantao/hipocalemia', termos: 'hipocalemia hipopotassemia potassio baixo kcl cloreto de potassio reposicao' },
  { titulo: 'Hipernatremia: déficit de água livre', tipo: 'Plantão · Urgência', rota: '/plantao/hipernatremia', termos: 'hipernatremia sodio alto deficit agua livre soro glicosado desidratacao' },
  { titulo: 'HDA varicosa: terlipressina e ceftriaxona', tipo: 'Plantão · Urgência', rota: '/plantao/hda-varicosa', termos: 'hemorragia digestiva alta varizes esofagicas cirrose hipertensao portal terlipressina octreotida ceftriaxona ligadura elastica hematemese' },
  { titulo: 'HDA não varicosa: escore de Glasgow-Blatchford', tipo: 'Plantão · Urgência', rota: '/plantao/hda-nao-varicosa', termos: 'hemorragia digestiva alta ulcera peptica glasgow blatchford ibp omeprazol pantoprazol eritromicina melena hematemese endoscopia' },
  { titulo: 'Neutropenia febril: MASCC e antibiótico', tipo: 'Plantão · Urgência', rota: '/plantao/neutropenia-febril', termos: 'neutropenia febril mascc quimioterapia cefepime piperacilina tazobactam meropenem vancomicina oncologia febre' },
  { titulo: 'Dengue grupos C e D: hidratação', tipo: 'Plantão · Urgência', rota: '/plantao/dengue-grave', termos: 'dengue sinais de alarme choque grupo c grupo d hidratacao soro fisiologico albumina hematocrito arbovirose' },
  { titulo: 'Hemorragia intraparenquimatosa: escore ICH e reversão', tipo: 'Plantão · Urgência', rota: '/plantao/hemorragia-cerebral', termos: 'avc hemorragico avch hic hemorragia intracerebral intraparenquimatosa escore ich abc/2 complexo protrombinico ccp vitamina k idarucizumabe varfarina' },
  { titulo: 'Hemorragia subaracnoide: WFNS e nimodipino', tipo: 'Plantão · Urgência', rota: '/plantao/hsa', termos: 'hemorragia subaracnoide hsa aneurisma cefaleia subita wfns hunt hess nimodipino vasoespasmo' },
  { titulo: 'IAM sem supra: risco, cateterismo e anticoagulação', tipo: 'Plantão · Urgência', rota: '/plantao/iam-sem-supra', termos: 'iam sem supra iamsst scassst angina instavel sindrome coronariana aguda enoxaparina ticagrelor clopidogrel cateterismo grace infarto' },
  { titulo: 'FA no plantão: CHA2DS2-VA, frequência e cardioversão', tipo: 'Plantão · Urgência', rota: '/plantao/fibrilacao-atrial', termos: 'fibrilacao atrial fa flutter cha2ds2-va chadsvasc anticoagulacao apixabana rivaroxabana dabigatrana edoxabana metoprolol amiodarona propafenona cardioversao' },
  { titulo: 'Pericardite aguda: critérios e tratamento', tipo: 'Plantão · Urgência', rota: '/plantao/pericardite', termos: 'pericardite dor toracica pleuritica atrito pericardico colchicina ibuprofeno supra st difuso infra pr' },
  { titulo: 'Isquemia mesentérica aguda', tipo: 'Plantão · Urgência', rota: '/plantao/isquemia-mesenterica', termos: 'isquemia mesenterica abdome agudo vascular dor desproporcional angiotomografia embolia mesenterica superior lactato' },
  { titulo: 'Fratura exposta: Gustilo e antibiótico', tipo: 'Plantão · Urgência', rota: '/plantao/fratura-exposta', termos: 'fratura exposta gustilo anderson cefazolina clindamicina gentamicina tetano ortopedia trauma' },
  { titulo: 'Síndrome neuroléptica maligna', tipo: 'Plantão · Urgência', rota: '/plantao/snm', termos: 'sindrome neuroleptica maligna snm antipsicotico haloperidol rigidez febre cpk dantroleno bromocriptina' },
  { titulo: 'Síndrome serotoninérgica: critérios de Hunter', tipo: 'Plantão · Urgência', rota: '/plantao/serotoninergica', termos: 'sindrome serotoninergica serotonina hunter clonus isrs tramadol imao ciproeptadina' },
  { titulo: 'Torção testicular: escore TWIST', tipo: 'Plantão · Urgência', rota: '/plantao/torcao-testicular', termos: 'torcao testicular escroto agudo twist dor testicular detorcao orquidopexia urologia' },
  { titulo: 'Raiva: profilaxia pós-exposição (vacina e soro)', tipo: 'Plantão · Urgência', rota: '/plantao/raiva', termos: 'raiva antirrabica profilaxia mordedura mordida cao gato morcego vacina soro sar ighar imunoglobulina observacao 10 dias' },
  { titulo: 'Tétano: profilaxia após ferimento', tipo: 'Plantão · Urgência', rota: '/plantao/tetano', termos: 'tetano antitetanica vacina dt reforco soro antitetanico sat ighat imunoglobulina ferimento prego corte' },
  { titulo: 'Acidente ofídico: soro antiveneno', tipo: 'Plantão · Urgência', rota: '/plantao/ofidismo', termos: 'acidente ofidico cobra serpente picada jararaca cascavel coral surucucu botropico crotalico elapidico laquetico soro antiveneno antibotropico anticrotalico' },
  { titulo: 'Escorpionismo: gravidade e soro', tipo: 'Plantão · Urgência', rota: '/plantao/escorpionismo', termos: 'escorpiao picada escorpionismo tityus soro antiescorpionico antiaracnidico lidocaina dor' },
  { titulo: 'Intoxicação por paracetamol: nomograma e acetilcisteína', tipo: 'Plantão · Urgência', rota: '/plantao/paracetamol', termos: 'paracetamol acetaminofeno intoxicacao overdose nomograma rumack matthew acetilcisteina nac antidoto hepatotoxicidade' },
  { titulo: 'Organofosforados e carbamatos: atropina', tipo: 'Plantão · Urgência', rota: '/plantao/organofosforados', termos: 'organofosforado carbamato agrotoxico chumbinho inseticida colinesterase sindrome colinergica atropina atropinizacao pralidoxima' },
  { titulo: 'Intoxicação por opioides: naloxona', tipo: 'Plantão · Urgência', rota: '/plantao/opioides', termos: 'opioide opiaceo morfina fentanil tramadol heroina overdose depressao respiratoria miose naloxona narcan' },
  { titulo: 'Intoxicação por benzodiazepínicos: flumazenil', tipo: 'Plantão · Urgência', rota: '/plantao/benzodiazepinicos', termos: 'benzodiazepinico diazepam clonazepam midazolam alprazolam overdose sedacao flumazenil lanexat' },
  { titulo: 'Intoxicação por cocaína', tipo: 'Plantão · Urgência', rota: '/plantao/cocaina', termos: 'cocaina crack simpaticomimetico agitacao dor toracica hipertermia diazepam midazolam betabloqueador' },
  { titulo: 'Hipoglicemia: glicose e glucagon', tipo: 'Plantão · Urgência', rota: '/plantao/hipoglicemia', termos: 'hipoglicemia glicemia baixa glicose 50 glicose hipertonica glucagon regra dos 15 insulina sulfonilureia' },
  { titulo: 'Crise hipertensiva: metas e drogas IV', tipo: 'Plantão · Urgência', rota: '/plantao/crise-hipertensiva', termos: 'crise hipertensiva emergencia hipertensiva urgencia pressao alta pam nitroprussiato nitroglicerina esmolol metoprolol hidralazina captopril clonidina' },
  { titulo: 'Estado hiperglicêmico hiperosmolar', tipo: 'Plantão · Urgência', rota: '/plantao/ehh', termos: 'ehh estado hiperosmolar hiperglicemico shhnc osmolalidade sodio corrigido insulina hidratacao diabetes' },
  { titulo: 'Crise de asma: salbutamol e corticoide', tipo: 'Plantão · Urgência', rota: '/plantao/asma', termos: 'asma crise exacerbacao broncoespasmo salbutamol aerolin espacador ipratropio prednisolona sulfato de magnesio' },
  { titulo: 'Exacerbação de DPOC', tipo: 'Plantão · Urgência', rota: '/plantao/dpoc', termos: 'dpoc exacerbacao enfisema bronquite cronica anthonisen antibiotico prednisona vni oxigenio 88 92' },
  { titulo: 'Agitação psicomotora', tipo: 'Plantão · Psiquiatria', rota: '/plantao/agitacao', termos: 'agitacao psicomotora agressividade contencao haloperidol prometazina midazolam olanzapina risperidona sedacao' },
  { titulo: 'Hipocalcemia: gluconato de cálcio', tipo: 'Plantão · Urgência', rota: '/plantao/hipocalcemia', termos: 'hipocalcemia calcio baixo tetania trousseau chvostek gluconato de calcio calcio corrigido albumina' },
  { titulo: 'Hipercalcemia: hidratação e bisfosfonato', tipo: 'Plantão · Urgência', rota: '/plantao/hipercalcemia', termos: 'hipercalcemia calcio alto malignidade acido zoledronico zoledronato pamidronato calcitonina hidratacao' },
  { titulo: 'Magnésio: hipo e hipermagnesemia', tipo: 'Plantão · Urgência', rota: '/plantao/magnesio', termos: 'magnesio hipomagnesemia hipermagnesemia sulfato de magnesio torsades qt longo gluconato' },
  { titulo: 'Intoxicação alcoólica aguda', tipo: 'Plantão · Urgência', rota: '/plantao/intoxicacao-alcoolica', termos: 'intoxicacao alcoolica embriaguez etilismo alcool tiamina haloperidol agitacao' },
  { titulo: 'Insulina no paciente internado: basal-bolus e correção', tipo: 'Plantão · Endocrinologia', rota: '/plantao/insulina-hospitalar', termos: 'insulina hospitalar internado basal bolus escala de correcao sliding scale hiperglicemia hospitalar nph corticoide glargina' },
  { titulo: 'Pancreatite aguda: BISAP e hidratação', tipo: 'Plantão · Urgência', rota: '/plantao/pancreatite', termos: 'pancreatite aguda amilase lipase atlanta bisap ringer lactato hidratacao cpre' },
  { titulo: 'Colecistite e colangite: Tokyo 2018', tipo: 'Plantão · Cirurgia', rota: '/plantao/colecistite-colangite', termos: 'colecistite colangite tokyo charcot murphy vesicula biliar coledocolitiase drenagem colecistectomia' },
  { titulo: 'Encefalopatia hepática: West Haven e lactulose', tipo: 'Plantão · Urgência', rota: '/plantao/encefalopatia-hepatica', termos: 'encefalopatia hepatica cirrose west haven asterixe flapping lactulose rifaximina amonia' },
  { titulo: 'Ascite e peritonite bacteriana espontânea', tipo: 'Plantão · Urgência', rota: '/plantao/pbe-ascite', termos: 'pbe peritonite bacteriana espontanea ascite cirrose paracentese albumina ceftriaxona gasa' },
  { titulo: 'Hemorragia digestiva baixa: escore de Oakland', tipo: 'Plantão · Urgência', rota: '/plantao/hdb', termos: 'hemorragia digestiva baixa hdb hematoquezia enterorragia sangramento retal oakland colonoscopia' },
  { titulo: 'Apendicite aguda: escore de Alvarado', tipo: 'Plantão · Cirurgia', rota: '/plantao/apendicite', termos: 'apendicite alvarado fossa iliaca direita mcburney dor abdominal apendicectomia' },
  { titulo: 'Cólica nefrética: analgesia e tansulosina', tipo: 'Plantão · Urgência', rota: '/plantao/colica-nefretica', termos: 'colica nefretica renal litiase calculo renal ureteral tansulosina cetoprofeno dipirona' },
  { titulo: 'Leptospirose: sinais de alerta e antibiótico', tipo: 'Plantão · Infectologia', rota: '/plantao/leptospirose', termos: 'leptospirose enchente rato weil doxiciclina amoxicilina penicilina cristalina ceftriaxona panturrilha' },
  { titulo: 'Pé diabético infectado: IWGDF e antibiótico', tipo: 'Plantão · Infectologia', rota: '/plantao/pe-diabetico', termos: 'pe diabetico ulcera infectada iwgdf idsa osteomielite cefalexina clindamicina ciprofloxacino' },
  { titulo: 'Fasciíte necrosante', tipo: 'Plantão · Cirurgia', rota: '/plantao/fasciite', termos: 'fasciite necrosante infeccao necrosante partes moles gangrena gasosa fournier desbridamento crepitacao' },
  { titulo: 'Acidentes por aranha: marrom e armadeira', tipo: 'Plantão · Urgência', rota: '/plantao/araneismo', termos: 'aranha marrom loxosceles armadeira phoneutria viuva negra latrodectus araneismo soro antiaracnidico antiloxoscelico' },
  { titulo: 'Pneumotórax: tamanho, aspiração e dreno', tipo: 'Plantão · Urgência', rota: '/plantao/pneumotorax', termos: 'pneumotorax hipertensivo espontaneo primario secundario descompressao dreno toracico aspiracao' },
  { titulo: 'Epistaxe', tipo: 'Plantão · Urgência', rota: '/plantao/epistaxe', termos: 'epistaxe sangramento nasal nariz sangrando cauterizacao tamponamento oximetazolina' },
  { titulo: 'Hemocomponentes: indicações e doses', tipo: 'Plantão · Hematologia', rota: '/plantao/hemocomponentes', termos: 'transfusao hemacias concentrado plaquetas plasma crioprecipitado hemocomponentes sangue fibrinogenio' },
  { titulo: 'Reação transfusional: o que fazer', tipo: 'Plantão · Hematologia', rota: '/plantao/reacao-transfusional', termos: 'reacao transfusional transfusao febre urticaria trali taco hemolitica anafilaxia bolsa sangue hemotransfusao' },
  { titulo: 'Transfusão maciça', tipo: 'Plantão · Hematologia', rota: '/plantao/transfusao-macica', termos: 'transfusao macica choque hemorragico indice de choque o negativo plasma plaquetas crioprecipitado hemotransfusao' },
  { titulo: 'Hemorragia pós-parto: hora de ouro', tipo: 'Plantão · Obstetrícia', rota: '/plantao/hemorragia-pos-parto', termos: 'hemorragia pos parto hpp atonia uterina ocitocina misoprostol metilergometrina acido tranexamico balao bakri 4 t indice de choque puerperio placenta retida inversao uterina go' },
  { titulo: 'Cardiotocografia: interpretar o traçado', tipo: 'Plantão · Obstetrícia', rota: '/plantao/cardiotocografia', termos: 'cardiotocografia ctg traçado tracado desaceleracao dip linha de base variabilidade aceleracao sofrimento fetal reanimacao intrauterina go' },
  { titulo: 'Partograma: linhas de alerta e ação', tipo: 'Plantão · Obstetrícia', rota: '/plantao/partograma', termos: 'partograma trabalho de parto dilatacao linha de alerta linha de acao distocia parada secundaria ocitocina expulsivo amniotomia go' },
  { titulo: 'Trabalho de parto prematuro: corticoide, tocólise e magnésio', tipo: 'Plantão · Obstetrícia', rota: '/plantao/parto-prematuro', termos: 'trabalho de parto prematuro pre termo tocolise nifedipino betametasona sulfato de magnesio neuroprotecao estreptococo gbs progesterona colo curto go' },
  { titulo: 'Sangramento no início da gestação: aborto e ectópica', tipo: 'Plantão · Obstetrícia', rota: '/plantao/sangramento-gestacao', termos: 'sangramento primeira metade gestacao abortamento aborto ameaca incompleto retido infectado misoprostol amiu curetagem ectopica metotrexato beta hcg anti d go' },
  { titulo: 'Anticoncepcional: pode usar estrogênio?', tipo: 'Plantão · Ginecologia', rota: '/plantao/contracepcao', termos: 'anticoncepcional contracepcao criterios de elegibilidade categoria 4 estrogenio enxaqueca com aura trombose pilula diu implante go' },
  { titulo: 'IPSS (próstata)', tipo: 'Calculadora · Urologia', rota: '/calculadoras/ipss', termos: 'ipss prostata hpb jato fraco noctiria sintomas urinarios' },
  { titulo: 'Bolsa rota: conduta por idade gestacional', tipo: 'Plantão · Obstetrícia', rota: '/plantao/bolsa-rota', termos: 'bolsa rota ruptura prematura de membranas amniorrexe prematura rpmo ruprema corioamnionite antibiotico latencia ampicilina azitromicina go' },
  { titulo: 'Bronquiolite: gravidade, internação e alto fluxo', tipo: 'Plantão · Pediatria', rota: '/plantao/bronquiolite', termos: 'bronquiolite viral aguda bva vsr sincicial lactente chiado saturacao cateter nasal alto fluxo cnaf nirsevimabe' },
  { titulo: 'Crupe: dexametasona e adrenalina pelo peso', tipo: 'Plantão · Pediatria', rota: '/plantao/crupe', termos: 'crupe laringite viral estridor tosse de cachorro dexametasona adrenalina nebulizacao laringotraqueite crianca' },
  { titulo: 'Diarreia na criança: plano A, B ou C e volumes', tipo: 'Plantão · Pediatria', rota: '/plantao/desidratacao', termos: 'diarreia desidratacao plano a b c soro reidratacao oral sro expansao crianca zinco ondansetrona gastroenterite' },
  { titulo: 'Convulsão febril: midazolam e diazepam pelo peso', tipo: 'Plantão · Pediatria', rota: '/plantao/convulsao-febril', termos: 'convulsao febril crise epileptica estado de mal crianca midazolam intranasal diazepam retal fenitoina puncao lombar' },
  { titulo: 'Febre sem foco: conduta por idade', tipo: 'Plantão · Pediatria', rota: '/plantao/febre-sem-foco', termos: 'febre sem foco sem sinais localizatorios fssl lactente recem nascido ceftriaxona urina hemocultura' },
  { titulo: 'Pneumonia na criança: internar ou casa, e doses', tipo: 'Plantão · Pediatria', rota: '/plantao/pneumonia-crianca', termos: 'pneumonia crianca pac pediatrica amoxicilina ampicilina taquipneia tiragem saturacao' },
  { titulo: 'Icterícia do recém-nascido: fototerapia', tipo: 'Plantão · Pediatria', rota: '/plantao/ictericia', termos: 'ictericia neonatal bilirrubina fototerapia exsanguineotransfusao recem nascido amarelo kernicterus coombs' },
  { titulo: 'Reanimação neonatal: passos, relógio e doses', tipo: 'Plantão · Pediatria', rota: '/plantao/reanimacao-neonatal', termos: 'reanimacao neonatal recem nascido sala de parto minuto de ouro ventilacao pressao positiva adrenalina apgar meconio saturacao alvo sbp 2026' },
  { titulo: 'Crise de asma na criança: doses pelo peso', tipo: 'Plantão · Pediatria', rota: '/plantao/asma-crianca', termos: 'asma crianca crise exacerbacao salbutamol jatos espacador prednisolona ipratropio sulfato de magnesio chiado' },
  { titulo: 'Infecção urinária na criança: casa ou internar, e doses', tipo: 'Plantão · Pediatria', rota: '/plantao/itu-crianca', termos: 'infeccao urinaria itu crianca lactente pielonefrite cefuroxima cefalexina urocultura saco coletor sonda ultrassom' },
  { titulo: 'Doença falciforme: dor, febre, síndrome torácica e sequestro', tipo: 'Plantão · Hematologia', rota: '/plantao/falciforme', termos: 'falciforme crise algica vaso oclusiva dor morfina febre sindrome toracica aguda sequestro esplenico aplastica avc priapismo' },
  { titulo: 'Trauma: atendimento inicial (xABCDE)', tipo: 'Plantão · Trauma', rota: '/plantao/trauma', termos: 'trauma politrauma atls abcde xabcde acidente moto carro choque hemorragico torniquete pneumotorax fast tranexamico escore abc' },
  { titulo: 'Trauma de crânio: precisa de tomografia?', tipo: 'Plantão · Trauma', rota: '/plantao/trauma-cranio', termos: 'tce trauma cranio cabeca batida tomografia pecarn canadense glasgow herniacao manitol concussao' },
  { titulo: 'Queimadura: soro e transferência', tipo: 'Plantão · Trauma', rota: '/plantao/queimadura', termos: 'queimadura queimado parkland brooke scq regra dos nove fogo escaldadura choque eletrico quimica inalacao' },
  { titulo: 'Sutura: anestésico, fio e retirada dos pontos', tipo: 'Plantão · Trauma', rota: '/plantao/sutura', termos: 'sutura ponto fio nylon lidocaina dose maxima anestesico local corte ferida laceracao retirar pontos' },
  { titulo: 'Obstrução intestinal', tipo: 'Plantão · Cirurgia', rota: '/plantao/obstrucao-intestinal', termos: 'obstrucao intestinal abdome agudo obstrutivo brida aderencia volvo fecaloma ileo sonda nasogastrica' },
  { titulo: 'Critérios de artrite reumatoide (2010)', tipo: 'Calculadora · Reumatologia', rota: '/calculadoras/artrite-reumatoide', termos: 'artrite reumatoide criterios acr eular fator reumatoide anti ccp' },
  { titulo: 'Critérios de lúpus (2019)', tipo: 'Calculadora · Reumatologia', rota: '/calculadoras/lupus', termos: 'lupus les criterios eular acr fan anti dna anti sm' },
  { titulo: 'Entorse: precisa de raio-X? (Ottawa)', tipo: 'Plantão · Ortopedia', rota: '/plantao/entorse', termos: 'entorse torceu torcao tornozelo pe joelho ottawa raio-x menisco ligamento gelo' },
  { titulo: 'Fraturas: punho, escafoide, cotovelo e quadril', tipo: 'Plantão · Ortopedia', rota: '/plantao/fraturas', termos: 'fratura quebrou osso punho colles escafoide supracondiliana quadril femur gesso tala sindrome compartimental fasciotomia' },
  { titulo: 'Luxação de ombro e cotovelo da babá', tipo: 'Plantão · Ortopedia', rota: '/plantao/luxacao', termos: 'luxacao ombro deslocado reducao stimson pronacao dolorosa cotovelo baba cabeca do radio' },
  { titulo: 'Olho vermelho', tipo: 'Plantão · Olhos', rota: '/plantao/olho-vermelho', termos: 'olho vermelho glaucoma agudo uveite ceratite herpes esclerite conjuntivite dor no olho lente de contato' },
  { titulo: 'Trauma no olho: cisco, produto químico, perfuração', tipo: 'Plantão · Olhos', rota: '/plantao/olho-trauma', termos: 'olho cisco corpo estranho arranhao cornea queimadura quimica cal soda solda perfuracao hifema' },
  { titulo: 'Engasgo e corpo estranho (ouvido, nariz, bateria, moeda)', tipo: 'Plantão · Emergência', rota: '/plantao/engasgo', termos: 'engasgo desengasgo heimlich asfixia corpo estranho bateria pilha botao moeda ima ouvido nariz inseto aspirou engoliu' },
  { titulo: 'Garganta grave: abscesso, epiglotite, Ludwig', tipo: 'Plantão · Otorrino', rota: '/plantao/garganta-grave', termos: 'garganta abscesso periamigdaliano amigdala trismo epiglotite estridor baba ludwig retrofaringeo pescoco inchado' },
  { titulo: 'Paralisia facial: Bell ou AVC?', tipo: 'Plantão · Neurologia', rota: '/plantao/paralisia-facial', termos: 'paralisia facial bell boca torta rosto torto ramsay hunt nervo facial prednisona' },
  { titulo: 'Vertigem aguda: HINTS, Epley', tipo: 'Plantão · Otorrino', rota: '/plantao/vertigem-aguda', termos: 'vertigem tontura labirintite hints neurite vestibular vppb epley dix hallpike nistagmo avc cerebelo meniere' },
  { titulo: 'Surdez súbita', tipo: 'Plantão · Otorrino', rota: '/plantao/surdez-subita', termos: 'surdez subita perda de audicao ouvido tampado zumbido prednisona weber diapasao' },
  { titulo: 'Reação grave a remédio: Stevens-Johnson, NET, DRESS', tipo: 'Plantão · Pele', rota: '/plantao/reacao-grave-remedio', termos: 'reacao remedio alergia farmacodermia stevens johnson net necrolise dress scorten bolha pele rash' },
  { titulo: 'Parada cardíaca guiada, com cronômetro (PCR)', tipo: 'Plantão · Emergência', rota: '/plantao/parada', termos: 'parada cardiaca pcr rcp ressuscitacao acls pals fv tv assistolia aesp adrenalina amiodarona choque desfibrilador massagem' },
  { titulo: 'Intubação: dose por peso (sequência rápida)', tipo: 'Plantão · Emergência', rota: '/plantao/intubacao', termos: 'intubacao intubar iot sequencia rapida sri tubo etomidato cetamina rocuronio succinilcolina propofol midazolam fentanil cricotireoidostomia via aerea ventilador volume corrente' },
  { titulo: 'Drogas em bomba: noradrenalina, dobutamina, sedação', tipo: 'Plantão · Emergência', rota: '/plantao/drogas-bomba', termos: 'noradrenalina norepinefrina adrenalina vasopressina dobutamina dopamina milrinona nitroglicerina tridil nitroprussiato nipride fentanil midazolam propofol precedex dexmedetomidina droga vasoativa dva diluicao bomba ml/h choque' },
  { titulo: 'Ler exames: PDF, foto ou texto', tipo: 'Ferramenta', rota: '/exames', termos: 'exames laboratorio laudo pdf foto camera colar padronizar hemograma evolucao organizar resultado copiar' },
  { titulo: 'Pedidos de exame', tipo: 'Ferramenta', rota: '/pedidos', termos: 'pedir exames solicitacao guia requisicao laboratorio sigtap imprimir' },
  { titulo: 'Fluxogramas', tipo: 'Ferramenta', rota: '/fluxos', termos: 'fluxo algoritmo decisao passo a passo conduta' },
  { titulo: 'Procedimentos passo a passo', tipo: 'Ferramenta', rota: '/procedimentos', termos: 'como fazer tecnica puncao sonda dreno sutura' },
  { titulo: 'Ajuste de dose pelo rim na receita', tipo: 'Ferramenta', rota: '/prescricao', termos: 'rim renal clearance creatinina insuficiencia renal dose ajuste cockcroft drc receita' },
  { titulo: 'Receita por doença: remédios, orientações e sinais de alarme', tipo: 'Ferramenta', rota: '/prescricao', termos: 'receita pronta alta doenca cid montar prescricao orientacoes sinais de alarme retorno' },
  { titulo: 'Interações, alergia e ajuste pelo fígado na receita', tipo: 'Ferramenta', rota: '/prescricao', termos: 'interacao medicamentosa interacoes alergia penicilina dipirona aine sulfa figado hepatico child pugh cirrose dose' },
  { titulo: 'Escrever prontuário: texto livre em termos médicos', tipo: 'Ferramenta', rota: '/texto', termos: 'texto livre prontuario evolucao anamnese exame fisico conduta sinais vitais ditar ditado transcrever siglas termos medicos soap' },
  { titulo: 'Gasometria interpretada', tipo: 'Calculadora', rota: '/calculadoras/gasometria', termos: 'gasometria arterial ph pco2 bicarbonato acidose alcalose winter anion gap hiato anionico delta compensacao acido base' },
  { titulo: 'Medidas não farmacológicas para a receita', tipo: 'Prescrição', rota: '/prescricao', termos: 'medidas nao farmacologicas orientacoes estilo de vida dieta dash sal exercicio repouso compressa banho de assento pressao alta diabetes' },
  { titulo: 'Pergunte à IA', tipo: 'Ferramenta', rota: '/perguntar', termos: 'inteligencia artificial ia chat perguntar pergunta duvida assistente busca' },
  { titulo: 'Anamnese guiada', tipo: 'Ferramenta', rota: '/anamnese', termos: 'anamnese historia clinica hda queixa principal roteiro perguntas prontuario semiologia' },
  { titulo: 'Otite média aguda: amoxicilina e quando observar', tipo: 'Plantão · Pediatria', rota: '/plantao/otite-media', termos: 'otite media aguda oma ouvido otalgia abaulamento timpano amoxicilina clavulanato crianca' },
  { titulo: 'Orquiepididimite', tipo: 'Plantão · Urologia', rota: '/plantao/orquiepididimite', termos: 'orquiepididimite epididimite orquite escroto agudo dor testicular ceftriaxona doxiciclina levofloxacino' },
  { titulo: 'Calázio e hordéolo (terçol)', tipo: 'Plantão · Oftalmologia', rota: '/plantao/calazio-hordeolo', termos: 'calazio hordeolo tercol palpebra compressa morna' },
  { titulo: 'Queimadura solar', tipo: 'Plantão · Dermatologia', rota: '/plantao/queimadura-solar', termos: 'queimadura solar sol insolacao pele vermelha bolhas protetor solar' },
  { titulo: 'Crise de enxaqueca no PS', tipo: 'Plantão · Neurologia', rota: '/plantao/enxaqueca', termos: 'enxaqueca migranea cefaleia dor de cabeca estado migranoso sumatriptano clorpromazina dipirona dexametasona snoop' },
  { titulo: 'Lombalgia aguda: sinais de alerta e tratamento', tipo: 'Plantão · Ortopedia', rota: '/plantao/lombalgia', termos: 'lombalgia dor lombar dor nas costas cauda equina bandeiras vermelhas ciatica' },
  { titulo: 'Crise de pânico', tipo: 'Plantão · Psiquiatria', rota: '/plantao/crise-panico', termos: 'panico crise de ansiedade ataque de panico diazepam' },
  { titulo: 'Acatisia', tipo: 'Plantão · Psiquiatria', rota: '/plantao/acatisia', termos: 'acatisia inquietacao antipsicotico haloperidol propranolol extrapiramidal biperideno distonia' },
  { titulo: 'CAD na criança: hidratação e insulina', tipo: 'Plantão · Pediatria', rota: '/plantao/cad-pediatrica', termos: 'cetoacidose diabetica crianca pediatrica cad edema cerebral manitol insulina' },
  { titulo: 'Hipercalemia: tratamento de urgência', tipo: 'Plantão · Urgência', rota: '/plantao/hipercalemia', termos: 'potassio hiperpotassemia gluconato calcio insulina glicose solucao polarizante sorcal' },
  { titulo: 'Hiponatremia: limite de correção e NaCl 3%', tipo: 'Plantão · Urgência', rota: '/plantao/hiponatremia', termos: 'sodio hiponatremia salina hipertonica desmielinizacao siadh' },
  { titulo: 'TEP: escore de Wells e D-dímero', tipo: 'Plantão · Pneumologia', rota: '/plantao/tep', termos: 'embolia pulmonar tep wells d dimero angiotomografia trombolise tromboembolismo' },
  { titulo: 'IMC e cintura/altura', tipo: 'Calculadora', rota: '/calculadoras/peso', termos: 'imc obesidade sobrepeso peso altura cintura indice massa corporal abeso' },
  { titulo: 'AIT: escore ABCD2', tipo: 'Plantão · Neurologia', rota: '/plantao/ait', termos: 'ataque isquemico transitorio abcd2 avc risco dupla antiagregacao clopidogrel' },
  { titulo: 'Abstinência alcoólica: CIWA-Ar', tipo: 'Plantão · Psiquiatria', rota: '/plantao/abstinencia', termos: 'alcool etilismo abstinencia ciwa delirium tremens diazepam tiamina wernicke' },
  { titulo: 'PHQ-9', tipo: 'Calculadora · Saúde mental', rota: '/calculadoras/phq9', termos: 'depressao rastreio saude mental suicidio' },
  { titulo: 'Antitérmicos em pediatria', tipo: 'Calculadora · Pediatria', rota: '/calculadoras/antitermicos', termos: 'febre paracetamol dipirona ibuprofeno dose crianca mg kg' },
  { titulo: 'GAD-7', tipo: 'Calculadora · Saúde mental', rota: '/calculadoras/gad7', termos: 'ansiedade rastreio saude mental' },
  { titulo: 'Calendário vacinal da criança', tipo: 'Consulta rápida', rota: '/guias/vacinas', termos: 'vacina vacinacao pni calendario crianca bcg penta vpc20' },
  { titulo: 'Vacinas da gestante', tipo: 'Consulta rápida', rota: '/guias/gestante', termos: 'vacina gestante dtpa vsr influenza gravidez' },
  { titulo: 'Exames do pré-natal', tipo: 'Consulta rápida', rota: '/guias/prenatal', termos: 'pre natal exames gestante totg sifilis hiv toxoplasmose consultas' },
  { titulo: 'Folheto de alta: sinais de alerta', tipo: 'Paciente', rota: '/paciente/alta', termos: 'alta orientacao retorno sinais alerta' },
  { titulo: 'Prescrição de enfermaria', tipo: 'Prescrição', rota: '/prescricao', termos: 'enfermaria internacao dieta profilaxia' },
  { titulo: 'Logbook de casos e procedimentos', tipo: 'Estudo', rota: '/estudo/logbook', termos: 'logbook portfolio casos procedimentos registro' },
  { titulo: 'Questões por tema', tipo: 'Estudo', rota: '/estudo/questoes', termos: 'questoes residencia prova simulado' },
  { titulo: 'Conta e meus dados', tipo: 'Conta', rota: '/conta', termos: 'login conta sincronizar exportar apagar dados privacidade lgpd' },
  { titulo: 'Termos de uso', tipo: 'App', rota: '/termos', termos: 'termos uso responsabilidade foro regras' },
  { titulo: 'Política de privacidade', tipo: 'App', rota: '/privacidade', termos: 'privacidade lgpd dados encarregado dpo excluir conta' },
  { titulo: 'Diretrizes brasileiras (PDF oficial)', tipo: 'Diretrizes', rota: '/diretrizes', termos: 'diretriz protocolo pcdt pdf consenso sociedade ministerio' },
  { titulo: 'Referências do app', tipo: 'Referências', rota: '/referencias', termos: 'diretriz fonte referencia' },
]

export const INDICE: ResultadoBusca[] = [
  ...ITENS_FIXOS,
  ...condicoes.map((c) => ({ titulo: c.nome, tipo: 'Doença · resumo de manejo', rota: `/doencas/${c.id}`, termos: `${c.resumo} ${c.secoes.map((x) => x.titulo).join(' ')} ${(CID_CONDICOES[c.id]?.cid10 ?? []).join(' ')} ${(CID_CONDICOES[c.id]?.cid11 ?? []).map((x) => x.codigo).join(' ')}` })),
  { titulo: 'Busca de CID-10 e CID-11', tipo: 'Consulta', rota: '/cid', termos: 'cid cid10 cid-10 cid11 cid-11 codigo doenca classificacao internacional datasus diagnostico' },
  ...referencias.filter((r) => r.area).map((r) => ({ titulo: r.titulo, tipo: `Diretriz · ${r.area}`, rota: '/diretrizes', termos: `${r.orgao} ${r.ano} diretriz` })),
  ...medicamentos.map((m) => ({ titulo: m.nome, tipo: 'Medicamento', rota: `/prescricao?remedio=${m.id}`, termos: `${m.categoria} ${(m.outras ?? []).join(' ')} ${m.porque.classe} ${marcasDe(m.id).join(' ')}${m.semReceita ? ' sem receita venda livre mip isento de prescricao' : ''}` })),
  ...textos.map((t) => ({ titulo: t.nome, tipo: `Modelo · ${t.area}`, rota: `/documentos/texto/${t.id}`, termos: `${t.descricao} modelo evolucao anamnese texto prontuario` })),
  ...modelos.map((d) => ({ titulo: d.nome, tipo: 'Documento', rota: `/documentos/${d.id}`, termos: `${d.descricao} ${d.apelidos ?? ''}` })),
  ...fluxos.map((f) => ({ titulo: f.nome, tipo: 'Fluxograma', rota: `/fluxos/${f.id}`, termos: `${f.apelidos} fluxograma fluxo decisao` })),
  ...procedimentos.map((p) => ({ titulo: p.nome, tipo: 'Procedimento', rota: `/procedimentos/${p.id}`, termos: `${p.apelidos} procedimento como fazer passo a passo` })),
  ...infeccoes.map((i) => ({ titulo: `Antibiótico: ${i.nome}`, tipo: 'Antibiótico', rota: `/antibioticos/${i.id}`, termos: `${i.apelidos} antibiotico infeccao alergia penicilina` })),
  ...injetaveis.map((i) => ({ titulo: `${i.nome}: como preparar`, tipo: 'Injetável', rota: `/injetaveis/${i.id}`, termos: `${i.apelidos} diluir diluicao preparo injetavel soro infusao ampola` })),
  ...escoresCentral.map((e) => ({ titulo: e.nome, tipo: 'Escore', rota: `/escores/${e.id}`, termos: `${e.apelidos} escore calculadora pontos` })),
  ...pedidos.map((p) => ({ titulo: `Pedido de exames: ${p.nome}`, tipo: 'Pedido de exame', rota: `/pedidos/${p.id}`, termos: `${p.apelidos} exames pedir solicitacao` })),
  ...folhetos.map((f) => ({ titulo: f.titulo, tipo: 'Paciente', rota: `/paciente/${f.id}`, termos: f.subtitulo + ' orientacao paciente folheto' })),
  ...flashcards.map((f) => ({ titulo: f.pergunta, tipo: `Cartão · ${f.tema}`, rota: '/estudo', termos: f.tema })),
]

const fundo = (r: ResultadoBusca) => r.tipo.startsWith('Diretriz') || r.tipo.startsWith('Cartão')
export function buscar(consulta: string, limite = 12): ResultadoBusca[] {
  const palavras = normalizar(consulta).split(/\s+/).filter(Boolean)
  if (!palavras.length) return []
  return INDICE.map((r) => {
    const alvo = normalizar(`${r.titulo} ${r.termos}`)
    const titulo = normalizar(r.titulo)
    if (!palavras.every((p) => alvo.includes(p))) return null
    // Título de referência pesa menos: a ferramenta do app vem antes da fonte que a embasa.
    const pesoTitulo = r.tipo.startsWith('Diretriz ·') ? 1 : 2
    // Escore só passa na frente da conduta quando o próprio nome dele foi buscado ("timi", não "infarto").
    const soEscore = r.tipo === 'Escore' && !normalizar(r.titulo.split('(')[0]).includes(palavras[0])
    const pontos = palavras.reduce((s, p) => s + (titulo.includes(p) && !soEscore ? pesoTitulo : 1), 0)
    return { r, pontos }
  })
    .filter((x): x is { r: ResultadoBusca; pontos: number } => x !== null)
    // Telas do app primeiro; diretriz e cartão de estudo depois.
    .sort((a, b) => Number(fundo(a.r)) - Number(fundo(b.r)) || b.pontos - a.pontos)
    .slice(0, limite)
    .map((x) => x.r)
}

const VAZIAS = new Set('a o as os um uma de da do das dos na no nas nos em e ou que qual quais quando como quanto quanta por pra para com sem se eu ele ela meu minha seu sua tem ter tenho posso pode devo deve fazer faco faz usar uso dar dou ser esta estou foi sao mais menos muito melhor tratar tratamento remedio remedios dose doses paciente pacientes caso sobre ao aos'.split(' '))
/** Pergunta escrita como se fala: basta parte das palavras. Mostra o que o app tem, com ou sem IA. */
export function buscarPergunta(pergunta: string, limite = 6): ResultadoBusca[] {
  const palavras = [...new Set(normalizar(pergunta).replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter((p) => p.length > 2 && !VAZIAS.has(p)))]
  if (!palavras.length) return []
  return INDICE.filter((r) => !r.tipo.startsWith('Diretriz') && !r.tipo.startsWith('Cartão')).map((r) => {
    const titulo = normalizar(r.titulo), alvo = ` ${titulo} ${normalizar(r.termos)}`
    // Raiz da palavra: "internar" acha "internação".
    const pontos = palavras.reduce((s, p) => { const raiz = p.length > 7 ? p.slice(0, 7) : p; return s + (titulo.includes(raiz) ? 3 : alvo.includes(raiz) ? 1 : 0) }, 0)
    return { r, pontos }
  }).filter((x) => x.pontos >= Math.min(3, palavras.length)).sort((a, b) => b.pontos - a.pontos).slice(0, limite).map((x) => x.r)
}
