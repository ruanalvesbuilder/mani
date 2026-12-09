# Abertura à comunidade — 08/12/2026

Retomada autorizada pelo mantenedor para tornar o repositório público e atualizar sua apresentação de portfólio. O código é experimental; a abertura do repositório não representa lançamento de serviço de saúde homologado ou de aplicativo nas lojas.

## Apresentação e colaboração

README com autoria de Ruan Alves, missão gratuita, telas reais, créditos, bugs e links de documentação. Case em [PORTFOLIO.md](PORTFOLIO.md). Issues e pull requests são aceitos, com revisão antes de integrar à main. Colaborar não dá permissão de push direto. Modelos ajudam a relatar bugs, corrigir dados e propor melhorias.

A estrutura editorial tomou como referência o [Pulso de Matheus Mongarde](https://github.com/matheusmongarde/pulse), indicado pelo mantenedor. A política da Mani recebe PRs. Não copiamos código, imagens ou textos do Pulso; a referência não é dependência nem integração.

## Revisão antes da abertura

- Histórico atualizado com a main, incluindo as atualizações automáticas de dados até a revisão `40af52e`.
- Gitleaks 8.30.1: 154 commits, cerca de 171,88 MB examinados, sem vazamentos detectados. Detecção automatizada não é garantia de ausência de segredos.
- Busca nos caminhos históricos por arquivos de ambiente, credenciais, chaves de assinatura e bancos pessoais sem achados correspondentes.
- Dados consultivos oficiais e avisos de terceiros preservados; nenhuma credencial de serviço incluída nesta entrega.
- Permanecem as duas lacunas integrais de avisos npm em [CONTROLE-DE-AVISOS.md](CONTROLE-DE-AVISOS.md). Não publicar binários como prontos ou declarar distribuição integralmente revisada.

Registros anteriores de repositório privado são históricos. A visibilidade efetiva deve ser conferida no GitHub após a alteração. O snapshot hospedado continua independente: esta rodada não publica o Site nem configura deploy automático.

## APK: recomendação

Vale preparar um **APK experimental para teste**, antes de anunciar aplicativo nativo disponível. O comando atual `build:android` exporta JavaScript e assets; não cria um instalador. A base Expo e o identificador Android já existem, mas não há APK assinado, perfil EAS configurado ou homologação física.

Para a próxima etapa: revisar licenças/fontes para distribuição, configurar build e assinatura com credenciais fora do Git, gerar APK, instalar em Android simples e testar localização negada, offline, salvos, teclado, navegação e leitura ampliada. Só então anexar uma versão experimental a uma release com código correspondente e limitações. Publicação em loja é uma etapa separada.

O ambiente desta conferência não tem Java/ADB/Gradle no PATH. Não foi iniciado build remoto, criada conta Expo ou gerada chave. Esta rodada atualiza a documentação e a abertura do código, sem produzir APK.

Referência oficial consultada em 08/12/2026: [Expo — gerar APK para aparelhos](https://docs.expo.dev/build-reference/apk/). O perfil `android.buildType: apk` gera instalador; o padrão AAB destina-se à distribuição pela loja e não à instalação direta.

O perfil no X do mantenedor ainda não foi informado; nenhum endereço foi inventado. Demais módulos e pendências continuam no [ROADMAP.md](ROADMAP.md).

## Verificações desta retomada

Tipagem e 18 regras TS, 36 testes Python, validadores de catálogos/rede e conferência dos avisos aprovados. Auditoria npm de produção: zero vulnerabilidades conhecidas no momento da consulta. Bases: 27.538 farmácias, 51.643 unidades SUS e 9.489 farmácias com coordenadas na revisão incorporada. A CI da main executa também builds, Docker e regressão de navegador; conferir o resultado na revisão enviada. Nenhuma funcionalidade de produto alterada nesta rodada.
