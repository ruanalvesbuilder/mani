# Preferências de leitura

![Preferências ligadas no computador](imagens/preferencias-leitura.png)

[Captura de ficha em 320 px com texto ampliado e contraste escuro](imagens/leitura-ampliada-celular.png). Capturas de navegador; homologação física ainda pendente.

No Perfil, “Letra grande” amplia em 25% os tamanhos configurados de textos, campos e rótulos de navegação. “Mais contraste” reforça texto e contornos nos temas claro e escuro, mantendo a identidade Colheita. O tamanho de texto do sistema não é desabilitado. Logos se adaptam ao espaço da assinatura; mapas e interfaces externas têm configurações próprias.

As preferências são opcionais e começam desligadas. Na web ficam na chave local `mani.leitura`; no nativo, na linha `leitura` da tabela SQLite de preferências. Só dois booleanos são aceitos. Nenhuma busca, conversa, localização ou medicamento é incluído nessa gravação. Salvos usam outra chave/linha.

Mudanças aplicam-se imediatamente e as gravações são serializadas para preservar duas alterações rápidas. Se não for possível guardar, o ajuste continua na sessão e a interface explica a falha. Na próxima abertura valerá o que estiver efetivamente salvo. Configuração ausente ou inválida não fornece cores/tamanhos arbitrários: são usados os valores padrão.

## Adaptações de layout

O menu lateral pode rolar em janela baixa. O dock compacto oferece mais largura aos rótulos no modo ampliado. Campos e áreas de texto crescem/rolam, em vez de perder o conteúdo. Mensagens do aplicativo passam a ocupar espaço no fluxo acima do dock, com botão de fechar, sem cobrir a navegação. Os controles de preferência têm área de toque ampliada e indicação de foco na web; o componente visual nativo é preservado.

## Evidências

- Regra de preferências aceita somente booleanos e descarta valores/campos inesperados.
- Teste de paletas calcula contraste de 32 pares textuais essenciais nos quatro estados de tema/contraste, todos com razão mínima de 4,5:1. Dois pares de contorno no modo reforçado têm razão mínima de 3:1. Isso cobre tokens definidos, não cada pixel/estado da aplicação.
- Navegador móvel e desktop: ativar/desativar, persistência conjunta após recarga, falha de gravação com uso na sessão e área de toque de pelo menos 44 px nos controles testados.
- Em 320 px: busca, palavra longa no título, checklist, limites dos rótulos do dock e campo de conversa ampliado permanecem operáveis. Em janela de 1200 × 600, o Perfil é alcançável no menu lateral com o ajuste ligado.

## Homologação ainda necessária

Testes não certificam conformidade WCAG. A rodada posterior conferiu [zoom real de 200% e 400% no Chromium](ZOOM-E-TECLADO.md) no percurso de busca e checklist. Faltam os demais fluxos com zoom, tamanhos extremos do sistema, demais navegadores, contraste forçado do sistema e uso em aparelhos reais com TalkBack/VoiceOver. Estados de mapas/provedores externos não são certificados pela paleta do aplicativo. A meta 10 permanece parcial e o Ciclo 2 continua aberto.
