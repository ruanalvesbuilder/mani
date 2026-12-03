# Candidata a lançamento — Mani

Esta é uma candidata técnica para avaliação privada. Não é a declaração de encerramento dos três ciclos nem de homologação clínica, Android físico ou lançamento público.

## O que pode ser avaliado

Web mobile com Início, Locais, Mani, Buscar e Perfil; desktop com menu lateral. Salvos e contatos públicos ficam no Perfil. O símbolo oficial da mandioca identifica o chat central. O guia local apresenta a voz e a história da Mani, ajuda a encontrar serviços e dá prioridade aos contatos de urgência, sem diagnóstico ou tratamento.

Consulta interna de 41 itens Farmácia Popular, farmácias participantes, rede CNES/SUS nas 27 UFs, fichas, endereços, mapas externos incorporados e rotas. Soro segue com oito referências verificadas no piloto MT. Trinta e duas campanhas de conscientização cobrem os 12 meses com seleção automática do mês; notícias de vacinação são importadas de RSS oficial. Cadastro e notícia não confirmam estoque, horário, vaga ou ação local.

## Evidências

- Tipagem TypeScript e dezoito testes de regras/API passaram.
- Trinta e seis testes Python passaram, incluindo integridade dos 27 pacotes regionais, hashes de avisos e recuperação das saídas em falhas da atualização.
- Cento e cinco testes de navegador passaram localmente: 97 Chromium e oito de compatibilidade selecionada Firefox/WebKit. Há três omissões de plataforma: uma verificação exclusivamente mobile no projeto desktop e dois cenários de zoom desktop na configuração móvel. Incluem localização negada, geolocalização paulista, cache offline, chat, medicamentos, ficha/mapa, campanhas, transparência e estados acessíveis. [Cobertura entre motores](COMPATIBILIDADE.md) e [compartilhamento dos módulos](COMPARTILHAR-MODULOS.md).
- Exportação web e bundle Android foram gerados. Bundle não é APK/AAB assinado.
- Rodadas anteriores receberam parecer independente **ship**. O refinamento posterior de superfícies e conversa foi conferido localmente, sem um novo parecer independente. Isso não certifica o conteúdo do provedor de mapas nem constitui auditoria completa de acessibilidade.
- `npm audit --omit=dev --audit-level=low` não apontou vulnerabilidades conhecidas no momento da conferência. Não é garantia permanente.
- A [primeira execução do atualizador no GitHub](https://github.com/ruanalvesbuilder/mani/actions/runs/46801280073) terminou com sucesso. Agenda configurada: 10:00 UTC / 06:00 America/Cuiaba.

## Dados e implantação

O workflow diário atualiza arquivos validados na `main`. O build estático publicado é uma fotografia desses arquivos: commits posteriores de dados precisam de nova publicação da prévia. Atualização no GitHub não deve ser apresentada como sincronização automática do site hospedado. A integração contínua de dados com a Mula e a implantação automática ficam no roadmap.

O manifesto da prévia privada está em `.openai/hosting.json`. `npm run build` prepara `apps/web/dist`; `node scripts/preparar_sites.mjs` copia a exportação para `dist`, utilizada pelo empacotador Sites. O ID do projeto pode ser versionado; credenciais temporárias nunca entram em arquivos ou commits.

## Atribuições

Código próprio: [AGPL-3.0-only](../LICENSE), Ruan Alves. `THIRD_PARTY_NOTICES.txt` preserva avisos encontrados na árvore npm de produção instalada, incluindo ferramentas de build. `docs/DEPENDENCIAS.json` registra versões e arquivos; `licenses/origens.json` vincula avisos ausentes do pacote npm a fontes verificadas e hashes. Rubik mantém sua licença OFL. Materiais governamentais e mapas têm condições próprias.

Duas lacunas de aviso integral no empacotamento npm precisam de revisão antes da distribuição pública: `jimp-compact@0.16.1` e `tr46@0.0.3`. `structured-headers` passou para `0.5.0`, com aviso integral publicado e override/testes específicos do Expo CLI; [método e limites](CONTROLE-DE-AVISOS.md). A ausência de arquivo no pacote não autoriza inventar um titular. Veja as evidências em `licenses/`. A licença raiz de ferramentas como Hermes não substitui os avisos adicionais dos binários.

Os [20 projetos pesquisados](ECOSSISTEMA-MIT.md) são candidatos separados das dependências efetivamente usadas. Nenhum código foi transplantado desses candidatos nesta entrega.

## Critérios para lançamento público

Homologação por amostra e revisão profissional do conteúdo de saúde; revisão das condições das fontes e das lacunas de avisos; Android físico, acessibilidade e build assinado; domínio e operação com atualização/alerta/rollback; publicação e conferência na URL final. Esses itens permanecem em [LANCAMENTO.md](LANCAMENTO.md) e [ROADMAP.md](ROADMAP.md), sem alegar acesso pessoal ao SUS ou parceria inexistente.

Rodada visual encerrada e desenvolvimento pausado por solicitação do mantenedor, após menu/contornos/efeitos. [Capturas e limites](AJUSTES-FINAIS-E-PAUSA.md). A disponibilidade da prévia não encerra os critérios públicos acima.

IA opcional local e ajustes finais adicionais: [escopo, teste real e limitações](IA-LOCAL-E-AJUSTES-FINAIS.md). Não há servidor de IA hospedado. Encerramento renovado por solicitação do mantenedor.
