# Adaptador da API Mani

`catalogo.ts` exporta `consultarCatalogo(request: Request): Response`, sem servidor próprio, para montagem na futura Mula sem Cabeça.

- `GET /soro?municipio=Cuiaba&tipo=cobra&limite=50`
- `GET /remedio?q=metiformina&limite=50`

Respostas incluem versão, cobertura, total, dados e estoque não confirmado. `limite` aceita 1–100; filtros têm tamanho limitado. Escritas retornam 405. Não há dados pessoais.

O adaptador está testado, mas não montado na Mula nem publicado. O cliente usa o snapshot incluído no pacote. Atualização remota depende dessa integração.
