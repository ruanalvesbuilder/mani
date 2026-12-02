# Meta 27 — API somente leitura documentada

Registro de decisão; não declara funcionalidade nova entregue.

- **Ideia original resumida:** API somente leitura documentada.
- **Encaixe:** futuro com dependências.
- **Problema que resolve:** Outros clientes podem precisar consultar o catálogo com contrato estável.
- **Estado atual real:** Parcial. Adaptador local `/soro` e `/remedio` e contrato existem. Montagem na Mula, versionamento, limites, cache, operação e documentação do endpoint hospedado seguem pendentes.
- **Prioridade:** Posterior.
- **Escopo aceito:** API somente leitura quando Mula, segurança e termos de dados estiverem prontos.
- **Fica fora:** Anunciar API hospedada a partir do adaptador local ou acesso pessoal SUS.
- **Dependências:** Mula operacional, autenticação se aplicável, limites, licença/fontes e monitoramento.

## Critérios de aceite e prova

1. Executar contrato na URL real com paginação/erros/ausência de resultados.
2. Registrar limites, versão e proteção operacional antes de publicar documentação de endpoint ativo.
3. Registrar versão, cenário, resultado e pendências da verificação; aprovação documental não substitui teste prático da capacidade.

**Rastreabilidade:** [ideia 27 no backlog](../IDEIAS-37.md) · [entrega 2 do plano em ciclos](../PLANO-DE-EXECUCAO.md) · [índice de metas](../METAS.md).
**Estado desta decisão:** planejamento específico registrado; implementação e homologação mantêm os limites acima.
