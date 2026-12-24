# Direção visual da Mani

**Conceito: a raiz é o caminho.** A Mani nasce da lenda da mandioca. A raiz deixa de ser só símbolo e passa a organizar a tela: um tronco liga os serviços e numera o que fazer em uma urgência.

**Para quem:** pessoas com pressa, idosos, celular simples e internet ruim. Legibilidade e toque grande vêm antes de enfeite.

- **Paleta Colheita:** papel `#FAF5EA` no fundo, ameixa `#34283F` no texto e na ação principal, terracota `#B95335` na raiz e na aba ativa. O vermelho `#A52727` aparece só em urgência. No escuro, cada papel tem um par próprio; não se invertem cores.
- **Tipografia:** Rubik local. Título de 30 px no celular e 36 px no computador, corpo de 17 px, detalhe nunca abaixo de 14 px.
- **Grade:** uma coluna no celular. A partir de 1000 px, menu lateral; a partir de 1200 px, o início usa duas colunas (urgência e conversa à esquerda, raiz à direita).
- **Elemento-assinatura:** o componente `Raiz` (`apps/web/src/ui.tsx`). Com ação, cada nó é um serviço; sem ação, é um passo numerado.
- **Superfícies planas:** cor e espaço separam as áreas.

**Ordem das telas:** no soro, o 192 e os primeiros cuidados vêm antes da lista de unidades. Na ficha do local, Ligar e Traçar rota vêm logo após o endereço. Nas buscas, fonte, data e limite ficam junto da contagem.

**Evitar:** vidro, degradê, sombra decorativa, grade de cartões iguais, cápsulas, texto genérico, seta em rótulo de botão e cor como único aviso.

**Conferir sempre:** 360, 390, 820 e 1440 px, claro e escuro, sem rolagem lateral, toque de pelo menos 44 px, foco visível, movimento reduzido, cores forçadas e leitura reforçada.

O detalhe técnico está em [DESIGN.md](../DESIGN.md).
