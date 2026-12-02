# Acessibilidade — evidências e pendências

## Verificação de 02/12/2026

Os componentes `Texto` agora expõem títulos de página no nível 1 e títulos de seção no nível 2. Antes, a hierarquia existia apenas visualmente. Rótulos e texto comum não recebem papel de título. O React Native recebe o papel `header`; a web recebe também o nível correspondente.

Teste de navegador em celular e desktop percorre a ordem real de Tab até a busca, digita um medicamento, alcança o resultado pelo próximo Tab e abre a ficha com Enter. Confere títulos acessíveis da busca, contagem e documento de retirada. O teste não chama `focus()` para pular controles e não usa cliques.

Já existem verificações de movimento reduzido, estados de seleção, recusa de localização e dock em tela pequena. Elas não equivalem a uma auditoria completa.

## Ainda necessário antes do lançamento

Letra grande e contraste reforçado agora podem ser ligados no Perfil e persistidos localmente. A revisão inclui layouts de 320 px e menu lateral em janela baixa, com testes de persistência e falha de armazenamento. [Implementação, alcance e limites das preferências](PREFERENCIAS-DE-LEITURA.md).

A leitura opcional de resumos das fichas foi implementada com comandos de iniciar/parar e cancelamento ao sair; ver [método e evidências](LEITURA-EM-VOZ.md). Testes de controle da síntese não substituem homologação com leitor de tela ou escuta em aparelho.

- Uso acompanhado com leitor de tela real: TalkBack, VoiceOver e leitor de desktop; conferir anúncios, ordem e retorno de foco após navegar.
- Texto ampliado e zoom em busca, fichas, guia, campos e rodapé; corrigir cortes e sobreposições encontrados.
- Teclado em todos os fluxos, incluindo mapa, seleção de estado e histórico; conferir foco visível e ausência de armadilhas.
- Contraste medido por estado e tema, incluindo controles desabilitados, campos e marca.
- Android físico simples e iPhone, áreas seguras e teclado virtual.

Esta entrega é parcial da meta 10. Não declara conformidade WCAG nem encerra o teste prático do Ciclo 2. A ficha “Antes de sair”, compartilhamento e leitura em voz alta continuam com critérios próprios no plano.
