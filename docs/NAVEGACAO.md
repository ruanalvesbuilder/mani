# Navegação da Mani

Decisão atual do mantenedor: navegação adaptada ao contexto, na mesma base Expo + React Native + TypeScript. O guia ocupa uma tela própria; não há chat de assistência sobreposto ao conteúdo.

## Celular e web abaixo de 1000px

| Ordem | Aba | Conteúdo |
| --- | --- | --- |
| 1 | Início | Necessidades, Farmácia Popular, Soro, vacinação/campanhas e emergência |
| 2 | Locais | Rede CNES/SUS das 27 UFs, farmácias e filtros por UF, município, tipo, nome/bairro |
| 3 | Mani | Símbolo oficial de mandioca central; guia automático local de serviços |
| 4 | Buscar | Princípio ativo, apresentação, documentos e caminho para farmácias participantes |
| 5 | Perfil | Salvos, região, fontes, privacidade, contatos, vacinação/campanhas e sobre |

Salvos permanece disponível em Perfil e preserva o armazenamento local. Não exige conta. As cinco abas persistem nas fichas, com retorno pelo cabeçalho.

## Web a partir de 1000px

Menu lateral de 232px substitui o rodapé, com marca/assinatura, Início, Locais, Fale com a Mani e Buscar; acessos secundários, SAMU e Perfil ficam no mesmo menu. A coluna principal cresce com limite de conteúdo de 1160px. Em telas de rede a partir de 1100px, lista e detalhe/mapa aparecem lado a lado; abaixo disso, tocar um resultado abre sua ficha. A lista mostra até 30 resultados, pedindo refinamento de filtros quando necessário.

## Guia Mani

`GuiaScreens.tsx` e `guia-domain.ts` implementam respostas determinísticas locais a palavras e cidades reconhecidas. Não há LLM, diagnóstico, prescrição ou avaliação clínica. A conversa vive apenas na sessão, com até 20 trocas em memória e ação para limpar. Não enviar CPF, receita ou dados pessoais. Situações reconhecidas como urgentes priorizam ligação ao 192 e busca de pronto atendimento, sem mandar aguardar a conversa. Soro continua rotulado como piloto MT.

O campo de mensagem fica no fluxo da própria tela, junto à área de conversa; o símbolo central abre essa tela, sem overlay flutuante. Mensagens transitórias de operação são avisos do aplicativo e não um segundo chat.

## Telas secundárias

- Rede e Farmácias: UF, município, filtros, fonte/data, ficha, telefone quando informado e rota externa. A falta de coordenadas leva ao endereço; não cria um ponto fictício.
- Soro e ficha de referência: oito unidades MT, prioridade de 192 e limite explícito de cobertura/estoque.
- Vacinação: notícias oficiais com trechos expansíveis, fonte e unidades de imunização/UBS; não confirma doses ou agenda local.
- Campanhas (`/campanhas`): mês atual selecionado automaticamente; seletor de 12 meses e retorno ao mês atual. Seleção de conscientização importada da PortosRio, com link ao calendário do Ministério da Saúde; não é agenda municipal nem lista completa de campanhas brasileiras.
- Contatos: 192, 190, 193, 199, 180, 100, 136 e 0800 722 6001 por `tel:`. Nenhum SMS, despacho ou solicitação de emergência é enviado pela Mani.
- Fontes, privacidade, sobre e salvos: reunidos em Perfil.

## Localização e atualização

Pedido automático uma vez por sessão; a posição é efêmera e não vai ao backend. Negativa/falha mantém a busca manual. A rede nacional sugere município/UF pela proximidade e aceita troca manual. Distância cadastral em linha reta não equivale a rota. Soro mostra as oito referências ordenadas, sem filtro padrão de 50km; quando nenhuma está até essa distância, avisa e oferece pronto atendimento local. Esse aviso não descreve toda a rede nacional.

Atualizar relê salvos e invalida pacotes em memória. A web tenta a versão em `/dados/rede/{UF}.json`, com fallback para o pacote incluído/cache; o nativo lê o asset empacotado. Isso não equivale à sincronização versionada pela Mula, ainda pendente. O workflow diário já atualiza arquivos validados na main do GitHub; o Site estático é um snapshot e precisa de nova publicação para receber essas alterações. Não há atualização automática da hospedagem por esse workflow.

## Gestos e acessibilidade

O retorno nativo e o botão Voltar continuam disponíveis. Na web, gesto da borda esquerda pode voltar; nunca é o único caminho. Abas têm rótulo e seleção acessíveis; campos têm rótulos visíveis. Teclado, foco, texto ampliado, leitor de tela, áreas seguras e gestos precisam de homologação no Android físico simples. Não declarar acessibilidade completa com base apenas no código.

Implementação: `Navigation.tsx`, `RedeScreens.tsx`, `GuiaScreens.tsx`, `CalendarioScreen.tsx`, `ui.tsx` e `screens.tsx` em `apps/web/src`.
