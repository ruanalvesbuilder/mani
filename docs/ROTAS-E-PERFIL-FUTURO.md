# Rotas internas e perfil pessoal — evolução proposta

Solicitação do mantenedor em 02/12/2026: manter a versão atual consultiva e pesquisar rotas dentro da Mani, cadastro futuro e acesso ao cartão SUS/dados pessoais. Esta decisão registra a expansão; não cria conta, serviço de autenticação ou integração pessoal nesta entrega.

## 1. Versão para teste agora

Busca e consulta de dados públicos sem inscrição. Mapa do estabelecimento dentro da ficha, rota externa por endereço/ponto cadastral, localização opcional e salvos no dispositivo. Compartilhamento depende de ação explícita. A Mani não consulta CPF, prontuário ou cartão SUS da pessoa.

## 2. Próxima experiência: rota dentro da Mani

É tecnicamente viável e não precisa de cadastro. Um mapa desenha o trajeto; um serviço de roteamento calcula a geometria. A [API oficial do OSRM](https://project-osrm.org/docs/v5.24.0/api/#route-service) oferece rota entre coordenadas, geometria GeoJSON e instruções por etapa. O [exemplo oficial do MapLibre](https://maplibre.org/maplibre-gl-js/docs/examples/add-a-geojson-line/) demonstra desenhar uma linha GeoJSON. São referências de viabilidade, ainda sem biblioteca incorporada ou fornecedor contratado.

Plano para um protótipo verificável:

1. Ação “Como chegar” na ficha abre mapa de rota na Mani, com voltar e endereço de destino visíveis.
2. Origem pela localização autorizada ou informada manualmente. Cadastro não é pré-requisito para calcular rota.
3. Destino cadastral confirmado na interface; quando faltam coordenadas, resolver o endereço com um serviço adequado ou pedir confirmação. Não inventar um ponto no mapa.
4. Mostrar trajeto e instruções, com distância/tempo estimados identificados como estimativas. Só oferecer perfis de transporte realmente suportados pelo serviço.
5. Tratar negativa de localização, origem imprecisa, ausência de trajeto, falha de rede e troca de destino. Manter endereço/telefone e alternativa externa disponíveis.
6. Escolher operação e condições de uso para mapas, geocodificação e roteamento. Não usar servidor público de demonstração como infraestrutura de produção presumidamente ilimitada.
7. Informar que origem/destino serão enviados ao serviço escolhido para calcular a rota; não persistir posição ou histórico por padrão.
8. Testar web mobile/desktop e aparelhos físicos. Não prometer navegação por voz, recálculo em segundo plano ou roteamento offline como parte do primeiro protótipo.

Na emergência, 192 continua acessível; a rota não confirma atendimento, estoque ou despacho de socorro. A distância atual em linha reta não será apresentada como trajeto rodoviário.

## 3. Perfil opcional, depois do piloto

Definir primeiro o benefício: preferências e endereços favoritos, por exemplo, sem obrigar conta para consulta e rota. Separar o que fica só no dispositivo do que seria sincronizado. Antes de um cadastro remoto, definir autenticação, recuperação, exclusão/exportação e armazenamento adequado. Não confundir um perfil da Mani com autenticação gov.br ou acesso automático à saúde pessoal.

## 4. Cartão SUS e informações pessoais

O [Ministério da Saúde descreve o Meu SUS Digital](https://www.gov.br/saude/pt-br/composicao/seidigi/meususdigital) como canal de acesso do cidadão às informações de saúde, alimentado pela RNDS. O [passo a passo oficial da RNDS](https://rnds-guia.saude.gov.br/docs/passo-a-passo/) descreve certificado digital, solicitação de acesso por estabelecimento, ambiente de homologação, conector e aprovação antes de produção.

Essas fontes não demonstram que um aplicativo independente de portfólio tenha acesso geral ao cartão SUS apenas por criar uma conta. A elegibilidade da Mani e a API/escopo aplicáveis precisam ser confirmados com o canal oficial. Até essa definição, o caminho é encaminhar ao Meu SUS Digital, sem pedir senha gov.br, automatizar login ou consultar dados pessoais por CPF.

Condições para uma entrega futura: finalidade e autorização definidas, integração oficial elegível/homologada, backend separado de credenciais, dados mínimos, controle de acesso e exclusão. Nenhuma credencial institucional ou chave fica no app. Um cartão digitado ou anexado pela pessoa, se futuramente escolhido, deve ser identificado como informação fornecida por ela, não como dado validado pelo SUS.

## Ordem e limites

Teste da candidata consultiva → protótipo de rota interna sem conta → decisão de perfil opcional → avaliação institucional de dados pessoais. A abertura pública, revisão de saúde, acessibilidade e distribuição assinada seguem seus critérios próprios. Fontes consultadas em 03/12/2026 UTC (02/12 em Cuiabá).
