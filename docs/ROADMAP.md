# Roadmap da Mani — saúde pública, mais perto

## Rodada autorizada em 19/12/2026

Retomada explícita para recuperar o atualizador, renovar as bases, incluir resumo do calendário vacinal por fase da vida e orientação sobre Aqui Tem Dose Certa. [Escopo, fontes e validações](RODADA-2026-12-19.md). As pausas abaixo registram decisões de rodadas anteriores.

- Atualizador: aceitar os dois cabeçalhos oficiais de data e consolidar somente linhas PFPB integralmente idênticas, com contagem. Divergências por CNPJ continuam bloqueadas.
- Calendário: resumo editorial da referência 2026, com cinco fases, data/versão, documento completo e uso offline após instalar o cache. Revisão profissional e calendário integral seguem pendentes.
- Dose Certa: orientação sobre anúncio e implantação, sem presumir credenciamento, início de atendimento, estoque ou cálculo de doses.
- Próxima manutenção editorial: conferir calendário de 2027 e novas publicações de credenciamento. A rotina diária da rede não revisa automaticamente estes dois conteúdos.
- TabNetBD permanece em pesquisa futura; nenhuma API ou integração nova foi incorporada nesta rodada.

Atualizado em 02/12/2026. Visão confirmada pelo mantenedor: um aplicativo gratuito de utilidade pública que reúne serviços oficiais de saúde, com linguagem simples, identidade própria e acesso pelo navegador e pelo celular. Android usa a mesma base Expo + TypeScript. Kit Mani Colheita recebido e aprovado pelo mantenedor em 01/12/2026. Código próprio AGPL-3.0-only; avisos e condições de terceiros preservados.

**Fechamento desta rodada:** por orientação do mantenedor, encerrar após contornos, menu responsivo/recolhível e efeitos de vidro. Novas funcionalidades permanecem planejadas, sem início automático. [Entrega visual e critérios que continuam abertos](AJUSTES-FINAIS-E-PAUSA.md).

Rodada adicional autorizada: menu de 280px e conteúdo amplo, seletores próprios, retirada do bloco offline da busca e IA pequena testada apenas no Docker local. A geração livre de conteúdo de saúde foi descartada após erro real do modelo; a IA só acrescenta acolhimento, com passos fixos e urgência pelo guia. [Instalação, evidências e limites](IA-LOCAL-E-AJUSTES-FINAIS.md). Ao registrar esta entrega, parar novamente; VPS e demais integrações não serão iniciadas automaticamente.

## Abertura comunitária e Android — 08/12/2026

Retomada limitada à apresentação pública, autoria, créditos e contribuição por issues/PRs. O mantenedor autorizou tornar o repositório público como projeto experimental; isso não conclui o lançamento do serviço. [Registro e recomendação de APK](ABERTURA-COMUNIDADE.md) · [Case de portfólio](PORTFOLIO.md).

- [ ] Resolver revisão de licenças/fontes antes de distribuir binários.
- [x] Gerar APK de teste local com a chave de depuração, sem publicação. [Roteiro](APK-TESTE.md).
- [ ] Configurar assinatura definitiva e distribuir, com credenciais fora do Git.
- [ ] Homologar instalação, permissões, offline, navegação e acessibilidade em aparelho físico.
- [ ] Publicar release experimental com código correspondente e limites explícitos; loja permanece etapa posterior.

## Os três ciclos

O projeto continua com **3 ciclos por entrega**: base → produto → lançamento. Novos módulos entram em entregas posteriores, cada uma percorrendo os mesmos ciclos. Não há prazo de calendário prometido: dados, revisão de saúde e teste prático determinam a passagem.

| Ciclo | Resultado esperado | Critério para encerrar |
| --- | --- | --- |
| 1 — Base | Fontes, dados, validação, atualização reproduzível e contrato da API | Dados conferidos, licença/proveniência registradas, busca validada e teste prático dos dados |
| 2 — Produto | Telas, navegação, fichas, acessibilidade e uso offline | Fluxos testados no navegador e em Android físico simples, com e sem conexão |
| 3 — Lançamento | Cobertura declarada, hospedagem, Android, documentação e operação | Integração com Mula validada, revisão final dos dados, monitoramento e publicação preparados e executados |

Em 01/12/2026, o usuário autorizou antecipar telas e funções enquanto a base ainda é ampliada. Isso não encerra os ciclos 1 ou 2 nem substitui os testes práticos.

## Entrega atual — ampliação nacional autorizada

