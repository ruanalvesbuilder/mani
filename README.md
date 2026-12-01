# Mani — a saúde pública que ninguém sabe onde fica

> Lenda: Mani, a menina indígena de cujo túmulo nasceu a mandioca, a raiz que alimenta e sustenta o povo. Aqui, ela cuida de quem precisa achar soro, remédio e atendimento pelo SUS.

## Ideia
Uma plataforma só, com vários **módulos de saúde pública**, todos respondendo perguntas difíceis de achar sozinho. Mesma base técnica (dados abertos + mapa + funciona offline); cada módulo é uma "raiz".

## Módulos
| Módulo | Pergunta que responde | Status |
|---|---|---|
| **Soro** ([MODULO-SORO.md](MODULO-SORO.md)) | "Fui picado: onde tem soro para cobra, escorpião ou aranha perto de mim?" | v1 |
| **Remédio** ([MODULO-REMEDIO.md](MODULO-REMEDIO.md)) | "Esse remédio é de graça? Onde retiro? O que levo?" | v1 |
| Vacina | "Onde tomo a vacina X hoje e o que levo?" | depois |
| Atendimento | "Qual UBS/UPA está aberta agora perto de mim?" | depois |
| Direitos | "O que o SUS cobre para o meu caso?" | depois |

## Formato: aplicativo
**App** (Android e iOS) é o centro, porque precisa funcionar **offline** no mato, na estrada e em lugar sem sinal.
- Tela inicial: "O que você precisa?" com botões grandes (Soro · Remédio · depois Vacina, Atendimento)
- Dados da região guardados no celular (SQLite) e atualizados quando houver internet
- Botão **192** fixo no módulo Soro; rota no mapa; ligar para a unidade
- Stack do app: **Expo (React Native) + TypeScript**, mapas com MapLibre/OpenStreetMap; backend e API na **Mula sem Cabeça** (projeto 06); datasets montados em Python

## Versão 1
Só **Soro** e **Remédio**, com a mesma tela inicial: "O que você precisa?" e dois botões grandes.

## Roadmap
1. **Base:** datasets abertos dos dois módulos (começando por MT, depois Brasil), scripts de atualização e validação, API única (`/soro`, `/remedio`)
2. **Produto:** app Expo (Android, iOS e web), offline, com mapa, fichas, botão 192 e "o que levar"
3. **Lançamento:** Brasil inteiro, API pública documentada, prints, vídeo; abrir issues para os próximos módulos

## Stack sugerida
Expo (React Native) + TypeScript, SQLite para dados offline, MapLibre/OpenStreetMap e backend na Mula sem Cabeça (projeto 06). Python para montar e validar os datasets. As sugestões antigas de PWA nos documentos dos módulos ficam substituídas por esta decisão.

## Passo a passo para desenvolver
1. Criar repositório `mani` (privado, MIT) com `data/`, `scripts/`, `apps/web`, `apps/api`
2. Seguir o passo a passo do `MODULO-SORO.md` (dataset + validação)
3. Seguir o passo a passo do `MODULO-REMEDIO.md` (dataset + busca)
4. Tela inicial com os dois módulos e localização
5. Offline (SQLite no app) e teste num celular simples sem internet
6. API pública dos dois datasets
7. Prints, vídeo, README, publicar

## Regras de segurança (saúde)
- Nunca substituir o SAMU: botão **192** sempre visível no módulo Soro
- Toda informação com **fonte oficial e data** de atualização
- "Não é orientação médica" em todas as páginas
- Nenhum dado de saúde do usuário é guardado (LGPD)

## Comunidade e receita
Voluntários e estudantes de saúde atualizam dados do seu estado; devs criam novos módulos. Consulta sempre gratuita; receita com painéis e implantação para secretarias de saúde e API para apps de saúde.

## Desenvolvimento — ciclo 1 iniciado

Estrutura inicial criada em `data/`, `scripts/`, `apps/web` e `apps/api`. O cliente será Expo + TypeScript; as telas ainda não foram implementadas. Catálogos vazios até a importação oficial.

Requer Python 3.12 ou superior, sem dependências externas nesta etapa:

```sh
python scripts/validar_dados.py
python -m unittest discover -s tests -v
python scripts/validar_dados.py --exigir-dados
```

O último comando deve falhar enquanto os catálogos estiverem vazios. Próximo passo: obter e conferir a lista oficial de soro de MT. Veja [contrato de dados](docs/DADOS.md) e [fontes pendentes](docs/FONTES.md). O ciclo 1 só termina após datasets oficiais, busca, integração e teste prático.
