# Fechamento visual da candidata consultiva

Solicitação do mantenedor em 02/12/2026: corrigir os contornos que pareciam cortados, ajustar a altura e o recolhimento do menu lateral, reforçar o vidro/profundidade e encerrar esta rodada. As ideias adicionais ficam no roadmap; não há abertura de cadastro ou nova integração pessoal nesta entrega.

## Ajustes entregues

- O acabamento de vidro agora depende de marcação explícita nos botões e cards. Linhas de navegação preservam sua divisória e não recebem a moldura completa de um campo. Isso evita a combinação de borda/sombra global com linhas de raio zero e sem espaçamento lateral.
- “Consultar unidades” tem largura de conteúdo, seta e área de toque; o acesso ao 192 permanece separado.
- Menu desktop ocupa a altura útil da janela, com margens de 12px e rolagem própria. O botão no cabeçalho recolhe para ícones e expande para rótulos. Nomes acessíveis, dicas no mouse, seleção e 192 permanecem disponíveis.
- Abaixo de 1000px, o menu lateral dá lugar às cinco abas inferiores. A tela aberta e o estado do menu desktop são preservados ao redimensionar.
- Cabeçalho e navegação recebem vidro com tons Colheita; cards/botões mantêm brilho, sombra e resposta ao toque. Alto contraste, cores forçadas e movimento reduzido conservam suas alternativas.

O menu ocupa a altura útil da janela. O conteúdo principal e o menu podem ser rolados de forma independente.

## Capturas reais

![Desktop com menu expandido e contornos corrigidos](imagens/inicio-final-desktop.png)

![Desktop com menu compacto](imagens/menu-final-compacto.png)

<img src="imagens/inicio-final-celular.png" alt="Início mobile com atalhos e cinco abas inferiores" width="300">

## Validação e encerramento desta rodada

Seis cenários específicos verificam escopo do vidro, navegação das linhas, altura/recolhimento/expansão do menu, troca para celular e preferências de leitura. Tipagem e exportações web/Android foram conferidas. A evidência final da CI e da publicação fica em [ENTREGA-2026-12-02.md](ENTREGA-2026-12-02.md). Exportação Android não é APK/AAB assinado nem teste físico.

O projeto permanece uma candidata consultiva privada, sem cadastro pessoal. Por orientação do mantenedor, novas entregas ficam pausadas depois deste fechamento. Rotas internas, perfil opcional e cartão SUS estão em [ROTAS-E-PERFIL-FUTURO.md](ROTAS-E-PERFIL-FUTURO.md); as 37 ideias permanecem em [IDEIAS-37.md](IDEIAS-37.md).

Antes de lançamento público ainda há revisão profissional dos conteúdos de saúde, condições das fontes/avisos incompletos, testes físicos/assistivos, operação de hospedagem e distribuição assinada, conforme [LANCAMENTO.md](LANCAMENTO.md). A pausa não encerra esses critérios ou declara os ciclos concluídos.
