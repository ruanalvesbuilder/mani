# Contrato inicial dos dados

Catálogos JSON são listas. Nenhum registro demonstrativo deve entrar nos catálogos de produção.

## Unidades de soro

Campos obrigatórios: `id`, `nome`, `municipio`, `uf` (MT inicialmente), `endereco`, `latitude`, `longitude`, `telefone`, `tipos_acidente` (lista de cobra, escorpiao, aranha ou lagarta), `fonte` (URL HTTPS governamental) e `atualizado_em` (AAAA-MM-DD). Coordenadas usam graus decimais.

A validação inicial usa o retângulo aproximado de MT; isso não comprova pertencimento ao estado. Conferência com malha oficial e verificação de cada unidade são pendências antes de liberar consultas. Unidade de referência não significa estoque disponível.

## Medicamentos

Campos obrigatórios: `id`, `principio_ativo`, `nomes_comerciais` (lista, pode estar vazia), `programa`, `apresentacao`, `fonte` e `atualizado_em`. O contrato de elegibilidade, documentos e cobertura será definido após verificar as fontes oficiais. Não inferir gratuidade somente pela presença na RENAME.

## Verificação

`python scripts/validar_dados.py` valida estrutura; `python scripts/validar_dados.py --exigir-dados` também rejeita catálogos vazios. Passar na validação estrutural não equivale a validação clínica ou liberação do produto.

`python -m unittest discover -s tests -v` executa as regras automatizadas.
