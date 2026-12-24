# Mani — instruções para agentes de IA (Claude Code, Antigravity, Cursor)

App de saúde pública por módulos: soro antiveneno (offline) e remédio grátis pelo SUS/Farmácia Popular; depois vacina, UBS/UPA e direitos.
Repositório: `ruanalvesbuilder/mani` (abertura pública autorizada em 08/12/2026) · Licença: AGPL-3.0-only © Ruan Alves.
Arquivo mestre de todos os projetos: `../PROJETOS-MIT.md`.

## Leia antes de qualquer coisa
- `README.md` desta pasta: visão, escopo autorizado, roadmap em 3 ciclos, stack, passo a passo, riscos.
- Backend: Mula sem Cabeça + datasets em Python.

## Regras
- Seguir o **passo a passo** do README na ordem; um ciclo termina com teste prático antes do próximo.
- **Escopo ampliado explicitamente pelo mantenedor em 01/12/2026:** rede nacional 27 UFs, farmácias, guia local, vacinação/campanhas, contatos e navegação responsiva. Ideias além desta autorização vão ao roadmap; não inventar integração ou estoque.
- Segurança e LGPD desde o início: nenhuma chave no app/front nem no repositório (só `.env`, ignorado pelo Git); dados pessoais anonimizados.
- App em **Expo (React Native) + TypeScript**; testes automatizados nas regras principais.
- Commits pequenos, descritivos e em português. Entregas validadas devem chegar à main que a página padrão do GitHub mostra; atualizar o GitHub e explicar trabalho, validações e pendências ao mantenedor.
- Meta histórica do mantenedor: pelo menos 300 commits reais ao longo das entregas; as 37 propostas têm decisões próprias em docs/METAS.md. Não apresentar commits de planejamento como funcionalidades entregues; acompanhar contagem, qualidade e testes separadamente.
- Guia Mani determinístico local, sem LLM, diagnóstico ou tratamento; sem chat flutuante. Conversa só na sessão.
- Mobile: Início/Locais/Mani/Buscar/Perfil; Salvos em Perfil. Web: menu lateral a partir de 1000px. Preservar kit Colheita, Rubik e contraste por tema. O ícone de Mani é o símbolo oficial de mandioca em marca/fundo-claro|fundo-escuro/simbolo.png; não reutilizar a silhueta da mascote rejeitada como ícone de navegação.
- Campanhas mensais: mês automático com escolha manual, fontes oficiais e limites de conscientização. Contatos via tel:, sem SMS ou despacho integrado.
- Atualizador diário já ativo na main, com primeira execução confirmada; ele atualiza o GitHub. Site estático é snapshot: não anunciar atualização automática ou publicação sem novo deploy confirmado. Nunca incluir segredos no repositório.
- Consultar docs/ECOSSISTEMA-MIT.md antes de aproveitar projetos; pesquisa não significa código incorporado, e cada material mantém sua licença.
- Ao terminar um passo, atualizar a seção **Estado** abaixo.

## Estado

RETOMADA AUTORIZADA 19/12/2026: correção do atualizador PFPB (novo rótulo da data e 248 repetições idênticas consolidadas, sem aceitar cadastros conflitantes), base nacional renovada, resumo do calendário vacinal 2026 por cinco fases da vida e orientação sobre Dose Certa. Os dois conteúdos novos têm revisão editorial manual, fonte e data próprias; não são atualizados pelo job diário da rede. Dose Certa é implantação anunciada, sem lista de participantes/início confirmados, cálculo de doses ou recepção de receitas. Evidências finais em docs/RODADA-2026-12-19.md. Meta 19 parcial: resumo não equivale ao calendário integral, revisão profissional ou homologação física. Nenhuma integração TabNetBD implementada.
- [ ] Ciclo 1 — base (em andamento)
  - [x] Repositório privado e estrutura inicial (iniciado sob MIT; agora AGPL-3.0-only)
  - [x] Elenco Farmácia Popular: 41 itens, original e importação reproduzível
  - [x] Recorte de 8 unidades oficiais de soro de MT, com fonte e página
  - [x] Validador, busca tolerante e adaptador API testados
  - [x] Recuperação das saídas em falhas do atualizador e histórico agregado de diferenças; testes de perda de cobertura e falha tardia
  - [x] Coordenadas cadastrais das 8 unidades cruzadas com o CNES
  - [x] Rede nacional nas 27 UFs; contagens e hashes vigentes em data/rede-metadata.json
  - [x] Amostra documental independente em 27 UFs, hashes dos arquivos de origem e relatório recuperável em caso de falha; não equivale a validação de campo
  - [ ] Conferência integral de MT, amostras nacionais, validação de campo, Anvisa e RENAME
  - [ ] Revisão de fontes/licenças e teste prático dos dados
