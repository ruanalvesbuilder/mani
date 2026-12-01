# Mani · Módulo Remédio — esse remédio é de graça?

## Problema
Muita gente paga por remédio que poderia retirar de graça pelo SUS ou pela Farmácia Popular, porque não sabe que ele está na lista, nem onde retirar, nem quais documentos levar.

## Solução
A pessoa digita o nome do remédio (ou tira foto da receita) e recebe:
- Se é **gratuito** (e por qual programa) ou com desconto
- **Onde retirar** perto dela
- **O que levar** (receita, documento, validade da receita)

## Público
Qualquer brasileiro com receita na mão; farmácias e agentes de saúde que orientam pacientes.

## Diferencial
- Cruza listas públicas que hoje estão em PDFs e páginas diferentes
- Busca pelo **nome comercial** ("Glifage") e não só pelo princípio ativo ("metformina")
- API aberta para outros apps de saúde

## Fontes de dados (confirmar no ciclo 1)
- Lista de medicamentos do programa Farmácia Popular (Ministério da Saúde)
- RENAME (Relação Nacional de Medicamentos Essenciais)
- Lista de farmácias credenciadas no Farmácia Popular
- Tabela de registro de medicamentos da Anvisa (nome comercial ↔ princípio ativo)

## Versão 1 (escopo fechado)
- Busca por nome comercial ou princípio ativo → gratuito / com desconto / não coberto
- Lista de farmácias credenciadas próximas
- "O que levar" para cada programa

## Roadmap
1. **Base:** dataset unificado (princípio ativo, nomes comerciais, programa, apresentação) com script de atualização
2. **Produto:** site de busca + farmácias próximas
3. **Lançamento:** foto da receita (IA lê os nomes), API pública, prints, vídeo

## Stack sugerida
Python para montar o dataset, API simples (Node ou FastAPI), site leve com busca tolerante a erros de digitação.

## Passo a passo para desenvolver
1. Levantar as fontes oficiais e registrar em `docs/FONTES.md` (link, data, formato)
2. Montar `data/medicamentos.json` cruzando listas e nomes comerciais
3. Busca tolerante ("metiformina" encontra "metformina")
4. Página de resultado com programa e "o que levar"
5. Farmácias credenciadas por localização
6. Testar com 30 receitas reais (sem dados pessoais)
7. Publicar

## Comunidade
Farmacêuticos e estudantes de saúde corrigem dados; devs melhoram a busca e o leitor de receita.

## Receita
Consulta gratuita; API para apps de saúde e farmácias; patrocínio institucional.

## Riscos (saúde)
- Não é orientação médica: deixar claro em toda página
- Listas mudam: mostrar a data da última atualização e a fonte
- Foto da receita: processar sem guardar (LGPD, dado de saúde)
