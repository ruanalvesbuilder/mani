# Meta 09 — Leitura em voz pelo sistema

Registro de decisão; não declara funcionalidade nova entregue.

- **Ideia original resumida:** Leitura em voz pelo sistema.
- **Encaixe:** próxima entrega.
- **Problema que resolve:** Texto pode não atender quem precisa escutar o conteúdo.
- **Estado atual real:** Parcial — resumos de fichas com iniciar/parar, português, cancelamento ao sair e texto preservado. Web e nativo implementados; controles web testados com mecanismo simulado e bundle Android exportado. Falta homologação de áudio e leitor de tela em aparelhos e expansão ao guia. Ver docs/LEITURA-EM-VOZ.md.
- **Prioridade:** Próxima entrega.
- **Escopo aceito:** Leitura pelo mecanismo do sistema com iniciar, pausar/parar e texto preservado.
- **Fica fora:** Leitura automática de informação sensível em voz alta.
- **Dependências:** Síntese de fala disponível e interação com leitor de tela.

## Critérios de aceite e prova

1. Iniciar/parar em Android simples sem perder foco ou posição da ficha.
2. Leitor de tela não reproduz a mesma mensagem em duplicidade.
3. Registrar versão, cenário, resultado e pendências da verificação; aprovação documental não substitui teste prático da capacidade.

**Rastreabilidade:** [ideia 9 no backlog](../IDEIAS-37.md) · [entrega 3 do plano em ciclos](../PLANO-DE-EXECUCAO.md) · [índice de metas](../METAS.md).
**Estado desta decisão:** planejamento específico registrado; implementação e homologação mantêm os limites acima.
