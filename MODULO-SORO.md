# Mani · Módulo Soro — onde tem soro antiveneno perto de mim

## Problema
Na hora de uma picada de cobra, escorpião ou aranha, cada minuto conta, e quase ninguém sabe qual unidade tem soro e para qual tipo de acidente. A informação existe, mas está em listas oficiais difíceis de achar, e muitas vezes no lugar do acidente não há internet.

## Solução
Abriu, mostrou: **a unidade de referência mais próxima para aquele tipo de acidente**, telefone, rota e o botão **ligar 192 (SAMU)**. Junto, os primeiros socorros corretos (o que fazer e o que **não** fazer). Funciona **offline**: a base da região fica salva no celular.

## Público
Moradores e trabalhadores do campo, motoristas, turistas, equipes de saúde e brigadas rurais.

## Diferencial
- **Offline-first** (PWA): funciona sem sinal depois do primeiro acesso
- **Dataset aberto** e versionado das unidades de referência, por tipo de soro
- **Confirmação de disponibilidade** com data e hora, feita pela própria unidade (fase 2), nunca inventada
- Já existe app oficial que localiza unidades (Soro Brasil, citado na conversa com o GPT — confirmar); o diferencial aqui é offline, dados abertos, API e confirmação recente

## Fontes de dados (confirmar no ciclo 1)
- Lista oficial do Ministério da Saúde de unidades de referência para acidentes por animais peçonhentos, por estado
- Protocolos oficiais de primeiros socorros do Ministério da Saúde

## Versão 1 (escopo fechado)
- Escolher o tipo de acidente (cobra, escorpião, aranha, lagarta) → lista de unidades por distância
- Ficha: endereço, telefone, rota no mapa, botão 192
- Primeiros socorros oficiais em linguagem simples
- Funciona offline para o estado escolhido

## Roadmap
1. **Base:** dataset em JSON/CSV das unidades (começar por MT) com script de atualização e validação
2. **Produto:** PWA offline com geolocalização, ficha e primeiros socorros
3. **Lançamento:** todos os estados, API pública do dataset, prints, vídeo, publicação

## Stack sugerida
PWA em React/Vite ou Svelte com service worker, mapa com OpenStreetMap (Leaflet/MapLibre), dataset versionado no próprio repositório.

## Passo a passo para desenvolver
1. Baixar a lista oficial, transformar em `data/unidades.json` (nome, endereço, coordenadas, telefone, tipos de soro, fonte, data)
2. Script que valida o arquivo (campos, coordenadas dentro do estado)
3. Tela inicial: 4 botões grandes (tipos de acidente) + localização
4. Lista ordenada por distância e ficha da unidade
5. Página de primeiros socorros (texto oficial, com fonte)
6. Service worker para uso offline
7. Testar sem internet num celular simples
8. Publicar dataset + app

## Comunidade
Voluntários conferem e atualizam unidades do seu estado (issue "atualizar unidade X"). Bom projeto para quem quer contribuir sem saber muito código.

## Receita
Consulta sempre gratuita. Receita possível: painel para secretarias de saúde confirmarem disponibilidade, e implantação para municípios.

## Riscos (sério: saúde)
- **Nunca** substituir o SAMU: o botão 192 vem primeiro, sempre
- Mostrar a data de atualização de cada unidade; nunca afirmar disponibilidade sem confirmação recente
- Primeiros socorros só com texto oficial, citando a fonte
