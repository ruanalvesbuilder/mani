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
- [ ] Ciclo 1 — base (em andamento)
  - [x] Repositório privado e estrutura inicial (iniciado sob MIT; agora AGPL-3.0-only)
  - [x] Elenco Farmácia Popular: 41 itens, original e importação reproduzível
  - [x] Recorte de 8 unidades oficiais de soro de MT, com fonte e página
  - [x] Validador, busca tolerante e adaptador API testados
  - [x] Recuperação das saídas em falhas do atualizador e histórico agregado de diferenças; testes de perda de cobertura e falha tardia
  - [x] Coordenadas cadastrais das 8 unidades cruzadas com o CNES
  - [x] Rede nacional nas 27 UFs; contagens e hashes vigentes em data/rede-metadata.json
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
  - [x] Identidade Colheita, Rubik, ícone e mascote; animação web com fallback
  - [ ] Pacote regional e sincronização pela Mula
- [ ] Ciclo 3 — lançamento
  - [x] Roadmap de expansão e checklist de publicação
  - [x] Workflow de atualização preparado para 06:00 Cuiabá
  - [x] Workflow em main e primeira execução diária bem-sucedida; atualiza somente o GitHub
  - [x] CI push/PR main aprovada e prévia privada publicada; conferir revisão publicada antes de anunciar nova implantação
  - [ ] Backend hospedado, revisão final, distribuição Android assinada e publicação

Visão confirmada: utilidade pública de saúde para população geral, navegador e celular. Novos módulos em docs/ROADMAP.md. Abertura pública autorizada em 08/12/2026 como código experimental; não equivale ao lançamento do aplicativo.

Estado técnico da candidata: tipagem + 18 TS, 36 Python e 105 E2E aprovados; conferência visual local; web e bundle Android exportados. Os três ciclos permanecem abertos para aparelho físico, revisão de saúde, acessibilidade, APK/AAB assinado, backend e integrações autorizadas. Consultar docs/VOZ-DA-MANI.md e docs/CANDIDATA.md. Inventário de 480 dependências e 38 avisos de fontes com hashes registrados; revisar lacunas de jimp-compact e tr46 antes de distribuição pública.

Verificação web de versão implementada com página aberta/conectada, limite explícito de 24h, ação manual em Fontes e aviso adiável. Preserva conversa até reabrir e mantém cache anterior/regional. Não é deploy automático nem sincronização fechada/offline; ver docs/VERIFICACAO-DE-VERSAO.md e o Estado de AGENTS.md.

Compatibilidade selecionada: oito cenários Firefox/WebKit aprovados localmente, além de 79 Chromium; não equivale a aparelhos físicos. Ver docs/COMPATIBILIDADE.md.

Checklist web com contorno de tema e foco separado, cores de sistema no contraste forçado; 12 cenários direcionados e CI completa com 87 E2E aprovados. Prévia/Docker local na revisão 84ff2d5; ver docs/COMPATIBILIDADE.md e docs/ENTREGA-2026-12-02.md. Homologação física/assistiva pendente.

Gerador de avisos corrigido: licença própria lida do manifesto AGPL-3.0-only, textos dos terceiros preservados. Três testes de controle, CI com 87 E2E e 27 verificações Docker aprovados; prévia/Docker na revisão 6b0b079. Permanecem duas lacunas integrais; ver docs/CONTROLE-DE-AVISOS.md.

Compartilhamento de medicamento/soro com fonte/data, limites e cópia manual entregue; 18 regras e 93 E2E aprovados na CI c2e40de. Prévia/Docker na revisão c2999b6. Versão consultiva sem cadastro; rotas internas e dados pessoais futuros em docs/ROTAS-E-PERFIL-FUTURO.md. Meta 6 segue parcial por teste físico e links públicos definitivos.

Resumo operacional do atualizador distingue fonte, commit e deploy. Execução 47024597660 e CI da base d7b685c aprovadas; 36 Python, 18 regras, 93 E2E e 27 verificações Docker. Base/prévia conferidas em 03/12 UTC; consulta sem mudança cadastral. Ver docs/ATUALIZACAO-SEGURA.md.

PAUSA SOLICITADA PELO MANTENEDOR: encerrar após contornos, menu lateral recolhível/responsivo e vidro. Revisão b03c723 publicada e CI 47027059335 aprovada com 97 E2E. Aplicativo continua disponível; novas funcionalidades só após retomada explícita. Ideias e critérios públicos pendentes em docs/ROADMAP.md e docs/AJUSTES-FINAIS-E-PAUSA.md. Não perseguir a antiga contagem de commits como condição desta rodada.

ENCERRAMENTO ADICIONAL SOLICITADO: menu 280px/conteúdo amplo, seletores web próprios, gestão offline apenas em Fontes e IA opcional no Docker local concluídos. Qwen2.5 0.5B apenas gera acolhimento; passos fixos, urgência sem modelo, nenhuma VPS/IA hospedada. 105 E2E locais, 36 Python, 18 regras e cinco testes da API aprovados. Ver docs/IA-LOCAL-E-AJUSTES-FINAIS.md. Parar após registrar e disponibilizar esta revisão; retomar somente por nova solicitação.

CONFERÊNCIA FINAL 03/12/2026: atualização automática be2cc58 incorporada; 105 E2E, 36 Python, 18 regras, 13 Node e três testes de avisos aprovados. Docker/Caddy, web/Android e IA real local conferidos. Encerramento em docs/ENCERRAMENTO.md. Não iniciar novas frentes sem pedido do mantenedor. Repositório permanece privado; critérios de lançamento público continuam abertos.

RETOMADA 08/12/2026: abertura do código e apresentação pública autorizadas. Issues/PRs são bem-vindos e revisados pelo mantenedor. Autoria, créditos, bugs e case de portfólio atualizados. APK avaliado, sem build assinado. Ver docs/ABERTURA-COMUNIDADE.md. Registros anteriores de privacidade são históricos.

RODADA 24/12/2026: direção visual "a raiz é o caminho" (docs/DESIGN.md) substitui vidro e relevo. Home com urgência, serviços e conversa; soro com 192 e primeiros cuidados antes das unidades; fichas com Ligar e rota no topo; nomes do CNES em caixa legível só na tela. Permissões Android reduzidas a internet e localização. APK de teste gerado em Docker local, sem publicação (docs/APK-TESTE.md). Pendentes: aparelho físico, teste com pessoas, revisão de saúde/assistiva, assinatura definitiva, backend e lançamento. Ver docs/RODADA-2026-12-24.md.