- [x] Monorepo, Expo + TypeScript e scripts em Python.
- [x] 41 itens importados do elenco Farmácia Popular de 31/08/2026, com fonte preservada.
- [x] Recorte inicial de 8 unidades em 7 municípios de MT, com página de origem; sem coordenadas ou estoque inventados.
- [x] Busca por princípio ativo, incluindo tolerância a erros de digitação.
- [x] Telas de início, busca, locais, salvos e perfil; fichas de unidade e medicamento.
- [x] Telefone, rota externa por endereço, fonte e data visíveis.
- [x] Compartilhamento explícito das fichas de medicamento e referências de soro, além da rede e preparo; cópia manual e limites de dados preservados. [Método](COMPARTILHAR-MODULOS.md). Envio entre aparelhos e links definitivos pendentes.
- [x] Botão 192 fixo nas consultas de Soro e na ficha da unidade.
- [x] Salvos locais, sem conta ou histórico de buscas.
- [x] Cache da versão web exportada; dados incluídos no pacote Android.
- [x] Adaptador de consulta somente leitura para `/soro` e `/remedio`, ainda sem serviço publicado.
- [x] Cruzar as oito unidades do piloto com coordenadas cadastrais do CNES e ordenar proximidade.
- [x] Solicitar localização automaticamente, tratar negativa/falha e ordenar referências; em Soro, avisar se nenhuma está até 50 km sem filtrar por padrão.
- [ ] Conferir integralmente MT, validar dados em campo e cruzar malha estadual.
- [x] Importar 27.538 farmácias participantes e 51.636 unidades CNES/SUS nas 27 UFs; cruzar coordenadas de 9.485 farmácias, conforme metadados consultados em 02/12/2026.
- [ ] Conferir amostras por UF, alterações de cadastro e regras de acesso com serviços locais.
- [ ] Cruzar registros Anvisa para nomes comerciais, concentração e apresentação sem inferir equivalência clínica.
- [ ] Incorporar RENAME com distinção entre presença na lista, componente de assistência e acesso real.
- [ ] Sincronizar bases regionais pelo backend Mula; atualização do conteúdo separada da atualização do app.
- [ ] Testar 30 receitas reais anonimizadas com apoio farmacêutico. As 30 consultas automatizadas atuais são sintéticas.
- [ ] Teste offline e de acessibilidade em celular Android físico simples.
- [x] Exercitar busca/checklist, retomada de conversa e recuperação offline em Firefox e WebKit automatizados; [cobertura selecionada e limites](COMPATIBILIDADE.md).
- [x] Reforçar a borda do checklist desmarcado no WebKit, com foco separado e cores do sistema em contraste forçado; conferência automatizada/visual delimitada, sem encerrar a homologação assistiva.
- [x] Aplicar kit Colheita, Rubik, ícone, mascote e animação web com redução de movimento; fallback estático nativo.
- [x] Ampliar a rede geral e farmácias para 27 UFs, por autorização explícita do mantenedor em 01/12/2026.
- [ ] Ampliar especificamente as referências de soro além das oito unidades MT, com conferência por fonte estadual.
- [x] Guia local determinístico em tela própria, sem LLM ou diagnóstico; navegação mobile Início/Locais/Mani/Buscar/Perfil e lateral desktop.
- [x] Notícias de vacinação por RSS oficial e contatos por tel:.
- [x] Seleção automática do mês atual, seletor de 12 meses e 32 temas de conscientização importados da PortosRio, com fonte e limites de oferta local.
- [ ] Revisar vigência e contexto editorial dos temas mensais antes de divulgação; a seleção não cobre todas as campanhas brasileiras.
- [x] Workflow diário na main, às 06:00 Cuiabá; [primeira execução concluída](https://github.com/ruanalvesbuilder/mani/actions/runs/46801280073). Atualiza somente arquivos no GitHub.
- [ ] Automatizar publicação do snapshot após atualização validada, com alerta e rollback; integração pela Mula continua pendente.
- [x] Prévia privada web versão 1 publicada; snapshot `c316dfc`.
- [ ] Lançamento público, operação contínua e pacote Android assinado homologado.

## Expansão priorizada

| Entrega | Módulos | Primeira capacidade útil | Dependências e limites |
| --- | --- | --- | --- |
| 2 | Vacinação e sangue | Notícias oficiais e localização CNES já disponíveis; completar calendários, campanhas, hemocentros e documentos de acesso | Confirmar fontes locais, horários e escopo de agendamento; carteira pessoal permanece no canal oficial |
| 3 | Órgãos, tecidos e medula | Explicar como acessar os serviços, localizar centrais e abrir consulta oficial de transplantes | Histórico, inscrição e posição na lista não são dados abertos; integração pessoal exige autorização formal e arquitetura específica |
| 4 | UBS, UPA e atenção básica | Rede CNES já consultável; conferir tipos, contatos e documentos por território | CNES identifica cadastro; não comprova atendimento naquele momento, fila, especialidade disponível ou unidade aberta |
| 5 | Direitos e acesso | Guias de documentos, saúde bucal, dignidade menstrual, reabilitação e serviços por público | Revisão por programa e território; não afirmar elegibilidade definitiva sem verificar as regras |
| 6 | Rede local e operação | Parcerias com municípios, confirmação por unidades e atualização comunitária moderada | Toda contribuição passa por revisão; estoque/horário só aparecem como confirmados com origem, responsável e validade |

Prioridades podem mudar conforme disponibilidade de dados e parceiros. Todo novo módulo precisa de fonte verificável, mantenedor de dados e um fluxo útil antes de virar botão na tela principal.

## Como interligar sem prometer integrações inexistentes

1. **Catálogo público:** busca por necessidade, município, serviço e documentos. Sem login.
2. **Encaminhamento oficial:** abrir o serviço responsável para vacinação, Hemovida, transplantes e outros fluxos autenticados. Identificar claramente que o usuário saiu da Mani.
3. **Integração autorizada:** avaliar APIs documentadas, convênios, consentimento, autenticação e proteção de dados antes de incorporar qualquer dado pessoal. Não coletar senha gov.br nem fazer scraping de contas autenticadas.

O Meu SUS Digital já reúne dados de vacinação, exames, medicamentos e transplantes. A Mani deve complementar esse serviço com descoberta por necessidade, orientação local, leitura fácil, fonte transparente e uso em conexão limitada, evitando duplicar prontuário.

## Ideias que dão personalidade e utilidade

- **“O que você precisa hoje?”** Organizar o acesso pela necessidade, mantendo os módulos como caminho secundário.
- **“Antes de sair”** Documentos, endereço, telefone, data da fonte e necessidade de confirmar atendimento reunidos na ficha.
- **Cobertura honesta:** mostrar o que está conferido, o que é parcial e quando o conteúdo foi consultado.
- **Pacote da região:** dados públicos baixados por UF, tamanho visível e atualização verificável; mapas offline dependem também dos tiles e licenças.
- **Acesso sem localização:** município digitado funciona mesmo com permissão negada.
- **Colaboração verificável:** propor correção e acompanhar revisão, sem publicar informação médica diretamente.
- **Acessibilidade primeiro:** fonte do sistema, contraste, leitor de tela, alvos grandes e funcionamento com uma mão.

Alertas pessoais, lembretes de vacinação, registro de doação e outros recursos que revelem dados de saúde não entram automaticamente: exigem uma decisão explícita de privacidade e armazenamento em uma entrega futura.

## Mapa inicial de fontes oficiais

Consulta em 01/12/2026:

- [Meu SUS Digital](https://www.gov.br/saude/pt-br/composicao/seidigi/meususdigital): serviços já existentes e acesso às informações pessoais no canal oficial.
- [Farmácia Popular](https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular): elenco e orientação de acesso.
- [Hospitais de referência para animais peçonhentos](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/hospitais-de-referencia): listas estaduais.
- [Vacinação](https://www.gov.br/saude/pt-br/vacinacao/): informação oficial e calendários.
- [Hemovida](https://www.gov.br/pt-br/servicos/consultar-o-guia-hemovida-para-obter-as-regras-para-doacao-de-sangue): serviço oficial de doação de sangue.
- [Guia Transplantes](https://www.gov.br/pt-br/servicos/consultar-no-guia-transplantes-as-informacoes-sobre-a-sua-posicao-na-fila-de-espera): acompanhamento pessoal no Meu SUS Digital.
- [Consulta ao Sistema Nacional de Transplantes](https://www.gov.br/pt-br/servicos/consultar-posicao-em-lista-de-espera-transplante-de-orgaos-e-corneas): canais e requisitos oficiais.
- [Dados abertos de estabelecimentos de saúde](https://www.gov.br/saude/pt-br/acesso-a-informacao/sic/dados-em-transparencia-ativa/seidigi): referência oficial do cadastro CNES, já usado no recorte nacional; não é integração com dados pessoais.

Não foi identificada nesta pesquisa uma API pública que autorize terceiros a ler a carteira pessoal ou a posição individual de transplantes. Ausência de identificação não prova inexistência: requer análise técnica e contato institucional na etapa de integração.

## Próximas entregas verificáveis

As [37 ideias do mantenedor](IDEIAS-37.md) estão registradas com estado real, dependências e critérios. A próxima entrega prioriza compartilhar ficha, Antes de sair, leitura pelo sistema, letra grande/contraste, pacote UF e transparência (itens 6, 8, 9, 10, 23 e 26); case e imprensa (33 e 35) avançam como documentação conforme a maturidade. Isso não implementa os 37 itens agora nem inclui módulos clínicos sem verificação no fechamento da candidata atual.

1. Homologar a rede nacional e o guia em celular simples: negativa de localização, cidades homônimas, coordenadas ausentes, teclado, leitor de tela, texto ampliado e claro/escuro.
2. Concluir operação de atualização com comparação de versões, alertas de falha, rollback e conferência editorial de campanhas; o atualizador GitHub já está ativo; validar implantação do snapshot e sua atualização separadamente.
3. Versionar pacotes regionais pela Mula: tamanho e data visíveis, download explícito, hash, atualização e recuperação offline; testar Android físico e gerar APK/AAB assinado.
4. Conferir Anvisa e RENAME com profissional farmacêutico, distinguindo registro sanitário, apresentação, elenco, componente e acesso real.
5. Entregar sangue e hemocentros com fontes locais, requisitos revisados e caminho oficial; desenvolver órgãos/tecidos/medula sem expor lista individual. Qualquer dado pessoal exige autorização formal, consentimento quando aplicável, autenticação, auditoria, minimização e responsabilidade definidas.
6. Abrir correções comunitárias moderadas com origem, revisão e data, sem publicação automática de alegações clínicas ou de estoque. Revisar licenças e atribuições a cada incorporação.

O [estudo do ecossistema](ECOSSISTEMA-MIT.md) prioriza referências para acessibilidade, testes e qualidade CNES; é pesquisa, não código incorporado. Avaliar cada candidato pelo ganho concreto, compatibilidade e licença da revisão escolhida, preservando avisos e contribuindo correções quando possível.

## Candidata e personalidade

[VOZ-DA-MANI.md](VOZ-DA-MANI.md) registra acolhimento e história com fonte Fiocruz; o guia local já inclui saudações e apresentação da personagem, sem avaliação clínica. Evolução conversacional exige escopo e avaliação próprios, sem presumir LLM ou integração pessoal.

Evidência técnica atual: tipagem, 8 TS, 14 Python e 22 E2E aprovados; revisão visual ship e exportações web/Android. Primeira CI e atualizador diário passaram; prévia privada versão 1 publicada em prévia privada histórica (endereço retirado), snapshot `c316dfc`. Não é lançamento público. Os critérios de campo, saúde, acessibilidade, assinatura, backend e parceria continuam abertos. A [candidata](CANDIDATA.md) e o [checklist](LANCAMENTO.md) detalham limites. Revisar as três lacunas de avisos integrais e condições dos dados antes da distribuição pública; 20 projetos pesquisados não significam código incorporado.

## Plano das próximas entregas

O [plano de execução das 37 metas](PLANO-DE-EXECUCAO.md) organiza Base, Produto e Lançamento em oito entregas, preserva o que já existe e define testes práticos para fechar cada ciclo. A próxima rodada prepara acessibilidade e Antes de sair/compartilhar enquanto conclui transparência e pacotes regionais; a antecipação de telas não encerra a Base. Traduções com parceiros e extensões clínicas podem ficar fora do MVP seguro em português. Planejamento não significa 37 funcionalidades concluídas.

## Solicitações posteriores — comunidade, conversa e VPS

Solicitação de 02/12/2026: manter a candidata consultiva e planejar rotas internas, perfil opcional e acesso futuro a cartão SUS/dados pessoais. [Pesquisa, fases e critérios](ROTAS-E-PERFIL-FUTURO.md). Rotas podem ser prototipadas sem conta; acesso pessoal depende de integração oficial elegível, sem promessa de API pública ou parceria. Nenhum cadastro pessoal foi implementado.

O código próprio passa a AGPL-3.0-only por decisão do mantenedor; [missão e motivo](LICENCA-E-COMUNIDADE.md). Sobre e comparação funcional do chat, contexto local por região e acabamento de vidro foram implementados; a escolha do formato definitivo permanece em avaliação. [Conversa, offline, LLM opcional e novas fontes](CONVERSA-OFFLINE-E-FONTES.md) separa entregas das próximas etapas. O [Docker da web](DOCKER-VPS.md) foi preparado e testado localmente; domínio/HTTPS, VPS externa e publicação automática após a atualização diária seguem pendentes. Não altera os critérios práticos dos três ciclos.
