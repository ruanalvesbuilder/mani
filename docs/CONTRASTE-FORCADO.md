# Contraste forçado na web

A exportação web respeita a paleta que o navegador informa por `forced-colors: active`. Esse modo é diferente do ajuste **Mais contraste**, oferecido no Perfil: o primeiro vem do ambiente; o segundo reforça a paleta da Mani.

A revisão encontrou uma indicação de seleção dependente do fundo da aba e controles Switch da biblioteca com cores fixas. A folha `apps/web/styles/contraste.css`, incorporada pelo preparador web, passa a fornecer:

- Contorno de seleção de 2 px na aba ativa, usando `Highlight` do sistema.
- Contorno de foco de 3 px em campos, botões e abas.
- Bordas nos botões e retirada de filtros/sombras que podem prejudicar sua leitura nesse modo.
- Exibição do checkbox HTML que já opera o Switch web, mantendo rótulo e estado acessíveis; trilho/indicador de cores fixas ficam ocultos apenas nesse modo.

Não desativamos globalmente o contraste forçado para preservar cores da marca. O comportamento é condicionado à preferência do ambiente; aparência normal e controles nativos Android/iOS não recebem essa folha.

## Evidência e limites

Quatro cenários Chromium emulam contraste forçado: claro/escuro × dimensões de celular/computador. Verificam a media query, contorno da aba, controle de leitura exposto com ajuste automático de cores, foco por Tab no campo, busca, abertura por Enter e marcação do checklist por espaço. Os testes de seleção falharam antes da correção.

![Perfil em contraste forçado claro no celular](imagens/contraste-forcado-celular.png)

![Perfil em contraste forçado escuro no computador](imagens/contraste-forcado-desktop.png)

É emulação do recurso no navegador automatizado. Não comprova funcionamento de todo o aplicativo com todos os temas de contraste do Windows, outros navegadores, leitores de tela ou aparelhos móveis. Também não certifica a aparência de mapas de terceiros ou uma conformidade WCAG completa. As validações práticas e assistivas continuam no roadmap.

Referência de comportamento e cores de sistema: [documentação de forced-colors no MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors).