- [ ] Ciclo 2 — produto (telas antecipadas por autorização do usuário em 01/12/2026)
  - [x] Expo + TypeScript, cinco abas, busca, fichas, telefone e rota externa
  - [x] 192 prioritário, salvos em Perfil, fontes e privacidade
  - [x] Menu lateral desktop e cinco abas mobile com Mani central
  - [x] Guia local determinístico, contatos tel:, RSS vacinação e campanhas mensais
  - [x] Pedido automático de localização, ordenação por proximidade e busca sem permissão
  - [x] Exportação web, cache offline e bundle Android
  - [ ] Homologação em Android físico simples e acessibilidade
  - [x] Hierarquia acessível de títulos e fluxo busca/ficha somente por teclado testado na web mobile e desktop; homologação assistiva completa pendente
  - [x] Compartilhamento explícito de fichas da rede nacional com fonte/data, rota e alternativa textual; texto de soro/medicamento disponível; envio entre aparelhos e links públicos definitivos pendentes
  - [x] Checklist Antes de sair no elenco PFPB, por medicamento/fralda/absorvente, com fonte/data e representação específica; unificação com destino e teste prático pendentes
  - [x] Resumo opcional por voz nas fichas, parada ao sair e recuperação por texto; áudio e leitor de tela em aparelho físico pendentes
  - [x] Percurso item → farmácia → documentos, com contexto validado e preparo compartilhável por ação explícita; estoque e retirada não confirmados
  - [x] Letra grande e contraste no Perfil, preferências locais e reflow testado em 320 px; mensagens sem sobrepor dock; homologação assistiva/física pendente
  - [x] Identidade Colheita, Rubik, ícone e mascote; animação web com fallback
  - [ ] Pacote regional e sincronização pela Mula
  - [x] Gestão web por UF com tamanho/versão/data, verificação SHA-256, remoção e cache separado; gestão nativa/Mula e homologação prática pendentes
- [ ] Ciclo 3 — lançamento
  - [x] Galeria real mobile/desktop, sprint de apresentação e perfil de prontidão VPS/Android/iOS documentados em 02/12/2026
  - [x] Roadmap de expansão e checklist de publicação
  - [x] Checagem sem escrita do inventário/avisos e job Windows de referência; lacunas de licença conhecidas permanecem abertas
  - [x] Workflow de atualização preparado para 06:00 Cuiabá
  - [x] Workflow em main e primeira execução diária bem-sucedida; atualiza somente o GitHub
  - [x] CI push/PR main aprovada e prévia privada publicada; conferir revisão publicada antes de anunciar nova implantação
  - [ ] Backend hospedado, revisão final, distribuição Android assinada e publicação

Visão confirmada: utilidade pública de saúde para população geral, navegador e celular. Novos módulos em docs/ROADMAP.md. Abertura pública autorizada em 08/12/2026 como código experimental; não equivale ao lançamento do aplicativo.

Estado técnico da candidata: tipagem + 18 TS, 36 Python e 105 E2E aprovados; conferência visual local; web e bundle Android exportados. Os três ciclos permanecem abertos para aparelho físico, revisão de saúde, acessibilidade, APK/AAB assinado, backend e integrações autorizadas. Consultar docs/VOZ-DA-MANI.md e docs/CANDIDATA.md. Inventário de 480 dependências e 38 avisos de fontes com hashes registrados; revisar lacunas de jimp-compact e tr46 antes de distribuição pública.

Recuperação de mapas: endereço/contato preservados, recarga explícita e estados sem promessa de disponibilidade; 67 E2E aprovados localmente. Perfil distingue versão do catálogo das datas de cada fonte. Detalhes em docs/MAPAS-E-RECUPERACAO.md.

