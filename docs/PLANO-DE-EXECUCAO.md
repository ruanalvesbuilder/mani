# Plano de execução — 37 metas em três ciclos

Este plano transforma o [backlog de 37 ideias](IDEIAS-37.md) em oito entregas ordenadas nos três macrociclos originais: **Base → Produto → Lançamento**. Planejar as metas não significa que todas estejam implementadas ou que todas sejam pré-requisitos para um MVP público seguro em português. Não há datas prometidas.

## Ponto de partida e estado dos ciclos

A candidata técnica já funciona: rede nas 27 UFs, 41 itens Farmácia Popular, oito referências de soro MT, guia local, 32 campanhas mensais, fontes, salvos e temas. Evidências registradas: tipagem, 8 testes TS, 14 Python e 22 E2E; primeira CI e atualizador diário bem-sucedidos; revisão visual ship. Isso não substitui homologação física, clínica ou de acessibilidade.

A **prévia privada versão 1** foi publicada em [Mani](https://mani-saude-ruanalves.ruanalves.chatgpt.site), snapshot do SHA `c316dfc`, implantação `appgdep_6b0f8fa7b2fc8191ac261bbe5abd9e5d` concluída. Não é lançamento público nem APK/AAB assinado. O atualizador diário modifica arquivos na main do GitHub; o snapshot hospedado precisa de nova publicação para refletir mudanças.

| Macrociclo | Entregas | Estado real | Prova para encerrar |
| --- | --- | --- | --- |
| 1 — Base | 1 e 2 | Aberto: dados e importadores existem; revisão de fontes, avisos e uso regional precisam de validação prática | Amostra rastreável confrontada com originais, licenças resolvidas para o material distribuído, recuperação/atualização testada e limites documentados |
| 2 — Produto | 3 a 6 | Aberto: telas antecipadas autorizadas e candidata funcional; não recomeçar capacidades existentes do zero | Tarefas reais no navegador e Android simples, com leitor de tela, texto ampliado, negativa de localização e offline; conteúdo exposto revisado |
| 3 — Lançamento | 7 e 8 | Aberto: CI e prévia privada existem; público, operação e Android assinado pendentes | Verificação na URL final, acesso correto, operação/rollback, privacidade/licenças e comunicação coerentes; assinatura e teste físico se distribuir Android |

Um ciclo só fecha depois de seu teste prático registrado, com versão, cenário, resultado e pendências. Pode-se preparar telas ou documentação de etapas seguintes dentro da autorização já dada, sem marcar o ciclo anterior como concluído. Não exigir uma nova entrevista ou aprovação de grupo para cada tarefa rotineira autorizada; dependências externas reais permanecem explícitas.

## Ciclo 1 — Base

### Entrega 1 — Confiança, fontes e transparência (25, 26, 28)

**Escopo e tarefas:** transformar fonte/data/hash já existentes em critérios de procedência; registrar diferenças e falhas das atualizações; preparar exportações com esquema, versão e condições próprias de cada fonte. Concluir a revisão das três lacunas integrais de avisos npm e a revisão das condições dos dados que serão distribuídos. “Oficial” significa origem, não endosso; “conferido” exige evidência de conferência.

**Dependências:** originais, metadados, manifesto, inventário de dependências e responsáveis de revisão. Não esperar integração clínica para organizar transparência.

**Aceite e teste prático:** selecionar uma amostra declarada de farmácias/unidades por UFs e um item de cada conjunto; abrir original, reconstruir campos e verificar versão/hash. Simular mudança e falha do importador e mostrar a diferença sem substituir a última versão válida. Abrir uma exportação e conferir esquema/licença/proveniência. Registrar divergências e tratamento; não usar sucesso de teste automático como conferência de campo.

### Entrega 2 — Infraestrutura, offline, API e descoberta (2, 23, 24, 27)

**Escopo e tarefas:** consolidar caminhos por UF/município; download explícito de pacote com tamanho, data, versão/hash e remoção; recuperação offline; instalação e atualização PWA; contrato de API somente leitura. A base já tem filtros, pacotes, cache e adaptador: completar a experiência e a operação. Hospedar API na Mula somente quando operação e segurança estiverem prontas; não inventar endpoint público.

**Dependências:** entrega 1 para esquema, procedência e distribuição. Backend e API hospedada podem permanecer futuros se o MVP entregar consulta estática versionada de modo honesto.

**Aceite e teste prático para fechar Base:** no Android simples e navegador, escolher UF, carregar pacote, conferir tamanho/data, desligar rede, reabrir, consultar e remover; interromper download e recuperar sem corromper a versão anterior. Testar PWA e atualização do snapshot. Para API exposta, executar contrato, ausência de resultados, limites e erros na URL real. Registrar quais ações requerem internet. Somente então fechar o ciclo 1 para o recorte efetivamente distribuído.

## Ciclo 2 — Produto

### Entrega 3 — Acessibilidade (4, 9, 10)

**Escopo e tarefas:** leitura pelo sistema com iniciar/parar, ampliação/contraste e busca por voz como aprimoramento opcional. Manter digitação e texto visível. Documentar permissão/processamento de áudio e evitar gravação ou envio silencioso.

**Dependências:** componentes e fontes existentes; suporte real do sistema. Pode começar como preparação autorizada enquanto a infraestrutura é validada, sem fechar Base por isso.

**Aceite e teste prático:** concluir busca, ficha, guia e contato com teclado/leitor de tela, fonte ampliada e temas claro/escuro; sem corte de texto, foco perdido ou fala duplicada. Negar microfone e continuar digitando. Testar em aparelho simples e registrar limitações. A busca por voz pode ser adiada; acesso básico legível e navegável é bloqueador.

### Entrega 4 — Fichas compartilháveis (6, 7, 8)

**Escopo e tarefas:** checklist Antes de sair por serviço e compartilhamento explícito de ficha pública, com fonte/data/limites. QR de cartaz depende de endereço estável e revisão de impressão. Não compartilhar dados de saúde, posição da pessoa ou mensagem sem sua ação.

**Dependências:** fontes/regras da entrega 1, URLs e fichas da entrega 2, acesso legível da entrega 3.

**Aceite e teste prático:** compartilhar uma ficha para outro aparelho, abrir o destino correto e reconhecer a data e os limites. Conferir documentos com fonte oficial e ausência de dados pessoais. Ler QR impresso em câmera simples com URL legível alternativa. QR e material impresso podem ser adiados se a publicação ainda não tiver endereço estável.

### Entrega 5 — Emergência e encaminhamento responsável (5, 12, 13, 14, 15)

**Escopo e tarefas:** revisar o guia situação→serviço e primeiros cuidados já existentes; priorizar contatos em tela simples, offline quando aplicável, e avaliar atalho do aparelho. Soro continua oito referências MT ordenadas, sem filtro padrão de 50km, com aviso e pronto atendimento local quando distante. Não orientar viagem distante pela lista nem inferir estoque.

**Dependências:** revisão profissional do conteúdo de saúde efetivamente apresentado, fonte vigente e teste de ligação no dispositivo. Guia de animais/região (#13) depende de parceiro clínico e fontes regionais; não sugerir soro ou identificar espécie automaticamente.

**Aceite e teste prático:** cenário simulado de picada fora de MT, sem internet e com localização negada: acesso rápido a 192 e atendimento local, cobertura parcial explícita, sem aguardar chat. Conferir que `tel:` abre o discador sem realizar testes indevidos em centrais reais. Revisão clínica assinada/registrada do texto exposto; conteúdo sem revisão deve ser removido/reduzido a encaminhamento seguro até validado. #13 ampliado e atalhos nativos podem ficar para depois do MVP.

### Entrega 6 — Medicamento, cuidador, vacina e linguagem (1, 3, 11, 16, 17, 18, 19, 20, 21, 22)

**Escopo e tarefas:** melhorar home e ficha já existentes; acesso por cuidador, documentos de terceiros, regras de gratuidade, campanhas compartilháveis, direitos e glossário. Receita digitada e calendário por idade exigem escopo próprio e revisão; nunca prescrever, sugerir substituição ou armazenar receita silenciosamente. Conferir regra vigente: não pressupor uma modalidade de desconto no PFPB.

**Dependências:** revisão de regras por programa e território; dados oficiais para calendários; desenho de privacidade para texto potencialmente sensível. RENAME/Anvisa continuam trabalho próprio, sem equivalência clínica automática.

**Aceite e teste prático para fechar Produto:** pessoa encontra princípio ativo/apresentação e documentos, chega à farmácia sem promessa de estoque, entende limites de cobertura e compartilha campanha com origem. Testar cuidador e informação incompleta sem coletar identidade. Conferir calendário/conteúdo clínico com responsável antes de expor. Tarefas de receitas reais somente anonimizadas com apoio profissional e autorização; testes sintéticos não as substituem. Encerrar ciclo 2 apenas no escopo homologado, mantendo extensões pendentes identificadas.

## Ciclo 3 — Lançamento

### Entrega 7 — Comunidade e idiomas (29, 30, 31)

**Escopo e tarefas:** canal de correção com fila, evidência e responsável; contribuição GitHub com tarefas pequenas e revisão. Espanhol e línguas indígenas são evolução com revisão humana e parceiros, sem representar comunidades por tradução automática.

**Dependências:** política de privacidade/moderação, responsável de operação e revisão do repositório antes de torná-lo público. Tradução indígena depende de parceria comunitária; não bloqueia MVP seguro em português.

**Aceite e teste prático:** enviar correção fictícia sem dado pessoal, revisar, rejeitar/aprovar com origem e reverter. Pessoa iniciante segue documentação e propõe mudança em ambiente controlado. Se não houver operação de moderação, não publicar formulário que promete resposta ou incorporação automática. Idiomas só entram após revisão por falantes/parceiros.

### Entrega 8 — Identidade, documentação e homologação final (32, 33, 34, 35, 36, 37)

**Escopo e tarefas:** aproveitar história Colheita e voz já existentes; landing, case, kit de imprensa e vídeo com estado real; mascote acessível e mensagens de erro/vazio coerentes. A mandioca oficial permanece no ícone central. Sem métricas, parceria, disponibilidade ou lançamento inventados.

**Dependências:** entregas anteriores no recorte público, revisão de saúde para cenas de urgência, direitos dos materiais e confirmação de acesso/URL. Recursos de portfólio e vídeo podem seguir depois sem atrasar a utilidade básica.

**Aceite e teste prático para fechar Lançamento:** validar snapshot final e SHA na URL, rotas diretas, atualização/rollback, offline, contraste, contatos e fontes; verificar permissões de acesso. Para Android, instalar APK/AAB assinado em aparelho simples e homologar fluxo completo. Conferir que imprensa/prints refletem cobertura real e não tratam prévia privada como lançamento público. Registrar responsável de operação, alerta e revisão das fontes. A publicação pública exige decisão e execução próprias; preview privado não fecha ciclo 3.

## Mapa das 37 metas e critério antes de disponibilizar

**B** = bloqueia lançamento se o conteúdo/capacidade correspondente estiver exposto e não cumprir o critério; **E** = evolução opcional, pode ficar fora do MVP; **P** = depende de revisão/parceiro, manter fora até validar. O bloqueio se aplica ao recorte distribuído, não obriga incluir toda ideia no MVP.

| ID | Entrega | Estado de partida | Gate | Critério para disponibilizar |
| --- | --- | --- | --- | --- |
| 1 | 6 | Parcial: home existe | B | Necessidades compreensíveis e tarefas concluídas em teste prático |
| 2 | 2 | Parcial: filtros/fichas | E | URL/cidade corretas e cobertura explícita, sem falsa completude |
| 3 | 6 | Parcial: ficha existe | B | Princípio ativo/apresentação/fonte corretos e limite de estoque |
| 4 | 3 | Roadmap | E | Voz testada, permissão explicada e alternativa digitada |
| 5 | 5 | Parcial: guia existente | B | Encaminhamento sem diagnóstico, urgência e fallback seguros |
| 6 | 4 | Parcial: texto da ficha nacional | E | Compartilhamento explícito de ficha pública sem dados pessoais; homologar entre aparelhos e ampliar tipos |
| 7 | 4 | Roadmap | E | URL estável, impressão legível e QR testado |
| 8 | 4 | Parcial: item e farmácia vinculados ao checklist PFPB | B | Homologar preparo, fontes e exceções na prática; ampliar serviços; sem atrasar urgência |
| 9 | 3 | Parcial: resumos por voz nas fichas | E | Iniciar/parar testados na web; homologar áudio e compatibilidade assistiva física; expandir guia |
| 10 | 3 | Parcial: controles de leitura e persistência implementados | B | Homologar zoom real, extremos do sistema e leitor de tela em aparelho |
| 11 | 6 | Roadmap | E | Sem coleta desnecessária e regras de representação conferidas |
| 12 | 5 | Parcial: primeiros cuidados | P/B | Revisão clínica do texto exposto e funcionamento offline seguro |
| 13 | 5 | Roadmap | P | Parceiro clínico/fonte regional; sem escolha automática de soro |
| 14 | 5 | Roadmap | E | Atalho abre ação correta sem prometer despacho de socorro |
| 15 | 5 | Roadmap | E | Tela simples validada sem triagem ou atraso de atendimento |
| 16 | 6 | Roadmap | P | Escopo revisado, texto efêmero e nenhuma inferência de prescrição |
| 17 | 6 | Parcial: elenco/regras | B | Gratuidade e requisitos atuais conferidos, sem desconto presumido |
| 18 | 6 | Parcial: representação PFPB conferida documentalmente | B | Revisão humana e teste prático das regras e exceções do programa exibido |
| 19 | 6 | Roadmap | P | Calendário oficial vigente e revisão profissional por público |
| 20 | 6 | Parcial: 32 temas | E | Fonte/data/limites mantidos ao compartilhar |
| 21 | 6 | Parcial: canais oficiais | E | Fonte e território revistos, sem garantia de elegibilidade |
| 22 | 6 | Roadmap | E | Definições simples revisadas sem mudar significado técnico |
| 23 | 2 | Parcial: gestão web por UF e recuperação testadas | B | Homologação prática e gestão nativa; cache, versão/tamanho e remoção explícitos |
| 24 | 2 | Parcial: cache/exportação | B | Instalação se oferecida, reabertura e atualização testadas |
| 25 | 1 | Parcial: fonte/data | B | Selo com critério, evidência e distinção entre origem e verificação |
| 26 | 1 | Parcial: hashes/commits | B | Versão efetiva, data e limite GitHub/snapshot transparentes |
| 27 | 2 | Parcial: adaptador local | E | Contrato, limites e operação validados antes de anunciar API pública |
| 28 | 1 | Parcial: dados estruturados | B | Redistribuição permitida, esquema e avisos das fontes preservados |
| 29 | 7 | Roadmap | E | Fila moderada, responsável e minimização antes de receber relatos |
| 30 | 7 | Parcial: contribuição | E | Histórico/avisos revistos e tarefa iniciante reproduzível |
| 31 | 7 | Roadmap | P | Revisão por falantes e parceria cultural; português pode lançar antes |
| 32 | 8 | Parcial: história no app | E | Conteúdo cultural com fonte e nenhuma identidade governamental |
| 33 | 8 | Roadmap | E | Evidências reais, limites e estágio explícitos no case |
| 34 | 8 | Roadmap | P | Roteiro clínico revisado, sem orientar espera ou viagem distante |
| 35 | 8 | Parcial: assets | E | Prints/copy da versão real, créditos e estado de publicação corretos |
| 36 | 8 | Parcial: kit aplicado | B | Assets aprovados, alternativa estática e movimento reduzido |
| 37 | 8 | Parcial: voz definida | B | Erros/vazios com próximo passo e sem promessas clínicas |

## O que bloqueia o MVP público e o que pode esperar

Bloqueiam: condições de distribuição e avisos do material incluído; procedência e limites dos dados; conteúdo de saúde exposto revisado ou reduzido a encaminhamento seguro; privacidade; acesso legível/navegável; teste prático dos ciclos no escopo publicado; URL pública e operação/rollback conferidos. Se houver distribuição Android, assinatura e teste físico são obrigatórios; bundle exportado não basta.

Podem esperar: voz de busca, QR/cartazes, API hospedada se o catálogo estático atende o MVP, vídeo/case/imprensa completos, comunidade e novos idiomas. #13, calendário clínico por idade, interpretação de receita, línguas indígenas e quaisquer dados pessoais autenticados dependem de validação/parceria própria: deixar fora do MVP não elimina o item do roadmap. Não criar API do SUS, vínculo institucional ou acesso a prontuário/filas por suposição.

## Próxima rodada concreta

Progresso de 02/12/2026: compartilhamento da ficha e preparo, checklist PFPB vinculado à farmácia, voz, preferências de leitura, histórico e gestão web por UF têm implementações parciais e testes documentados. A próxima continuidade deve conferir zoom real, navegação assistiva/teclado nos fluxos completos, recuperação de mapas externos e homologação prática. Não contar as implementações parciais como encerramento das metas 6, 8, 9, 10, 23 e 26.

Publicação web em VPS e distribuição Android/iOS têm etapas próprias no [perfil de prontidão](PRONTIDAO.md). Exportação web ou bundle JavaScript não equivalem a instalador assinado ou aprovação nas lojas. A [sprint de apresentação](SPRINT-2026-12-02.md) registra telas reais para o GitHub.

Começar pela revisão de acessibilidade e protótipo verificável de **Antes de sair/compartilhar** (10, 9, 8, 6), preservando capacidades existentes, enquanto se concluem transparência e gestão regional (26, 23). Usar fichas públicas e regras já verificadas, sem introduzir conteúdo clínico novo. Preparar a tarefa por teclado/leitor de tela, ampliar texto, conferir checklist e compartilhar entre dois aparelhos.

Essa antecipação de produto é autorizada e não altera a ordem de fechamento: primeiro registrar o teste prático da Base (entregas 1–2), depois homologar Produto (3–6) e por fim Lançamento (7–8). Recursos opcionais podem ser retirados do recorte de lançamento com pendência registrada; recursos inseguros não entram silenciosamente. Atualizar Estado de AGENTS ao concluir cada passo e levar entregas validadas à main em commits pequenos e descritivos em português.

Rodada posterior: recuperação de mapas externos implementada com nova tentativa, alternativa textual e testes de demora, resposta 503 e falta de conexão em celular/desktop. [Evidências](MAPAS-E-RECUPERACAO.md). Seguem pendentes zoom real, revisão assistiva e homologação prática.

Conferência posterior: zoom real do Chromium em 200% e 400% validado no percurso busca → checklist por teclado. Corrigida marcação por espaço na web. Os demais fluxos ampliados, contraste forçado e leitores de tela seguem pendentes; ver [método e limites](ZOOM-E-TECLADO.md).

Rodada posterior: contraste forçado emulado no Chromium corrigido e testado em quatro combinações de tema/tamanho. Ainda faltam temas reais do sistema, demais fluxos e homologação assistiva/física. [Método e capturas](CONTRASTE-FORCADO.md).
