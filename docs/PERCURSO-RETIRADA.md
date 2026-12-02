# Do item à farmácia escolhida

| Celular | Computador |
| --- | --- |
| ![Item em consulta na farmácia, celular](imagens/celular-percurso.png) | ![Item em consulta na farmácia, computador](imagens/desktop-percurso.png) |

Ao abrir “Encontrar farmácias na minha região” na ficha do item, o código do catálogo acompanha a lista e a ficha completa da farmácia escolhida. A pessoa vê o item em consulta, endereço, contato, mapa e o checklist correspondente no mesmo percurso. O destino não confirma estoque, reserva, elegibilidade ou dispensação.

O contexto é aceito somente quando o ID pertence ao catálogo instalado e a ficha é de farmácia participante. Um ID desconhecido não gera documentos inventados: a ficha pública da farmácia continua disponível, com aviso de que o item não foi encontrado. Não se aplica checklist PFPB a uma UBS apenas porque há um parâmetro de medicamento na URL.

## Compartilhar e ouvir

- **Compartilhar ficha:** somente dados da farmácia, rota, fonte, data e limites, sem acrescentar automaticamente o item selecionado.
- **Compartilhar preparo da retirada:** por ação separada, acrescenta item, documentos por categoria e fontes/datas das regras e do elenco. Explica que não é reserva ou autorização. Representação continua exigindo conferência específica.
- **Ouvir ficha:** quando há contexto válido, o resumo inclui a farmácia e o item, preservando os avisos de estoque e as regras de documentação.

Nenhuma ação envia mensagem automaticamente. A pessoa escolhe o destino no compartilhamento do sistema ou copia o texto. Não há coleta de receita, CPF, cadastro ou armazenamento de um perfil de medicamentos pela Mani. O código público do item acompanha a rota para permitir recarga; esse endereço pode constar no histórico do navegador e nos registros técnicos da hospedagem. A tela de privacidade informa essa distinção.

## Evidências

Regras testadas: IDs desconhecidos, objetos/arrays e contexto de unidade que não é farmácia são recusados; preparo de absorvente mantém autorização própria, não adiciona receita de medicamento e inclui fontes e limite de estoque. Compartilhamento simples não incorpora o item.

No navegador, em celular e desktop, teste percorre medicamento → lista → farmácia → recarga → checklist → compartilhamento simples → preparo explícito. Outro cenário verifica absorvente e ID desconhecido. A síntese e o envio entre aparelhos continuam com as limitações das suas homologações próprias; não houve confirmação por estabelecimento.

Faltam teste prático com beneficiário/representante, revisão humana de conteúdo e ampliação a outros programas. Metas 6 e 8 permanecem parciais. As marcações do checklist continuam somente na instância da ficha; não constituem prova de documentos ou elegibilidade.
