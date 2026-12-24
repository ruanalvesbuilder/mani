# APK de teste

O script `scripts/gerar_apk_teste.sh` gera um APK instalável em um Android comum, dentro de um container Docker local. Não usa conta Expo, loja ou serviço pago.

## Gerar

Requer Docker, Bash e cerca de 8 GB de memória livre. A primeira geração baixa a imagem Android (1,7 GB) e levou 22 minutos na máquina de desenvolvimento.

```sh
bash scripts/gerar_apk_teste.sh
```

- O script usa só o que está em commit (`git archive HEAD`). Alterações locais não entram.
- A saída fica em `artifacts/apk/`, fora do Git, com um arquivo `.sha256` ao lado.
- `MANI_APK_CPUS`, `MANI_APK_MEMORIA` e `MANI_APK_ARQUITETURAS` ajustam os limites.

## O que o APK é

- Pacote `br.com.ruanalvesbuilder.mani`, Android 7.0 ou superior, ARM de 32 e 64 bits.
- Pede apenas internet e localização. A localização pode ser recusada.
- Leva os 27 pacotes regionais, o elenco de medicamentos e as referências de soro. Mapas, notícias e ligações dependem do aparelho e da rede.
- É assinado com a chave de depuração pública do modelo Expo. **Serve só para teste direto e não pode ir para loja.** Qualquer pessoa pode assinar com essa chave, então confira o SHA-256 antes de instalar. Um APK com assinatura definitiva não atualiza este: será preciso desinstalar o de teste.

## Roteiro no aparelho

1. Instalar, abrir e recusar a localização. O início e a busca por município devem funcionar.
2. Tocar em 192 e conferir que o discador abre com o número, sem ligar sozinho.
3. Abrir Preciso de soro e ler os três passos antes da lista.
4. Buscar um remédio, abrir a ficha e conferir fonte e data.
5. Buscar uma farmácia do município, tocar em Ligar e em Traçar rota.
6. Ativar o modo avião, fechar e abrir. Soro, remédios e busca por município devem continuar.
7. Repetir com letra grande do Android, tema escuro e TalkBack.

Anote aparelho, versão do Android, passo e o que aconteceu. Não inclua dados pessoais.

## Pendente

Teste em aparelho físico, assinatura definitiva, AAB para loja e revisão dos avisos de `jimp-compact` e `tr46` antes de distribuir binários ao público.
