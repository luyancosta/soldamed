# Redesign de UX/UI do Soldamed

Data: 14/12/2026. Versão do app: 0.7 (área clínica 1 + redesign).

## 1. Diagnóstico (antes)

O diagnóstico foi feito com o app rodando (`vite preview`), em 5 larguras e 15 telas, usando Playwright e axe-core (WCAG 2.2 AA).

| Problema | Onde | Gravidade |
|---|---|---|
| App preso numa coluna de 520 px; barra inferior esticada na tela toda | Computador (todas as telas) | Alta |
| Rolagem horizontal: o seletor Didático/Rápido não cabia | Início em 320 px | Alta |
| 18 falhas de contraste (texto com opacidade na faixa vermelha, chips claros sobre o vermelho) | Início, Plantão | Alta |
| 16 erros de ARIA: abas de link com `role="tab"` fora de `tablist`; `aria-selected` em botão de rádio | Estudo, Calculadoras | Crítica |
| Sem contorno de foco para teclado; sem "pular para o conteúdo" | Todas | Alta |
| ~250 estilos soltos nas telas, com cinzas, tamanhos e raios diferentes; textos de 11–12 px | Todas | Média |
| `<details>` sem marcador visível depois do ajuste de layout | Prescrição, Estudo | Baixa |
| Receita vazia sem orientação; busca sem resultado sem aviso | Prescrição | Média |

Inventário de telas: Início (busca, rodízio, atalhos), Plantão (CURB-65, sepse, CAD, dor torácica, AVC), Prescrição (ambulatorial com catálogo e enfermaria com modelos), Calculadoras (8), Documentos, Paciente (folhetos), Consulta rápida (vacinas, pré-natal), Doenças (resumos), Diretrizes, Estudo (revisão, logbook, questões), Conta, Privacidade e Referências.

O app não tem dashboards, tabelas paginadas, modais, notificações nem área de perfil. Nada disso foi inventado: o comando pede só elementos com uso real.

## 2. Identidade visual (design system em `src/index.css`)

Os tokens ficam no topo do arquivo e os componentes usam só eles.

- **Cores da marca:** Verde Chapada `#1F4D3A` (primária), Vermelho Soldadinho `#C41F27` (escurecido para dar contraste AA com texto branco; o tom original `#D7262E` ficou para uso decorativo) e Amarelo Pequi `#F2B21B` (destaque).
- **Superfícies:** papel `#FAF6EE` (fundo), `#F3EEE3` (fundo secundário), branco (cartões) e bordas `#E6DDCC` / `#D6CCB8`.
- **Texto:** principal `#1A1A17`, secundário `#575146` e auxiliar `#6B6458`. Todos passam de 4,5:1 no papel.
- **Estados:** sucesso, alerta, erro e informação, cada um com sua cor de fundo.
- **Tipografia:** Bricolage Grotesque nos títulos e Inter no texto.
  - Escala: 12,5 / 13,5 / 15 (corpo) / 17 / 20 / 26 / 32 px.
  - Nada abaixo de 12,5 px, exceto o selo "rever", que tem 12 px em negrito.
- **Espaço e forma:**
  - Espaço em base 4 (4–40 px).
  - Raios de 10 / 14 / 18 / 24 px e duas sombras.
  - Alvo de toque mínimo de 44 px; campo com 46 px e botão com 48 px.
- **Breakpoints:**
  - até 359 px: ajustes finos;
  - 360–767 px: celular;
  - 768–1023 px: tablet, com mais colunas;
  - a partir de 1024 px: menu lateral e colunas.
- **Componentes padronizados:**
  - botões: primário, secundário, pequi, perigo e link;
  - campos: normal, foco e inválido;
  - chips (normal e claro), abas segmentadas, cartões e atalhos, listas, avisos, selos, critérios de escore e resultados.

## 3. Estrutura

- **Celular:** a barra inferior continua (é o uso com uma mão no plantão), agora translúcida e com alvos de 52 px. O cabeçalho é compacto.
- **Computador (a partir de 1024 px):** menu lateral fixo com a marca, os grupos Atendimento, Consulta e Estudo, a página atual destacada (o Plantão em vermelho), o seletor de modo e os links de Referências e Privacidade. A barra inferior some.
- **Conteúdo:** largura máxima de 1120 px; textos corridos com no máximo 760 px.
- **Prescrição:** duas colunas no computador, com o catálogo e a busca à esquerda e a receita à direita. Ganhou estado vazio, aviso de busca sem resultado, botões desabilitados sem itens e `role="alert"` nos alertas graves.
- **Doenças, Diretrizes e resumos:** cartões em grade de 2 colunas a partir de 768 px.
- **Acessibilidade:**
  - "Pular para o conteúdo" é o primeiro item do Tab, e o foco aparece em todos os controles.
  - Os títulos de seção viraram `h2`.
  - O app respeita a opção "reduzir movimento" do sistema.
  - A impressão da receita ficou igual.

## 4. Validação (depois)

| Verificação | Resultado |
|---|---|
| Rolagem horizontal em 320, 390, 414, 1366 e 1920 px (15 telas cada) | Nenhuma |
| axe-core WCAG 2.2 AA em 390 e 1366 px (15 telas cada) | 0 violações (antes: 34) |
| Erros no console | Nenhum do app. O único erro é o carregamento da fonte do Google, bloqueado no ambiente de teste |
| Testes funcionais (Playwright): menu lateral (11 itens), modo didático/rápido, busca, catálogo, verificador, remover item, busca vazia, modelos de enfermaria, calculadora, abas e cartões do estudo, sepse, barra inferior no celular | 23 de 23 passaram |
| Testes unitários (Vitest) | 80 de 80 passaram |
| Compilação (`tsc -b`, `vite build`) | Sem erros |

As evidências estão nesta pasta:

- `desktop/` e `mobile/`: capturas reais de todas as telas, depois do redesign;
- `comparativos/`: antes e depois, lado a lado;
- `relatorio/auditoria-*.json`: saída do axe-core e da checagem de largura.

## 5. Arquivos modificados

- `src/index.css`: reescrito como design system.
- `src/App.tsx`: menu lateral, link para pular ao conteúdo e área principal.
- `src/pages/Prescricao.tsx`: duas colunas, estados vazios e alertas.
- `src/pages/Inicio.tsx`, `Doencas.tsx`, `Diretrizes.tsx`: grade e títulos.
- `src/pages/Estudo.tsx`: abas com `aria-current`.
- `src/components/Formulario.tsx`: ARIA do seletor de sexo.
- Todas as páginas: tamanhos e cinzas trocados por tokens.

## 6. Pendências e problemas preexistentes

- Ainda há muitos estilos escritos direto nas telas, já apontando para os tokens. Vale migrar aos poucos para classes, tela a tela.
- A fonte vem do Google Fonts. Sem internet, o app usa a fonte do sistema. Para funcionar offline de verdade, vale incluir a fonte no próprio app.
- Nenhum problema funcional novo foi encontrado.
