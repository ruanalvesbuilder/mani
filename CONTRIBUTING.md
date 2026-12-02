# Contribuir com a Mani

O piloto cobre parcialmente Mato Grosso. Mudanças de dados devem ser rastreáveis e revisadas antes de chegar ao público.

## Dados públicos

Proponha uma mudança com URL oficial, órgão, data de referência, município, página/linha e descrição da correção. Não envie CPF, receita, prontuário, diagnóstico ou contato de paciente. Uma lista de referência não confirma disponibilidade de soro.

PDFs e hashes ficam em `data/fontes/`. Mudanças de extração precisam ser reproduzíveis e passar no validador. Coordenada desconhecida é `null`, acompanhada de `coordenadas_status: pendente_verificacao`; não use o centro da cidade como localização de uma unidade.

## Código

Cliente em Expo + React Native + TypeScript; datasets em Python; backend na Mula. Leia `README.md`, `AGENTS.md` e o roadmap. Nenhuma chave deve entrar no front ou no Git.

Commits pequenos em português. Rode `npm run check`, os testes Python e os testes de navegador ao mudar fluxos. Novos módulos entram primeiro no roadmap.

O código próprio é AGPL-3.0-only. Novas contribuições devem ser compatíveis com essa licença e preservar avisos de autoria. Fontes externas mantêm suas condições; a licença do repositório não relicencia documentos de terceiros.
