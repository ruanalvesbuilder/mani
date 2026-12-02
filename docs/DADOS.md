# Contrato de dados — versão piloto

Catálogos JSON são listas de registros públicos. Dados sintéticos entram somente em fixtures de teste.

## Campos comuns

`id` único, `fonte` com URL HTTPS governamental, `atualizado_em` em AAAA-MM-DD. `consultado_em` registra a data de consulta. A interface distingue a atualização do elenco da data de publicação da página de unidades; nenhuma delas equivale a confirmação de disponibilidade.

## Unidades

`nome`, `municipio`, `uf` (MT no piloto), `endereco`, `telefone`, `tipos_acidente` e fonte. Campos de rastreabilidade: `cnes`, `fonte_pagina`, `data_referencia_tipo`, `estoque`.

`latitude` e `longitude` são ambas numéricas ou ambas `null`. A ausência só é aceita com `coordenadas_status: pendente_verificacao`. Uma única coordenada ausente é erro. Não preencher com zero ou centro da cidade. O filtro atual funciona por município; não sugere distância para ponto sem coordenadas.

A validação preliminar numérica usa um retângulo aproximado de MT. Isso não comprova pertencimento ao estado nem precisão da unidade; o piloto cruza os pontos com o cadastro oficial CNES antes de ordenar distâncias aproximadas. Validação de campo e malha oficial seguem pendentes.

`tipos_acidente` aceita `cobra`, `escorpiao`, `aranha` e `lagarta`. O recorte atual não inclui lagarta. Não afirmar cobertura integral de todos os tipos de soro a partir desse agrupamento.

## Medicamentos e insumos

`principio_ativo`, `nomes_comerciais`, `programa`, `apresentacao`, fonte e data. `tipo` distingue medicamento de insumo; `acesso: gratuito_conforme_regras` evita afirmar elegibilidade individual ou estoque. Combinações preservam o texto completo da apresentação para não perder princípio ativo. Marcas permanecem vazias até a conferência Anvisa.

## Verificação

`python scripts/validar_dados.py --exigir-dados` rejeita catálogos vazios e inconsistências estruturais. `python -m unittest discover -s tests -v` verifica validação, integridade e reprodução do elenco. `npm test` testa busca, filtros e contrato do adaptador API.

Passar na validação estrutural não equivale a revisão clínica, validação geográfica, garantia de disponibilidade ou autorização para lançamento.

Coordenadas importadas têm `coordenadas_status: cadastro_cnes`, URL da ficha API e datas separadas de atualização/consulta. O usuário vê a origem na ficha. Ausentes seguem `null` e ficam sem distância.
