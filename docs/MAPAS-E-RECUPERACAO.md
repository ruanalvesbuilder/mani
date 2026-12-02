# Mapas: recuperação e limites

A ficha mantém endereço, telefone cadastrado e ação de rota mesmo quando o mapa incorporado não aparece. O botão **Tentar carregar mapa novamente** inicia uma nova tentativa sem sair da ficha. O cadastro não confirma atendimento ou estoque.

Na web, o aviso de falta de conexão acompanha `navigator.onLine`: é uma indicação do navegador, não uma sondagem do provedor. O mapa volta a ser solicitado quando a conexão é sinalizada. Após 12 segundos sem evento de carregamento, mostramos uma mensagem de espera; carregamento adiado pelo navegador também pode provocar esse estado.

O evento `load` de um iframe não comprova que o mapa funcionou. Navegadores podem dispará-lo mesmo com falha e não emitir `error`, conforme a [documentação do elemento iframe](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#error_and_load_event_behavior). Por isso a interface mantém uma alternativa textual e nunca declara sucesso do provedor. Não inspecionamos o conteúdo de mapas de outra origem.

No adaptador nativo, erros de transporte e respostas HTTP recebidas pelo WebView oferecem nova tentativa. A exportação Android verifica o empacotamento; recuperação, áudio e uso real em aparelho físico continuam pendentes.

## Evidências

Testes em Chromium nos tamanhos de celular e computador cobrem perda de conexão, ficha recarregada pelo cache, conservação de endereço/contato e reconexão. Outro cenário controla uma resposta externa demorada, solicita nova tentativa e devolve HTTP 503: a Mani continua oferecendo endereço e rota sem afirmar que o mapa carregou corretamente. Os testes não fazem ligações nem certificam os mapas dos provedores.

![Ficha sem mapa no celular](imagens/mapa-offline-celular.png)

![Ficha sem mapa no computador](imagens/mapa-offline-desktop.png)

## Datas das fontes

O Perfil encaminha para **Datas e cobertura de cada fonte**. O identificador do catálogo local reúne elenco de medicamentos e referências de soro; não representa uma data única de atualização da rede nacional, das notícias ou das demais publicações. Cada fonte mantém seus metadados próprios.
