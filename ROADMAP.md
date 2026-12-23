# Plantão + Fácil — roteiro por fases

Cada fase segue o mesmo ciclo:
1. **Pesquisa de fontes:** diretriz brasileira mais recente de cada conteúdo (sociedade de especialidade, Ministério da Saúde/PCDT, CFM). Fonte internacional só quando não houver brasileira, e isso fica escrito.
2. **Código + testes:** lógica clínica em `src/lib` com teste automático; telas em `src/pages`.
3. **Checagem visual:** cada tela testada em celular (390 px), sem erro no console e sem estourar a largura.
4. **Entrega:** código sincronizado na pasta do projeto e prévia publicada.

## ✅ Fase 1 — Base (v0.1)
Marca Plantão + Fácil, prescrição ilustrada com pictogramas e "por quê", verificador da receita, CURB-65, flashcards,
sistema de referências com prazo de revisão (180 dias) e teste que falha quando uma fonte vence.

## ✅ Fase 2 — Plantão I + Documentos (v0.2)
Sepse (ILAS + CONASS 2026), CAD (SBD), calculadora de infusão mL/h, documentos (admissão, SOAP, SBAR, alta,
atestado pela Res. CFM 2.381/2024).

## ✅ Fase 3 — Plantão II + Calculadoras + Busca (v0.3)
- Dor torácica (SBC 2025): abertura do protocolo, ECG em 10 min, padrões de oclusão, escore HEART.
- AVC isquêmico (PCDT 2023): checklist de trombólise e dose de alteplase.
- Calculadoras: função renal (CKD-EPI 2021 e Cockcroft-Gault, SBN 2024), Glasgow, infusão.
- Busca global na tela inicial (sem acento, por sinônimo).

## ✅ Fase 4 — Paciente e rodízios (v0.4)
- Folhetos ilustrados para o paciente: hipoglicemia (SBD), insulina com caneta (SBD), bombinha com espaçador (CFF),
  e folheto de alta em que o médico escolhe os sinais de alerta e o retorno. Prontos para imprimir.
- Ferramentas por rodízio: idade gestacional e DPP com correção pela USG (GO), hidratação de manutenção de
  Holliday-Segar (Pediatria), PHQ-9 com alerta do item 9 (Saúde mental).
- Seletor de rodízio na tela inicial mostra atalhos de cada rodízio (e fica salvo no aparelho).

## ✅ Fase 4b — Complementos de rodízio (v0.45)
- Pediatria: antitérmicos por peso (SBP), em mg e mL pela concentração do rótulo, nunca em gotas; bloqueio de
  dipirona e ibuprofeno em menores de 1 mês.
- Consulta rápida: calendário vacinal da criança (PNI 2026, transição VPC20), vacinas da gestante e exames do
  pré-natal (Caderneta da Gestante 2026).
- Saúde mental: GAD-7.
- Prescrição: metformina 500 e 850 mg (SBD).
- Pendente: antibióticos pediátricos (amoxicilina etc.) só com fonte brasileira e revisão de pediatra.

## ✅ Fase 5 — Conta opcional e estudo (v0.5)
- Tudo funciona sem conta (salvo no aparelho). Conta opcional por link no e-mail (Supabase), com sincronização
  entre aparelhos; banco e regras de acesso em `supabase/schema.sql`.
- Logbook de casos e procedimentos, com detector que bloqueia dados que identificam o paciente.
- Revisão espaçada (SM-2) com os cartões do app e os criados pelo usuário (inclusive a partir do logbook).
- Banco de 14 questões autorais, cada uma com fonte, e desempenho por tema.
- Conta e dados: baixar cópia, apagar tudo (aparelho e nuvem); política de privacidade (rascunho para revisão jurídica).
- Pendente: prescrições favoritas; ampliar o banco de questões com revisão médica.

## Fase 6 — Validação e lançamento (v1.0)
- **Revisão médica de todo o conteúdo** por um conselho editorial (cada item com revisor e data).
- Piloto com internos (ex.: internato da região do Cariri), coleta de feedback.
- Hospedagem com domínio próprio, app instalável, monitoramento de erros.
- Rotina mensal de checagem de diretrizes novas.

## Como acompanhar
- Status das fontes: tela **Referências** no app e a tabela do README.
- Pendências conhecidas ficam no campo `pendente` de `src/data/referencias.json`.
