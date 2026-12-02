# Mani — instruções para agentes de IA (Claude Code, Antigravity, Cursor)

App de saúde pública por módulos: soro antiveneno (offline) e remédio grátis pelo SUS/Farmácia Popular; depois vacina, UBS/UPA e direitos.
Repositório: `ruanalvesbuilder/mani` (privado até o lançamento) · Licença: MIT © Ruan Alves.
Arquivo mestre de todos os projetos: `../PROJETOS-MIT.md`.

## Leia antes de qualquer coisa
- `README.md` desta pasta: visão, v1 (escopo fechado), roadmap em 3 ciclos, stack, passo a passo, riscos.
- Backend: Mula sem Cabeça + datasets em Python.

## Regras
- Seguir o **passo a passo** do README na ordem; um ciclo termina com teste prático antes do próximo.
- **Escopo da v1 fechado.** Ideia nova vai para a seção de roadmap, não para o código da v1.
- Segurança e LGPD desde o início: nenhuma chave no app/front nem no repositório (só `.env`, ignorado pelo Git); dados pessoais anonimizados.
- App em **Expo (React Native) + TypeScript**; testes automatizados nas regras principais.
- Commits pequenos e descritivos, em português.
- Ao terminar um passo, atualizar a seção **Estado** abaixo.

## Estado
- [ ] Ciclo 1 — base (em andamento)
  - [x] Repositório privado MIT e estrutura inicial
  - [x] Elenco Farmácia Popular: 41 itens, original e importação reproduzível
  - [x] Recorte de 8 unidades oficiais de soro de MT, com fonte e página
  - [x] Validador, busca tolerante e adaptador API testados
  - [x] Coordenadas cadastrais das 8 unidades cruzadas com o CNES
  - [ ] Conferência integral de MT, validação de campo, Anvisa, RENAME e farmácias
  - [ ] Revisão de fontes/licenças e teste prático dos dados
- [ ] Ciclo 2 — produto (telas antecipadas por autorização do usuário em 01/12/2026)
  - [x] Expo + TypeScript, cinco abas, busca, fichas, telefone e rota externa
  - [x] 192 fixo, salvos locais, fontes e privacidade
  - [x] Pedido automático de localização, proximidade até 50 km e busca sem permissão
  - [x] Exportação web, cache offline e bundle Android
  - [ ] Homologação em Android físico simples e acessibilidade
  - [x] Identidade Colheita, Rubik, ícone e mascote; animação web com fallback
  - [ ] Pacote regional e sincronização pela Mula
- [ ] Ciclo 3 — lançamento
  - [x] Roadmap de expansão e checklist de publicação
  - [ ] Backend hospedado, revisão final, distribuição Android e publicação

Visão confirmada: utilidade pública de saúde para população geral, navegador e celular. Novos módulos em docs/ROADMAP.md. Repositório permanece privado.
