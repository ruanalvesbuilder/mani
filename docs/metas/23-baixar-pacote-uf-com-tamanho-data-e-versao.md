# Meta 23 — Baixar pacote UF com tamanho, data e versão

Registro de decisão; não declara funcionalidade nova entregue.

- **Ideia original resumida:** Baixar pacote UF com tamanho, data e versão.
- **Encaixe:** próxima entrega.
- **Problema que resolve:** Pacote incluído não deixa claro o que está disponível sem rede.
- **Estado atual real:** Parcial — gestão explícita na web com tamanho/data/versão, download/atualização/remoção, hash e preservação de cópia anterior testados. Cache regional separado da interface. Falta homologação prática, variações de navegador/espaço e gestão nativa/Mula. Ver docs/PACOTES-OFFLINE.md.
- **Prioridade:** Próxima entrega.
- **Escopo aceito:** Gerenciar download por UF com tamanho, data, versão/hash, remoção e recuperação.
- **Fica fora:** Prometer mapa offline ou sincronização Mula que não existe.
- **Dependências:** Metadados, espaço local e distribuição de pacotes versionados.

## Critérios de aceite e prova

1. Interromper download, reabrir offline e preservar última versão íntegra.
2. Pessoa vê tamanho/versão e consegue remover pacote sem apagar salvos indevidamente.
3. Registrar versão, cenário, resultado e pendências da verificação; aprovação documental não substitui teste prático da capacidade.

**Rastreabilidade:** [ideia 23 no backlog](../IDEIAS-37.md) · [entrega 2 do plano em ciclos](../PLANO-DE-EXECUCAO.md) · [índice de metas](../METAS.md).
**Estado desta decisão:** planejamento específico registrado; implementação e homologação mantêm os limites acima.
