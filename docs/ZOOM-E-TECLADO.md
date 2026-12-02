# Zoom real e checklist por teclado

O checklist **Antes de sair** usa um checkbox HTML na web. O foco por Tab, a barra de espaço para marcar/desmarcar e o clique no texto usam o comportamento do navegador. O controle de React Native continua responsável pela interação nativa. A marcação continua apenas na sessão da ficha.

A revisão encontrou uma falha que os testes anteriores de clique não cobriam: o `Pressable` web com papel de checkbox recebia foco, mas não alternava pela barra de espaço. O novo teste falhou antes da correção e passou depois dela.

## Como o zoom foi conferido

`tests/e2e/zoom.spec.ts` abre um perfil temporário separado do Chromium. Uma extensão exclusiva dos testes aplica `chrome.tabs.setZoom` e lê `getZoom`, conforme a [API oficial do Chrome](https://developer.chrome.com/docs/extensions/reference/api/tabs#method-setZoom). Ela não integra o build nem acessa o navegador do usuário.

Partindo de uma janela de 1280 × 960, os testes verificam zoom 200% (640 pixels CSS de largura) e 400% (320 pixels CSS). Não usamos somente redimensionamento de viewport, zoom CSS ou escala de captura para simular esse resultado.

Em ambos os casos: alcançar busca por Tab, digitar losartana, abrir resultado por Enter, alcançar o checklist por Tab, marcar/desmarcar com espaço e marcar pelo texto. Conferimos ausência de rolagem horizontal do documento, área do rótulo de pelo menos 48 pixels CSS e checkbox visível acima do dock. O conteúdo continua rolável na área reduzida; a captura não pretende mostrar a ficha inteira de uma vez.

![Checklist com zoom real de 200%](imagens/zoom-real-200.png)

![Checklist com zoom real de 400%](imagens/zoom-real-400.png)

## Alcance e próximos testes

São dois cenários de navegador desktop. Eles são omitidos na configuração que emula celular, pois zoom de página não substitui ampliação do sistema móvel. Também não certificam todos os fluxos, navegadores, leitores de tela ou conformidade WCAG. Permanecem pendentes tamanhos extremos do sistema, contraste forçado, Android físico e TalkBack/VoiceOver. A meta 10 e o Ciclo 2 continuam abertos.
