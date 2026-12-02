---
name: Mani Colheita
description: Sinalização acolhedora para encontrar serviços públicos de saúde.
colors:
  ameixa: "#34283F"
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
  controle: "14px"
  recipiente: "16px"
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
    padding: "24px"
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
- Controles arredondados e profundidade por tons e divisórias.
- Navegação lateral no desktop, cinco abas mobile e movimento com alternativa estática.

## Colors

A paleta operacional está em `apps/web/src/context.tsx`; os tokens acima registram os valores efetivamente definidos ali.

### Primary

- **Ameixa:** texto e ação principal no claro; superfície e texto sobre ação no escuro.
- **Terracota clara de ação:** `escuro-primario` substitui o primário no escuro para preservar leitura.

### Secondary

- **Verde suave:** preenchimento tonal de controles e seleção no claro; no escuro esse papel usa `escuro-suave`.
- **Pêssego:** `destaque` é compartilhado pelos temas. Terracota e folha originais pertencem aos assets aprovados; seus valores de marca não são promovidos a tokens de controle ausentes do código lido.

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

Não há escala modular nem fallback tipográfico explícito definidos no código observado. As abas usam rótulos compactos (12px), com Bold na seleção e Regular nas demais. Fonte: `Navigation.tsx`, `BarraInferior`.

## Layout

O conteúdo rola com margens laterais (20px), respiro vertical (24px) e distância principal entre blocos (24px). O limite central é 920px e cresce para 1160px a partir de 1000px. Na web nessa largura, a lateral (232px) substitui o rodapé; no celular, cinco áreas iguais respeitam a área segura inferior. A rede apresenta lista e detalhe/mapa lado a lado a partir de 1100px, com detalhe de 420px e intervalo de 28px; abaixo disso abre a ficha. O guia usa coluna própria até 820px. Fontes: `ui.tsx`, `Pagina`; `Navigation.tsx`, `MenuLateral` e `BarraInferior`; `RedeScreens.tsx`; `GuiaScreens.tsx`.

**The Cinco Abas Rule.** Preservar Início, Locais, Mani, Buscar e Perfil no celular, com o símbolo oficial de mandioca central; Salvos pertence a Perfil. Na web a partir de 1000px, usar a lateral. A navegação permanece nas fichas. Fonte: `Navigation.tsx`, `screens.tsx` e decisão atual do mantenedor registrada em `PRODUCT.md`.

## Elevation & Depth

A base observada é plana: não define sombras. Superfície, preenchimentos tonais e bordas finas separam campos, linhas, aviso e navegação. O cabeçalho remove a sombra nativa. Fontes: `ui.tsx` e `Navigation.tsx`, `headerShadowVisible: false`.

**The Camadas Tonais Rule.** Reutilizar os papéis de superfície, suave e linha para separar controles desta base. Fonte: `Campo`, `Linha`, `Vazio` e `BarraInferior`.

## Shapes

Controles e pequenos suportes de ícones compartilham cantos suaves (`controle`); recipientes de estado e mensagens do guia usam `recipiente`. Campos e divisórias usam traço fino (1px). A área de cada aba usa cantos próprios (12px). O símbolo oficial de mandioca central (36px) tem suporte circular ameixa fixo (54px, raio 27px); os filtros de tipo usam cápsulas com raio 24px. Essas medidas têm função específica, não substituem os raios gerais. Fontes: estilos em `ui.tsx` e `Navigation.tsx`.

## Components

### Buttons

Botões amplos e diretos: altura mínima (50px), ícone opcional e rótulo central. Variantes primária, tonal e perigo seguem os pares semânticos do tema. Pressionado reduz opacidade (0,75); desabilitado reduz para (0,5) e bloqueia ação. Não há hover ou foco customizados definidos nesses componentes. Fonte: `ui.tsx`, `Botao`.

### Cards / Containers

O recipiente de estado vazio usa superfície, raio `recipiente`, preenchimento `pagina` e espaçamento `grupo`. Linhas de escolha usam divisória inferior, ícone em suporte tonal (48px) e mudança tonal ao pressionar; não são cartões elevados. Fonte: `ui.tsx`, `Vazio` e `Linha`.

### Inputs / Fields

