# Meta 26 — Transparência pública: fontes e diferenças

Registro de decisão; não declara funcionalidade nova entregue.

- **Ideia original resumida:** Transparência pública: fontes e diferenças.
- **Encaixe:** próxima entrega.
- **Problema que resolve:** Atualização de dados fica invisível e pode ser confundida com deploy automático.
- **Estado atual real:** Parcial — implementação em avanço. A tela Fontes apresenta verificação em UTC, comparação cadastral e até cinco eventos aprovados; o atualizador conserva 30 eventos e restaura as saídas em falhas. Comparação ausente não aparece como zero mudanças. Operação pública, alertas ao responsável e atualização automática da hospedagem continuam pendentes; GitHub atualizado não significa snapshot hospedado atualizado.
- **Prioridade:** Próxima entrega.
- **Escopo aceito:** Painel/registro compreensível de versão, fontes, diferenças e falhas.
- **Fica fora:** Afirmar que commit GitHub atualizou automaticamente o Site snapshot.
- **Dependências:** Manifesto, hashes, execução do atualizador e responsável de operação.

## Critérios de aceite e prova

1. Comparar duas versões e explicar mudança/remoção com origem.
2. Mostrar versão efetiva do snapshot e falha sem esconder a base anterior.
3. Registrar versão, cenário, resultado e pendências da verificação; aprovação documental não substitui teste prático da capacidade.

**Rastreabilidade:** [ideia 26 no backlog](../IDEIAS-37.md) · [entrega 1 do plano em ciclos](../PLANO-DE-EXECUCAO.md) · [índice de metas](../METAS.md).
**Estado desta decisão:** planejamento com entrega parcial verificada; [evidências e limites da atualização](../ATUALIZACAO-SEGURA.md). Homologação de campo e operação pública permanecem abertas.
