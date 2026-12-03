# Metas da Mani — decisões e evolução real

As 37 propostas têm um registro de decisão próprio: encaixe, problema, estado existente, limites, dependências e critérios de prova. Esses registros são planejamento útil; **não significam 37 funcionalidades implementadas**, nem encerram os ciclos. Enquadrar uma proposta como reformular preserva seu número e objetivo enquanto corrige uma execução insegura ou ambígua.

O [backlog original](IDEIAS-37.md) registra as ideias e o [plano de execução](PLANO-DE-EXECUCAO.md) organiza oito entregas em Base, Produto e Lançamento. As prioridades são **6, 8, 9, 10, 23 e 26**; case e imprensa (33/35) avançam conforme evidências. Revisão de conteúdo de saúde, parceiros e teste prático continuam exigidos quando aplicáveis.

## Indicador histórico de 300 commits

**Decisão posterior do mantenedor em 02/12/2026:** encerrar esta rodada após os ajustes de contornos, menu e efeitos; considerar a evolução já suficiente para este fechamento. O alvo abaixo fica como histórico de intenção, sem impedir a pausa ou motivar novos commits apenas para atingir um número. As ideias adicionais ficam no roadmap até uma retomada explícita.

A meta solicitada pelo mantenedor é alcançar **pelo menos 300 commits reais** ao longo das entregas do projeto. A contagem registra evolução; segurança, impacto e prontidão para lançar também exigem evidências próprias. Cada commit deve conter mudança real e revisável, com mensagem descritiva em português, objetivo, evidência e limitações. Não criar commits vazios, duplicar documentos ou renomear arquivos apenas para aumentar o contador. O progresso deve mostrar a quantidade atual e as entregas que a compõem.

Os 37 registros podem ser revisados em commits documentais separados porque cada um contém uma decisão específica. A mensagem deve dizer que registra/planeja a meta, sem anunciar entrega da função. Para documentação, a prova é coerência de estado, fontes e links; para implementação, executar verificações adequadas ao comportamento alterado e registrar o teste prático necessário. Contagem de commits não substitui esses testes. Entregas validadas chegam à main; os três ciclos só fecham por seus critérios.

## Índice das decisões

