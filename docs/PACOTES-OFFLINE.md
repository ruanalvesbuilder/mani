# Pacotes regionais na web

![Gestão de pacote regional no computador](imagens/desktop-offline.png)

[Captura real no celular](imagens/celular-offline.png). Capturas do navegador, sem alegar teste em instalador nativo.

Na consulta de farmácias ou unidades, “Este estado sem internet” mostra tamanho e versão publicada (prefixo do SHA-256), versão e data do pacote salvo, e ações para baixar/atualizar/remover. Consultar o estado online também tenta salvá-lo. O sucesso da consulta não garante que o navegador permitiu o armazenamento: o painel consulta o cache separadamente.

## Integridade e recuperação

Antes de substituir a cópia salva, o cliente confere tamanho, SHA-256 e estrutura do pacote contra os metadados da versão do aplicativo. Resposta truncada, modificada, de outra UF ou indisponível não deve substituir a cópia anterior. O teste de integridade modifica um CNPJ sem mudar o tamanho do arquivo; não depende apenas da contagem de bytes.

O cache `mani-rede-pacotes-v1` é separado do cache da interface. A ativação do service worker preserva esse cache. O teste instala/ativa um novo script de service worker e então reabre a consulta sem rede. Quando a rede falha, o cliente confere a cópia salva e usa sua data; se a versão divergir da publicação instalada, o painel pede atualização. Isso não é sincronização pela Mula nem confirmação de vigência/estoque.

Remover apaga somente a entrada do estado no cache gerenciado. Os dados já exibidos podem permanecer na memória até sair/recarregar. Uma consulta online posterior pode baixar o pacote novamente. Operações de gravação e remoção por UF são serializadas para impedir que um download anterior à remoção restaure o pacote depois dela.

## Limites

- Primeiro carregamento e instalação completa do cache da interface exigem internet. O download regional sozinho não instala toda a interface.
- HTTPS/localhost e navegador com Web Crypto/CacheStorage são necessários para a gestão offline. Sem Web Crypto, a consulta online continua com o asset da versão; o painel não promete download verificado.
- Mapas, rotas e portais externos precisam de internet. Armazenamento do navegador pode ser removido pelo sistema/usuário, navegação privada ou falta de espaço.
- O primeiro lançamento desse cache separado não migra pacotes dos antigos caches da interface. Consultar ou baixar novamente com conexão antes de depender do modo offline.
- No aplicativo nativo, os pacotes continuam incluídos na versão instalada. A tela identifica essa condição; download/remoção independentes e atualização pela Mula seguem pendentes. Exportação Android não comprova uso em aparelho físico.

## Evidências

Testes em navegador móvel e desktop verificam download automático, troca de service worker, recarga sem conexão, falha de atualização com preservação byte a byte, remoção e ausência de dados após nova recarga offline. Em contexto sem service worker, uma resposta alterada com mesmo tamanho é rejeitada, preservando os bytes originais; outro teste simula ausência de Web Crypto e mantém a consulta online. As respostas simuladas são usadas apenas nos testes, não como dados do produto.

A meta 23 permanece parcial para homologação prática, variações de navegador/espaço, migração e gestão nativa. A data das bases e os limites de cobertura continuam aparecendo nas fichas.
