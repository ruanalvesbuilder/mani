# Mani — cuidado que cria raízes

**Desenvolvido por [Ruan Alves](https://github.com/ruanalvesbuilder).** Projeto gratuito, comunitário e consultivo de utilidade pública. Código próprio AGPL-3.0-only.

## Problema e proposta

Encontrar onde procurar um medicamento ou serviço de saúde exige percorrer informações distribuídas em portais e documentos. A Mani reúne consultas, fontes, datas, documentos e contatos em uma interface para celular e computador, sem exigir cadastro.

## O que foi construído

- Busca de 41 itens do elenco Farmácia Popular, documentos e caminho até farmácias cadastradas.
- Consulta nacional de farmácias e unidades SUS nas 27 UFs, com município, fichas, contatos e limites de cobertura.
- Oito referências de soro em Mato Grosso; não há confirmação de estoque.
- Guia local determinístico, campanhas mensais, notícias de vacinação e contatos públicos.
- Layout responsivo, preferências de leitura, compartilhamento e consulta web offline após carregar os dados.
- Atualizador de bases no GitHub, validação de dados, testes e empacotamento Docker da web.

Contagens e datas nacionais são versionadas em [rede-metadata.json](../data/rede-metadata.json). Não são disponibilidade em tempo real.

## Decisões de produto e engenharia

Expo/React Native e TypeScript compartilham a base de interface. Python prepara os catálogos. No celular há cinco abas; no computador, menu lateral. A identidade Colheita usa Rubik e a paleta ameixa, terracota, folha e papel.

Localização é opcional, sem persistência das coordenadas da pessoa. Não há cadastro, prontuário ou coleta de senha gov.br. O guia principal funciona sem modelo; a experiência opcional de IA no Docker local limita o modelo ao acolhimento e mantém passos fixos. Não existe IA hospedada prometida.

## Telas reais

Capturas web da rodada de dezembro de 2026; não são imagens de APK instalado.

<p><img src="imagens/inicio-final-celular.png" alt="Início da Mani no navegador de celular" width="280"> <img src="imagens/celular-medicamento.png" alt="Ficha de medicamento" width="280"></p>

![Mani no computador](imagens/inicio-final-desktop.png)

## Evidências e próximos passos

A conferência de 03/12 aprovou 105 E2E (três omissões previstas), 36 Python, 18 regras TypeScript e verificações de Docker, build e avisos. [Registro técnico](ENCERRAMENTO.md). Testes automatizados não equivalem à homologação clínica, assistiva ou em aparelho físico.

APK assinado, teste físico, revisão de saúde, revisão integral de fontes/licenças e operação pública permanecem no [roadmap](ROADMAP.md). Não há publicação nas lojas. [Prontidão Android e demais plataformas](PRONTIDAO.md).

## Construir em comunidade

Contribuições por issues e pull requests são bem-vindas e passam por revisão. Há espaço para documentação, dados com procedência, acessibilidade, design e código. [Como participar](../CONTRIBUTING.md).

A organização da apresentação e das orientações para bugs tomou como referência o [Pulso, de Matheus Mongarde](https://github.com/matheusmongarde/pulse), indicado pelo mantenedor. Textos próprios da Mani; nenhum código, imagem ou funcionalidade desse projeto foi incorporado nesta rodada.
