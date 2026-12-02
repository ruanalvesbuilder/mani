# Conversa, offline e novas fontes

Solicitação do mantenedor em 02/12/2026: apresentar a missão no Perfil, melhorar a fluidez da Mani, comparar painel/caixa e ampliar a centralização de informação pública de saúde.

## Entrega atual

**Perfil → Sobre a Mani** explica propósito, história, serviços, fontes, missão e limites offline. **Perfil → Comparar jeitos de conversar** permite experimentar painel lateral e caixa recolhível. São prévias funcionais para escolha, sem substituir automaticamente a navegação principal. As duas usam a mesma conversa; recolher, retomar ou voltar à aba Mani preserva a sessão. Limpar conversa e recarregar o aplicativo apagam o contexto.

O guia mantém até 20 mensagens em memória. Uma região válida da resposta anterior pode orientar a pergunta seguinte: “Cuiabá MT” → “e vacina?”. Uma cidade nova e ambígua não herda silenciosamente a anterior. Emergência continua prioritária. Não há histórico enviado a modelo ou gravado no armazenamento por essa função.

| Painel no computador | Caixa recolhível no computador |
| --- | --- |
| ![Painel lateral](imagens/chat-painel-desktop.png) | ![Caixa recolhível](imagens/chat-caixa-desktop.png) |

| Painel no celular | Caixa no celular |
| --- | --- |
| ![Tela dedicada no celular](imagens/chat-painel-celular.png) | ![Caixa no celular](imagens/chat-caixa-celular.png) |

![Página Sobre a Mani no celular](imagens/sobre-celular.png)

## O que significa offline

A interface web precisa ser aberta inicialmente com conexão. Consultar/baixar uma UF prepara seu pacote regional com versão, tamanho, data e hash; não é necessário baixar todo o Brasil para consultar uma região. Cache depende do espaço e das políticas do navegador. Mapas, rotas externas, novas notícias e primeiro download precisam de internet. A base nativa acompanha a versão instalada; homologação física continua pendente.

O atualizador GitHub já tem rotina diária. Ele confere e atualiza os arquivos do repositório; **não publica automaticamente a prévia ou uma VPS**. A exportação é um snapshot. Operação automática completa exige destino de implantação, credenciais de servidor, verificação da versão publicada e rollback. Sem internet ou com o aplicativo fechado, não há garantia de download diário no dispositivo.

A [verificação de versão com conexão](VERIFICACAO-DE-VERSAO.md) foi implementada na web: checagem explícita diária com página aberta, aviso, adiamento e reabertura por ação da pessoa, preservando uma interface anterior e os pacotes regionais em falha. Isso não publica o servidor nem garante download com o app fechado. Continuam no roadmap a publicação automática no destino de hospedagem, gestão/sincronização nativa e ampliação dos pacotes salvos. Atualização de conteúdo no servidor e versão recebida no aparelho têm datas e estados separados.

## Modelo de linguagem leve: proposta

O guia atual é determinístico e offline. Para mais fluidez, avaliar um modelo pequeno **opcional no backend**, deixando regras urgentes, consulta às bases e alternativa offline locais. Isso evita exigir download de pesos e processamento pesado no celular. Não há modelo incorporado nesta entrega.

Antes de ativar: escolher provedor/modelo/licença, custo e limite de resposta; manter chaves no servidor, limitar abuso, minimizar texto enviado e explicar ao usuário. Usar somente conteúdo verificado e citações disponíveis; não gerar diagnóstico, prescrição, estoque ou suposta integração. Falha/ausência de rede deve retornar ao guia local. Um modelo totalmente local pode ser estudado separadamente, com tamanho explícito, teste de memória/bateria e licença própria.

## Fontes que podem ampliar a Mani

| Órgão ou rede | Informação a centralizar | Estado e limite |
| --- | --- | --- |
| Ministério da Saúde / CNES-DATASUS / Farmácia Popular | Estabelecimentos, acesso e elenco | Já utilizados em recortes documentados; cadastro não confirma disponibilidade |
| [Anvisa — dados abertos](https://www.gov.br/anvisa/pt-br/acessoainformacao/dadosabertos) | Registro de medicamentos e informações sanitárias públicas | Planejado; mapear recursos, atualização e termos; registro não comprova acesso gratuito |
| [Sistema Nacional de Transplantes](https://www.gov.br/saude/pt-br/composicao/saes/snt) | Orientação pública sobre doação, organização e canais | Planejado; posição individual em fila permanece no canal autenticado oficial |
| [Sangue e hemoderivados](https://www.gov.br/saude/pt-br/composicao/saes/sangue) e hemocentros | Locais, requisitos oficiais e campanhas de doação | Planejado; conferir fontes locais, horários e regras; sem afirmar estoque ou aptidão individual |
| Fiocruz | Conteúdo educativo com origem | História já referenciada; novos materiais exigem revisão e condições de reutilização |
| Secretarias estaduais e municipais | Campanhas locais, referências e horários publicados | Planejado por fonte; não supor API nacional uniforme ou parceria |

As páginas institucionais acima foram consultadas em 02/12/2026. Existência de página/dados abertos não implica API pronta, autorização para dados pessoais ou disponibilidade em tempo real. Novos conectores passam por Base → Produto → Lançamento, com procedência, testes e revisão de saúde.
