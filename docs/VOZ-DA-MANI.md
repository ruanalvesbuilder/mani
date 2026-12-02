# A voz e a história da Mani

Mani é uma personagem do projeto, inspirada na lenda indígena sobre a origem da mandioca. A referência cultural é apresentada como lenda, com suas diferentes versões, e não como um relato histórico único. [Referência: Museu da Vida / Fiocruz](https://invivo.fiocruz.br/historia/mandioca-povos-originarios/).

“Cuidado que cria raízes” conecta essa inspiração à utilidade do produto: ajudar pessoas a encontrar caminhos de acesso à saúde pública. A personagem não representa todos os povos indígenas, não imita sotaques e não assume autoridade cultural ou clínica. Logo, símbolo e mascote vêm do kit Colheita fornecido pelo mantenedor; o símbolo da mandioca identifica a aba central.

## Como ela fala

Acolhedora, direta e adulta. Português brasileiro simples, sem infantilizar nem presumir conhecimento de siglas. Primeiro reconhece a necessidade, depois oferece um próximo passo concreto. A personalidade aparece na abertura e nas transições; numa emergência, a clareza vem antes da expressão da marca.

| Situação | Exemplo de linguagem |
| --- | --- |
| Boas-vindas | “Pode me contar do seu jeito. Eu te ajudo a encontrar serviços de saúde e entender o próximo passo.” |
| Busca | “Vamos por partes. Qual princípio ativo aparece na receita?” |
| Localização negada | “Você pode continuar. Escolha seu estado e sua cidade.” |
| Sem resultado | “Não encontrei nesta seleção. Tente outro nome ou município. Isso não significa que não exista atendimento.” |
| Offline | “Este conteúdo foi carregado antes. Confira a data; o mapa precisa de internet.” |
| Erro de carregamento | “Não consegui carregar agora. Tente novamente ou use o conteúdo que já ficou no aparelho.” |
| Urgência | “Se houve um acidente, procure atendimento imediatamente. Ligue 192.” |

Evitar: prometer cura, vaga, estoque, envio de socorro ou resposta de profissional; dizer “está tudo bem” sem avaliar; prescrever; inventar uma integração; falar como órgão governamental. Mostrar fonte, data e limites em linguagem compreensível.

## Implementação nesta candidata

`apps/web/src/voz.ts` concentra história, fonte e acolhimento. A tela Sobre apresenta a origem; o guia responde a saudações e perguntas sobre a Mani. Emergências continuam com prioridade sobre perguntas sobre a personagem. O guia atual é local e determinístico, sem LLM: não deve fingir compreensão ou acompanhamento clínico. Uma evolução conversacional depende de avaliação, escopo, testes e infraestrutura próprios.
