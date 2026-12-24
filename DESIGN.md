---
name: Mani Colheita
description: A raiz é o caminho. Sinalização plana e acolhedora para encontrar serviços públicos de saúde.
colors:
  ameixa: "#34283F"
  raiz: "#B95335"
  papel: "#FAF5EA"
  superficie: "#FFFCF6"
  texto-secundario: "#665970"
  suave: "#E6EBDD"
  linha: "#DBD1C6"
  destaque: "#F2C5AA"
  perigo: "#A52727"
  perigo-fundo: "#FBE9E7"
  escuro-fundo: "#241B2D"
  escuro-secundario: "#D1C5D5"
  escuro-primario: "#FF9A77"
  escuro-raiz: "#FF9A77"
  escuro-suave: "#46394E"
  escuro-linha: "#6F5C77"
  escuro-perigo: "#FFB4AB"
  escuro-perigo-fundo: "#4C2424"
typography:
  title:
    fontFamily: Rubik
    fontSize: "36px"
    fontWeight: 700
    lineHeight: "42px"
    letterSpacing: "-0.5px"
  heading:
    fontFamily: Rubik
    fontSize: "23px"
    fontWeight: 700
    lineHeight: "30px"
  body:
    fontFamily: Rubik
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "26px"
  small:
    fontFamily: Rubik
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "21px"
  label:
    fontFamily: Rubik
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "23px"
rounded:
  controle: "12px"
  recipiente: "12px"
spacing:
  curto: "8px"
  grupo: "12px"
  linha: "14px"
  interno: "16px"
  pagina: "24px"
components:
  button-primary:
    backgroundColor: "{colors.ameixa}"
    textColor: "{colors.papel}"
    rounded: "{rounded.controle}"
    padding: "12px 18px"
    typography: "{typography.label}"
  button-tonal:
    backgroundColor: "{colors.suave}"
    textColor: "{colors.ameixa}"
    rounded: "{rounded.controle}"
    padding: "12px 18px"
  button-danger:
    backgroundColor: "{colors.perigo}"
    textColor: "{colors.superficie}"
    rounded: "{rounded.controle}"
    padding: "12px 18px"
  input:
    backgroundColor: "{colors.superficie}"
    textColor: "{colors.ameixa}"
    rounded: "{rounded.controle}"
  empty-container:
    backgroundColor: "{colors.superficie}"
    rounded: "{rounded.recipiente}"
    padding: "20px"
---

# Design System: Mani

## Overview

**Creative North Star: "Colheita"**

O kit Colheita aprovado pelo mantenedor dá à Mani uma presença brasileira e acolhedora: papel quente, ameixa, Rubik e o mascote original. A interface usa essa identidade em controles simples e sinalização legível para consulta no celular e no navegador. Fonte: `PRODUCT.md`, Brand Commitments; `apps/web/App.tsx`, OWN-WORLD e carregamento de fontes; `apps/web/src/Brand.tsx`.

A marca é autoridade do usuário. O registro descreve a implementação atual e usa os arquivos oficiais fornecidos pelo mantenedor. A composição de uma primeira tela e o seed bba2d1d2 não são regras para todas as superfícies. Fontes: contrato em `apps/web/App.tsx` e `apps/web/src/Brand.tsx`.

A voz que acompanha essa identidade é acolhedora, direta e adulta, sem infantilização. A história da personagem é apresentada como lenda com fonte Fiocruz; em urgência, clareza precede expressão de marca. Fonte: `docs/VOZ-DA-MANI.md` e `apps/web/src/voz.ts`.

**Key Characteristics:**

- Papel e ameixa na interface clara; papéis semânticos próprios no escuro.
- Rubik local, hierarquia curta e texto de leitura amplo.
- Superfícies planas; a raiz terracota liga serviços e passos.
- Navegação lateral no desktop, cinco abas mobile e movimento com alternativa estática.

## Colors

A paleta operacional está em `apps/web/src/leitura-preferencias.ts`; os tokens acima registram os valores efetivamente definidos ali.

### Primary

- **Ameixa:** texto e ação principal no claro; superfície e texto sobre ação no escuro.
- **Terracota clara de ação:** `escuro-primario` substitui o primário no escuro para preservar leitura.

### Secondary

