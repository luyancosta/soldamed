# Soldamed

Aplicativo web instalável (PWA) para internos e médicos: prescrição ilustrada, modo plantão e estudo.
Funciona offline depois do primeiro acesso.

> **Versão em desenvolvimento.** Todo conteúdo clínico (doses, critérios, condutas) é exemplo e
> precisa de revisão médica antes de uso real.

## Rodar

> Desde a v0.5 há uma dependência nova (`@supabase/supabase-js`): rode `npm install` de novo.

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm test          # testes (inclui o alarme de referências)
npm run build     # gera a pasta dist/ para publicar
```

## Ativar a conta (opcional)

Sem configuração, o app funciona normalmente e salva tudo no aparelho. Para ativar a conta e a sincronização:

1. Crie um projeto gratuito em supabase.com.
2. No **SQL Editor**, rode o arquivo `supabase/schema.sql` (cria a tabela e as regras de acesso por usuário).
3. Em **Authentication > URL Configuration**, cadastre o endereço onde o app vai rodar (ex.: `http://localhost:5173`
   e o domínio de produção) como *Site URL* / *Redirect URL*.
4. Copie `.env.example` para `.env` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`
   (em *Settings > API*). O `.env` não vai para o git.
5. Rode `npm run dev` e entre pela tela **Estudo > Conta**.

A pasta `dist/` pode ser publicada em qualquer hospedagem estática (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## O que já funciona (v0.5)

Veja o roteiro completo em `ROADMAP.md`.

- **Início:** modo Didático/Rápido (fica salvo no aparelho), rodízios e atalhos.
- **Prescrição ambulatorial:** busca e adiciona medicamentos, pictogramas (manhã/tarde/noite, comprimidos, uso contínuo),
  "Por que esta prescrição?" com fonte, verificador (IECA+BRA, repetição, controle de K⁺/creatinina), copiar texto e
  imprimir. Sem CRM, a receita impressa sai como "PARA VALIDAÇÃO".
- **Prescrição de enfermaria:** exemplo com checklist.
- **Modo plantão:** CURB-65; sepse (triagem SRIS, disfunções orgânicas e pacote de 1 hora do ILAS); CAD (cálculo de
  hidratação, insulina, potássio, glicose e bicarbonato pela SBD); calculadora de infusão mcg/kg/min → mL/h (sem valores
  padrão: o usuário informa a diluição do serviço).
- **Dor torácica e AVC:** abertura do protocolo, ECG em 10 min, padrões de oclusão, HEART (SBC 2025); checklist de
  trombólise e dose de alteplase (PCDT 2023).
- **Calculadoras:** função renal (CKD-EPI 2021 e Cockcroft-Gault), Glasgow, infusão.
- **Busca global** na tela inicial.
- **Paciente:** folhetos ilustrados (hipoglicemia, insulina com caneta, bombinha com espaçador) e folheto de alta com
  sinais de alerta escolhidos pelo médico.
- **Rodízios:** idade gestacional/DPP, hidratação pediátrica, antitérmicos por peso, PHQ-9, GAD-7; atalhos por rodízio.
- **Consulta rápida:** calendário vacinal da criança e da gestante, exames do pré-natal.
- **Estudo:** revisão espaçada, logbook (bloqueia dados que identificam o paciente) e questões com desempenho por tema.
- **Conta opcional:** link no e-mail, sincronização entre aparelhos, baixar e apagar os dados.
- **Documentos:** admissão, evolução SOAP, SBAR, sumário de alta e atestado (Res. CFM 2.381/2024; CID só com
  autorização). Nada é salvo nem enviado.
- **Estudo:** flashcards com placar da sessão.
- **Referências:** lista de todas as fontes, com data da última conferência.

## Estrutura

```
src/
  data/referencias.json   ← TODAS as fontes clínicas (uma entrada por diretriz)
  data/medicamentos.ts    ← medicamentos e prescrição de enfermaria (cada item aponta para uma referência)
  data/flashcards.ts      ← cartões de estudo (cada um aponta para uma referência)
  lib/curb65.ts           ← lógica dos escores (com testes)
  lib/verificador.ts      ← regras de checagem da receita (com testes)
  lib/referencias.ts      ← prazo de revisão das fontes
  pages/                  ← telas
  components/             ← logo, pictogramas, ícones, componente <Fonte>
