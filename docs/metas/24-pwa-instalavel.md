# Meta 24 — PWA instalável

Registro de decisão; não declara funcionalidade nova entregue.

- **Ideia original resumida:** PWA instalável.
- **Encaixe:** núcleo principal.
- **Problema que resolve:** A consulta recorrente precisa reabrir no aparelho com conexão limitada.
- **Estado atual real:** Parcial. Cache web e preparação de exportação existem. Homologar instalação, ícones, reabertura offline, atualização e recuperação em navegadores/aparelhos alvo; não confundir com APK assinado.
- **Prioridade:** Núcleo contínuo.
- **Escopo aceito:** Homologar instalação PWA, cache, reabertura e atualização já preparados.
- **Fica fora:** Apresentar PWA/bundle como APK/AAB assinado.
- **Dependências:** HTTPS, manifesto, service worker e matriz de navegadores.

## Critérios de aceite e prova

1. Instalar em navegador alvo, fechar e reabrir conteúdo carregado sem rede.
2. Atualização preserva acesso e informa conteúdo indisponível em primeiro uso offline.
3. Registrar versão, cenário, resultado e pendências da verificação; aprovação documental não substitui teste prático da capacidade.

**Rastreabilidade:** [ideia 24 no backlog](../IDEIAS-37.md) · [entrega 2 do plano em ciclos](../PLANO-DE-EXECUCAO.md) · [índice de metas](../METAS.md).
**Estado desta decisão:** planejamento específico registrado; implementação e homologação mantêm os limites acima.
