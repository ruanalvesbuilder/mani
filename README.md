# Mani — sua saúde, mais perto

**[Abra uma issue](https://github.com/ruanalvesbuilder/mani/issues/new/choose)** · **[Faça um fork](https://github.com/ruanalvesbuilder/mani/fork)** · **[Como contribuir](#bugs-e-pull-requests)**

Aplicativo gratuito de utilidade pública para encontrar serviços de saúde, consultar documentos necessários e acessar contatos e rotas. Funciona no navegador e tem base compartilhada para celular, sem exigir cadastro.

**Versão experimental e consultiva.** O código está público; a revisão profissional de saúde, a homologação em aparelhos físicos e a distribuição nas lojas continuam pendentes. Não há APK publicado nem demonstração pública hospedada anunciada.

## O que você encontra

| Módulo | Recursos | Cobertura e limites |
| --- | --- | --- |
| Remédios | Busca, apresentação, documentos e acesso às farmácias participantes | 41 itens do elenco Farmácia Popular; Anvisa e RENAME ainda não integradas |
| Rede de saúde | Farmácias PFPB e unidades CNES/SUS, filtros por município, fichas, telefone e mapa/rota | 27 UFs; datas e contagens em [rede-metadata.json](data/rede-metadata.json); coordenadas cadastrais quando disponíveis |
| Soro | Referências por acidente e município, proximidade, ficha e atalho 192 | Recorte de 8 unidades em 7 municípios de Mato Grosso; referências para lagarta pendentes |
| Guia Mani | Conversa local que encaminha para serviços | Determinístico, sem diagnóstico ou tratamento; conversa mantida apenas na sessão |
| Vacinação e campanhas | Resumo do calendário por fase da vida, notícias oficiais, unidades de imunização e seleção automática/manual do mês | Referência vacinal 2026 com revisão manual, fonte e acesso ao calendário completo; sem carteira pessoal ou confirmação de doses locais |
| Aqui Tem Dose Certa | Orientação interna sobre a ação anunciada e requisitos informados para a receita | Implantação anunciada; lista de participantes e início do atendimento não confirmados pela Mani |
| Contatos públicos | Descrições e atalhos de ligação | 192, 190, 193, 199, 180, 100, 136 e 0800 722 6001; sem SMS ou despacho integrado |

**Cadastros não confirmam estoque, vaga, horário ou atendimento atual.** Uma busca sem resultado não significa ausência de cobertura pelo SUS. A Mani é independente do governo e não substitui avaliação profissional. Em emergência, ligue **192**.

## Telas e experiência

Capturas reais da versão web de 24/12/2026, em 390 e 1440 px. Não representam um APK instalado.

<p><img src="docs/imagens/raiz-inicio-celular.png" alt="Início com urgência em vermelho e serviços ligados pela raiz" width="240"> <img src="docs/imagens/raiz-soro-celular.png" alt="Soro com 192 e três passos numerados antes das unidades" width="240"> <img src="docs/imagens/raiz-locais-celular.png" alt="Busca de unidades do SUS com fonte e data" width="240"></p>

<p><img src="docs/imagens/raiz-medicamento-celular.png" alt="Ficha de medicamento do Farmácia Popular" width="240"> <img src="docs/imagens/raiz-ficha-local-celular.png" alt="Ficha de unidade pública com Ligar e Traçar rota" width="240"> <img src="docs/imagens/raiz-inicio-celular-escuro.png" alt="Início no tema escuro" width="240"></p>

![Mani no computador com menu lateral](docs/imagens/raiz-inicio-desktop.png)

A raiz da mandioca é o caminho: liga os serviços e numera o que fazer em uma urgência. A [direção visual](docs/DESIGN.md) explica as escolhas.

No celular, a navegação tem cinco abas: **Início · Locais · Mani · Buscar · Perfil**. A partir de 1000px, o menu lateral ocupa o lugar do rodapé. Salvos, letra grande, contraste, fontes e informações do projeto ficam no Perfil. As fichas oferecem compartilhamento, leitura por voz e preparo para a visita. Veja a [galeria](docs/SPRINT-2026-12-02.md) e o [percurso de retirada](docs/PERCURSO-RETIRADA.md).

A localização é solicitada uma vez por sessão e pode ser recusada: a consulta por município continua disponível. Distâncias são em linha reta, apenas onde há coordenadas cadastradas; o centro do município não é tratado como posição de uma farmácia. A posição da pessoa fica somente em memória.

## Executar localmente

Requer Node.js 24 LTS, npm e Python 3.12 ou superior.

```sh
npm ci
python -m pip install -r scripts/requirements.txt
npm run web
```

Para iniciar o Expo: `npm start`. O aparelho físico precisa alcançar o servidor pela rede local. Para exportar e conferir a web:

```sh
npm run build
npm run preview
```

Abra `http://127.0.0.1:4173`. A saída fica em `apps/web/dist`. Há também um [roteiro Docker/Compose](docs/DOCKER-VPS.md), testado localmente; VPS e HTTPS externo exigem configuração própria.

Para testar em um Android, há um [roteiro de APK local](docs/APK-TESTE.md), sem loja e sem assinatura definitiva.

### Atualizar dados e validar

Para renovar a rede e as publicações com restauração das saídas em caso de falha, execute `python scripts/atualizar_bases.py`. Calendário vacinal e Dose Certa têm revisão editorial manual; suas datas ficam em Perfil → Fontes. [Rodada de manutenção e novas orientações](docs/RODADA-2026-12-19.md).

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

A exportação Android gera JavaScript e assets em `apps/web/dist-android`, não um instalador assinado. Na conferência de 03/12/2026 passaram 18 regras TypeScript, 36 testes Python e 105 E2E, com três omissões previstas. Evidências e limites estão em [ENCERRAMENTO.md](docs/ENCERRAMENTO.md).

## Dados, offline e privacidade

O primeiro acesso e a instalação do cache web precisam de internet. Depois, a interface e os dados carregados podem reabrir offline. Os pacotes da rede são separados por UF; em **Perfil → Fontes → Gerenciar dados neste aparelho**, é possível conferir tamanho, versão e data, atualizar ou remover a cópia local. A integridade é verificada por SHA-256. Mapas, rotas, PDFs e portais externos dependem de conexão.

O atualizador diário executa às **06:00 de Cuiabá (10:00 UTC)**, valida as fontes e registra os resultados no GitHub. Uma falha restaura as saídas anteriores; quedas superiores a 20% na contagem exigem revisão. **Atualizar o repositório não publica o site:** cada implantação usa seu próprio snapshot. A verificação de versão do cliente requer página aberta e conectada e não recarrega a conversa sozinha. [Atualização segura](docs/ATUALIZACAO-SEGURA.md) · [Pacotes offline](docs/PACOTES-OFFLINE.md) · [Versão da interface](docs/VERIFICACAO-DE-VERSAO.md).

Salvos e preferências ficam no dispositivo. Buscas e localização não são persistidas; a Mani não coleta prontuários, receitas ou senha gov.br. Serviços pessoais, como carteira de vacinação, permanecem nos canais oficiais. Condições de fontes e conteúdos estão em [FONTES.md](docs/FONTES.md).

## Estrutura técnica

| Caminho | Responsabilidade |
| --- | --- |
| `apps/web` | Interface Expo, React Native e TypeScript para web e celular |
| `apps/api` | Adaptador de leitura para soro e remédio, ainda sem implantação na Mula sem Cabeça |
| `data` | Catálogos, metadados e fontes oficiais preservadas com hashes |
| `scripts` | Importação e validação em Python; preparação e controles web |
| `services/ia` | Serviço opcional para o Docker local: modelo limitado ao acolhimento, passos fixos e urgências sem modelo; nenhuma IA hospedada |
| `tests` | Regras, validação de dados e fluxos de navegador |
| `docs` | Decisões, evidências, contratos e planejamento |

## Próximos passos

As entregas seguem três ciclos: **base → produto → lançamento**. Permanecem abertos os critérios de revisão das fontes, saúde, acessibilidade, aparelho físico, operação externa e Android assinado. As 37 propostas têm decisões e prioridades próprias; não são funcionalidades integralmente entregues. Consulte o [roadmap](docs/ROADMAP.md), o [plano de execução](docs/PLANO-DE-EXECUCAO.md) e a [prontidão por plataforma](docs/PRONTIDAO.md).

## Documentação

| Assunto | Referências |
| --- | --- |
| Produto e identidade | [Case de portfólio](docs/PORTFOLIO.md) · [Navegação](docs/NAVEGACAO.md) · [Voz e história](docs/VOZ-DA-MANI.md) |
| Dados | [Contrato](docs/DADOS.md) · [Mapas e recuperação](docs/MAPAS-E-RECUPERACAO.md) |
| Acessibilidade | [Preferências de leitura](docs/PREFERENCIAS-DE-LEITURA.md) · [Voz](docs/LEITURA-EM-VOZ.md) · [Zoom e teclado](docs/ZOOM-E-TECLADO.md) · [Contraste forçado](docs/CONTRASTE-FORCADO.md) |
| Operação | [Lançamento](docs/LANCAMENTO.md) · [Histórico de implantação](docs/ENTREGA-2026-12-02.md) · [Ajustes e IA local](docs/IA-LOCAL-E-AJUSTES-FINAIS.md) |
| Comunidade | [Contribuir](CONTRIBUTING.md) · [Segurança](SECURITY.md) · [Abertura do código](docs/ABERTURA-COMUNIDADE.md) |

## Projeto e missão

**Criada e desenvolvida por [Ruan Alves](https://github.com/ruanalvesbuilder).** O nome é inspirado na lenda da origem da mandioca, e a identidade Colheita traduz a assinatura **“Cuidado que cria raízes.”**

Ninguém deveria precisar conhecer siglas ou percorrer vários portais para descobrir onde procurar cuidado. Queremos tornar a informação pública compreensível e encontrável, inclusive para quem tem pouca familiaridade com tecnologia. Esse trabalho se soma aos serviços e aos profissionais do SUS. [Nossa missão](docs/MISSAO.md).

### Créditos e uso

**Vamos espalhar o bem.** Se a Mani ajudar você a criar algo útil, compartilhe o aprendizado e as melhorias. Deixe o código aberto para que esse benefício alcance outras pessoas.

O código próprio usa **AGPL-3.0-only © Ruan Alves**. Ao adaptar ou redistribuir, preserve os avisos aplicáveis, identifique suas modificações e disponibilize o código correspondente nas situações exigidas pela [licença](LICENSE). Dependências, fontes e materiais externos mantêm suas condições, registradas nos [avisos de terceiros](THIRD_PARTY_NOTICES.txt). [Por que escolhemos AGPL](docs/LICENCA-E-COMUNIDADE.md).

O inventário de 480 dependências e os 38 avisos de fontes têm hashes registrados. Permanecem duas lacunas integrais, `jimp-compact` e `tr46`, a revisar antes de distribuir binários. Use `npm run avisos:conferir` para conferir e `npm run avisos:gerar` ao atualizar dependências. [Controle de avisos](docs/CONTROLE-DE-AVISOS.md). Os projetos do [estudo de ecossistema](docs/ECOSSISTEMA-MIT.md) são candidatos, não código automaticamente incorporado.

### Sua versão, do seu jeito

Faça um fork e adapte o projeto, inclusive para outro escopo, sem pedir aprovação ou precisar enviar mudanças de volta. Cumpra as condições acima e apresente sua versão como independente da Mani oficial. Estrelas e divulgação são apoios voluntários, sem condição para usar o projeto.

### Bugs e pull requests

Para relatar um bug, abra uma issue com passos, resultado esperado e observado e navegador/aparelho. Correções cadastrais precisam de fonte oficial e data. Remova dados pessoais dos relatos e imagens; vulnerabilidades seguem o [canal privado](SECURITY.md). Issues não são atendimento médico.

Aceitamos pull requests dentro do escopo da Mani, com revisão do mantenedor antes da integração. Discuta novos módulos ou mudanças de direção em uma issue antes de implementar. O [guia de contribuição](CONTRIBUTING.md) detalha o fluxo, sem garantia de prazo de resposta.
