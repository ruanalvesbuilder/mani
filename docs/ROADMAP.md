# Roadmap da Mani — saúde pública, mais perto

Atualizado em 01/12/2026. Visão confirmada pelo mantenedor: um aplicativo gratuito de utilidade pública que reúne serviços oficiais de saúde, com linguagem simples, identidade própria e acesso pelo navegador e pelo celular. Android usa a mesma base Expo + TypeScript. Kit Mani Colheita recebido e aprovado pelo mantenedor em 01/12/2026.

## Os três ciclos

O projeto continua com **3 ciclos por entrega**: base → produto → lançamento. Novos módulos entram em entregas posteriores, cada uma percorrendo os mesmos ciclos. Não há prazo de calendário prometido: dados, revisão de saúde e teste prático determinam a passagem.

| Ciclo | Resultado esperado | Critério para encerrar |
| --- | --- | --- |
| 1 — Base | Fontes, dados, validação, atualização reproduzível e contrato da API | Dados conferidos, licença/proveniência registradas, busca validada e teste prático dos dados |
| 2 — Produto | Telas, navegação, fichas, acessibilidade e uso offline | Fluxos testados no navegador e em Android físico simples, com e sem conexão |
| 3 — Lançamento | Cobertura declarada, hospedagem, Android, documentação e operação | Integração com Mula validada, revisão final dos dados, monitoramento e publicação preparados e executados |

Em 01/12/2026, o usuário autorizou antecipar telas e funções enquanto a base ainda é ampliada. Isso não encerra os ciclos 1 ou 2 nem substitui os testes práticos.

## Entrega atual — ampliação nacional autorizada

- [x] Monorepo, Expo + TypeScript e scripts em Python.
- [x] 41 itens importados do elenco Farmácia Popular de 31/08/2026, com fonte preservada.
- [x] Recorte inicial de 8 unidades em 7 municípios de MT, com página de origem; sem coordenadas ou estoque inventados.
- [x] Busca por princípio ativo, incluindo tolerância a erros de digitação.
- [x] Telas de início, busca, locais, salvos e perfil; fichas de unidade e medicamento.
- [x] Telefone, rota externa por endereço, fonte e data visíveis.
- [x] Botão 192 fixo nas consultas de Soro e na ficha da unidade.
- [x] Salvos locais, sem conta ou histórico de buscas.
- [x] Cache da versão web exportada; dados incluídos no pacote Android.
- [x] Adaptador de consulta somente leitura para `/soro` e `/remedio`, ainda sem serviço publicado.
- [x] Cruzar as oito unidades do piloto com coordenadas cadastrais do CNES e ordenar proximidade.
- [x] Solicitar localização automaticamente, tratar negativa/falha e ordenar referências; em Soro, avisar se nenhuma está até 50 km sem filtrar por padrão.
- [ ] Conferir integralmente MT, validar dados em campo e cruzar malha estadual.
- [x] Importar 27.538 farmácias participantes e 51.629 unidades CNES/SUS nas 27 UFs; cruzar coordenadas de 9.475 farmácias.
- [ ] Conferir amostras por UF, alterações de cadastro e regras de acesso com serviços locais.
- [ ] Cruzar registros Anvisa para nomes comerciais, concentração e apresentação sem inferir equivalência clínica.
- [ ] Incorporar RENAME com distinção entre presença na lista, componente de assistência e acesso real.
- [ ] Sincronizar bases regionais pelo backend Mula; atualização do conteúdo separada da atualização do app.
- [ ] Testar 30 receitas reais anonimizadas com apoio farmacêutico. As 30 consultas automatizadas atuais são sintéticas.
- [ ] Teste offline e de acessibilidade em celular Android físico simples.
- [x] Aplicar kit Colheita, Rubik, ícone, mascote e animação web com redução de movimento; fallback estático nativo.
- [x] Ampliar a rede geral e farmácias para 27 UFs, por autorização explícita do mantenedor em 01/12/2026.
- [ ] Ampliar especificamente as referências de soro além das oito unidades MT, com conferência por fonte estadual.
- [x] Guia local determinístico em tela própria, sem LLM ou diagnóstico; navegação mobile Início/Locais/Mani/Buscar/Perfil e lateral desktop.
- [x] Notícias de vacinação por RSS oficial e contatos por tel:.
- [x] Seleção automática do mês atual, seletor de 12 meses e 32 temas de conscientização importados da PortosRio, com fonte e limites de oferta local.
- [ ] Revisar vigência e contexto editorial dos temas mensais antes de divulgação; a seleção não cobre todas as campanhas brasileiras.
- [ ] Confirmar workflow diário na branch padrão e primeira execução; acompanhar falhas e versão publicada. Configurado para 06:00 Cuiabá, sem operação em produção atestada.
- [ ] Hospedagem, pacote Android assinado e publicação. Nenhuma publicação foi feita nesta etapa.