Checklist web corrigido para marcação por espaço e clique no rótulo, com controle HTML. Zoom real Chromium 200%/400% validado na busca e no checklist; não equivale a homologação assistiva geral. Evidências em docs/ZOOM-E-TECLADO.md.

Contraste forçado web: seleção/foco com cores de sistema, bordas e controle de leitura HTML exposto; quatro cenários Chromium aprovados, sem equivaler a teste dos temas reais do Windows ou auditoria assistiva. Evidências em docs/CONTRASTE-FORCADO.md.

structured-headers 0.4.1 substituído por 0.5.0 apenas no Expo CLI 58.1.22, com aviso integral e três testes de compatibilidade executados em ambos os jobs da CI. Reavaliar ao atualizar o CLI. Restam duas lacunas; ver docs/CONTROLE-DE-AVISOS.md.

Decisões do mantenedor em 02/12/2026: código próprio AGPL-3.0-only e missão de compartilhar melhorias; avisos de terceiros preservados. Comparação experimental de painel/caixa em /comparar-chat é autorizada e mantém a conversa em memória; não substitui o formato principal sem escolha. Superfícies de vidro solicitadas pelo mantenedor, com fallback sólido em leitura reforçada/cores forçadas e movimento reduzido. Sobre a Mani explica missão, fontes e offline. Docker/Compose da web testado localmente; VPS/HTTPS externo ainda pendentes.

Verificação web de versão: checagem explícita de 24h com página aberta/conectada, manual em Fontes, aviso adiável e reabertura por ação da pessoa; conversa não recarrega sozinha. Cache mantém atual+uma interface anterior e preserva namespace regional; instalação incompleta é recuperável. Cinco testes Node e quatro E2E de ciclo do worker; detalhes em docs/VERIFICACAO-DE-VERSAO.md. Não é deploy automático nem atualização garantida com app fechado/offline.

Compatibilidade selecionada: oito cenários Firefox/WebKit aprovados localmente, além de 79 Chromium; não equivale a aparelhos físicos. Ver docs/COMPATIBILIDADE.md.

Checklist web com contorno de tema e foco separado, cores de sistema no contraste forçado; 12 cenários direcionados e CI completa com 87 E2E aprovados. Prévia/Docker local na revisão 84ff2d5; ver docs/COMPATIBILIDADE.md e docs/ENTREGA-2026-12-02.md. Homologação física/assistiva pendente.

Gerador de avisos corrigido: licença própria lida do manifesto AGPL-3.0-only, textos dos terceiros preservados. Três testes de controle, CI com 87 E2E e 27 verificações Docker aprovados; prévia/Docker na revisão 6b0b079. Permanecem duas lacunas integrais; ver docs/CONTROLE-DE-AVISOS.md.

Compartilhamento de medicamento/soro com fonte/data, limites e cópia manual entregue; 18 regras e 93 E2E aprovados na CI c2e40de. Prévia/Docker na revisão c2999b6. Versão consultiva sem cadastro; rotas internas e dados pessoais futuros em docs/ROTAS-E-PERFIL-FUTURO.md. Meta 6 segue parcial por teste físico e links públicos definitivos.

Resumo operacional do atualizador distingue fonte, commit e deploy. Execução 47024597660 e CI da base d7b685c aprovadas; 36 Python, 18 regras, 93 E2E e 27 verificações Docker. Base/prévia conferidas em 03/12 UTC; consulta sem mudança cadastral. Ver docs/ATUALIZACAO-SEGURA.md.

PAUSA SOLICITADA PELO MANTENEDOR: encerrar após contornos, menu lateral recolhível/responsivo e vidro. Revisão b03c723 publicada e CI 47027059335 aprovada com 97 E2E. Aplicativo continua disponível; novas funcionalidades só após retomada explícita. Ideias e critérios públicos pendentes em docs/ROADMAP.md e docs/AJUSTES-FINAIS-E-PAUSA.md. Não perseguir a antiga contagem de commits como condição desta rodada.

