# Mani — sua saúde, mais perto

**[Encontrou um bug? Abra uma issue](https://github.com/ruanalvesbuilder/mani/issues/new/choose)** · **[Faça um fork](https://github.com/ruanalvesbuilder/mani/fork)** · **[Bugs e contribuições: leia antes de enviar](#bugs-e-pull-requests)**

Aplicativo gratuito e independente de utilidade pública: encontrar serviços de saúde, entender como acessar, saber o que levar e chegar ao canal oficial. Feito para a população em geral, com uso simples no celular e no navegador.

> Mani é inspirada na lenda da origem da mandioca: a raiz que alimenta e sustenta. Código AGPL-3.0-only © Ruan Alves. Projeto aberto à comunidade.

Nossa missão é tornar a informação de saúde mais simples de encontrar e permitir que outras pessoas ampliem e compartilhem esses benefícios. [Missão e comunidade](docs/MISSAO.md) · [Por que AGPL 3.0](docs/LICENCA-E-COMUNIDADE.md).

## Grátis, aberto e feito para colaborar

**Desenvolvido por [Ruan Alves](https://github.com/ruanalvesbuilder).** A Mani é um projeto gratuito de utilidade pública e portfólio, aberto a pessoas que queiram estudar, adaptar e melhorar seus caminhos de acesso à saúde.

**Issues e pull requests dentro do escopo da Mani são bem-vindos:** código, acessibilidade, documentação, design e correções de dados com fontes verificáveis. Pull request é uma proposta de alteração; o mantenedor revisa antes de integrar. Abrir o código não concede acesso direto de escrita à main.

[Como contribuir](CONTRIBUTING.md) · [Relatar um bug](https://github.com/ruanalvesbuilder/mani/issues/new/choose) · [Case de portfólio](docs/PORTFOLIO.md) · [Roadmap](docs/ROADMAP.md) · [Segurança](SECURITY.md)

**Estágio: candidata experimental e consultiva.** A abertura do código não encerra a homologação de saúde, acessibilidade ou aparelhos físicos. Não há APK publicado nem aplicativo aprovado nas lojas. A rodada de produto foi encerrada em 03/12/2026; a retomada de 08/12 prepara a apresentação pública e a colaboração. Veja [encerramento técnico](docs/ENCERRAMENTO.md) e [abertura à comunidade](docs/ABERTURA-COMUNIDADE.md).

## Telas reais e sprint atual

O [percurso de retirada](docs/PERCURSO-RETIRADA.md) mantém o item escolhido até a farmácia, reúne documentos e destino e permite compartilhar o preparo por ação explícita, sem confirmar estoque.

Capturas da versão web exportada em 02/12/2026, com navegação adaptada a celular e computador. Veja a [galeria e validação da sprint](docs/SPRINT-2026-12-02.md) e o [perfil de prontidão para VPS, Android e iOS](docs/PRONTIDAO.md).

<p><img src="docs/imagens/inicio-final-celular.png" alt="Mani: início no celular com assinatura abaixo do nome" width="280"> <img src="docs/imagens/celular-medicamento.png" alt="Mani: ficha de medicamento no celular" width="280"></p>

![Mani no computador com menu lateral](docs/imagens/inicio-final-desktop.png)

## Plataforma

No Perfil, **Sobre a Mani** apresenta propósito, história, serviços e uso offline. **Comparar jeitos de conversar** permite testar painel lateral e caixa recolhível com a mesma conversa. [Capturas e evolução conversacional](docs/CONVERSA-OFFLINE-E-FONTES.md). A web tem [Docker/Compose testado localmente](docs/DOCKER-VPS.md); VPS externa e HTTPS ainda exigem configuração própria.

No Perfil, **Letra grande** amplia os textos e campos; **Mais contraste** reforça a leitura nos temas claro e escuro. Preferências ficam no dispositivo. [Alcance, capturas e testes de legibilidade](docs/PREFERENCIAS-DE-LEITURA.md).

Na web, **Fontes → Versão do aplicativo** permite verificar uma nova versão publicada. A rotina procura novidades com conexão e página aberta, sem recarregar a conversa automaticamente. Você pode adiar e reabrir depois. [Verificação diária, cache e limites](docs/VERIFICACAO-DE-VERSAO.md).

Uma base **Expo (React Native) + TypeScript** para navegador, Android e iOS. Backend na **Mula sem Cabeça** (projeto 06); datasets preparados e validados em Python. O Android já tem bundle exportável, mas ainda não tem APK/AAB assinado nem homologação em aparelho físico.

No celular, cinco abas: **Início · Locais · Mani · Buscar · Perfil**; Salvos fica em Perfil. Na web a partir de 1000px, um menu lateral substitui o rodapé. A Mani central abre um guia local de serviços, em tela própria, sem chat flutuante. A consulta não exige cadastro. Identidade Mani Colheita aprovada: logo, mascote, Rubik e paleta ameixa/terracota/folha/papel. A assinatura proposta, já aplicada na interface para avaliação, é **“Cuidado que cria raízes.”**

## Entrega atual — rede nacional e guia de serviços

O mantenedor ampliou explicitamente o escopo em 01/12/2026: além de Soro e Remédio, a Mani consulta a rede pública e farmácias nas **27 UFs**, oferece guia automático, vacinação e contatos. Os três ciclos continuam exigindo validação prática.

| Módulo | Implementado | Limites atuais |
| --- | --- | --- |
| Soro | Localização automática, proximidade, filtro por acidente/município, ficha, telefone, rota e 192 fixo | Recorte de 8 unidades em 7 municípios de MT; coordenadas cadastrais CNES; estoque não confirmado; referências para lagarta pendentes |
| Remédio | Busca tolerante, apresentação, fonte, documentos e acesso às farmácias participantes | 41 itens do elenco Farmácia Popular; marcas Anvisa e RENAME pendentes |
| Rede nacional | Farmácias PFPB e unidades CNES/SUS nas 27 UFs; filtros por município, tipo, nome/bairro e fichas com mapa/rota | Contagens e datas acompanham os metadados da versão. Coordenadas cruzadas são identificadas; as demais farmácias usam endereço. Cadastro não confirma disponibilidade |
| Mani | Guia determinístico local com caminhos para serviços, medicamentos, vacinação e contatos | Sem LLM, diagnóstico ou tratamento; conversa apenas na sessão, sem envio para modelo externo |
| Vacinação, campanhas e contatos | Notícias oficiais, unidades de imunização, 32 temas de conscientização nos 12 meses e números públicos por ligação | Notícia não confirma campanha local ou dose; ligação depende do dispositivo, sem despacho ou SMS |
| Comum | Salvos locais, fontes, privacidade, claro/escuro e cache web | Sem sincronização remota; precisa homologar Android físico |

Uma lista de referência **não confirma estoque, atendimento naquele momento ou horário de funcionamento**. Uma busca sem resultado **não significa ausência de cobertura pelo SUS**.

## Três ciclos

1. **Base:** fontes oficiais, dados, validação, atualização reproduzível e contrato da API.
2. **Produto:** telas, busca, fichas, localização opcional, acessibilidade e funcionamento offline.
3. **Lançamento:** revisão prática, ampliação da cobertura, integração com a Mula, publicação, prints e vídeo.

Os três continuam abertos. O usuário autorizou antecipar telas em 01/12/2026 enquanto a base é completada; isso não substitui os critérios práticos para encerrar os ciclos.

O [roadmap completo](docs/ROADMAP.md) planeja vacinação, sangue, órgãos e transplantes, UBS/UPA, direitos e outros serviços públicos. Cada nova entrega percorre os mesmos três ciclos. O [plano de lançamento](docs/LANCAMENTO.md) registra as pendências concretas.

## Rodar

Requer Node.js 24 LTS, npm e Python 3.12 ou superior.

```sh
npm ci
python -m pip install -r scripts/requirements.txt
npm run web
```

Para iniciar Expo em celular compatível: `npm start`. Para gerar o site e servir o resultado localmente:

```sh
npm run build
npm run preview
```

Abra `http://127.0.0.1:4173`. No celular físico, o servidor de desenvolvimento precisa estar acessível na rede local; `127.0.0.1` se refere ao próprio aparelho.

```sh
npm run check
python scripts/importar_farmacia.py
python scripts/importar_rede.py --baixar
python scripts/atualizar_campanhas.py
python scripts/importar_calendario.py
python scripts/validar_rede.py
python scripts/validar_dados.py --exigir-dados
python -m unittest discover -s tests -v
npx playwright install chromium firefox webkit
npm run test:e2e
npm run build:android --workspace @mani/app
```

A exportação Android é JavaScript + assets, não um instalador assinado. O build web fica em `apps/web/dist`; Android em `apps/web/dist-android`.

## Offline e atualização

Fichas de medicamentos, unidades da rede e referências de soro oferecem leitura opcional de um resumo pela voz do sistema, com parada explícita e ao sair da tela. O texto continua disponível. [Plataformas, testes e limites da leitura](docs/LEITURA-EM-VOZ.md).

Em Perfil → Fontes, a gestão de dados por estado mostra tamanho, data e versão do pacote salvo e oferece baixar/atualizar/remover. Os bytes são conferidos por SHA-256 antes de substituir a cópia anterior. O cache regional da web fica separado do cache da interface; mapas continuam online. [Funcionamento, testes e limites dos pacotes](docs/PACOTES-OFFLINE.md).

O atualizador agora restaura as saídas anteriores se um importador ou validador falhar. Compara registros por ID e conteúdo, conserva as últimas 30 verificações aprovadas e mostra data, diferenças e histórico na tela Fontes. A comparação não transforma correção cadastral em confirmação de abertura, fechamento ou estoque. Veja [recuperação e transparência](docs/ATUALIZACAO-SEGURA.md).

Os catálogos públicos vêm junto com o pacote. Salvos usam SQLite no aplicativo nativo e armazenamento local na web. Não persistimos buscas, localização, receitas ou prontuários.

A web exportada instala um service worker: o primeiro acesso e a conclusão do cache precisam de internet. Depois, a base pode reabrir offline. Os pacotes da rede são separados por UF; a consulta depende do carregamento do pacote disponível. Mapas externos, PDFs e portais continuam precisando de conexão. Atualizar relê os salvos e invalida a versão em memória para consultar novamente o pacote disponível. Sincronização versionada pela Mula e gestão nativa de download offline regional ainda estão pendentes; não há promessa de atualização instantânea de um cliente desconectado.

`scripts/atualizar_bases.py` baixa PFPB/CNES/IBGE, importa notícias de vacinação e valida os resultados; uma queda superior a 20% na contagem exige revisão. O workflow `.github/workflows/atualizar-bases.yml` está configurado para 10:00 UTC (**06:00 em Cuiabá**) e execução manual. Atualizador diário ativo na `main`, às 06:00 Cuiabá (10:00 UTC), com [primeira execução bem-sucedida](https://github.com/ruanalvesbuilder/mani/actions/runs/46801280073). Ele atualiza arquivos validados no GitHub; o Site estático é um snapshot e precisa de nova publicação para receber commits posteriores de dados. Não há deploy automático nem sincronização pela Mula. A prévia anterior dependia da conta do mantenedor e não é uma demonstração pública. Seu endereço foi retirado; não há URL pública de demonstração anunciada. O histórico da implantação permanece em [Entrega](docs/ENTREGA-2026-12-02.md). Abrir o código não publica o aplicativo nem gera Android assinado.

Campanhas seleciona o mês atual automaticamente, oferece os 12 meses e retorno ao atual. Os 32 temas são uma seleção importada da publicação PortosRio, com fonte e link ao calendário da Saúde; não representam todas as campanhas brasileiras, agenda municipal ou confirmação de atendimento.

Contatos disponíveis: **192, 190, 193, 199, 180, 100, 136 e 0800 722 6001**, com descrição e fonte. Os botões usam `tel:`; a Mani não recebe emergências nem envia pedidos de atendimento.

## Estrutura

- `apps/web`: cliente Expo para navegador e celular.
- `apps/api`: adaptador de consulta somente leitura para `/soro` e `/remedio`; ainda não montado no backend nem publicado.
- `data`: catálogos e PDFs oficiais preservados com hashes.
- `scripts`: importação, validação e preparação web offline.
- `tests`: validação de dados e fluxos de navegador.
- `docs`: fontes, contratos, navegação, roadmap e lançamento.

## Fontes, privacidade e cuidado

Para conferir se os avisos correspondem às dependências instaladas no ambiente Windows de referência: `npm run avisos:conferir`. Ao atualizar dependências, use `npm run avisos:gerar` e revise o diff. [Escopo da checagem e lacunas ainda abertas](docs/CONTROLE-DE-AVISOS.md).

Todo resultado mostra fonte e data. O botão **192** tem prioridade no módulo Soro. “Não é orientação médica” aparece em todas as telas. A Mani é independente e não se apresenta como órgão governamental.

Carteira de vacinação, histórico e lista pessoal de transplantes permanecem no canal oficial; não coletamos senha gov.br. Integrações pessoais futuras dependem de autorização e arquitetura própria de proteção de dados.

Veja [fontes e limites](docs/FONTES.md), [contrato de dados](docs/DADOS.md), [navegação](docs/NAVEGACAO.md), [ecossistema de projetos e licenças](docs/ECOSSISTEMA-MIT.md) e [como contribuir](CONTRIBUTING.md). O estudo do ecossistema não significa incorporação de código de terceiros. A licença AGPL-3.0-only vale para o código próprio; fontes e materiais externos mantêm suas condições de uso.

## Localização automática

Ao entrar no Início, em Locais ou Soro, a Mani solicita localização uma vez por sessão. Na rede nacional, sugere município/UF e permite alteração manual; distâncias em linha reta aparecem apenas para registros com coordenadas cadastrais. A referência municipal não representa o ponto de uma farmácia. Soro mostra as oito referências MT ordenadas, sem filtro padrão de 50 km; se nenhuma estiver até essa distância, avisa e oferece pronto atendimento local. Negar ou não conseguir localizar não bloqueia a consulta por município. Coordenadas do usuário ficam só na memória, sem envio ao backend ou gravação.

## Candidata técnica e voz da Mani

A [situação da candidata](docs/CANDIDATA.md) separa validação técnica de lançamento público: na conferência final de 03/12/2026, 18 testes TS, 36 Python e 105 E2E aprovados (três omissões previstas); exportação web e bundle Android gerados. [Evidências por revisão](docs/ENTREGA-2026-12-02.md), incluindo a revisão visual independente e o novo histórico das bases. Android físico, revisão profissional de saúde, acessibilidade e APK/AAB assinado continuam pendentes. A CI de push/PR main e o atualizador diário foram verificados no GitHub.

A [voz e história da Mani](docs/VOZ-DA-MANI.md) orientam a personagem acolhedora, direta e adulta. A origem da mandioca é apresentada como lenda, com referência Fiocruz; o guia local responde também a saudações e à história, sem autoridade clínica.

Atribuições: [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt), [inventário de 480 dependências](docs/DEPENDENCIAS.json) e [38 avisos obtidos nas fontes com hashes](licenses/origens.json). Antes da distribuição pública, revisar as lacunas integrais de `jimp-compact` e `tr46` descritas na candidata. Os 20 projetos do estudo MIT são candidatos, sem código transplantado nesta entrega; código próprio é AGPL-3.0-only.

## Plano das próximas entregas

O [plano de execução das 37 metas](docs/PLANO-DE-EXECUCAO.md) organiza Base, Produto e Lançamento em oito entregas, preserva o que já existe e define testes práticos para fechar cada ciclo. A próxima rodada prepara acessibilidade e Antes de sair/compartilhar enquanto conclui transparência e pacotes regionais; a antecipação de telas não encerra a Base. Traduções com parceiros e extensões clínicas podem ficar fora do MVP seguro em português. Planejamento não significa 37 funcionalidades concluídas.

Recuperação de mapas externos, alternativas sem conexão e limites dos eventos de carregamento: [evidências e capturas](docs/MAPAS-E-RECUPERACAO.md).

[Zoom real e teclado](docs/ZOOM-E-TECLADO.md): busca e checklist conferidos em 200% e 400% no Chromium desktop; marcação web funciona com barra de espaço.

[Contraste forçado do navegador](docs/CONTRASTE-FORCADO.md): cores de sistema, seleção e foco, com capturas e limites dos testes emulados.

## Documentação

| Assunto | Onde encontrar |
| --- | --- |
| Visão, processo e telas | [Case de portfólio](docs/PORTFOLIO.md) |
| Instalação web e Docker | [Docker/VPS](docs/DOCKER-VPS.md) |
| Fontes e limites dos dados | [Fontes](docs/FONTES.md) · [Contrato de dados](docs/DADOS.md) |
| Navegação e experiência | [Navegação](docs/NAVEGACAO.md) · [Voz da Mani](docs/VOZ-DA-MANI.md) |
| Próximos passos | [Roadmap](docs/ROADMAP.md) · [Prontidão Android/iOS](docs/PRONTIDAO.md) |
| Participação | [Como contribuir](CONTRIBUTING.md) · [Segurança](SECURITY.md) |

## Projeto

**Criada e desenvolvida por [Ruan Alves](https://github.com/ruanalvesbuilder).** A Mani nasceu para tornar a informação de saúde mais fácil de encontrar e entender. É um projeto gratuito de utilidade pública, independente do governo, com código aberto e espaço para a comunidade contribuir. [Nossa missão](docs/MISSAO.md).

### Uma causa maior: informação que chega às pessoas

A nossa missão é ajudar pessoas a encontrar e compreender os caminhos de acesso à saúde. Informação pública precisa ser útil para quem está procurando cuidado, inclusive para quem tem pouca familiaridade com tecnologia. Ninguém deveria precisar conhecer siglas ou percorrer vários portais para descobrir por onde começar.

A Mani nasce dessa inquietação: aproximar dados e serviços de quem precisa deles, com linguagem simples, fontes e limites claros. Queremos construir, em comunidade, uma ferramenta cada vez mais útil e cobrar que o acesso à informação seja tratado como parte do cuidado. Esse trabalho se soma aos serviços e aos profissionais do SUS.

### Créditos e uso

**Vamos espalhar o bem.** Se este projeto ajudar você a criar algo útil, compartilhe o que aprendeu e as melhorias que fizer. Deixe o código aberto para que outras pessoas também possam estudar, adaptar e levar esse benefício adiante. É esse o espírito da Mani: cuidado que cria raízes e alcança mais gente.

Ao adaptar ou redistribuir, preserve os avisos de autoria e licença aplicáveis e cumpra a AGPL-3.0-only do código próprio. Dependências, documentos, fontes e bases mantêm suas licenças. Veja [LICENSE](LICENSE), [avisos de terceiros](THIRD_PARTY_NOTICES.txt) e [licença e comunidade](docs/LICENCA-E-COMUNIDADE.md). Estrela no GitHub e divulgação são apoios voluntários, sem condição para usar o projeto.

### Sua versão, do seu jeito

Você pode fazer um fork (uma cópia do repositório) e criar sua própria versão, inclusive com objetivos e funcionalidades diferentes do escopo da Mani, sem pedir aprovação ao mantenedor. Não é obrigatório enviar essas mudanças de volta por pull request. Preserve os avisos de autoria e licença aplicáveis, identifique suas modificações e cumpra a AGPL-3.0-only, incluindo a disponibilização do código correspondente nas situações exigidas pela licença. Materiais de terceiros mantêm suas condições próprias. Identifique sua versão como independente, sem apresentá-la como a versão oficial da Mani.

### Bugs e pull requests

Abra uma issue com os passos, o resultado esperado, o que aconteceu e o navegador/aparelho. Imagens devem estar sem dados pessoais. Para erro de cadastro, informe fonte oficial e data. Não publique receitas, CPF, prontuários ou senhas. Falhas de segurança seguem o [canal privado](SECURITY.md). O repositório não atende emergências.

Aceitamos pull requests alinhados ao escopo da Mani. Cada proposta passa pela revisão do mantenedor antes de integrar a versão principal. Novos módulos ou mudanças de direção devem ser discutidos primeiro em uma issue e avaliados no roadmap; não há garantia de prazo de atendimento. Consulte [CONTRIBUTING.md](CONTRIBUTING.md).
