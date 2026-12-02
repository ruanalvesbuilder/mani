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
- [ ] Farmácias credenciadas, RENAME e marcas Anvisa integradas.
- [ ] Homologar 30 receitas reais anonimizadas com apoio farmacêutico.

## Ciclo 2 — produto

- [x] Cinco abas, busca, fichas, telefone, rota externa, fontes, privacidade e salvos.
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
- [ ] Responsável, frequência e alerta de falhas para cada atualização de dados.
- [ ] Revisar privacidade e registros técnicos do provedor.
- [ ] Build Android assinado e distribuição. Exportação JS não é APK/AAB.
- [ ] Prints e vídeo finais, com limites de cobertura declarados.
- [ ] Publicar e verificar rotas e offline na URL final.
- [ ] Abrir repositório somente no lançamento, após revisar arquivos e histórico.

## Comandos reproduzíveis

```sh
npm ci
python -m pip install -r scripts/requirements.txt
python scripts/importar_farmacia.py
python scripts/validar_dados.py --exigir-dados
python -m unittest discover -s tests -v
npm run check
npm run build
npx playwright install chromium
npm run test:e2e
npm run build:android --workspace @mani/app
npm audit
```

Web: `apps/web/dist`. Bundle Android: `apps/web/dist-android`. Preview: `npm run preview`, em `http://127.0.0.1:4173`.

A hospedagem precisa servir `index.html` nas rotas do aplicativo e preservar arquivos estáticos. `_headers` e `_redirects` são gerados para provedores compatíveis; outros exigem configuração equivalente. Service worker requer HTTPS em produção. Mapas e portais externos exigem internet; ligações dependem do dispositivo.