ENCERRAMENTO ADICIONAL SOLICITADO: menu 280px/conteúdo amplo, seletores web próprios, gestão offline apenas em Fontes e IA opcional no Docker local concluídos. Qwen2.5 0.5B apenas gera acolhimento; passos fixos, urgência sem modelo, nenhuma VPS/IA hospedada. 105 E2E locais, 36 Python, 18 regras e cinco testes da API aprovados. Ver docs/IA-LOCAL-E-AJUSTES-FINAIS.md. Parar após registrar e disponibilizar esta revisão; retomar somente por nova solicitação.

CONFERÊNCIA FINAL 03/12/2026: atualização automática be2cc58 incorporada; 105 E2E, 36 Python, 18 regras, 13 Node e três testes de avisos aprovados. Docker/Caddy, web/Android e IA real local conferidos. Encerramento em docs/ENCERRAMENTO.md. Não iniciar novas frentes sem pedido do mantenedor. Repositório permanece privado; critérios de lançamento público continuam abertos.

RETOMADA 08/12/2026: abertura pública do código autorizada, apresentação de portfólio, autoria e créditos, modelos de bugs e PRs comunitários. Não confundir abertura do repositório com homologação do aplicativo. APK apenas avaliado/documentado, sem instalador gerado ou publicação em loja. Ver docs/ABERTURA-COMUNIDADE.md e docs/PORTFOLIO.md. Demais frentes seguem no roadmap.

APRESENTAÇÃO 08/12/2026: retirar o link de demonstração privado do ChatGPT Site do README, documentos e campo homepage no GitHub. Rodapé do README reúne Projeto/autoria, documentação, créditos e bugs/PRs. Licença permanece AGPL-3.0-only; a pergunta sobre MIT ainda não autoriza troca.

APRESENTAÇÃO AUTORAL 08/12/2026: autoria de Ruan Alves. Não inserir atribuições editoriais a perfis externos por terem servido de exemplo de organização. Apresentação focada na Mani, missão, inspiração, capturas, estrutura e colaboração. Preservar as atribuições de dependências, fontes e materiais realmente utilizados.

VERSÕES INDEPENDENTES 08/12/2026: forks podem seguir outro escopo, sem aprovação do mantenedor ou obrigação de enviar PR. Preservar autoria, avisos e obrigações da AGPL-3.0-only, com identificação da adaptação como independente. Escopo/revisão condicionam apenas integração ao projeto principal.

MISSÃO SOCIAL 08/12/2026: apresentação reforça ajudar pessoas, tornar informação pública compreensível e encontrável, e convidar a compartilhar melhorias com código aberto. Crítica construtiva à dificuldade de acesso à informação, sem alegar substituição do SUS, exclusividade ou cobertura integral.

ATALHOS 08/12/2026: topo do README com link em negrito para os modelos de issue e âncora para Bugs e pull requests. Preservar convite para contribuições dentro do escopo e liberdade de forks.

REVISÃO EDITORIAL 08/12/2026: README consolidado por assunto, sem repetir apresentação, autoria, missão e convite à contribuição em blocos distintos. Preservados prints, instalação, limites de cobertura/offline, atribuições e pendências; detalhes operacionais ficam nos documentos vinculados.

VALIDAÇÃO DA RETOMADA 19/12/2026: 19 TS, 39 Python, 16 Node e 111 E2E locais aprovados, com três omissões previstas; web/Android exportados, Docker/Caddy e 29 verificações HTTP aprovados, auditoria npm de produção sem vulnerabilidades. Atualizador remoto 50540022014 aprovado e commit automático 6b0a2af incorporado; CI da implementação em 50540022825. Conferir os resultados remotos vinculados em docs/RODADA-2026-12-19.md. Homologação física, profissional e assistiva integral permanece pendente.

RODADA 24/12/2026: direção visual "a raiz é o caminho" (docs/DESIGN.md) substitui vidro e relevo. Home com urgência, serviços e conversa; soro com 192 e primeiros cuidados antes das unidades; fichas com Ligar e rota no topo; nomes do CNES em caixa legível só na tela. Permissões Android reduzidas a internet e localização. APK de teste gerado em Docker local, sem publicação (docs/APK-TESTE.md). Pendentes: aparelho físico, teste com pessoas, revisão de saúde/assistiva, assinatura definitiva, backend e lançamento. Ver docs/RODADA-2026-12-24.md.