Rótulo visível acima, ícone de busca, fundo de superfície e borda de linha. Campo interno com altura mínima (54px), corpo (17px) e placeholder secundário; sem estados de erro ou foco customizados nesse arquivo. Fonte: `ui.tsx`, `Campo`.

### Navigation

No celular, barra de superfície com divisória superior. Aba ativa usa preenchimento suave, ícone preenchido e texto primário; demais usam contorno e texto secundário. Mani central usa o símbolo oficial de mandioca da versão fundo-escuro sobre círculo ameixa fixo nos dois temas, preservando o contraste do asset. O menu lateral escolhe a versão fundo-claro ou fundo-escuro segundo o tema. Áreas de aba têm altura mínima (58px) e estado selecionado acessível. No desktop, lateral usa superfície, divisória direita, itens tonais ativos e rótulos ao lado dos ícones. Fonte: `Navigation.tsx`.

### Filtros, atalhos e guia

Filtros de tipo usam cápsulas: primário/branco selecionados, suave/texto nos demais, com altura mínima (48px). Fonte: `RedeScreens.tsx`, `EscolherTipo`.

Atalhos de serviço usam superfície, raio `recipiente` e suporte circular tonal de ícone. Ao pressionar, mudam para suave e reduzem a escala (0,97) com entrada (90ms) e retorno (160ms), respeitando redução de movimento. Fonte: `ui.tsx`, `AtalhoServico`.

O guia Mani é tela própria, com respostas em superfície e mensagens da pessoa em suave, ambas arredondadas. Urgência usa perigo-fundo e rótulo perigo. O compositor pertence à tela; não é um chat flutuante. Fonte: `GuiaScreens.tsx`.

### Marca e mascote

O símbolo de navegação vem de `assets/brand/marca/fundo-claro/simbolo.png` ou `fundo-escuro/simbolo.png`, conforme `SimboloMani` em `Navigation.tsx`. A silhueta da mascote foi rejeitada pelo usuário como ícone de navegação; não é regra de marca para novos menus. O mascote e o loader continuam com seus papéis próprios.

Usar a marca oficial adequada ao fundo, com proporção preservada. Loader escolhe imagem estática quando há preferência por movimento reduzido ou fora da web. Mascote web usa vídeo silencioso em loop apenas quando permitido; pausa fora da área visível e troca pelo poster estático em erro ou movimento reduzido. A assinatura textual proposta “Cuidado que cria raízes.” já é aplicada por `AssinaturaMarca`; mantê-la identificada como proposta enquanto estiver em avaliação. Fontes: `Brand.tsx`, `Mascote.web.tsx` e `PRODUCT.md`.

## Do's and Don'ts

### Do:

- **Do** usar os pares semânticos completos de cada tema. Fonte: `context.tsx`.
- **Do** manter Mani central e Salvos em Perfil no celular, com lateral equivalente no desktop. Fonte: `Navigation.tsx` e `PRODUCT.md`.
- **Do** preservar proporção dos assets oficiais e alternativa estática para movimento. A assinatura textual proposta “Cuidado que cria raízes.” já é aplicada por `AssinaturaMarca`; mantê-la identificada como proposta enquanto estiver em avaliação. Fontes: `Brand.tsx`, `Mascote.web.tsx` e `PRODUCT.md`.

### Don't:

- **Don't** substituir os assets Colheita por uma identidade provisória. Fonte: `PRODUCT.md`, Brand Commitments, e `Brand.tsx`.
- **Don't** promover medidas isoladas do logo, mascote ou mensagem flutuante a uma escala global. Fonte: propriedades locais em `Brand.tsx`, `Mascote.web.tsx` e `Navigation.tsx`.
- **Don't** tratar estados de hover, foco ou erro ausentes como padrões já implementados. Fonte: `ui.tsx`.
- **Don't** converter o guia em chat flutuante ou sobrepor o acesso à navegação. Fonte: `GuiaScreens.tsx` e decisão do mantenedor em `PRODUCT.md`.

Não canonizados: dimensões isoladas de assets e posicionamento da mensagem, ausência de foco customizado. Ícones vêm da biblioteca Ionicons, com significados familiares. São detalhes locais ou limitações da implementação; não regras para novas superfícies.
