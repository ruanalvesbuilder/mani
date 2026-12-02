# Fontes verificadas e limites

Consulta realizada em 01/12/2026. Os documentos originais ficam em `data/fontes/`; SHA-256 em `manifesto.json`. Revisão de licença/condições de redistribuição permanece pendente antes do lançamento público. A licença MIT do código não relicencia PDFs de terceiros.

## Farmácia Popular

- Órgão: Ministério da Saúde.
- [Elenco original, PDF](https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular/arquivos/lista-de-medicamentos-e-insumos-pfpb.pdf).
- Data indicada no PDF: **31/08/2026**; 1 página, 41 itens.
- Original preservado: `data/fontes/farmacia-popular-2026-08-31.pdf`.
- Transformação: `scripts/importar_farmacia.py`, leitura com pypdf, remoção de rótulos de indicação, preservação de concentração e associações, IDs derivados do texto. Recusa publicação se a contagem ou unicidade mudar, exigindo revisão do importador.
- [Regras de acesso e gratuidade](https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular): página consultada em 01/12/2026. Informa gratuidade de todo o elenco desde 14/02/2025; medicamento/insumo ainda está sujeito aos requisitos aplicáveis.
- [Consulta oficial de farmácias](https://infoms.saude.gov.br/extensions/SEIDIGI_DEMAS_PFPB_ENDERECOS/index.html): encaminhamento externo. A base local ainda não foi importada.
- Nomes comerciais não foram inferidos: aguardam cruzamento verificável com a Anvisa. RENAME pendente; presença em lista nacional não equivale a acesso imediato ou estoque.

## Unidades de soro — Mato Grosso

- Órgão: Ministério da Saúde, com listagem estadual.
- [Página oficial do arquivo](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/hospitais-de-referencia/mato-grosso/view).
- [Download oficial do PDF](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/hospitais-de-referencia/mato-grosso/@@download/file).
- Data de publicação da página: **03/07/2026**. Não é data de confirmação de estoque nem de atualização pela unidade. Consulta do arquivo: 01/12/2026.
- Original: `data/fontes/soro-mt-consulta-2026-12-01.pdf`, 11 páginas.
- Transcrição manual conferida: 8 unidades de Água Boa, Alta Floresta, Cuiabá, Rondonópolis (2), Sinop, Sorriso e Várzea Grande. Cada registro inclui CNES e página para revisão. Nomes e espaçamento foram normalizados para leitura; endereços não foram geocodificados.
- O recorte **não é uma cobertura completa de MT**. Não informa horários ou estoque atual. “Cobra” agrupa os atendimentos ofídicos listados; a escolha do soro é médica. Nenhuma referência para lagarta foi inferida.
- Coordenadas das oito unidades cruzadas pelo código CNES na API oficial em 01/12/2026. Registros preservados em `data/fontes/cnes-unidades-2026-12-01.json`, com hash no manifesto. `scripts/enriquecer_coordenadas.py` reproduz o cruzamento e rejeita UF/coordenadas incompatíveis. Campos `coordenadas_fonte`, `coordenadas_atualizado_em` e `coordenadas_consultado_em` mantêm a origem. Coordenadas cadastrais não significam verificação física recente. Distâncias em linha reta não são trajetos ou tempo de viagem.
- [Documentação da API oficial CNES](https://apidadosabertos.saude.gov.br/): endpoint `/cnes/estabelecimentos/{codigo_cnes}`. [Catálogo de dados](https://dadosabertos.saude.gov.br/dataset/cnes-cadastro-nacional-de-estabelecimentos-de-saude).

## Primeiros cuidados

[Boletim Epidemiológico 39 — verão seguro, Ministério da Saúde](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/acidentes-por-abelhas/arquivos/bletim-epidemiologico-39-verao-seguro-prevencao-de-impactos_acidentes-por-animais-peconhentos.pdf), página 27. O app traz um resumo breve, indica consulta em 01/12/2026 e prioriza atendimento imediato. Revisão por profissional de saúde e atualização de protocolo permanecem pendências de homologação.

## Expansão

Fontes iniciais para vacinação, sangue, órgãos, transplantes e estabelecimentos constam no [roadmap](ROADMAP.md). Os acessos no app abrem os canais oficiais; não são integrações autenticadas implementadas.

## Processo de atualização

1. Obter arquivo de URL oficial e registrar data de referência, consulta e condições de uso.
2. Preservar original e hash. Não sobrescrever silenciosamente uma versão histórica.
3. Importar, comparar diferenças e conferir unidades/apresentações com a fonte.
4. Rodar testes e revisão editorial de saúde.
5. Publicar pacote somente após revisão. Distribuição remota pela Mula ainda não está implementada.