## Expansão priorizada

| Entrega | Módulos | Primeira capacidade útil | Dependências e limites |
| --- | --- | --- | --- |
| 2 | Vacinação e sangue | Notícias oficiais e localização CNES já disponíveis; completar calendários, campanhas, hemocentros e documentos de acesso | Confirmar fontes locais, horários e escopo de agendamento; carteira pessoal permanece no canal oficial |
| 3 | Órgãos, tecidos e medula | Explicar como acessar os serviços, localizar centrais e abrir consulta oficial de transplantes | Histórico, inscrição e posição na lista não são dados abertos; integração pessoal exige autorização formal e arquitetura específica |
| 4 | UBS, UPA e atenção básica | Rede CNES já consultável; conferir tipos, contatos e documentos por território | CNES identifica cadastro; não comprova atendimento naquele momento, fila, especialidade disponível ou unidade aberta |
| 5 | Direitos e acesso | Guias de documentos, saúde bucal, dignidade menstrual, reabilitação e serviços por público | Revisão por programa e território; não afirmar elegibilidade definitiva sem verificar as regras |
| 6 | Rede local e operação | Parcerias com municípios, confirmação por unidades e atualização comunitária moderada | Toda contribuição passa por revisão; estoque/horário só aparecem como confirmados com origem, responsável e validade |

Prioridades podem mudar conforme disponibilidade de dados e parceiros. Todo novo módulo precisa de fonte verificável, mantenedor de dados e um fluxo útil antes de virar botão na tela principal.

## Como interligar sem prometer integrações inexistentes

1. **Catálogo público:** busca por necessidade, município, serviço e documentos. Sem login.
2. **Encaminhamento oficial:** abrir o serviço responsável para vacinação, Hemovida, transplantes e outros fluxos autenticados. Identificar claramente que o usuário saiu da Mani.
3. **Integração autorizada:** avaliar APIs documentadas, convênios, consentimento, autenticação e proteção de dados antes de incorporar qualquer dado pessoal. Não coletar senha gov.br nem fazer scraping de contas autenticadas.

O Meu SUS Digital já reúne dados de vacinação, exames, medicamentos e transplantes. A Mani deve complementar esse serviço com descoberta por necessidade, orientação local, leitura fácil, fonte transparente e uso em conexão limitada, evitando duplicar prontuário.

## Ideias que dão personalidade e utilidade

- **“O que você precisa hoje?”** Organizar o acesso pela necessidade, mantendo os módulos como caminho secundário.
- **“Antes de sair”** Documentos, endereço, telefone, data da fonte e necessidade de confirmar atendimento reunidos na ficha.
- **Cobertura honesta:** mostrar o que está conferido, o que é parcial e quando o conteúdo foi consultado.
- **Pacote da região:** dados públicos baixados por UF, tamanho visível e atualização verificável; mapas offline dependem também dos tiles e licenças.
- **Acesso sem localização:** município digitado funciona mesmo com permissão negada.
- **Colaboração verificável:** propor correção e acompanhar revisão, sem publicar informação médica diretamente.
- **Acessibilidade primeiro:** fonte do sistema, contraste, leitor de tela, alvos grandes e funcionamento com uma mão.

Alertas pessoais, lembretes de vacinação, registro de doação e outros recursos que revelem dados de saúde não entram automaticamente: exigem uma decisão explícita de privacidade e armazenamento em uma entrega futura.

## Banco de ideias — revisão de 01/12/2026

Ideias registradas para avaliação. Não estão autorizadas para implementação; cada uma passa pelos três ciclos e pelas regras de fonte, privacidade e cobertura honesta.

**Prioridade antes de novas ideias:** publicar a web estática, confirmar o workflow em main e testar em um Android simples.

### Alcance
1. **Páginas por município para busca orgânica:** páginas estáticas como “Farmácia Popular em Rondonópolis” ou “UBS em Cuiabá”, geradas da base nacional, com endereço, telefone, fonte e data.
2. **Compartilhar ficha pelo WhatsApp:** texto pronto com nome, endereço, telefone, link de rota, o que levar e data da fonte, via link de compartilhamento do sistema. Sem integração ou envio pela Mani.
3. **QR code em cartazes de UBS e farmácias:** abre direto a ficha da unidade; apoia parcerias municipais.

