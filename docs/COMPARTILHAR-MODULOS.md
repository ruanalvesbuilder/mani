# Compartilhar fichas de medicamento e soro

As fichas do elenco Farmácia Popular e das oito referências de soro do piloto MT agora oferecem compartilhamento explícito, além das fichas da rede nacional e do preparo da retirada. O aplicativo não envia mensagens sozinho: a pessoa escolhe o destino no compartilhamento do dispositivo. Sem integração disponível, pode copiar o texto.

## O que vai no texto

| Ficha | Conteúdo | Limites preservados |
| --- | --- | --- |
| Item do elenco | Apresentação, documentos específicos do item, fonte/data do elenco e das regras | Não inclui farmácia escolhida, receita pessoal ou marcações; não confirma estoque, prescrição ou autorização |
| Referência de soro | 192 primeiro, nome/endereço, telefone cadastrado, rota por endereço e fonte/data | Não confirma soro disponível ou atendimento atual; não é pedido de socorro nem indicação de soro |
| Rede e preparo | Estabelecimento público; item/documentos somente na ação específica de preparo | Preserva a distinção entre compartilhar a farmácia e compartilhar o item consultado |

Os textos são montados por lista explícita de campos. Conversa, localização da pessoa e campos extras da sessão não são serializados. A ficha do item contém uma informação sobre o que foi consultado, por isso explica esse conteúdo antes do compartilhamento. A política de privacidade acompanha a mudança.

## Recuperação e privacidade

Web Share abre o seletor do sistema quando disponível. Sem ele, a Mani tenta a área de transferência e informa a cópia; sem ambas as APIs ou em falha, oferece texto selecionável. Cancelar a janela não exibe erro. O aplicativo nativo usa Share do React Native; envio entre aparelhos e as interfaces nativas reais ainda exigem homologação física.

Não há nova conta, armazenamento de destinatário ou integração com WhatsApp. A pessoa pode escolher esse aplicativo se estiver disponível no seu aparelho. Compartilhar texto pode funcionar offline, mas a entrega da mensagem e a abertura de mapa/fonte dependem dos aplicativos e da conexão.

## Provas e pendências da meta 6

Duas regras novas verificam procedência, documentos por item, limites e exclusão de campos pessoais. Seis cenários de navegador (mobile/desktop) cobrem ficha de medicamento offline, preparo de referência por ação explícita, cancelamento e recuperação de erro. O envio é simulado: os testes não mandam mensagens, não ligam e não provam recebimento em outro aparelho.

A meta continua parcial: faltam o teste físico entre dois aparelhos e a política de links definitivos para fichas em uma publicação pública. A prévia privada não é tratada como permalink público. Não houve ampliação de cobertura de soro nem revisão clínica adicional por causa desta função.

## Capturas reais da web

<img src="imagens/compartilhar-item-celular.png" alt="Ficha do item com compartilhamento e alternativa textual de cópia no celular" width="300">

![Referência de soro com compartilhamento e 192 preservado no computador](imagens/compartilhar-soro-desktop.png)
