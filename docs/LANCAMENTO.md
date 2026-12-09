# Preparação para lançamento

Os ciclos permanecem abertos até a homologação prática. Esta lista não atesta que a Mani está pronta para uso público em emergência.

## Ciclo 1 — dados

- [x] Preservar originais e hashes SHA-256.
- [x] Importação reproduzível do elenco Farmácia Popular.
- [x] Testes de busca, filtros, ausência de cobertura e coordenadas não verificadas.
- [ ] Verificar licença/condições de redistribuição de cada fonte.
- [ ] Conferir integralmente MT com apoio dos serviços de saúde.
- [x] Coordenadas cadastrais CNES das oito unidades do piloto.
- [ ] Validação de campo, malha estadual e tipos exatos de atendimento.
- [x] Farmácias PFPB e recorte CNES/SUS importados nas 27 UFs.
- [ ] Homologar amostras por UF, coordenadas e contatos; validar atualização e redistribuição.
- [ ] RENAME e marcas Anvisa integradas com revisão farmacêutica.
- [ ] Homologar 30 receitas reais anonimizadas com apoio farmacêutico.

## Ciclo 2 — produto

- [x] Cinco abas mobile Início/Locais/Mani/Buscar/Perfil; Salvos em Perfil e lateral na web a partir de 1000px.
- [x] Rede nacional, fichas, telefone, rota externa, fontes, privacidade, guia local sem LLM e contatos.
- [x] Notícias RSS de vacinação e seleção mensal de campanhas de conscientização.
- [ ] Revisar cobertura, data e linguagem dos conteúdos de campanhas; não sugerir oferta local.
- [x] Exportação de bundles web e Android.
- [ ] Homologar teclado, leitor de tela e zoom de texto.
- [ ] Android físico simples: área segura, voltar, localização negada, fonte ampliada, claro/escuro, ligação e salvos.
- [ ] Teste offline no aparelho físico, incluindo primeiro acesso e reabertura.
- [ ] Informar estado da instalação do cache e pacote regional.
- [ ] Revisão dos primeiros cuidados por profissional de saúde.
- [x] Kit Colheita, Rubik, ícone e mascote aplicados; animação web e alternativa estática para movimento reduzido.
- [ ] Homologar mídia e ícone em build nativo assinado.

## Ciclo 3 — operação e publicação

- [ ] Montar `/soro` e `/remedio` na Mula e testar sincronização remota.
- [ ] Domínio, HTTPS, cabeçalhos e reescrita de rotas na hospedagem escolhida.
- [x] Workflow preparado para atualização diária 06:00 Cuiabá (10:00 UTC), com validação antes de registrar dados.
- [x] Workflow na main, com [primeira execução bem-sucedida](https://github.com/ruanalvesbuilder/mani/actions/runs/46801280073); atualiza o GitHub.
- [ ] Confirmar deploy após atualização de dados, responsável, alerta de falhas e rollback.
- [ ] Verificar que clientes antigos/offline exibem a data efetiva da base e limites de atualização.
- [ ] Revisar privacidade e registros técnicos do provedor.
- [ ] Build Android assinado e distribuição. Exportação JS não é APK/AAB.
- [ ] Prints e vídeo finais, com limites de cobertura declarados.
- [ ] Publicar e verificar rotas e offline na URL final.
- [ ] Abertura do código autorizada em 08/12/2026 como projeto experimental, após revisar arquivos e histórico; conferir visibilidade no GitHub. Separar essa abertura do lançamento do aplicativo.

## Comandos reproduzíveis

```sh
npm ci
python -m pip install -r scripts/requirements.txt
python scripts/importar_farmacia.py
python scripts/importar_rede.py --baixar
python scripts/atualizar_campanhas.py
python scripts/importar_calendario.py
python scripts/validar_rede.py
python scripts/validar_dados.py --exigir-dados
python -m unittest discover -s tests -v
npm run check
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e
npm run build:android --workspace @mani/app
npm audit
```

Web: `apps/web/dist`. Bundle Android: `apps/web/dist-android`. Preview: `npm run preview`, em `http://127.0.0.1:4173`.

A hospedagem precisa servir `index.html` nas rotas do aplicativo e preservar arquivos estáticos. `_headers` e `_redirects` são gerados para provedores compatíveis; outros exigem configuração equivalente. Service worker requer HTTPS em produção. Mapas e portais externos exigem internet; ligações dependem do dispositivo.

## Situação desta entrega

Atualizador GitHub diário ativo, distinto do Site estático. A prévia privada versão 1 foi publicada em [Mani](https://mani-saude-ruanalves.ruanalves.chatgpt.site), snapshot do SHA `c316dfc`, implantação `appgdep_6b0f8fa7b2fc8191ac261bbe5abd9e5d` concluída. Isso não é lançamento público nem atualização automática do snapshot. Evidência atual: tipagem, 8 TS, 14 Python e 22 E2E aprovados, revisão visual independente ship após três correções, web e bundle Android exportados. Primeira CI de push/PR main concluída com sucesso. Aparelho físico, revisão clínica, acessibilidade e assinatura Android continuam pendentes.

Antes de abrir o repositório, revisar dados, histórico e atribuições conforme [ECOSSISTEMA-MIT.md](ECOSSISTEMA-MIT.md). Nenhum projeto pesquisado ali foi automaticamente incorporado.

Antes da distribuição pública, revisar condições das fontes e duas lacunas integrais de aviso npm (jimp-compact, tr46), apesar do inventário de 480 dependências e 38 avisos com fontes/hashes já registrados. Ver [CANDIDATA.md](CANDIDATA.md), `THIRD_PARTY_NOTICES.txt`, `DEPENDENCIAS.json` e `../licenses/origens.json`. Os 20 projetos MIT pesquisados continuam candidatos, sem código transplantado nesta entrega.

## Plano das próximas entregas

O [plano de execução das 37 metas](PLANO-DE-EXECUCAO.md) organiza Base, Produto e Lançamento em oito entregas, preserva o que já existe e define testes práticos para fechar cada ciclo. A próxima rodada prepara acessibilidade e Antes de sair/compartilhar enquanto conclui transparência e pacotes regionais; a antecipação de telas não encerra a Base. Traduções com parceiros e extensões clínicas podem ficar fora do MVP seguro em português. Planejamento não significa 37 funcionalidades concluídas.