### Utilidade
4. **Cartão offline “Fui picado: o que NÃO fazer”:** orientações oficiais do Ministério da Saúde (sem torniquete, não cortar, não sugar), ligar 192 e ir à unidade de referência.
5. **Conferir itens da receita por texto:** a pessoa digita ou cola os nomes e vê quais constam no elenco Farmácia Popular. Sem foto, sem gravar e sem inferir equivalência clínica.
6. **Leitura em voz alta:** usar o recurso de voz do próprio sistema em fichas e no guia, para idosos e baixa escolaridade.
7. **Atalho do 192 e instalação como app (PWA)** na tela inicial do celular.

### Sustentação
8. **Painel mínimo para secretarias:** a unidade confirma disponibilidade de soro ou remédio com data e responsável; a ficha mostra a confirmação e sua validade. Piloto com um município antes de ampliar.
9. **Contagem anônima de buscas sem resultado:** somente totais por termo e município, sem dado pessoal, para priorizar dados. Exige decisão explícita de privacidade, pois hoje nenhuma busca é persistida.

## Mapa inicial de fontes oficiais

Consulta em 01/12/2026:

- [Meu SUS Digital](https://www.gov.br/saude/pt-br/composicao/seidigi/meususdigital): serviços já existentes e acesso às informações pessoais no canal oficial.
- [Farmácia Popular](https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular): elenco e orientação de acesso.
- [Hospitais de referência para animais peçonhentos](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/hospitais-de-referencia): listas estaduais.
- [Vacinação](https://www.gov.br/saude/pt-br/vacinacao/): informação oficial e calendários.
- [Hemovida](https://www.gov.br/pt-br/servicos/consultar-o-guia-hemovida-para-obter-as-regras-para-doacao-de-sangue): serviço oficial de doação de sangue.
- [Guia Transplantes](https://www.gov.br/pt-br/servicos/consultar-no-guia-transplantes-as-informacoes-sobre-a-sua-posicao-na-fila-de-espera): acompanhamento pessoal no Meu SUS Digital.
- [Consulta ao Sistema Nacional de Transplantes](https://www.gov.br/pt-br/servicos/consultar-posicao-em-lista-de-espera-transplante-de-orgaos-e-corneas): canais e requisitos oficiais.
- [Dados abertos de estabelecimentos de saúde](https://www.gov.br/saude/pt-br/acesso-a-informacao/sic/dados-em-transparencia-ativa/seidigi): referência oficial do cadastro CNES, já usado no recorte nacional; não é integração com dados pessoais.

Não foi identificada nesta pesquisa uma API pública que autorize terceiros a ler a carteira pessoal ou a posição individual de transplantes. Ausência de identificação não prova inexistência: requer análise técnica e contato institucional na etapa de integração.

## Próximas entregas verificáveis

1. Homologar a rede nacional e o guia em celular simples: negativa de localização, cidades homônimas, coordenadas ausentes, teclado, leitor de tela, texto ampliado e claro/escuro.
2. Concluir operação de atualização com comparação de versões, alertas de falha, rollback e conferência editorial de campanhas; confirmar workflow em main e implantação antes de chamar o serviço de ativo.
3. Versionar pacotes regionais pela Mula: tamanho e data visíveis, download explícito, hash, atualização e recuperação offline; testar Android físico e gerar APK/AAB assinado.
4. Conferir Anvisa e RENAME com profissional farmacêutico, distinguindo registro sanitário, apresentação, elenco, componente e acesso real.
5. Entregar sangue e hemocentros com fontes locais, requisitos revisados e caminho oficial; desenvolver órgãos/tecidos/medula sem expor lista individual. Qualquer dado pessoal exige autorização formal, consentimento quando aplicável, autenticação, auditoria, minimização e responsabilidade definidas.
6. Abrir correções comunitárias moderadas com origem, revisão e data, sem publicação automática de alegações clínicas ou de estoque. Revisar licenças e atribuições a cada incorporação.

O [estudo do ecossistema](ECOSSISTEMA-MIT.md) prioriza referências para acessibilidade, testes e qualidade CNES; é pesquisa, não código incorporado. Avaliar cada candidato pelo ganho concreto, compatibilidade e licença da revisão escolhida, preservando avisos e contribuindo correções quando possível.
