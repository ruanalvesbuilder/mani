# Meta 28 — Exportações CSV/JSON

Registro de decisão; não declara funcionalidade nova entregue.

- **Ideia original resumida:** Exportações CSV/JSON.
- **Encaixe:** núcleo principal.
- **Problema que resolve:** Reuso de dados sem esquema e licença perde contexto e pode violar condições.
- **Estado atual real:** Parcial. Dados estruturados e pacotes existem; exportação pública requer esquema, versão, proveniência, limites e licença de cada fonte. MIT do código próprio não relicencia dados por associação.
- **Prioridade:** Núcleo contínuo.
- **Escopo aceito:** Exportações CSV/JSON com versão, esquema, proveniência e termos das fontes.
- **Fica fora:** Relicenciar dados governamentais como MIT por associação ao código próprio.
- **Dependências:** Revisão de redistribuição, avisos e metadados preservados.

## Critérios de aceite e prova

1. Abrir exportação e reconstruir origem, consulta e versão de cada conjunto.
2. Revisão confirma avisos/condições por material e ausência de dados de pacientes.
3. Registrar versão, cenário, resultado e pendências da verificação; aprovação documental não substitui teste prático da capacidade.

**Rastreabilidade:** [ideia 28 no backlog](../IDEIAS-37.md) · [entrega 1 do plano em ciclos](../PLANO-DE-EXECUCAO.md) · [índice de metas](../METAS.md).
**Estado desta decisão:** planejamento específico registrado; implementação e homologação mantêm os limites acima.