- **Verde suave:** preenchimento tonal de controles e seleção no claro; no escuro esse papel usa `escuro-suave`.
- **Pêssego:** `destaque` é compartilhado pelos temas. Terracota (`raiz`) aparece no tronco, nos nós, nos ícones de linha e no marcador da aba ativa. Folha mantém seus usos nos assets aprovados. Fonte: `ui.tsx` e `Navigation.tsx`.

### Neutral

- **Papel e superfície:** fundo quente e recipientes claros; no escuro, fundo profundo e superfície ameixa.
- **Texto secundário e linha:** metadados e divisórias com variantes específicas por tema.
- **Perigo e perigo-fundo:** família semântica de emergência, independente da cor de marca.

**The Papéis por Tema Rule.** Aplicar os papéis de `context.tsx` em conjunto; não inverter cores isoladamente. Fonte: `ManiProvider`, `Botao` e tema de `Navigation`.

## Typography

**Display Font:** Rubik Bold local, alias `ManiTitulo`.
**Body Font:** Rubik Regular local, alias `ManiTexto`.

Os papéis `title`, `heading`, `body`, `small` e `label` do frontmatter correspondem a `Texto` em `apps/web/src/ui.tsx`. Título, heading e label usam `ManiTitulo`; body e small usam `ManiTexto`. Label declara peso 600 sobre o arquivo Bold carregado: esse detalhe de implementação não estabelece uma família Rubik Semibold adicional. Fontes: `ui.tsx`, `App.tsx`.

### Hierarchy

- **Title:** abertura de página, maior degrau da escala.
- **Heading:** títulos de seção e estados vazios.
- **Body:** texto de consulta e orientação.
- **Small:** detalhes, proveniência e aviso persistente.
- **Label:** ações e nomes em linhas de navegação.

Não há escala modular nem fallback tipográfico explícito definidos no código observado. O título usa 30px em telas menores que 700px. As abas usam rótulos de 14px, Bold só na seleção. Fonte: `ui.tsx` e `Navigation.tsx`.

## Layout

O conteúdo rola com margens laterais (20px), respiro vertical (24px) e distância principal entre blocos (24px). O limite central é 920px e cresce para 1160px a partir de 1000px. Na web nessa largura, a lateral (232px) substitui o rodapé; no celular, cinco áreas iguais respeitam a área segura inferior. A rede apresenta lista e detalhe/mapa lado a lado a partir de 1100px, com detalhe de 420px e intervalo de 28px; abaixo disso abre a ficha. O guia usa coluna própria até 880px. A barra mobile ocupa o fluxo normal, encostada na base, com 68px mais a área segura e conteúdo até 680px. O início usa duas colunas a partir de 1200px. Fontes: `ui.tsx`, `Navigation.tsx`, `RedeScreens.tsx`, `GuiaScreens.tsx` e `screens.tsx`.

**The Cinco Abas Rule.** Preservar Início, Locais, Mani, Buscar e Perfil no celular, com o símbolo oficial de mandioca central; Salvos pertence a Perfil. Na web a partir de 1000px, usar a lateral. A navegação permanece nas fichas. Fonte: `Navigation.tsx`, `screens.tsx` e decisão atual do mantenedor registrada em `PRODUCT.md`.

## Elevation & Depth

Não há sombra, degradê ou desfoque. Tons, bordas finas e espaço separam as áreas. A pressão muda tom ou opacidade; o envio do guia ainda usa `usePressao`, neutro com movimento reduzido. Fonte: `efeitos.ts` e `styles/superficies.css`.

## Shapes

Botões, campos, filtros e recipientes usam raio de 12px; mensagens e compositor do guia usam 16px. Círculo só nos nós da raiz e no envio. Fontes: `ui.tsx` e `GuiaScreens.tsx`.

## Components

### Buttons

Botões amplos e diretos: altura mínima de 54px, ícone opcional e rótulo central. Variantes primária, tonal, perigo e inversa (sobre vermelho). Pressionado reduz opacidade (0,8); desabilitado (0,5) bloqueia a ação. Foco de 3px e resposta do ponteiro na web em `styles/superficies.css`.

### Raiz

Tronco de 5px e nós de 44px em terracota, terminando em ponta. Com ação, cada parada é um botão de pelo menos 64px com nome, detalhe e seta. Sem ação, vira lista numerada para orientação de urgência. Fonte: `ui.tsx`, `Raiz`.

