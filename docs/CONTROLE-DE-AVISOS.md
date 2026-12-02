# Controle dos avisos de terceiros

`npm run avisos:gerar` produz o inventário e os avisos a partir da árvore npm instalada. `npm run avisos:conferir` compara essa árvore com `THIRD_PARTY_NOTICES.txt` e `docs/DEPENDENCIAS.json`, sem modificar os arquivos. Alterar dependências exige regenerar e revisar o diff. O manifesto `licenses/origens.json` é obrigatório; erro de leitura ou JSON inválido interrompe a execução em vez de descartar atribuições.

Os arquivos originais de licença preservados continuam sendo conferidos por SHA-256. A comparação dos dois relatórios gerados tolera somente a conversão LF/CRLF do checkout, sem ignorar mudanças no conteúdo dos avisos.

## Licença própria e licenças de terceiros

O cabeçalho do gerador lê `license` do `package.json` raiz: AGPL-3.0-only para o código próprio. Em 02/12/2026 foi corrigida uma referência MIT que havia permanecido nesse cabeçalho após a migração. O diff do relatório altera somente essa identificação; o inventário de 480 dependências e os textos originais dos terceiros permanecem iguais.

Três testes Node conferem coerência do aviso próprio com manifesto/LICENSE, preservação de aviso MIT de terceiro e recuperação das mutações negativas do verificador. A checagem HTTP do Docker e o percurso offline também conferem as duas identificações. O gerador falha se a licença própria estiver ausente; não trata a AGPL da Mani como licença das dependências.

## Ambiente e limites

O inventário atual é da instalação **Windows x64, Node 24**, incluindo ferramentas transitivas de build. A CI tem um job Windows específico para reproduzir esse ambiente. As ferramentas opcionais Linux/macOS são diferentes; este inventário não é uma relação universal de todos os binários de todas as plataformas, nem identifica exatamente os módulos presentes no bundle final. O job Linux mantém as verificações de produto e build.

Passar nessa checagem significa que os relatórios correspondem à instalação de referência e seus avisos coletados. Não significa que todas as licenças estão completas ou que a distribuição foi aprovada. As lacunas em `sem_arquivo_de_licenca` continuam visíveis.

## Estado atual após substituição de structured-headers

O inventário continua com **480 dependências** e agora registra duas lacunas integrais: `jimp-compact@0.16.1` e `tr46@0.0.3`. `structured-headers@0.4.1` foi substituído por `0.5.0`, cujo pacote publicado inclui `LICENSE`; seu texto integral está em `THIRD_PARTY_NOTICES.txt`. O lockfile fixa o tarball e sua integridade. O hash do arquivo de licença e a evidência histórica permanecem em `licenses/origens/PENDENCIAS.json`.

A substituição é um override **somente de `@expo/cli@58.1.22`**, pois a faixa original `^0.4.1` não inclui `0.5.0`. Não significa suporte oficial dessa combinação pelo Expo. Ao mudar a versão do CLI, reavaliar a resolução, os avisos e os testes. Não transplantamos o aviso novo para a versão antiga nem alteramos as outras dependências do lockfile.

`npm run test:expo` verifica o consumidor real `getCodeSigningInfoAsync`: cabeçalho válido sem projeto EAS, rejeição de sintaxe/tipos incorretos, chave interna Expo Go e o formato de dicionário utilizado no manifesto. Os três testes não geram chaves nem usam credenciais; assinatura criptográfica/EAS e aparelho físico não estão homologados por eles. A CI executa esses testes nos jobs Windows e Linux. Instalação limpa, avisos, tipagem, exportações web/Android e regressão de navegador também foram conferidos.

Fontes: [tarball publicado de 0.5.0](https://registry.npmjs.org/structured-headers/-/structured-headers-0.5.0.tgz) e [revisão informada pelo registro npm](https://github.com/evert/structured-header/tree/09da58dc435c943295be271e4ac829ad411906b6). A existência de um aviso nesse pacote não aprova toda a distribuição ou resolve as outras duas lacunas.

## Registro histórico: três lacunas antes da substituição

| Dependência instalada | Cadeia/resultado | Próximo passo |
| --- | --- | --- |
| `jimp-compact@0.16.1` | Ferramentas de imagem do Expo; a listagem do pacote `0.16.1-2` também não apresenta texto integral de licença própria do wrapper. A fonte Open Sans tem licença Apache separada nessa versão. Trocar a versão não comprova cobertura dos componentes compactados. | Avisos do wrapper e componentes ou substituição validada da cadeia de imagem |
| `structured-headers@0.4.1` | Expo CLI exige `^0.4.1`; o registro não oferece versão `0.4.2` ou `0.4.3`. A próxima publicada é `0.5.0`, fora dessa faixa. | Aviso aplicável à versão ou atualização da cadeia com compatibilidade testada |
| `tr46@0.0.3` | React Native Web → fbjs → cross-fetch → node-fetch 2 → whatwg-url 5, que exige `~0.0.3`. A próxima versão publicada é `1.0.0`, fora dessa faixa. | Aviso aplicável ou atualização/substituição compatível da cadeia |

Evidências reproduzíveis: `npm explain structured-headers`, `npm ls tr46 whatwg-url node-fetch --all`, `npm view structured-headers versions --json`, `npm view tr46 versions --json` e `npm pack jimp-compact@0.16.1-2 --dry-run --json`. Metadados vêm do registro npm; os avisos e referências históricas já preservados estão em [PENDENCIAS.json](../licenses/origens/PENDENCIAS.json). Não foi feita atualização forçada de versão nem copiado um texto MIT genérico.

## Validação desta entrega

Atualização posterior: a inclusão de Expo Speech acrescentou um pacote com licença MIT integral publicada; o inventário atual tem **480 dependências**. As evidências abaixo preservam a contagem da primeira entrega do controle. Os testes que alteram avisos temporariamente não devem concorrer com geradores ou builds que os leiam.

Checagem local aprovada: 479 pacotes e as três lacunas conhecidas, inalteradas. Em teste negativo, anexar texto sintético ao aviso causou falha e não sobrescreveu o arquivo; corromper temporariamente o manifesto também causou falha. Os bytes originais foram restaurados e a checagem passou novamente. Os 31 testes Python passaram.

Os dois cenários negativos foram automatizados em `node --test tests/avisos-cli.test.mjs`: usam mutações temporárias e restauram os bytes em `finally`. Executar em checkout isolado, sem um gerador concorrente. O [job Windows da revisão 6048036](https://github.com/ruanalvesbuilder/mani/actions/runs/46898894060/job/143522709449) concluiu a instalação limpa, conferência e os dois testes com sucesso. As três lacunas conhecidas permanecem abertas; o controle não é aprovação de distribuição.
