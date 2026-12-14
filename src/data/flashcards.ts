export type Flashcard = {
  id: string
  tema: string
  pergunta: string
  resposta: string
  referencia: string
}

export const flashcards: Flashcard[] = [
  {
    id: 'cad-criterios',
    tema: 'Cetoacidose diabética',
    pergunta: 'Quais são os critérios diagnósticos de CAD?',
    resposta:
      'Glicemia > 200 mg/dL + pH venoso < 7,3 e/ou bicarbonato < 15 mEq/L + cetonemia ≥ 3 mmol/L (ou cetonúria ≥ 2+).',
    referencia: 'sbd-cad',
  },
  {
    id: 'ha-classificacao',
    tema: 'Hipertensão arterial',
    pergunta: 'Na diretriz brasileira de 2025, qual a faixa de pré-hipertensão?',
    resposta: 'PAS 120–139 mmHg e/ou PAD 80–89 mmHg. Hipertensão a partir de 140/90 mmHg.',
    referencia: 'sbc-ha-2025',
  },
  {
    id: 'ha-meta',
    tema: 'Hipertensão arterial',
    pergunta: 'Qual a meta pressórica geral na diretriz brasileira de 2025?',
    resposta: 'PA < 130/80 mmHg, confirmada preferencialmente com medidas fora do consultório (MAPA ou MRPA).',
    referencia: 'sbc-ha-2025',
  },
  {
    id: 'curb65',
    tema: 'Pneumonia comunitária',
    pergunta: 'Quais são os 5 itens do CURB-65?',
    resposta: 'Confusão, Ureia > 50 mg/dL, FR ≥ 30 irpm, PAS < 90 ou PAD ≤ 60 mmHg, idade ≥ 65 anos.',
    referencia: 'sbpt-pac-2018',
  },
]
