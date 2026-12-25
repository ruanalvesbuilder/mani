# Fontes verificadas e limites

Consulta realizada em 01/12/2026. Os documentos originais ficam em `data/fontes/`; SHA-256 em `manifesto.json`. Revisão de licença/condições de redistribuição permanece pendente antes do lançamento público. A licença do código próprio não relicencia PDFs de terceiros.

## Farmácia Popular

- Órgão: Ministério da Saúde.
- [Elenco original, PDF](https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular/arquivos/lista-de-medicamentos-e-insumos-pfpb.pdf).
- Data indicada no PDF: **31/08/2026**; 1 página, 41 itens.
- Original preservado: `data/fontes/farmacia-popular-2026-08-31.pdf`.
- Transformação: `scripts/importar_farmacia.py`, leitura com pypdf, remoção de rótulos de indicação, preservação de concentração e associações, IDs derivados do texto. Recusa publicação se a contagem ou unicidade mudar, exigindo revisão do importador.
- [Regras de acesso e gratuidade](https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular): página consultada em 01/12/2026. Informa gratuidade de todo o elenco desde 14/02/2025; medicamento/insumo ainda está sujeito aos requisitos aplicáveis.
- [Consulta oficial de farmácias](https://infoms.saude.gov.br/extensions/SEIDIGI_DEMAS_PFPB_ENDERECOS/index.html): canal oficial externo; a lista de participantes também foi importada para consulta dentro da Mani, conforme a seção Rede nacional.
- Nomes comerciais não foram inferidos: aguardam cruzamento verificável com a Anvisa. RENAME pendente; presença em lista nacional não equivale a acesso imediato ou estoque.

## Unidades de soro — Mato Grosso

- Órgão: Ministério da Saúde, com listagem estadual.
- [Página oficial do arquivo](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/hospitais-de-referencia/mato-grosso/view).
- [Download oficial do PDF](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/hospitais-de-referencia/mato-grosso/@@download/file).
- Data de publicação da página: **03/07/2026**. Não é data de confirmação de estoque nem de atualização pela unidade. Consulta do arquivo: 01/12/2026.
- Original: `data/fontes/soro-mt-consulta-2026-12-01.pdf`, 11 páginas.
- Transcrição manual conferida: 8 unidades de Água Boa, Alta Floresta, Cuiabá, Rondonópolis (2), Sinop, Sorriso e Várzea Grande. Cada registro inclui CNES e página para revisão. Nomes e espaçamento foram normalizados para leitura; endereços não foram geocodificados.
- O recorte **não é uma cobertura completa de MT**. Não informa horários ou estoque atual. “Cobra” agrupa os atendimentos ofídicos listados; a escolha do soro é médica. Nenhuma referência para lagarta foi inferida.
- Coordenadas das oito unidades cruzadas pelo código CNES na API oficial em 01/12/2026. Registros preservados em `data/fontes/cnes-unidades-2026-12-01.json`, com hash no manifesto. `scripts/enriquecer_coordenadas.py` reproduz o cruzamento e rejeita UF/coordenadas incompatíveis. Campos `coordenadas_fonte`, `coordenadas_atualizado_em` e `coordenadas_consultado_em` mantêm a origem. Coordenadas cadastrais não significam verificação física recente. Distâncias em linha reta não são trajetos ou tempo de viagem. Em 25/12/2026, um e-mail nominal de contato foi anulado nessa cópia por privacidade, e o hash do manifesto foi refeito; nenhum outro campo mudou.
- [Documentação da API oficial CNES](https://apidadosabertos.saude.gov.br/): endpoint `/cnes/estabelecimentos/{codigo_cnes}`. [Catálogo de dados](https://dadosabertos.saude.gov.br/dataset/cnes-cadastro-nacional-de-estabelecimentos-de-saude).

## Rede nacional: PFPB, CNES e municípios

Base consultada em **01/12/2026** (`data/rede-metadata.json`): **27.538 farmácias**, **51.629 unidades CNES/SUS**, **27 UFs**; **9.475 farmácias** com coordenadas cadastrais cruzadas. A data da lista de farmácias é **02/10/2026**, distinta da data do elenco de medicamentos.

- [Planilha oficial de farmácias participantes](https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular/publicacoes/farmacias-participante-do-programa-farmacia-popular/@@download/file).
- [Arquivo nacional CNES publicado no catálogo do Ministério da Saúde](https://s3.sa-east-1.amazonaws.com/ckan.saude.gov.br/CNES/cnes_estabelecimentos_json.zip).
- [Municípios IBGE](https://servicodados.ibge.gov.br/api/v1/localidades/municipios?orderBy=nome).
- Transformação: `scripts/importar_rede.py`; arquivos públicos brutos no cache local `.firecrawl`, pacotes em `data/rede/{UF}.mani` e metadados com contagem, tamanho e SHA-256 por UF. O cache local não substitui a revisão de preservação histórica e condições de redistribuição.
- CNES: exclui registros desabilitados e seleciona tipos de unidade previstos no importador com `CO_AMBULATORIAL_SUS=SIM`. É um recorte nacional do cadastro, não uma relação exaustiva de todo atendimento SUS. Tipos: UBS, hospital, unidade mista, urgência, hemoterapia e imunização.
- Farmácias: cruza CNPJ, UF e município com CNES; coordenadas ausentes permanecem ausentes. A referência municipal calculada ajuda a sugerir a cidade, nunca deve ser apresentada como ponto da farmácia. Cadastro pode conter erro ou desatualização; validar endereço com a unidade.
- Nenhuma dessas fontes comprova estoque, horário atual, dose disponível, vaga, fila ou especialidade naquele momento. Distância é em linha reta, não tempo ou rota.

## Vacinação, campanhas e contatos

`scripts/atualizar_campanhas.py` consulta o [RSS oficial de vacinação](https://www.gov.br/saude/pt-br/assuntos/noticias/vacinacao/@@RSS), seleciona até oito notícias e preserva título, trecho, URL e data de consulta em `data/campanhas.json`. O original pode ser aberto; trecho e data não são indicação individual, calendário completo ou confirmação de campanha municipal. `scripts/importar_calendario.py` importa 32 temas distribuídos nos 12 meses da [publicação PortosRio](https://portosrio.gov.br/pt-br/node/4305), preservados em `data/calendario.json`, com link ao [calendário do Ministério da Saúde](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/c/calendario/saude). A tela escolhe o mês atual automaticamente, permite escolha manual e retorno ao atual. Trata-se de conscientização, não de todas as campanhas brasileiras nem de agenda municipal. Conferência editorial e vigência continuam requisitos de publicação.

`data/contatos.json` registra número, descrição, URL oficial e data de consulta de cada contato: SAMU 192; Polícia 190; Bombeiros 193; Defesa Civil 199; Ligue 180; Disque Direitos Humanos 100; OuvSUS 136; Disque-Intoxicação 0800 722 6001. A interface abre `tel:` e distingue emergência de informação/denúncia. Não envia SMS ou pedidos de socorro. Cobertura e funcionamento devem ser confirmados pelos canais responsáveis.

## Primeiros cuidados

[Boletim Epidemiológico 39 — verão seguro, Ministério da Saúde](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/acidentes-por-abelhas/arquivos/bletim-epidemiologico-39-verao-seguro-prevencao-de-impactos_acidentes-por-animais-peconhentos.pdf), página 27. O app traz um resumo breve, indica consulta em 01/12/2026 e prioriza atendimento imediato. Revisão por profissional de saúde e atualização de protocolo permanecem pendências de homologação.

## Expansão

Fontes iniciais para vacinação, sangue, órgãos, transplantes e estabelecimentos constam no [roadmap](ROADMAP.md). Os acessos no app abrem os canais oficiais; não são integrações autenticadas implementadas.

## Processo de atualização

1. Obter arquivo de URL oficial e registrar data de referência, consulta e condições de uso.
2. Preservar original e hash. Não sobrescrever silenciosamente uma versão histórica.
3. Importar, comparar diferenças e conferir unidades/apresentações com a fonte.
4. Rodar testes e revisão editorial de saúde.
5. Publicar pacote somente após revisão. Distribuição versionada pela Mula ainda não está implementada. Atualizador diário ativo na `main`, às 06:00 Cuiabá (10:00 UTC), com [primeira execução bem-sucedida](https://github.com/ruanalvesbuilder/mani/actions/runs/46801280073). Ele atualiza arquivos validados no GitHub; o Site estático é um snapshot e precisa de nova publicação para receber commits posteriores de dados. Não há deploy automático nem sincronização pela Mula. `atualizar_bases.py` recusa queda superior a 20% nas contagens antes de publicar a atualização. Falha não deve substituir a versão publicada por uma extração incompleta.

## Licenças e reaproveitamento

O [ecossistema pesquisado](ECOSSISTEMA-MIT.md) separa licenças de código, dados, ícones, marcas e serviços. A pesquisa não incorpora código de terceiros nem concede acesso a sistemas autenticados do SUS. Antes de reaproveitar material, fixar revisão, conferir condições, preservar titulares/avisos e registrar o trecho incorporado.

## História e avisos de dependências

A história da personagem se inspira na lenda da mandioca, conforme [Museu da Vida/Fiocruz](https://invivo.fiocruz.br/historia/mandioca-povos-originarios/); contexto e voz em [VOZ-DA-MANI.md](VOZ-DA-MANI.md). A lenda tem versões e não representa autoridade cultural ou clínica.

O inventário em `docs/DEPENDENCIAS.json` cobre 479 dependências; `THIRD_PARTY_NOTICES.txt` preserva avisos encontrados e `licenses/origens.json` registra 38 avisos obtidos nas fontes com hashes. Restam três lacunas integrais do empacotamento npm: jimp-compact@0.16.1, structured-headers@0.4.1 e tr46@0.0.3, detalhadas em [CANDIDATA.md](CANDIDATA.md). Não inferir titular ausente nem considerar a revisão de licenças encerrada.
