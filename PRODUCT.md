# Mani — produto

<!-- impeccable:product-schema 1 -->

## Platform
adaptive

## Stack
Expo (React Native) + TypeScript; dados públicos preparados em Python; SQLite offline; backend na Mula sem Cabeça.

## Users
População em geral, com foco em uso simples no celular. Piloto em Mato Grosso. Inclui pessoas em áreas rurais e com conexão limitada.

## Product Purpose
Reunir serviços públicos de saúde em um único aplicativo: descobrir o serviço, entender acesso e documentos e localizar a fonte oficial. O usuário confirmou essa visão em 01/12/2026.

## Operating Context
Consulta no celular, inclusive sem internet após carregar a base. Não pressupor conta gov.br ou integração autorizada para consultar dados pessoais.

## Capabilities and Constraints
V1: Soro e Remédio. Expansão planejada para vacinação, sangue, órgãos, atendimento e direitos. Fonte oficial e data em toda informação. Nunca afirmar estoque em tempo real a partir de uma lista. Dados pessoais de saúde não são armazenados. Telas podem ser desenvolvidas agora, conforme autorização do usuário, mas ciclos só encerram com validação prática.

## Brand Commitments
Mani, folclore brasileiro, consulta gratuita, português simples. Licença MIT; repositório privado até lançamento. Kit Colheita aprovado: ameixa #34283F, terracota #B95335, folha #607F69 e papel #FAF5EA; versões claras/escura da marca, tipografia Rubik e mascote originais. Contraste dos controles deve adaptar os tons sem redesenhar os arquivos da marca.

## Evidence on Hand
README.md, documentos dos módulos e contrato em docs/DADOS.md. Importados 41 itens reais do elenco Farmácia Popular de 31/08/2026 e um recorte de 8 unidades de soro de MT em 7 municípios. PDFs oficiais preservados com SHA-256 em data/fontes. As oito unidades foram cruzadas pelo código CNES com coordenadas cadastrais oficiais. Sem validação de campo, estoque atual, marcas Anvisa ou base de farmácias. Identidade oficial fornecida em Mani_Kit_Colheita.zip, preservada em apps/web/assets/brand e aprovada em 01/12/2026.

## Product Principles
- Acesso simples antes de cadastro.
- Proveniência e atualização visíveis.
- Funcionar em conexão limitada.
- Encaminhar ao serviço oficial quando não houver integração autorizada.

## Accessibility & Inclusion
Botões grandes, texto legível, leitura por tecnologia assistiva e uso sem conceder localização.

## Localização
Solicitar a permissão automaticamente ao entrar em Início, Locais ou Soro, uma vez por sessão. Ordenar pela posição recebida, mostrar raio de 50 km por padrão e distinguir ausência na base de ausência de atendimento. Oferecer município sem permissão. Não persistir a posição nem enviá-la ao backend.
