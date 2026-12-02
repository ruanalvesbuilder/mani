# Navegação da Mani

Decisão de 01/12/2026, adaptada ao prompt do mantenedor sobre a Lei de Jakob. Base única Expo + React Native + TypeScript, com React Navigation.

| Ordem | Aba | Ícone Ionicons | Conteúdo |
| --- | --- | --- | --- |
| 1 | Início | `home-outline` / `home` | Necessidades principais, Farmácia Popular, entrada de Soro, região e emergência |
| 2 | Locais | `location-outline` / `location` | Unidades cadastradas, município e localização opcional |
| 3 | Buscar | `search` com destaque | Busca de medicamentos; centro reservado à ação principal de consulta |
| 4 | Salvos | `bookmark-outline` / `bookmark` | Unidades públicas salvas no próprio dispositivo |
| 5 | Perfil | `person-outline` / `person` | Região, fontes, privacidade, aparência do sistema e sobre o projeto; sem conta obrigatória |

## Adaptação da ação central

A v1 não cria posts ou registros de saúde. Por isso, o centro usa uma lupa e o rótulo Buscar, e não um “+” que levaria a uma função inexistente. Uma futura contribuição de dados deve ser uma tarefa explícita e moderada, não uma publicação automática.

## Telas secundárias

- Ficha da unidade: dentro de Locais, Soro ou Salvos, com voltar no topo.
- Ficha do medicamento e documentos: dentro da busca.
- Soro e primeiros cuidados: entrada clara no Início; 192 permanece visível dentro do módulo e na ficha.
- Fontes, privacidade e sobre/roadmap: dentro de Perfil, sem ocupar outras abas.
- Vacinação e doações: links oficiais na página Sobre; módulos completos ainda não estão implementados.

## Pontos inesperados corrigidos

Não havia interface anterior publicada para auditar. A proposta inicial desta sessão foi ajustada:

| Proposta ou risco | Correção aplicada | Motivo |
| --- | --- | --- |
| Sobre como última aba | Perfil como última aba; Sobre fica dentro dela | Respeita o padrão solicitado e agrupa preferências |
| Busca como segunda aba, sem destaque | Buscar no centro | Prioriza a principal tarefa da Mani |
| Botão “+” sem criação no produto | Lupa central e rótulo Buscar | O símbolo comunica a função real |
| Perfil sugerindo cadastro obrigatório | Texto explícito de acesso sem conta | Saúde pública pode ser consultada sem identificação |
| Localização como condição para continuar | Campo de município sempre disponível | Permissão negada não bloqueia a consulta |
| Lista de referência sugerindo estoque | Aviso e fonte na lista e na ficha | Cadastro oficial não é confirmação de disponibilidade |
| Atualizar sugerindo sincronização inexistente | Mensagem explica releitura da base instalada | Atualização remota depende da Mula |

## Gestos e comportamento

- As cinco abas ficam fixas no rodapé das telas principais, com ícone, rótulo, estado ativo e área segura. Nas fichas, a barra também permanece visível, com a pilha de navegação e o botão de voltar no topo.
- O retorno pela borda é nativo no iOS. No Android, a navegação participa do botão/gesto Voltar do sistema; depende das configurações de gestos do aparelho. No navegador, um gesto a partir dos primeiros 24 px da borda esquerda volta à tela anterior.
- O botão Voltar e o histórico do navegador continuam disponíveis; nenhum gesto é o único caminho.
- `RefreshControl` atende as listas no Android/iOS. Na web, a disponibilidade do gesto depende do navegador; Perfil → Fontes também oferece Conferir base instalada.
- A atualização atual relê preferências e informa a versão instalada. Não há promessa de estoque ou sincronização remota.
- Os controles têm alvos de pelo menos 48 pontos e texto que acompanha a fonte do sistema.

Implementação: `apps/web/src/Navigation.tsx` (abas e pilha), `apps/web/src/ui.tsx` (listas e atualização) e `apps/web/src/screens.tsx` (fluxos). Gestos nativos e área segura ainda precisam de homologação em aparelho físico.

## Atualização de localização

Pedido automático ao entrar em Início, Locais ou Soro, uma vez por sessão. Em Locais, permissão concedida mostra primeiro os resultados até 50 km; troca de cidade e atualização de posição são alternativas abaixo da lista. Com negativa/falha, a busca manual fica em destaque. A posição é efêmera. O pedido repetido só ocorre por ação explícita. Resultado vazio por raio não sugere ausência de atendimento.
