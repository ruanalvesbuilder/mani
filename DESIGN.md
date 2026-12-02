---
name: Mani Colheita
description: Sinalização acolhedora para encontrar serviços públicos de saúde.
colors:
  ameixa: "#34283F"
  terracota-selecao: "#B95335"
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
- Controles arredondados, camadas tonais e relevo físico compartilhado.
- Navegação lateral no desktop, cinco abas mobile e movimento com alternativa estática.

## Colors

A paleta operacional está em `apps/web/src/context.tsx`; os tokens acima registram os valores efetivamente definidos ali.

### Primary

- **Ameixa:** texto e ação principal no claro; superfície e texto sobre ação no escuro.
- **Terracota clara de ação:** `escuro-primario` substitui o primário no escuro para preservar leitura.

### Secondary

- **Verde suave:** preenchimento tonal de controles e seleção no claro; no escuro esse papel usa `escuro-suave`.
- **Pêssego:** `destaque` é compartilhado pelos temas. Terracota aparece também na seleção central de Mani (`terracota-selecao`), com símbolo oficial mono-branco. Folha mantém seus usos nos assets aprovados. Fonte: `Navigation.tsx`, `AbaDoDock`.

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

Não há escala modular nem fallback tipográfico explícito definidos no código observado. As abas usam rótulos compactos (13px, linha 17px), Bold na seleção e na central Mani, Regular nas demais; todos compartilham a mesma linha de base sob uma área de ícone de 60px. Fonte: `Navigation.tsx`, `BarraInferior`.

## Layout

O conteúdo rola com margens laterais (20px), respiro vertical (24px) e distância principal entre blocos (24px). O limite central é 920px e cresce para 1160px a partir de 1000px. Na web nessa largura, a lateral (232px) substitui o rodapé; no celular, cinco áreas iguais respeitam a área segura inferior. A rede apresenta lista e detalhe/mapa lado a lado a partir de 1100px, com detalhe de 420px e intervalo de 28px; abaixo disso abre a ficha. O guia usa coluna própria até 880px. O dock mobile ocupa o fluxo normal, com margens laterais e superiores de 12px, área segura inferior mínima de 12px e superfície central até 680px. A home compacta (largura menor que 700px e altura menor que 800px) omite somente o atalho duplicado de contatos; Perfil e 192 continuam disponíveis, preservando remédios/farmácias na primeira vista em 360×740. Essa condição pertence à home, não é breakpoint global de navegação. Fontes: `ui.tsx`, `Pagina`; `Navigation.tsx`, `MenuLateral` e `BarraInferior`; `RedeScreens.tsx`; `GuiaScreens.tsx`.

**The Cinco Abas Rule.** Preservar Início, Locais, Mani, Buscar e Perfil no celular, com o símbolo oficial de mandioca central; Salvos pertence a Perfil. Na web a partir de 1000px, usar a lateral. A navegação permanece nas fichas. Fonte: `Navigation.tsx`, `screens.tsx` e decisão atual do mantenedor registrada em `PRODUCT.md`.

## Elevation & Depth

A base combina tons e divisórias com relevo físico reutilizado em dock, atalhos, sugestões, respostas e compositor. `apps/web/src/efeitos.ts` define dois níveis; o cabeçalho nativo de navegação ainda remove sua sombra padrão. A mudança não estabelece sombra em todo recipiente.

- **Relevo padrão web:** deslocamento vertical (5px), blur (16px), mais contato (0 1px 2px); cor ameixa translúcida no claro e preta no escuro.
- **Relevo forte web:** deslocamento vertical (10px), blur (24px), mais contato (0 1px 2px), nos mesmos pares de tema.
- **Nativo:** `shadowColor` escura, deslocamento vertical (3/7px), raio (9/15px), opacidade por tema e `elevation` (3/7). Valores completos estão no sidecar, derivados de `efeitos.ts`.

**The Relevo com Pressão Rule.** Nos controles que usam `usePressao`, pressionar reduz escala para 0,965 e desloca 2px para baixo em 90ms; soltar retorna em 180ms com saída cúbica. Redução de movimento mantém transformações neutras. Fonte: `efeitos.ts`, com usos em `Navigation.tsx`, `ui.tsx` e `GuiaScreens.tsx`.

## Shapes

Controles e pequenos suportes de ícones compartilham cantos suaves (`controle`); recipientes de estado e mensagens do guia usam `recipiente`. Campos e divisórias usam traço fino (1px). O dock usa raio próprio de 28px e o compositor 24px; esses recipientes têm função específica. O símbolo oficial de mandioca central (40px) tem suporte circular (60px, raio 30px), ameixa inativo e terracota selecionado; os filtros de tipo usam cápsulas com raio 24px. Essas medidas têm função específica, não substituem os raios gerais. Fontes: estilos em `ui.tsx` e `Navigation.tsx`.

