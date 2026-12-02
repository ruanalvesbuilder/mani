# Web em Docker e preparação para VPS

A Mani web pode ser construída e servida em contêiner. Isso não gera APK/AAB, não hospeda a Mula e não configura automaticamente domínio ou HTTPS de uma VPS.

## Executar

Na raiz do repositório, com Docker Engine e Compose disponíveis:

```sh
docker compose build
docker compose up -d --wait
```

Abra `http://127.0.0.1:8080`. A porta é publicada somente no loopback do host. Se estiver ocupada, defina `MANI_PORTA=18080` antes de subir. Em PowerShell:

```powershell
$env:MANI_PORTA='18080'
docker compose up -d --wait
```

Não pare serviços de outros projetos para liberar uma porta. Nesta conferência local foi usada a porta 18080.

## O que vai para a imagem

Build em Node 24 Alpine com `npm ci` e exportação Expo; execução somente dos arquivos estáticos em Caddy. As duas imagens-base estão fixadas por digest no Dockerfile. A imagem final não recebe o código Node, node_modules, .git, .env ou os arquivos brutos de pesquisa. A lista de inclusão do contexto está em `.dockerignore`.

O contêiner executa com UID/GID 10001, sistema de arquivos somente leitura, diretório temporário limitado, capacidades removidas e `no-new-privileges`. Não mantém banco, conta, chaves, certificados ou dados pessoais. `/healthz` verifica o servidor estático; não é um indicador de atendimento em saúde.

Rotas conhecidas do aplicativo recebem index.html; um asset ou API inexistente recebe 404. Métodos diferentes de GET/HEAD recebem 405. Cabeçalhos de segurança também acompanham respostas de erro. Arquivos com hash recebem cache imutável; HTML, service worker e dados estáveis exigem revalidação. `_headers`, `_redirects` e caminhos ocultos não são servidos.

## Conferir

```sh
node scripts/verificar_container.mjs
```

Esse verificador aceita somente loopback e confere respostas HTTP, cache, avisos, dados, UID e restrições do contêiner. Para outra porta, defina `MANI_TEST_URL=http://127.0.0.1:18080`. A regressão Playwright pode usar a mesma variável:

```powershell
$env:MANI_TEST_URL='http://127.0.0.1:18080'
node scripts/verificar_container.mjs
npm run test:e2e
```

Sem a variável, Playwright usa a prévia local na porta 4173. A CI Linux constrói e inicia o contêiner, verifica HTTP e executa a regressão contra ele; a configuração normal de build permanece testada.

## VPS, HTTPS e atualização

É necessário escolher o servidor/domínio e configurar um proxy HTTPS na frente do loopback. Nesse proxy, aplicar TLS válido e HSTS após validar o domínio. O Caddy interno escuta HTTP, sem administração remota e sem HTTPS automático; não exponha diretamente a porta do contêiner à internet. Geolocalização/PWA em produção exigem contexto seguro.

Uma implantação deve construir uma revisão exata, registrar sua imagem e saúde, testar o domínio externamente e manter a imagem anterior para rollback. O argumento `MANI_REVISAO` identifica a revisão na etiqueta da imagem; definir o argumento não altera o conteúdo do checkout. Na VPS, construir a partir do commit escolhido, nunca apenas atribuir seu nome a outro conteúdo.

O atualizador diário do GitHub modifica os dados no repositório. A imagem e a prévia só recebem esses dados após nova construção/publicação. Não há atualização automática da VPS nem deploy por credenciais nesta entrega. Também não há sincronização garantida no aparelho fechado ou offline.

## Operação e licenças

Manter Docker/host, imagens-base e dependências atualizados; alterações de digest exigem rebuild e regressão. O audit npm não certifica ausência de vulnerabilidades na imagem Caddy/Alpine ou no host. Logs de acesso HTTP não foram habilitados; o proxy externo tem sua própria política de logs e retenção.

O código próprio segue AGPL-3.0-only. Caddy, Node, Alpine e seus componentes conservam licenças próprias; não são reclassificados pela licença raiz. Atribuições do aplicativo são incluídas na exportação. Antes de redistribuir imagens, conferir também os avisos/componentes das bases oficiais, além das lacunas já registradas no projeto.

Referências: [servidor de arquivos Caddy](https://caddyserver.com/docs/caddyfile/directives/file_server), [imagem oficial Caddy](https://hub.docker.com/_/caddy) e [imagem oficial Node](https://hub.docker.com/_/node). Não houve implantação externa em VPS nesta rodada.