| ID | Meta | Encaixe | Prioridade | Estado de partida | Entrega |
| --- | --- | --- | --- | --- | --- |
| 01 | [Home por pergunta e necessidades](metas/01-home-por-pergunta-e-necessidades.md) | núcleo principal | Núcleo contínuo | Já existe | 6 |
| 02 | [Páginas por município e UF](metas/02-paginas-por-municipio-e-uf.md) | futuro com dependências | Posterior | Parcial | 2 |
| 03 | [Ficha detalhada de medicamento](metas/03-ficha-detalhada-de-medicamento.md) | núcleo principal | Núcleo contínuo | Já existe | 6 |
| 04 | [Busca por voz](metas/04-busca-por-voz.md) | futuro com dependências | Posterior | Roadmap | 3 |
| 05 | [Situação → serviço, sem diagnóstico](metas/05-situacao-servico-sem-diagnostico.md) | núcleo principal | Núcleo contínuo | Parcial | 5 |
| 06 | [Compartilhar ficha no WhatsApp](metas/06-compartilhar-ficha-no-whatsapp.md) | próxima entrega | Próxima entrega | Roadmap — próxima entrega | 4 |
| 07 | [QR em cartaz](metas/07-qr-em-cartaz.md) | futuro com dependências | Posterior | Roadmap | 4 |
| 08 | [“Antes de sair”](metas/08-antes-de-sair.md) | próxima entrega | Próxima entrega | Parcial — próxima entrega | 4 |
| 09 | [Leitura em voz pelo sistema](metas/09-leitura-em-voz-pelo-sistema.md) | próxima entrega | Próxima entrega | Roadmap — próxima entrega | 3 |
| 10 | [Letra grande e alto contraste](metas/10-letra-grande-e-alto-contraste.md) | próxima entrega | Próxima entrega | Parcial — próxima entrega | 3 |
| 11 | [“Estou ajudando outra pessoa”](metas/11-estou-ajudando-outra-pessoa.md) | futuro com dependências | Posterior | Roadmap | 6 |
| 12 | [O que não fazer após picada, offline](metas/12-o-que-nao-fazer-apos-picada-offline.md) | núcleo principal | Núcleo contínuo | Parcial | 5 |
| 13 | [Animais da região e referência de soro](metas/13-animais-da-regiao-e-referencia-de-soro.md) | reformular | Posterior | Roadmap | 5 |
| 14 | [Atalho de 192 na tela inicial do aparelho](metas/14-atalho-de-192-na-tela-inicial-do-aparelho.md) | futuro com dependências | Posterior | Roadmap | 5 |
| 15 | [Modo emergência em tela única](metas/15-modo-emergencia-em-tela-unica.md) | reformular | Posterior | Roadmap | 5 |
| 16 | [Receita digitada, sem salvar ou foto](metas/16-receita-digitada-sem-salvar-ou-foto.md) | reformular | Posterior | Roadmap | 6 |
| 17 | [Gratuito versus desconto](metas/17-gratuito-versus-desconto.md) | reformular | Posterior | Parcial | 6 |
| 18 | [Retirada por terceiros e documentos](metas/18-retirada-por-terceiros-e-documentos.md) | núcleo principal | Núcleo contínuo | Parcial | 6 |
| 19 | [Calendário vacinal por idade](metas/19-calendario-vacinal-por-idade.md) | futuro com dependências | Posterior | Roadmap | 6 |
| 20 | [Campanha mensal compartilhável](metas/20-campanha-mensal-compartilhavel.md) | futuro com dependências | Posterior | Parcial | 6 |
| 21 | [Direitos no SUS](metas/21-direitos-no-sus.md) | futuro com dependências | Posterior | Parcial | 6 |
| 22 | [Glossário simples](metas/22-glossario-simples.md) | futuro com dependências | Posterior | Roadmap | 6 |
| 23 | [Baixar pacote UF com tamanho, data e versão](metas/23-baixar-pacote-uf-com-tamanho-data-e-versao.md) | próxima entrega | Próxima entrega | Parcial — próxima entrega | 2 |
| 24 | [PWA instalável](metas/24-pwa-instalavel.md) | núcleo principal | Núcleo contínuo | Parcial | 2 |
| 25 | [Selos de procedência: oficial, conferido, parcial](metas/25-selos-de-procedencia-oficial-conferido-parcial.md) | núcleo principal | Núcleo contínuo | Parcial | 1 |
| 26 | [Transparência pública: fontes e diferenças](metas/26-transparencia-publica-fontes-e-diferencas.md) | próxima entrega | Próxima entrega | Parcial — próxima entrega | 1 |
| 27 | [API somente leitura documentada](metas/27-api-somente-leitura-documentada.md) | futuro com dependências | Posterior | Parcial | 2 |
| 28 | [Exportações CSV/JSON](metas/28-exportacoes-csv-json.md) | núcleo principal | Núcleo contínuo | Parcial | 1 |
| 29 | [Sugerir correção com fila de revisão](metas/29-sugerir-correcao-com-fila-de-revisao.md) | futuro com dependências | Posterior | Roadmap | 7 |
| 30 | [Contribuição GitHub e issues para iniciantes](metas/30-contribuicao-github-e-issues-para-iniciantes.md) | futuro com dependências | Posterior | Parcial | 7 |
| 31 | [Espanhol e línguas indígenas](metas/31-espanhol-e-linguas-indigenas.md) | futuro com dependências | Posterior | Roadmap | 7 |
| 32 | [Landing com história Colheita](metas/32-landing-com-historia-colheita.md) | núcleo principal | Núcleo contínuo | Parcial | 8 |
| 33 | [Case de portfólio](metas/33-case-de-portfolio.md) | futuro com dependências | Conforme maturidade | Roadmap — documentação conforme maturidade | 8 |
| 34 | [Vídeo de lançamento: picada no sítio](metas/34-video-de-lancamento-picada-no-sitio.md) | reformular | Posterior | Roadmap | 8 |
| 35 | [Kit de imprensa: logo, prints e texto](metas/35-kit-de-imprensa-logo-prints-e-texto.md) | futuro com dependências | Conforme maturidade | Parcial — documentação conforme maturidade | 8 |
| 36 | [Mascote com estados do kit](metas/36-mascote-com-estados-do-kit.md) | núcleo principal | Núcleo contínuo | Parcial | 8 |
| 37 | [Microcopy da voz Mani em vazios e erros](metas/37-microcopy-da-voz-mani-em-vazios-e-erros.md) | núcleo principal | Núcleo contínuo | Parcial | 8 |

Encaixes: **núcleo principal** mantém a utilidade essencial; **próxima entrega** prioriza evolução concreta; **futuro com dependências** espera condições verificáveis; **reformular** mantém a necessidade com limites revistos. O estado de partida é o registrado no backlog, sem presumir conclusão de implementação posterior. Atualizar cada decisão quando houver mudança real e evidência.
