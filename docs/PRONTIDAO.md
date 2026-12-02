# Perfil de prontidão — Mani

Conferência em 02/12/2026. Estágio: prévia funcional, anterior ao lançamento público.

| Destino | Estado | Próxima entrega verificável |
| --- | --- | --- |
| Navegador local | Exportação web funcional em `apps/web/dist`, servida em `http://127.0.0.1:4173` | Regerar com `npm run build` após mudanças; testar o resultado |
| Prévia hospedada | Sites privado, independente do computador local | Publicar novamente para receber alterações posteriores; GitHub e hospedagem não sincronizam automaticamente |
| VPS | Dockerfile/Compose e servidor estático testados localmente, com rotas, cache, cabeçalhos e usuário não root | Definir servidor/domínio, HTTPS, implantação externa, operação automática e rollback; [roteiro Docker](DOCKER-VPS.md) |
| Android | Expo configurado com pacote `br.com.ruanalvesbuilder.mani`; exportação JS/assets disponível | Configurar builds e assinatura; gerar instalador de teste e AAB; testar aparelho físico, permissões, offline e atualização; preparar ficha e distribuição na loja |
| iOS | Base Expo com suporte a tablet; sem `ios.bundleIdentifier` e sem build iOS homologado | Definir identificador, configurar assinatura/build, testar iPhone/iPad e TestFlight; preparar submissão |
| Backend | Adaptador de consulta local; Mula não implantada | Hospedar e validar somente quando a funcionalidade exigir serviço remoto |

Não há `eas.json` nesta revisão. Hospedar o site em VPS não gera instaladores, assinatura nem aprovação nas lojas. Docker é uma opção de empacotamento da web, não um requisito para o aplicativo nativo.

## Sequência no roadmap

1. **Web em VPS:** configuração reproduzível, domínio/HTTPS, rotas internas, cache e recuperação da versão anterior. Registrar versão implantada e separar atualização do catálogo de publicação do site.
2. **Android de teste:** configuração de build, credenciais fora do Git, instalador e validação em aparelho simples. Verificar teclado, localização recusada, letras ampliadas, retorno do sistema e modo offline.
3. **iOS de teste:** identificador próprio, assinatura e distribuição de teste; homologar áreas seguras, navegação, acessibilidade e permissões.
4. **Lojas:** concluir revisões de dados, conteúdo, licenças e privacidade; preparar imagens e declarações correspondentes às capacidades reais. Submissão e aprovação são etapas próprias.

Essas etapas integram o Ciclo 3 e não encerram os testes práticos pendentes dos ciclos anteriores. Configurações de conta, domínio e credenciais serão necessárias para a implantação efetiva; nenhuma publicação em loja foi realizada.
