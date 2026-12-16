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

---

# Segunda passada de UX/UI (16/12/2026, versão 0.17)

O mesmo comando de redesign foi rodado de novo depois das áreas clínicas 1 a 6A. O design system de 14/12 continua valendo (tokens em `src/index.css`). Esta passada corrigiu o que o uso real mostrou e levou a receita para o modelo do Cuidado Para Todos.

## Diagnóstico

O diagnóstico usou o app rodando (`vite preview`) em 21 telas e 9 larguras: 1280, 1440 e 1920 no computador; 320, 360, 375, 390, 414 e 430 no celular. Playwright mediu a largura de cada página, os textos abaixo de 12 px e os alvos de toque abaixo de 24 px; o axe-core rodou a checagem WCAG 2.2 AA.

Na medição automática, nenhuma tela teve rolagem horizontal, texto abaixo de 12 px, violação do axe ou erro de console. Os problemas reais apareceram ao usar as telas:

| Problema | Onde | Gravidade |
|---|---|---|
| A barra inferior do celular só levava a 4 seções. Doenças, CID, Calculadoras, Diretrizes, Documentos, Paciente e Conta só abriam pelos cartões da tela inicial | Celular e tablet | Alta |
| Receita sem edição: não dava para mudar dose, quantidade ou posologia, nem escrever um item à mão | Prescrição | Alta |
| Ícones repetidos e um ícone de "livro" que parecia uma bandeira. Doenças e Consulta rápida eram iguais; Modelos e Diretrizes também; Paciente e Conta também | Menu e tela inicial | Média |
| O menu lateral não recolhia, e ocupava 256 px fixos em telas de 1280 | Computador | Média |
| Cartões de alturas diferentes deixavam buracos na grade | Doenças | Baixa |
| Links de lista com 20–22 px de altura (abaixo dos 24 px da WCAG 2.5.8) | CID, Referências, Diretrizes, Início | Média |

## O que mudou

1. **Receita editável** (`src/lib/receita.ts`, `src/pages/Prescricao.tsx`). Cada remédio clicado vira um item numerado com o texto pronto ("Nome ------ quantidade" e o modo de usar), e os dois campos podem ser reescritos. Também é possível:
   - escrever um item do zero;
   - subir ou descer itens;
   - restaurar o texto original;
   - ocultar os pictogramas;
   - adicionar orientações gerais;
   - limpar a receita.

   Se a posologia for editada, aparece um aviso para conferir os pictogramas. A impressão e o "Copiar texto" usam o texto editado. O verificador continua checando os remédios do catálogo. O rascunho fica só na aba aberta (`sessionStorage`) e some ao fechar o navegador.
2. **Menu no celular:** a barra inferior ganhou um botão "Menu", que abre uma gaveta lateral com todas as seções, o modo de uso e os links legais. A gaveta prende o foco do teclado, fecha com Esc, com toque fora ou ao navegar, e devolve o foco ao botão.
3. **Menu lateral recolhível** no computador: fica só com ícones (76 px), mostra o nome ao passar o mouse e guarda a escolha no aparelho.
4. **Ícones novos e distintos:** estetoscópio (Doenças), marcador (Diretrizes), raio (Consulta rápida), linhas de texto (Modelos), engrenagem (Conta) e um livro aberto redesenhado.
5. **Grade em alvenaria** nas Doenças, sem buracos e com a leitura de cima para baixo em cada coluna.
6. **Alvos de toque:** os links de lista passaram para 44 px (`.link-lista`) e os links soltos ganharam área ampliada sem mudar o layout (`.link-toque`). Os links que sobraram estão dentro de frases, o que a WCAG 2.5.8 permite.

## Validação

- **Testes:** 139 de 139 passam, incluindo os 5 novos da receita editável. TypeScript e build sem erro.
- **Auditoria "depois":** 21 telas × 9 larguras, sem rolagem horizontal, sem violação do axe (WCAG 2.2 AA) e sem erro de console.
- **Receita testada em 1366, 390 e 320 px:** adicionar, editar a dose, escrever um item, orientações, aviso de texto alterado, rascunho mantido após recarregar e prévia de impressão.
- **Gaveta:** o foco vai para "Fechar", o Esc fecha e devolve o foco ao "Menu", e a gaveta fecha ao navegar.
- **Menu recolhido:** a escolha persiste após recarregar.

## Evidências

- `desktop/` e `mobile/`: telas atuais em 1440 e 390 px.
- `comparativos/`:
  - `doenca_antes` / `doenca_depois`;
  - `inicio_celular_antes` / `menu_celular_depois`;
  - `menu_recolhido_depois`;
  - `receita_editavel` e `receita_impressao`.
- `relatorio/auditoria-antes.json` e `auditoria-depois.json`: medições por tela e por largura.

## Pendências

- Cerca de 300 estilos ainda estão escritos direto nas telas (sobretudo Calculadoras, Estudo e Plantão). Funcionam e usam os tokens, mas o ideal é migrá-los para classes, aos poucos.
- Não há busca global no topo do computador. A busca fica na tela inicial.
