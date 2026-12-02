# Conferência documental da rede nacional

O importador registra nome do arquivo, URL, tamanho e SHA-256 dos três arquivos efetivamente lidos: PFPB, CNES e municípios IBGE. Confere novamente os hashes antes de gravar a base. Downloads incompletos não substituem o arquivo anterior no cache.

`python scripts/conferir_amostra_rede.py` lê os originais com uma transformação independente do importador. Seleciona pelo menor ID, em cada UF, uma farmácia com coordenadas, uma sem e uma unidade, quando disponíveis. O relatório versionado fica em [amostra-rede.json](../data/fontes/amostra-rede.json), com referências de linha da planilha/CNES, valores esperados e obtidos, alertas e hash dos metadados.

Na conferência de 02/12/2026: **81 registros em 27 UFs, 810 campos comparados, nenhuma divergência de transformação**. Foram sinalizadas **24 diferenças textuais entre endereço PFPB e CNES** nas farmácias cruzadas: abreviações, omissões e possíveis divergências exigem revisão. Esses alertas não comprovam erro de localização nem podem ser tratados como endereços verificados.

## O que a amostra comprova

Fidelidade documental dos campos comparados nos registros selecionados, vinculada aos arquivos identificados por hash. Testes sintéticos alteram nome, endereço e coordenada para comprovar a detecção de divergências; também verificam recusa de originais modificados.

Não é amostra aleatória nem auditoria integral da cobertura. Não confirma atendimento, vigência administrativa, estoque, telefone atendido ou posição física. Não libera a pendência de conferência integral de MT e validação prática. Os arquivos grandes de origem ficam no cache ignorado; o hash identifica a versão, mas não recupera um original perdido. Preservação histórica durável desses arquivos continua no roadmap de operação.

## Integração com atualização

O atualizador executa a conferência depois dos validadores e antes de publicar status/histórico. Divergência aborta o processo; a recuperação restaura também o relatório anterior. O workflow só inclui o relatório no commit após a conclusão das verificações. A CI verifica vínculo com os metadados e valores dos pacotes versionados; não baixa novamente os originais a cada push.

Para repetir a leitura dos originais, use `python scripts/atualizar_bases.py`, que baixa uma nova versão e regenera a amostra. Se os arquivos originais anteriores ainda estiverem disponíveis no cache, pode-se repetir apenas a conferência. Não confundir nova coleta com reprodução histórica.
