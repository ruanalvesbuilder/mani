# Compatibilidade entre motores de navegador

Em 02/12/2026, quatro percursos foram executados no Firefox 159.0 e no WebKit 27.2 pelo Playwright em Windows. Os oito cenários passaram, sem omissões nesses projetos. A regressão completa passou com 87 testes e três omissões específicas de plataforma nos projetos Chromium.

A [CI da revisão 05b643a](https://github.com/ruanalvesbuilder/mani/actions/runs/46994922443) também terminou com sucesso: 87 aprovados e três omissões, contra o Docker em Ubuntu 24.04. Os logs confirmam Firefox 159.0 e WebKit 27.2; os oito cenários selecionados passaram nos dois ambientes.

## Cobertura selecionada

- Busca por teclado, abertura da ficha e marcação/desmarcação do checklist com espaço.
- Conversa preservada ao recolher, retomar e alternar entre as duas apresentações experimentais do chat.
- Pacote MT salvo e interface reaberta sem rede, com busca de medicamento disponível.
- Consulta online preservada quando o registro do service worker é bloqueado de forma controlada.

`tests/e2e/compatibilidade.spec.ts` concentra esses percursos. Os demais testes continuam nos projetos Chromium mobile e desktop; os 87 testes não são repetidos integralmente em cada motor. O cenário offline declara omissão se o ambiente não fornecer service worker, Cache Storage ou Web Crypto, sem considerar essa omissão uma aprovação offline.

## Reprodução e CI

```sh
npx playwright install chromium firefox webkit
npx playwright test --project=firefox --project=webkit
npm run test:e2e
```

Sem `MANI_TEST_URL`, o Playwright inicia a prévia local da exportação web. Com essa variável, usa o servidor informado. A CI instala os três motores e dependências de sistema com `--with-deps`, em Ubuntu 24.04, e consulta a imagem Docker. As versões efetivas dos dois motores aparecem no log. A versão de Playwright permanece presa pelo lockfile.

Os [requisitos oficiais do Playwright](https://playwright.dev/docs/intro#system-requirements) incluem Windows 11 e Ubuntu 24.04. Os navegadores de teste são ferramentas de desenvolvimento: não são incorporados ao aplicativo nem à imagem final.

## Limites e próxima conferência

O perfil iPhone do WebKit emula dimensões e entrada; não equivale a Safari em iPhone físico. Estes testes não homologam ligações, áudio real, permissões nativas, todos os temas de contraste, leitores de tela ou conteúdo de mapas externos. Android físico, iPhone e revisão assistiva continuam no checklist de lançamento.

A inspeção das capturas encontrou bordas nativas claras no checklist WebKit. O componente web agora mantém o checkbox nativo, com contorno adicional de 2px na cor secundária do tema e foco de 3px afastado do controle. Em cores forçadas, usa ButtonText e Highlight do sistema. Não altera a seleção por espaço, o clique no rótulo ou as marcações temporárias.

A correção passou nos 12 cenários selecionados (oito Firefox/WebKit e quatro Chromium com cores forçadas claras/escuras). Os testes conferem contorno normal e foco, além da marcação; a inspeção visual confirmou o resultado mobile WebKit e desktop Chromium. Isso não certifica contraste de toda a interface nem substitui leitor de tela/aparelho físico.

O contorno usa o token secundário: contraste calculado de 5,98:1 sobre o fundo claro e 9,97:1 sobre o escuro. O foco é distinguido também por espessura e afastamento. Em contraste forçado, as cores vêm do sistema, sem fixar esses valores.

<img src="imagens/checklist-webkit.png" alt="Ficha no WebKit em perfil móvel: checklist nativo com contorno escuro e foco afastado" width="320">