## Components

### Buttons

Botões amplos e diretos: altura mínima (50px), ícone opcional e rótulo central. Variantes primária, tonal e perigo seguem os pares semânticos do tema. Pressionado reduz opacidade (0,75); desabilitado reduz para (0,5) e bloqueia ação. Não há hover ou foco customizados definidos nesses componentes. Fonte: `ui.tsx`, `Botao`.

### Cards / Containers

O recipiente de estado vazio usa superfície, raio `recipiente`, preenchimento `pagina` e espaçamento `grupo`. Linhas de escolha usam divisória inferior, ícone em suporte tonal (48px) e mudança tonal ao pressionar; não são cartões elevados. Fonte: `ui.tsx`, `Vazio` e `Linha`.

### Inputs / Fields

Rótulo visível acima, ícone de busca, fundo de superfície e borda de linha. Campo interno com altura mínima (54px), corpo (17px) e placeholder secundário; sem estados de erro ou foco customizados nesse arquivo. Fonte: `ui.tsx`, `Campo`.

### Navigation

No celular, o dock é uma superfície elevada e arredondada no fluxo normal, sem sobrepor o conteúdo ou o compositor. Tem limite de 680px, preenchimento horizontal de 6px/vertical de 8px, cinco áreas equivalentes e espaço de ícones com altura de 60px para alinhar rótulos. Mani central fica ameixa inativa com asset fundo-escuro colorido; selecionada fica terracota com asset oficial mono-branco. As demais abas usam seleção tonal e ícone preenchido. O menu lateral escolhe símbolo conforme tema e permanece na web a partir de 1000px. Fonte: `Navigation.tsx`, `AbaDoDock`, `BarraInferior` e `SimboloMani`.

### Filtros, atalhos e guia

Filtros de tipo usam cápsulas: primário/branco selecionados, suave/texto nos demais, com altura mínima (48px). Fonte: `RedeScreens.tsx`, `EscolherTipo`.

Atalhos de serviço usam superfície elevada, preenchimento de 20px, altura mínima de 156px e alturas iguais na linha; o suporte de ícone primário tem 48px e relevo. Pressão usa a regra compartilhada de `efeitos.ts`, sem movimento quando reduzido. Fonte: `ui.tsx`, `AtalhoServico`.

O guia é tela própria: cabeçalho fora da rolagem com 192, hero com mascote de 72px no mobile/128px no desktop e boas-vindas em Rubik `title` (36px). Quatro sugestões têm altura igual na linha, com mínimo de 108px. Acolhimento atual: “Me conte o que você precisa. Vamos encontrar seu próximo passo.” Fonte: `GuiaScreens.tsx` e `voz.ts`.

Mensagens da pessoa usam primário/branco; respostas usam superfície com relevo, e urgência usa perigo-fundo/perigo. O compositor até 880px usa superfície com raio de 24px, relevo forte e envio circular de 48px; permanece no fluxo da tela acima do dock, sem overlay. Não expõe a conversa fora da sessão. Fonte: `GuiaScreens.tsx`.

### Marca e mascote

O símbolo de navegação vem de `assets/brand/marca/fundo-claro/simbolo.png`, `fundo-escuro/simbolo.png` ou `mono-branca/simbolo.png` no estado central selecionado, conforme `SimboloMani` em `Navigation.tsx`. A silhueta da mascote foi rejeitada pelo usuário como ícone de navegação; não é regra de marca para novos menus. O mascote e o loader continuam com seus papéis próprios.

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

Estado do refinamento atual: revisão independente solicitou correções de seleção/linha de base, densidade da home, igualdade/visibilidade das sugestões e documentação. As correções e recapturas estão em confirmação; ainda não há novo parecer ship. O ship da candidata anterior não aprova automaticamente esta alteração.

Não canonizados: dimensões isoladas de assets e posicionamento da mensagem, ausência de foco customizado. Ícones vêm da biblioteca Ionicons, com significados familiares. São detalhes locais ou limitações da implementação; não regras para novas superfícies.

## Refinamento solicitado pelo mantenedor em 02/12/2026

O mantenedor forneceu referências de superfícies de vidro para botões e cabeçalho. O acabamento em superficies.css preserva Colheita, usa brilho interno, bordas suaves, profundidade e fundos translúcidos na navegação. Leitura reforçada e cores forçadas usam as alternativas sólidas; movimento reduzido desliga transições. A comparação /comparar-chat, explicitamente solicitada, experimenta painel/caixa na mesma sessão e não altera o guia principal. Capturas e testes estão em docs/CONVERSA-OFFLINE-E-FONTES.md. Conferência visual local e funcional não é um novo parecer independente de acessibilidade.
