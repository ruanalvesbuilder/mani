# Ajustes de layout e IA opcional local

Rodada solicitada pelo mantenedor: ampliar menu e conteúdo desktop, melhorar filtros, usar seletores próprios e retirar a gestão offline da busca. Ao terminar, registrar e interromper novas entregas.

## Interface

Menu expandido com 280px na escala normal, grupos mais próximos, opção compacta preservada. O conteúdo desktop usa a largura disponível, sem o limite anterior de 1160px. Filtros têm contorno de foco próprio; Estado e Mês abrem janelas da Mani na web, com pesquisa, Escape, foco devolvido e navegação por teclado. Permissão de localização, discador e compartilhamento continuam sob controle do navegador/sistema.

A busca não apresenta bloco de estado sem internet, hashes ou botões de pacote. Em Perfil → Fontes → Gerenciar dados neste aparelho ficam atualização, versão, data e remoção da cópia por UF. A consulta continua tentando salvar o estado automaticamente. A confirmação de atualização não é apagada pela releitura; versão igual informa que os dados já estão atualizados. Isso consulta o snapshot publicado, sem forçar nova importação governamental.

![Rede no desktop com menu e campos ampliados](imagens/rede-ampla-desktop.png)

<img src="imagens/seletor-proprio-celular.png" alt="Seleção de estado em janela própria no celular" width="300">

## IA local: escopo real

Modelo opcional **Qwen2.5 0.5B**, executado pelo Ollama em contêiner separado. Pesos de aproximadamente 398MB ficam em volume Docker; não entram no app, no Git ou no pacote Android. O modelo está sob Apache-2.0, com licença obtida por `ollama show --license` e origem/hash em `licenses/modelos/qwen2.5-0.5b/`. Referência: [publicação oficial no Ollama](https://ollama.com/library/qwen2.5:0.5b).

Um primeiro teste de resposta livre inventou significados de siglas. Por isso essa modalidade foi descartada. A integração final gera apenas uma frase de acolhimento; os passos e fatos vêm de roteiros fixos. Não é um chat médico generativo ou um sistema de diagnóstico. Respostas impróprias/falhas conservam o guia. Urgências e perguntas clínicas reconhecidas não consultam o modelo; a interface também não oferece IA nessas respostas.

Na web local, quando o servidor/modelo está disponível, a pessoa pode tocar em **Explicar com IA**. Somente a mensagem selecionada chega ao serviço; o modelo recebe um pedido genérico de acolhimento, sem a mensagem nem o histórico. A API não grava conteúdo, limita requisições/tamanho e não executa ações propostas pelo modelo. O texto é exibido como texto simples. Esses controles não equivalem a certificação clínica ou a uma barreira perfeita para qualquer pergunta.

A prévia hospedada é estática e continua com o guia validado; não acessa o Docker desta máquina. O adaptador nativo permanece sem IA até haver um endpoint HTTPS homologado. Nenhuma chave foi colocada no frontend. Não há VPS contratada ou implantação externa de IA nesta rodada.

## Como iniciar no computador ou preparar VPS

```powershell
$env:MANI_PORTA='18080'
docker compose -f compose.yaml -f compose.ia.yaml up -d --build --wait
docker compose -f compose.yaml -f compose.ia.yaml exec ollama ollama pull qwen2.5:0.5b
```

Abrir `http://127.0.0.1:18080`, conversar sem situação de urgência e escolher Explicar com IA. O gateway e o modelo não expõem portas ao host; só a web usa loopback. Para a versão somente consultiva, iniciar apenas `compose.yaml`.

A imagem oficial do Ollama usada ocupa aproximadamente 5,1GB, além dos pesos e imagens auxiliares; 398MB não é o tamanho de toda a instalação. No teste local, o processo do modelo usou cerca de 726MiB, com limite de 2GiB e duas CPUs; não é medição de pico nem promessa de latência em VPS. Reservar espaço e memória adequados antes de hospedar. A web e o gateway têm limites separados. A imagem original conserva seus próprios avisos; o inventário npm não cobre todos os componentes de imagens e modelos.

Referências de implementação: [Docker oficial do Ollama](https://docs.ollama.com/docker), [API de chat](https://docs.ollama.com/api/chat). Revalidar modelo, licença, capacidade e qualidade antes de atualização ou publicação externa. Operação pública com HTTPS, observabilidade sem conteúdo sensível, manutenção e revisão profissional permanece no roadmap.

## Conteúdo e integrações

O guia prioriza atendimento imediato em acidentes com animais, sem afirmar estoque de soro; soro não é indicado em todos os casos e depende da equipe de saúde. Referências de soro da Mani continuam limitadas ao piloto MT. A recomendação de lavar com água/sabão é específica da resposta de escorpião e não deve atrasar o atendimento. Não foram incorporadas as listas clínicas ou instruções divergentes dos exemplos de outros modelos.

Fontes: [Ministério da Saúde — escorpiões](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/animais-peconhentos/acidentes-por-escorpioes), [BVS/MS — cuidados e hospital de referência](https://bvsms.saude.gov.br/picada-de-escorpiao-saiba-os-cuidados-e-o-que-fazer-em-caso-de-acidente-2/). Não reutilizamos estatísticas históricas desse artigo como números atuais.

Regulação de vagas não é exclusiva de MT. O [Ministério da Saúde disponibiliza SISREG e e-SUS Regulação](https://www.gov.br/saude/pt-br/composicao/saes/drac/regulacao-do-acesso/sistemas-de-informacao) para estados/municípios. A Mani não tem acesso a fila pessoal, leitos/vagas em tempo real ou credenciais institucionais. Não foi identificada nesta pesquisa uma API pública única que forneça todas essas vagas. Integração exige definir órgão, território, dados e autorização.

Bases atuais: PFPB/CNES nas 27 UFs, 41 itens do elenco PFPB, oito referências de soro MT, notícias e campanhas selecionadas. Faltam integração RENAME/Anvisa, soro nacional validado, disponibilidade atual, regulação, dados pessoais/RNDS e rotas internas. Esses itens continuam no roadmap, sem promessa de conexão de todas as bases governamentais.
