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
  - [x] Passo 1: repositório privado MIT e estrutura inicial
  - [x] Contrato preliminar e validador estrutural com testes
  - [ ] Passo 2: importar e conferir unidades oficiais de MT
  - [ ] Passo 3: fontes, medicamentos e busca
  - [ ] Teste prático dos dados antes do ciclo 2
- [ ] Ciclo 2 — produto
- [ ] Ciclo 3 — lançamento
