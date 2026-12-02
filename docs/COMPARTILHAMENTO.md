# Compartilhar uma referência pública

Nas fichas completas da rede nacional, “Compartilhar ficha” prepara nome, endereço, telefone cadastrado ou indicação de ausência, link da rota, fonte e data. O texto lembra que cadastro não confirma atendimento ou disponibilidade; nas farmácias, pede confirmar estoque e regras de retirada. Não generaliza documentação clínica.

O aplicativo não envia mensagens a contatos. Na plataforma nativa abre o compartilhamento do sistema; na web usa o compartilhamento do navegador quando disponível. Sem essa opção, tenta copiar; se não houver permissão ou integração, mostra um campo de texto selecionável. Cancelar a janela do navegador não é apresentado como falha nem sucesso de envio.

O texto é construído por lista explícita de campos públicos, sem serializar a sessão. Não inclui CPF, receita, conversa, termos buscados ou posição do usuário. Coordenadas presentes no texto são da unidade cadastrada. O compartilhamento com terceiros só ocorre quando o usuário escolhe o destino no dispositivo.

## Evidências e pendências

Teste de regra verifica procedência, data, rota por endereço/coordenadas, ausência de telefone e exclusão de propriedades extras da sessão. Testes de navegador verificam a preparação para a API de compartilhamento e o texto manual quando as integrações estão ausentes, em celular e desktop. A API é simulada no teste: não se alega envio real ao WhatsApp.

Com um item escolhido no percurso, “Compartilhar preparo da retirada” acrescenta item e documentos por categoria à farmácia, com fontes/datas e sem confirmação de estoque. É uma ação separada; o compartilhamento simples continua somente com o estabelecimento. Ver [percurso de retirada](PERCURSO-RETIRADA.md).

Ainda falta testar dois aparelhos, a folha de compartilhamento Android/iOS, permissões de cópia em navegadores reais e retorno à ficha por URL pública estável. A distribuição hospedada permanece privada. Compartilhamento isolado de medicamento e de soro, demais programas e homologação prática continuam no plano. A meta 6 está parcial.
