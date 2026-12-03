# Atualização de bases com recuperação e histórico

## Escopo

`scripts/atualizar_bases.py` consulta o cadastro de farmácias participantes PFPB, CNES e municípios IBGE, notícias de vacinação e campanhas mensais. O elenco de medicamentos e as referências de soro têm processos de revisão próprios: validar seus arquivos não significa baixar conteúdo novo dessas fontes. Não há estoque, agenda ou disponibilidade em tempo real.

## Falha e versão anterior

Antes de executar os importadores, o controle preserva os bytes das saídas conhecidas: pacotes estaduais, metadados, campanhas, calendário, status e histórico. Se uma etapa lança uma exceção, restaura as saídas anteriores e remove apenas as saídas novas da tentativa. Arquivos alheios a esse conjunto não são modificados pela recuperação. Links simbólicos nas saídas são recusados.

A queda superior a 20% nos totais de farmácias ou unidades exige revisão e interrompe o processo. Uma falha tardia, inclusive histórico inválido, não publica status de sucesso. Interrupções abruptas que não executam Python, como SIGKILL, não permitem esta recuperação local; o workflow não faz commit antes de concluir os validadores, testes e build.

Isso não é uma transação de banco nem uma troca simultânea de todos os arquivos para leitores concorrentes. Build, publicação e importação devem ocorrer em sequência. O Site estático continua servindo o último snapshot publicado até novo deploy.

## Diferenças e transparência

O comparador usa IDs institucionais e hashes do conteúdo de cada registro. Ordem da lista ou das propriedades JSON não cria alteração. Os resultados agregados distinguem cadastros incluídos, removidos e alterados, por conjunto e UF. Alteração cadastral não comprova abertura, fechamento, estoque ou atendimento.

`data/atualizacao.json` contém a última verificação aprovada. `data/historico-atualizacoes.json` conserva as últimas 30 verificações aprovadas, com data/hora e fuso. Não copia os registros individuais para o histórico. Tentativas com falha permanecem nos logs de execução e não substituem o histórico aprovado.

Na tela Fontes e atualização, a pessoa consulta o momento em UTC, o resumo da comparação e até cinco verificações recentes. O histórico é expansível com estado acessível. Comparação ausente é informada como ausente; não é apresentada como zero alterações. Offline conserva o registro do pacote disponível, sem fingir nova consulta.

## Evidências desta etapa

Foram simulados: falha de fonte, perda de cobertura acima do limite, erro de validação no fim da sequência, histórico corrompido, reordenação sem mudança cadastral e retenção de 30 registros. A atualização real de 02/12/2026 terminou validada e sem mudanças cadastrais em relação à base anterior usada no teste. Nenhum histórico anterior foi inventado ou reconstruído a partir de suposições.

Rodar: `python -m unittest discover -s tests -v`. O teste de navegador de transparência verifica contagens, fuso, expansão e leitura do histórico. A conferência de campo, as condições de redistribuição e a revisão profissional continuam pendentes no plano; esta etapa não encerra Base por si só.
# Conferência independente de origem

O atualizador agora inclui [amostragem documental nacional](AMOSTRA-NACIONAL.md), identificação dos arquivos de origem por hash e downloads com substituição somente após conclusão. O relatório entra na recuperação de saídas e no commit validado; diferenças de endereço entre PFPB e CNES permanecem sinalizadas, sem confirmação de campo.

## Resumo operacional no GitHub

`scripts/resumir_atualizacao.py` produz um resumo ao final do workflow, inclusive após falha. Usa o resultado real das etapas e os outputs escritos somente depois do push para distinguir consulta validada, registro confirmado, ausência de mudanças e execução incompleta. Na falha, números/data dos arquivos disponíveis não são apresentados como nova consulta aprovada. Estado ausente ou inválido não gera um aviso de sucesso.

O resumo inclui contagens, comparação agregada, data com fuso e SHA quando o envio é confirmado. Não altera dados, não consulta pacientes, não publica hospedagem nem envia mensagens a mantenedores. Alertas externos e implantação automática permanecem no roadmap. Cancelamento forçado antes de o runner executar a etapa pode impedir o resumo; os logs/status do GitHub continuam a evidência da execução.

Cinco testes adicionais cobrem sucesso com commit, falha de fonte, falha posterior, comparação ausente/registro não confirmado e estado inválido. O relatório usa [GITHUB_STEP_SUMMARY, documentado pelo GitHub](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-commands#adding-a-job-summary), sem nova dependência.

