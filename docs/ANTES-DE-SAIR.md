# Antes de sair — retirada no Farmácia Popular

Nas fichas de itens do elenco, a Mani oferece checklist de documentos marcado apenas na sessão, confirmação de estoque/horário/endereço com a farmácia e regras de representação. Os dados da farmácia são consultados pela ação “Encontrar farmácias na minha região”; ainda não existe seleção de destino vinculada ao medicamento.

## Fonte e decisões

Conferência documental em 02/12/2026: [Ministério da Saúde — Farmácia Popular](https://www.gov.br/saude/pt-br/composicao/sectics/farmacia-popular). Conteúdo resumido em [regras-retirada.json](../data/regras-retirada.json); não é uma API de elegibilidade nem atualização clínica automática. Revisão humana ainda pendente.

| Caso | Seção da fonte | Regra na interface |
| --- | --- | --- |
| Medicamento | Acesso ao programa | Identificação/CPF e receita válida do SUS ou particular |
| Fralda | Fraldas geriátricas | Identificação/CPF; prescrição/laudo/atestado, faixa etária ou deficiência e CID quando aplicável |
| Absorvente | Programa Dignidade Menstrual | Identificação/CPF e autorização válida; critérios próprios, sem receita de medicamento |
| Representante de paciente acamado ou impossibilitado | Pacientes acamados e representante legal | Documentos do paciente/representante e comprovação de representação conforme a fonte; regras não extrapoladas ao programa de absorventes |

A página oficial contém trechos diferentes sobre os canais de emissão da autorização menstrual: o checklist mantém orientação de acesso pelo Meu SUS Digital e ajuda na UBS, sem tentar emitir a autorização. Não acessa gov.br ou dados pessoais. Elegibilidade e dispensação permanecem com o programa e o estabelecimento.

## Testes e limites

Navegador em celular e desktop: marcar/desmarcar, recarregar sem persistir, abrir regras de representação, diferenciar as três categorias, mostrar a data e conferir botão em largura de 320 px. Os documentos são uma ajuda de preparação, sem bloquear busca, rota ou emergência.

O checklist não é inserido no módulo Soro: não se condiciona socorro a documentos, telefonema de confirmação ou etapas de preparação. Permanecem pendentes revisão profissional/humana, teste prático com beneficiário/representante, vínculo do destino à ficha do medicamento e ampliação segura aos demais serviços. As metas 8 e 18 seguem parciais.
