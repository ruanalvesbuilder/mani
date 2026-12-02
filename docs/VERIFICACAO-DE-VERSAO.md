# Verificação de versão com conexão

A web procura uma nova versão publicada enquanto a página está aberta e conectada. Isso é diferente da rotina diária que importa fontes para o GitHub e da data de atualização de cada fonte. Se o servidor não recebeu um novo build, não há versão nova a receber.

## Como funciona

O registro do service worker usa `updateViaCache: none`. A rotina explícita verifica ao preparar a página, voltar à conexão/visibilidade e em intervalos de 15 minutos, respeitando 24 horas desde a última verificação bem-sucedida. O navegador pode fazer suas próprias verificações, independentemente dessa rotina. O botão **Procurar nova versão do aplicativo**, em Fontes, permite pedir uma checagem fora desse intervalo.

Somente a data técnica é guardada na chave local `mani.verificacao-versao`; não há busca, conversa ou localização nesse marcador. Se o armazenamento estiver bloqueado, o limite vale na sessão, sem persistir entre aberturas. Datas futuras/inválidas não impedem novas verificações. Falha não grava uma data de sucesso.

O marcador é lido ao abrir a página; múltiplas abas e o próprio navegador podem fazer verificações independentes. Não é um limite global de requisições. Para reproduzir os testes da rotina e do ciclo de instalação:

```sh
node --test tests/atualizacao-web.test.mjs
npm run build
npx playwright test tests/e2e/atualizacao.spec.ts
```

Uma nova cópia da interface é preparada no cache e o worker pode assumir o controle sem recarregar a página corrente. O aviso **Nova versão disponível neste navegador** oferece reabrir ou adiar. A conversa não é apagada automaticamente. Reabrir reinicia a sessão e suas marcações temporárias; salvos, preferências e pacotes regionais usam armazenamentos separados. Depois de adiar, é possível reabrir em Fontes.

O aviso tem botão de fechar, altura limitada e conteúdo rolável para não impedir acesso ao dock em janela curta. Versões já abertas antes da introdução desse recurso podem precisar de uma primeira recarga para receber a interface nova.

## Cache e recuperação

- A instalação prepara os arquivos antes de ativar a nova cópia.
- Se a instalação falhar, um cache novo incompleto é removido; um cache que já existia não é apagado por essa falha.
- A ativação conserva o cache atual e uma versão anterior da interface. Assets de uma página ainda aberta podem ser encontrados nesse cache anterior.
- Pacotes regionais têm namespace separado e não são removidos pela limpeza das versões da interface.
- O navegador ainda pode liberar espaço. A retenção de uma versão anterior não garante manter páginas abertas durante um número ilimitado de publicações; pode ser necessário reabrir uma página muito antiga.

Não há promessa de download com o aplicativo fechado ou sem internet. O serviço não confirma estoque, atendimento ou atualização de todas as fontes; ele verifica o código/arquivos publicados da aplicação. O Android/iOS nativo continua dependendo da versão instalada e de sua distribuição, com validação física pendente.

## Evidências

Cinco testes Node simulam a rotina: intervalo de 24 horas, falha sem marcar sucesso, tentativa offline sem requisição, armazenamento bloqueado, data futura e recuperação de registro existente. Os casos relacionados compartilham cenários.

Quatro testes Chromium, em dimensões de celular/computador, usam um servidor isolado em loopback com o build real e duas revisões controladas do worker. Confirmam aviso sem apagar conversa, adiamento, reabertura explícita, preservação da preferência de leitura, pacote MT offline e acesso a um asset exclusivo da versão anterior depois que ele deixa de ser publicado no servidor. Um cenário de resposta 503 na instalação confirma preservação da consulta offline anterior e remoção do cache novo incompleto.

O teste também reduz a janela a 320 × 240 para conferir dock e botão de adiar. Isso é reflow; não substitui todos os cenários de zoom real ou leitores de tela. O servidor de teste muda o worker/cache de forma controlada; não constitui teste de uma implantação externa em VPS, Safari ou aparelho físico.

![Aviso no celular com leitura reforçada](imagens/nova-versao-celular.png)

![Aviso no computador](imagens/nova-versao-desktop.png)

Referências: [ServiceWorkerRegistration.update](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/update) e [Cache.addAll](https://developer.mozilla.org/en-US/docs/Web/API/Cache/addAll).
