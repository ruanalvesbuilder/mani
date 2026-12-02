# Leitura opcional das fichas

“Ouvir ficha” lê um resumo público nas fichas de medicamento/insumo, unidade da rede nacional e referência de soro. “Parar leitura” interrompe. O texto integral, documentos, fonte, mapa e contatos continuam na tela; não há leitura automática nem reprodução da conversa da Mani.

O resumo inclui os dados essenciais e limites do cadastro. Medicamentos preservam a diferença entre documentos de medicamento, fralda e absorvente. Datas são faladas por extenso; URLs não são soletradas. Referência de soro começa com o contato de emergência e não afirma estoque. O botão 192 permanece independente da leitura.

## Plataformas

Na web, usa `speechSynthesis`, solicitando português brasileiro e preferindo uma voz local quando disponível. Se a lista ainda não estiver disponível, solicita o idioma ao mecanismo padrão sem aguardar indefinidamente. Sem suporte, o botão fica desabilitado e o motivo aparece junto ao texto. Falha permite continuar lendo na tela.

No aplicativo nativo, usa `expo-speech@58.0.4`, versão indicada pelo SDK instalado. [Documentação oficial](https://docs.expo.dev/versions/latest/sdk/speech/). Não foi implementada pausa porque a API não a oferece no Android; há parada explícita e novo início. A disponibilidade de vozes, volume e eventual uso de rede dependem do sistema. No iPhone, o modo silencioso pode impedir o áudio. Não se promete síntese offline em todos os aparelhos.

Ao perder o foco da rota ou receber estado de aplicativo inativo/background, a leitura é cancelada. Um identificador da sessão de voz impede callbacks antigos de alterarem o estado de uma nova leitura. O cliente não registra áudio, não pede microfone e não envia texto a um serviço de IA da Mani. O mecanismo de voz do sistema/navegador tem suas próprias condições e pode usar conexão.

## Atribuição

O pacote Expo Speech publica o texto MIT no próprio pacote; está incluído nos avisos e no inventário atualizado de **480 dependências**. As três lacunas históricas de outras dependências permanecem abertas. A adição não substitui revisão das licenças dos binários nativos distribuídos.

## Evidências e pendências

Testes de regra verificam documentos por tipo, datas, limites, prioridade da emergência e ausência de campos extras de sessão. Os testes de navegador usam mecanismo de voz simulado: não iniciam áudio no ambiente de teste. Verificam comando explícito, parar, navegação, evento de visibilidade/background simulado, suporte ausente e falha assíncrona, preservando a ficha em texto. Exportação Android confirma empacotamento, não áudio físico.

Permanecem necessários: ouvir e conferir pronúncia/conteúdo em Android simples e iPhone; testar aparelhos sem voz brasileira instalada, modo silencioso e sem rede; homologar TalkBack/VoiceOver sem sobreposição ou distração. O resumo não muda foco nem move a rolagem automaticamente. Leitura do guia conversacional, demais textos e qualquer áudio personalizado da personagem ficam para evolução própria. A meta 9 segue parcial.