### Cards / Containers

O recipiente de estado vazio usa superfície, raio `recipiente`, preenchimento `pagina` e espaçamento `grupo`. Linhas de escolha usam divisória inferior, ícone terracota sem suporte e mudança tonal ao pressionar; não são cartões elevados. Fonte: `ui.tsx`, `Vazio` e `Linha`.

### Inputs / Fields

Rótulo visível acima, ícone de busca, fundo de superfície e borda de linha. Campo interno com altura mínima (54px), corpo (17px) e placeholder secundário; sem estados de erro ou foco customizados nesse arquivo. Fonte: `ui.tsx`, `Campo`.

### Navigation

No celular, a barra é plana, com borda superior e cinco áreas iguais. A aba ativa recebe marcador terracota no topo e rótulo em negrito; a mandioca oficial fica no centro. O menu lateral ocupa toda a altura a partir de 1000px, com 192 em vermelho sólido. Fonte: `Navigation.tsx`.

### Filtros, atalhos e guia

Filtros de tipo ficam em uma faixa de rolagem horizontal, com altura mínima de 48px. No celular, estado e município dividem a mesma linha. Fonte: `RedeScreens.tsx`.

O guia é tela própria: cabeçalho com 192, mascote ao lado das boas-vindas e quatro sugestões na raiz. Respostas usam superfície; urgência usa perigo-fundo/perigo. O compositor fica no fluxo, acima da barra. Fonte: `GuiaScreens.tsx` e `voz.ts`.

Nomes que o CNES publica em caixa alta aparecem em caixa legível por `nomeLegivel` (`rede-domain.ts`). A base e os textos compartilhados preservam o registro original.

### Marca e mascote

O símbolo de navegação vem de `assets/brand/marca/fundo-claro/simbolo.png`, ou `fundo-escuro/simbolo.png`, conforme `SimboloMani` em `Navigation.tsx`. A silhueta da mascote foi rejeitada pelo usuário como ícone de navegação; não é regra de marca para novos menus. O mascote e o loader continuam com seus papéis próprios.

Usar a marca oficial adequada ao fundo, com proporção preservada. Loader escolhe imagem estática quando há preferência por movimento reduzido ou fora da web. Mascote web usa vídeo silencioso em loop apenas quando permitido; pausa fora da área visível e troca pelo poster estático em erro ou movimento reduzido. A assinatura textual proposta “Cuidado que cria raízes.” já é aplicada por `AssinaturaMarca`; mantê-la identificada como proposta enquanto estiver em avaliação. Fontes: `Brand.tsx`, `Mascote.web.tsx` e `PRODUCT.md`.

## Do's and Don'ts

### Do:

- **Do** usar os pares semânticos completos de cada tema. Fonte: `context.tsx`.
- **Do** manter Mani central e Salvos em Perfil no celular, com lateral equivalente no desktop. Fonte: `Navigation.tsx` e `PRODUCT.md`.
- **Do** preservar proporção dos assets oficiais e alternativa estática para movimento. A assinatura textual proposta “Cuidado que cria raízes.” já é aplicada por `AssinaturaMarca`; mantê-la identificada como proposta enquanto estiver em avaliação. Fontes: `Brand.tsx`, `Mascote.web.tsx` e `PRODUCT.md`.

### Don't:

- **Don't** substituir os assets Colheita por uma identidade provisória. Fonte: `PRODUCT.md`, Brand Commitments, e `Brand.tsx`.
- **Don't** promover medidas isoladas do logo, mascote ou mensagem flutuante a uma escala global. Fonte: propriedades locais em `Brand.tsx`, `Mascote.web.tsx` e `Navigation.tsx`.
- **Don't** usar vidro, degradê, sombra decorativa, cápsulas ou grade de cartões iguais. Fonte: `docs/DESIGN.md`.
- **Don't** converter o guia em chat flutuante ou sobrepor o acesso à navegação. Fonte: `GuiaScreens.tsx` e decisão do mantenedor em `PRODUCT.md`.

Ícones vêm da biblioteca Ionicons, com significados familiares.

## Histórico

O acabamento em vidro de 02/12/2026 foi substituído em 24/12/2026 pela direção plana descrita em `docs/DESIGN.md`. A mudança ainda não passou por teste com pessoas nem por avaliação independente de acessibilidade.
