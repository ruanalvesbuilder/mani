# Mani — sua saúde, mais perto

Aplicativo gratuito e independente de utilidade pública: encontrar serviços de saúde, entender como acessar, saber o que levar e chegar ao canal oficial. Feito para a população em geral, com uso simples no celular e no navegador.

> Mani é inspirada na lenda da origem da mandioca: a raiz que alimenta e sustenta. Código MIT © Ruan Alves. Repositório privado até o lançamento.

## Produto

Uma base **Expo (React Native) + TypeScript** para navegador, Android e iOS. Backend na **Mula sem Cabeça** (projeto 06); datasets preparados e validados em Python. O Android já tem bundle exportável, mas ainda não tem APK/AAB assinado nem homologação em aparelho físico.

Navegação familiar com cinco abas: **Início · Locais · Buscar · Salvos · Perfil**. Buscar ocupa o centro por ser a ação principal. A consulta não exige cadastro. Identidade Mani Colheita fornecida e aprovada pelo mantenedor: logo, mascote, Rubik e paleta ameixa/terracota/folha/papel.

## Versão 1 — Soro e Remédio

| Módulo | Implementado | Limites atuais |
| --- | --- | --- |
| Soro | Localização automática, proximidade, filtro por acidente/município, ficha, telefone, rota e 192 fixo | Recorte de 8 unidades em 7 municípios de MT; coordenadas cadastrais CNES; estoque não confirmado; referências para lagarta pendentes |
| Remédio | Busca tolerante, apresentação, fonte e documentos para retirada | 41 itens do elenco Farmácia Popular; sem marcas comerciais verificadas, RENAME ou base local de farmácias |
| Comum | Salvos locais, fontes, privacidade, claro/escuro e cache web | Sem sincronização remota; precisa homologar Android físico |

Uma lista de referência **não confirma estoque, atendimento naquele momento ou horário de funcionamento**. Uma busca sem resultado **não significa ausência de cobertura pelo SUS**.

## Três ciclos

1. **Base:** fontes oficiais, dados, validação, atualização reproduzível e contrato da API.
2. **Produto:** telas, busca, fichas, localização opcional, acessibilidade e funcionamento offline.
3. **Lançamento:** revisão prática, ampliação da cobertura, integração com a Mula, publicação, prints e vídeo.

Os três continuam abertos. O usuário autorizou antecipar telas em 01/12/2026 enquanto a base é completada; isso não substitui os critérios práticos para encerrar os ciclos.

O [roadmap completo](docs/ROADMAP.md) planeja vacinação, sangue, órgãos e transplantes, UBS/UPA, direitos e outros serviços públicos. Cada nova entrega percorre os mesmos três ciclos. O [plano de lançamento](docs/LANCAMENTO.md) registra as pendências concretas.

## Rodar

Requer Node.js 24 LTS, npm e Python 3.12 ou superior.

```sh
npm ci
python -m pip install -r scripts/requirements.txt
npm run web
```

Para iniciar Expo em celular compatível: `npm start`. Para gerar o site e servir o resultado localmente:

```sh
npm run build
npm run preview
```

Abra `http://127.0.0.1:4173`. No celular físico, o servidor de desenvolvimento precisa estar acessível na rede local; `127.0.0.1` se refere ao próprio aparelho.

```sh
npm run check
python scripts/importar_farmacia.py
python scripts/validar_dados.py --exigir-dados
python -m unittest discover -s tests -v
npx playwright install chromium
npm run test:e2e
npm run build:android --workspace @mani/app
```

A exportação Android é JavaScript + assets, não um instalador assinado. O build web fica em `apps/web/dist`; Android em `apps/web/dist-android`.

## Offline e atualização

Os catálogos públicos vêm junto com o pacote. Salvos usam SQLite no aplicativo nativo e armazenamento local na web. Não persistimos buscas, localização, receitas ou prontuários.

A web exportada instala um service worker: o primeiro acesso e a conclusão do cache precisam de internet. Depois, a base pode reabrir offline. Mapas externos, PDFs e serviços oficiais continuam precisando de conexão. Atualizar relê os salvos e confere a base instalada; sincronização de novos datasets pela Mula ainda está pendente.

## Estrutura

- `apps/web`: cliente Expo para navegador e celular.
- `apps/api`: adaptador de consulta somente leitura para `/soro` e `/remedio`; ainda não montado no backend nem publicado.
- `data`: catálogos e PDFs oficiais preservados com hashes.
- `scripts`: importação, validação e preparação web offline.
- `tests`: validação de dados e fluxos de navegador.
- `docs`: fontes, contratos, navegação, roadmap e lançamento.

## Fontes, privacidade e cuidado

Todo resultado mostra fonte e data. O botão **192** tem prioridade no módulo Soro. “Não é orientação médica” aparece em todas as telas. A Mani é independente e não se apresenta como órgão governamental.

Carteira de vacinação, histórico e lista pessoal de transplantes permanecem no canal oficial; não coletamos senha gov.br. Integrações pessoais futuras dependem de autorização e arquitetura própria de proteção de dados.

Veja [fontes e limites](docs/FONTES.md), [contrato de dados](docs/DADOS.md), [navegação](docs/NAVEGACAO.md) e [como contribuir](CONTRIBUTING.md). A licença MIT vale para o código; fontes externas mantêm suas condições de uso.

## Localização automática

Ao entrar no Início, em Locais ou Soro, a Mani solicita localização uma vez por sessão. Com permissão, Locais mostra referências até 50 km ordenadas pela distância em linha reta. Fora da cobertura, informa a ausência e permite ver toda a base. Negar ou não conseguir localizar não bloqueia a busca por município. Coordenadas do usuário ficam só na memória; não são enviadas ao backend nem gravadas. As posições das unidades vêm do CNES, não de geocodificação aproximada de cidades.