```

## Política de referências (manter sempre atualizado)

1. **Prioridade:** diretrizes brasileiras (sociedades de especialidade, Ministério da Saúde/PCDT). Fonte internacional só
   quando não houver brasileira, e isso deve estar escrito em `observacao`.
2. **Todo conteúdo clínico aponta para uma referência** em `src/data/referencias.json`. O teste falha se não apontar.
3. **Cada referência tem `verificadoEm`:** a data em que alguém confirmou que ela ainda é a versão mais recente.
4. **Prazo de 180 dias:** depois disso, o app mostra "rever fonte" e o `npm test` **falha**, para ninguém publicar com
   fonte velha sem perceber. Para resolver: procurar se saiu edição nova, atualizar o conteúdo se mudou algo, e só então
   atualizar `verificadoEm`.
5. **`pendente`:** use quando uma fonte ainda precisa ser confirmada; ela fica marcada como "rever" até sair o campo.
6. **Ao atualizar uma diretriz:** revisar todos os itens que apontam para ela (`grep` pelo `id`) e anotar em `observacao`
   o que mudou.

### Situação em 13/12/2026

| Fonte | Status |
|---|---|
| Diretriz Brasileira de Hipertensão Arterial – 2025 (SBC/SBH/SBN) | Atual; substitui a de 2020 |
| SBD – Cetoacidose diabética (portal Edição 2026, capítulo revisado em 03/2023) | Atual. Atenção: SBD usa HCO₃ < 15; consenso internacional 2024 usa < 18 |
| SBPT – Recomendações para PAC 2018 | Documento brasileiro mais recente encontrado; acompanhar nova edição |
| SBACV – Diretrizes sobre TVP | **Pendente:** confirmar edição e se há diretriz brasileira específica de tromboprofilaxia em clínicos |
| ILAS – Roteiro de implementação, 5ª ed. (2019) | Atual para critérios de disfunção e pacote de 1 h |
| CONASS – NT 02/2026 (5Rs da sepse) | Nova (ago/2026). Limiares de NEWS2 inconsistentes no texto: conferir antes de usar como gatilho |
| CFM – Res. 2.381/2024 (+ 2.382 e 2.418/2024) | Atual; revogou a Res. 1.658/2002 |
| SBC – Dor torácica na emergência 2025 | Atual; substitui a de 2021 |
| MS – PCDT AVC isquêmico agudo (2023) | Atual no SUS (alteplase). Acompanhar inclusão da tenecteplase |
| SBN/SBPC-ML – TFG estimada (2024) | Atual; CKD-EPI 2021 sem raça |
| Escala de Coma de Glasgow | Referência internacional |
| SBD – Hipoglicemia (2023) e Técnicas de aplicação de insulina | Atuais |
| CFF – Bombinha com espaçador | **Pendente:** trocar por material do MS/SBPT mais recente |
| Datação da gestação (protocolo Einstein/ACOG) | **Pendente:** buscar documento FEBRASGO/MS |
| J Pediatr 2011 – Hidratação isotônica | **Pendente:** buscar documento atual da SBP |
| PHQ-9 – validação brasileira (2013) | Atual |
| CVV 188 | Conferido em 12/2026 |
| SBP – Manejo da febre aguda (2021) | **Pendente:** localizar documento de 2025 citado por fonte secundária |
| MS – Calendário Nacional de Vacinação 2026 | Atual (transição VPC20); conferir a cada atualização |
| MS – Caderneta Brasileira da Gestante 2026 | Atual |
| GAD-7 (Spitzer 2006; versão brasileira 2016) | Atual |
| SBD – Tratamento do DM2 no SUS (2025) | Atual; conferir PCDT DM2 2026 |

## Próximas etapas

Ver `ROADMAP.md` (Fase 6: revisão médica de todo o conteúdo, piloto com internos e lançamento).


## Privacidade, termos e LGPD

- Responsável e contato ficam em `src/data/legal.ts` (usado na Política de privacidade, nos Termos de uso e no rodapé). O CPF do responsável não é exibido no app.
- Páginas: `/privacidade` e `/termos`.
- Exclusão de conta: função `public.apagar_minha_conta()` no Supabase (em `supabase/schema.sql`). Apaga os registros e o usuário de login de quem chamou. O aviso do linter do Supabase sobre `SECURITY DEFINER` executável por `authenticated` é esperado.
- Sem rastreamento e sem cookies. As fontes (Inter e Bricolage Grotesque, licença OFL) vêm do próprio app via `@fontsource-variable`; abrir o app não faz requisição a terceiros.
- O banco está nos EUA (us-east-2): a Política informa a transferência internacional (LGPD, art. 33).
