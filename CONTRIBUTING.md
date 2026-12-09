# Contribuir com a Mani

A Mani recebe **issues e pull requests alinhados ao escopo do projeto**, com revisão do mantenedor antes da integração. Consulte o escopo autorizado no README e o roadmap; novas funcionalidades fora dele precisam ser discutidas primeiro em uma issue. A rede de farmácias e unidades SUS cobre as 27 UFs; o módulo Soro tem um recorte de Mato Grosso. Mudanças de dados devem ser rastreáveis e revisadas antes da integração.

## Criar uma versão independente

Você pode fazer um fork (uma cópia do repositório) e criar sua própria versão, inclusive com objetivos e funcionalidades diferentes do escopo da Mani, sem pedir aprovação ao mantenedor. Não é obrigatório enviar essas mudanças de volta por pull request. Preserve os avisos de autoria e licença aplicáveis, identifique suas modificações e cumpra a AGPL-3.0-only, incluindo a disponibilização do código correspondente nas situações exigidas pela licença. Materiais de terceiros mantêm suas condições próprias. Identifique sua versão como independente, sem apresentá-la como a versão oficial da Mani.

A revisão de escopo se aplica à integração no repositório principal, não à direção da sua versão independente.

## Primeira contribuição

1. Consulte as issues e o roadmap; para uma mudança grande, abra uma proposta antes de implementar.
2. Faça um fork (sua cópia do repositório) e crie uma branch para a alteração.
3. Faça uma mudança pequena, explique a motivação e valide o que foi afetado.
4. Abra um pull request para a `main` da Mani, com resumo e resultado das verificações.
5. Aguarde a revisão do mantenedor e ajuste se necessário. Abrir PR não garante integração nem prazo de resposta.

Não precisa saber programar: melhorar textos, apontar barreiras de acessibilidade e conferir dados oficiais também ajuda. Não envie PRs automáticos em massa ou gerados sem revisão humana.

## Bugs e sugestões

Use os modelos das issues. Informe passos para reproduzir, resultado esperado/observado, navegador e aparelho. Prints devem estar sem informações pessoais. Não use issues como consulta médica. Vulnerabilidades seguem [SECURITY.md](SECURITY.md).

Converse com respeito, critique a proposta e evite ataques pessoais. O mantenedor pode fechar conteúdo ofensivo, duplicado, sem procedência ou fora do escopo, explicando o motivo quando possível.

## Dados públicos

Proponha uma mudança com URL oficial, órgão, data de referência, município, página/linha e descrição da correção. Não envie CPF, receita, prontuário, diagnóstico ou contato de paciente. Uma lista de referência não confirma disponibilidade de soro.

PDFs e hashes ficam em `data/fontes/`. Mudanças de extração precisam ser reproduzíveis e passar no validador. Coordenada desconhecida é `null`, acompanhada de `coordenadas_status: pendente_verificacao`; não use o centro da cidade como localização de uma unidade.

## Código

Cliente em Expo + React Native + TypeScript; datasets em Python; backend na Mula. Leia `README.md`, `AGENTS.md` e o roadmap. Nenhuma chave deve entrar no front ou no Git.

Commits pequenos em português. Rode `npm run check`, os testes Python e os testes de navegador ao mudar fluxos. Novos módulos entram primeiro no roadmap.

O código próprio é AGPL-3.0-only. Novas contribuições devem ser compatíveis com essa licença e preservar avisos de autoria. Fontes externas mantêm suas condições; a licença do repositório não relicencia documentos de terceiros.
