# Mani — produto

<!-- impeccable:product-schema 1 -->

## Platform
adaptive

## Stack
Expo (React Native) + TypeScript; dados públicos preparados em Python; SQLite offline; backend na Mula sem Cabeça.

## Users
População em geral, com foco em uso simples no celular. Rede geral e farmácias nas 27 UFs; piloto de referências de soro em Mato Grosso. Inclui pessoas em áreas rurais e com conexão limitada.

## Product Purpose
Reunir serviços públicos de saúde em um único aplicativo: descobrir o serviço, entender acesso e documentos e localizar a fonte oficial. O usuário confirmou essa visão em 01/12/2026.

## Operating Context
Consulta no celular, inclusive sem internet após carregar a base. Não pressupor conta gov.br ou integração autorizada para consultar dados pessoais.

## Capabilities and Constraints
Escopo ampliado explicitamente pelo mantenedor em 01/12/2026: Soro e Remédio, rede nacional CNES/SUS e farmácias participantes, guia automático local, vacinação/campanhas e contatos. Sangue, órgãos, integrações pessoais e direitos completos seguem no roadmap. O guia é determinístico, sem LLM, diagnóstico ou tratamento, em tela própria sem overlay de chat; conversa apenas na sessão. Fonte oficial e data em toda informação. Nunca afirmar estoque em tempo real a partir de uma lista. Dados pessoais de saúde não são armazenados. Telas podem ser desenvolvidas agora, conforme autorização do usuário, mas ciclos só encerram com validação prática.

## Brand Commitments
Mani, folclore brasileiro, consulta gratuita, português simples. Licença MIT; repositório privado até lançamento. Kit Colheita aprovado: ameixa #34283F, terracota #B95335, folha #607F69 e papel #FAF5EA; versões claras/escura da marca, tipografia Rubik e mascote originais. Contraste dos controles deve adaptar os tons sem redesenhar os arquivos da marca. Assinatura proposta e aplicada para avaliação: “Cuidado que cria raízes.” Mobile: Início, Locais, Mani, Buscar, Perfil; Salvos em Perfil. Web desktop: menu lateral a partir de 1000px.

## Evidence on Hand
README.md, documentos dos módulos e contrato em docs/DADOS.md. Importados 41 itens reais do elenco Farmácia Popular de 31/08/2026 e um recorte de 8 unidades de soro de MT em 7 municípios. PDFs oficiais preservados com SHA-256 em data/fontes. As oito unidades foram cruzadas pelo código CNES com coordenadas cadastrais oficiais. Rede nacional importada: 27.538 farmácias, 51.629 unidades CNES/SUS nas 27 UFs e 9.475 farmácias com coordenadas cruzadas. Sem validação de campo, estoque atual, marcas Anvisa ou RENAME. RSS oficial de vacinação e 32 campanhas de conscientização nos 12 meses importadas da PortosRio, com fonte e limites. Workflow diário ativo na main às 06:00 Cuiabá, com primeira execução bem-sucedida; atualiza o GitHub. A prévia estática é snapshot, sem atualização automática por commits; publicação ainda pendente. CI push/PR main adicionada, ainda em verificação. Identidade oficial fornecida em Mani_Kit_Colheita.zip, preservada em apps/web/assets/brand e aprovada em 01/12/2026.

## Product Principles

Revisão do refinamento de controles e chat em 02/12/2026: **ship**, após confirmar seleção/baseline do dock, densidade em 360×740, sugestões em 393×852 e documentação. Parecer limitado às telas renderizadas e verificações registradas; homologação física e conteúdo clínico permanecem nos critérios de lançamento.
- Acesso simples antes de cadastro.
- Proveniência e atualização visíveis.
- Funcionar em conexão limitada.
- Encaminhar ao serviço oficial quando não houver integração autorizada.

## Accessibility & Inclusion
Botões grandes, texto legível, leitura por tecnologia assistiva e uso sem conceder localização.

## Localização
Solicitar a permissão automaticamente ao entrar em Início, Locais ou Soro, uma vez por sessão. Na rede nacional, sugerir município/UF e ordenar registros com coordenadas pela posição recebida. No módulo Soro, mostrar as oito referências MT ordenadas pela distância, sem filtro padrão de 50 km. Quando não houver referência até 50 km, avisar e oferecer pronto atendimento local, sem recomendar deslocamento distante. Distinguir ausência na base de ausência de atendimento. Oferecer município sem permissão. Não persistir a posição nem enviá-la ao backend.

## Voz e estado da candidata

[Voz da Mani](docs/VOZ-DA-MANI.md): personagem acolhedora, direta e adulta, com história inspirada na lenda da origem da mandioca e referência Fiocruz. `apps/web/src/voz.ts` concentra acolhimento, história e fonte; guia local inclui saudações e história sem diagnóstico, tratamento ou autoridade cultural sobre todos os povos indígenas.

A [candidata técnica](docs/CANDIDATA.md) mantém os ciclos abertos. Evidência atual da entrega: tipagem e 8 testes TS, 14 Python e 22 E2E aprovados; revisão visual independente ship; web e bundle Android exportados. Isso não substitui validação clínica, aparelho físico, acessibilidade, assinatura Android, backend ou parceria autorizada. Prévia configurada como privada do proprietário e ainda não publicada; acesso público futuro depende da decisão e conclusão do lançamento.

## Refinamento visual em validação

Por solicitação do usuário, a interface atual usa relevo físico e pressão compartilhados (`apps/web/src/efeitos.ts`), com alternativa neutra para redução de movimento. O dock mobile fica no fluxo normal com cinco áreas e rótulos alinhados; Mani usa símbolo oficial colorido sobre ameixa quando inativa e mono-branco sobre terracota quando selecionada. Não substituir pelo ícone de silhueta rejeitado.

O guia mantém cabeçalho com 192, quatro sugestões de altura igual por linha e compositor no fluxo acima do dock. Acolhimento atual em `voz.ts`: “Me conte o que você precisa. Vamos encontrar seu próximo passo.” Na home compacta, o atalho duplicado de contatos é omitido para preservar remédios/farmácias na primeira vista; Perfil e 192 permanecem disponíveis. Fonte das decisões implementadas: `Navigation.tsx`, `GuiaScreens.tsx`, `screens.tsx` e `ui.tsx`; detalhes visuais em DESIGN.md.

Este refinamento ainda aguarda confirmação das recapturas e novo parecer visual. A revisão anterior ship pertence à candidata anterior; não deve ser atribuída a esta versão antes da conclusão. Dados, limites clínicos, offline e critérios dos ciclos não são encerrados por essa revisão visual.
