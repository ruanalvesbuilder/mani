# Encerramento da rodada de desenvolvimento — Mani

Conferência final em 03/12/2026, por solicitação do mantenedor. A candidata consultiva permanece disponível; nenhuma funcionalidade foi acrescentada nesta rodada. Desenvolvimento encerrado até nova solicitação explícita.

## Revisão e GitHub

A atualização automática `be2cc58` foi incorporada por avanço direto antes da verificação final. Última conferência dos dados registrada em 03/12/2026 às 12:07 UTC, com 27.538 farmácias, 51.636 unidades SUS e 9.485 farmácias com coordenadas. O repositório mantém a licença AGPL-3.0-only e a visibilidade privada. Abertura pública não foi executada nesta tarefa.

O commit de encerramento sincroniza `main` e `codex/base-e-produto-mani`. A execução da CI pode ser conferida na aba Actions pelo SHA desse commit. Autenticação usada especificamente para a conta proprietária, sem trocar o perfil global do GitHub CLI.

## Verificações executadas

| Verificação | Resultado local |
| --- | --- |
| Tipagem e regras TypeScript | Aprovadas; 18 testes |
| Validadores de rede e dados | Aprovados |
| Python | 36 testes aprovados |
| Rotina web, compatibilidade Expo e API de IA | 13 testes Node aprovados |
| Controle negativo dos avisos | 3 testes aprovados; arquivos restaurados |
| Inventário/avisos | 480 dependências conferidas; duas lacunas conhecidas preservadas |
| Auditoria npm de produção | Nenhuma vulnerabilidade conhecida reportada |
| Navegadores Chromium, Firefox e WebKit | 105 aprovados; três omissões específicas de plataforma |
| Exportações web e bundle Android | Concluídas |
| Docker/Caddy | Configuração válida; 27 verificações HTTP/execução aprovadas |
| IA real local | Modelo disponível; explicação HTTP 200 e urgência HTTP 422 para manter o guia |

As omissões de navegador são a verificação exclusivamente móvel no projeto desktop e os dois cenários de zoom real desktop no projeto móvel. Testes automatizados não equivalem a teste físico, revisão clínica ou assinatura de aplicativo.

## Estado da entrega

Menu desktop ampliado/recolhível, conteúdo amplo, seletores próprios, campos com foco e gestão offline apenas em Perfil → Fontes. IA pequena é opcional no Docker local, limitada ao acolhimento; passos e informações seguem o guia. A prévia estática hospedada não executa esse modelo. Não há VPS contratada, cadastro pessoal ou integração com cartão SUS/regulação individual.

Antes de lançamento público continuam as condições de fontes/redistribuição, lacunas de avisos de `jimp-compact` e `tr46`, homologação física/assistiva, revisão profissional, operação externa e distribuição assinada. As pendências permanecem em [LANCAMENTO.md](LANCAMENTO.md) e [ROADMAP.md](ROADMAP.md), sem abertura de novas frentes por esta conferência.

O aplicativo e os serviços locais permanecem disponíveis; a rotina de dados no GitHub continua configurada. Encerrar desenvolvimento não desativa esses serviços nem transforma atualização no GitHub em publicação automática da hospedagem.
