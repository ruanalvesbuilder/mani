# Cliente Mani — Expo + TypeScript

Mesma base React Native para navegador, Android e iOS. A pasta mantém o nome `web` do passo a passo original.

Na raiz: `npm install` e `npm run web`. Para Expo compatível em celular: `npm start`. `npm run build:android --workspace @mani/app` exporta JavaScript e assets; não gera APK/AAB assinado nem substitui teste físico.

Cinco abas: Início, Locais, Buscar, Salvos e Perfil. Busca tolerante, fichas, telefone, rota externa, fontes e privacidade. 192 fixo no Soro e na ficha da unidade.

Dados públicos vêm no pacote. Salvos usam SQLite no nativo e armazenamento local no navegador. Não persistimos texto de busca ou localização. Sincronização remota ainda não existe.

`npm run build` exporta a web e prepara cache offline, manifesto e cabeçalhos. O primeiro acesso e instalação do cache precisam de rede; depois a base pode reabrir offline. Mapas e portais externos precisam de internet.

Navegação em `src/Navigation.tsx`, componentes em `src/ui.tsx`, telas em `src/screens.tsx` e regras em `src/domain.ts`. Identidade Mani Colheita aplicada: logo por tema, Rubik, ícone e mascote. Web usa animação WebM com fallback PNG e movimento reduzido; no nativo, a mascote usa o PNG estático. Loaders usam APNG na web e imagem estática no nativo.
