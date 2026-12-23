// Nomes comerciais, só para a pessoa achar o remédio pelo nome que conhece.
// A receita continua saindo pelo nome genérico (no SUS, é obrigatório: Lei 9.787/1999, art. 3º).
// Cada marca foi conferida em página de bula do princípio ativo (dez. 2026). Citar não é indicar.
// A chave é o começo do id do remédio; vale a mais longa que casar.
export const MARCAS: Record<string, string[]> = {
  'losartana': ['Cozaar'], 'hctz': ['Clorana'], 'anlodipino': ['Norvasc'], 'enalapril': ['Renitec'], 'metformina': ['Glifage'], 'paracetamol': ['Tylenol'],
  'dipirona': ['Novalgina', 'Anador'], 'sinvastatina': ['Zocor'], 'atorvastatina': ['Lipitor', 'Citalor'], 'gliclazida': ['Diamicron'], 'glibenclamida': ['Daonil'], 'glimepirida': ['Amaryl'],
  'salbutamol': ['Aerolin'], 'budesonida-formoterol': ['Alenia', 'Symbicort'], 'formoterol': ['Foradil', 'Fluir'], 'umeclidinio-vilanterol': ['Anoro'], 'fosfomicina': ['Monuril'], 'nitrofurantoina': ['Macrodantina'],
  'carvedilol': ['Coreg'], 'espironolactona': ['Aldactone'], 'dapagliflozina': ['Forxiga'], 'sacubitril-valsartana': ['Entresto'], 'metoprolol': ['Selozok'], 'apixabana': ['Eliquis'], 'rivaroxabana': ['Xarelto'],
  'insulina-nph': ['Humulin N', 'Novolin N'], 'levotiroxina': ['Puran T4'], 'metimazol': ['Tapazol'], 'prednisona': ['Meticorten'], 'amoxicilina': ['Amoxil', 'Novocilin'], 'amoxicilina-clavulanato': ['Clavulin'],
  'azitromicina': ['Zitromax'], 'penicilina-benzatina': ['Benzetacil'], 'doxiciclina': ['Vibramicina'], 'metronidazol': ['Flagyl'], 'fluconazol': ['Zoltec'], 'ceftriaxona': ['Rocefin'], 'omeprazol': ['Losec'], 'pantoprazol': ['Pantozol'],
  'sumatriptano': ['Sumax'], 'propranolol': ['Inderal'], 'amitriptilina': ['Amytril'], 'carbamazepina': ['Tegretol'], 'valproato': ['Depakene'], 'fluoxetina': ['Prozac'], 'sertralina': ['Zoloft'], 'escitalopram': ['Lexapro'],
  'metildopa': ['Aldomet'], 'nifedipino': ['Adalat'], 'aas': ['AAS', 'Aspirina', 'Somalgin'], 'carbonato-calcio': ['Os-Cal'], 'cefalexina': ['Keflex'], 'cefuroxima': ['Zinnat'], 'alopurinol': ['Zyloric'], 'colchicina': ['Colchis'],
  'alendronato': ['Fosamax'], 'colecalciferol': ['Addera D3'], 'permetrina': ['Kwell'], 'ivermectina': ['Revectina'], 'dolutegravir': ['Tivicay'], 'tdf-ftc': ['Truvada'], 'ciprofloxacino-500': ['Cipro'], 'furosemida': ['Lasix'],
  'lactulose': ['Lactulona'], 'clopidogrel': ['Plavix'], 'donepezila': ['Eranz'], 'memantina': ['Ebix'], 'levodopa-carbidopa': ['Parkidopa'], 'pramipexol': ['Sifrol'], 'litio': ['Carbolitium'], 'diazepam': ['Valium'], 'tiamina': ['Benerva'],
  'naltrexona': ['Revia'], 'trazodona': ['Donaren'], 'zolpidem': ['Stilnox'], 'isossorbida': ['Isordil'], 'trimetazidina': ['Vastarel'], 'semaglutida': ['Wegovy', 'Ozempic'], 'tirzepatida': ['Mounjaro'], 'orlistate': ['Xenical', 'Lipiblock'],
  'ibuprofeno': ['Advil', 'Alivium', 'Motrin'], 'naproxeno': ['Naprosyn', 'Flanax'], 'diclofenaco': ['Voltaren'], 'diclofenaco-gel': ['Cataflam Emulgel'], 'levonorgestrel-1500': ['Postinor Uno', 'Diad'], 'levonorgestrel-etinilestradiol': ['Microvlar', 'Ciclo 21'],
  'aciclovir': ['Zovirax'], 'loratadina': ['Claritin'], 'dexclorfeniramina': ['Polaramine'], 'hidroxizina': ['Hixizine'], 'prometazina': ['Fenergan'], 'metoclopramida': ['Plasil'], 'bromoprida': ['Digesan'], 'domperidona': ['Motilium'], 'dimenidrinato': ['Dramin'],
  'ondansetrona': ['Vonau Flash', 'Zofran'], 'butilbrometo': ['Buscopan'], 'loperamida': ['Imosec'], 'albendazol': ['Zentel'], 'secnidazol': ['Secnidal'], 'oseltamivir': ['Tamiflu'], 'macrogol': ['Muvinlax'], 'psyllium': ['Metamucil'],
  'tansulosina': ['Secotex'], 'doxazosina': ['Carduran'], 'finasterida-5': ['Proscar'], 'finasterida-1': ['Propecia'], 'oxibutinina': ['Retemic'], 'betaistina': ['Betaserc', 'Labirin'], 'sulfametoxazol-trimetoprima': ['Bactrim'], 'clindamicina': ['Dalacin C'],
  'ciclobenzaprina': ['Miosan'], 'tramadol': ['Tramal'], 'gabapentina': ['Neurontin'], 'duloxetina': ['Cymbalta'], 'fenitoina': ['Hidantal'], 'fenobarbital': ['Gardenal'], 'clortalidona': ['Higroton'], 'atenolol': ['Ablok'], 'hidralazina': ['Apresolina'],
  'verapamil': ['Dilacoron'], 'propafenona': ['Ritmonorm'], 'varfarina': ['Marevan'], 'terbinafina': ['Lamisil'], 'acido-tranexamico': ['Transamin', 'Hemoblock'], 'dienogeste': ['Allurene'], 'medroxiprogesterona-150': ['Depo-Provera'], 'medroxiprogesterona-10': ['Provera'],
  'desogestrel': ['Cerazette'], 'noretisterona': ['Norestin'], 'progesterona': ['Utrogestan'], 'estradiol': ['Primogyna', 'Natifa'], 'estriol': ['Ovestrion'], 'promestrieno': ['Colpotrofine'], 'mupirocina': ['Bactroban'], 'clotrimazol': ['Gino-Canesten'],
  'miconazol': ['Vodol', 'Daktarin'], 'nistatina': ['Micostatin'], 'mometasona-nasal': ['Nasonex'], 'mometasona-01': ['Topison'], 'triancinolona': ['Omcilon-A Orabase'], 'diosmina': ['Daflon'], 'hidrocortisona': ['Berlison'], 'tacrolimo': ['Protopic'],
  'adapaleno': ['Epiduo'], 'cetoconazol': ['Nizoral'], 'olopatadina': ['Patanol'], 'tobramicina': ['Tobrex'], 'clobetasol': ['Psorex'], 'calcipotriol': ['Daivonex'], 'minoxidil': ['Regaine', 'Pant'], 'timolol': ['Timoptol'], 'sulfadiazina-prata': ['Dermazine'],
  'acido-folico': ['Endofolin'], 'cianocobalamina': ['Citoneurin'], 'vitamina-c': ['Cewin', 'Redoxon'], 'metotrexato': ['Tecnomet'], 'hidroxicloroquina': ['Plaquinol', 'Reuquinol'], 'acetazolamida': ['Diamox'], 'lagrima-artificial': ['Lacrifilm'], 'acido-salicilico-lactico': ['Duofilm', 'Verrux'], 'ureia': ['Ureadin'],
  'propiltiouracila': [], 'sulfato-ferroso': [], 'ciprofloxacino-hidrocortisona': [], 'daclatasvir': [], 'sofosbuvir': [],
}
const CHAVES = Object.keys(MARCAS).sort((a, b) => b.length - a.length)

/** Marcas de um remédio do catálogo (pelo id). */
export const marcasDe = (id: string): string[] => MARCAS[CHAVES.find((k) => id === k || id.startsWith(`${k}-`)) ?? ''] ?? []
