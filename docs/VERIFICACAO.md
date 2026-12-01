# Verificação da entrega — 01/12/2026

## Dados e regras

- 8 testes Python aprovados: estrutura, fonte, datas, duplicatas, coordenadas desconhecidas, integridade SHA-256 e reprodução do elenco oficial.
- 6 testes TypeScript aprovados: busca tolerante, 30 consultas sintéticas, filtros por acidente/município, links e contrato de consulta da API.
- Validador com `--exigir-dados` aprovado para o piloto.
- As 30 consultas automatizadas não substituem o teste planejado com 30 receitas reais anonimizadas.

## Navegador

10 testes Playwright aprovados, distribuídos entre viewport Pixel 7 e desktop 1440 × 1000:

- Início com cinco abas e 192 visível, busca com erro de digitação e ficha de retirada.
- Salvar unidade, recarregar, consultar e remover.
- Soro: ausência de referência para lagarta e município fora da cobertura.
- Reabertura offline após instalar o cache, busca e ficha sem rede.
- Tema escuro, PNG no lugar de vídeo sob movimento reduzido e Perfil ativo na página Sobre.

Capturas de evidência geradas em `artifacts/` (ignoradas pelo Git). Emulação de viewport não equivale a teste em Android físico.

## Build e dependências

- TypeScript sem erros.
- Exportação web com manifesto, marca, fontes e cache offline aprovada.
- Bundle Android exportado com sucesso; não é APK/AAB assinado.
- `npm audit`: nenhuma vulnerabilidade reportada no lockfile desta entrega.
- Override de minimatch limitado a `@expo/fingerprint` para versão corrigida; validar novamente ao atualizar Expo.
- `git diff --check` aprovado; `.env`, `.env.local` e `.firecrawl` ignorados.

## Revisão visual

Skill Impeccable aplicada. Revisão delegada inicial: `fix`, corrigida para `ship`. Integração posterior do Kit Colheita aprovado pelo usuário: `ship`, sem correções materiais pendentes. Detector mecânico sem achados nos componentes avaliados.

## Limites que permanecem

Sem homologação clínica/editorial, teste Android físico, coordenadas verificadas, farmácias locais, marcas Anvisa, RENAME ou backend Mula publicado. O ciclo 1 não foi encerrado nem o aplicativo lançado ao público. Veja `LANCAMENTO.md` para os critérios de passagem dos três ciclos.
